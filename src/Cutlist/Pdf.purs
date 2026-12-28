-- | Native, zero-dependency pure-PureScript Vector PDF 1.4 generator for both 2D panel plans
-- | and 1D linear bar plans.
-- |
-- | Emits pure 7-bit ASCII PDF streams with `/Encoding /WinAnsiEncoding` octal escapes for full
-- | French/European accent support and exact `xref` byte offsets across both JS (`purjs`) and
-- | Rust (`purust`). Typical workshop dossiers weigh 10 to 30 KB with crisp infinite-zoom vectors.
module Cutlist.Pdf
  ( Rgb
  , SwatchRgb
  , rgb
  , swatchFor
  , exportPlan2DPdf
  , exportPlan1DPdf
  , renderSheetPages
  , renderBarsPage
  , assemblePdf
  , assemblePdfSized
  , drawHeaderBar
  , drawHeaderBarSized
  , drawFooter
  , drawFooterSized
  , drawTrialBanner
  , fillRect
  , fillStrokeRect
  , strokeDashedRect
  , drawLine
  , drawText
  , drawCenteredText
  , pdfStr
  , chunkArray
  , truncateText
  , n
  ) where

import Prelude

import Cutlist.Format (formatDim, formatDimBare, formatLinear, formatMoney, formatPercent)
import Cutlist.Solver1D (BarPlan1D, Plan1D, Placed1D)
import Cutlist.Types
  ( CutOrientation(..)
  , CutPlan
  , CutStep
  , Dim
  , Offcut
  , PlacedPart
  , SheetPlan
  , UnitSystem
  , effectiveBanding
  )
import Data.Array as Array
import Data.Enum (fromEnum)
import Data.Foldable (foldl)
import Data.Int as Int
import Data.Maybe (fromMaybe)
import Data.String as String
import Data.String.CodeUnits as CodeUnits

type Rgb = { r :: Number, g :: Number, b :: Number }
type SwatchRgb = { fill :: Rgb, stroke :: Rgb, text :: Rgb }

palette :: Array SwatchRgb
palette =
  [ { fill: rgb 220 232 245, stroke: rgb 58 110 165, text: rgb 21 50 82 }
  , { fill: rgb 246 226 200, stroke: rgb 181 110 39, text: rgb 84 48 11 }
  , { fill: rgb 217 239 226, stroke: rgb 46 125 84, text: rgb 19 66 42 }
  , { fill: rgb 243 220 239, stroke: rgb 154 74 138, text: rgb 76 29 67 }
  , { fill: rgb 251 240 196, stroke: rgb 173 134 26, text: rgb 82 61 6 }
  , { fill: rgb 217 240 240, stroke: rgb 38 123 130, text: rgb 16 61 64 }
  , { fill: rgb 250 219 214, stroke: rgb 184 74 57, text: rgb 87 30 21 }
  , { fill: rgb 229 224 247, stroke: rgb 98 82 168, text: rgb 43 34 82 }
  , { fill: rgb 231 238 213, stroke: rgb 99 128 40, text: rgb 46 61 16 }
  , { fill: rgb 235 220 210, stroke: rgb 140 93 66, text: rgb 66 39 23 }
  ]

rgb :: Int -> Int -> Int -> Rgb
rgb r g b =
  { r: Int.toNumber r / 255.0
  , g: Int.toNumber g / 255.0
  , b: Int.toNumber b / 255.0
  }

swatchFor :: String -> SwatchRgb
swatchFor partId =
  let
    hash = foldl (\acc ch -> Int.rem (acc * 31 + fromEnum ch) 997) 7 (CodeUnits.toCharArray partId)
    idx = Int.rem (if hash < 0 then -hash else hash) (Array.length palette)
  in
    fromMaybe { fill: rgb 220 232 245, stroke: rgb 58 110 165, text: rgb 21 50 82 } (Array.index palette idx)

-- =============================================================================
-- 2D Panel Workshop PDF Exporter (A4 Landscape: 842 x 595 pt)
-- =============================================================================

exportPlan2DPdf :: UnitSystem -> String -> String -> CutPlan -> String
exportPlan2DPdf unit lang projectName plan =
  let
    isFr = lang == "fr"
    bodies =
      if Array.null plan.sheets then
        [ renderEmptyPage isFr projectName ]
      else
        Array.concatMap (renderSheetPages unit isFr projectName plan) plan.sheets
    totalPages = max 1 (Array.length bodies)
    pages = Array.mapWithIndex (\i body -> body <> drawFooter isFr (i + 1) totalPages) bodies
  in
    assemblePdf pages

