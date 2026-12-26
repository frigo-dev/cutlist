-- | Unified multi-tier Desktop entrypoint for CutList (`octopurs build --lib`).
-- |
-- | `@Browser` mounts the exact same `Cutlist.App` UI as the Web build, while
-- | `@Server` (`@Rust`, compiled via `purust --lib`) executes the 2D guillotine
-- | solver and local `.cutlist.json` / `.stock.json` disk storage natively in-process.
module MainDesktop where

import Prelude

import Cutlist.App (mountApp)
import Cutlist.Desktop.Disk as Disk
import Cutlist.Engine
  ( JsPlanResult
  , JsSolveInput
  , StorageEntry
  , StorageLoadResult
  , StorageSaveInput
  , computePlanJs
  , fromPartSpec
  , fromPreset
  , parseUnit
  )
import Cutlist.Export (parsePartsCsv)
import Cutlist.Format (formatDim, formatDimBare, parseDim)
import Cutlist.Presets (allPresets)
import Data.Either (Either(..))
import Data.Maybe (fromMaybe)
import Effect (Effect)
import Octo (Browser, On, Server, call, liftEffect, runMain, runOnCallback)

dispatchAsync :: forall a. On Browser a -> (a -> Effect Unit) -> (String -> Effect Unit) -> Effect Unit
dispatchAsync action onOk onErr =
  runOnCallback action case _ of
    Right res -> onOk res
    Left err -> onErr err

solveOnServer :: JsSolveInput -> On Browser JsPlanResult
solveOnServer inp = call @Server (pure (computePlanJs inp))

listProjectsOnServer :: On Browser (Array StorageEntry)
listProjectsOnServer = call @Server (liftEffect Disk.listProjects)

loadProjectOnServer :: String -> On Browser StorageLoadResult
loadProjectOnServer id = call @Server (liftEffect (Disk.loadProject id))

saveProjectOnServer :: StorageSaveInput -> On Browser StorageEntry
saveProjectOnServer inp = call @Server (liftEffect (Disk.saveProject inp))

deleteProjectOnServer :: String -> On Browser Boolean
deleteProjectOnServer id = call @Server (liftEffect (Disk.deleteProject id))

listStocksOnServer :: On Browser (Array StorageEntry)
listStocksOnServer = call @Server (liftEffect Disk.listStocks)

loadStockOnServer :: String -> On Browser StorageLoadResult
loadStockOnServer id = call @Server (liftEffect (Disk.loadStock id))

saveStockOnServer :: StorageSaveInput -> On Browser StorageEntry
saveStockOnServer inp = call @Server (liftEffect (Disk.saveStock inp))

deleteStockOnServer :: String -> On Browser Boolean
deleteStockOnServer id = call @Server (liftEffect (Disk.deleteStock id))

getDataDirOnServer :: On Browser String
getDataDirOnServer = call @Server (liftEffect Disk.getDataDir)

main :: Effect Unit
main = runMain @Browser do
  liftEffect $ mountApp
    { isDesktop: true
    , engineLabel: "PureScript / purust (native Rust)"
    , getPresets: \_ -> map fromPreset allPresets
    , formatDim: \u d -> formatDim (parseUnit u) d
    , formatDimBare: \u d -> formatDimBare (parseUnit u) d
    , parseDim: \u s -> fromMaybe (-1) (parseDim (parseUnit u) s)
    , parseCsv: \u idx raw -> map fromPartSpec (parsePartsCsv (parseUnit u) idx raw)
    , computePlanAsync: \inp onOk onErr -> dispatchAsync (solveOnServer inp) onOk onErr
    , storage:
        { listProjects: \onOk onErr -> dispatchAsync listProjectsOnServer onOk onErr
        , loadProject: \id onOk onErr -> dispatchAsync (loadProjectOnServer id) onOk onErr
        , saveProject: \inp onOk onErr -> dispatchAsync (saveProjectOnServer inp) onOk onErr
        , deleteProject: \id onOk onErr -> dispatchAsync (deleteProjectOnServer id) onOk onErr
        , listStocks: \onOk onErr -> dispatchAsync listStocksOnServer onOk onErr
        , loadStock: \id onOk onErr -> dispatchAsync (loadStockOnServer id) onOk onErr
        , saveStock: \inp onOk onErr -> dispatchAsync (saveStockOnServer inp) onOk onErr
        , deleteStock: \id onOk onErr -> dispatchAsync (deleteStockOnServer id) onOk onErr
        , getDataDir: \onOk onErr -> dispatchAsync getDataDirOnServer onOk onErr
        }
    }
