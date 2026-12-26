-- | Multi-strategy 2D guillotine cutting optimizer.
-- | Every generated layout is backed by an exact `GuillotineNode` tree, guaranteeing
-- | through-cuts feasible on a table saw or panel saw, strict blade-kerf clearance,
-- | trim margins, grain direction locks, and heterogeneous stock/offcut prioritization.
module Cutlist.Solver
  ( solve
  , SortOrder(..)
  , FitHeuristic(..)
  , SplitRule(..)
  , StrategyConfig
  , solveWithStrategy
  ) where

import Prelude

import Cutlist.Types
  ( CutOrientation(..)
  , CutPlan
  , CutSettings
  , CutStep
  , Dim
  , GrainDirection(..)
  , GuillotineNode(..)
  , Offcut
  , PartSpec
  , PlacedPart
  , PlanMetrics
  , Rect
  , SheetPlan
  , StockSheet
  , StrategyId(..)
  , UnplacedPart
  , bandingLengthForPart
  , rectArea
  )
import Data.Array as Array
import Data.Foldable (foldl, sum)
import Data.Int as Int
import Data.Maybe (Maybe(..), fromMaybe)
import Data.Tuple (Tuple(..))

data SortOrder
  = SortAreaDesc
  | SortMaxSideDesc
  | SortLengthDesc
  | SortWidthDesc
  | SortPerimeterDesc
  | SortMinSideDesc

data FitHeuristic
  = BestAreaFit
  | BestShortSideFit
  | BestLongSideFit
  | TopLeftFit

data SplitRule
  = SplitShorterLeftover
  | SplitLongerLeftover
  | SplitHorizontalFirst
  | SplitVerticalFirst

type StrategyConfig =
  { name :: String
  , sortOrder :: SortOrder
  , fitHeuristic :: FitHeuristic
  , splitRule :: SplitRule
  }

type PartInstance =
  { partId :: String
  , instanceIndex :: Int
  , label :: String
  , length :: Dim
  , width :: Dim
  , grain :: GrainDirection
  , banding ::
      { top :: Boolean
      , bottom :: Boolean
      , left :: Boolean
      , right :: Boolean
      }
  }

type FreeNode =
  { nodeId :: Int
  , rect :: Rect
  }

type OpenSheet =
  { stock :: StockSheet
  , trim :: Dim
  , nextNodeId :: Int
  , freeNodes :: Array FreeNode
  , tree :: GuillotineNode
  , parts :: Array PlacedPart
  }

type StockTracker =
  { stock :: StockSheet
  , remaining :: Maybe Int
  }

type PlacementChoice =
  { sheetIdx :: Int
  , freeNodeId :: Int
  , rect :: Rect
  , pw :: Dim
  , ph :: Dim
  , rotated :: Boolean
  , score :: Number
  }

-- | Run the multi-strategy portfolio and return the best valid guillotine cut plan.
solve :: CutSettings -> Array StockSheet -> Array PartSpec -> CutPlan
solve rawSettings stocks rawParts =
  let
    settings = sanitizeSettings rawSettings
    validStocks = Array.filter (\s -> s.length > 0 && s.width > 0 && stockAvailable s) stocks
    totalInstances = foldl (\acc p -> acc + max 0 p.qty) 0 rawParts
    configs =
      if totalInstances > 180 then
        fastPortfolio
      else
        fullPortfolio
    plans = map (\cfg -> solveWithStrategy cfg settings validStocks rawParts) configs
  in
    case Array.uncons plans of
      Nothing -> emptyPlan settings
      Just { head: firstPlan, tail: restPlans } ->
        foldl (pickBetter settings) firstPlan restPlans

sanitizeSettings :: CutSettings -> CutSettings
sanitizeSettings s =
  { kerf: max 0 s.kerf
  , trim: max 0 s.trim
  , trimOffcuts: s.trimOffcuts
  , minOffcutDim: max 1 s.minOffcutDim
  , prioritizeCutSimplicity: s.prioritizeCutSimplicity
  }

stockAvailable :: StockSheet -> Boolean
stockAvailable s = case s.qty of
  Nothing -> true
  Just n -> n > 0