renderEmptyPage :: Boolean -> String -> String
renderEmptyPage isFr projectName =
  let
    title = (if isFr then "CutList - Fiche atelier : " else "CutList - Workshop Sheet: ") <> projectName
    msg = if isFr then "Aucun panneau dans ce plan de coupe." else "No sheets in this cut plan."
  in
    drawHeaderBar title ""
      <> drawText "F1" 12.0 (rgb 80 76 70) 32.0 500.0 msg

renderSheetPages :: UnitSystem -> Boolean -> String -> CutPlan -> SheetPlan -> Array String
renderSheetPages unit isFr projectName plan sheet =
  let
    m = plan.metrics
    title =
      (if isFr then "CutList : " else "CutList: ")
        <> projectName
        <> "  |  "
        <> (if isFr then "Panneau #" else "Sheet #")
        <> show sheet.sheetIndex
        <> " : "
        <> sheet.stockLabel
        <> " ("
        <> formatDimBare unit sheet.length
        <> " x "
        <> formatDim unit sheet.width
        <> ")"
    subtitle =
      (if isFr then "Rendement : " else "Yield: ")
        <> formatPercent sheet.efficiencyPct
        <> "  |  "
        <> show (Array.length sheet.parts)
        <> (if isFr then " pièces  |  " else " parts  |  ")
        <> show (Array.length sheet.cuts)
        <> (if isFr then " coupes  |  Chants projet : " else " cuts  |  Project banding: ")
        <> formatLinear unit m.totalEdgeBandingMm
        <> (if isFr then "  |  Coût projet : " else "  |  Project cost: ")
        <> formatMoney m.totalCost
    diagram = drawSheetDiagram unit isFr sheet
    -- First 24 cuts fit cleanly in a 2-column table directly below the diagram (12 rows x 2 cols)
    firstBatch = Array.take 24 sheet.cuts
    overflow = Array.drop 24 sheet.cuts
    table1 = drawCuts2ColTable unit isFr firstBatch 212.0
    page1 = drawHeaderBar title subtitle <> diagram <> table1
    extraPages = renderOverflowCutPages unit isFr title overflow
  in
    Array.cons page1 extraPages

renderOverflowCutPages :: UnitSystem -> Boolean -> String -> Array CutStep -> Array String
renderOverflowCutPages unit isFr title cuts =
  if Array.null cuts then []
  else
    let
      chunk = Array.take 56 cuts
      rest = Array.drop 56 cuts
      sub = if isFr then "Suite de l'ordre de coupe" else "Cut sequence (continued)"
      pg =
        drawHeaderBar title sub
          <> drawCuts2ColTable unit isFr chunk 515.0
    in
      Array.cons pg (renderOverflowCutPages unit isFr title rest)

drawSheetDiagram :: UnitSystem -> Boolean -> SheetPlan -> String
drawSheetDiagram unit isFr sheet =
  let
    -- Drawing area inside A4 landscape above the cut table
    boxX = 56.0
    boxY = 238.0
    boxW = 754.0
    boxH = 266.0
    lenN = max 1.0 (Int.toNumber sheet.length)
    widN = max 1.0 (Int.toNumber sheet.width)
    scale = min (boxW / lenN) (boxH / widN)
    drawW = lenN * scale
    drawH = widN * scale
    origX = boxX + (boxW - drawW) / 2.0
    origY = boxY + (boxH - drawH) / 2.0
    topY = origY + drawH
    px :: Dim -> Number
    px d = origX + Int.toNumber d * scale
    py :: Dim -> Number
    py d = topY - Int.toNumber d * scale
    sw :: Dim -> Number
    sw d = Int.toNumber d * scale
    sh :: Dim -> Number
    sh d = Int.toNumber d * scale

    -- Sheet background + dark outline
    sheetBg =
      fillStrokeRect origX origY drawW drawH (rgb 239 236 228) (rgb 45 42 38) 1.2
    -- Trim inner dashed box
    trimBox =
      if sheet.trim > 0 then
        strokeDashedRect
          (px sheet.trim)
          (py (sheet.width - sheet.trim))
          (sw (sheet.length - 2 * sheet.trim))
          (sh (sheet.width - 2 * sheet.trim))
          (rgb 154 123 79)
          0.7
          "4 3"
      else ""
    -- Reusable offcuts
    offcutsCmd = String.joinWith "" (map (drawPdfOffcut unit px py sw sh) sheet.offcuts)
    -- Placed parts
    partsCmd = String.joinWith "" (map (drawPdfPart unit sheet.hasGrain px py sw sh) sheet.parts)
    -- Guillotine cut lines
    trimPref = if isFr then "D" else "T"
    cutsCmd = String.joinWith "" (map (drawPdfCut trimPref px py) sheet.cuts)
    -- Outer sheet dimension labels (length on top, width on left)
    lenStr = formatDim unit sheet.length <> (if sheet.hasGrain then (if isFr then " (fil ->)" else " (grain ->)") else "")
    widStr = formatDim unit sheet.width
    dimLabels =
      drawLine origX (topY + 10.0) (origX + drawW) (topY + 10.0) (rgb 100 95 88) 0.6 ""
        <> drawCenteredText "F3" 8.5 (rgb 45 42 38) (origX + drawW / 2.0) (topY + 14.0) lenStr
        <> drawLine (origX - 10.0) origY (origX - 10.0) topY (rgb 100 95 88) 0.6 ""
        <> drawText "F3" 8.0 (rgb 45 42 38) (max 16.0 (origX - 48.0)) (origY + drawH / 2.0 - 3.0) widStr
  in
    sheetBg <> trimBox <> offcutsCmd <> partsCmd <> cutsCmd <> dimLabels

