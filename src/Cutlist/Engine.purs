-- | Pure, zero-FFI DTO boundary and solving facade shared identically by both
-- | the static Web build (`purjs`) and the Desktop native Rust backend (`purust --lib` via `octopurs`).
-- |
-- | Supports both 2D guillotine panel optimization (with explicit 3-state grain direction)
-- | and 1D linear bar optimization (battens, moldings, timber rails), plus native Vector PDF 1.4 export.
module Cutlist.Engine
  ( JsStock
  , JsPart
  , JsSettings
  , JsRenderFlags
  , JsPreset
  , JsSolveInput
  , JsCutStep
  , JsOffcut
  , JsPlacedPart
  , JsSheetResult
  , JsMetrics
  , JsPlanResult
  , JsStock1D
  , JsPart1D
  , JsSettings1D
  , JsPreset1D
  , JsSolve1DInput
  , JsCutStep1D
  , JsPlaced1D
  , JsBarResult1D
  , JsMetrics1D
  , JsPlan1DResult
  , StorageEntry
  , StorageSaveInput
  , StorageLoadResult
  , parseUnit
  , showUnit
  , toStockSheet
  , fromStockSheet
  , toPartSpec
  , fromPartSpec
  , toSettings
  , fromPreset
  , fromPreset1D
  , computePlanJs
  , computePlan1DJs
  , exportPdf2DJs
  , exportPdf1DJs
  , applyCutToStock2D
  , applyCutToStock1D
  ) where

import Prelude

import Cutlist.Export (exportSheetDxf)
import Cutlist.Format
  ( formatArea
  , formatDim
  , formatDimBare
  , formatLinear
  , formatMoney
  , formatPercent
  )
import Cutlist.Pdf (exportPlan1DPdf, exportPlan2DPdf)
import Cutlist.Presets (PresetProject)
import Cutlist.Render (RenderOptions, defaultRenderOptions, renderCutHighlightOverlay, renderSheetSvg)
import Cutlist.Render1D (renderBar1DSvg)
import Cutlist.Solver (solve)
import Cutlist.Solver1D
  ( BarPlan1D
  , CutStep1D
  , Part1D
  , Placed1D
  , Preset1D
  , Settings1D
  , StockBar1D
  , Unplaced1D
  , solve1D
  )
import Cutlist.Types
  ( CutOrientation(..)
  , CutSettings
  , CutStep
  , EdgeBanding
  , GrainDirection(..)
  , Offcut
  , PartSpec
  , PlacedPart
  , SheetPlan
  , StockSheet
  , StrategyId(..)
  , UnitSystem(..)
  , UnplacedPart
  )
import Data.Array as Array
import Data.Foldable (foldl)
import Data.Maybe (Maybe(..), fromMaybe)

-- =============================================================================
-- 2D Panel DTOs
-- =============================================================================

type JsStock =
  { id :: String
  , label :: String
  , length :: Int
  , width :: Int
  , qty :: Int -- <= 0 means unlimited
  , cost :: Number
  , hasGrain :: Boolean
  , isOffcut :: Boolean
  }

type JsPart =
  { id :: String
  , label :: String
  , length :: Int
  , width :: Int
  , qty :: Int
  , canRotate :: Boolean -- kept for 100% backwards compatibility with v1.0-v1.3 .cutlist.json
  , grain :: String -- "free" | "length" | "width" (takes precedence when non-empty)
  , banding :: EdgeBanding
  }

type JsSettings =
  { kerf :: Int
  , trim :: Int
  , trimOffcuts :: Boolean
  , minOffcutDim :: Int
  , prioritizeCutSimplicity :: Boolean
  }

type JsRenderFlags =
  { showCuts :: Boolean
  , showOffcuts :: Boolean
  , showBanding :: Boolean
  , showGrain :: Boolean
  , trimPrefix :: String
  }

type JsPreset =
  { id :: String
  , nameEn :: String
  , nameFr :: String
  , descEn :: String
  , descFr :: String
  , unit :: String
  , settings :: JsSettings
  , stocks :: Array JsStock
  , parts :: Array JsPart
  }

type JsSolveInput =
  { unit :: String
  , settings :: JsSettings
  , stocks :: Array JsStock
  , parts :: Array JsPart
  , render :: JsRenderFlags
  }

type JsCutStep =
  { index :: Int
  , seqNum :: Int
  , orientation :: String
  , position :: Int
  , positionText :: String
  , measureFromEdge :: Int
  , fenceText :: String
  , span :: Int
  , spanText :: String
  , regionText :: String
  , isTrim :: Boolean
  , highlightOverlay :: String
  }

