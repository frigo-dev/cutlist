-- | Clean technical-drawing SVG renderer for 2D guillotine sheet plans.
-- | Renders parts with stable color coding, dimensions, grain arrows, edge-banding stripes,
-- | reusable offcuts, trim borders, and interactive numbered guillotine saw cuts.
module Cutlist.Render
  ( RenderOptions
  , defaultRenderOptions
  , renderSheetSvg
  , renderCutHighlightOverlay
  ) where

import Prelude

import Cutlist.Format (escapeXml, formatDimBare)
import Cutlist.Types
  ( CutOrientation(..)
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
import Data.Maybe (Maybe(..), fromMaybe)
import Data.String as String
import Data.String.CodeUnits as CodeUnits

type RenderOptions =
  { unit :: UnitSystem
  , showCuts :: Boolean
  , showOffcuts :: Boolean
  , showBanding :: Boolean
  , showGrain :: Boolean
  , highlightCutIndex :: Int -- 0 = none, > 0 = highlight specific cut step
  , trimPrefix :: String -- "T" (EN) or "D" (FR) for trim edge badges
  }

defaultRenderOptions :: UnitSystem -> RenderOptions
defaultRenderOptions unit =
  { unit
  , showCuts: true
  , showOffcuts: true
  , showBanding: true
  , showGrain: true
  , highlightCutIndex: 0
  , trimPrefix: "T"
  }

-- | Warm architectural palette (fill + stroke + ink) for distinct parts.
type Swatch = { fill :: String, stroke :: String, text :: String }

palette :: Array Swatch
palette =
  [ { fill: "#DCE8F5", stroke: "#3A6EA5", text: "#153252" }
  , { fill: "#F6E2C8", stroke: "#B56E27", text: "#54300B" }
  , { fill: "#D9EFE2", stroke: "#2E7D54", text: "#13422A" }
  , { fill: "#F3DCEF", stroke: "#9A4A8A", text: "#4C1D43" }
  , { fill: "#FBF0C4", stroke: "#AD861A", text: "#523D06" }
  , { fill: "#D9F0F0", stroke: "#267B82", text: "#103D40" }
  , { fill: "#FADBD6", stroke: "#B84A39", text: "#571E15" }
  , { fill: "#E5E0F7", stroke: "#6252A8", text: "#2B2252" }
  , { fill: "#E7EED5", stroke: "#638028", text: "#2E3D10" }
  , { fill: "#EBDCD2", stroke: "#8C5D42", text: "#422717" }
  ]

swatchForPart :: String -> Swatch
swatchForPart partId =
  let
    hash = foldl (\acc ch -> Int.rem (acc * 31 + fromEnum ch) 997) 7 (CodeUnits.toCharArray partId)
    idx = Int.rem (if hash < 0 then -hash else hash) (Array.length palette)
  in
    fromMaybe { fill: "#DCE8F5", stroke: "#3A6EA5", text: "#153252" } (Array.index palette idx)

-- | Render a complete standalone SVG for a single `SheetPlan`.
renderSheetSvg :: RenderOptions -> SheetPlan -> String
renderSheetSvg opts sheet =
  let
    -- Scale viewBox cleanly around ~1000 px wide so fonts & strokes remain crisp regardless of sheet size
    targetW = 920.0
    lenN = max 1.0 (Int.toNumber sheet.length)
    widN = max 1.0 (Int.toNumber sheet.width)
    scale = targetW / lenN
    drawW = lenN * scale
    drawH = widN * scale
    padLeft = 58.0
    padTop = 44.0
    padRight = 24.0
    padBottom = 26.0
    vbW = drawW + padLeft + padRight
    vbH = drawH + padTop + padBottom
    sx :: Dim -> Number
    sx d = padLeft + Int.toNumber d * scale
    sy :: Dim -> Number
    sy d = padTop + Int.toNumber d * scale
    sw :: Dim -> Number
    sw d = Int.toNumber d * scale
    sh :: Dim -> Number
    sh d = Int.toNumber d * scale
    patternId = "waste-hatch-" <> show sheet.sheetIndex
    grainId = "grain-pat-" <> show sheet.sheetIndex
    defs =
      "<defs>"
        <> "<pattern id=\"" <> patternId <> "\" width=\"10\" height=\"10\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\">"
        <> "<line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"10\" stroke=\"#D6D0C4\" stroke-width=\"1.2\" />"
        <> "</pattern>"
        <> "<pattern id=\"" <> grainId <> "\" width=\"48\" height=\"14\" patternUnits=\"userSpaceOnUse\">"
        <> "<path d=\"M0 7 Q12 5 24 7 T48 7\" fill=\"none\" stroke=\"#C9B99B\" stroke-opacity=\"0.28\" stroke-width=\"0.9\" />"
        <> "</pattern>"
        <> "</defs>"
    sheetBase =
      "<rect x=\"" <> num padLeft <> "\" y=\"" <> num padTop
        <> "\" width=\"" <> num drawW <> "\" height=\"" <> num drawH
        <> "\" fill=\"#EFECE4\" stroke=\"#2D2A26\" stroke-width=\"1.8\" rx=\"2\" />"
        <> "<rect x=\"" <> num padLeft <> "\" y=\"" <> num padTop
        <> "\" width=\"" <> num drawW <> "\" height=\"" <> num drawH
        <> "\" fill=\"url(#" <> patternId <> ")\" />"
        <> ( if opts.showGrain && sheet.hasGrain then
               "<rect x=\"" <> num padLeft <> "\" y=\"" <> num padTop
                 <> "\" width=\"" <> num drawW <> "\" height=\"" <> num drawH
                 <> "\" fill=\"url(#" <> grainId <> ")\" />"
             else
               ""
           )
    trimOverlay =
      if sheet.trim > 0 then
        "<rect x=\"" <> num (sx sheet.trim) <> "\" y=\"" <> num (sy sheet.trim)
          <> "\" width=\"" <> num (sw (sheet.length - 2 * sheet.trim))
          <> "\" height=\"" <> num (sh (sheet.width - 2 * sheet.trim))
          <> "\" fill=\"none\" stroke=\"#9A7B4F\" stroke-width=\"1\" stroke-dasharray=\"5 4\" />"
      else
        ""
    offcutsSvg =
      if opts.showOffcuts then
        String.joinWith "" (map (renderOffcut opts sx sy sw sh) sheet.offcuts)
      else
        ""
    partsSvg =
      String.joinWith "" (map (renderPart opts sheet.hasGrain sx sy sw sh) sheet.parts)
    cutsSvg =
      if opts.showCuts then
        String.joinWith "" (map (renderCutNormal sx sy) sheet.cuts)
      else
        ""
    highlightSvg =
      case Array.find (\c -> c.index == opts.highlightCutIndex) sheet.cuts of
        Nothing -> ""
        Just hiCut -> renderCutHighlighted opts sx sy sw sh hiCut
    dimCallouts = renderDimensionCallouts opts.unit sheet padLeft padTop drawW drawH
  in
    "<svg class=\"cutlist-svg\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 "
      <> num vbW <> " " <> num vbH
      <> "\" data-sheet-index=\"" <> show sheet.sheetIndex <> "\">"
      <> defs
      <> sheetBase
      <> trimOverlay
      <> offcutsSvg
      <> partsSvg
      <> cutsSvg
      <> "<g class=\"cut-highlight-layer\">" <> highlightSvg <> "</g>"
      <> dimCallouts
      <> "</svg>"

-- | Render the standalone SVG highlight group for a single cut step so the UI can
-- | toggle or step through cuts instantaneously without re-running the solver.
renderCutHighlightOverlay :: RenderOptions -> SheetPlan -> CutStep -> String
renderCutHighlightOverlay opts sheet cut =
  let
    targetW = 920.0
    lenN = max 1.0 (Int.toNumber sheet.length)
    scale = targetW / lenN
    padLeft = 58.0
    padTop = 44.0
    sx :: Dim -> Number
    sx d = padLeft + Int.toNumber d * scale
    sy :: Dim -> Number
    sy d = padTop + Int.toNumber d * scale
    sw :: Dim -> Number
    sw d = Int.toNumber d * scale
    sh :: Dim -> Number
    sh d = Int.toNumber d * scale
  in
    renderCutHighlighted opts sx sy sw sh cut

renderOffcut
  :: RenderOptions
  -> (Dim -> Number)
  -> (Dim -> Number)
  -> (Dim -> Number)
  -> (Dim -> Number)
  -> Offcut
  -> String
renderOffcut opts sx sy sw sh off =
  let
    x = sx off.rect.x
    y = sy off.rect.y
    w = sw off.rect.w
    h = sh off.rect.h
    fillCol = if off.reusable then "#E8F4EC" else "none"
    strokeCol = if off.reusable then "#4B9669" else "#BEB7AA"
    dash = if off.reusable then "5 3" else "2 3"
    dimText = formatDimBare opts.unit off.rect.w <> " × " <> formatDimBare opts.unit off.rect.h
    labelSvg =
      if w >= 58.0 && h >= 26.0 then
        "<text x=\"" <> num (x + w / 2.0) <> "\" y=\"" <> num (y + h / 2.0 + 3.5)
          <> "\" text-anchor=\"middle\" font-size=\"" <> (if w >= 90.0 then "10.5" else "8.5")
          <> "\" font-family=\"ui-monospace, SFMono-Regular, Menlo, monospace\" fill=\""
          <> (if off.reusable then "#2B6644" else "#7E786E")
          <> "\">" <> escapeXml dimText <> "</text>"
      else
        ""
  in
    "<g class=\"offcut-rect" <> (if off.reusable then " offcut-reusable" else "") <> "\">"
      <> "<rect x=\"" <> num x <> "\" y=\"" <> num y
      <> "\" width=\"" <> num w <> "\" height=\"" <> num h
      <> "\" fill=\"" <> fillCol <> "\" fill-opacity=\"0.78\" stroke=\"" <> strokeCol
      <> "\" stroke-width=\"1\" stroke-dasharray=\"" <> dash <> "\" />"
      <> labelSvg
      <> "</g>"

renderPart
  :: RenderOptions
  -> Boolean
  -> (Dim -> Number)
  -> (Dim -> Number)
  -> (Dim -> Number)
  -> (Dim -> Number)
  -> PlacedPart
  -> String
renderPart opts sheetHasGrain sx sy sw sh p =
  let
    x = sx p.x
    y = sy p.y
    w = sw p.w
    h = sh p.h
    swatch = swatchForPart p.partId
    dimStr = formatDimBare opts.unit p.w <> " × " <> formatDimBare opts.unit p.h <> (if p.rotated then " ↻" else "")
    titleText = escapeXml p.label <> " (" <> escapeXml dimStr <> ")"
    bandingSvg =
      if opts.showBanding then
        renderBandingStripes x y w h (effectiveBanding p)
      else
        ""
    -- Choose readable typography according to available pixel room on screen
    canTwoLines = w >= 66.0 && h >= 34.0
    canOneLine = w >= 42.0 && h >= 18.0
    titleSize = if w >= 120.0 && h >= 50.0 then 12.0 else if w >= 80.0 then 10.5 else 9.0
    dimSize = if w >= 120.0 && h >= 50.0 then 10.5 else 9.0
    maxChars = max 4 (Int.floor ((w - 10.0) / (titleSize * 0.6)))
    shortLabel = truncateText maxChars p.label
    textSvg =
      if canTwoLines then
        "<text x=\"" <> num (x + w / 2.0) <> "\" y=\"" <> num (y + h / 2.0 - 2.5)
          <> "\" text-anchor=\"middle\" font-size=\"" <> num titleSize
          <> "\" font-weight=\"600\" font-family=\"system-ui, -apple-system, sans-serif\" fill=\"" <> swatch.text <> "\">"
          <> escapeXml shortLabel <> "</text>"
          <> "<text x=\"" <> num (x + w / 2.0) <> "\" y=\"" <> num (y + h / 2.0 + dimSize + 1.5)
          <> "\" text-anchor=\"middle\" font-size=\"" <> num dimSize
          <> "\" font-family=\"ui-monospace, SFMono-Regular, Menlo, monospace\" fill=\"" <> swatch.text <> "\" fill-opacity=\"0.82\">"
          <> escapeXml dimStr <> "</text>"
      else if canOneLine then
        "<text x=\"" <> num (x + w / 2.0) <> "\" y=\"" <> num (y + h / 2.0 + 3.0)
          <> "\" text-anchor=\"middle\" font-size=\"8.5\" font-family=\"ui-monospace, SFMono-Regular, Menlo, monospace\" fill=\"" <> swatch.text <> "\">"
          <> escapeXml (truncateText (max 4 (Int.floor ((w - 6.0) / 5.4))) (if w >= 55.0 then dimStr else p.label)) <> "</text>"
      else
        ""
    grainCue =
      if opts.showGrain && sheetHasGrain && w >= 46.0 && h >= 26.0 then
        "<line x1=\"" <> num (x + 6.0) <> "\" y1=\"" <> num (y + h - 5.0)
          <> "\" x2=\"" <> num (x + min 22.0 (w - 10.0)) <> "\" y2=\"" <> num (y + h - 5.0)
          <> "\" stroke=\"" <> swatch.stroke <> "\" stroke-opacity=\"0.55\" stroke-width=\"1.1\" />"
      else
        ""
  in
    "<g class=\"placed-part\" data-part-id=\"" <> escapeXml p.partId <> "\">"
      <> "<title>" <> titleText <> "</title>"
      <> "<rect x=\"" <> num x <> "\" y=\"" <> num y
      <> "\" width=\"" <> num w <> "\" height=\"" <> num h
      <> "\" fill=\"" <> swatch.fill <> "\" stroke=\"" <> swatch.stroke
      <> "\" stroke-width=\"1.4\" />"
      <> bandingSvg
      <> grainCue
      <> textSvg
      <> "</g>"

renderBandingStripes
  :: Number
  -> Number
  -> Number
  -> Number
  -> { top :: Boolean, bottom :: Boolean, left :: Boolean, right :: Boolean }
  -> String
renderBandingStripes x y w h b =
  let
    t = min 4.0 (min (w / 5.0) (h / 5.0))
    col = "#C84B31"
    topS =
      if b.top then
        "<rect x=\"" <> num (x + 1.0) <> "\" y=\"" <> num (y + 1.0)
          <> "\" width=\"" <> num (max 0.0 (w - 2.0)) <> "\" height=\"" <> num t
          <> "\" fill=\"" <> col <> "\" />"
      else
        ""
    botS =
      if b.bottom then
        "<rect x=\"" <> num (x + 1.0) <> "\" y=\"" <> num (y + h - t - 1.0)
          <> "\" width=\"" <> num (max 0.0 (w - 2.0)) <> "\" height=\"" <> num t
          <> "\" fill=\"" <> col <> "\" />"
      else
        ""
    leftS =
      if b.left then
        "<rect x=\"" <> num (x + 1.0) <> "\" y=\"" <> num (y + 1.0)
          <> "\" width=\"" <> num t <> "\" height=\"" <> num (max 0.0 (h - 2.0))
          <> "\" fill=\"" <> col <> "\" />"
      else
        ""
    rightS =
      if b.right then
        "<rect x=\"" <> num (x + w - t - 1.0) <> "\" y=\"" <> num (y + 1.0)
          <> "\" width=\"" <> num t <> "\" height=\"" <> num (max 0.0 (h - 2.0))
          <> "\" fill=\"" <> col <> "\" />"
      else
        ""
  in
    topS <> botS <> leftS <> rightS

renderCutNormal
  :: (Dim -> Number)
  -> (Dim -> Number)
  -> CutStep
  -> String
renderCutNormal sx sy cut =
  let
    lineCoords = case cut.orientation of
      Horizontal ->
        { x1: sx cut.start, y1: sy cut.position, x2: sx cut.end, y2: sy cut.position }
      Vertical ->
        { x1: sx cut.position, y1: sy cut.start, x2: sx cut.position, y2: sy cut.end }
    strokeCol = if cut.isTrim then "#9A7B4F" else "#B45309"
  in
    "<g class=\"cut-line\" data-cut-index=\"" <> show cut.index <> "\">"
      <> "<line x1=\"" <> num lineCoords.x1 <> "\" y1=\"" <> num lineCoords.y1
      <> "\" x2=\"" <> num lineCoords.x2 <> "\" y2=\"" <> num lineCoords.y2
      <> "\" stroke=\"" <> strokeCol <> "\" stroke-width=\"1.1\""
      <> " stroke-opacity=\"0.55\" stroke-dasharray=\"6 3\" />"
      <> "</g>"

renderCutHighlighted
  :: RenderOptions
  -> (Dim -> Number)
  -> (Dim -> Number)
  -> (Dim -> Number)
  -> (Dim -> Number)
  -> CutStep
  -> String
renderCutHighlighted opts sx sy sw sh cut =
  let
    lineCoords = case cut.orientation of
      Horizontal ->
        { x1: sx cut.start, y1: sy cut.position, x2: sx cut.end, y2: sy cut.position }
      Vertical ->
        { x1: sx cut.position, y1: sy cut.start, x2: sx cut.position, y2: sy cut.end }
    midX = (lineCoords.x1 + lineCoords.x2) / 2.0
    midY = (lineCoords.y1 + lineCoords.y2) / 2.0
    regionOverlay =
      "<rect x=\"" <> num (sx cut.region.x) <> "\" y=\"" <> num (sy cut.region.y)
        <> "\" width=\"" <> num (sw cut.region.w) <> "\" height=\"" <> num (sh cut.region.h)
        <> "\" fill=\"#DC2626\" fill-opacity=\"0.08\" stroke=\"#DC2626\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\" />"
    badgeText = if cut.isTrim then opts.trimPrefix <> show cut.seqNum else show cut.seqNum
    badge =
      "<circle cx=\"" <> num midX <> "\" cy=\"" <> num midY <> "\" r=\"11\" fill=\"#DC2626\" />"
        <> "<text x=\"" <> num midX <> "\" y=\"" <> num (midY + 3.5)
        <> "\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" fill=\"#FFFFFF\">"
        <> escapeXml badgeText <> "</text>"
  in
    "<g class=\"cut-line cut-highlighted\" data-cut-index=\"" <> show cut.index <> "\">"
      <> regionOverlay
      <> "<line x1=\"" <> num lineCoords.x1 <> "\" y1=\"" <> num lineCoords.y1
      <> "\" x2=\"" <> num lineCoords.x2 <> "\" y2=\"" <> num lineCoords.y2
      <> "\" stroke=\"#DC2626\" stroke-width=\"3.2\""
      <> " stroke-opacity=\"1\" stroke-dasharray=\"6 3\" />"
      <> badge
      <> "</g>"

renderDimensionCallouts :: UnitSystem -> SheetPlan -> Number -> Number -> Number -> Number -> String
renderDimensionCallouts unit sheet padLeft padTop drawW drawH =
  let
    lenStr = formatDimBare unit sheet.length <> (if sheet.hasGrain then "  →" else "")
    widStr = formatDimBare unit sheet.width
    topY = padTop - 16.0
    leftX = padLeft - 18.0
  in
    "<g class=\"sheet-dimensions\" stroke=\"#57534E\" fill=\"#292524\" font-family=\"ui-monospace, SFMono-Regular, Menlo, monospace\" font-size=\"11.5\">"
      -- Top horizontal dimension line
      <> "<line x1=\"" <> num padLeft <> "\" y1=\"" <> num topY <> "\" x2=\"" <> num (padLeft + drawW) <> "\" y2=\"" <> num topY <> "\" stroke-width=\"1\" />"
      <> "<line x1=\"" <> num padLeft <> "\" y1=\"" <> num (topY - 4.0) <> "\" x2=\"" <> num padLeft <> "\" y2=\"" <> num (topY + 4.0) <> "\" stroke-width=\"1\" />"
      <> "<line x1=\"" <> num (padLeft + drawW) <> "\" y1=\"" <> num (topY - 4.0) <> "\" x2=\"" <> num (padLeft + drawW) <> "\" y2=\"" <> num (topY + 4.0) <> "\" stroke-width=\"1\" />"
      <> "<rect x=\"" <> num (padLeft + drawW / 2.0 - 44.0) <> "\" y=\"" <> num (topY - 9.0) <> "\" width=\"88\" height=\"16\" fill=\"#FAF8F4\" stroke=\"none\" />"
      <> "<text x=\"" <> num (padLeft + drawW / 2.0) <> "\" y=\"" <> num (topY + 3.5) <> "\" text-anchor=\"middle\" stroke=\"none\">" <> escapeXml lenStr <> "</text>"
      -- Left vertical dimension line
      <> "<line x1=\"" <> num leftX <> "\" y1=\"" <> num padTop <> "\" x2=\"" <> num leftX <> "\" y2=\"" <> num (padTop + drawH) <> "\" stroke-width=\"1\" />"
      <> "<line x1=\"" <> num (leftX - 4.0) <> "\" y1=\"" <> num padTop <> "\" x2=\"" <> num (leftX + 4.0) <> "\" y2=\"" <> num padTop <> "\" stroke-width=\"1\" />"
      <> "<line x1=\"" <> num (leftX - 4.0) <> "\" y1=\"" <> num (padTop + drawH) <> "\" x2=\"" <> num (leftX + 4.0) <> "\" y2=\"" <> num (padTop + drawH) <> "\" stroke-width=\"1\" />"
      <> "<text x=\"" <> num (leftX - 6.0) <> "\" y=\"" <> num (padTop + drawH / 2.0)
      <> "\" text-anchor=\"middle\" stroke=\"none\" transform=\"rotate(-90 " <> num (leftX - 6.0) <> " " <> num (padTop + drawH / 2.0) <> ")\">"
      <> escapeXml widStr <> "</text>"
      <> "</g>"

truncateText :: Int -> String -> String
truncateText maxLen s =
  if CodeUnits.length s <= maxLen then
    s
  else if maxLen <= 2 then
    CodeUnits.take maxLen s
  else
    CodeUnits.take (maxLen - 1) s <> "…"

num :: Number -> String
num n =
  let
    tenths = Int.round (n * 10.0)
    whole = tenths / 10
    frac = Int.rem (if tenths < 0 then -tenths else tenths) 10
  in
    if frac == 0 then show whole else show whole <> "." <> show frac
