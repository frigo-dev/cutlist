module Test.Main where

import Prelude

import Cutlist.Engine
  ( applyCutToStock1D
  , applyCutToStock2D
  , computePlan1DJs
  , computePlanJs
  , exportPdf1DJs
  , exportPdf2DJs
  , fromPartSpec
  , fromPreset
  , fromPreset1D
  , fromStockSheet
  , toPartSpec
  , toStockSheet
  )
import Cutlist.Export (exportSheetDxf, parsePartsCsv)
import Cutlist.Format (formatDim, formatDimBare, parseDim)
import Cutlist.Pdf (exportPlan1DPdf, exportPlan2DPdf)
import Cutlist.Presets (allPresets)
import Cutlist.Render (defaultRenderOptions, renderSheetSvg)
import Cutlist.Render1D (renderBar1DSvg)
import Cutlist.Solver (solve)
import Cutlist.Solver1D
  ( BarPlan1D
  , Part1D
  , Plan1D
  , Settings1D
  , StockBar1D
  , allPresets1D
  , parseParts1DCsv
  , solve1D
  )
import Cutlist.Types
  ( CutOrientation(..)
  , CutPlan
  , CutSettings
  , CutStep
  , Dim
  , GrainDirection(..)
  , GuillotineNode(..)
  , PartSpec
  , PlacedPart
  , Rect
  , SheetPlan
  , StockSheet
  , UnitSystem(..)
  , allBanding
  , bandingLengthForPart
  , defaultSettings
  , effectiveBanding
  , mmToDim
  , noBanding
  )
import Data.Array as Array
import Data.Enum (fromEnum)
import Data.Foldable (foldl)
import Data.Int as Int
import Data.Maybe (Maybe(..))
import Data.String as String
import Data.String.CodeUnits as CodeUnits
import Data.String.Pattern (Pattern(..))
import Data.Tuple (Tuple(..))
import Effect (Effect)
import Effect.Console (log)

foreign import exitProcess :: Int -> Effect Unit

type TestResult =
  { name :: String
  , errors :: Array String
  , summary :: String
  }

-- =============================================================================
-- 2D Geometric, Guillotine & Cut-Sequence Invariant Checker
-- =============================================================================

checkInvariants :: CutSettings -> Array StockSheet -> Array PartSpec -> CutPlan -> Array String
checkInvariants rawSettings stocks parts plan =
  let
    kerf = max 0 rawSettings.kerf
    requested = foldl (\acc p -> acc + max 0 p.qty) 0 parts
    placedCount = foldl (\acc s -> acc + Array.length s.parts) 0 plan.sheets
    unplacedCount = foldl (\acc u -> acc + u.qty) 0 plan.unplaced
    countErrs =
      ( if placedCount + unplacedCount /= requested then
          [ "Part conservation failed: placed=" <> show placedCount <> " unplaced=" <> show unplacedCount <> " requested=" <> show requested ]
        else
          []
      )
        <> ( if plan.metrics.totalPartsPlaced /= placedCount || plan.metrics.totalPartsUnplaced /= unplacedCount then
               [ "Metrics part count mismatch" ]
             else
               []
           )
    perPartErrs = Array.concatMap (checkPartQty plan) parts
    sheetErrs = Array.concatMap (checkSheet kerf stocks parts) plan.sheets
    stockLimitErrs = Array.concatMap (checkStockLimit plan) stocks
  in
    countErrs <> perPartErrs <> sheetErrs <> stockLimitErrs

checkPartQty :: CutPlan -> PartSpec -> Array String
checkPartQty plan spec =
  let
    expected = max 0 spec.qty
    placed = foldl (\acc s -> acc + Array.length (Array.filter (\p -> p.partId == spec.id) s.parts)) 0 plan.sheets
    unplaced = foldl (\acc u -> if u.partId == spec.id then acc + u.qty else acc) 0 plan.unplaced
  in
    if placed + unplaced /= expected then
      [ "Part " <> spec.id <> " count mismatch: placed=" <> show placed <> " unplaced=" <> show unplaced <> " expected=" <> show expected ]
    else
      []

checkStockLimit :: CutPlan -> StockSheet -> Array String
checkStockLimit plan stock = case stock.qty of
  Nothing -> []
  Just limit ->
    let
      used = Array.length (Array.filter (\s -> s.stockId == stock.id) plan.sheets)
    in
      if used > limit then
        [ "Stock " <> stock.id <> " exceeded qty limit: used=" <> show used <> " limit=" <> show limit ]
      else
        []

checkSheet :: Dim -> Array StockSheet -> Array PartSpec -> SheetPlan -> Array String
checkSheet kerf _stocks specs sheet =
  let
    boundsErrs = Array.concatMap (checkPartBounds specs sheet) sheet.parts
    overlapErrs = checkNoOverlapsAndKerf kerf sheet.parts
    treeErrs = checkGuillotineTree kerf { x: sheet.trim, y: sheet.trim, w: sheet.length - 2 * sheet.trim, h: sheet.width - 2 * sheet.trim } sheet.tree
    cutSeqErrs = checkCutSequence2D sheet
    leafCount = countPlacedLeaves sheet.tree
    treeCountErr =
      if leafCount /= Array.length sheet.parts then
        [ "Sheet " <> show sheet.sheetIndex <> ": tree leaf count (" <> show leafCount <> ") /= parts count (" <> show (Array.length sheet.parts) <> ")" ]
      else
        []
    effErr =
      if sheet.efficiencyPct < 0.0 || sheet.efficiencyPct > 100.0001 then
        [ "Sheet " <> show sheet.sheetIndex <> ": invalid efficiency " <> show sheet.efficiencyPct ]
      else
        []
  in
    boundsErrs <> overlapErrs <> treeErrs <> cutSeqErrs <> treeCountErr <> effErr