type JsOffcut =
  { x :: Int
  , y :: Int
  , w :: Int
  , h :: Int
  , dimText :: String
  , reusable :: Boolean
  }

type JsPlacedPart =
  { partId :: String
  , instanceIndex :: Int
  , label :: String
  , w :: Int
  , h :: Int
  , dimText :: String
  , rotated :: Boolean
  }

type JsSheetResult =
  { sheetIndex :: Int
  , stockId :: String
  , stockLabel :: String
  , length :: Int
  , width :: Int
  , dimText :: String
  , trim :: Int
  , cost :: Number
  , hasGrain :: Boolean
  , isOffcut :: Boolean
  , efficiencyPct :: Number
  , efficiencyText :: String
  , cutLengthText :: String
  , partCount :: Int
  , cutCount :: Int
  , svg :: String
  , dxf :: String
  , parts :: Array JsPlacedPart
  , cuts :: Array JsCutStep
  , offcuts :: Array JsOffcut
  , reusableOffcuts :: Array JsOffcut
  }

type JsMetrics =
  { sheetsUsed :: Int
  , freshSheetsUsed :: Int
  , offcutsUsed :: Int
  , totalPartsRequested :: Int
  , totalPartsPlaced :: Int
  , totalPartsUnplaced :: Int
  , efficiencyPct :: Number
  , efficiencyText :: String
  , usedAreaText :: String
  , wasteAreaText :: String
  , reusableOffcutAreaText :: String
  , totalCutCount :: Int
  , totalCutLengthText :: String
  , totalEdgeBandingText :: String
  , totalCost :: Number
  , totalCostText :: String
  }

type JsPlanResult =
  { strategy :: String
  , metrics :: JsMetrics
  , sheets :: Array JsSheetResult
  , unplaced :: Array UnplacedPart
  }

-- =============================================================================
-- 1D Linear Bar DTOs
-- =============================================================================

type JsStock1D = StockBar1D
type JsPart1D = Part1D
type JsSettings1D = Settings1D

type JsPreset1D =
  { id :: String
  , nameEn :: String
  , nameFr :: String
  , descEn :: String
  , descFr :: String
  , unit :: String
  , settings :: JsSettings1D
  , stocks :: Array JsStock1D
  , parts :: Array JsPart1D
  }

type JsSolve1DInput =
  { unit :: String
  , trimPrefix :: String
  , settings :: JsSettings1D
  , stocks :: Array JsStock1D
  , parts :: Array JsPart1D
  }

type JsCutStep1D =
  { index :: Int
  , seqNum :: Int
  , position :: Int
  , positionText :: String
  , measure :: Int
  , measureText :: String
  , label :: String
  , isTrim :: Boolean
  }

type JsPlaced1D =
  { partId :: String
  , instanceIndex :: Int
  , label :: String
  , start :: Int
  , length :: Int
  , dimText :: String
  }

type JsBarResult1D =
  { barIndex :: Int
  , stockId :: String
  , stockLabel :: String
  , length :: Int
  , dimText :: String
  , trim :: Int
  , cost :: Number
  , isOffcut :: Boolean
  , leftover :: Int
  , leftoverText :: String
  , reusable :: Boolean
  , efficiencyPct :: Number
  , efficiencyText :: String
  , partCount :: Int
  , cutCount :: Int
  , svg :: String
  , parts :: Array JsPlaced1D
  , cuts :: Array JsCutStep1D
  }

type JsMetrics1D =
  { barsUsed :: Int
  , freshBarsUsed :: Int
  , offcutsUsed :: Int
  , totalPartsRequested :: Int
  , totalPartsPlaced :: Int
  , totalPartsUnplaced :: Int
  , efficiencyPct :: Number
  , efficiencyText :: String
  , usedLengthText :: String
  , wasteLengthText :: String
  , reusableOffcutText :: String
  , totalCutCount :: Int
  , totalCost :: Number
  , totalCostText :: String
  }

type JsPlan1DResult =
  { strategy :: String
  , metrics :: JsMetrics1D
  , bars :: Array JsBarResult1D
  , unplaced :: Array Unplaced1D
  }

-- =============================================================================
-- Storage DTOs
-- =============================================================================

type StorageEntry =
  { id :: String
  , name :: String
  , updatedAt :: String
  , summary :: String
  }

type StorageSaveInput =
  { id :: String
  , name :: String
  , summary :: String
  , payload :: String
  }

type StorageLoadResult =
  { found :: Boolean
  , entry :: StorageEntry
  , payload :: String
  }