fullPortfolio :: Array StrategyConfig
fullPortfolio = do
  sortOrder <-
    [ SortAreaDesc
    , SortMaxSideDesc
    , SortLengthDesc
    , SortWidthDesc
    , SortPerimeterDesc
    , SortMinSideDesc
    ]
  fitHeuristic <-
    [ BestShortSideFit
    , BestAreaFit
    , BestLongSideFit
    , TopLeftFit
    ]
  splitRule <-
    [ SplitShorterLeftover
    , SplitLongerLeftover
    , SplitHorizontalFirst
    , SplitVerticalFirst
    ]
  pure
    { name: sortLabel sortOrder <> "/" <> fitLabel fitHeuristic <> "/" <> splitLabel splitRule
    , sortOrder
    , fitHeuristic
    , splitRule
    }

fastPortfolio :: Array StrategyConfig
fastPortfolio = do
  sortOrder <- [ SortAreaDesc, SortMaxSideDesc, SortLengthDesc, SortWidthDesc ]
  fitHeuristic <- [ BestShortSideFit, BestAreaFit ]
  splitRule <- [ SplitShorterLeftover, SplitHorizontalFirst, SplitVerticalFirst ]
  pure
    { name: sortLabel sortOrder <> "/" <> fitLabel fitHeuristic <> "/" <> splitLabel splitRule
    , sortOrder
    , fitHeuristic
    , splitRule
    }

sortLabel :: SortOrder -> String
sortLabel = case _ of
  SortAreaDesc -> "Area"
  SortMaxSideDesc -> "MaxSide"
  SortLengthDesc -> "Len"
  SortWidthDesc -> "Wid"
  SortPerimeterDesc -> "Perim"
  SortMinSideDesc -> "MinSide"

fitLabel :: FitHeuristic -> String
fitLabel = case _ of
  BestAreaFit -> "BAF"
  BestShortSideFit -> "BSSF"
  BestLongSideFit -> "BLSF"
  TopLeftFit -> "TL"

splitLabel :: SplitRule -> String
splitLabel = case _ of
  SplitShorterLeftover -> "SAS"
  SplitLongerLeftover -> "LAS"
  SplitHorizontalFirst -> "Horiz"
  SplitVerticalFirst -> "Vert"

-- | Evaluate one concrete strategy configuration.
solveWithStrategy :: StrategyConfig -> CutSettings -> Array StockSheet -> Array PartSpec -> CutPlan
solveWithStrategy cfg settings stocks rawParts =
  let
    expanded = expandAndSortParts cfg.sortOrder rawParts
    initialTrackers = map (\s -> { stock: s, remaining: s.qty }) stocks
    initState =
      { openSheets: [] :: Array OpenSheet
      , trackers: initialTrackers
      , unplaced: [] :: Array { part :: PartInstance, reason :: String }
      }
    finalState = foldl (placeOnePart cfg settings) initState expanded
    sheetPlans = Array.mapWithIndex (finalizeSheet settings) finalState.openSheets
    unplacedGrouped = groupUnplaced finalState.unplaced
    metrics = computeMetrics rawParts sheetPlans unplacedGrouped
  in
    { strategy: StrategyId cfg.name
    , settings
    , sheets: sheetPlans
    , unplaced: unplacedGrouped
    , metrics
    }

expandAndSortParts :: SortOrder -> Array PartSpec -> Array PartInstance
expandAndSortParts order specs =
  let
    expanded = Array.concatMap expandSpec specs
  in
    Array.sortBy (comparePart order) expanded
  where
  expandSpec :: PartSpec -> Array PartInstance
  expandSpec p =
    if p.qty <= 0 || p.length <= 0 || p.width <= 0 then
      []
    else
      Array.range 1 p.qty <#> \idx ->
        { partId: p.id
        , instanceIndex: idx
        , label: p.label
        , length: p.length
        , width: p.width
        , grain: p.grain
        , banding: p.banding
        }

comparePart :: SortOrder -> PartInstance -> PartInstance -> Ordering
comparePart order a b =
  let
    primary = case order of
      SortAreaDesc -> compare (Int.toNumber b.length * Int.toNumber b.width) (Int.toNumber a.length * Int.toNumber a.width)
      SortMaxSideDesc -> compare (max b.length b.width) (max a.length a.width)
      SortLengthDesc -> compare b.length a.length
      SortWidthDesc -> compare b.width a.width
      SortPerimeterDesc -> compare (b.length + b.width) (a.length + a.width)
      SortMinSideDesc -> compare (min b.length b.width) (min a.length a.width)
  in
    case primary of
      EQ ->
        case compare (max b.length b.width) (max a.length a.width) of
          EQ -> compare a.partId b.partId
          o -> o
      o -> o

