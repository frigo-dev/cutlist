-- | Clean technical-drawing SVG renderer for 1D linear bar cut plans
-- | (battens, moldings, framing lumber, rails, and profiles).
module Cutlist.Render1D
  ( renderBar1DSvg
  ) where

import Prelude

import Cutlist.Format (escapeXml, formatDimBare)
import Cutlist.Solver1D (BarPlan1D, CutStep1D, Placed1D)
import Cutlist.Types (Dim, UnitSystem)
import Data.Array as Array
import Data.Enum (fromEnum)
import Data.Foldable (foldl)
import Data.Int as Int
import Data.Maybe (fromMaybe)
import Data.String as String
import Data.String.CodeUnits as CodeUnits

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
  ]

swatchFor :: String -> Swatch
swatchFor partId =
  let
    hash = foldl (\acc ch -> Int.rem (acc * 31 + fromEnum ch) 997) 7 (CodeUnits.toCharArray partId)
    idx = Int.rem (if hash < 0 then -hash else hash) (Array.length palette)
  in
    fromMaybe { fill: "#DCE8F5", stroke: "#3A6EA5", text: "#153252" } (Array.index palette idx)

renderBar1DSvg :: UnitSystem -> String -> BarPlan1D -> String
renderBar1DSvg unit trimPrefix bar =
  let
    padLeft = 24.0
    padRight = 24.0
    padTop = 30.0
    barH = 54.0
    vbW = 920.0
    vbH = 112.0
    drawW = vbW - padLeft - padRight
    lenN = max 1.0 (Int.toNumber bar.length)
    scale = drawW / lenN
    sx :: Dim -> Number
    sx d = padLeft + Int.toNumber d * scale
    sw :: Dim -> Number
    sw d = Int.toNumber d * scale
    patId = "waste1d-" <> show bar.barIndex
    defs =
      "<defs><pattern id=\"" <> patId <> "\" width=\"8\" height=\"8\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\">"
        <> "<line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"8\" stroke=\"#D6D0C4\" stroke-width=\"1.2\" /></pattern></defs>"
    barBase =
      "<rect x=\"" <> num padLeft <> "\" y=\"" <> num padTop <> "\" width=\"" <> num drawW <> "\" height=\"" <> num barH
        <> "\" fill=\"#EFECE4\" stroke=\"#2D2A26\" stroke-width=\"1.6\" rx=\"3\" />"
        <> "<rect x=\"" <> num padLeft <> "\" y=\"" <> num padTop <> "\" width=\"" <> num drawW <> "\" height=\"" <> num barH
        <> "\" fill=\"url(#" <> patId <> ")\" />"
    trimRects =
      if bar.trim > 0 then
        let tw = max 2.0 (sw bar.trim)
        in "<rect x=\"" <> num padLeft <> "\" y=\"" <> num padTop <> "\" width=\"" <> num tw <> "\" height=\"" <> num barH <> "\" fill=\"#9A7B4F\" fill-opacity=\"0.22\" />"
          <> "<rect x=\"" <> num (padLeft + drawW - tw) <> "\" y=\"" <> num padTop <> "\" width=\"" <> num tw <> "\" height=\"" <> num barH <> "\" fill=\"#9A7B4F\" fill-opacity=\"0.22\" />"
      else
        ""
    partsSvg = String.joinWith "" (map (renderPart1D unit sx sw padTop barH) bar.parts)
    offcutSvg =
      if bar.leftover > 0 then
        let
          ox = sx (bar.length - bar.trim - bar.leftover)
          ow = sw bar.leftover
          fillCol = if bar.reusable then "#E8F4EC" else "none"
          strokeCol = if bar.reusable then "#4B9669" else "#BEB7AA"
          dimTxt = formatDimBare unit bar.leftover
          lbl =
            if ow >= 48.0 then
              "<text x=\"" <> num (ox + ow / 2.0) <> "\" y=\"" <> num (padTop + barH / 2.0 + 4.0)
                <> "\" text-anchor=\"middle\" font-size=\"10\" font-family=\"ui-monospace, SFMono-Regular, Menlo, monospace\" fill=\""
                <> (if bar.reusable then "#2B6644" else "#7E786E") <> "\">" <> escapeXml dimTxt <> "</text>"
            else ""
        in
          "<rect x=\"" <> num ox <> "\" y=\"" <> num padTop <> "\" width=\"" <> num ow <> "\" height=\"" <> num barH
            <> "\" fill=\"" <> fillCol <> "\" fill-opacity=\"0.85\" stroke=\"" <> strokeCol
            <> "\" stroke-width=\"1.1\" stroke-dasharray=\"5 3\" />" <> lbl
      else
        ""
    cutsSvg = String.joinWith "" (map (renderCut1D sx padTop barH trimPrefix) bar.cuts)
    topCallout =
      let
        topY = 14.0
        lenStr = formatDimBare unit bar.length
      in
        "<g stroke=\"#57534E\" fill=\"#292524\" font-family=\"ui-monospace, SFMono-Regular, Menlo, monospace\" font-size=\"11\">"
          <> "<line x1=\"" <> num padLeft <> "\" y1=\"" <> num topY <> "\" x2=\"" <> num (padLeft + drawW) <> "\" y2=\"" <> num topY <> "\" stroke-width=\"1\" />"
          <> "<line x1=\"" <> num padLeft <> "\" y1=\"" <> num (topY - 4.0) <> "\" x2=\"" <> num padLeft <> "\" y2=\"" <> num (topY + 4.0) <> "\" stroke-width=\"1\" />"
          <> "<line x1=\"" <> num (padLeft + drawW) <> "\" y1=\"" <> num (topY - 4.0) <> "\" x2=\"" <> num (padLeft + drawW) <> "\" y2=\"" <> num (topY + 4.0) <> "\" stroke-width=\"1\" />"
          <> "<rect x=\"" <> num (padLeft + drawW / 2.0 - 40.0) <> "\" y=\"" <> num (topY - 8.0) <> "\" width=\"80\" height=\"15\" fill=\"#FAF8F4\" stroke=\"none\" />"
          <> "<text x=\"" <> num (padLeft + drawW / 2.0) <> "\" y=\"" <> num (topY + 3.5) <> "\" text-anchor=\"middle\" stroke=\"none\">" <> escapeXml lenStr <> "</text>"
          <> "</g>"
  in
    "<svg class=\"bar1d-svg\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 " <> num vbW <> " " <> num vbH <> "\">"
      <> defs <> barBase <> trimRects <> offcutSvg <> partsSvg <> cutsSvg <> topCallout <> "</svg>"

