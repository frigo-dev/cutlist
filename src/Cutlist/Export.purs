-- | Workshop data import/export utilities:
-- | 1. Clean ASCII R12 DXF export (layered for CNC, LightBurn, AutoCAD, LibreCAD).
-- | 2. Resilient CSV / spreadsheet paste parser (`Label, Length, Width, Qty [, Rotate]`).
module Cutlist.Export
  ( exportSheetDxf
  , parsePartsCsv
  ) where

import Prelude

import Cutlist.Format (parseDim)
import Cutlist.Types
  ( CutOrientation(..)
  , CutStep
  , Dim
  , GrainDirection(..)
  , PartSpec
  , PlacedPart
  , SheetPlan
  , UnitSystem(..)
  , dimToCm
  , dimToIn
  , dimToMm
  , noBanding
  )
import Data.Array as Array
import Data.Int as Int
import Data.Maybe (Maybe(..), fromMaybe)
import Data.String as String
import Data.String.Pattern (Pattern(..), Replacement(..))

-- | Generate a standard R12 ASCII DXF file for a single `SheetPlan`.
-- | Coordinates use bottom-left origin (standard CAD convention) in the selected unit (mm or inches).
exportSheetDxf :: UnitSystem -> SheetPlan -> String
exportSheetDxf unit sheet =
  let
    toUnit :: Dim -> Number
    toUnit d = case unit of
      Metric -> dimToMm d
      Centimeters -> dimToCm d
      Imperial -> dimToIn d
    sheetH = toUnit sheet.width
    sheetW = toUnit sheet.length
    flipY :: Number -> Number
    flipY y = sheetH - y
    header =
      String.joinWith "\n"
        [ "0", "SECTION", "2", "HEADER"
        , "9", "$INSUNITS", "70", case unit of
            Metric -> "4" -- millimeters
            Centimeters -> "5" -- centimeters
            Imperial -> "1" -- inches
        , "0", "ENDSEC"
        , "0", "SECTION", "2", "ENTITIES"
        ]
    sheetBorder = dxfRect "SHEET" 0.0 0.0 sheetW sheetH
    trimBorder =
      if sheet.trim > 0 then
        let
          t = toUnit sheet.trim
        in
          dxfRect "TRIM" t t (sheetW - 2.0 * t) (sheetH - 2.0 * t)
      else
        ""
    partsEntities = String.joinWith "\n" (map (partToDxf toUnit flipY) sheet.parts)
    cutsEntities = String.joinWith "\n" (map (cutToDxf toUnit flipY) sheet.cuts)
    footer = String.joinWith "\n" [ "0", "ENDSEC", "0", "EOF", "" ]
  in
    String.joinWith "\n"
      ( Array.filter (\s -> s /= "")
          [ header
          , sheetBorder
          , trimBorder
          , partsEntities
          , cutsEntities
          , footer
          ]
      )

partToDxf :: (Dim -> Number) -> (Number -> Number) -> PlacedPart -> String
partToDxf toUnit flipY p =
  let
    x = toUnit p.x
    yTop = toUnit p.y
    w = toUnit p.w
    h = toUnit p.h
    yBottom = flipY (yTop + h)
    rect = dxfRect "PARTS" x yBottom w h
    cx = x + w / 2.0
    cy = yBottom + h / 2.0
    txtH = min (min w h * 0.16) (toUnit 180) -- capped at ~18mm text height
    label = dxfText "LABELS" cx cy (max 1.0 txtH) p.label
  in
    rect <> "\n" <> label

cutToDxf :: (Dim -> Number) -> (Number -> Number) -> CutStep -> String
cutToDxf toUnit flipY c = case c.orientation of
  Horizontal ->
    let
      y = flipY (toUnit c.position)
    in
      dxfLine "CUTS" (toUnit c.start) y (toUnit c.end) y
  Vertical ->
    let
      x = toUnit c.position
    in
      dxfLine "CUTS" x (flipY (toUnit c.start)) x (flipY (toUnit c.end))

dxfRect :: String -> Number -> Number -> Number -> Number -> String
dxfRect layer x y w h =
  String.joinWith "\n"
    [ dxfLine layer x y (x + w) y
    , dxfLine layer (x + w) y (x + w) (y + h)
    , dxfLine layer (x + w) (y + h) x (y + h)
    , dxfLine layer x (y + h) x y
    ]

dxfLine :: String -> Number -> Number -> Number -> Number -> String
dxfLine layer x1 y1 x2 y2 =
  String.joinWith "\n"
    [ "0", "LINE"
    , "8", layer
    , "10", fmtNum x1
    , "20", fmtNum y1
    , "11", fmtNum x2
    , "21", fmtNum y2
    ]

