-- | Multi-strategy 1D linear cutting optimizer for battens, moldings, timber rails,
-- | framing lumber, and workshop offcuts.
-- | Uses exact `0.1 mm` integer arithmetic (`Dim`), strict blade kerf, optional end-trim,
-- | offcut prioritization, and exact subset-fill + BFD + FFD portfolio optimization.
module Cutlist.Solver1D
  ( StockBar1D
  , Part1D
  , Settings1D
  , Placed1D
  , CutStep1D
  , BarPlan1D
  , Unplaced1D
  , Metrics1D
  , Plan1D
  , Preset1D
  , solve1D
  , parseParts1DCsv
  , allPresets1D
  ) where

import Prelude

import Cutlist.Format (parseDim)
import Cutlist.Types (Dim, UnitSystem(..), mmToDim)
import Data.Array as Array
import Data.Foldable (foldl, sum)
import Data.Int as Int
import Data.Maybe (Maybe(..), fromMaybe)
import Data.String (Pattern(..), Replacement(..))
import Data.String as String
import Data.Tuple (Tuple(..))

type StockBar1D =
  { id :: String
  , label :: String
  , length :: Dim
  , qty :: Int -- <= 0 means unlimited
  , cost :: Number
  , isOffcut :: Boolean
  }

type Part1D =
  { id :: String
  , label :: String
  , length :: Dim
  , qty :: Int
  }

type Settings1D =
  { kerf :: Dim
  , trim :: Dim -- end-trim at EACH end on fresh bars (usable = length - 2 * trim)
  , trimOffcuts :: Boolean
  , minOffcutDim :: Dim
  }

type Placed1D =
  { partId :: String
  , instanceIndex :: Int
  , label :: String
  , start :: Dim
  , length :: Dim
  }

type CutStep1D =
  { index :: Int
  , seqNum :: Int
  , position :: Dim
  , measure :: Dim -- Stop-block / fence length to cut this piece (or end-trim amount)
  , label :: String
  , isTrim :: Boolean
  }

type BarPlan1D =
  { barIndex :: Int
  , stockId :: String
  , stockLabel :: String
  , length :: Dim
  , trim :: Dim
  , cost :: Number
  , isOffcut :: Boolean
  , parts :: Array Placed1D
  , cuts :: Array CutStep1D
  , leftover :: Dim
  , reusable :: Boolean
  , efficiencyPct :: Number
  }

type Unplaced1D =
  { partId :: String
  , label :: String
  , length :: Dim
  , qty :: Int
  , reason :: String
  }

type Metrics1D =
  { barsUsed :: Int
  , freshBarsUsed :: Int
  , offcutsUsed :: Int
  , totalPartsRequested :: Int
  , totalPartsPlaced :: Int
  , totalPartsUnplaced :: Int
  , totalStockLengthMm :: Number
  , totalUsedLengthMm :: Number
  , totalWasteLengthMm :: Number
  , totalReusableOffcutMm :: Number
  , overallEfficiencyPct :: Number
  , totalCutCount :: Int
  , totalCost :: Number
  }

type Plan1D =
  { strategy :: String
  , settings :: Settings1D
  , bars :: Array BarPlan1D
  , unplaced :: Array Unplaced1D
  , metrics :: Metrics1D
  }

type Preset1D =
  { id :: String
  , nameEn :: String
  , nameFr :: String
  , descEn :: String
  , descFr :: String
  , unit :: UnitSystem
  , settings :: Settings1D
  , stocks :: Array StockBar1D
  , parts :: Array Part1D
  }

type PartInst1D =
  { partId :: String
  , instanceIndex :: Int
  , label :: String
  , length :: Dim
  }

type Tracker1D =
  { stock :: StockBar1D
  , remaining :: Maybe Int
  }

type OpenBar1D =
  { stock :: StockBar1D
  , trim :: Dim
  , usable :: Dim
  , usedWithKerf :: Dim -- total length consumed including kerf between placed parts
  , parts :: Array PartInst1D
  }