-- =============================================================================
-- Conversions
-- =============================================================================

parseUnit :: String -> UnitSystem
parseUnit "imperial" = Imperial
parseUnit "cm" = Centimeters
parseUnit _ = Metric

showUnit :: UnitSystem -> String
showUnit Metric = "metric"
showUnit Centimeters = "cm"
showUnit Imperial = "imperial"

parseGrain :: String -> Boolean -> GrainDirection
parseGrain g canRot = case g of
  "width" -> GrainWidth
  "length" -> GrainLength
  "free" -> GrainFree
  _ -> if canRot then GrainFree else GrainLength

showGrain :: GrainDirection -> String
showGrain GrainFree = "free"
showGrain GrainLength = "length"
showGrain GrainWidth = "width"

toStockSheet :: JsStock -> StockSheet
toStockSheet s =
  { id: s.id
  , label: s.label
  , length: s.length
  , width: s.width
  , qty: if s.qty <= 0 then Nothing else Just s.qty
  , cost: s.cost
  , hasGrain: s.hasGrain
  , isOffcut: s.isOffcut
  }

fromStockSheet :: StockSheet -> JsStock
fromStockSheet s =
  { id: s.id
  , label: s.label
  , length: s.length
  , width: s.width
  , qty: fromMaybe 0 s.qty
  , cost: s.cost
  , hasGrain: s.hasGrain
  , isOffcut: s.isOffcut
  }

toPartSpec :: JsPart -> PartSpec
toPartSpec p =
  { id: p.id
  , label: p.label
  , length: p.length
  , width: p.width
  , qty: p.qty
  , grain: parseGrain p.grain p.canRotate
  , banding: p.banding
  }

fromPartSpec :: PartSpec -> JsPart
fromPartSpec p =
  { id: p.id
  , label: p.label
  , length: p.length
  , width: p.width
  , qty: p.qty
  , canRotate: p.grain == GrainFree
  , grain: showGrain p.grain
  , banding: p.banding
  }

toSettings :: JsSettings -> CutSettings
toSettings s =
  { kerf: s.kerf
  , trim: s.trim
  , trimOffcuts: s.trimOffcuts
  , minOffcutDim: s.minOffcutDim
  , prioritizeCutSimplicity: s.prioritizeCutSimplicity
  }

fromPreset :: PresetProject -> JsPreset
fromPreset pr =
  { id: pr.id
  , nameEn: pr.nameEn
  , nameFr: pr.nameFr
  , descEn: pr.descEn
  , descFr: pr.descFr
  , unit: showUnit pr.unit
  , settings: pr.settings
  , stocks: map fromStockSheet pr.stocks
  , parts: map fromPartSpec pr.parts
  }

fromPreset1D :: Preset1D -> JsPreset1D
fromPreset1D pr =
  { id: pr.id
  , nameEn: pr.nameEn
  , nameFr: pr.nameFr
  , descEn: pr.descEn
  , descFr: pr.descFr
  , unit: showUnit pr.unit
  , settings: pr.settings
  , stocks: pr.stocks
  , parts: pr.parts
  }

-- =============================================================================
-- 2D & 1D Solving + Vector PDF Export
-- =============================================================================

toJsSheet :: UnitSystem -> JsRenderFlags -> SheetPlan -> JsSheetResult
toJsSheet unit flags sheet =
  let
    opts =
      (defaultRenderOptions unit)
        { showCuts = flags.showCuts
        , showOffcuts = flags.showOffcuts
        , showBanding = flags.showBanding
        , showGrain = flags.showGrain
        , highlightCutIndex = 0
        , trimPrefix = flags.trimPrefix
        }
    jsOffcuts = map (toJsOffcut unit) sheet.offcuts
  in
    { sheetIndex: sheet.sheetIndex
    , stockId: sheet.stockId
    , stockLabel: sheet.stockLabel
    , length: sheet.length
    , width: sheet.width
    , dimText: formatDimBare unit sheet.length <> " × " <> formatDim unit sheet.width
    , trim: sheet.trim
    , cost: sheet.cost
    , hasGrain: sheet.hasGrain
    , isOffcut: sheet.isOffcut
    , efficiencyPct: sheet.efficiencyPct
    , efficiencyText: formatPercent sheet.efficiencyPct
    , cutLengthText: formatLinear unit (sheet.cutLength / 10.0)
    , partCount: Array.length sheet.parts
    , cutCount: Array.length sheet.cuts
    , svg: renderSheetSvg opts sheet
    , dxf: exportSheetDxf unit sheet
    , parts: map (toJsPlaced unit) sheet.parts
    , cuts: map (toJsCut unit opts sheet) sheet.cuts
    , offcuts: jsOffcuts
    , reusableOffcuts: Array.filter _.reusable jsOffcuts
    }