type PackState =
  { openSheets :: Array OpenSheet
  , trackers :: Array StockTracker
  , unplaced :: Array { part :: PartInstance, reason :: String }
  }

placeOnePart :: StrategyConfig -> CutSettings -> PackState -> PartInstance -> PackState
placeOnePart cfg settings st part =
  case findBestOpenPlacement cfg st.openSheets part of
    Just choice ->
      st { openSheets = applyChoice cfg.splitRule settings choice part st.openSheets }
    Nothing ->
      case openNewSheetForPart settings st.trackers part of
        Nothing ->
          let
            reason = diagnoseUnplaced settings st.trackers part
          in
            st { unplaced = Array.snoc st.unplaced { part, reason } }
        Just { newSheet, updatedTrackers } ->
          let
            sheetsWithNew = Array.snoc st.openSheets newSheet
          in
            case findBestOpenPlacement cfg sheetsWithNew part of
              Just choice ->
                st
                  { openSheets = applyChoice cfg.splitRule settings choice part sheetsWithNew
                  , trackers = updatedTrackers
                  }
              Nothing ->
                st { unplaced = Array.snoc st.unplaced { part, reason: "Does not fit usable sheet bounds" } }

-- | Search all currently open sheets for the best guillotine free rectangle.
findBestOpenPlacement :: StrategyConfig -> Array OpenSheet -> PartInstance -> Maybe PlacementChoice
findBestOpenPlacement cfg sheets part =
  foldl checkSheet Nothing (Array.mapWithIndex Tuple sheets)
  where
  checkSheet :: Maybe PlacementChoice -> Tuple Int OpenSheet -> Maybe PlacementChoice
  checkSheet bestSoFar (Tuple sheetIdx sheet) =
    let
      orientations = candidateOrientations part sheet.stock.hasGrain
    in
      foldl (checkFreeNode sheetIdx orientations) bestSoFar sheet.freeNodes

  checkFreeNode
    :: Int
    -> Array { pw :: Dim, ph :: Dim, rotated :: Boolean }
    -> Maybe PlacementChoice
    -> FreeNode
    -> Maybe PlacementChoice
  checkFreeNode sheetIdx orientations bestSoFar fn =
    foldl (checkOrient sheetIdx fn) bestSoFar orientations

  checkOrient
    :: Int
    -> FreeNode
    -> Maybe PlacementChoice
    -> { pw :: Dim, ph :: Dim, rotated :: Boolean }
    -> Maybe PlacementChoice
  checkOrient sheetIdx fn bestSoFar ori =
    if ori.pw <= fn.rect.w && ori.ph <= fn.rect.h then
      let
        -- Prefer packing into earlier sheets slightly to avoid fragmenting across many sheets
        baseScore = scoreFit cfg.fitHeuristic cfg.splitRule fn.rect ori.pw ori.ph
        exactBonus =
          (if ori.pw == fn.rect.w then -1000.0 else 0.0)
            + (if ori.ph == fn.rect.h then -1000.0 else 0.0)
        sheetTieBreaker = Int.toNumber sheetIdx * 0.001
        totalScore = baseScore + exactBonus + sheetTieBreaker
        cand =
          { sheetIdx
          , freeNodeId: fn.nodeId
          , rect: fn.rect
          , pw: ori.pw
          , ph: ori.ph
          , rotated: ori.rotated
          , score: totalScore
          }
      in
        case bestSoFar of
          Nothing -> Just cand
          Just prev -> if cand.score < prev.score then Just cand else Just prev
    else
      bestSoFar

candidateOrientations :: PartInstance -> Boolean -> Array { pw :: Dim, ph :: Dim, rotated :: Boolean }
candidateOrientations part sheetHasGrain =
  let
    normal = { pw: part.length, ph: part.width, rotated: false }
    rot = { pw: part.width, ph: part.length, rotated: true }
  in
    if not sheetHasGrain || part.grain == GrainFree then
      if part.length /= part.width then [ normal, rot ] else [ normal ]
    else case part.grain of
      GrainLength -> [ normal ]
      GrainWidth -> [ rot ]
      GrainFree -> if part.length /= part.width then [ normal, rot ] else [ normal ]