drawPdfOffcut
  :: UnitSystem
  -> (Dim -> Number)
  -> (Dim -> Number)
  -> (Dim -> Number)
  -> (Dim -> Number)
  -> Offcut
  -> String
drawPdfOffcut unit px py sw sh off =
  let
    x = px off.rect.x
    y = py (off.rect.y + off.rect.h)
    w = sw off.rect.w
    h = sh off.rect.h
    box =
      if off.reusable then
        fillRect x y w h (rgb 232 244 236)
          <> strokeDashedRect x y w h (rgb 75 150 105) 0.8 "4 2"
      else
        strokeDashedRect x y w h (rgb 190 183 170) 0.5 "2 2"
    dimTxt = formatDimBare unit off.rect.w <> " x " <> formatDimBare unit off.rect.h
    dimChars = max 1.0 (Int.toNumber (String.length dimTxt))
    dimSize = min 7.0 ((w - 6.0) / (0.62 * dimChars))
    lbl =
      if w >= 28.0 && h >= 12.0 && dimSize >= 4.4 then
        drawCenteredText "F3" dimSize (if off.reusable then rgb 43 102 68 else rgb 126 120 110) (x + w / 2.0) (y + h / 2.0 - dimSize * 0.35) dimTxt
      else ""
  in
    box <> lbl

drawPdfPart
  :: UnitSystem
  -> Boolean
  -> (Dim -> Number)
  -> (Dim -> Number)
  -> (Dim -> Number)
  -> (Dim -> Number)
  -> PlacedPart
  -> String
drawPdfPart unit sheetHasGrain px py sw sh p =
  let
    x = px p.x
    y = py (p.y + p.h)
    w = sw p.w
    h = sh p.h
    swatch = swatchFor p.partId
    box = fillStrokeRect x y w h swatch.fill swatch.stroke 0.9
    eb = effectiveBanding p
    bt = min 3.0 (min (w / 5.0) (h / 5.0))
    redCol = rgb 200 75 49
    bandTop = if eb.top then fillRect (x + 0.5) (y + h - bt - 0.5) (max 0.0 (w - 1.0)) bt redCol else ""
    bandBot = if eb.bottom then fillRect (x + 0.5) (y + 0.5) (max 0.0 (w - 1.0)) bt redCol else ""
    bandLeft = if eb.left then fillRect (x + 0.5) (y + 0.5) bt (max 0.0 (h - 1.0)) redCol else ""
    bandRight = if eb.right then fillRect (x + w - bt - 0.5) (y + 0.5) bt (max 0.0 (h - 1.0)) redCol else ""
    rawDimStr = formatDimBare unit p.w <> " x " <> formatDimBare unit p.h
    fullDimStr = rawDimStr <> (if p.rotated then " (R)" else "")
    fitDimSize s = min (if w >= 90.0 && h >= 32.0 then 7.5 else 6.5) ((w - 6.0) / (0.62 * max 1.0 (Int.toNumber (String.length s))))
    chosenDim =
      if fitDimSize fullDimStr >= 4.6 then { str: fullDimStr, size: fitDimSize fullDimStr }
      else { str: rawDimStr, size: fitDimSize rawDimStr }
    titleSize = if w >= 90.0 && h >= 32.0 then 8.5 else 7.0
    maxChars = max 4 (Int.floor ((w - 6.0) / (titleSize * 0.56)))
    shortLbl = truncateText maxChars p.label
    txt =
      if w >= 40.0 && h >= 22.0 && chosenDim.size >= 4.2 then
        drawCenteredText "F2" titleSize swatch.text (x + w / 2.0) (y + h / 2.0 + 1.5) shortLbl
          <> drawCenteredText "F3" chosenDim.size swatch.text (x + w / 2.0) (y + h / 2.0 - chosenDim.size - 1.0) chosenDim.str
      else if w >= 24.0 && h >= 11.0 && chosenDim.size >= 4.0 then
        drawCenteredText "F3" chosenDim.size swatch.text (x + w / 2.0) (y + h / 2.0 - chosenDim.size * 0.35) chosenDim.str
      else ""
    grainMark =
      if sheetHasGrain && w >= 30.0 && h >= 18.0 then
        drawLine (x + 4.0) (y + 3.5) (x + min 16.0 (w - 6.0)) (y + 3.5) swatch.stroke 0.7 ""
      else ""
  in
    box <> bandTop <> bandBot <> bandLeft <> bandRight <> grainMark <> txt

