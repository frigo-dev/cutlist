-- | Browser entrypoint for CutList.
-- | Exports pure PureScript solving, formatting, SVG rendering, DXF export, CSV import,
-- | and project presets into the thin browser DOM adapter (`Main.js`).
module Main where

import Prelude

import Cutlist.Export (exportSheetDxf, parsePartsCsv)
import Cutlist.Format
  ( formatArea
  , formatDim
  , formatDimBare
  , formatLinear
  , formatMoney
  , formatPercent
  , parseDim
  )
import Cutlist.Presets (PresetProject, allPresets)
import Cutlist.Render (defaultRenderOptions, renderSheetSvg)
import Cutlist.Solver (solve)
import Cutlist.Types
  ( CutOrientation(..)
  , CutSettings
  , CutStep
  , EdgeBanding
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
import Data.Maybe (Maybe(..), fromMaybe)
import Effect (Effect)

-- =============================================================================
-- JS-friendly boundary DTOs (plain objects, no Maybe/ADT wrappers across FFI)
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
  , canRotate :: Boolean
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

type AppApi =
  { getPresets :: Unit -> Array JsPreset
  , formatDim :: String -> Int -> String
  , formatDimBare :: String -> Int -> String
  , parseDim :: String -> String -> Int
  , parseCsv :: String -> Int -> String -> Array JsPart
  , computePlan :: JsSolveInput -> JsPlanResult
  , renderSheetHighlight :: JsSolveInput -> Int -> Int -> String
  }

foreign import mountApp :: AppApi -> Effect Unit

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
  , canRotate: p.canRotate
  , banding: p.banding
  }

fromPartSpec :: PartSpec -> JsPart
fromPartSpec p =
  { id: p.id
  , label: p.label
  , length: p.length
  , width: p.width
  , qty: p.qty
  , canRotate: p.canRotate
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

toJsSheet :: UnitSystem -> JsRenderFlags -> Int -> SheetPlan -> JsSheetResult
toJsSheet unit flags hiCut sheet =
  let
    opts =
      (defaultRenderOptions unit)
        { showCuts = flags.showCuts
        , showOffcuts = flags.showOffcuts
        , showBanding = flags.showBanding
        , showGrain = flags.showGrain
        , highlightCutIndex = hiCut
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
    , cuts: map (toJsCut unit) sheet.cuts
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

toJsCut :: UnitSystem -> CutStep -> JsCutStep
toJsCut unit c =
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
    , sheets: map (toJsSheet unit inp.render 0) plan.sheets
    , unplaced: plan.unplaced
    }

renderSheetHighlightJs :: JsSolveInput -> Int -> Int -> String
renderSheetHighlightJs inp sheetIdx hiCut =
  let
    unit = parseUnit inp.unit
    plan = solve (toSettings inp.settings) (map toStockSheet inp.stocks) (map toPartSpec inp.parts)
    opts =
      (defaultRenderOptions unit)
        { showCuts = inp.render.showCuts
        , showOffcuts = inp.render.showOffcuts
        , showBanding = inp.render.showBanding
        , showGrain = inp.render.showGrain
        , highlightCutIndex = hiCut
        , trimPrefix = inp.render.trimPrefix
        }
  in
    case Array.find (\s -> s.sheetIndex == sheetIdx) plan.sheets of
      Nothing -> ""
      Just sh -> renderSheetSvg opts sh

api :: AppApi
api =
  { getPresets: \_ -> map fromPreset allPresets
  , formatDim: \u d -> formatDim (parseUnit u) d
  , formatDimBare: \u d -> formatDimBare (parseUnit u) d
  , parseDim: \u s -> fromMaybe (-1) (parseDim (parseUnit u) s)
  , parseCsv: \u idx raw -> map fromPartSpec (parsePartsCsv (parseUnit u) idx raw)
  , computePlan: computePlanJs
  , renderSheetHighlight: renderSheetHighlightJs
  }

main :: Effect Unit
main = mountApp api