scoreFit :: FitHeuristic -> SplitRule -> Rect -> Dim -> Dim -> Number
scoreFit heuristic splitRule rect pw ph =
  let
    remW = rect.w - pw
    remH = rect.h - ph
    leftoverArea = Int.toNumber rect.w * Int.toNumber rect.h - Int.toNumber pw * Int.toNumber ph
    base = case heuristic of
      BestAreaFit ->
        leftoverArea
      BestShortSideFit ->
        Int.toNumber (min remW remH) * 1000000.0 + Int.toNumber (max remW remH)
      BestLongSideFit ->
        Int.toNumber (max remW remH) * 1000000.0 + Int.toNumber (min remW remH)
      TopLeftFit ->
        Int.toNumber rect.y * 1000000.0 + Int.toNumber rect.x
    stripBias = case splitRule of
      SplitHorizontalFirst -> if remH == 0 then -500.0 else 0.0
      SplitVerticalFirst -> if remW == 0 then -500.0 else 0.0
      _ -> 0.0
  in
    base + stripBias

-- | Select the best stock sheet (offcuts prioritized over fresh sheets) to open for `part`.
openNewSheetForPart
  :: CutSettings
  -> Array StockTracker
  -> PartInstance
  -> Maybe { newSheet :: OpenSheet, updatedTrackers :: Array StockTracker }
openNewSheetForPart settings trackers part =
  let
    indexed = Array.mapWithIndex Tuple trackers
    eligible = Array.filter (canFitTracker settings part) indexed
    best = foldl pickBestTracker Nothing eligible
  in
    case best of
      Nothing -> Nothing
      Just (Tuple idx tr) ->
        let
          t = effectiveTrim settings tr.stock
          usableRect = { x: t, y: t, w: tr.stock.length - 2 * t, h: tr.stock.width - 2 * t }
          newSheet =
            { stock: tr.stock
            , trim: t
            , nextNodeId: 1
            , freeNodes: [ { nodeId: 0, rect: usableRect } ]
            , tree: EmptyLeaf 0 usableRect
            , parts: []
            }
          updatedTrackers = fromMaybe trackers $
            Array.modifyAt idx (\x -> x { remaining = map (\n -> n - 1) x.remaining }) trackers
        in
          Just { newSheet, updatedTrackers }

effectiveTrim :: CutSettings -> StockSheet -> Dim
effectiveTrim settings stock =
  if stock.isOffcut && not settings.trimOffcuts then 0 else settings.trim

canFitTracker :: CutSettings -> PartInstance -> Tuple Int StockTracker -> Boolean
canFitTracker settings part (Tuple _ tr) =
  let
    hasQty = case tr.remaining of
      Nothing -> true
      Just n -> n > 0
    t = effectiveTrim settings tr.stock
    uw = tr.stock.length - 2 * t
    uh = tr.stock.width - 2 * t
    orientations = candidateOrientations part tr.stock.hasGrain
    fitsAny = Array.any (\o -> o.pw <= uw && o.ph <= uh) orientations
  in
    hasQty && uw > 0 && uh > 0 && fitsAny

-- | Prioritize existing offcuts first (smallest fitting offcut), then cheapest/largest usable fresh sheet.
pickBestTracker :: Maybe (Tuple Int StockTracker) -> Tuple Int StockTracker -> Maybe (Tuple Int StockTracker)
pickBestTracker Nothing cand = Just cand
pickBestTracker (Just best@(Tuple _ b)) cand@(Tuple _ c) =
  case Tuple b.stock.isOffcut c.stock.isOffcut of
    Tuple true false -> Just best
    Tuple false true -> Just cand
    Tuple true true ->
      -- Among offcuts, prefer the smallest one that fits this part (saves big offcuts!)
      let
        areaB = Int.toNumber b.stock.length * Int.toNumber b.stock.width
        areaC = Int.toNumber c.stock.length * Int.toNumber c.stock.width
      in
        if areaC < areaB then Just cand else Just best
    Tuple false false ->
      -- Among fresh sheets, prefer lower cost per area (or larger sheet if costs are equal)
      let
        areaB = Int.toNumber b.stock.length * Int.toNumber b.stock.width
        areaC = Int.toNumber c.stock.length * Int.toNumber c.stock.width
      in
        if c.stock.cost < b.stock.cost then
          Just cand
        else if b.stock.cost < c.stock.cost then
          Just best
        else if areaC > areaB then
          Just cand
        else
          Just best