drawPdfCut :: String -> (Dim -> Number) -> (Dim -> Number) -> CutStep -> String
drawPdfCut trimPref px py c =
  let
    coords = case c.orientation of
      Horizontal -> { x1: px c.start, y1: py c.position, x2: px c.end, y2: py c.position }
      Vertical -> { x1: px c.position, y1: py c.start, x2: px c.position, y2: py c.end }
    col = if c.isTrim then rgb 154 123 79 else rgb 180 83 9
    badge = if c.isTrim then trimPref <> show c.seqNum else show c.seqNum
    mx = (coords.x1 + coords.x2) / 2.0
    my = (coords.y1 + coords.y2) / 2.0
    pill =
      if c.isTrim then ""
      else
        fillRect (mx - 6.5) (my - 4.5) 13.0 9.0 (rgb 180 83 9)
          <> drawCenteredText "F2" 6.5 (rgb 255 255 255) mx (my - 2.2) badge
  in
    drawLine coords.x1 coords.y1 coords.x2 coords.y2 col 0.9 "4 2" <> pill

drawCuts2ColTable :: UnitSystem -> Boolean -> Array CutStep -> Number -> String
drawCuts2ColTable unit isFr cuts startY =
  let
    half = (Array.length cuts + 1) / 2
    leftCuts = Array.take half cuts
    rightCuts = Array.drop half cuts
    drawHdr xBase =
      fillRect xBase (startY - 2.0) 386.0 13.0 (rgb 242 238 230)
        <> drawText "F2" 7.5 (rgb 60 56 50) (xBase + 4.0) (startY + 1.5) "#"
        <> drawText "F2" 7.5 (rgb 60 56 50) (xBase + 34.0) (startY + 1.5) (if isFr then "Coupe" else "Cut")
        <> drawText "F2" 7.5 (rgb 60 56 50) (xBase + 112.0) (startY + 1.5) (if isFr then "Guide" else "Fence")
        <> drawText "F2" 7.5 (rgb 60 56 50) (xBase + 180.0) (startY + 1.5) (if isFr then "Longueur" else "Length")
        <> drawText "F2" 7.5 (rgb 60 56 50) (xBase + 250.0) (startY + 1.5) (if isFr then "Sous-panneau" else "Sub-panel")
    hdrLeft = drawHdr 28.0
    hdrRight = if Array.null rightCuts then "" else drawHdr 428.0
    renderCol xBase xs =
      String.joinWith "" (Array.mapWithIndex (\i c -> drawCutRow unit isFr xBase (startY - 14.0 - Int.toNumber i * 13.5) c) xs)
  in
    hdrLeft <> hdrRight <> renderCol 28.0 leftCuts <> renderCol 428.0 rightCuts