sanitizeSettings1D :: Settings1D -> Settings1D
sanitizeSettings1D s =
  { kerf: max 0 s.kerf
  , trim: max 0 s.trim
  , trimOffcuts: s.trimOffcuts
  , minOffcutDim: max 1 s.minOffcutDim
  }

effectiveTrim1D :: Settings1D -> StockBar1D -> Dim
effectiveTrim1D settings bar =
  if bar.isOffcut && not settings.trimOffcuts then 0 else settings.trim

toRemaining :: Int -> Maybe Int
toRemaining q = if q <= 0 then Nothing else Just q

hasQty1D :: Maybe Int -> Boolean
hasQty1D Nothing = true
hasQty1D (Just n) = n > 0

expandParts1D :: Array Part1D -> Array PartInst1D
expandParts1D specs =
  let
    expanded = Array.concatMap expandOne specs
  in
    Array.sortBy (\a b -> case compare b.length a.length of
      EQ -> compare a.partId b.partId
      o -> o) expanded
  where
  expandOne p =
    if p.qty <= 0 || p.length <= 0 then []
    else Array.range 1 p.qty <#> \idx ->
      { partId: p.id, instanceIndex: idx, label: p.label, length: p.length }

-- | Solve 1D linear cutting across 3 strategies (Exact Subset Fill, Best-Fit Decreasing,
-- | First-Fit Decreasing) and return the globally best valid plan.
solve1D :: Settings1D -> Array StockBar1D -> Array Part1D -> Plan1D
solve1D rawSettings rawStocks rawParts =
  let
    settings = sanitizeSettings1D rawSettings
    validStocks = Array.filter (\s -> s.length > 0) rawStocks
    insts = expandParts1D rawParts
    pExact = runExactFill settings validStocks rawParts insts
    pBfd = runGreedy1D "1D/BFD" true settings validStocks rawParts insts
    pFfd = runGreedy1D "1D/FFD" false settings validStocks rawParts insts
  in
    pickBetter1D (pickBetter1D pExact pBfd) pFfd

pickBetter1D :: Plan1D -> Plan1D -> Plan1D
pickBetter1D a b =
  let
    ma = a.metrics
    mb = b.metrics
  in
    if mb.totalPartsUnplaced < ma.totalPartsUnplaced then b
    else if ma.totalPartsUnplaced < mb.totalPartsUnplaced then a
    else if mb.barsUsed < ma.barsUsed then b
    else if ma.barsUsed < mb.barsUsed then a
    else if mb.totalCost + 0.001 < ma.totalCost then b
    else if ma.totalCost + 0.001 < mb.totalCost then a
    else if mb.freshBarsUsed < ma.freshBarsUsed then b
    else if ma.freshBarsUsed < mb.freshBarsUsed then a
    else if mb.totalReusableOffcutMm > ma.totalReusableOffcutMm + 1.0 then b
    else if ma.totalReusableOffcutMm > mb.totalReusableOffcutMm + 1.0 then a
    else if mb.overallEfficiencyPct > ma.overallEfficiencyPct then b
    else a

-- | Remaining capacity on an open bar for placing one more piece of length `len`.
fitsOpenBar :: Dim -> OpenBar1D -> Dim -> Boolean
fitsOpenBar kerf bar len =
  let
    needed = if Array.null bar.parts then len else bar.usedWithKerf + kerf + len
  in
    needed <= bar.usable

remainingAfterPlace :: Dim -> OpenBar1D -> Dim -> Dim
remainingAfterPlace kerf bar len =
  let
    needed = if Array.null bar.parts then len else bar.usedWithKerf + kerf + len
  in
    bar.usable - needed

