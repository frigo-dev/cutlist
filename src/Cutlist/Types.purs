-- | Core domain types for 2D guillotine panel cut optimization.
-- | All linear dimensions (`Dim`) are stored as exact integer tenths of a millimeter
-- | (`10 == 1.0 mm`, `32 == 3.2 mm kerf`) to eliminate floating-point drift in geometric checks.
module Cutlist.Types
  ( Dim
  , UnitSystem(..)
  , CutOrientation(..)
  , GrainDirection(..)
  , EdgeBanding
  , noBanding
  , allBanding
  , Rect
  , rectArea
  , StockSheet
  , PartSpec
  , CutSettings
  , defaultSettings
  , PlacedPart
  , Offcut
  , CutStep
  , GuillotineNode(..)
  , SheetPlan
  , UnplacedPart
  , PlanMetrics
  , CutPlan
  , StrategyId(..)
  , mmToDim
  , dimToMm
  , cmToDim
  , dimToCm
  , inToDim
  , dimToIn
  , bandingLengthForPart
  , effectiveBanding
  ) where

import Prelude

import Data.Int as Int
import Data.Maybe (Maybe)

-- | Exact integer tenths of a millimeter (`10 = 1.0 mm`).
type Dim = Int

data UnitSystem
  = Metric
  | Centimeters
  | Imperial

derive instance eqUnitSystem :: Eq UnitSystem

data CutOrientation
  = Horizontal
  | Vertical

derive instance eqCutOrientation :: Eq CutOrientation

instance showCutOrientation :: Show CutOrientation where
  show Horizontal = "Horizontal"
  show Vertical = "Vertical"