drawCutRow :: UnitSystem -> Boolean -> Number -> Number -> CutStep -> String
drawCutRow unit isFr xBase y c =
  let
    badge = if c.isTrim then (if isFr then "D" else "T") <> show c.seqNum else "#" <> show c.seqNum
    kind =
      if c.isTrim then
        if isFr then
          case c.seqNum of
            1 -> "Délign. haut"
            2 -> "Délign. bas"
            3 -> "Délign. gauche"
            4 -> "Délign. droit"
            _ -> "Délignage"
        else
          case c.seqNum of
            1 -> "Trim top"
            2 -> "Trim bottom"
            3 -> "Trim left"
            4 -> "Trim right"
            _ -> "Trim"
      else case c.orientation of
        Horizontal -> if isFr then "Long. (H)" else "Rip (H)"
        Vertical -> if isFr then "Trans. (V)" else "Crosscut (V)"
    fence = formatDim unit c.measureFromEdge
    spanTxt = formatDim unit c.span
    regTxt = formatDimBare unit c.region.w <> " x " <> formatDim unit c.region.h
    ink = if c.isTrim then rgb 115 104 88 else rgb 31 28 24
  in
    drawText "F3" 7.5 ink (xBase + 4.0) y badge
      <> drawText "F1" 7.5 ink (xBase + 34.0) y kind
      <> drawText "F2" 7.5 ink (xBase + 112.0) y fence
      <> drawText "F3" 7.5 (rgb 75 70 64) (xBase + 180.0) y spanTxt
      <> drawText "F3" 7.0 (rgb 110 104 96) (xBase + 250.0) y regTxt
      <> drawLine xBase (y - 3.0) (xBase + 386.0) (y - 3.0) (rgb 232 227 218) 0.4 ""

-- =============================================================================
-- 1D Linear Bar Workshop PDF Exporter (A4 Landscape: 842 x 595 pt)
-- =============================================================================

exportPlan1DPdf :: UnitSystem -> String -> String -> Plan1D -> String
exportPlan1DPdf unit lang projectName plan =
  let
    isFr = lang == "fr"
    chunks = chunkArray 5 plan.bars
    totalPages = max 1 (Array.length chunks)
    pages =
      if Array.null chunks then
        [ renderEmptyPage isFr projectName ]
      else
        Array.mapWithIndex (renderBarsPage unit isFr projectName plan totalPages) chunks
  in
    assemblePdf pages

renderBarsPage :: UnitSystem -> Boolean -> String -> Plan1D -> Int -> Int -> Array BarPlan1D -> String
renderBarsPage unit isFr projectName plan totalPages pageIdx bars =
  let
    m = plan.metrics
    title =
      (if isFr then "CutList 1D : " else "CutList 1D: ")
        <> projectName
        <> "  |  "
        <> show m.barsUsed
        <> (if isFr then " barres" else " bars")
    subtitle =
      (if isFr then "Rendement : " else "Yield: ")
        <> formatPercent m.overallEfficiencyPct
        <> "  |  "
        <> show m.totalPartsPlaced
        <> "/"
        <> show m.totalPartsRequested
        <> (if isFr then " pièces  |  Longueur utile : " else " parts  |  Used length: ")
        <> formatLinear unit m.totalUsedLengthMm
        <> (if isFr then "  |  Chutes réutilisables : " else "  |  Reusable offcuts: ")
        <> formatLinear unit m.totalReusableOffcutMm
        <> (if isFr then "  |  Coût : " else "  |  Cost: ")
        <> formatMoney m.totalCost
    barsCmd =
      String.joinWith "" (Array.mapWithIndex (\i b -> drawOneBarPdf unit isFr (480.0 - Int.toNumber i * 88.0) b) bars)
  in
    drawHeaderBar title subtitle <> barsCmd <> drawFooter isFr (pageIdx + 1) totalPages

