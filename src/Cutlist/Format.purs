-- | Exact formatting and parsing helpers for Metric (mm) and Imperial (inches + 1/16 fractions),
-- | plus XML escaping for SVG output.
module Cutlist.Format
  ( formatDim
  , formatDimBare
  , parseDim
  , formatArea
  , formatLinear
  , formatPercent
  , formatMoney
  , escapeXml
  ) where

import Prelude

import Cutlist.Types (Dim, UnitSystem(..), cmToDim, dimToIn, inToDim, mmToDim)
import Data.Array as Array
import Data.Int as Int
import Data.Maybe (Maybe(..))
import Data.Number as Number
import Data.String as String
import Data.String.CodeUnits as CodeUnits
import Data.String.Pattern (Pattern(..), Replacement(..))
import Data.Tuple (Tuple(..))

-- | Format a dimension with unit suffix (`800 mm`, `80 cm`, `3.2 mm`, `31 1/2"`).
formatDim :: UnitSystem -> Dim -> String
formatDim Metric d = formatDimBare Metric d <> " mm"
formatDim Centimeters d = formatDimBare Centimeters d <> " cm"
formatDim Imperial d = formatDimBare Imperial d <> "\""

-- | Format a dimension without unit suffix for compact labels and input boxes.
formatDimBare :: UnitSystem -> Dim -> String
formatDimBare Metric d =
  let
    whole = d / 10
    frac = Int.rem (if d < 0 then -d else d) 10
  in
    if frac == 0 then
      show whole
    else
      show whole <> "." <> show frac
formatDimBare Centimeters d =
  let
    neg = d < 0
    absD = if neg then -d else d
    whole = absD / 100
    remH = Int.rem absD 100
    prefix = if neg then "-" else ""
  in
    if remH == 0 then
      prefix <> show whole
    else if Int.rem remH 10 == 0 then
      prefix <> show whole <> "." <> show (remH / 10)
    else
      prefix <> show whole <> "." <> (if remH < 10 then "0" <> show remH else show remH)
formatDimBare Imperial d =
  let
    inches = dimToIn d
    sixteenths = Int.round (inches * 16.0)
    neg = sixteenths < 0
    absSix = if neg then -sixteenths else sixteenths
    whole = absSix / 16
    remSix = Int.rem absSix 16
    prefix = if neg then "-" else ""
  in
    if remSix == 0 then
      prefix <> show whole
    else
      let
        reduced = reduceFraction remSix 16
        fracStr = show reduced.num <> "/" <> show reduced.den
      in
        if whole == 0 then
          prefix <> fracStr
        else
          prefix <> show whole <> " " <> fracStr

reduceFraction :: Int -> Int -> { num :: Int, den :: Int }
reduceFraction n d =
  let
    g = gcdInt n d
  in
    { num: n / g, den: d / g }

gcdInt :: Int -> Int -> Int
gcdInt a 0 = a
gcdInt a b = gcdInt b (Int.rem a b)

-- | Parse user-entered dimensions and arithmetic expressions (`+`, `-`, `*`, `/`, parentheses)
-- | in Metric (`"1220"`, `"800 - 36"`, `"(1200 - 3*18) / 2"`),
-- | Centimeters (`"76,4 + 0,32"`),
-- | or Imperial (`"24 3/8"`, `"24 3/8 - 3/4"`, `"48 / 2"`).
parseDim :: UnitSystem -> String -> Maybe Dim
parseDim unit raw =
  let
    cleaned =
      String.trim raw
        # String.replaceAll (Pattern ",") (Replacement ".")
        # String.replaceAll (Pattern "\"") (Replacement "")
        # String.replaceAll (Pattern "mm") (Replacement "")
        # String.replaceAll (Pattern "cm") (Replacement "")
        # String.replaceAll (Pattern "in") (Replacement "")
        # String.trim
  in
    if cleaned == "" then
      Nothing
    else do
      val <- evalMathExpr (unit == Imperial) cleaned
      if Number.isFinite val then
        case unit of
          Metric -> Just (mmToDim val)
          Centimeters -> Just (cmToDim val)
          Imperial -> Just (inToDim val)
      else
        Nothing