diagnoseUnplaced :: CutSettings -> Array StockTracker -> PartInstance -> String
diagnoseUnplaced settings trackers part =
  if Array.null trackers then
    "No stock sheets configured"
  else
    let
      anyHasQty = Array.any (\tr -> case tr.remaining of
        Nothing -> true
        Just n -> n > 0) trackers
      fitsIfUnconstrained = Array.any (\tr ->
        let
          t = effectiveTrim settings tr.stock
          uw = tr.stock.length - 2 * t
          uh = tr.stock.width - 2 * t
        in
          (part.length <= uw && part.width <= uh) || (part.width <= uw && part.length <= uh)) trackers
    in
      if not anyHasQty then
        "Stock sheet quantity exhausted"
      else if fitsIfUnconstrained && part.grain /= GrainFree then
        "Exceeds sheet length along locked grain direction"
      else
        "Larger than usable area of all available stock sheets"

-- | Perform the exact guillotine split inside the chosen sheet and update its tree & free list.
applyChoice :: SplitRule -> CutSettings -> PlacementChoice -> PartInstance -> Array OpenSheet -> Array OpenSheet
applyChoice splitRule settings choice part sheets =
  fromMaybe sheets $ Array.modifyAt choice.sheetIdx updateSheet sheets
  where
  updateSheet :: OpenSheet -> OpenSheet
  updateSheet sheet =
    let
      placed :: PlacedPart
      placed =
        { partId: part.partId
        , instanceIndex: part.instanceIndex
        , label: part.label
        , x: choice.rect.x
        , y: choice.rect.y
        , w: choice.pw
        , h: choice.ph
        , origLength: part.length
        , origWidth: part.width
        , rotated: choice.rotated
        , banding: part.banding
        }
      res = buildGuillotineSubtree splitRule settings.kerf sheet.nextNodeId choice.rect placed
      remainingFree = Array.filter (\fn -> fn.nodeId /= choice.freeNodeId) sheet.freeNodes
      newTree = replaceEmptyLeaf choice.freeNodeId res.subtree sheet.tree
    in
      sheet
        { nextNodeId = res.nextNodeId
        , freeNodes = remainingFree <> res.newFreeNodes
        , tree = newTree
        , parts = Array.snoc sheet.parts placed
        }

buildGuillotineSubtree
  :: SplitRule
  -> Dim
  -> Int
  -> Rect
  -> PlacedPart
  -> { subtree :: GuillotineNode, newFreeNodes :: Array FreeNode, nextNodeId :: Int }
buildGuillotineSubtree splitRule kerf startId r placed =
  let
    remW = r.w - placed.w
    remH = r.h - placed.h
  in
    if remW == 0 && remH == 0 then
      { subtree: PlacedLeaf placed, newFreeNodes: [], nextNodeId: startId }
    else if remW == 0 then
      -- Only one horizontal cut needed
      let
        availH = max 0 (remH - kerf)
        bottomRect = { x: r.x, y: r.y + placed.h + kerf, w: r.w, h: availH }
        secondNode = EmptyLeaf startId bottomRect
        free = if availH > 0 then [ { nodeId: startId, rect: bottomRect } ] else []
        tree = SplitNode
          { bounds: r
          , orientation: Horizontal
          , cutPos: r.y + placed.h
          , first: PlacedLeaf placed
          , second: secondNode
          }
      in
        { subtree: tree, newFreeNodes: free, nextNodeId: startId + 1 }
    else if remH == 0 then
      -- Only one vertical cut needed
      let
        availW = max 0 (remW - kerf)
        rightRect = { x: r.x + placed.w + kerf, y: r.y, w: availW, h: r.h }
        secondNode = EmptyLeaf startId rightRect
        free = if availW > 0 then [ { nodeId: startId, rect: rightRect } ] else []
        tree = SplitNode
          { bounds: r
          , orientation: Vertical
          , cutPos: r.x + placed.w
          , first: PlacedLeaf placed
          , second: secondNode
          }
      in
        { subtree: tree, newFreeNodes: free, nextNodeId: startId + 1 }
    else
      -- Both remW > 0 and remH > 0: pick Horizontal-first or Vertical-first through-cut
      let
        horizFirst = decideHorizontalFirst splitRule remW remH
      in
        if horizFirst then
          -- 1. Horizontal through-cut across full `r.w` at `r.y + placed.h`
          -- 2. Vertical cut across top strip `placed.h` at `r.x + placed.w`
          let
            topStrip = { x: r.x, y: r.y, w: r.w, h: placed.h }
            availW = max 0 (remW - kerf)
            availH = max 0 (remH - kerf)
            rightRect = { x: r.x + placed.w + kerf, y: r.y, w: availW, h: placed.h }
            bottomRect = { x: r.x, y: r.y + placed.h + kerf, w: r.w, h: availH }
            rightId = startId
            bottomId = startId + 1
            topSubtree = SplitNode
              { bounds: topStrip
              , orientation: Vertical
              , cutPos: r.x + placed.w
              , first: PlacedLeaf placed
              , second: EmptyLeaf rightId rightRect
              }
            tree = SplitNode
              { bounds: r
              , orientation: Horizontal
              , cutPos: r.y + placed.h
              , first: topSubtree
              , second: EmptyLeaf bottomId bottomRect
              }
            freeRight = if availW > 0 then [ { nodeId: rightId, rect: rightRect } ] else []
            freeBottom = if availH > 0 then [ { nodeId: bottomId, rect: bottomRect } ] else []
          in
            { subtree: tree, newFreeNodes: freeRight <> freeBottom, nextNodeId: startId + 2 }
        else
          -- 1. Vertical through-cut across full `r.h` at `r.x + placed.w`
          -- 2. Horizontal cut across left strip `placed.w` at `r.y + placed.h`
          let
            leftStrip = { x: r.x, y: r.y, w: placed.w, h: r.h }
            availW = max 0 (remW - kerf)
            availH = max 0 (remH - kerf)
            bottomRect = { x: r.x, y: r.y + placed.h + kerf, w: placed.w, h: availH }
            rightRect = { x: r.x + placed.w + kerf, y: r.y, w: availW, h: r.h }
            bottomId = startId
            rightId = startId + 1
            leftSubtree = SplitNode
              { bounds: leftStrip
              , orientation: Horizontal
              , cutPos: r.y + placed.h
              , first: PlacedLeaf placed
              , second: EmptyLeaf bottomId bottomRect
              }
            tree = SplitNode
              { bounds: r
              , orientation: Vertical
              , cutPos: r.x + placed.w
              , first: leftSubtree
              , second: EmptyLeaf rightId rightRect
              }
            freeBottom = if availH > 0 then [ { nodeId: bottomId, rect: bottomRect } ] else []
            freeRight = if availW > 0 then [ { nodeId: rightId, rect: rightRect } ] else []
          in
            { subtree: tree, newFreeNodes: freeBottom <> freeRight, nextNodeId: startId + 2 }