drawOneBarPdf :: UnitSystem -> Boolean -> Number -> BarPlan1D -> String
drawOneBarPdf unit isFr topY bar =
  let
    x0 = 32.0
    barW = 778.0
    barH = 34.0
    barY = topY - barH
    lenN = max 1.0 (Int.toNumber bar.length)
    scale = barW / lenN
    sx d = x0 + Int.toNumber d * scale
    sw d = Int.toNumber d * scale
    lblHead =
      (if isFr then "Barre #" else "Bar #")
        <> show bar.barIndex
        <> " : "
        <> bar.stockLabel
        <> " ("
        <> formatDim unit bar.length
        <> ")  |  "
        <> formatPercent bar.efficiencyPct
        <> (if bar.leftover > 0 then (if isFr then "  |  Reste : " else "  |  Leftover: ") <> formatDim unit bar.leftover else "")
    headTxt = drawText "F2" 8.5 (rgb 31 28 24) x0 (topY + 6.0) lblHead
    baseRect = fillStrokeRect x0 barY barW barH (rgb 239 236 228) (rgb 45 42 38) 1.0
    partsCmd = String.joinWith "" (map (drawPart1DPdf unit sx sw barY barH) bar.parts)
    offcutCmd =
      if bar.leftover > 0 then
        let
          ox = sx (bar.length - bar.trim - bar.leftover)
          ow = sw bar.leftover
          box =
            if bar.reusable then
              fillRect ox barY ow barH (rgb 232 244 236)
                <> strokeDashedRect ox barY ow barH (rgb 75 150 105) 0.8 "4 2"
            else
              strokeDashedRect ox barY ow barH (rgb 190 183 170) 0.5 "2 2"
          txt =
            if ow >= 36.0 then
              drawCenteredText "F3" 7.0 (if bar.reusable then rgb 43 102 68 else rgb 120 114 106) (ox + ow / 2.0) (barY + barH / 2.0 - 2.5) (formatDimBare unit bar.leftover)
            else ""
        in box <> txt
      else ""
    cutsSummary =
      let
        trimPref = if isFr then "D" else "T"
        items = map (\c ->
          let tag = if c.isTrim then trimPref <> show c.seqNum else "#" <> show c.seqNum
          in tag <> ": " <> formatDim unit c.measure) bar.cuts
      in
        drawText "F3" 7.2 (rgb 80 74 66) x0 (barY - 12.0) (truncateText 135 ((if isFr then "Coupes : " else "Cuts: ") <> String.joinWith "  |  " items))
  in
    headTxt <> baseRect <> offcutCmd <> partsCmd <> cutsSummary

drawPart1DPdf :: UnitSystem -> (Dim -> Number) -> (Dim -> Number) -> Number -> Number -> Placed1D -> String
drawPart1DPdf unit sx sw y h p =
  let
    x = sx p.start
    w = max 1.0 (sw p.length)
    swatch = swatchFor p.partId
    box = fillStrokeRect x y w h swatch.fill swatch.stroke 0.85
    dimTxt = formatDimBare unit p.length
    maxC = max 3 (Int.floor ((w - 5.0) / 4.4))
    txt =
      if w >= 42.0 then
        drawCenteredText "F2" 7.5 swatch.text (x + w / 2.0) (y + h / 2.0 + 1.5) (truncateText maxC p.label)
          <> drawCenteredText "F3" 7.0 swatch.text (x + w / 2.0) (y + h / 2.0 - 8.5) dimTxt
      else if w >= 22.0 then
        drawCenteredText "F3" 6.2 swatch.text (x + w / 2.0) (y + h / 2.0 - 2.2) dimTxt
      else ""
  in
    box <> txt

-- =============================================================================
-- Shared PDF Drawing Primitives & Pure 7-bit ASCII PDF 1.4 Assembler
-- =============================================================================

drawHeaderBar :: String -> String -> String
drawHeaderBar = drawHeaderBarSized 842.0 595.0

drawHeaderBarSized :: Number -> Number -> String -> String -> String
drawHeaderBarSized pageW pageH title subtitle =
  let
    barW = pageW - 56.0
    barY = pageH - 59.0
    titleChars = max 50 (Int.floor (barW / 6.8))
    subChars = max 70 (Int.floor (barW / 5.4))
  in
    fillRect 28.0 barY barW 34.0 (rgb 31 28 24)
      <> drawText "F2" 10.5 (rgb 255 255 255) 38.0 (barY + 19.0) (truncateText titleChars title)
      <> drawText "F1" 8.0 (rgb 225 220 212) 38.0 (barY + 6.5) (truncateText subChars subtitle)

drawFooter :: Boolean -> Int -> Int -> String
drawFooter = drawFooterSized 842.0

drawFooterSized :: Number -> Boolean -> Int -> Int -> String
drawFooterSized pageW isFr pageNum totalPages =
  let
    leftTxt = if isFr then "Généré par CutList (100 % local, vectoriel)" else "Generated by CutList (100% local vector PDF)"
    rightTxt = "Page " <> show pageNum <> " / " <> show totalPages
  in
    drawLine 28.0 24.0 (pageW - 28.0) 24.0 (rgb 215 210 200) 0.5 ""
      <> drawText "F1" 7.5 (rgb 120 114 106) 28.0 13.0 leftTxt
      <> drawText "F3" 7.5 (rgb 120 114 106) (pageW - 82.0) 13.0 rightTxt

