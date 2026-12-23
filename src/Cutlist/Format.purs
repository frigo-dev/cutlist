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
import Data.String.Pattern (Pattern(..), Replacement(..))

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

-- | Parse user-entered dimensions in Metric (`"1220"`, `"3.2"`, `"3,2"`),
-- | Centimeters (`"122"`, `"76,4"`, `"0.32"`),
-- | or Imperial (`"24"`, `"24.5"`, `"24 3/8"`, `"3/4"`, `"24-1/2"`).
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
    else case unit of
      Metric ->
        Number.fromString cleaned <#> mmToDim
      Centimeters ->
        Number.fromString cleaned <#> cmToDim
      Imperial ->
        parseImperial cleaned <#> inToDim

parseImperial :: String -> Maybe Number
parseImperial s =
  -- Support mixed numbers like "24 3/8" or "24-3/8" as well as "3/4" or "24.375"
  let
    normalized = String.replaceAll (Pattern "-") (Replacement " ") s
    tokens = Array.filter (\t -> t /= "") (String.split (Pattern " ") normalized)
  in
    case tokens of
      [ single ] ->
        parseNumberOrFraction single
      [ wholeStr, fracStr ] -> do
        whole <- Number.fromString wholeStr
        frac <- parseFraction fracStr
        pure (if whole < 0.0 then whole - frac else whole + frac)
      _ ->
        Nothing

parseNumberOrFraction :: String -> Maybe Number
parseNumberOrFraction s =
  case parseFraction s of
    Just v -> Just v
    Nothing -> Number.fromString s

parseFraction :: String -> Maybe Number
parseFraction s =
  case String.split (Pattern "/") s of
    [ numStr, denStr ] -> do
      n <- Number.fromString numStr
      d <- Number.fromString denStr
      if d == 0.0 then Nothing else Just (n / d)
    _ ->
      Nothing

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