renderPart1D :: UnitSystem -> (Dim -> Number) -> (Dim -> Number) -> Number -> Number -> Placed1D -> String
renderPart1D unit sx sw y h p =
  let
    x = sx p.start
    w = max 1.0 (sw p.length)
    swatch = swatchFor p.partId
    dimStr = formatDimBare unit p.length
    maxChars = max 4 (Int.floor ((w - 8.0) / 6.4))
    shortLbl = truncateText maxChars p.label
    txt =
      if w >= 60.0 then
        "<text x=\"" <> num (x + w / 2.0) <> "\" y=\"" <> num (y + h / 2.0 - 3.0)
          <> "\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" fill=\"" <> swatch.text <> "\">"
          <> escapeXml shortLbl <> "</text>"
          <> "<text x=\"" <> num (x + w / 2.0) <> "\" y=\"" <> num (y + h / 2.0 + 11.0)
          <> "\" text-anchor=\"middle\" font-size=\"10\" font-family=\"ui-monospace, SFMono-Regular, Menlo, monospace\" fill=\"" <> swatch.text <> "\" fill-opacity=\"0.85\">"
          <> escapeXml dimStr <> "</text>"
      else if w >= 28.0 then
        "<text x=\"" <> num (x + w / 2.0) <> "\" y=\"" <> num (y + h / 2.0 + 3.5)
          <> "\" text-anchor=\"middle\" font-size=\"8.5\" font-family=\"ui-monospace, SFMono-Regular, Menlo, monospace\" fill=\"" <> swatch.text <> "\">"
          <> escapeXml dimStr <> "</text>"
      else ""
  in
    "<g><title>" <> escapeXml p.label <> " (" <> escapeXml dimStr <> ")</title>"
      <> "<rect x=\"" <> num x <> "\" y=\"" <> num y <> "\" width=\"" <> num w <> "\" height=\"" <> num h
      <> "\" fill=\"" <> swatch.fill <> "\" stroke=\"" <> swatch.stroke <> "\" stroke-width=\"1.4\" />"
      <> txt <> "</g>"

renderCut1D :: (Dim -> Number) -> Number -> Number -> String -> CutStep1D -> String
renderCut1D sx y h trimPrefix c =
  let
    cx = sx c.position
    col = if c.isTrim then "#9A7B4F" else "#B45309"
    badge = if c.isTrim then trimPrefix <> show c.seqNum else "#" <> show c.seqNum
  in
    "<g>"
      <> "<line x1=\"" <> num cx <> "\" y1=\"" <> num (y - 3.0) <> "\" x2=\"" <> num cx <> "\" y2=\"" <> num (y + h + 6.0)
      <> "\" stroke=\"" <> col <> "\" stroke-width=\"1.4\" stroke-dasharray=\"4 2\" />"
      <> "<text x=\"" <> num cx <> "\" y=\"" <> num (y + h + 18.0)
      <> "\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" font-family=\"ui-monospace, SFMono-Regular, Menlo, monospace\" fill=\"" <> col <> "\">"
      <> escapeXml badge <> "</text>"
      <> "</g>"

truncateText :: Int -> String -> String
truncateText maxLen s =
  if CodeUnits.length s <= maxLen then s
  else if maxLen <= 2 then CodeUnits.take maxLen s
  else CodeUnits.take (maxLen - 1) s <> "…"

num :: Number -> String
num n =
  let
    tenths = Int.round (n * 10.0)
    whole = tenths / 10
    frac = Int.rem (if tenths < 0 then -tenths else tenths) 10
  in
    if frac == 0 then show whole else show whole <> "." <> show frac