drawTrialBanner :: Number -> Number -> String -> String
drawTrialBanner pageW pageH msg =
  let
    barW = pageW - 56.0
    barY = pageH - 22.0
  in
    fillRect 28.0 barY barW 15.0 (rgb 254 243 199)
      <> drawCenteredText "F2" 7.5 (rgb 146 64 14) (pageW / 2.0) (barY + 4.5) msg

fillRect :: Number -> Number -> Number -> Number -> Rgb -> String
fillRect x y w h col =
  rgbFill col <> n x <> " " <> n y <> " " <> n w <> " " <> n h <> " re f\n"

fillStrokeRect :: Number -> Number -> Number -> Number -> Rgb -> Rgb -> Number -> String
fillStrokeRect x y w h fillCol strokeCol lw =
  "q [] 0 d " <> n lw <> " w " <> rgbFill fillCol <> rgbStroke strokeCol
    <> n x <> " " <> n y <> " " <> n w <> " " <> n h <> " re B Q\n"

strokeDashedRect :: Number -> Number -> Number -> Number -> Rgb -> Number -> String -> String
strokeDashedRect x y w h col lw dash =
  "q [" <> dash <> "] 0 d " <> n lw <> " w " <> rgbStroke col
    <> n x <> " " <> n y <> " " <> n w <> " " <> n h <> " re S Q\n"

drawLine :: Number -> Number -> Number -> Number -> Rgb -> Number -> String -> String
drawLine x1 y1 x2 y2 col lw dash =
  let dashOp = if dash == "" then "[] 0 d " else "[" <> dash <> "] 0 d "
  in "q " <> dashOp <> n lw <> " w " <> rgbStroke col
    <> n x1 <> " " <> n y1 <> " m " <> n x2 <> " " <> n y2 <> " l S Q\n"

drawText :: String -> Number -> Rgb -> Number -> Number -> String -> String
drawText font size col x y txt =
  "BT " <> rgbFill col <> "/" <> font <> " " <> n size <> " Tf "
    <> n x <> " " <> n y <> " Td (" <> pdfStr txt <> ") Tj ET\n"

drawCenteredText :: String -> Number -> Rgb -> Number -> Number -> String -> String
drawCenteredText font size col cx y txt =
  let
    -- Helvetica average glyph width ~0.52 * fontSize; Courier ~0.60 * fontSize
    factor = if font == "F3" then 0.60 else 0.52
    estW = Int.toNumber (CodeUnits.length txt) * size * factor
  in
    drawText font size col (cx - estW / 2.0) y txt

rgbFill :: Rgb -> String
rgbFill c = n3 c.r <> " " <> n3 c.g <> " " <> n3 c.b <> " rg "

rgbStroke :: Rgb -> String
rgbStroke c = n3 c.r <> " " <> n3 c.g <> " " <> n3 c.b <> " RG "

-- | Assemble a valid PDF 1.4 file (A4 landscape 842 x 595 pt) with exact byte offsets in `xref`.
assemblePdf :: Array String -> String
assemblePdf = assemblePdfSized 842.0 595.0