toJsOffcut :: UnitSystem -> Offcut -> JsOffcut
toJsOffcut unit o =
  { x: o.rect.x
  , y: o.rect.y
  , w: o.rect.w
  , h: o.rect.h
  , dimText: formatDimBare unit o.rect.w <> " × " <> formatDim unit o.rect.h
  , reusable: o.reusable
  }

toJsPlaced :: UnitSystem -> PlacedPart -> JsPlacedPart
toJsPlaced unit p =
  { partId: p.partId
  , instanceIndex: p.instanceIndex
  , label: p.label
  , w: p.w
  , h: p.h
  , dimText: formatDimBare unit p.w <> " × " <> formatDim unit p.h
  , rotated: p.rotated
  }

toJsCut :: UnitSystem -> RenderOptions -> SheetPlan -> CutStep -> JsCutStep
toJsCut unit opts sheet c =
  { index: c.index
  , seqNum: c.seqNum
  , orientation: case c.orientation of
      Horizontal -> "horizontal"
      Vertical -> "vertical"
  , position: c.position
  , positionText: formatDim unit c.position
  , measureFromEdge: c.measureFromEdge
  , fenceText: formatDim unit c.measureFromEdge
  , span: c.span
  , spanText: formatDim unit c.span
  , regionText: formatDimBare unit c.region.w <> " × " <> formatDim unit c.region.h
  , isTrim: c.isTrim
  , highlightOverlay: renderCutHighlightOverlay opts sheet c
  }

computePlanJs :: JsSolveInput -> JsPlanResult
computePlanJs inp =
  let
    unit = parseUnit inp.unit
    plan = solve (toSettings inp.settings) (map toStockSheet inp.stocks) (map toPartSpec inp.parts)
    StrategyId stratName = plan.strategy
    m = plan.metrics
  in
    { strategy: stratName
    , metrics:
        { sheetsUsed: m.sheetsUsed
        , freshSheetsUsed: m.freshSheetsUsed
        , offcutsUsed: m.offcutsUsed
        , totalPartsRequested: m.totalPartsRequested
        , totalPartsPlaced: m.totalPartsPlaced
        , totalPartsUnplaced: m.totalPartsUnplaced
        , efficiencyPct: m.overallEfficiencyPct
        , efficiencyText: formatPercent m.overallEfficiencyPct
        , usedAreaText: formatArea unit m.totalUsedAreaMm2
        , wasteAreaText: formatArea unit m.totalWasteAreaMm2
        , reusableOffcutAreaText: formatArea unit m.totalReusableOffcutAreaMm2
        , totalCutCount: m.totalCutCount
        , totalCutLengthText: formatLinear unit m.totalCutLengthMm
        , totalEdgeBandingText: formatLinear unit m.totalEdgeBandingMm
        , totalCost: m.totalCost
        , totalCostText: formatMoney m.totalCost
        }
    , sheets: map (toJsSheet unit inp.render) plan.sheets
    , unplaced: plan.unplaced
    }

toJsBar1D :: UnitSystem -> String -> BarPlan1D -> JsBarResult1D
toJsBar1D unit trimPref b =
  { barIndex: b.barIndex
  , stockId: b.stockId
  , stockLabel: b.stockLabel
  , length: b.length
  , dimText: formatDim unit b.length
  , trim: b.trim
  , cost: b.cost
  , isOffcut: b.isOffcut
  , leftover: b.leftover
  , leftoverText: formatDim unit b.leftover
  , reusable: b.reusable
  , efficiencyPct: b.efficiencyPct
  , efficiencyText: formatPercent b.efficiencyPct
  , partCount: Array.length b.parts
  , cutCount: Array.length b.cuts
  , svg: renderBar1DSvg unit trimPref b
  , parts: map (toJsPlaced1D unit) b.parts
  , cuts: map (toJsCut1D unit) b.cuts
  }

toJsPlaced1D :: UnitSystem -> Placed1D -> JsPlaced1D
toJsPlaced1D unit p =
  { partId: p.partId
  , instanceIndex: p.instanceIndex
  , label: p.label
  , start: p.start
  , length: p.length
  , dimText: formatDim unit p.length
  }