data ExprTok
  = TokNum Number Boolean -- value, isPlainInteger
  | TokPlus
  | TokMinus
  | TokStar
  | TokSlash
  | TokLParen
  | TokRParen

-- | Pure recursive-descent arithmetic evaluator (no JS eval).
evalMathExpr :: Boolean -> String -> Maybe Number
evalMathExpr allowMixedFractions input = do
  rawTokens <- tokenizeExpr (CodeUnits.toCharArray input) []
  let tokens = if allowMixedFractions then mergeMixedFractions rawTokens else rawTokens
  Tuple val rest <- parseAddSub tokens
  if Array.null rest then Just val else Nothing

tokenizeExpr :: Array Char -> Array ExprTok -> Maybe (Array ExprTok)
tokenizeExpr chars acc = case Array.uncons chars of
  Nothing -> Just acc
  Just { head: c, tail: rest } ->
    if c == ' ' || c == '\t' then
      tokenizeExpr rest acc
    else if c == '+' then
      tokenizeExpr rest (Array.snoc acc TokPlus)
    else if c == '-' then
      tokenizeExpr rest (Array.snoc acc TokMinus)
    else if c == '*' || c == '×' then
      tokenizeExpr rest (Array.snoc acc TokStar)
    else if c == '/' || c == '÷' then
      tokenizeExpr rest (Array.snoc acc TokSlash)
    else if c == '(' then
      tokenizeExpr rest (Array.snoc acc TokLParen)
    else if c == ')' then
      tokenizeExpr rest (Array.snoc acc TokRParen)
    else if isNumChar c then
      let
        spanRes = Array.span isNumChar chars
        numStr = CodeUnits.fromCharArray spanRes.init
        isPlainInt = not (String.contains (Pattern ".") numStr)
      in
        case Number.fromString numStr of
          Nothing -> Nothing
          Just n -> tokenizeExpr spanRes.rest (Array.snoc acc (TokNum n isPlainInt))
    else
      Nothing

isNumChar :: Char -> Boolean
isNumChar c = (c >= '0' && c <= '9') || c == '.'

-- | Merge imperial mixed numbers like `24 3/8` (`[TokNum 24 true, TokNum 3 true, TokSlash, TokNum 8 true]`)
-- | into a single `TokNum 24.375 false` token before evaluating `+`, `-`, `*`, `/`.
mergeMixedFractions :: Array ExprTok -> Array ExprTok
mergeMixedFractions toks = go 0 []
  where
  len = Array.length toks
  go :: Int -> Array ExprTok -> Array ExprTok
  go i acc =
    if i >= len then
      acc
    else
      case Array.index toks i, Array.index toks (i + 1), Array.index toks (i + 2), Array.index toks (i + 3) of
        Just (TokNum whole true), Just (TokNum num true), Just TokSlash, Just (TokNum den true) | den /= 0.0 ->
          go (i + 4) (Array.snoc acc (TokNum (whole + num / den) false))
        Just tok, _, _, _ ->
          go (i + 1) (Array.snoc acc tok)
        Nothing, _, _, _ ->
          acc

parseAddSub :: Array ExprTok -> Maybe (Tuple Number (Array ExprTok))
parseAddSub toks = do
  Tuple lhs rest <- parseMulDiv toks
  loopAddSub lhs rest
  where
  loopAddSub :: Number -> Array ExprTok -> Maybe (Tuple Number (Array ExprTok))
  loopAddSub acc rem = case Array.uncons rem of
    Just { head: TokPlus, tail } -> do
      Tuple rhs rest2 <- parseMulDiv tail
      loopAddSub (acc + rhs) rest2
    Just { head: TokMinus, tail } -> do
      Tuple rhs rest2 <- parseMulDiv tail
      loopAddSub (acc - rhs) rest2
    _ -> Just (Tuple acc rem)