-- | Assemble a valid PDF 1.4 file with custom page dimensions (e.g. A4 portrait 595 x 842 pt).
assemblePdfSized :: Number -> Number -> Array String -> String
assemblePdfSized pageW pageH pageStreams =
  let
    header = "%PDF-1.4\n%CutList Vector\n"
    nPages = Array.length pageStreams
    pageObjIds = Array.range 0 (nPages - 1) <#> \k -> 7 + 2 * k
    kidsStr = String.joinWith " " (map (\id -> show id <> " 0 R") pageObjIds)
    obj1 = "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n"
    obj2 = "2 0 obj\n<< /Type /Pages /Kids [ " <> kidsStr <> " ] /Count " <> show nPages <> " >>\nendobj\n"
    obj3 = "3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n"
    obj4 = "4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n"
    obj5 = "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Courier /Encoding /WinAnsiEncoding >>\nendobj\n"
    mediaBox = "[0 0 " <> n pageW <> " " <> n pageH <> "]"
    pageObjs =
      Array.concat $
        Array.mapWithIndex
          (\k content ->
            let
              cId = 6 + 2 * k
              pId = 7 + 2 * k
              cLen = CodeUnits.length content
              cObj =
                show cId <> " 0 obj\n<< /Length " <> show cLen <> " >>\nstream\n"
                  <> content
                  <> "endstream\nendobj\n"
              pObj =
                show pId <> " 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox " <> mediaBox <> " "
                  <> "/Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R >> >> "
                  <> "/Contents " <> show cId <> " 0 R >>\nendobj\n"
            in
              [ cObj, pObj ]
          )
          pageStreams
    allObjs = [ obj1, obj2, obj3, obj4, obj5 ] <> pageObjs
    built =
      foldl
        (\acc obj ->
          { body: acc.body <> obj
          , offsets: Array.snoc acc.offsets acc.cursor
          , cursor: acc.cursor + CodeUnits.length obj
          }
        )
        { body: header, offsets: [] :: Array Int, cursor: CodeUnits.length header }
        allObjs
    totalObjs = Array.length allObjs + 1
    xrefHeader = "xref\n0 " <> show totalObjs <> "\n0000000000 65535 f \n"
    xrefRows = String.joinWith "" (map (\off -> pad10 off <> " 00000 n \n") built.offsets)
    trailer =
      "trailer\n<< /Size " <> show totalObjs <> " /Root 1 0 R >>\nstartxref\n"
        <> show built.cursor <> "\n%%EOF\n"
  in
    built.body <> xrefHeader <> xrefRows <> trailer

pad10 :: Int -> String
pad10 v =
  let
    s = show v
    need = max 0 (10 - CodeUnits.length s)
  in
    repeatChar need "0" <> s

repeatChar :: Int -> String -> String
repeatChar count ch =
  if count <= 0 then "" else ch <> repeatChar (count - 1) ch

-- | Encode a Unicode string into a pure 7-bit ASCII PDF literal string using WinAnsi octal escapes
-- | so all French accents (`é è ê à ç ô û ï ù É À œ € « » × °`) render cleanly and byte length == ASCII length.
pdfStr :: String -> String
pdfStr s =
  String.joinWith "" (map encodeChar (CodeUnits.toCharArray s))
  where
  encodeChar c =
    let code = fromEnum c
    in case code of
      40 -> "\\(" -- (
      41 -> "\\)" -- )
      92 -> "\\\\" -- \
      8364 -> "\\200" -- €
      8230 -> "\\205" -- …
      8216 -> "'" -- ‘
      8217 -> "'" -- ’
      8220 -> "\"" -- “
      8221 -> "\"" -- ”
      8226 -> "\\225" -- •
      338 -> "\\214" -- Œ
      339 -> "\\234" -- œ
      8594 -> "->" -- →
      8592 -> "<-" -- ←
      8596 -> "<->" -- ↔
      8597 -> "^v" -- ↕
      8805 -> ">=" -- ≥
      8635 -> "(R)" -- ↻
      _
        | code >= 32 && code <= 126 -> CodeUnits.singleton c
        | code >= 160 && code <= 255 -> toOctalEscape code
        | otherwise -> " "

toOctalEscape :: Int -> String
toOctalEscape code =
  let
    d2 = code / 64
    rem1 = Int.rem code 64
    d1 = rem1 / 8
    d0 = Int.rem rem1 8
  in
    "\\" <> show d2 <> show d1 <> show d0

chunkArray :: forall a. Int -> Array a -> Array (Array a)
chunkArray size xs =
  if Array.null xs || size <= 0 then []
  else Array.cons (Array.take size xs) (chunkArray size (Array.drop size xs))

truncateText :: Int -> String -> String
truncateText maxLen s =
  if CodeUnits.length s <= maxLen then s
  else if maxLen <= 3 then CodeUnits.take maxLen s
  else CodeUnits.take (maxLen - 3) s <> "..."

n :: Number -> String
n v =
  let
    tenths = Int.round (v * 10.0)
    neg = tenths < 0
    absT = if neg then -tenths else tenths
    whole = absT / 10
    frac = Int.rem absT 10
    p = if neg then "-" else ""
  in
    if frac == 0 then p <> show whole else p <> show whole <> "." <> show frac

n3 :: Number -> String
n3 v =
  let
    clamped = max 0.0 (min 1.0 v)
    th = Int.round (clamped * 1000.0)
    whole = th / 1000
    frac = Int.rem th 1000
    fStr =
      if frac < 10 then "00" <> show frac
      else if frac < 100 then "0" <> show frac
      else show frac
  in
    show whole <> "." <> fStr
