-- | Static Web entrypoint for CutList (`purjs --bundle-only`).
-- | Runs the pure PureScript 2D & 1D solvers and native vector PDF exporter directly
-- | in the browser and persists saved projects and named wood stocks in `localStorage`.
module Main where

import Prelude

import Cutlist.App (makeBrowserStorage, mountApp)
import Cutlist.Engine
  ( applyCutToStock1D
  , applyCutToStock2D
  , computePlan1DJs
  , computePlanJs
  , exportPdf1DJs
  , exportPdf2DJs
  , fromPartSpec
  , fromPreset
  , fromPreset1D
  , parseUnit
  )
import Cutlist.Export (parsePartsCsv)
import Cutlist.Format (formatDim, formatDimBare, parseDim)
import Cutlist.Presets (allPresets)
import Cutlist.Solver1D (allPresets1D, parseParts1DCsv)
import Data.Maybe (Maybe(..), fromMaybe)
import Effect (Effect)

main :: Effect Unit
main = do
  storage <- makeBrowserStorage
  mountApp
    { isDesktop: false
    , engineLabel: "PureScript / purjs"
    , getPresets: \_ -> map fromPreset allPresets
    , getPresets1D: \_ -> map fromPreset1D allPresets1D
    , formatDim: \u d -> formatDim (parseUnit u) d
    , formatDimBare: \u d -> formatDimBare (parseUnit u) d
    , parseDim: \u s -> fromMaybe (-1) (parseDim (parseUnit u) s)
    , parseCsv: \u idx raw -> map fromPartSpec (parsePartsCsv (parseUnit u) idx raw)
    , parseCsv1D: \u idx raw -> parseParts1DCsv (parseUnit u) idx raw
    , computePlanAsync: \inp onOk _ -> onOk (computePlanJs inp)
    , computePlan1DAsync: \inp onOk _ -> onOk (computePlan1DJs inp)
    , exportPdf2DAsync: \inp lang name onOk _ -> onOk (exportPdf2DJs inp lang name)
    , exportPdf1DAsync: \inp lang name onOk _ -> onOk (exportPdf1DJs inp lang name)
    , applyCutToStock2D
    , applyCutToStock1D
    , storage
    , pro: Nothing
    }