decideHorizontalFirst :: SplitRule -> Dim -> Dim -> Boolean
decideHorizontalFirst rule remW remH = case rule of
  SplitHorizontalFirst -> true
  SplitVerticalFirst -> false
  -- SAS: cut along shorter leftover axis so the larger leftover remains uncut
  SplitShorterLeftover -> remW <= remH
  -- LAS: cut along longer leftover axis
  SplitLongerLeftover -> remW > remH

replaceEmptyLeaf :: Int -> GuillotineNode -> GuillotineNode -> GuillotineNode
replaceEmptyLeaf targetId replacement node = case node of
  EmptyLeaf nid _ ->
    if nid == targetId then replacement else node
  PlacedLeaf _ ->
    node
  SplitNode s ->
    SplitNode
      ( s
          { first = replaceEmptyLeaf targetId replacement s.first
          , second = replaceEmptyLeaf targetId replacement s.second
          }
      )

-- | Finalize an open sheet into a full `SheetPlan` with numbered cut steps and reusable offcuts.
finalizeSheet :: CutSettings -> Int -> OpenSheet -> SheetPlan
finalizeSheet settings idx sheet =
  let
    trimCuts = buildTrimCuts sheet.stock.length sheet.stock.width sheet.trim
    interiorCuts = Array.mapWithIndex (\i c -> c { seqNum = i + 1 }) (extractGuillotineCuts sheet.tree)
    allCuts = Array.mapWithIndex (\i c -> c { index = i + 1 }) (trimCuts <> interiorCuts)
    offcuts = extractOffcuts settings.minOffcutDim sheet.tree
    grossArea = Int.toNumber sheet.stock.length * Int.toNumber sheet.stock.width
    usableW = max 0 (sheet.stock.length - 2 * sheet.trim)
    usableH = max 0 (sheet.stock.width - 2 * sheet.trim)
    usableArea = Int.toNumber usableW * Int.toNumber usableH
    usedArea = foldl (\acc p -> acc + Int.toNumber p.w * Int.toNumber p.h) 0.0 sheet.parts
    efficiencyPct = if grossArea > 0.0 then (usedArea / grossArea) * 100.0 else 0.0
    cutLength = foldl (\acc c -> acc + Int.toNumber c.span) 0.0 allCuts
  in
    { sheetIndex: idx + 1
    , stockId: sheet.stock.id
    , stockLabel: sheet.stock.label
    , length: sheet.stock.length
    , width: sheet.stock.width
    , trim: sheet.trim
    , cost: sheet.stock.cost
    , hasGrain: sheet.stock.hasGrain
    , isOffcut: sheet.stock.isOffcut
    , parts: sheet.parts
    , offcuts
    , cuts: allCuts
    , tree: sheet.tree
    , usedArea
    , usableArea
    , grossArea
    , efficiencyPct
    , cutLength
    }

