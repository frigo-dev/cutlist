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
  ( JsPart
  , JsPlanResult
  , JsPreset
  , JsSolveInput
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
  , formatDim :: String -> Int -> String
  , formatDimBare :: String -> Int -> String
  , parseDim :: String -> String -> Int
  , parseCsv :: String -> Int -> String -> Array JsPart
  , computePlanAsync :: JsSolveInput -> (JsPlanResult -> Effect Unit) -> (String -> Effect Unit) -> Effect Unit
  , storage :: AppStorageApi
  }

foreign import mountApp :: AppApi -> Effect Unit
foreign import makeBrowserStorage :: Effect AppStorageApi