-- | Verify 2D cut sequence separation (D1..D4 trim vs #1..#N main cuts) and geometric bounds.
checkCutSequence2D :: SheetPlan -> Array String
checkCutSequence2D sheet =
  let
    cuts = sheet.cuts
    idxErrs = Array.concat $ Array.mapWithIndex
      (\i c -> if c.index /= i + 1 then [ "Sheet " <> show sheet.sheetIndex <> ": cut index expected " <> show (i + 1) <> ", got " <> show c.index ] else [])
      cuts
    trims = Array.filter _.isTrim cuts
    mains = Array.filter (not <<< _.isTrim) cuts
    trimCountErr =
      if sheet.trim > 0 then
        if Array.length trims /= 4 then
          [ "Sheet " <> show sheet.sheetIndex <> ": expected 4 trim cuts (D1..D4), got " <> show (Array.length trims) ]
        else
          []
      else if not (Array.null trims) then
        [ "Sheet " <> show sheet.sheetIndex <> ": expected 0 trim cuts when trim=0, got " <> show (Array.length trims) ]
      else
        []
    orderErr =
      let prefixIsTrim = Array.all _.isTrim (Array.take (Array.length trims) cuts)
      in if not prefixIsTrim then [ "Sheet " <> show sheet.sheetIndex <> ": trim cuts must precede main cuts" ] else []
    trimSeqErrs = Array.concat $ Array.mapWithIndex
      (\i c -> if c.seqNum /= i + 1 then [ "Sheet " <> show sheet.sheetIndex <> ": trim seqNum expected " <> show (i + 1) <> ", got " <> show c.seqNum ] else [])
      trims
    mainSeqErrs = Array.concat $ Array.mapWithIndex
      (\i c -> if c.seqNum /= i + 1 then [ "Sheet " <> show sheet.sheetIndex <> ": main cut seqNum expected " <> show (i + 1) <> ", got " <> show c.seqNum ] else [])
      mains
    geomErrs = Array.concatMap (checkOneCutGeom sheet) cuts
  in
    idxErrs <> trimCountErr <> orderErr <> trimSeqErrs <> mainSeqErrs <> geomErrs

checkOneCutGeom :: SheetPlan -> CutStep -> Array String
checkOneCutGeom sheet c =
  let
    spanErr =
      if c.span /= c.end - c.start || c.span <= 0 then
        [ "Cut #" <> show c.index <> ": invalid span " <> show c.span <> " for start=" <> show c.start <> " end=" <> show c.end ]
      else
        []
    fenceErr =
      if c.measureFromEdge <= 0 then
        [ "Cut #" <> show c.index <> ": measureFromEdge must be > 0, got " <> show c.measureFromEdge ]
      else
        []
    boundErr = case c.orientation of
      Horizontal ->
        if c.start < 0 || c.end > sheet.length || c.position <= 0 || c.position >= sheet.width then
          [ "Horizontal cut #" <> show c.index <> " outside sheet bounds" ]
        else
          []
      Vertical ->
        if c.start < 0 || c.end > sheet.width || c.position <= 0 || c.position >= sheet.length then
          [ "Vertical cut #" <> show c.index <> " outside sheet bounds" ]
        else
          []
  in
    spanErr <> fenceErr <> boundErr

checkPartBounds :: Array PartSpec -> SheetPlan -> PlacedPart -> Array String
checkPartBounds specs sheet p =
  let
    t = sheet.trim
    specM = Array.find (\s -> s.id == p.partId) specs
    dimErr =
      if p.rotated then
        if p.w /= p.origWidth || p.h /= p.origLength then
          [ "Rotated part " <> p.partId <> " has wrong w/h" ]
        else
          []
      else if p.w /= p.origLength || p.h /= p.origWidth then
        [ "Unrotated part " <> p.partId <> " has wrong w/h" ]
      else
        []
    grainErr = case specM of
      Nothing -> [ "Unknown partId " <> p.partId ]
      Just sp ->
        if sheet.hasGrain then
          case sp.grain of
            GrainLength ->
              if p.rotated then [ "GrainLength lock violated on sheet " <> show sheet.sheetIndex <> " for part " <> p.partId ]
              else []
            GrainWidth ->
              if not p.rotated then [ "GrainWidth lock violated (must rotate) on sheet " <> show sheet.sheetIndex <> " for part " <> p.partId ]
              else []
            GrainFree -> []
        else
          []
    boundErr =
      if p.x < t || p.y < t || p.x + p.w > sheet.length - t || p.y + p.h > sheet.width - t then
        [ "Part " <> p.partId <> " exceeds usable sheet bounds on sheet " <> show sheet.sheetIndex ]
      else
        []
  in
    dimErr <> grainErr <> boundErr

checkNoOverlapsAndKerf :: Dim -> Array PlacedPart -> Array String
checkNoOverlapsAndKerf kerf parts =
  let
    n = Array.length parts
    indices = if n <= 1 then [] else Array.range 0 (n - 2)
  in
    Array.concatMap
      ( \i ->
          Array.concatMap
            ( \j ->
                case Array.index parts i, Array.index parts j of
                  Just a, Just b ->
                    let
                      sepX = a.x + a.w + kerf <= b.x || b.x + b.w + kerf <= a.x
                      sepY = a.y + a.h + kerf <= b.y || b.y + b.h + kerf <= a.y
                    in
                      if sepX || sepY then
                        []
                      else
                        [ "Overlap or kerf violation between " <> a.partId <> "#" <> show a.instanceIndex <> " and " <> b.partId <> "#" <> show b.instanceIndex ]
                  _, _ -> []
            )
            (Array.range (i + 1) (n - 1))
      )
      indices

checkGuillotineTree :: Dim -> Rect -> GuillotineNode -> Array String
checkGuillotineTree kerf expectedBounds node = case node of
  EmptyLeaf _ r ->
    if r.w < 0 || r.h < 0 then
      [ "EmptyLeaf has negative dimensions" ]
    else if r.w > 0 && r.h > 0 && (r.x < expectedBounds.x || r.y < expectedBounds.y || r.x + r.w > expectedBounds.x + expectedBounds.w || r.y + r.h > expectedBounds.y + expectedBounds.h) then
      [ "EmptyLeaf outside parent bounds" ]
    else
      []
  PlacedLeaf p ->
    if p.x /= expectedBounds.x || p.y /= expectedBounds.y || p.w /= expectedBounds.w || p.h /= expectedBounds.h then
      [ "PlacedLeaf " <> p.partId <> " does not match exact guillotine cell" ]
    else
      []
  SplitNode s ->
    let
      boundsErr =
        if s.bounds /= expectedBounds then
          [ "SplitNode bounds mismatch" ]
        else
          []
      subErrs = case s.orientation of
        Horizontal ->
          let
            firstH = s.cutPos - s.bounds.y
            secondH = max 0 (s.bounds.y + s.bounds.h - (s.cutPos + kerf))
            firstRect = { x: s.bounds.x, y: s.bounds.y, w: s.bounds.w, h: firstH }
            secondRect = { x: s.bounds.x, y: s.cutPos + kerf, w: s.bounds.w, h: secondH }
            posErr =
              if s.cutPos <= s.bounds.y || s.cutPos >= s.bounds.y + s.bounds.h then
                [ "Horizontal cutPos out of bounds" ]
              else
                []
          in
            posErr <> checkGuillotineTree kerf firstRect s.first <> checkGuillotineTree kerf secondRect s.second
        Vertical ->
          let
            firstW = s.cutPos - s.bounds.x
            secondW = max 0 (s.bounds.x + s.bounds.w - (s.cutPos + kerf))
            firstRect = { x: s.bounds.x, y: s.bounds.y, w: firstW, h: s.bounds.h }
            secondRect = { x: s.cutPos + kerf, y: s.bounds.y, w: secondW, h: s.bounds.h }
            posErr =
              if s.cutPos <= s.bounds.x || s.cutPos >= s.bounds.x + s.bounds.w then
                [ "Vertical cutPos out of bounds" ]
              else
                []
          in
            posErr <> checkGuillotineTree kerf firstRect s.first <> checkGuillotineTree kerf secondRect s.second
    in
      boundsErr <> subErrs

countPlacedLeaves :: GuillotineNode -> Int
countPlacedLeaves = case _ of
  EmptyLeaf _ _ -> 0
  PlacedLeaf _ -> 1
  SplitNode s -> countPlacedLeaves s.first + countPlacedLeaves s.second

-- =============================================================================
-- 1D Linear Cutting Invariant Checker
-- =============================================================================

checkInvariants1D :: Settings1D -> Array StockBar1D -> Array Part1D -> Plan1D -> Array String
checkInvariants1D rawSettings stocks parts plan =
  let
    kerf = max 0 rawSettings.kerf
    requested = foldl (\acc p -> acc + max 0 p.qty) 0 parts
    placedCount = foldl (\acc b -> acc + Array.length b.parts) 0 plan.bars
    unplacedCount = foldl (\acc u -> acc + u.qty) 0 plan.unplaced
    totalCuts = foldl (\acc b -> acc + Array.length b.cuts) 0 plan.bars
    offcutsUsed = Array.length (Array.filter _.isOffcut plan.bars)
    freshUsed = Array.length plan.bars - offcutsUsed
    countErrs =
      (if placedCount + unplacedCount /= requested then [ "1D part conservation failed: placed=" <> show placedCount <> " unplaced=" <> show unplacedCount <> " requested=" <> show requested ] else [])
        <> (if plan.metrics.totalPartsPlaced /= placedCount || plan.metrics.totalPartsUnplaced /= unplacedCount then [ "1D metrics part counts mismatch" ] else [])
        <> (if plan.metrics.barsUsed /= Array.length plan.bars || plan.metrics.offcutsUsed /= offcutsUsed || plan.metrics.freshBarsUsed /= freshUsed then [ "1D metrics bar counts mismatch" ] else [])
        <> (if plan.metrics.totalCutCount /= totalCuts then [ "1D metrics totalCutCount mismatch" ] else [])
    perPartErrs = Array.concatMap checkPart1D parts
    stockErrs = Array.concatMap checkStock1D stocks
    barErrs = Array.concatMap (checkBar1D rawSettings kerf) plan.bars
  in
    countErrs <> perPartErrs <> stockErrs <> barErrs
  where
  checkPart1D spec =
    let
      expected = max 0 spec.qty
      placed = foldl (\acc b -> acc + Array.length (Array.filter (\p -> p.partId == spec.id) b.parts)) 0 plan.bars
      unplaced = foldl (\acc u -> if u.partId == spec.id then acc + u.qty else acc) 0 plan.unplaced
    in
      if placed + unplaced /= expected then
        [ "1D part " <> spec.id <> " count mismatch: placed=" <> show placed <> " unplaced=" <> show unplaced <> " expected=" <> show expected ]
      else
        []

  checkStock1D stock =
    if stock.qty <= 0 then []
    else
      let used = Array.length (Array.filter (\b -> b.stockId == stock.id) plan.bars)
      in if used > stock.qty then [ "1D stock " <> stock.id <> " exceeded qty limit: used=" <> show used <> " limit=" <> show stock.qty ] else []

checkBar1D :: Settings1D -> Dim -> BarPlan1D -> Array String
checkBar1D settings kerf bar =
  let
    expectedTrim = if bar.isOffcut && not settings.trimOffcuts then 0 else max 0 settings.trim
    trimErr = if bar.trim /= expectedTrim then [ "Bar #" <> show bar.barIndex <> ": expected trim=" <> show expectedTrim <> ", got " <> show bar.trim ] else []
    usableEnd = bar.length - bar.trim
    boundErrs = Array.concatMap
      (\p ->
        if p.length <= 0 || p.start < bar.trim || p.start + p.length > usableEnd then
          [ "Bar #" <> show bar.barIndex <> ": part " <> p.partId <> " exceeds usable bounds [" <> show bar.trim <> "," <> show usableEnd <> "]" ]
        else
          []
      )
      bar.parts
    spacingErrs =
      let
        pairs = Array.zip bar.parts (Array.drop 1 bar.parts)
      in
        Array.concatMap
          (\(Tuple a b) ->
            if a.start + a.length + kerf > b.start then
              [ "Bar #" <> show bar.barIndex <> ": overlap or kerf violation between " <> a.partId <> " and " <> b.partId ]
            else
              []
          )
          pairs
    expectedLeftover = case Array.last bar.parts of
      Nothing -> max 0 (usableEnd - bar.trim)
      Just lp ->
        let remTail = max 0 (usableEnd - (lp.start + lp.length))
        in if remTail > 0 then max 0 (remTail - kerf) else 0
    leftoverErr =
      if bar.leftover /= expectedLeftover then
        [ "Bar #" <> show bar.barIndex <> ": expected leftover=" <> show expectedLeftover <> ", got " <> show bar.leftover ]
      else
        []
    reusableErr =
      if bar.reusable /= (bar.leftover >= max 0 settings.minOffcutDim) then
        [ "Bar #" <> show bar.barIndex <> ": reusable flag mismatch for leftover=" <> show bar.leftover ]
      else
        []
    effErr =
      if bar.efficiencyPct < 0.0 || bar.efficiencyPct > 100.0001 then
        [ "Bar #" <> show bar.barIndex <> ": invalid efficiency " <> show bar.efficiencyPct ]
      else
        []
    trims = Array.filter _.isTrim bar.cuts
    mains = Array.filter (not <<< _.isTrim) bar.cuts
    cutIdxErrs = Array.concat $ Array.mapWithIndex
      (\i c -> if c.index /= i + 1 then [ "Bar #" <> show bar.barIndex <> ": cut index mismatch" ] else [])
      bar.cuts
    cutTrimErrs =
      if bar.trim > 0 then
        if Array.length trims /= 2 then [ "Bar #" <> show bar.barIndex <> ": expected 2 end-trim cuts (D1/D2)" ]
        else Array.concat $ Array.mapWithIndex (\i c -> if c.seqNum /= i + 1 || c.measure /= bar.trim then [ "Bar #" <> show bar.barIndex <> ": bad trim cut" ] else []) trims
      else if not (Array.null trims) then
        [ "Bar #" <> show bar.barIndex <> ": expected 0 trim cuts when trim=0" ]
      else
        []
    cutMainErrs = Array.concat $ Array.mapWithIndex
      (\i c ->
        if c.seqNum /= i + 1 || c.measure <= 0 || c.position <= bar.trim || c.position > usableEnd then
          [ "Bar #" <> show bar.barIndex <> ": bad main cut #" <> show c.seqNum ]
        else
          []
      )
      mains
  in
    trimErr <> boundErrs <> spacingErrs <> leftoverErr <> reusableErr <> effErr <> cutIdxErrs <> cutTrimErrs <> cutMainErrs

-- =============================================================================
-- PDF 1.4 Structural Integrity Verifier (ASCII, xref offsets, startxref, /Length)
-- =============================================================================

verifyPdfStructure :: String -> String -> Array String
verifyPdfStructure label pdf =
  let
    nonAscii = Array.filter (\ch -> fromEnum ch >= 128) (CodeUnits.toCharArray pdf)
    asciiErr =
      if not (Array.null nonAscii) then
        [ label <> ": PDF contains " <> show (Array.length nonAscii) <> " non-ASCII code units (breaks JS/Rust byte offset parity)" ]
      else
        []
    hdrErr =
      if not (CodeUnits.take 9 pdf == "%PDF-1.4\n") then
        [ label <> ": missing %PDF-1.4 header" ]
      else
        []
    eofErr =
      if not (String.contains (Pattern "\n%%EOF\n") pdf) then
        [ label <> ": missing %%EOF trailer" ]
      else
        []
    xrefErrs = verifyXrefTable label pdf
    streamErrs = verifyStreamLengths label pdf
  in
    asciiErr <> hdrErr <> eofErr <> xrefErrs <> streamErrs

verifyXrefTable :: String -> String -> Array String
verifyXrefTable label pdf =
  case String.indexOf (Pattern "\nstartxref\n") pdf of
    Nothing -> [ label <> ": missing startxref marker" ]
    Just sxIdx ->
      let
        afterSx = CodeUnits.drop (sxIdx + 11) pdf
        sxLine = Array.head (String.split (Pattern "\n") afterSx)
      in
        case sxLine >>= Int.fromString of
          Nothing -> [ label <> ": unparseable startxref offset" ]
          Just xrefOff ->
            let
              atXref = CodeUnits.drop xrefOff pdf
            in
              if CodeUnits.take 5 atXref /= "xref\n" then
                [ label <> ": startxref (" <> show xrefOff <> ") does not point at 'xref\\n'" ]
              else
                let
                  lines = String.split (Pattern "\n") atXref
                  countLine = Array.index lines 1
                  totalObjs = case countLine of
                    Just cl -> case Array.index (String.split (Pattern " ") cl) 1 of
                      Just nStr -> Int.fromString nStr
                      Nothing -> Nothing
                    Nothing -> Nothing
                in
                  case totalObjs of
                    Nothing -> [ label <> ": unparseable xref count header" ]
                    Just n ->
                      let
                        freeLineErr =
                          if Array.index lines 2 /= Just "0000000000 65535 f " then
                            [ label <> ": xref obj 0 free entry malformed" ]
                          else
                            []
                        objErrs = Array.concatMap
                          (\objId ->
                            case Array.index lines (objId + 2) of
                              Nothing -> [ label <> ": missing xref row for obj " <> show objId ]
                              Just row ->
                                case Int.fromString (CodeUnits.take 10 row) of
                                  Nothing -> [ label <> ": invalid xref offset for obj " <> show objId ]
                                  Just off ->
                                    let
                                      expected = show objId <> " 0 obj\n"
                                      actual = CodeUnits.take (CodeUnits.length expected) (CodeUnits.drop off pdf)
                                    in
                                      if actual /= expected then
                                        [ label <> ": xref offset " <> show off <> " for obj " <> show objId <> " points at '" <> actual <> "' instead of '" <> expected <> "'" ]
                                      else
                                        []
                          )
                          (Array.range 1 (n - 1))
                      in
                        freeLineErr <> objErrs

verifyStreamLengths :: String -> String -> Array String
verifyStreamLengths label pdf = go 0 []
  where
  go cursor errs =
    let rest = CodeUnits.drop cursor pdf
    in case String.indexOf (Pattern "<< /Length ") rest of
      Nothing -> errs
      Just relPos ->
        let
          afterKey = CodeUnits.drop (relPos + 11) rest
        in
          case String.indexOf (Pattern " >>\nstream\n") afterKey of
            Nothing -> Array.snoc errs (label <> ": malformed stream header after /Length")
            Just endLen ->
              let
                lenStr = CodeUnits.take endLen afterKey
                streamStart = CodeUnits.drop (endLen + 11) afterKey
              in
                case Int.fromString lenStr, String.indexOf (Pattern "endstream") streamStart of
                  Just declaredLen, Just actualLen ->
                    let
                      errs' =
                        if declaredLen /= actualLen then
                          Array.snoc errs (label <> ": stream /Length mismatch declared=" <> show declaredLen <> " actual=" <> show actualLen)
                        else
                          errs
                      nextCursor = cursor + relPos + 11 + endLen + 11 + actualLen + 9
                    in
                      go nextCursor errs'
                  _, _ ->
                    Array.snoc errs (label <> ": could not parse stream /Length or endstream")

-- =============================================================================
-- Fixtures
-- =============================================================================

ply2440 :: StockSheet
ply2440 =
  { id: "ply-18"
  , label: "Birch Plywood 18mm (2440x1220)"
  , length: mmToDim 2440.0
  , width: mmToDim 1220.0
  , qty: Nothing
  , cost: 68.0
  , hasGrain: true
  , isOffcut: false
  }

mdf2440 :: StockSheet
mdf2440 =
  { id: "mdf-18"
  , label: "MDF 18mm (2440x1220)"
  , length: mmToDim 2440.0
  , width: mmToDim 1220.0
  , qty: Nothing
  , cost: 42.0
  , hasGrain: false
  , isOffcut: false
  }

-- =============================================================================
-- 10 Comprehensive Test Suites
-- =============================================================================

testBookshelf :: TestResult
testBookshelf =
  let
    settings = defaultSettings { kerf = mmToDim 3.2, trim = mmToDim 10.0 }
    parts =
      [ { id: "side", label: "Side Panel", length: mmToDim 1600.0, width: mmToDim 300.0, qty: 2, grain: GrainLength, banding: { top: true, bottom: false, left: false, right: false } }
      , { id: "shelf", label: "Shelf", length: mmToDim 764.0, width: mmToDim 285.0, qty: 5, grain: GrainLength, banding: { top: true, bottom: false, left: false, right: false } }
      , { id: "topbot", label: "Top / Bottom", length: mmToDim 764.0, width: mmToDim 300.0, qty: 2, grain: GrainLength, banding: { top: true, bottom: false, left: false, right: false } }
      , { id: "plinth", label: "Plinth", length: mmToDim 764.0, width: mmToDim 80.0, qty: 2, grain: GrainLength, banding: noBanding }
      ]
    plan = solve settings [ ply2440 ] parts
    invErrs = checkInvariants settings [ ply2440 ] parts plan
    -- Regression check (mbh8358): 4 trim cuts D1..D4, then main cut #1 = 1600 mm Vertical!
    firstMainErrs = case Array.head plan.sheets of
      Nothing -> [ "Expected 1 sheet" ]
      Just sh ->
        let
          mains = Array.filter (not <<< _.isTrim) sh.cuts
        in
          case Array.head mains of
            Nothing -> [ "Expected at least one main cut" ]
            Just c1 ->
              (if c1.seqNum /= 1 then [ "First main cut seqNum must be 1" ] else [])
                <> (if c1.orientation /= Vertical then [ "First main cut on bookshelf must be Vertical" ] else [])
                <> (if c1.measureFromEdge /= mmToDim 1600.0 then [ "First main cut fence setting must be 1600 mm, got " <> show c1.measureFromEdge ] else [])
    -- Also verify trim=0 produces 0 trim cuts and starts main cuts directly at index=1, seqNum=1
    noTrimSettings = settings { trim = 0 }
    planNoTrim = solve noTrimSettings [ ply2440 ] parts
    noTrimInv = checkInvariants noTrimSettings [ ply2440 ] parts planNoTrim
    expectErrs =
      (if plan.metrics.totalPartsUnplaced /= 0 then [ "Expected 0 unplaced" ] else [])
        <> (if plan.metrics.sheetsUsed /= 1 then [ "Expected 1 sheet for 1600mm bookshelf, got " <> show plan.metrics.sheetsUsed ] else [])
        <> (if Int.round plan.metrics.totalEdgeBandingMm /= 8548 then [ "Expected 8548mm banding, got " <> show plan.metrics.totalEdgeBandingMm ] else [])
  in
    { name: "Bookshelf + 2D cut sequence (D1..D4 trim separation & #1 = 1600mm)"
    , errors: invErrs <> firstMainErrs <> noTrimInv <> expectErrs
    , summary: show plan.metrics.sheetsUsed <> " sheet, " <> show (Int.round plan.metrics.overallEfficiencyPct) <> "% eff, " <> show plan.metrics.totalCutCount <> " cuts, #1=1600mm V"
    }

testOffcutPriorityAndTrim :: TestResult
testOffcutPriorityAndTrim =
  let
    offcut =
      { id: "offcut-1"
      , label: "Shop Offcut (900x650)"
      , length: mmToDim 900.0
      , width: mmToDim 650.0
      , qty: Just 1
      , cost: 0.0
      , hasGrain: false
      , isOffcut: true
      }
    settings = defaultSettings { kerf = mmToDim 3.0, trim = mmToDim 10.0, trimOffcuts = false }
    parts =
      [ { id: "p1", label: "Drawer Front", length: mmToDim 420.0, width: mmToDim 200.0, qty: 4, grain: GrainFree, banding: allBanding }
      ]
    plan = solve settings [ ply2440, offcut ] parts
    invErrs = checkInvariants settings [ ply2440, offcut ] parts plan
    -- Test trimOffcuts = false vs trimOffcuts = true on tight 900x400 offcut with 900x400 part
    tightOffcut = offcut { id = "tight-off", length = mmToDim 900.0, width = mmToDim 400.0 }
    tightPart = [ { id: "tp", label: "Exact Fit", length: mmToDim 900.0, width: mmToDim 400.0, qty: 1, grain: GrainLength, banding: noBanding } ]
    planUntrimmed = solve (defaultSettings { trim = mmToDim 10.0, trimOffcuts = false }) [ tightOffcut ] tightPart
    planTrimmed = solve (defaultSettings { trim = mmToDim 10.0, trimOffcuts = true }) [ tightOffcut ] tightPart
    -- Test minOffcutDim threshold: 1000x500 sheet with one 850x500 part and kerf=0 -> 150x500 offcut!
    threshSheet = { id: "th", label: "Thresh", length: mmToDim 1000.0, width: mmToDim 500.0, qty: Just 1, cost: 10.0, hasGrain: true, isOffcut: false }
    threshPart = [ { id: "p", label: "Main", length: mmToDim 850.0, width: mmToDim 500.0, qty: 1, grain: GrainLength, banding: noBanding } ]
    planKeep = solve (defaultSettings { kerf = 0, trim = 0, minOffcutDim = mmToDim 150.0 }) [ threshSheet ] threshPart
    planScrap = solve (defaultSettings { kerf = 0, trim = 0, minOffcutDim = mmToDim 150.1 }) [ threshSheet ] threshPart
    keepReusableCount = case Array.head planKeep.sheets of
      Just sh -> Array.length (Array.filter _.reusable sh.offcuts)
      Nothing -> -1
    scrapReusableCount = case Array.head planScrap.sheets of
      Just sh -> Array.length (Array.filter _.reusable sh.offcuts)
      Nothing -> -1
    expectErrs =
      (if plan.metrics.offcutsUsed /= 1 then [ "Expected shop offcut to be used first" ] else [])
        <> (if plan.metrics.freshSheetsUsed /= 0 then [ "Expected 0 fresh sheets when offcut suffices" ] else [])
        <> (if plan.metrics.totalCost /= 0.0 then [ "Expected cost 0.0 when using free offcut" ] else [])
        <> (if planUntrimmed.metrics.totalPartsPlaced /= 1 then [ "trimOffcuts=false should allow 900x400 part on 900x400 offcut" ] else [])
        <> (if planTrimmed.metrics.totalPartsUnplaced /= 1 then [ "trimOffcuts=true with 10mm trim MUST reject 900x400 part on 900x400 offcut" ] else [])
        <> (if keepReusableCount /= 1 then [ "150mm leftover with minOffcutDim=150mm must be reusable" ] else [])
        <> (if scrapReusableCount /= 0 then [ "150mm leftover with minOffcutDim=150.1mm must be scrap" ] else [])
  in
    { name: "Offcut priority, trimOffcuts toggle, and minOffcutDim boundary (2D)"
    , errors: invErrs <> expectErrs
    , summary: "offcut priority, trimOffcuts false/true, and 150.0 vs 150.1mm threshold OK"
    }

testExactKerfBoundary :: TestResult
testExactKerfBoundary =
  let
    exactSheet =
      { id: "s-exact"
      , label: "Exact 1003.2x500"
      , length: mmToDim 1003.2
      , width: mmToDim 500.0
      , qty: Nothing
      , cost: 10.0
      , hasGrain: true
      , isOffcut: false
      }
    tooShortSheet = exactSheet { id = "s-short", length = mmToDim 1003.1 }
    settings = defaultSettings { kerf = mmToDim 3.2, trim = 0 }
    parts =
      [ { id: "sq", label: "Square 500", length: mmToDim 500.0, width: mmToDim 500.0, qty: 2, grain: GrainLength, banding: noBanding } ]
    planExact = solve settings [ exactSheet ] parts
    planShort = solve settings [ tooShortSheet ] parts
    inv1 = checkInvariants settings [ exactSheet ] parts planExact
    inv2 = checkInvariants settings [ tooShortSheet ] parts planShort
    expectErrs =
      (if planExact.metrics.sheetsUsed /= 1 then [ "1003.2mm sheet should fit two 500mm parts with 3.2mm kerf" ] else [])
        <> (if planShort.metrics.sheetsUsed /= 2 then [ "1003.1mm sheet MUST require 2 sheets with 3.2mm kerf, got " <> show planShort.metrics.sheetsUsed ] else [])
  in
    { name: "Exact 0.1mm kerf boundary (1003.2mm vs 1003.1mm)"
    , errors: inv1 <> inv2 <> expectErrs
    , summary: "exact=1 sheet, short=2 sheets"
    }

testGrainLockRejection :: TestResult
testGrainLockRejection =
  let
    tallSheet =
      { id: "s-grain"
      , label: "Grain Sheet 1200x2000"
      , length: mmToDim 1200.0
      , width: mmToDim 2000.0
      , qty: Nothing
      , cost: 50.0
      , hasGrain: true
      , isOffcut: false
      }
    settings = defaultSettings
    lockedPart = [ { id: "long", label: "Long Rail", length: mmToDim 1500.0, width: mmToDim 400.0, qty: 1, grain: GrainLength, banding: noBanding } ]
    widthGrainPart = [ { id: "long", label: "Long Rail", length: mmToDim 1500.0, width: mmToDim 400.0, qty: 1, grain: GrainWidth, banding: noBanding } ]
    rotPart = [ { id: "long", label: "Long Rail", length: mmToDim 1500.0, width: mmToDim 400.0, qty: 1, grain: GrainFree, banding: noBanding } ]
    planLocked = solve settings [ tallSheet ] lockedPart
    planWidthGrain = solve settings [ tallSheet ] widthGrainPart
    planRot = solve settings [ tallSheet ] rotPart
    inv1 = checkInvariants settings [ tallSheet ] lockedPart planLocked
    inv2 = checkInvariants settings [ tallSheet ] widthGrainPart planWidthGrain
    inv3 = checkInvariants settings [ tallSheet ] rotPart planRot
    expectErrs =
      (if planLocked.metrics.totalPartsUnplaced /= 1 then [ "GrainLength part exceeding sheet length MUST remain unplaced" ] else [])
        <> (if planWidthGrain.metrics.totalPartsPlaced /= 1 then [ "GrainWidth part (width 400 <= 1200, length 1500 <= 2000) MUST rotate and fit" ] else [])
        <> (if planRot.metrics.totalPartsPlaced /= 1 then [ "GrainFree part should rotate and fit" ] else [])
  in
    { name: "Strict 3-state grain enforcement (GrainLength vs GrainWidth vs GrainFree)"
    , errors: inv1 <> inv2 <> inv3 <> expectErrs
    , summary: "GrainLength=unplaced, GrainWidth=rotated OK, GrainFree=rotated OK"
    }

testLargeCabinetRun :: TestResult
testLargeCabinetRun =
  let
    settings = defaultSettings { kerf = mmToDim 3.2, trim = mmToDim 5.0 }
    parts =
      [ { id: "cab-side", label: "Cabinet Side", length: mmToDim 720.0, width: mmToDim 560.0, qty: 12, grain: GrainFree, banding: { top: true, bottom: false, left: false, right: false } }
      , { id: "cab-bot", label: "Cabinet Bottom", length: mmToDim 564.0, width: mmToDim 560.0, qty: 6, grain: GrainFree, banding: { top: true, bottom: false, left: false, right: false } }
      , { id: "cab-rail", label: "Top Rail", length: mmToDim 564.0, width: mmToDim 100.0, qty: 12, grain: GrainFree, banding: noBanding }
      , { id: "cab-shelf", label: "Adjustable Shelf", length: mmToDim 562.0, width: mmToDim 520.0, qty: 12, grain: GrainFree, banding: { top: true, bottom: false, left: false, right: false } }
      , { id: "drw-side", label: "Drawer Side", length: mmToDim 500.0, width: mmToDim 140.0, qty: 16, grain: GrainFree, banding: noBanding }
      , { id: "drw-fb", label: "Drawer Front/Back", length: mmToDim 510.0, width: mmToDim 140.0, qty: 16, grain: GrainFree, banding: noBanding }
      ]
    plan = solve settings [ mdf2440 ] parts
    invErrs = checkInvariants settings [ mdf2440 ] parts plan
    expectErrs =
      (if plan.metrics.totalPartsUnplaced /= 0 then [ "Expected all 74 parts placed" ] else [])
        <> (if plan.metrics.overallEfficiencyPct < 80.0 then [ "Expected > 80% efficiency on 74-part kitchen run, got " <> show plan.metrics.overallEfficiencyPct ] else [])
  in
    { name: "Large 74-part kitchen cabinet run (MDF, rotatable)"
    , errors: invErrs <> expectErrs
    , summary: show plan.metrics.sheetsUsed <> " sheets, " <> show (Int.round plan.metrics.overallEfficiencyPct) <> "% eff, " <> show plan.metrics.totalCutCount <> " cuts, strategy=" <> show plan.strategy
    }

testEdgeCases :: TestResult
testEdgeCases =
  let
    zeroSettings = defaultSettings { kerf = 0, trim = 0 }
    planEmpty = solve zeroSettings [] []
    invEmpty = checkInvariants zeroSettings [] [] planEmpty
    samplePlaced :: PlacedPart
    samplePlaced =
      { partId: "b"
      , instanceIndex: 1
      , label: "Banded"
      , x: 0
      , y: 0
      , w: mmToDim 200.0
      , h: mmToDim 400.0
      , origLength: mmToDim 400.0
      , origWidth: mmToDim 200.0
      , rotated: true
      , banding: { top: true, bottom: false, left: true, right: false }
      }
    eb = effectiveBanding samplePlaced
    bandingErrs =
      (if not (eb.right && eb.top && not eb.bottom && not eb.left) then [ "Rotated edge banding mapping wrong" ] else [])
        <> (if bandingLengthForPart samplePlaced /= mmToDim 600.0 then [ "Expected 600mm banding length" ] else [])
  in
    { name: "Edge cases (empty input, kerf=0, rotated edge-banding)"
    , errors: invEmpty <> bandingErrs
    , summary: "all edge checks passed"
    }

testFormatCsvDxfAndPresets :: TestResult
testFormatCsvDxfAndPresets =
  let
    impParsed1 = parseDim Imperial "24 3/8"
    impParsed2 = parseDim Imperial "3/4"
    metParsed = parseDim Metric "3,2"
    cmParsed1 = parseDim Centimeters "76,4"
    cmParsed2 = parseDim Centimeters "0.32"
    impFmt = formatDim Imperial (mmToDim 619.125)
    cmFmt1 = formatDim Centimeters (mmToDim 764.0)
    cmFmt2 = formatDimBare Centimeters (mmToDim 3.2)
    cmFmt3 = formatDimBare Centimeters (mmToDim 1600.0)
    mathSub = parseDim Metric "800 - 36"
    mathParen = parseDim Metric "(1200 - 3*18) / 2"
    mathCm = parseDim Centimeters "76,4 + 0,32"
    mathImp = parseDim Imperial "24 3/8 - 3/4"
    mathDivZero = parseDim Metric "100 / 0"
    mathBad = parseDim Metric "(100 + 20"
    -- Test CSV with header, all 3 grain modes (free, length/L/no/lock, width/W/largeur), and math expressions
    csvSample =
      "Label,Length,Width,Qty,Grain\n"
        <> "Side Panel, 800 - 36, 300, 2, L\n"
        <> "Shelf; (1200 - 3*18) / 2; 285; 5; width\n"
        <> "Back\t800\t400\t1\tno\n"
        <> "FreePart, 500, 300, 1, yes\n"
        <> "LargeurFr, 400, 250, 2, largeur\n"
    csvParts = parsePartsCsv Metric 0 csvSample
    csvGrainErrs = case csvParts of
      [ p1, p2, p3, p4, p5 ] ->
        (if p1.length /= 7640 || p1.grain /= GrainLength then [ "CSV row 1 math/L grain mismatch" ] else [])
          <> (if p2.length /= 5730 || p2.grain /= GrainWidth then [ "CSV row 2 math/width grain mismatch" ] else [])
          <> (if p3.grain /= GrainLength then [ "CSV row 3 'no' must map to GrainLength" ] else [])
          <> (if p4.grain /= GrainFree then [ "CSV row 4 'yes' must map to GrainFree" ] else [])
          <> (if p5.grain /= GrainWidth then [ "CSV row 5 'largeur' must map to GrainWidth" ] else [])
      _ -> [ "Expected 5 CSV parts, got " <> show (Array.length csvParts) ]
    -- Verify DXF has all 5 layers (SHEET, TRIM when trim>0, PARTS, CUTS, LABELS) across mm, cm, and inches
    dxfLayerCheck unit sh =
      let
        dxf = exportSheetDxf unit sh
        layers = if sh.trim > 0 then [ "SHEET", "TRIM", "PARTS", "CUTS", "LABELS" ] else [ "SHEET", "PARTS", "CUTS", "LABELS" ]
        missing = Array.filter (\ly -> not (String.contains (Pattern ("\n" <> ly <> "\n")) dxf)) layers
      in
        (if not (String.contains (Pattern "SECTION") dxf && String.contains (Pattern "EOF") dxf) then [ "Invalid DXF structure" ] else [])
          <> (if not (Array.null missing) then [ "DXF missing layers: " <> String.joinWith "," missing ] else [])
    presetErrs =
      Array.concatMap
        ( \pr ->
            let
              plan = solve pr.settings pr.stocks pr.parts
              inv = checkInvariants pr.settings pr.stocks pr.parts plan
              unp = if plan.metrics.totalPartsUnplaced /= 0 then [ "Preset " <> pr.id <> " had unplaced parts" ] else []
              svgDxfOk = case Array.head plan.sheets of
                Nothing -> [ "Preset " <> pr.id <> " produced no sheets" ]
                Just sh ->
                  let svg = renderSheetSvg (defaultRenderOptions pr.unit) sh
                  in
                    (if not (String.contains (Pattern "<svg") svg && String.contains (Pattern "</svg>") svg) then [ "Invalid SVG for preset " <> pr.id ] else [])
                      <> dxfLayerCheck Metric sh
                      <> dxfLayerCheck Centimeters sh
                      <> dxfLayerCheck Imperial sh
            in
              inv <> unp <> svgDxfOk
        )
        allPresets
    errs =
      (if impParsed1 /= Just 6191 then [ "Expected 24 3/8 in -> 6191, got " <> show impParsed1 ] else [])
        <> (if impParsed2 /= Just 191 then [ "Expected 3/4 in -> 191, got " <> show impParsed2 ] else [])
        <> (if metParsed /= Just 32 then [ "Expected 3,2 mm -> 32, got " <> show metParsed ] else [])
        <> (if cmParsed1 /= Just 7640 then [ "Expected 76,4 cm -> 7640, got " <> show cmParsed1 ] else [])
        <> (if cmParsed2 /= Just 32 then [ "Expected 0.32 cm -> 32, got " <> show cmParsed2 ] else [])
        <> (if impFmt /= "24 3/8\"" then [ "Expected 24 3/8\", got " <> impFmt ] else [])
        <> (if cmFmt1 /= "76.4 cm" then [ "Expected 76.4 cm, got " <> cmFmt1 ] else [])
        <> (if cmFmt2 /= "0.32" then [ "Expected 0.32, got " <> cmFmt2 ] else [])
        <> (if cmFmt3 /= "160" then [ "Expected 160, got " <> cmFmt3 ] else [])
        <> (if mathSub /= Just 7640 then [ "Expected 800 - 36 -> 7640" ] else [])
        <> (if mathParen /= Just 5730 then [ "Expected (1200 - 3*18) / 2 -> 5730" ] else [])
        <> (if mathCm /= Just 7672 then [ "Expected 76,4 + 0,32 cm -> 7672" ] else [])
        <> (if mathImp /= Just 6001 then [ "Expected 24 3/8 - 3/4 in -> 6001" ] else [])
        <> (if mathDivZero /= Nothing then [ "Expected division by zero -> Nothing" ] else [])
        <> (if mathBad /= Nothing then [ "Expected unclosed paren -> Nothing" ] else [])
        <> (if formatDimBare Metric 32 /= "3.2" then [ "Expected 3.2" ] else [])
        <> csvGrainErrs
        <> presetErrs
  in
    { name: "Format, math formulas, CSV grain tokens, 5-layer DXF (mm/cm/in), 2D presets"
    , errors: errs
    , summary: show (Array.length allPresets) <> " presets + 5 DXF layers (3 units) + CSV grain/math OK"
    }

testLinear1DInvariants :: TestResult
testLinear1DInvariants =
  let
    -- 1. Exact kerf boundary: two 500mm pieces + 3.2mm kerf = 1003.2mm vs 1003.1mm
    sExact = [ { id: "b1", label: "Exact 1003.2", length: mmToDim 1003.2, qty: 0, cost: 5.0, isOffcut: false } ]
    sShort = [ { id: "b2", label: "Short 1003.1", length: mmToDim 1003.1, qty: 0, cost: 5.0, isOffcut: false } ]
    sets = { kerf: mmToDim 3.2, trim: 0, trimOffcuts: false, minOffcutDim: mmToDim 200.0 }
    parts = [ { id: "p", label: "Tasseau 500", length: mmToDim 500.0, qty: 2 } ]
    pExact = solve1D sets sExact parts
    pShort = solve1D sets sShort parts
    invExact = checkInvariants1D sets sExact parts pExact
    invShort = checkInvariants1D sets sShort parts pShort

    -- 2. Finite qty, offcut priority, and trimOffcuts false vs true
    barsMix =
      [ { id: "fresh", label: "Neuf 2400", length: mmToDim 2400.0, qty: 1, cost: 8.0, isOffcut: false }
      , { id: "off", label: "Chute 1000", length: mmToDim 1000.0, qty: 1, cost: 0.0, isOffcut: true }
      ]
    setsTrimNoOff = { kerf: mmToDim 3.0, trim: mmToDim 10.0, trimOffcuts: false, minOffcutDim: mmToDim 250.0 }
    setsTrimWithOff = setsTrimNoOff { trimOffcuts = true }
    partsFitOff = [ { id: "m", label: "Montant 1000", length: mmToDim 1000.0, qty: 1 } ]
    pOffFree = solve1D setsTrimNoOff barsMix partsFitOff
    pOffTrimmed = solve1D setsTrimWithOff barsMix partsFitOff
    invOff1 = checkInvariants1D setsTrimNoOff barsMix partsFitOff pOffFree
    invOff2 = checkInvariants1D setsTrimWithOff barsMix partsFitOff pOffTrimmed

    -- 3. Edge cases: piece > usable bar, empty stock, qty = 0, kerf = 0, 2*trim >= bar.length
    pEmptyStock = solve1D sets [] parts
    invEmptyStock = checkInvariants1D sets [] parts pEmptyStock
    pZeroQty = solve1D sets sExact [ { id: "z", label: "Zero", length: mmToDim 500.0, qty: 0 } ]
    invZeroQty = checkInvariants1D sets sExact [ { id: "z", label: "Zero", length: mmToDim 500.0, qty: 0 } ] pZeroQty
    setsZeroKerf = { kerf: 0, trim: 0, trimOffcuts: false, minOffcutDim: mmToDim 150.0 }
    bars1000 = [ { id: "k0", label: "Bar 1000", length: mmToDim 1000.0, qty: 1, cost: 3.0, isOffcut: false } ]
    pKerf0 = solve1D setsZeroKerf bars1000 [ { id: "p500", label: "Half", length: mmToDim 500.0, qty: 2 } ]
    invKerf0 = checkInvariants1D setsZeroKerf bars1000 [ { id: "p500", label: "Half", length: mmToDim 500.0, qty: 2 } ] pKerf0
    setsHugeTrim = { kerf: mmToDim 3.0, trim: mmToDim 500.0, trimOffcuts: true, minOffcutDim: mmToDim 100.0 }
    pHugeTrim = solve1D setsHugeTrim bars1000 [ { id: "sm", label: "Small", length: mmToDim 100.0, qty: 1 } ]
    invHugeTrim = checkInvariants1D setsHugeTrim bars1000 [ { id: "sm", label: "Small", length: mmToDim 100.0, qty: 1 } ] pHugeTrim
    pTooLong = solve1D sets bars1000 [ { id: "tl", label: "Too long", length: mmToDim 1500.0, qty: 1 } ]
    invTooLong = checkInvariants1D sets bars1000 [ { id: "tl", label: "Too long", length: mmToDim 1500.0, qty: 1 } ] pTooLong
    -- 4. minOffcutDim 1D boundary (850mm on 1000mm kerf=0 -> 150mm leftover)
    p1dKeep = solve1D (setsZeroKerf { minOffcutDim = mmToDim 150.0 }) bars1000 [ { id: "a", label: "850", length: mmToDim 850.0, qty: 1 } ]
    p1dScrap = solve1D (setsZeroKerf { minOffcutDim = mmToDim 150.1 }) bars1000 [ { id: "a", label: "850", length: mmToDim 850.0, qty: 1 } ]

    -- 5. All 1D presets + full invariants + SVG
    presetErrs =
      Array.concatMap
        (\pr ->
          let
            pl = solve1D pr.settings pr.stocks pr.parts
            inv = checkInvariants1D pr.settings pr.stocks pr.parts pl
            svgOk = case Array.head pl.bars of
              Nothing -> [ "1D Preset " <> pr.id <> " produced no bars" ]
              Just b ->
                let s = renderBar1DSvg pr.unit "D" b
                in if String.contains (Pattern "<svg") s && String.contains (Pattern "</svg>") s then [] else [ "Invalid 1D SVG for " <> pr.id ]
          in
            inv <> (if pl.metrics.totalPartsUnplaced /= 0 then [ "1D Preset " <> pr.id <> " had unplaced parts" ] else []) <> svgOk
        )
        allPresets1D

    csv1d = parseParts1DCsv Metric 0 "Montant, 1200 - 20, 4\nTraverse; 650; 2\n400\n"
    csv1dErr = case csv1d of
      [ c1, c2, c3 ] ->
        if c1.length /= 11800 || c1.qty /= 4 || c2.length /= 6500 || c2.qty /= 2 || c3.length /= 4000 || c3.qty /= 1 then
          [ "1D CSV parsed unexpected values" ]
        else
          []
      _ -> [ "Expected 3 1D CSV rows, got " <> show (Array.length csv1d) ]

    expectErrs =
      (if pExact.metrics.barsUsed /= 1 then [ "1D exact kerf 1003.2 should fit on 1 bar" ] else [])
        <> (if pShort.metrics.barsUsed /= 2 then [ "1D short kerf 1003.1 MUST use 2 bars" ] else [])
        <> (if pOffFree.metrics.offcutsUsed /= 1 || pOffFree.metrics.totalCost /= 0.0 then [ "1D offcut priority with trimOffcuts=false failed" ] else [])
        <> (if pOffTrimmed.metrics.offcutsUsed /= 0 || pOffTrimmed.metrics.freshBarsUsed /= 1 then [ "1D trimOffcuts=true should skip 1000mm offcut for 1000mm part and use fresh 2400mm bar" ] else [])
        <> (if pEmptyStock.metrics.totalPartsUnplaced /= 2 then [ "1D empty stock must report 2 unplaced" ] else [])
        <> (if pZeroQty.metrics.barsUsed /= 0 then [ "1D qty=0 part must use 0 bars" ] else [])
        <> (if pKerf0.metrics.barsUsed /= 1 then [ "1D kerf=0 must fit 2x500mm flush on 1000mm bar" ] else [])
        <> (if pHugeTrim.metrics.totalPartsUnplaced /= 1 then [ "1D 2*trim >= bar.length MUST not place part" ] else [])
        <> (if pTooLong.metrics.totalPartsUnplaced /= 1 then [ "1D piece > usable bar must remain unplaced" ] else [])
        <> (if not (Array.all _.reusable p1dKeep.bars) then [ "1D 150mm leftover with minOffcutDim=150mm must be reusable" ] else [])
        <> (if Array.any _.reusable p1dScrap.bars then [ "1D 150mm leftover with minOffcutDim=150.1mm must be scrap" ] else [])
  in
    { name: "1D linear optimizer (full invariants, trimOffcuts, edge cases, CSV, SVG)"
    , errors: invExact <> invShort <> invOff1 <> invOff2 <> invEmptyStock <> invZeroQty <> invKerf0 <> invHugeTrim <> invTooLong <> presetErrs <> csv1dErr <> expectErrs
    , summary: "all 1D invariants, kerf/trim/offcut boundaries, edge cases & " <> show (Array.length allPresets1D) <> " presets OK"
    }

testPdfStructuralIntegrity :: TestResult
testPdfStructuralIntegrity =
  let
    -- 1. All 2D presets
    p2dErrs = Array.concatMap
      (\pr ->
        let
          plan = solve pr.settings pr.stocks pr.parts
          pdf = exportPlan2DPdf pr.unit "fr" pr.nameFr plan
        in
          verifyPdfStructure ("2D-" <> pr.id) pdf
            <> (if CodeUnits.length pdf > 80000 then [ "2D PDF bloated: " <> pr.id ] else [])
      )
      allPresets

    -- 2. All 1D presets (framing-1d has 6 bars -> tests >5 bars multi-page pagination!)
    p1dErrs = Array.concatMap
      (\pr ->
        let
          plan = solve1D pr.settings pr.stocks pr.parts
          pdf = exportPlan1DPdf pr.unit "fr" pr.nameFr plan
          pageCheck =
            if pr.id == "framing-1d" then
              if not (String.contains (Pattern "/Count 2") pdf && String.contains (Pattern "Page 1 / 2") pdf && String.contains (Pattern "Page 2 / 2") pdf) then
                [ "1D framing-1d (6 bars) must paginate across 2 pages" ]
              else
                []
            else
              []
        in
          verifyPdfStructure ("1D-" <> pr.id) pdf <> pageCheck
      )
      allPresets1D

    -- 3. French WinAnsi accents & special PDF characters: é è ê à ç œ Œ € ≥ ( ) \
    accentName = "Étagère chêne & hêtre à 25€ (œuf/Œuvre) ≥ 10\\20 ç"
    accentPlan = solve defaultSettings [ ply2440 ] [ { id: "acc", label: accentName, length: mmToDim 600.0, width: mmToDim 300.0, qty: 1, grain: GrainFree, banding: noBanding } ]
    accentPdf = exportPlan2DPdf Metric "fr" accentName accentPlan
    accentStructErrs = verifyPdfStructure "2D-accents" accentPdf
    expectedEscapes = [ "\\351", "\\350", "\\352", "\\340", "\\347", "\\234", "\\214", "\\200", ">=", "\\(", "\\)", "\\\\" ]
    accentTokErrs = Array.concatMap
      (\tok -> if String.contains (Pattern tok) accentPdf then [] else [ "PDF missing WinAnsi/escape token: " <> tok ])
      expectedEscapes

    -- 4. 2D cut-table overflow pagination (> 24 cuts on a single sheet -> Page 1 / 2 and Page 2 / 2!)
    manyParts = [ { id: "tile", label: "Petite pièce", length: mmToDim 200.0, width: mmToDim 150.0, qty: 24, grain: GrainFree, banding: noBanding } ]
    overflowPlan = solve (defaultSettings { kerf = mmToDim 3.0, trim = mmToDim 5.0 }) [ mdf2440 ] manyParts
    overflowPdf = exportPlan2DPdf Metric "fr" "Test pagination >24 coupes" overflowPlan
    overflowStructErrs = verifyPdfStructure "2D-overflow" overflowPdf
    overflowPageErrs =
      (if not (String.contains (Pattern "/Count 2") overflowPdf) then [ "2D >24 cuts sheet must paginate to /Count 2" ] else [])
        <> (if not (String.contains (Pattern "Page 1 / 2") overflowPdf && String.contains (Pattern "Page 2 / 2") overflowPdf) then [ "2D overflow pages must be numbered Page 1 / 2 and Page 2 / 2" ] else [])
        <> (if not (String.contains (Pattern "Suite de l'ordre de coupe") overflowPdf) then [ "2D overflow page missing continuation subtitle" ] else [])

    -- 5. Empty plans (0 sheets in 2D, 0 bars in 1D)
    empty2dPdf = exportPlan2DPdf Metric "fr" "Projet vide" (solve defaultSettings [] [])
    empty1dPdf = exportPlan1DPdf Metric "en" "Empty 1D" (solve1D { kerf: 32, trim: 0, trimOffcuts: false, minOffcutDim: 1500 } [] [])
    emptyErrs =
      verifyPdfStructure "2D-empty" empty2dPdf
        <> verifyPdfStructure "1D-empty" empty1dPdf
        <> (if not (String.contains (Pattern "/Count 1") empty2dPdf && String.contains (Pattern "/Count 1") empty1dPdf) then [ "Empty PDF must contain /Count 1" ] else [])
  in
    { name: "PDF 1.4 structural integrity (ASCII, exact xref/startxref, /Length, WinAnsi, overflow, empty)"
    , errors: p2dErrs <> p1dErrs <> accentStructErrs <> accentTokErrs <> overflowStructErrs <> overflowPageErrs <> emptyErrs
    , summary: "all 2D/1D presets, French WinAnsi escapes, >24-cut & >5-bar pagination, and empty PDFs verified byte-exact"
    }

testEngineAndApplyStock :: TestResult
testEngineAndApplyStock =
  let
    -- 1. Legacy v1.0-v1.3 JSON backwards compatibility: grain="" falls back to canRotate!
    legacyLocked = toPartSpec { id: "a", label: "Old Locked", length: 15000, width: 4000, qty: 1, canRotate: false, grain: "", banding: noBanding }
    legacyFree = toPartSpec { id: "b", label: "Old Free", length: 15000, width: 4000, qty: 1, canRotate: true, grain: "", banding: noBanding }
    modernWidth = toPartSpec { id: "c", label: "Width Grain", length: 15000, width: 4000, qty: 1, canRotate: false, grain: "width", banding: noBanding }
    bcErrs =
      (if legacyLocked.grain /= GrainLength then [ "Legacy canRotate=false + empty grain must map to GrainLength" ] else [])
        <> (if legacyFree.grain /= GrainFree then [ "Legacy canRotate=true + empty grain must map to GrainFree" ] else [])
        <> (if modernWidth.grain /= GrainWidth then [ "grain='width' must take precedence over canRotate=false" ] else [])
        <> (if (fromPartSpec modernWidth).grain /= "width" || (fromPartSpec modernWidth).canRotate /= false then [ "fromPartSpec round-trip mismatch" ] else [])

    -- 2. Stock qty <= 0 -> Nothing (unlimited), qty > 0 -> Just qty
    stkInf = toStockSheet { id: "s0", label: "Inf", length: 24400, width: 12200, qty: 0, cost: 50.0, hasGrain: true, isOffcut: false }
    stkFin = toStockSheet { id: "s2", label: "Fin", length: 24400, width: 12200, qty: 2, cost: 50.0, hasGrain: true, isOffcut: false }
    qtyErrs =
      (if stkInf.qty /= Nothing then [ "qty=0 must map to Nothing (unlimited)" ] else [])
        <> (if stkFin.qty /= Just 2 then [ "qty=2 must map to Just 2" ] else [])
        <> (if (fromStockSheet stkInf).qty /= 0 then [ "Nothing must round-trip to qty=0" ] else [])

    -- 3. Direct Engine facade tests (computePlanJs, exportPdf2DJs, computePlan1DJs, exportPdf1DJs)
    p2dPreset = case Array.head allPresets of
      Just pr -> fromPreset pr
      Nothing -> { id: "", nameEn: "", nameFr: "", descEn: "", descFr: "", unit: "metric", settings: defaultSettings, stocks: [], parts: [] }
    inp2d =
      { unit: p2dPreset.unit
      , settings: p2dPreset.settings
      , stocks: p2dPreset.stocks
      , parts: p2dPreset.parts
      , render: { showCuts: true, showOffcuts: true, showBanding: true, showGrain: true, trimPrefix: "D" }
      }
    res2d = computePlanJs inp2d
    pdf2d = exportPdf2DJs inp2d "fr" p2dPreset.nameFr
    p1dPreset = case Array.head allPresets1D of
      Just pr -> fromPreset1D pr
      Nothing -> { id: "", nameEn: "", nameFr: "", descEn: "", descFr: "", unit: "metric", settings: { kerf: 32, trim: 0, trimOffcuts: false, minOffcutDim: 3000 }, stocks: [], parts: [] }
    inp1d =
      { unit: p1dPreset.unit
      , trimPrefix: "D"
      , settings: p1dPreset.settings
      , stocks: p1dPreset.stocks
      , parts: p1dPreset.parts
      }
    res1d = computePlan1DJs inp1d
    pdf1d = exportPdf1DJs inp1d "fr" p1dPreset.nameFr
    facadeErrs =
      (if res2d.metrics.sheetsUsed /= 1 || res2d.metrics.totalPartsUnplaced /= 0 then [ "computePlanJs bookshelf failed" ] else [])
        <> (if res1d.metrics.barsUsed < 1 || res1d.metrics.totalPartsUnplaced /= 0 then [ "computePlan1DJs framing failed" ] else [])
        <> verifyPdfStructure "Engine-2D-PDF" pdf2d
        <> verifyPdfStructure "Engine-1D-PDF" pdf1d

    -- 4. Pure applyCutToStock2D (finite deduction, exhausted removal, USED unlimited preservation, reusable-only offcuts)
    stocks2dIn =
      [ { id: "off-1", label: "Chute 1", length: 12000, width: 6000, qty: 1, cost: 0.0, hasGrain: false, isOffcut: true }
      , { id: "fin-2", label: "CP 18", length: 24400, width: 12200, qty: 2, cost: 30.0, hasGrain: true, isOffcut: false }
      , { id: "inf-0", label: "MDF 18", length: 24400, width: 12200, qty: 0, cost: 50.0, hasGrain: false, isOffcut: false }
      ]
    -- off-1 (1200x600) takes P1 (1150x550) -> exhausted!
    -- fin-2 (qty=2, cost 30) takes P2 (2100x950) -> 1 left + reusable offcut!
    plan2dApply = computePlanJs
      { unit: "metric"
      , settings: { kerf: 30, trim: 0, trimOffcuts: false, minOffcutDim: 2000, prioritizeCutSimplicity: false }
      , stocks: stocks2dIn
      , parts:
          [ { id: "pA", label: "P1", length: 11500, width: 5500, qty: 1, canRotate: true, grain: "free", banding: noBanding }
          , { id: "pB", label: "P2", length: 21000, width: 9500, qty: 1, canRotate: true, grain: "free", banding: noBanding }
          ]
      , render: { showCuts: false, showOffcuts: true, showBanding: false, showGrain: false, trimPrefix: "D" }
      }
    after2dWithOff = applyCutToStock2D true "Chute" stocks2dIn plan2dApply.sheets
    after2dNoOff = applyCutToStock2D false "Chute" stocks2dIn plan2dApply.sheets
    reusable2dCount = foldl (\acc sh -> acc + Array.length sh.reusableOffcuts) 0 plan2dApply.sheets
    -- Also verify an actively USED unlimited sheet (qty=0) stays qty=0 after applyCutToStock2D
    usedInfStocks = [ { id: "inf-used", label: "Inf Used", length: 24400, width: 12200, qty: 0, cost: 40.0, hasGrain: false, isOffcut: false } ]
    usedInfPlan = computePlanJs
      { unit: "metric"
      , settings: { kerf: 30, trim: 0, trimOffcuts: false, minOffcutDim: 2000, prioritizeCutSimplicity: false }
      , stocks: usedInfStocks
      , parts: [ { id: "pU", label: "PU", length: 10000, width: 8000, qty: 1, canRotate: true, grain: "free", banding: noBanding } ]
      , render: { showCuts: false, showOffcuts: true, showBanding: false, showGrain: false, trimPrefix: "D" }
      }
    afterInfUsed = applyCutToStock2D false "Chute" usedInfStocks usedInfPlan.sheets
    apply2dErrs =
      (if Array.any (\s -> s.id == "off-1") after2dNoOff then [ "Exhausted finite 2D offcut (qty=1) should be removed" ] else [])
        <> (case Array.find (\s -> s.id == "fin-2") after2dNoOff of
              Just s | s.qty == 1 -> []
              _ -> [ "Finite 2D stock (qty=2, used=1) should have qty=1 remaining" ])
        <> (case Array.find (\s -> s.id == "inf-0") after2dNoOff of
              Just s | s.qty == 0 -> []
              _ -> [ "Unlimited 2D stock (qty=0) must remain qty=0" ])
        <> (case Array.find (\s -> s.id == "inf-used") afterInfUsed of
              Just s | s.qty == 0 -> []
              _ -> [ "Actively used unlimited 2D stock (qty=0) must remain qty=0" ])
        <> (if reusable2dCount < 1 then [ "Expected at least 1 reusable offcut in 2D apply test" ] else [])
        <> (if Array.length after2dWithOff /= Array.length after2dNoOff + reusable2dCount then [ "applyCutToStock2D(true) must add exact reusable offcuts count" ] else [])

    -- 5. Pure applyCutToStock1D
    stocks1dIn =
      [ { id: "b-off", label: "Chute 1150", length: 11500, qty: 1, cost: 0.0, isOffcut: true }
      , { id: "b-fin", label: "Barre 2400", length: 24000, qty: 2, cost: 6.0, isOffcut: false }
      , { id: "b-inf", label: "Barre inf", length: 30000, qty: 0, cost: 9.0, isOffcut: false }
      ]
    plan1dApply = computePlan1DJs
      { unit: "metric"
      , trimPrefix: "D"
      , settings: { kerf: 30, trim: 0, trimOffcuts: false, minOffcutDim: 3000 }
      , stocks: stocks1dIn
      , parts:
          [ { id: "x1", label: "Montant", length: 11000, qty: 1 }
          , { id: "x2", label: "Traverse", length: 16000, qty: 1 }
          ]
      }
    after1dWithOff = applyCutToStock1D true "Chute" stocks1dIn plan1dApply.bars
    after1dNoOff = applyCutToStock1D false "Chute" stocks1dIn plan1dApply.bars
    reusable1dCount = Array.length (Array.filter (\b -> b.reusable && b.leftover > 0) plan1dApply.bars)
    apply1dErrs =
      (if Array.any (\s -> s.id == "b-off") after1dNoOff then [ "Exhausted finite 1D offcut (qty=1) should be removed" ] else [])
        <> (case Array.find (\s -> s.id == "b-fin") after1dNoOff of
              Just s | s.qty == 1 -> []
              _ -> [ "Finite 1D stock (qty=2, used=1) should have qty=1 remaining" ])
        <> (case Array.find (\s -> s.id == "b-inf") after1dNoOff of
              Just s | s.qty == 0 -> []
              _ -> [ "Unlimited 1D stock (qty=0) must remain qty=0" ])
        <> (if Array.length after1dWithOff /= Array.length after1dNoOff + reusable1dCount then [ "applyCutToStock1D(true) must add exact reusable offcuts count" ] else [])
  in
    { name: "Cutlist.Engine facade, v1.0-v1.3 JSON BC, and Apply Cut to Stock (2D & 1D)"
    , errors: bcErrs <> qtyErrs <> facadeErrs <> apply2dErrs <> apply1dErrs
    , summary: "Engine 2D/1D/PDF facade, legacy JSON BC, and 2D/1D stock deduction/reinjection OK"
    }

main :: Effect Unit
main = do
  let
    results =
      [ testBookshelf
      , testOffcutPriorityAndTrim
      , testExactKerfBoundary
      , testGrainLockRejection
      , testLargeCabinetRun
      , testEdgeCases
      , testFormatCsvDxfAndPresets
      , testLinear1DInvariants
      , testPdfStructuralIntegrity
      , testEngineAndApplyStock
      ]
  log "=== Cutlist Anti-Regression Test Suite (2D, 1D, PDF 1.4, Engine) ==="
  let failed = Array.filter (\r -> not (Array.null r.errors)) results
  _ <- Array.foldM (\_ r -> printResult r) unit results
  log ""
  if Array.null failed then do
    log ("ALL " <> show (Array.length results) <> " TEST SUITES PASSED!")
  else do
    log ("FAILED: " <> show (Array.length failed) <> " suite(s)")
    exitProcess 1

printResult :: TestResult -> Effect Unit
printResult r =
  if Array.null r.errors then
    log ("[PASS] " <> r.name <> " -> " <> r.summary)
  else do
    log ("[FAIL] " <> r.name)
    _ <- Array.foldM (\_ e -> log ("   ! " <> e)) unit r.errors
    pure unit
