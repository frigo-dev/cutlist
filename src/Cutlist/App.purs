-- | Shared browser UI adapter interface for CutList (used by both the Web `purjs`
-- | entrypoint and the Desktop `octopurs` `@Browser` entrypoint).
module Cutlist.App
  ( AppStorageApi
  , AppApi
  , mountApp
  , makeBrowserStorage
  ) where

import Prelude

import Cutlist.Engine
  ( JsBarResult1D
  , JsPart
  , JsPart1D
  , JsPlan1DResult
  , JsPlanResult
  , JsPreset
  , JsPreset1D
  , JsSheetResult
  , JsSolve1DInput
  , JsSolveInput
  , JsStock
  , JsStock1D
  , StorageEntry
  , StorageLoadResult
  , StorageSaveInput
  )
import Effect (Effect)

type AppStorageApi =
  { listProjects :: (Array StorageEntry -> Effect Unit) -> (String -> Effect Unit) -> Effect Unit
  , loadProject :: String -> (StorageLoadResult -> Effect Unit) -> (String -> Effect Unit) -> Effect Unit
  , saveProject :: StorageSaveInput -> (StorageEntry -> Effect Unit) -> (String -> Effect Unit) -> Effect Unit
  , deleteProject :: String -> (Boolean -> Effect Unit) -> (String -> Effect Unit) -> Effect Unit
  , listStocks :: (Array StorageEntry -> Effect Unit) -> (String -> Effect Unit) -> Effect Unit
  , loadStock :: String -> (StorageLoadResult -> Effect Unit) -> (String -> Effect Unit) -> Effect Unit
  , saveStock :: StorageSaveInput -> (StorageEntry -> Effect Unit) -> (String -> Effect Unit) -> Effect Unit
  , deleteStock :: String -> (Boolean -> Effect Unit) -> (String -> Effect Unit) -> Effect Unit
  , getDataDir :: (String -> Effect Unit) -> (String -> Effect Unit) -> Effect Unit
  }

type AppApi =
  { isDesktop :: Boolean
  , engineLabel :: String
  , getPresets :: Unit -> Array JsPreset
  , getPresets1D :: Unit -> Array JsPreset1D
  , formatDim :: String -> Int -> String
  , formatDimBare :: String -> Int -> String
  , parseDim :: String -> String -> Int
  , parseCsv :: String -> Int -> String -> Array JsPart
  , parseCsv1D :: String -> Int -> String -> Array JsPart1D
  , computePlanAsync :: JsSolveInput -> (JsPlanResult -> Effect Unit) -> (String -> Effect Unit) -> Effect Unit
  , computePlan1DAsync :: JsSolve1DInput -> (JsPlan1DResult -> Effect Unit) -> (String -> Effect Unit) -> Effect Unit
  , exportPdf2DAsync :: JsSolveInput -> String -> String -> (String -> Effect Unit) -> (String -> Effect Unit) -> Effect Unit
  , exportPdf1DAsync :: JsSolve1DInput -> String -> String -> (String -> Effect Unit) -> (String -> Effect Unit) -> Effect Unit
  , applyCutToStock2D :: Boolean -> String -> Array JsStock -> Array JsSheetResult -> Array JsStock
  , applyCutToStock1D :: Boolean -> String -> Array JsStock1D -> Array JsBarResult1D -> Array JsStock1D
  , storage :: AppStorageApi
  }

foreign import mountApp :: AppApi -> Effect Unit
foreign import makeBrowserStorage :: Effect AppStorageApi