parseMulDiv :: Array ExprTok -> Maybe (Tuple Number (Array ExprTok))
parseMulDiv toks = do
  Tuple lhs rest <- parseUnary toks
  loopMulDiv lhs rest
  where
  loopMulDiv :: Number -> Array ExprTok -> Maybe (Tuple Number (Array ExprTok))
  loopMulDiv acc rem = case Array.uncons rem of
    Just { head: TokStar, tail } -> do
      Tuple rhs rest2 <- parseUnary tail
      loopMulDiv (acc * rhs) rest2
    Just { head: TokSlash, tail } -> do
      Tuple rhs rest2 <- parseUnary tail
      if rhs == 0.0 then Nothing else loopMulDiv (acc / rhs) rest2
    _ -> Just (Tuple acc rem)

parseUnary :: Array ExprTok -> Maybe (Tuple Number (Array ExprTok))
parseUnary toks = case Array.uncons toks of
  Just { head: TokPlus, tail } -> parseUnary tail
  Just { head: TokMinus, tail } -> do
    Tuple v rest <- parseUnary tail
    Just (Tuple (-v) rest)
  _ -> parsePrimary toks

parsePrimary :: Array ExprTok -> Maybe (Tuple Number (Array ExprTok))
parsePrimary toks = case Array.uncons toks of
  Just { head: TokNum n _, tail } ->
    Just (Tuple n tail)
  Just { head: TokLParen, tail } -> do
    Tuple v rest <- parseAddSub tail
    case Array.uncons rest of
      Just { head: TokRParen, tail: after } -> Just (Tuple v after)
      _ -> Nothing
  _ -> Nothing

-- | Format area from square millimeters to m² (Metric / Centimeters) or sq ft (Imperial).
formatArea :: UnitSystem -> Number -> String
formatArea Imperial mm2 =
  -- 1 sq ft = 92903.04 mm^2
  formatFixed2 (mm2 / 92903.04) <> " sq ft"
formatArea _ mm2 =
  formatFixed2 (mm2 / 1000000.0) <> " m²"

-- | Format linear totals (cut length, edge banding) from mm to m (Metric / Centimeters) or ft (Imperial).
formatLinear :: UnitSystem -> Number -> String
formatLinear Imperial mm =
  -- 1 ft = 304.8 mm
  formatFixed2 (mm / 304.8) <> " ft"
formatLinear _ mm =
  formatFixed2 (mm / 1000.0) <> " m"

formatPercent :: Number -> String
formatPercent pct = formatFixed1 pct <> "%"

formatMoney :: Number -> String
formatMoney amt = formatFixed2 amt

formatFixed1 :: Number -> String
formatFixed1 n =
  let
    tenths = Int.round (n * 10.0)
    neg = tenths < 0
    absT = if neg then -tenths else tenths
    whole = absT / 10
    frac = Int.rem absT 10
  in
    (if neg then "-" else "") <> show whole <> "." <> show frac

formatFixed2 :: Number -> String
formatFixed2 n =
  let
    hundredths = Int.round (n * 100.0)
    neg = hundredths < 0
    absH = if neg then -hundredths else hundredths
    whole = absH / 100
    frac = Int.rem absH 100
    fracStr = if frac < 10 then "0" <> show frac else show frac
  in
    (if neg then "-" else "") <> show whole <> "." <> fracStr

-- | Escape text safely for SVG/XML text nodes and attributes.
escapeXml :: String -> String
escapeXml s =
  s
    # String.replaceAll (Pattern "&") (Replacement "&amp;")
    # String.replaceAll (Pattern "<") (Replacement "&lt;")
    # String.replaceAll (Pattern ">") (Replacement "&gt;")
    # String.replaceAll (Pattern "\"") (Replacement "&quot;")
    # String.replaceAll (Pattern "'") (Replacement "&#39;")