-- | Explicit wood-grain orientation for a part on a grained stock sheet
-- | (where stock sheet grain runs along the sheet's `length` / horizontal X axis):
-- | - `GrainFree`: 90-degree rotation allowed (grain-agnostic)
-- | - `GrainLength`: part grain runs along `length` (placed unrotated on grained sheets)
-- | - `GrainWidth`: part grain runs along `width` (placed rotated 90 deg on grained sheets)
data GrainDirection
  = GrainFree
  | GrainLength
  | GrainWidth

derive instance eqGrainDirection :: Eq GrainDirection

instance showGrainDirection :: Show GrainDirection where
  show GrainFree = "free"
  show GrainLength = "length"
  show GrainWidth = "width"

-- | Edge banding flags relative to the part's unrotated orientation
-- | (`top`/`bottom` run along `length`; `left`/`right` run along `width`).
type EdgeBanding =
  { top :: Boolean
  , bottom :: Boolean
  , left :: Boolean
  , right :: Boolean
  }

noBanding :: EdgeBanding
noBanding = { top: false, bottom: false, left: false, right: false }

allBanding :: EdgeBanding
allBanding = { top: true, bottom: true, left: true, right: true }

type Rect =
  { x :: Dim
  , y :: Dim
  , w :: Dim
  , h :: Dim
  }

rectArea :: Rect -> Number
rectArea r = Int.toNumber r.w * Int.toNumber r.h

-- | A stock panel or existing workshop offcut available to cut from.
-- | Convention: if `hasGrain` is true, grain runs horizontally along `length` (X axis).
type StockSheet =
  { id :: String
  , label :: String
  , length :: Dim
  , width :: Dim
  , qty :: Maybe Int
  , cost :: Number
  , hasGrain :: Boolean
  , isOffcut :: Boolean
  }

-- | A desired finished part.
-- | `grain` specifies whether the part may rotate freely or locks its grain along `length` or `width`.
type PartSpec =
  { id :: String
  , label :: String
  , length :: Dim
  , width :: Dim
  , qty :: Int
  , grain :: GrainDirection
  , banding :: EdgeBanding
  }

type CutSettings =
  { kerf :: Dim
  , trim :: Dim
  , trimOffcuts :: Boolean
  , minOffcutDim :: Dim
  , prioritizeCutSimplicity :: Boolean
  }

defaultSettings :: CutSettings
defaultSettings =
  { kerf: 32 -- 3.2 mm standard table-saw blade
  , trim: 0
  , trimOffcuts: false
  , minOffcutDim: 1500 -- 150 mm minimum usable offcut dimension
  , prioritizeCutSimplicity: false
  }

-- | A placed instance of a part on a specific sheet.
-- | `w` is its actual horizontal extent on the sheet; `h` is its actual vertical extent.
type PlacedPart =
  { partId :: String
  , instanceIndex :: Int
  , label :: String
  , x :: Dim
  , y :: Dim
  , w :: Dim
  , h :: Dim
  , origLength :: Dim
  , origWidth :: Dim
  , rotated :: Boolean
  , banding :: EdgeBanding
  }

-- | A leftover rectangular area from the guillotine tree.
type Offcut =
  { rect :: Rect
  , reusable :: Boolean
  }

-- | A single through-cut (guillotine cut) in workshop execution order.
type CutStep =
  { index :: Int -- Unique 1-based step ID across trim + interior cuts
  , seqNum :: Int -- 1..4 for trim edges (top/bottom/left/right), 1..N for actual interior cuts
  , orientation :: CutOrientation
  , position :: Dim -- Offset from sheet origin (Y if Horizontal, X if Vertical)
  , start :: Dim -- Segment start along the cut axis (X if Horizontal, Y if Vertical)
  , end :: Dim -- Segment end along the cut axis
  , span :: Dim -- Length of this cut (`end - start`)
  , region :: Rect -- Bounding sub-panel being split
  , measureFromEdge :: Dim -- Distance from the region's leading edge (what you set on the saw fence!)
  , isTrim :: Boolean
  }

-- | Exact recursive guillotine decomposition of a single sheet's usable area.
data GuillotineNode
  = EmptyLeaf Int Rect
  | PlacedLeaf PlacedPart
  | SplitNode
      { bounds :: Rect
      , orientation :: CutOrientation
      , cutPos :: Dim
      , first :: GuillotineNode
      , second :: GuillotineNode
      }

type SheetPlan =
  { sheetIndex :: Int
  , stockId :: String
  , stockLabel :: String
  , length :: Dim
  , width :: Dim
  , trim :: Dim
  , cost :: Number
  , hasGrain :: Boolean
  , isOffcut :: Boolean
  , parts :: Array PlacedPart
  , offcuts :: Array Offcut
  , cuts :: Array CutStep
  , tree :: GuillotineNode
  , usedArea :: Number
  , usableArea :: Number
  , grossArea :: Number
  , efficiencyPct :: Number
  , cutLength :: Number
  }

type UnplacedPart =
  { partId :: String
  , label :: String
  , length :: Dim
  , width :: Dim
  , qty :: Int
  , reason :: String
  }

type PlanMetrics =
  { sheetsUsed :: Int
  , freshSheetsUsed :: Int
  , offcutsUsed :: Int
  , totalPartsRequested :: Int
  , totalPartsPlaced :: Int
  , totalPartsUnplaced :: Int
  , totalGrossAreaMm2 :: Number
  , totalUsedAreaMm2 :: Number
  , totalWasteAreaMm2 :: Number
  , totalReusableOffcutAreaMm2 :: Number
  , overallEfficiencyPct :: Number
  , totalCutCount :: Int
  , totalCutLengthMm :: Number
  , totalEdgeBandingMm :: Number
  , totalCost :: Number
  }

data StrategyId
  = StrategyId String

derive instance eqStrategyId :: Eq StrategyId

instance showStrategyId :: Show StrategyId where
  show (StrategyId s) = s

type CutPlan =
  { strategy :: StrategyId
  , settings :: CutSettings
  , sheets :: Array SheetPlan
  , unplaced :: Array UnplacedPart
  , metrics :: PlanMetrics
  }

mmToDim :: Number -> Dim
mmToDim mm = Int.round (mm * 10.0)

dimToMm :: Dim -> Number
dimToMm d = Int.toNumber d / 10.0

cmToDim :: Number -> Dim
cmToDim cm = Int.round (cm * 100.0)

dimToCm :: Dim -> Number
dimToCm d = Int.toNumber d / 100.0

inToDim :: Number -> Dim
inToDim inches = Int.round (inches * 254.0)

dimToIn :: Dim -> Number
dimToIn d = Int.toNumber d / 254.0

-- | Total linear edge banding length (in `Dim`, i.e. tenths of mm) for one placed part.
bandingLengthForPart :: PlacedPart -> Dim
bandingLengthForPart p =
  let
    topLen = if p.banding.top then p.origLength else 0
    bottomLen = if p.banding.bottom then p.origLength else 0
    leftLen = if p.banding.left then p.origWidth else 0
    rightLen = if p.banding.right then p.origWidth else 0
  in
    topLen + bottomLen + leftLen + rightLen

-- | Edge banding mapped to the sheet's visual orientation after optional 90-degree clockwise rotation.
-- | When rotated 90 deg CW: old left -> new top, old top -> new right, old right -> new bottom, old bottom -> new left.
effectiveBanding :: PlacedPart -> EdgeBanding
effectiveBanding p =
  if p.rotated then
    { top: p.banding.left
    , right: p.banding.top
    , bottom: p.banding.right
    , left: p.banding.bottom
    }
  else
    p.banding