toJsCut1D :: UnitSystem -> CutStep1D -> JsCutStep1D
toJsCut1D unit c =
  { index: c.index
  , seqNum: c.seqNum
  , position: c.position
  , positionText: formatDim unit c.position
  , measure: c.measure
  , measureText: formatDim unit c.measure
  , label: c.label
  , isTrim: c.isTrim
  }

computePlan1DJs :: JsSolve1DInput -> JsPlan1DResult
computePlan1DJs inp =
  let
    unit = parseUnit inp.unit
    plan = solve1D inp.settings inp.stocks inp.parts
    m = plan.metrics
  in
    { strategy: plan.strategy
    , metrics:
        { barsUsed: m.barsUsed
        , freshBarsUsed: m.freshBarsUsed
        , offcutsUsed: m.offcutsUsed
        , totalPartsRequested: m.totalPartsRequested
        , totalPartsPlaced: m.totalPartsPlaced
        , totalPartsUnplaced: m.totalPartsUnplaced
        , efficiencyPct: m.overallEfficiencyPct
        , efficiencyText: formatPercent m.overallEfficiencyPct
        , usedLengthText: formatLinear unit m.totalUsedLengthMm
        , wasteLengthText: formatLinear unit m.totalWasteLengthMm
        , reusableOffcutText: formatLinear unit m.totalReusableOffcutMm
        , totalCutCount: m.totalCutCount
        , totalCost: m.totalCost
        , totalCostText: formatMoney m.totalCost
        }
    , bars: map (toJsBar1D unit inp.trimPrefix) plan.bars
    , unplaced: plan.unplaced
    }

exportPdf2DJs :: JsSolveInput -> String -> String -> String
exportPdf2DJs inp lang projectName =
  let
    unit = parseUnit inp.unit
    plan = solve (toSettings inp.settings) (map toStockSheet inp.stocks) (map toPartSpec inp.parts)
  in
    exportPlan2DPdf unit lang projectName plan

exportPdf1DJs :: JsSolve1DInput -> String -> String -> String
exportPdf1DJs inp lang projectName =
  let
    unit = parseUnit inp.unit
    plan = solve1D inp.settings inp.stocks inp.parts
  in
    exportPlan1DPdf unit lang projectName plan

-- =============================================================================
-- Pure "Apply cut to stock" transitions (deduct finite stock, preserve unlimited,
-- optionally reinject only reusable offcuts)
-- =============================================================================

countStockUsage :: forall r. String -> Array { stockId :: String | r } -> Int
countStockUsage sid =
  foldl (\acc item -> if item.stockId == sid then acc + 1 else acc) 0

applyCutToStock2D :: Boolean -> String -> Array JsStock -> Array JsSheetResult -> Array JsStock
applyCutToStock2D addOffcuts offcutWord stocks sheets =
  let
    deducted = Array.mapMaybe deductOne stocks
    reinjected =
      if addOffcuts then
        Array.concatMap
          (\sh ->
            Array.mapWithIndex
              (\i o ->
                { id: "offcut-" <> show sh.sheetIndex <> "-" <> show (i + 1)
                , label: sh.stockLabel <> " (" <> offcutWord <> " " <> show (i + 1) <> ")"
                , length: o.w
                , width: o.h
                , qty: 1
                , cost: 0.0
                , hasGrain: sh.hasGrain
                , isOffcut: true
                }
              )
              sh.reusableOffcuts
          )
          sheets
      else
        []
  in
    reinjected <> deducted
  where
  deductOne s =
    let used = countStockUsage s.id sheets
    in
      if used > 0 && s.qty > 0 then
        let rem = s.qty - used
        in if rem > 0 then Just (s { qty = rem }) else Nothing
      else
        Just s

applyCutToStock1D :: Boolean -> String -> Array JsStock1D -> Array JsBarResult1D -> Array JsStock1D
applyCutToStock1D addOffcuts offcutWord stocks bars =
  let
    deducted = Array.mapMaybe deductOne stocks
    reinjected =
      if addOffcuts then
        Array.mapMaybe
          (\b ->
            if b.reusable && b.leftover > 0 then
              Just
                { id: "offcut1d-" <> show b.barIndex
                , label: b.stockLabel <> " (" <> offcutWord <> ")"
                , length: b.leftover
                , qty: 1
                , cost: 0.0
                , isOffcut: true
                }
            else
              Nothing
          )
          bars
      else
        []
  in
    reinjected <> deducted
  where
  deductOne s =
    let used = countStockUsage s.id bars
    in
      if used > 0 && s.qty > 0 then
        let rem = s.qty - used
        in if rem > 0 then Just (s { qty = rem }) else Nothing
      else
        Just s