buildTrimCuts :: Dim -> Dim -> Dim -> Array CutStep
buildTrimCuts len wid trim =
  if trim <= 0 then
    []
  else
    [ { index: 0
      , seqNum: 1
      , orientation: Horizontal
      , position: trim
      , start: 0
      , end: len
      , span: len
      , region: { x: 0, y: 0, w: len, h: wid }
      , measureFromEdge: trim
      , isTrim: true
      }
    , { index: 0
      , seqNum: 2
      , orientation: Horizontal
      , position: wid - trim
      , start: 0
      , end: len
      , span: len
      , region: { x: 0, y: trim, w: len, h: wid - trim }
      , measureFromEdge: wid - 2 * trim
      , isTrim: true
      }
    , { index: 0
      , seqNum: 3
      , orientation: Vertical
      , position: trim
      , start: trim
      , end: wid - trim
      , span: wid - 2 * trim
      , region: { x: 0, y: trim, w: len, h: wid - 2 * trim }
      , measureFromEdge: trim
      , isTrim: true
      }
    , { index: 0
      , seqNum: 4
      , orientation: Vertical
      , position: len - trim
      , start: trim
      , end: wid - trim
      , span: wid - 2 * trim
      , region: { x: trim, y: trim, w: len - trim, h: wid - 2 * trim }
      , measureFromEdge: len - 2 * trim
      , isTrim: true
      }
    ]

extractGuillotineCuts :: GuillotineNode -> Array CutStep
extractGuillotineCuts = case _ of
  EmptyLeaf _ _ -> []
  PlacedLeaf _ -> []
  SplitNode s ->
    let
      step = case s.orientation of
        Horizontal ->
          { index: 0
          , seqNum: 0
          , orientation: Horizontal
          , position: s.cutPos
          , start: s.bounds.x
          , end: s.bounds.x + s.bounds.w
          , span: s.bounds.w
          , region: s.bounds
          , measureFromEdge: s.cutPos - s.bounds.y
          , isTrim: false
          }
        Vertical ->
          { index: 0
          , seqNum: 0
          , orientation: Vertical
          , position: s.cutPos
          , start: s.bounds.y
          , end: s.bounds.y + s.bounds.h
          , span: s.bounds.h
          , region: s.bounds
          , measureFromEdge: s.cutPos - s.bounds.x
          , isTrim: false
          }
    in
      [ step ] <> extractGuillotineCuts s.first <> extractGuillotineCuts s.second

extractOffcuts :: Dim -> GuillotineNode -> Array Offcut
extractOffcuts minDim = case _ of
  EmptyLeaf _ rect ->
    if rect.w > 0 && rect.h > 0 then
      [ { rect, reusable: rect.w >= minDim && rect.h >= minDim } ]
    else
      []
  PlacedLeaf _ -> []
  SplitNode s ->
    extractOffcuts minDim s.first <> extractOffcuts minDim s.second

groupUnplaced :: Array { part :: PartInstance, reason :: String } -> Array UnplacedPart
groupUnplaced items = foldl addItem [] items
  where
  addItem :: Array UnplacedPart -> { part :: PartInstance, reason :: String } -> Array UnplacedPart
  addItem acc item =
    case Array.findIndex (\u -> u.partId == item.part.partId && u.reason == item.reason) acc of
      Just idx ->
        fromMaybe acc $ Array.modifyAt idx (\u -> u { qty = u.qty + 1 }) acc
      Nothing ->
        Array.snoc acc
          { partId: item.part.partId
          , label: item.part.label
          , length: item.part.length
          , width: item.part.width
          , qty: 1
          , reason: item.reason
          }