addPartToBar :: Dim -> OpenBar1D -> PartInst1D -> OpenBar1D
addPartToBar kerf bar p =
  let
    used' = if Array.null bar.parts then p.length else bar.usedWithKerf + kerf + p.length
  in
    bar { usedWithKerf = used', parts = Array.snoc bar.parts p }

-- | Choose best stock bar to open for a part of length `len` (offcuts first, smallest fitting offcut;
-- | then cheapest / longest fresh bar).
pickStockBar1D :: Settings1D -> Array Tracker1D -> Dim -> Maybe { bar :: OpenBar1D, trackers :: Array Tracker1D }
pickStockBar1D settings trackers len =
  let
    indexed = Array.mapWithIndex Tuple trackers
    eligible = Array.filter (\(Tuple _ tr) ->
      let
        t = effectiveTrim1D settings tr.stock
        u = tr.stock.length - 2 * t
      in
        hasQty1D tr.remaining && u > 0 && len <= u) indexed
    best = foldl chooseBetter Nothing eligible
  in
    case best of
      Nothing -> Nothing
      Just (Tuple idx tr) ->
        let
          t = effectiveTrim1D settings tr.stock
          u = tr.stock.length - 2 * t
          bar = { stock: tr.stock, trim: t, usable: u, usedWithKerf: 0, parts: [] }
          trackers' = fromMaybe trackers $
            Array.modifyAt idx (\x -> x { remaining = map (\n -> n - 1) x.remaining }) trackers
        in
          Just { bar, trackers: trackers' }
  where
  chooseBetter Nothing cand = Just cand
  chooseBetter (Just best@(Tuple _ b)) cand@(Tuple _ c) =
    case Tuple b.stock.isOffcut c.stock.isOffcut of
      Tuple true false -> Just best
      Tuple false true -> Just cand
      Tuple true true ->
        if c.stock.length < b.stock.length then Just cand else Just best
      Tuple false false ->
        if c.stock.cost < b.stock.cost then Just cand
        else if b.stock.cost < c.stock.cost then Just best
        else if c.stock.length > b.stock.length then Just cand
        else Just best

diagnoseUnplaced1D :: Settings1D -> Array Tracker1D -> Dim -> String
diagnoseUnplaced1D settings trackers len =
  if Array.null trackers then
    "No stock bars configured"
  else if not (Array.any (\tr -> hasQty1D tr.remaining) trackers) then
    "Stock bar quantity exhausted"
  else
    let
      anyFitsIgnoringQty = Array.any (\tr ->
        let t = effectiveTrim1D settings tr.stock
        in len <= tr.stock.length - 2 * t) trackers
    in
      if anyFitsIgnoringQty then
        "Stock bar quantity exhausted"
      else
        "Exceeds usable length of all available stock bars"

-- =============================================================================
-- Strategy 1: Greedy Best-Fit Decreasing / First-Fit Decreasing
-- =============================================================================

runGreedy1D :: String -> Boolean -> Settings1D -> Array StockBar1D -> Array Part1D -> Array PartInst1D -> Plan1D
runGreedy1D stratName useBestFit settings stocks rawParts insts =
  let
    initTrackers = map (\s -> { stock: s, remaining: toRemaining s.qty }) stocks
    initSt = { bars: [] :: Array OpenBar1D, trackers: initTrackers, unplaced: [] :: Array { part :: PartInst1D, reason :: String } }
    finalSt = foldl step initSt insts
  in
    buildPlan1D stratName settings rawParts finalSt.bars finalSt.unplaced
  where
  step st p =
    let
      indexed = Array.mapWithIndex Tuple st.bars
      fitting = Array.filter (\(Tuple _ b) -> fitsOpenBar settings.kerf b p.length) indexed
      chosenIdx =
        if useBestFit then
          map (\(Tuple i _) -> i) $
            foldl (\acc cand@(Tuple _ b) -> case acc of
              Nothing -> Just cand
              Just prev@(Tuple _ pb) ->
                if remainingAfterPlace settings.kerf b p.length < remainingAfterPlace settings.kerf pb p.length then Just cand else Just prev)
              Nothing fitting
        else
          map (\(Tuple i _) -> i) (Array.head fitting)
    in
      case chosenIdx of
        Just idx ->
          st { bars = fromMaybe st.bars (Array.modifyAt idx (\b -> addPartToBar settings.kerf b p) st.bars) }
        Nothing ->
          case pickStockBar1D settings st.trackers p.length of
            Nothing ->
              st { unplaced = Array.snoc st.unplaced { part: p, reason: diagnoseUnplaced1D settings st.trackers p.length } }
            Just { bar, trackers } ->
              st
                { bars = Array.snoc st.bars (addPartToBar settings.kerf bar p)
                , trackers = trackers
                }

-- =============================================================================
-- Strategy 2: Exact Subset-Fill per Bar (bounded branch-and-bound)
-- =============================================================================

runExactFill :: Settings1D -> Array StockBar1D -> Array Part1D -> Array PartInst1D -> Plan1D
runExactFill settings stocks rawParts insts =
  let
    initTrackers = map (\s -> { stock: s, remaining: toRemaining s.qty }) stocks
    res = loop insts initTrackers [] []
  in
    buildPlan1D "1D/ExactFill" settings rawParts res.bars res.unplaced
  where
  loop remaining trackers bars unplaced =
    case Array.uncons remaining of
      Nothing -> { bars, unplaced }
      Just { head: anchor, tail: rest } ->
        case pickStockBar1D settings trackers anchor.length of
          Nothing ->
            let
              reason = diagnoseUnplaced1D settings trackers anchor.length
            in
              loop rest trackers bars (Array.snoc unplaced { part: anchor, reason })
          Just { bar, trackers: trackers' } ->
            let
              -- Always include `anchor` (longest remaining piece) then find optimal subset from `rest`
              capAfterAnchor = bar.usable - anchor.length
              pickedIndices = findBestSubset settings.kerf capAfterAnchor rest
              pickedParts = Array.mapMaybe (\i -> Array.index rest i) pickedIndices
              pickedSet idx = Array.elem idx pickedIndices
              leftoverRest =
                Array.mapMaybe (\(Tuple i p) -> if pickedSet i then Nothing else Just p)
                  (Array.mapWithIndex Tuple rest)
              filledBar = foldl (addPartToBar settings.kerf) (addPartToBar settings.kerf bar anchor) pickedParts
            in
              loop leftoverRest trackers' (Array.snoc bars filledBar) unplaced

-- | Bounded branch-and-bound subset fill choosing indices from `candidates` (sorted descending by length)
-- | that maximize total `len + kerf` within `cap`.
findBestSubset :: Dim -> Dim -> Array PartInst1D -> Array Int
findBestSubset kerf cap candidates =
  let
    initBest = { used: 0, indices: [] :: Array Int, nodes: 0 }
    finalBest = dfs 0 0 [] initBest
  in
    finalBest.indices
  where
  maxNodes = 400
  n = Array.length candidates

  -- Precompute suffix sums of `(length + kerf)` for pruning upper bounds
  suffixSums = buildSuffixSums n

  buildSuffixSums count =
    let
      go i acc arr
        | i < 0 = arr
        | otherwise =
            let
              v = case Array.index candidates i of
                Just p -> p.length + kerf
                Nothing -> 0
              acc' = acc + v
            in
              go (i - 1) acc' (Array.cons acc' arr)
    in
      go (count - 1) 0 [ 0 ]

  suffixAt i = fromMaybe 0 (Array.index suffixSums i)

  dfs idx curUsed curIdx best
    | best.nodes >= maxNodes = best
    | curUsed == cap = { used: curUsed, indices: curIdx, nodes: best.nodes + 1 }
    | idx >= Array.length candidates =
        if curUsed > best.used then { used: curUsed, indices: curIdx, nodes: best.nodes + 1 }
        else best { nodes = best.nodes + 1 }
    | curUsed + suffixAt idx <= best.used =
        best { nodes = best.nodes + 1 }
    | otherwise =
        let
          best0 = best { nodes = best.nodes + 1 }
        in
          case Array.index candidates idx of
            Nothing -> best0
            Just p ->
              let
                cost = p.length + kerf
                best1 =
                  if curUsed + cost <= cap then
                    let
                      u' = curUsed + cost
                      idx' = Array.snoc curIdx idx
                      bCur = if u' > best0.used then { used: u', indices: idx', nodes: best0.nodes } else best0
                    in
                      dfs (idx + 1) u' idx' bCur
                  else
                    best0
                -- Skip duplicate lengths when skipping `p` so identical pieces don't blow up search tree
                nextDiff = skipSameLength (idx + 1) p.length
              in
                if best1.used == cap || best1.nodes >= maxNodes then best1
                else dfs nextDiff curUsed curIdx best1

  skipSameLength i len =
    case Array.index candidates i of
      Just p | p.length == len -> skipSameLength (i + 1) len
      _ -> i

-- =============================================================================
-- Finalization & Metrics
-- =============================================================================

buildPlan1D
  :: String
  -> Settings1D
  -> Array Part1D
  -> Array OpenBar1D
  -> Array { part :: PartInst1D, reason :: String }
  -> Plan1D
buildPlan1D strategy settings rawParts openBars rawUnplaced =
  let
    bars = Array.mapWithIndex (finalizeBar1D settings) openBars
    unplaced = groupUnplaced1D rawUnplaced
    metrics = computeMetrics1D rawParts bars unplaced
  in
    { strategy, settings, bars, unplaced, metrics }

finalizeBar1D :: Settings1D -> Int -> OpenBar1D -> BarPlan1D
finalizeBar1D settings idx bar =
  let
    kerf = settings.kerf
    trim = bar.trim
    n = Array.length bar.parts
    placedRes = foldl placeStep { cursor: trim, placed: [], cuts: [], cutSeq: 1 } (Array.mapWithIndex Tuple bar.parts)
    -- If remaining tail after last placed part is > 0, record the final crosscut and compute leftover minus kerf
    tailEnd = bar.stock.length - trim
    remAfterLast = max 0 (tailEnd - placedRes.cursor)
    finalData =
      if n == 0 then
        { cuts: [], leftover: bar.usable }
      else if remAfterLast > 0 then
        let
          lastMeasure = case Array.last placedRes.placed of
            Just lp -> lp.length
            Nothing -> 0
          lastLabel = case Array.last placedRes.placed of
            Just lp -> lp.label
            Nothing -> ""
          tailCut =
            { index: 0
            , seqNum: placedRes.cutSeq
            , position: placedRes.cursor
            , measure: lastMeasure
            , label: lastLabel
            , isTrim: false
            }
          left = max 0 (remAfterLast - kerf)
        in
          { cuts: Array.snoc placedRes.cuts tailCut, leftover: left }
      else
        { cuts: placedRes.cuts, leftover: 0 }
    trimCuts =
      if trim > 0 then
        [ { index: 0, seqNum: 1, position: trim, measure: trim, label: "Trim start", isTrim: true }
        , { index: 0, seqNum: 2, position: bar.stock.length - trim, measure: trim, label: "Trim end", isTrim: true }
        ]
      else
        []
    allCuts = Array.mapWithIndex (\i c -> c { index = i + 1 }) (trimCuts <> finalData.cuts)
    usedLen = foldl (\acc p -> acc + p.length) 0 placedRes.placed
    effPct =
      if bar.stock.length <= 0 then 0.0
      else (Int.toNumber usedLen / Int.toNumber bar.stock.length) * 100.0
  in
    { barIndex: idx + 1
    , stockId: bar.stock.id
    , stockLabel: bar.stock.label
    , length: bar.stock.length
    , trim
    , cost: bar.stock.cost
    , isOffcut: bar.stock.isOffcut
    , parts: placedRes.placed
    , cuts: allCuts
    , leftover: finalData.leftover
    , reusable: finalData.leftover >= settings.minOffcutDim
    , efficiencyPct: effPct
    }
  where
  placeStep acc (Tuple i p) =
    let
      placed =
        { partId: p.partId
        , instanceIndex: p.instanceIndex
        , label: p.label
        , start: acc.cursor
        , length: p.length
        }
      endPos = acc.cursor + p.length
      isLast = i == Array.length bar.parts - 1
    in
      if isLast then
        acc { cursor = endPos, placed = Array.snoc acc.placed placed }
      else
        let
          cut =
            { index: 0
            , seqNum: acc.cutSeq
            , position: endPos
            , measure: p.length
            , label: p.label
            , isTrim: false
            }
        in
          { cursor: endPos + settings.kerf
          , placed: Array.snoc acc.placed placed
          , cuts: Array.snoc acc.cuts cut
          , cutSeq: acc.cutSeq + 1
          }

groupUnplaced1D :: Array { part :: PartInst1D, reason :: String } -> Array Unplaced1D
groupUnplaced1D = foldl insert []
  where
  insert acc item =
    case Array.findIndex (\u -> u.partId == item.part.partId && u.reason == item.reason) acc of
      Nothing ->
        Array.snoc acc
          { partId: item.part.partId
          , label: item.part.label
          , length: item.part.length
          , qty: 1
          , reason: item.reason
          }
      Just i ->
        fromMaybe acc (Array.modifyAt i (\u -> u { qty = u.qty + 1 }) acc)

computeMetrics1D :: Array Part1D -> Array BarPlan1D -> Array Unplaced1D -> Metrics1D
computeMetrics1D rawParts bars unplaced =
  let
    barsUsed = Array.length bars
    offcutsUsed = Array.length (Array.filter _.isOffcut bars)
    freshBarsUsed = barsUsed - offcutsUsed
    totalPartsRequested = foldl (\acc p -> acc + max 0 p.qty) 0 rawParts
    totalPartsPlaced = foldl (\acc b -> acc + Array.length b.parts) 0 bars
    totalPartsUnplaced = foldl (\acc u -> acc + u.qty) 0 unplaced
    totalStockDim = foldl (\acc b -> acc + b.length) 0 bars
    totalUsedDim = foldl (\acc b -> acc + foldl (\s p -> s + p.length) 0 b.parts) 0 bars
    totalReusableDim = foldl (\acc b -> acc + if b.reusable then b.leftover else 0) 0 bars
    totalStockMm = Int.toNumber totalStockDim / 10.0
    totalUsedMm = Int.toNumber totalUsedDim / 10.0
    totalWasteMm = max 0.0 (totalStockMm - totalUsedMm)
    totalReusableMm = Int.toNumber totalReusableDim / 10.0
    effPct = if totalStockMm <= 0.0 then 0.0 else (totalUsedMm / totalStockMm) * 100.0
    totalCutCount = foldl (\acc b -> acc + Array.length b.cuts) 0 bars
    totalCost = sum (map _.cost bars)
  in
    { barsUsed
    , freshBarsUsed
    , offcutsUsed
    , totalPartsRequested
    , totalPartsPlaced
    , totalPartsUnplaced
    , totalStockLengthMm: totalStockMm
    , totalUsedLengthMm: totalUsedMm
    , totalWasteLengthMm: totalWasteMm
    , totalReusableOffcutMm: totalReusableMm
    , overallEfficiencyPct: effPct
    , totalCutCount
    , totalCost
    }

-- | Parse pasted CSV/TSV lines for 1D linear parts (`Label, Length, Qty` or `Length, Qty` or `Length`).
parseParts1DCsv :: UnitSystem -> Int -> String -> Array Part1D
parseParts1DCsv unit startIndex raw =
  let
    lines =
      raw
        # String.replaceAll (Pattern "\r\n") (Replacement "\n")
        # String.replaceAll (Pattern "\r") (Replacement "\n")
        # String.split (Pattern "\n")
        # map String.trim
        # Array.filter (_ /= "")
  in
    Array.mapMaybe identity (Array.mapWithIndex parseOne lines)
  where
  stripQ s =
    let s1 = fromMaybe s (String.stripPrefix (Pattern "\"") s)
    in fromMaybe s1 (String.stripSuffix (Pattern "\"") s1)

  parseOne idx line =
    let
      sep =
        if String.contains (Pattern "\t") line then "\t"
        else if String.contains (Pattern ";") line then ";"
        else ","
      cols = map (String.trim <<< stripQ) (String.split (Pattern sep) line)
      pid = "csv1d-" <> show (startIndex + idx + 1)
      defLbl = "Bar " <> show (startIndex + idx + 1)
    in
      case cols of
        [ c1 ] -> do
          len <- parseDim unit c1
          if len > 0 then Just { id: pid, label: defLbl, length: len, qty: 1 } else Nothing
        [ c1, c2 ] ->
          case parseDim unit c1, Int.fromString c2 of
            Just len, Just q | len > 0 && q > 0 -> Just { id: pid, label: defLbl, length: len, qty: q }
            _, _ -> do
              len <- parseDim unit c2
              if len > 0 then Just { id: pid, label: if c1 == "" then defLbl else c1, length: len, qty: 1 } else Nothing
        _ ->
          case Array.index cols 0, Array.index cols 1, Array.index cols 2 of
            Just lbl, Just lenS, Just qtyS -> do
              len <- parseDim unit lenS
              let q = max 1 (fromMaybe 1 (Int.fromString qtyS))
              if len > 0 then Just { id: pid, label: if lbl == "" then defLbl else lbl, length: len, qty: q } else Nothing
            _, _, _ -> Nothing

-- | Preloaded 1D workshop examples (battens / framing + oak moldings with offcut).
allPresets1D :: Array Preset1D
allPresets1D =
  [ { id: "framing-1d"
    , nameEn: "Battens 45x45 (1D)"
    , nameFr: "Tasseaux 45x45 (1D)"
    , descEn: "Timber framing battens (2400 mm stock + 1150 mm offcut), 3 mm kerf, 10 mm end trim."
    , descFr: "Ossature en tasseaux 45x45 (longueurs 2400 mm + chute 1150 mm), trait 3 mm, affranchissement 10 mm."
    , unit: Metric
    , settings: { kerf: mmToDim 3.0, trim: mmToDim 10.0, trimOffcuts: false, minOffcutDim: mmToDim 250.0 }
    , stocks:
        [ { id: "offcut-1d-1", label: "Chute tasseau 45x45", length: mmToDim 1150.0, qty: 1, cost: 0.0, isOffcut: true }
        , { id: "bar-2400", label: "Tasseau sapin 45x45 (2.4m)", length: mmToDim 2400.0, qty: 0, cost: 4.8, isOffcut: false }
        ]
    , parts:
        [ { id: "montant", label: "Montant", length: mmToDim 1120.0, qty: 4 }
        , { id: "traverse", label: "Traverse", length: mmToDim 640.0, qty: 6 }
        , { id: "entretoise", label: "Entretoise", length: mmToDim 380.0, qty: 6 }
        ]
    }
  , { id: "moldings-1d"
    , nameEn: "Oak Moldings (1D)"
    , nameFr: "Plinthes / moulures (1D)"
    , descEn: "Solid oak skirting boards & trim from 2500 mm bars with minimal waste."
    , descFr: "Plinthes et moulures chêne massif en barres de 2500 mm avec chutes minimales."
    , unit: Metric
    , settings: { kerf: mmToDim 3.2, trim: mmToDim 5.0, trimOffcuts: false, minOffcutDim: mmToDim 300.0 }
    , stocks:
        [ { id: "oak-2500", label: "Plinthe chêne (2.5m)", length: mmToDim 2500.0, qty: 0, cost: 16.5, isOffcut: false }
        ]
    , parts:
        [ { id: "mur-nord", label: "Mur nord", length: mmToDim 1840.0, qty: 2 }
        , { id: "mur-est", label: "Mur est", length: mmToDim 1260.0, qty: 2 }
        , { id: "retour", label: "Retour porte", length: mmToDim 610.0, qty: 4 }
        , { id: "encadrement", label: "Encadrement", length: mmToDim 420.0, qty: 4 }
        ]
    }
  ]
