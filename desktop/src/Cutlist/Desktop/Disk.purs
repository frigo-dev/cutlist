-- | Portable local disk persistence for CutList Desktop (compiled to native Rust
-- | via `purust --lib` / `octopurs --lib`). Stores human-readable `.cutlist.json`
-- | projects and `.stock.json` wood stock libraries on Windows, Linux, and macOS.
module Cutlist.Desktop.Disk
  ( getDataDir
  , listProjects
  , loadProject
  , saveProject
  , deleteProject
  , listStocks
  , loadStock
  , saveStock
  , deleteStock
  ) where

import Prelude

import Cutlist.Engine (StorageEntry, StorageLoadResult, StorageSaveInput)
import Data.Array as Array
import Data.Maybe (Maybe(..))
import Data.String (Pattern(..))
import Data.String as String
import Effect (Effect)

foreign import getDataDirImpl :: Effect String
foreign import listKindImpl :: String -> Effect String
foreign import loadKindImpl :: String -> String -> Effect String
foreign import saveKindImpl :: String -> String -> String -> String -> String -> Effect String
foreign import deleteKindImpl :: String -> String -> Effect Boolean

fieldSep :: Pattern
fieldSep = Pattern "\x001f"

recordSep :: Pattern
recordSep = Pattern "\x001e"

emptyEntry :: StorageEntry
emptyEntry = { id: "", name: "", updatedAt: "", summary: "" }

parseEntryLine :: String -> Maybe StorageEntry
parseEntryLine line =
  if line == "" then Nothing
  else case String.split fieldSep line of
    [ id, name, updatedAt, summary ] ->
      if id == "" then Nothing
      else Just { id, name, updatedAt, summary }
    _ -> Nothing

parseEntries :: String -> Array StorageEntry
parseEntries raw =
  if raw == "" then []
  else Array.mapMaybe parseEntryLine (String.split recordSep raw)

parseLoadResult :: String -> StorageLoadResult
parseLoadResult raw =
  if raw == "" then
    { found: false, entry: emptyEntry, payload: "" }
  else
    case String.split fieldSep raw of
      [ "1", id, name, updatedAt, summary, payload ] ->
        { found: true
        , entry: { id, name, updatedAt, summary }
        , payload
        }
      _ ->
        -- Payload may contain no \x1f, but handle unexpected extra segments gracefully
        let
          parts = String.split fieldSep raw
        in
          case Array.index parts 0, Array.index parts 1, Array.index parts 2, Array.index parts 3, Array.index parts 4 of
            Just "1", Just id, Just name, Just updatedAt, Just summary ->
              { found: true
              , entry: { id, name, updatedAt, summary }
              , payload: String.joinWith "\x001f" (Array.drop 5 parts)
              }
            _, _, _, _, _ ->
              { found: false, entry: emptyEntry, payload: "" }

getDataDir :: Effect String
getDataDir = getDataDirImpl

listProjects :: Effect (Array StorageEntry)
listProjects = map parseEntries (listKindImpl "projects")

loadProject :: String -> Effect StorageLoadResult
loadProject id = map parseLoadResult (loadKindImpl "projects" id)

saveProject :: StorageSaveInput -> Effect StorageEntry
saveProject inp = do
  raw <- saveKindImpl "projects" inp.id inp.name inp.summary inp.payload
  pure case parseEntryLine raw of
    Just e -> e
    Nothing -> { id: inp.id, name: inp.name, updatedAt: "", summary: inp.summary }

deleteProject :: String -> Effect Boolean
deleteProject id = deleteKindImpl "projects" id

listStocks :: Effect (Array StorageEntry)
listStocks = map parseEntries (listKindImpl "stocks")

loadStock :: String -> Effect StorageLoadResult
loadStock id = map parseLoadResult (loadKindImpl "stocks" id)

saveStock :: StorageSaveInput -> Effect StorageEntry
saveStock inp = do
  raw <- saveKindImpl "stocks" inp.id inp.name inp.summary inp.payload
  pure case parseEntryLine raw of
    Just e -> e
    Nothing -> { id: inp.id, name: inp.name, updatedAt: "", summary: inp.summary }

deleteStock :: String -> Effect Boolean
deleteStock id = deleteKindImpl "stocks" id