computeMetrics :: Array PartSpec -> Array SheetPlan -> Array UnplacedPart -> PlanMetrics
computeMetrics rawParts sheets unplaced =
  let
    totalPartsRequested = foldl (\acc p -> acc + max 0 p.qty) 0 rawParts
    totalPartsPlaced = foldl (\acc s -> acc + Array.length s.parts) 0 sheets
    totalPartsUnplaced = foldl (\acc u -> acc + u.qty) 0 unplaced
    sheetsUsed = Array.length sheets
    offcutsUsed = Array.length (Array.filter _.isOffcut sheets)
    freshSheetsUsed = sheetsUsed - offcutsUsed
    -- Convert Dim^2 (`0.1 mm * 0.1 mm = 0.01 mm^2`) to mm^2 by dividing by 100.0
    totalGrossAreaMm2 = foldl (\acc s -> acc + s.grossArea) 0.0 sheets / 100.0
    totalUsedAreaMm2 = foldl (\acc s -> acc + s.usedArea) 0.0 sheets / 100.0
    totalWasteAreaMm2 = max 0.0 (totalGrossAreaMm2 - totalUsedAreaMm2)
    totalReusableOffcutAreaMm2 =
      foldl
        ( \acc s ->
            acc
              + foldl
                  (\a o -> if o.reusable then a + rectArea o.rect else a)
                  0.0
                  s.offcuts
        )
        0.0
        sheets
        / 100.0
    overallEfficiencyPct =
      if totalGrossAreaMm2 > 0.0 then (totalUsedAreaMm2 / totalGrossAreaMm2) * 100.0 else 0.0
    totalCutCount = foldl (\acc s -> acc + Array.length s.cuts) 0 sheets
    totalCutLengthMm = foldl (\acc s -> acc + s.cutLength) 0.0 sheets / 10.0
    totalEdgeBandingDim =
      foldl
        (\acc s -> acc + sum (map bandingLengthForPart s.parts))
        0
        sheets
    totalEdgeBandingMm = Int.toNumber totalEdgeBandingDim / 10.0
    totalCost = foldl (\acc s -> acc + s.cost) 0.0 sheets
  in
    { sheetsUsed
    , freshSheetsUsed
    , offcutsUsed
    , totalPartsRequested
    , totalPartsPlaced
    , totalPartsUnplaced
    , totalGrossAreaMm2
    , totalUsedAreaMm2
    , totalWasteAreaMm2
    , totalReusableOffcutAreaMm2
    , overallEfficiencyPct
    , totalCutCount
    , totalCutLengthMm
    , totalEdgeBandingMm
    , totalCost
    }

-- | Lexicographic comparison between two candidate plans (returns the better one).
pickBetter :: CutSettings -> CutPlan -> CutPlan -> CutPlan
pickBetter settings best cand =
  let
    bm = best.metrics
    cm = cand.metrics
    freshArea :: CutPlan -> Number
    freshArea pl =
      foldl (\acc s -> if s.isOffcut then acc else acc + s.grossArea) 0.0 pl.sheets
    cmp =
      compare cm.totalPartsUnplaced bm.totalPartsUnplaced
        <> compare cm.totalCost bm.totalCost
        <> compare (freshArea cand) (freshArea best)
        <> compare cm.sheetsUsed bm.sheetsUsed
        <> ( if settings.prioritizeCutSimplicity then
               compare cm.totalCutCount bm.totalCutCount
                 <> compare bm.totalReusableOffcutAreaMm2 cm.totalReusableOffcutAreaMm2
             else
               compare bm.totalReusableOffcutAreaMm2 cm.totalReusableOffcutAreaMm2
                 <> compare cm.totalCutCount bm.totalCutCount
           )
        <> compare cm.totalCutLengthMm bm.totalCutLengthMm
  in
    case cmp of
      LT -> cand
      _ -> best

emptyPlan :: CutSettings -> CutPlan
emptyPlan settings =
  { strategy: StrategyId "None"
  , settings
  , sheets: []
  , unplaced: []
  , metrics:
      { sheetsUsed: 0
      , freshSheetsUsed: 0
      , offcutsUsed: 0
      , totalPartsRequested: 0
      , totalPartsPlaced: 0
      , totalPartsUnplaced: 0
      , totalGrossAreaMm2: 0.0
      , totalUsedAreaMm2: 0.0
      , totalWasteAreaMm2: 0.0
      , totalReusableOffcutAreaMm2: 0.0
      , overallEfficiencyPct: 0.0
      , totalCutCount: 0
      , totalCutLengthMm: 0.0
      , totalEdgeBandingMm: 0.0
      , totalCost: 0.0
      }
  }
