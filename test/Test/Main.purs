module Test.Main where

import Prelude

import Cutlist.Export (exportSheetDxf, parsePartsCsv)
import Cutlist.Format (formatDim, formatDimBare, parseDim)
import Cutlist.Pdf (exportPlan1DPdf, exportPlan2DPdf)
import Cutlist.Presets (allPresets)
import Cutlist.Render (defaultRenderOptions, renderSheetSvg)
import Cutlist.Render1D (renderBar1DSvg)
import Cutlist.Solver (solve)
import Cutlist.Solver1D (allPresets1D, parseParts1DCsv, solve1D)
import Cutlist.Types
  ( CutOrientation(..)
  , CutPlan
  , CutSettings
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
import Data.Foldable (foldl)
import Data.Int as Int
import Data.Maybe (Maybe(..))
import Data.String as String
import Data.String.Pattern (Pattern(..))
import Effect (Effect)
import Effect.Console (log)

foreign import exitProcess :: Int -> Effect Unit

type TestResult =
  { name :: String
  , errors :: Array String
  , summary :: String
  }

-- | Verify all geometric, woodworking, and guillotine-tree invariants on a CutPlan.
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
    boundsErrs <> overlapErrs <> treeErrs <> treeCountErr <> effErr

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
-- Test Cases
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

testBookshelf :: TestResult
testBookshelf =
  let
    settings = defaultSettings { kerf = mmToDim 3.2, trim = mmToDim 10.0 }
    -- 1600mm tall bookshelf: 1600 + 3.2 + 764 = 2367.2 <= 2420 usable length!
    -- All 11 grain-locked parts fit cleanly on 1 sheet via guillotine cuts.
    parts =
      [ { id: "side", label: "Side Panel", length: mmToDim 1600.0, width: mmToDim 300.0, qty: 2, grain: GrainLength, banding: { top: true, bottom: false, left: false, right: false } }
      , { id: "shelf", label: "Shelf", length: mmToDim 764.0, width: mmToDim 285.0, qty: 5, grain: GrainLength, banding: { top: true, bottom: false, left: false, right: false } }
      , { id: "topbot", label: "Top / Bottom", length: mmToDim 764.0, width: mmToDim 300.0, qty: 2, grain: GrainLength, banding: { top: true, bottom: false, left: false, right: false } }
      , { id: "plinth", label: "Plinth", length: mmToDim 764.0, width: mmToDim 80.0, qty: 2, grain: GrainLength, banding: noBanding }
      ]
    plan = solve settings [ ply2440 ] parts
    invErrs = checkInvariants settings [ ply2440 ] parts plan
    expectErrs =
      (if plan.metrics.totalPartsUnplaced /= 0 then [ "Expected 0 unplaced" ] else [])
        <> (if plan.metrics.sheetsUsed /= 1 then [ "Expected 1 sheet for 1600mm bookshelf, got " <> show plan.metrics.sheetsUsed ] else [])
        -- Edge banding: 2*1600 + 5*764 + 2*764 = 3200 + 3820 + 1528 = 8548 mm
        <> (if Int.round plan.metrics.totalEdgeBandingMm /= 8548 then [ "Expected 8548mm banding, got " <> show plan.metrics.totalEdgeBandingMm ] else [])
  in
    { name: "Bookshelf (11 grain-locked parts, trim=10mm, kerf=3.2mm)"
    , errors: invErrs <> expectErrs
    , summary: show plan.metrics.sheetsUsed <> " sheet, " <> show (Int.round plan.metrics.overallEfficiencyPct) <> "% eff, " <> show plan.metrics.totalCutCount <> " cuts, strategy=" <> show plan.strategy
    }

testOffcutPriority :: TestResult
testOffcutPriority =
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
    expectErrs =
      (if plan.metrics.offcutsUsed /= 1 then [ "Expected shop offcut to be used first" ] else [])
        <> (if plan.metrics.freshSheetsUsed /= 0 then [ "Expected 0 fresh sheets when offcut suffices, got " <> show plan.metrics.freshSheetsUsed ] else [])
        <> (if plan.metrics.totalCost /= 0.0 then [ "Expected cost 0.0 when using free offcut" ] else [])
  in
    { name: "Offcut reuse priority (0 fresh sheets bought)"
    , errors: invErrs <> expectErrs
    , summary: show plan.metrics.offcutsUsed <> " offcut used, cost=" <> show plan.metrics.totalCost
    }

testExactKerfBoundary :: TestResult
testExactKerfBoundary =
  let
    -- Two 500mm parts + 3.2mm kerf = 1003.2mm exact fit!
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
    -- Sheet is 1200x2000 with grain along length (1200).
    -- Part is 1500x400 with locked grain -> MUST NOT rotate to fit 2000!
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
    -- Test effectiveBanding rotation mapping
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

testFormatAndExport :: TestResult
testFormatAndExport =
  let
    impParsed1 = parseDim Imperial "24 3/8"
    impParsed2 = parseDim Imperial "3/4"
    metParsed = parseDim Metric "3,2"
    cmParsed1 = parseDim Centimeters "76,4"
    cmParsed2 = parseDim Centimeters "0.32"
    impFmt = formatDim Imperial (mmToDim 619.125) -- 24 3/8 in
    cmFmt1 = formatDim Centimeters (mmToDim 764.0) -- 76.4 cm
    cmFmt2 = formatDimBare Centimeters (mmToDim 3.2) -- 0.32
    cmFmt3 = formatDimBare Centimeters (mmToDim 1600.0) -- 160
    mathSub = parseDim Metric "800 - 36"
    mathParen = parseDim Metric "(1200 - 3*18) / 2"
    mathCm = parseDim Centimeters "76,4 + 0,32"
    mathImp = parseDim Imperial "24 3/8 - 3/4"
    mathDivZero = parseDim Metric "100 / 0"
    mathBad = parseDim Metric "(100 + 20"
    csvSample =
      "Label,Length,Width,Qty\n"
        <> "Side Panel, 1600, 300, 2\n"
        <> "Shelf; 764; 285; 5\n"
        <> "Back\t800\t400\t1\tno\n"
    csvParts = parsePartsCsv Metric 0 csvSample
    presetErrs =
      Array.concatMap
        ( \pr ->
            let
              plan = solve pr.settings pr.stocks pr.parts
              inv = checkInvariants pr.settings pr.stocks pr.parts plan
              unp = if plan.metrics.totalPartsUnplaced /= 0 then [ "Preset " <> pr.id <> " had unplaced parts" ] else []
              svgOk = case Array.head plan.sheets of
                Nothing -> [ "Preset " <> pr.id <> " produced no sheets" ]
                Just sh ->
                  let
                    svg = renderSheetSvg (defaultRenderOptions pr.unit) sh
                    dxf = exportSheetDxf pr.unit sh
                  in
                    (if not (String.contains (Pattern "<svg") svg && String.contains (Pattern "</svg>") svg) then [ "Invalid SVG for preset " <> pr.id ] else [])
                      <> (if not (String.contains (Pattern "SECTION") dxf && String.contains (Pattern "EOF") dxf && String.contains (Pattern "PARTS") dxf) then [ "Invalid DXF for preset " <> pr.id ] else [])
              pdf = exportPlan2DPdf pr.unit "fr" pr.nameFr plan
              pdfErrs =
                (if not (String.contains (Pattern "%PDF-1.4") pdf && String.contains (Pattern "%%EOF") pdf && String.contains (Pattern "WinAnsiEncoding") pdf) then [ "Invalid 2D PDF for preset " <> pr.id ] else [])
                  <> (if String.length pdf > 80000 then [ "2D PDF unexpectedly bloated for preset " <> pr.id <> ": " <> show (String.length pdf) ] else [])
            in
              inv <> unp <> svgOk <> pdfErrs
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
        <> (if mathSub /= Just 7640 then [ "Expected 800 - 36 -> 7640, got " <> show mathSub ] else [])
        <> (if mathParen /= Just 5730 then [ "Expected (1200 - 3*18) / 2 -> 5730, got " <> show mathParen ] else [])
        <> (if mathCm /= Just 7672 then [ "Expected 76,4 + 0,32 cm -> 7672, got " <> show mathCm ] else [])
        <> (if mathImp /= Just 6001 then [ "Expected 24 3/8 - 3/4 in -> 6001, got " <> show mathImp ] else [])
        <> (if mathDivZero /= Nothing then [ "Expected division by zero -> Nothing" ] else [])
        <> (if mathBad /= Nothing then [ "Expected unclosed paren -> Nothing" ] else [])
        <> (if formatDimBare Metric 32 /= "3.2" then [ "Expected 3.2, got " <> formatDimBare Metric 32 ] else [])
        <> (if Array.length csvParts /= 3 then [ "Expected 3 CSV parts (header skipped), got " <> show (Array.length csvParts) ] else [])
        <> presetErrs
  in
    { name: "Format, Imperial fractions, CSV import, SVG & DXF export, all Presets"
    , errors: errs
    , summary: show (Array.length allPresets) <> " presets verified (invariants + SVG + DXF), CSV & fractions OK"
    }

testLinear1DAndPdf :: TestResult
testLinear1DAndPdf =
  let
    -- 1. Exact kerf boundary: two 500mm pieces + 3.2mm kerf = 1003.2mm exact fit vs 1003.1mm needs 2 bars
    sExact = [ { id: "b1", label: "Exact 1003.2", length: mmToDim 1003.2, qty: 0, cost: 5.0, isOffcut: false } ]
    sShort = [ { id: "b2", label: "Short 1003.1", length: mmToDim 1003.1, qty: 0, cost: 5.0, isOffcut: false } ]
    sets = { kerf: mmToDim 3.2, trim: 0, trimOffcuts: false, minOffcutDim: mmToDim 200.0 }
    parts = [ { id: "p", label: "Tasseau 500", length: mmToDim 500.0, qty: 2 } ]
    pExact = solve1D sets sExact parts
    pShort = solve1D sets sShort parts
    -- 2. All 1D presets + offcut prioritization + SVG + lightweight Vector PDF (< 40 KB)
    presetErrs =
      Array.concatMap
        (\pr ->
          let
            pl = solve1D pr.settings pr.stocks pr.parts
            svgOk = case Array.head pl.bars of
              Nothing -> [ "1D Preset " <> pr.id <> " produced no bars" ]
              Just b ->
                let s = renderBar1DSvg pr.unit "D" b
                in if String.contains (Pattern "<svg") s && String.contains (Pattern "</svg>") s then [] else [ "Invalid 1D SVG for " <> pr.id ]
            pdf = exportPlan1DPdf pr.unit "fr" pr.nameFr pl
            pdfOk =
              (if String.contains (Pattern "%PDF-1.4") pdf && String.contains (Pattern "%%EOF") pdf then [] else [ "Invalid 1D PDF for " <> pr.id ])
                <> (if String.length pdf > 40000 then [ "1D PDF too large: " <> show (String.length pdf) ] else [])
          in
            (if pl.metrics.totalPartsUnplaced /= 0 then [ "1D Preset " <> pr.id <> " had unplaced parts" ] else [])
              <> svgOk <> pdfOk
        )
        allPresets1D
    csv1d = parseParts1DCsv Metric 0 "Montant, 1200, 4\nTraverse; 650; 2\n400\n"
    errs =
      (if pExact.metrics.barsUsed /= 1 then [ "1D exact kerf 1003.2 should fit on 1 bar, got " <> show pExact.metrics.barsUsed ] else [])
        <> (if pShort.metrics.barsUsed /= 2 then [ "1D short kerf 1003.1 MUST use 2 bars, got " <> show pShort.metrics.barsUsed ] else [])
        <> (if Array.length csv1d /= 3 then [ "Expected 3 1D CSV rows, got " <> show (Array.length csv1d) ] else [])
        <> presetErrs
  in
    { name: "1D linear optimizer (exact kerf, presets, offcuts, SVG, Vector PDF)"
    , errors: errs
    , summary: "exact=1 bar, short=2 bars, " <> show (Array.length allPresets1D) <> " 1D presets + vector PDFs OK"
    }

main :: Effect Unit
main = do
  let
    results =
      [ testBookshelf
      , testOffcutPriority
      , testExactKerfBoundary
      , testGrainLockRejection
      , testLargeCabinetRun
      , testEdgeCases
      , testFormatAndExport
      , testLinear1DAndPdf
      ]
  log "=== Cutlist Guillotine 2D Solver Test Suite ==="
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
