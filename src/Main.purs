-- | Static Web entrypoint for CutList (`purjs --bundle-only`).
-- | Runs the pure PureScript solver directly in the browser and persists saved
-- | projects and named wood stocks in `localStorage`.
module Main where

import Prelude

import Cutlist.App (makeBrowserStorage, mountApp)
import Cutlist.Engine (computePlanJs, fromPartSpec, fromPreset, parseUnit)
import Cutlist.Export (parsePartsCsv)
import Cutlist.Format (formatDim, formatDimBare, parseDim)
import Cutlist.Presets (allPresets)
import Data.Maybe (fromMaybe)
import Effect (Effect)

main :: Effect Unit
main = do
  storage <- makeBrowserStorage
  mountApp
    { isDesktop: false
    , engineLabel: "PureScript / purjs"
    , getPresets: \_ -> map fromPreset allPresets
    , formatDim: \u d -> formatDim (parseUnit u) d
    , formatDimBare: \u d -> formatDimBare (parseUnit u) d
    , parseDim: \u s -> fromMaybe (-1) (parseDim (parseUnit u) s)
    , parseCsv: \u idx raw -> map fromPartSpec (parsePartsCsv (parseUnit u) idx raw)
    , computePlanAsync: \inp onOk _ -> onOk (computePlanJs inp)
    , storage
    }
