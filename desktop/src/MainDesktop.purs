-- | Unified multi-tier Desktop entrypoint for CutList (`octopurs build --lib`).
-- |
-- | `@Browser` mounts the exact same `Cutlist.App` UI as the Web build, while
-- | `@Server` (`@Rust`, compiled via `purust --lib`) executes the 2D & 1D solvers,
-- | native vector PDF 1.4 export, and local `.cutlist.json` / `.stock.json` disk storage
-- | natively in-process.
module MainDesktop where

import Prelude

import Cutlist.App (mountApp)
import Cutlist.Desktop.Disk as Disk
import Cutlist.Engine
  ( JsPlan1DResult
  , JsPlanResult
  , JsSolve1DInput
  , JsSolveInput
  , StorageEntry
  , StorageLoadResult
  , StorageSaveInput
  , applyCutToStock1D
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
import Data.Either (Either(..))
import Data.Maybe (Maybe(..), fromMaybe)
import Effect (Effect)
import Octo (Browser, On, Server, call, liftEffect, runMain, runOnCallback)

dispatchAsync :: forall a. On Browser a -> (a -> Effect Unit) -> (String -> Effect Unit) -> Effect Unit
dispatchAsync action onOk onErr =
  runOnCallback action case _ of
    Right res -> onOk res
    Left err -> onErr err

solveOnServer :: JsSolveInput -> On Browser JsPlanResult
solveOnServer inp = call @Server (pure (computePlanJs inp))

solve1DOnServer :: JsSolve1DInput -> On Browser JsPlan1DResult
solve1DOnServer inp = call @Server (pure (computePlan1DJs inp))

exportPdf2DOnServer :: JsSolveInput -> String -> String -> On Browser String
exportPdf2DOnServer inp lang name = call @Server (pure (exportPdf2DJs inp lang name))

exportPdf1DOnServer :: JsSolve1DInput -> String -> String -> On Browser String
exportPdf1DOnServer inp lang name = call @Server (pure (exportPdf1DJs inp lang name))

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
    , getPresets1D: \_ -> map fromPreset1D allPresets1D
    , formatDim: \u d -> formatDim (parseUnit u) d
    , formatDimBare: \u d -> formatDimBare (parseUnit u) d
    , parseDim: \u s -> fromMaybe (-1) (parseDim (parseUnit u) s)
    , parseCsv: \u idx raw -> map fromPartSpec (parsePartsCsv (parseUnit u) idx raw)
    , parseCsv1D: \u idx raw -> parseParts1DCsv (parseUnit u) idx raw
    , computePlanAsync: \inp onOk onErr -> dispatchAsync (solveOnServer inp) onOk onErr
    , computePlan1DAsync: \inp onOk onErr -> dispatchAsync (solve1DOnServer inp) onOk onErr
    , exportPdf2DAsync: \inp lang name onOk onErr -> dispatchAsync (exportPdf2DOnServer inp lang name) onOk onErr
    , exportPdf1DAsync: \inp lang name onOk onErr -> dispatchAsync (exportPdf1DOnServer inp lang name) onOk onErr
    , applyCutToStock2D
    , applyCutToStock1D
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
    , pro: Nothing
    }