dxfText :: String -> Number -> Number -> Number -> String -> String
dxfText layer x y height txt =
  String.joinWith "\n"
    [ "0", "TEXT"
    , "8", layer
    , "10", fmtNum x
    , "20", fmtNum y
    , "40", fmtNum height
    , "1", String.replaceAll (Pattern "\n") (Replacement " ") txt
    ]

fmtNum :: Number -> String
fmtNum n =
  let
    scaled = Int.round (n * 100.0)
    neg = scaled < 0
    absS = if neg then -scaled else scaled
    whole = absS / 100
    frac = Int.rem absS 100
    fracStr = if frac < 10 then "0" <> show frac else show frac
  in
    (if neg then "-" else "") <> show whole <> "." <> fracStr

-- | Parse pasted CSV / TSV lines into `PartSpec`s.
-- | Supports:
-- |   `Label, Length, Width, Qty`
-- |   `Length, Width, Qty`
-- |   `Length, Width`
-- | Automatically skips header lines and accepts tab, semicolon, or comma separators.
parsePartsCsv :: UnitSystem -> Int -> String -> Array PartSpec
parsePartsCsv unit startIndex raw =
  let
    lines =
      raw
        # String.replaceAll (Pattern "\r\n") (Replacement "\n")
        # String.replaceAll (Pattern "\r") (Replacement "\n")
        # String.split (Pattern "\n")
        # map String.trim
        # Array.filter (\l -> l /= "")
  in
    Array.mapMaybe identity (Array.mapWithIndex (parseLine unit startIndex) lines)

parseLine :: UnitSystem -> Int -> Int -> String -> Maybe PartSpec
parseLine unit startIndex idx line =
  let
    sep =
      if String.contains (Pattern "\t") line then "\t"
      else if String.contains (Pattern ";") line then ";"
      else ","
    cols = map (String.trim <<< stripQuotes) (String.split (Pattern sep) line)
    partId = "csv-" <> show (startIndex + idx + 1)
  in
    case cols of
      -- Length, Width
      [ c1, c2 ] -> do
        len <- parseDim unit c1
        wid <- parseDim unit c2
        if len > 0 && wid > 0 then
          Just { id: partId, label: "Part " <> show (startIndex + idx + 1), length: len, width: wid, qty: 1, grain: GrainFree, banding: noBanding }
        else
          Nothing
      -- Either (Label, Length, Width) OR (Length, Width, Qty)
      [ c1, c2, c3 ] ->
        case parseDim unit c1, parseDim unit c2, Int.fromString c3 of
          Just len, Just wid, Just qty | len > 0 && wid > 0 && qty > 0 ->
            Just { id: partId, label: "Part " <> show (startIndex + idx + 1), length: len, width: wid, qty, grain: GrainFree, banding: noBanding }
          _, _, _ -> do
            len <- parseDim unit c2
            wid <- parseDim unit c3
            if len > 0 && wid > 0 then
              Just { id: partId, label: if c1 == "" then "Part " <> show (startIndex + idx + 1) else c1, length: len, width: wid, qty: 1, grain: GrainFree, banding: noBanding }
            else
              Nothing
      -- Label, Length, Width, Qty [, Grain/Rotate]
      _ ->
        case Array.index cols 0, Array.index cols 1, Array.index cols 2, Array.index cols 3 of
          Just lbl, Just lenS, Just widS, Just qtyS -> do
            len <- parseDim unit lenS
            wid <- parseDim unit widS
            let qty = max 1 (fromMaybe 1 (Int.fromString qtyS))
            let grainDir = case Array.index cols 4 of
                  Just r ->
                    let low = String.toLower r
                    in if low == "w" || low == "width" || low == "larg" || low == "largeur" then GrainWidth
                       else if low == "l" || low == "length" || low == "long" || low == "longueur" || low == "false" || low == "no" || low == "non" || low == "0" || low == "lock" then GrainLength
                       else GrainFree
                  Nothing -> GrainFree
            if len > 0 && wid > 0 then
              Just { id: partId, label: if lbl == "" then "Part " <> show (startIndex + idx + 1) else lbl, length: len, width: wid, qty, grain: grainDir, banding: noBanding }
            else
              Nothing
          _, _, _, _ -> Nothing

stripQuotes :: String -> String
stripQuotes s =
  let
    s1 = fromMaybe s (String.stripPrefix (Pattern "\"") s)
  in
    fromMaybe s1 (String.stripSuffix (Pattern "\"") s1)
