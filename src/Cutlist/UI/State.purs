-- | Typed UI state, normalization, JSON persistence/export codecs, and browser localStorage backend.
module Cutlist.UI.State
  ( AppStorageApi
  , LicenseInfo
  , MaterialSnapshot
  , ProContext
  , ProHooks
  , AppApi
  , RenderToggles
  , Block1D
  , AppState
  , DecodedStock(..)
  , storageKey
  , projectsKey
  , stocksKey
  , supporterKey
  , normalizeUnit
  , normalizeMode
  , normalizeGrain
  , nextGrainState
  , normalizePart2D
  , normalizeStock2D
  , normalizeStock1D
  , normalizePart1D
  , defaultRenderToggles
  , default1DBlock
  , presetToState
  , preset1DToState
  , blankProjectState
  , loadInitialState
  , persistState
  , isSupporter
  , markSupporter
  , currentSolveInput
  , currentSolve1DInput
  , buildProjectSummary
  , buildStockSummary2D
  , buildStockSummary1D
  , serializeProjectPayload
  , serializeStockPayload2D
  , serializeStockPayload1D
  , decodeProjectIntoState
  , decodeStockPayload
  , cloneStocksFreshIds
  , cloneStocks1DFreshIds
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
  , JsSettings
  , JsSettings1D
  , JsSheetResult
  , JsSolve1DInput
  , JsSolveInput
  , JsStock
  , JsStock1D
  , StorageEntry
  , StorageLoadResult
  , StorageSaveInput
  )
import Cutlist.Types (EdgeBanding)
import Cutlist.UI.Dom (El, JsonVal)
import Cutlist.UI.Dom as Dom
import Cutlist.UI.I18n (Lang(..), parseLang, showLang, tr)
import Data.Array as Array
import Data.Foldable (foldl)
import Data.Int (floor)
import Data.Map (Map)
import Data.Map as Map
import Data.Maybe (Maybe(..), fromMaybe)
import Data.String as String
import Data.Traversable (traverse)
import Effect (Effect)

storageKey :: String
storageKey = "frigo.cutlist.v1"

projectsKey :: String
projectsKey = "frigo.cutlist.projects.v1"

stocksKey :: String
stocksKey = "frigo.cutlist.stocks.v1"

supporterKey :: String
supporterKey = "frigo.cutlist.supporter.v1"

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

type LicenseInfo =
  { licensed :: Boolean
  , email :: String
  , plan :: String
  }

type MaterialSnapshot =
  { mode :: String
  , settings :: JsSettings
  , stocks :: Array JsStock
  , parts :: Array JsPart
  , settings1d :: JsSettings1D
  , stocks1d :: Array JsStock1D
  , parts1d :: Array JsPart1D
  }

type ProContext =
  { lang :: Lang
  , unit :: String
  , mode :: String
  , projectName :: String
  , settings :: JsSettings
  , stocks :: Array JsStock
  , parts :: Array JsPart
  , settings1d :: JsSettings1D
  , stocks1d :: Array JsStock1D
  , parts1d :: Array JsPart1D
  , activeResult2d :: Maybe JsPlanResult
  , activeResult1d :: Maybe JsPlan1DResult
  , formatDim :: String -> Int -> String
  , formatDimBare :: String -> Int -> String
  , parseDim :: String -> String -> Int
  , openExternalLink :: String -> Effect Unit
  , showToast :: String -> Effect Unit
  , downloadTextFile :: String -> String -> String -> (Boolean -> String -> Effect Unit) -> (String -> Effect Unit) -> Effect Unit
  , refreshHeader :: Effect Unit
  , refreshSidebar :: Effect Unit
  , applyMaterialSnapshot :: MaterialSnapshot -> Effect Unit
  , markDirty :: Effect Unit
  }

type ProHooks =
  { getLicenseInfo :: Effect LicenseInfo
  , openLicenseModal :: ProContext -> Effect Unit
  , renderMaterialsBarHtml :: ProContext -> Effect String
  , bindMaterialsBar :: El -> ProContext -> Effect Unit
  , onStateChanged :: ProContext -> Effect Unit
  , onProjectReset :: ProContext -> Effect Unit
  , onProjectLoaded :: String -> ProContext -> Effect Unit
  , enrichProjectJson :: ProContext -> String -> Effect String
  , onExportLabels :: ProContext -> Effect Unit
  , onExportQuote :: ProContext -> Effect Unit
  , onExportMultiPdf :: ProContext -> Effect Unit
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
  , pro :: Maybe ProHooks
  }

type RenderToggles =
  { showCuts :: Boolean
  , showOffcuts :: Boolean
  , showBanding :: Boolean
  , showGrain :: Boolean
  }

type Block1D =
  { settings1d :: JsSettings1D
  , stocks1d :: Array JsStock1D
  , parts1d :: Array JsPart1D
  }

type AppState =
  { mode :: String
  , lang :: Lang
  , unit :: String
  , projectName :: String
  , activeProjectId :: String
  , activeStockId :: String
  , dirty :: Boolean
  , settings :: JsSettings
  , stocks :: Array JsStock
  , parts :: Array JsPart
  , settings1d :: JsSettings1D
  , stocks1d :: Array JsStock1D
  , parts1d :: Array JsPart1D
  , render :: RenderToggles
  , activeTabs :: Map Int String
  , activeTabs1d :: Map Int String
  , selectedCuts :: Map Int Int
  }

data DecodedStock
  = DecodedStock2D (Array JsStock)
  | DecodedStock1D (Array JsStock1D)

defaultRenderToggles :: RenderToggles
defaultRenderToggles =
  { showCuts: true
  , showOffcuts: true
  , showBanding: true
  , showGrain: true
  }

normalizeUnit :: String -> String
normalizeUnit "imperial" = "imperial"
normalizeUnit "cm" = "cm"
normalizeUnit _ = "metric"

normalizeMode :: String -> String
normalizeMode "1d" = "1d"
normalizeMode _ = "2d"

normalizeGrain :: String -> Boolean -> String
normalizeGrain "width" _ = "width"
normalizeGrain "length" _ = "length"
normalizeGrain "free" _ = "free"
normalizeGrain _ false = "length"
normalizeGrain _ true = "free"

nextGrainState :: String -> String
nextGrainState "free" = "length"
nextGrainState "length" = "width"
nextGrainState _ = "free"

normalizePart2D :: JsPart -> JsPart
normalizePart2D p =
  let g = normalizeGrain p.grain p.canRotate
  in p { qty = max 1 p.qty, canRotate = g == "free", grain = g }

normalizeStock2D :: JsStock -> JsStock
normalizeStock2D s = s { qty = max 0 s.qty }

normalizeStock1D :: JsStock1D -> JsStock1D
normalizeStock1D s = s { qty = max 0 s.qty }

normalizePart1D :: JsPart1D -> JsPart1D
normalizePart1D p = p { qty = max 1 p.qty }

default1DBlock :: Array JsPreset1D -> String -> Effect Block1D
default1DBlock presets1d unit = case Array.head presets1d of
  Just base ->
    pure
      { settings1d: base.settings
      , stocks1d: map normalizeStock1D base.stocks
      , parts1d: map normalizePart1D base.parts
      }
  Nothing -> do
    barId <- Dom.genUid "bar"
    pId <- Dom.genUid "p1d"
    let isImp = unit == "imperial"
    pure
      { settings1d:
          { kerf: 32
          , trim: 0
          , trimOffcuts: false
          , minOffcutDim: if isImp then 3048 else 3000
          }
      , stocks1d:
          [ { id: barId
            , label: if isImp then "2x4 Stud 8ft" else "Tasseau 45×45 (2,40 m)"
            , length: if isImp then 24384 else 24000
            , qty: 0
            , cost: 6.0
            , isOffcut: false
            }
          ]
      , parts1d:
          [ { id: pId
            , label: "Piece 1"
            , length: if isImp then 9144 else 11800
            , qty: 4
            }
          ]
      }

presetToState :: JsPreset -> Lang -> Block1D -> AppState
presetToState preset lang d1 =
  { mode: "2d"
  , lang
  , unit: normalizeUnit preset.unit
  , projectName: if lang == Fr then preset.nameFr else preset.nameEn
  , activeProjectId: ""
  , activeStockId: ""
  , dirty: false
  , settings: preset.settings
  , stocks: map normalizeStock2D preset.stocks
  , parts: map normalizePart2D preset.parts
  , settings1d: d1.settings1d
  , stocks1d: map normalizeStock1D d1.stocks1d
  , parts1d: map normalizePart1D d1.parts1d
  , render: defaultRenderToggles
  , activeTabs: Map.empty
  , activeTabs1d: Map.empty
  , selectedCuts: Map.empty
  }

preset1DToState :: JsPreset1D -> Lang -> AppState -> AppState
preset1DToState preset lang prev =
  { mode: "1d"
  , lang
  , unit: normalizeUnit preset.unit
  , projectName: if lang == Fr then preset.nameFr else preset.nameEn
  , activeProjectId: ""
  , activeStockId: ""
  , dirty: false
  , settings: prev.settings
  , stocks: map normalizeStock2D prev.stocks
  , parts: map normalizePart2D prev.parts
  , settings1d: preset.settings
  , stocks1d: map normalizeStock1D preset.stocks
  , parts1d: map normalizePart1D preset.parts
  , render: prev.render
  , activeTabs: Map.empty
  , activeTabs1d: Map.empty
  , selectedCuts: Map.empty
  }

blankProjectState :: Lang -> String -> String -> Effect AppState
blankProjectState lang unit mode = do
  sheetId <- Dom.genUid "sheet"
  partId <- Dom.genUid "part"
  barId <- Dom.genUid "bar"
  p1dId <- Dom.genUid "p1d"
  let
    isImp = unit == "imperial"
    t = tr lang
    m = normalizeMode mode
  pure
    { mode: m
    , lang
    , unit
    , projectName: if m == "1d" then t.defaultNewName1D else t.defaultNewName
    , activeProjectId: ""
    , activeStockId: ""
    , dirty: true
    , settings:
        { kerf: 32
        , trim: 0
        , trimOffcuts: false
        , minOffcutDim: if isImp then 1524 else 1500
        , prioritizeCutSimplicity: false
        }
    , stocks:
        [ { id: sheetId
          , label: if isImp then "Plywood 3/4\" (4x8)" else t.defaultNewSheet
          , length: if isImp then 24384 else 24400
          , width: if isImp then 12192 else 12200
          , qty: 0
          , cost: 60.0
          , hasGrain: true
          , isOffcut: false
          }
        ]
    , parts:
        [ { id: partId
          , label: t.defaultNewPart
          , length: if isImp then 6096 else 8000
          , width: if isImp then 3048 else 4000
          , qty: 2
          , canRotate: true
          , grain: "free"
          , banding: { top: false, bottom: false, left: false, right: false }
          }
        ]
    , settings1d:
        { kerf: 32
        , trim: 0
        , trimOffcuts: false
        , minOffcutDim: if isImp then 3048 else 3000
        }
    , stocks1d:
        [ { id: barId
          , label: if isImp then "2x4 Stud 8ft" else t.defaultNewBar1D
          , length: if isImp then 24384 else 24000
          , qty: 0
          , cost: 6.0
          , isOffcut: false
          }
        ]
    , parts1d:
        [ { id: p1dId
          , label: t.defaultNewPart1D
          , length: if isImp then 9144 else 10000
          , qty: 4
          }
        ]
    , render: defaultRenderToggles
    , activeTabs: Map.empty
    , activeTabs1d: Map.empty
    , selectedCuts: Map.empty
    }

-- =============================================================================
-- JSON decoding helpers (strict typed PureScript on top of minimal Dom.JsonVal)
-- =============================================================================

fieldStr :: String -> JsonVal -> String -> String
fieldStr def obj k = fromMaybe def (Dom.jsonField obj k >>= Dom.jsonAsString)

fieldNum :: Number -> JsonVal -> String -> Number
fieldNum def obj k = fromMaybe def (Dom.jsonField obj k >>= Dom.jsonAsNumber)

fieldInt :: Int -> JsonVal -> String -> Int
fieldInt def obj k = case Dom.jsonField obj k >>= Dom.jsonAsNumber of
  Just n -> floor n
  Nothing -> def

fieldBool :: Boolean -> JsonVal -> String -> Boolean
fieldBool def obj k = fromMaybe def (Dom.jsonField obj k >>= Dom.jsonAsBoolean)

decodeBanding :: JsonVal -> EdgeBanding
decodeBanding obj = case Dom.jsonField obj "banding" of
  Nothing -> { top: false, bottom: false, left: false, right: false }
  Just b ->
    { top: fieldBool false b "top"
    , bottom: fieldBool false b "bottom"
    , left: fieldBool false b "left"
    , right: fieldBool false b "right"
    }

decodePart2D :: JsonVal -> Effect JsPart
decodePart2D obj = do
  let rawId = fieldStr "" obj "id"
  pid <- if rawId /= "" then pure rawId else Dom.genUid "part"
  let
    rawGrain = fieldStr "" obj "grain"
    rawRot = fieldBool true obj "canRotate"
    g = normalizeGrain rawGrain rawRot
  pure
    { id: pid
    , label: fieldStr "" obj "label"
    , length: fieldInt 0 obj "length"
    , width: fieldInt 0 obj "width"
    , qty: max 1 (fieldInt 1 obj "qty")
    , canRotate: g == "free"
    , grain: g
    , banding: decodeBanding obj
    }

decodeStock2D :: JsonVal -> Effect JsStock
decodeStock2D obj = do
  let
    isOff = fieldBool false obj "isOffcut"
    rawId = fieldStr "" obj "id"
  sid <- if rawId /= "" then pure rawId else Dom.genUid (if isOff then "offcut" else "sheet")
  pure
    { id: sid
    , label: fieldStr "" obj "label"
    , length: fieldInt 0 obj "length"
    , width: fieldInt 0 obj "width"
    , qty: max 0 (fieldInt 0 obj "qty")
    , cost: fieldNum 0.0 obj "cost"
    , hasGrain: fieldBool false obj "hasGrain"
    , isOffcut: isOff
    }

decodeStock1D :: JsonVal -> Effect JsStock1D
decodeStock1D obj = do
  let
    isOff = fieldBool false obj "isOffcut"
    rawId = fieldStr "" obj "id"
  sid <- if rawId /= "" then pure rawId else Dom.genUid (if isOff then "offcut1d" else "bar")
  pure
    { id: sid
    , label: fieldStr "" obj "label"
    , length: fieldInt 0 obj "length"
    , qty: max 0 (fieldInt 0 obj "qty")
    , cost: fieldNum 0.0 obj "cost"
    , isOffcut: isOff
    }

decodePart1D :: JsonVal -> Effect JsPart1D
decodePart1D obj = do
  let rawId = fieldStr "" obj "id"
  pid <- if rawId /= "" then pure rawId else Dom.genUid "p1d"
  pure
    { id: pid
    , label: fieldStr "" obj "label"
    , length: fieldInt 0 obj "length"
    , qty: max 1 (fieldInt 1 obj "qty")
    }

decodeSettings2D :: JsSettings -> JsonVal -> JsSettings
decodeSettings2D def s =
  { kerf: fieldInt def.kerf s "kerf"
  , trim: fieldInt def.trim s "trim"
  , trimOffcuts: fieldBool def.trimOffcuts s "trimOffcuts"
  , minOffcutDim: fieldInt def.minOffcutDim s "minOffcutDim"
  , prioritizeCutSimplicity: fieldBool def.prioritizeCutSimplicity s "prioritizeCutSimplicity"
  }

decodeSettings1D :: JsSettings1D -> JsonVal -> JsSettings1D
decodeSettings1D def s =
  { kerf: fieldInt def.kerf s "kerf"
  , trim: fieldInt def.trim s "trim"
  , trimOffcuts: fieldBool def.trimOffcuts s "trimOffcuts"
  , minOffcutDim: fieldInt def.minOffcutDim s "minOffcutDim"
  }

decodeRenderToggles :: JsonVal -> RenderToggles
decodeRenderToggles r =
  { showCuts: fieldBool true r "showCuts"
  , showOffcuts: fieldBool true r "showOffcuts"
  , showBanding: fieldBool true r "showBanding"
  , showGrain: fieldBool true r "showGrain"
  }

loadInitialState :: Array JsPreset -> Array JsPreset1D -> Effect AppState
loadInitialState presets presets1d = do
  browserLang <- parseLang <$> Dom.defaultBrowserLang
  mRaw <- Dom.storageGet storageKey
  case mRaw >>= Dom.jsonParse of
    Just parsed -> case Tuple3 (Dom.jsonField parsed "stocks" >>= Dom.jsonAsArray) (Dom.jsonField parsed "parts" >>= Dom.jsonAsArray) (Dom.jsonField parsed "settings") of
      Tuple3 (Just rawStocks) (Just rawParts) (Just rawSettings) -> do
        let
          unit = normalizeUnit (fieldStr "metric" parsed "unit")
          lang = parseLang (fieldStr (showLang browserLang) parsed "lang")
        d1 <- default1DBlock presets1d unit
        stocks2d <- traverse decodeStock2D rawStocks
        parts2d <- traverse decodePart2D rawParts
        stocks1d <- case Dom.jsonField parsed "stocks1d" >>= Dom.jsonAsArray of
          Just arr -> traverse decodeStock1D arr
          Nothing -> pure d1.stocks1d
        parts1d <- case Dom.jsonField parsed "parts1d" >>= Dom.jsonAsArray of
          Just arr -> traverse decodePart1D arr
          Nothing -> pure d1.parts1d
        let
          defSet = case Array.head presets of
            Just p -> p.settings
            Nothing -> { kerf: 32, trim: 0, trimOffcuts: false, minOffcutDim: 1500, prioritizeCutSimplicity: false }
          settings = decodeSettings2D defSet rawSettings
          settings1d = case Dom.jsonField parsed "settings1d" of
            Just s1 -> decodeSettings1D d1.settings1d s1
            Nothing -> d1.settings1d
          render = case Dom.jsonField parsed "render" of
            Just r -> decodeRenderToggles r
            Nothing -> defaultRenderToggles
          fallbackName = if lang == Fr then "Mon projet" else "My Cutlist"
          pName = fieldStr fallbackName parsed "projectName"
        pure
          { mode: normalizeMode (fieldStr "2d" parsed "mode")
          , lang
          , unit
          , projectName: if pName == "" then fallbackName else pName
          , activeProjectId: fieldStr "" parsed "activeProjectId"
          , activeStockId: fieldStr "" parsed "activeStockId"
          , dirty: false
          , settings
          , stocks: stocks2d
          , parts: parts2d
          , settings1d
          , stocks1d
          , parts1d
          , render
          , activeTabs: Map.empty
          , activeTabs1d: Map.empty
          , selectedCuts: Map.empty
          }
      _ -> fallbackPreset browserLang
    Nothing -> fallbackPreset browserLang
  where
  fallbackPreset lang = case Array.head presets of
    Just p -> do
      d1 <- default1DBlock presets1d (normalizeUnit p.unit)
      pure (presetToState p lang d1)
    Nothing -> blankProjectState lang "metric" "2d"

data Tuple3 a b c = Tuple3 a b c

decodeProjectIntoState :: String -> String -> String -> Boolean -> AppState -> Effect (Maybe AppState)
decodeProjectIntoState raw fallbackName entryId asCopy st = case Dom.jsonParse raw of
  Nothing -> pure Nothing
  Just dat -> do
    let
      mStocks2d = Dom.jsonField dat "stocks" >>= Dom.jsonAsArray
      mParts2d = Dom.jsonField dat "parts" >>= Dom.jsonAsArray
      mStocks1d = Dom.jsonField dat "stocks1d" >>= Dom.jsonAsArray
      mParts1d = Dom.jsonField dat "parts1d" >>= Dom.jsonAsArray
      has2d = case mStocks2d, mParts2d of
        Just _, Just _ -> true
        _, _ -> false
      has1d = case mStocks1d, mParts1d of
        Just _, Just _ -> true
        _, _ -> false
    if not has2d && not has1d then pure Nothing
    else do
      stocks2d <- case mStocks2d of
        Just arr | has2d -> traverse decodeStock2D arr
        _ -> pure st.stocks
      parts2d <- case mParts2d of
        Just arr | has2d -> traverse decodePart2D arr
        _ -> pure st.parts
      stocks1d <- case mStocks1d of
        Just arr | has1d -> traverse decodeStock1D arr
        _ -> pure st.stocks1d
      parts1d <- case mParts1d of
        Just arr | has1d -> traverse decodePart1D arr
        _ -> pure st.parts1d
      let
        t = tr st.lang
        rawMode = fieldStr (if has1d && not has2d then "1d" else "2d") dat "mode"
        jsonName = fieldStr "" dat "projectName"
        baseName =
          if fallbackName /= "" then fallbackName
          else if jsonName /= "" then jsonName
          else t.defaultNewName
        finalName = if asCopy then baseName <> " " <> t.copySuffix else baseName
        settings = case Dom.jsonField dat "settings" of
          Just s -> decodeSettings2D st.settings s
          Nothing -> st.settings
        settings1d = case Dom.jsonField dat "settings1d" of
          Just s -> decodeSettings1D st.settings1d s
          Nothing -> st.settings1d
      pure $ Just $ st
        { mode = normalizeMode rawMode
        , unit = normalizeUnit (fieldStr st.unit dat "unit")
        , projectName = finalName
        , activeProjectId = if asCopy then "" else entryId
        , activeStockId = ""
        , dirty = asCopy
        , settings = settings
        , stocks = stocks2d
        , parts = parts2d
        , settings1d = settings1d
        , stocks1d = stocks1d
        , parts1d = parts1d
        , selectedCuts = Map.empty
        , activeTabs = Map.empty
        , activeTabs1d = Map.empty
        }

decodeStockPayload :: String -> Effect (Maybe DecodedStock)
decodeStockPayload raw = case Dom.jsonParse raw of
  Nothing -> pure Nothing
  Just dat -> case Dom.jsonField dat "stocks" >>= Dom.jsonAsArray of
    Nothing -> pure Nothing
    Just arr ->
      if normalizeMode (fieldStr "2d" dat "mode") == "1d" then do
        xs <- traverse decodeStock1D arr
        pure (Just (DecodedStock1D xs))
      else do
        xs <- traverse decodeStock2D arr
        pure (Just (DecodedStock2D xs))

-- =============================================================================
-- Pure JSON encoders (zero external deps, identical wire/disk format)
-- =============================================================================

jsonBool :: Boolean -> String
jsonBool true = "true"
jsonBool false = "false"

jsonObj :: Array String -> String
jsonObj pairs = "{" <> String.joinWith "," pairs <> "}"

jsonArr :: Array String -> String
jsonArr items = "[" <> String.joinWith "," items <> "]"

kv :: String -> String -> String
kv k v = Dom.jsonQuote k <> ":" <> v

encodeBanding :: EdgeBanding -> String
encodeBanding b = jsonObj
  [ kv "top" (jsonBool b.top)
  , kv "bottom" (jsonBool b.bottom)
  , kv "left" (jsonBool b.left)
  , kv "right" (jsonBool b.right)
  ]

encodeSettings2D :: JsSettings -> String
encodeSettings2D s = jsonObj
  [ kv "kerf" (show s.kerf)
  , kv "trim" (show s.trim)
  , kv "trimOffcuts" (jsonBool s.trimOffcuts)
  , kv "minOffcutDim" (show s.minOffcutDim)
  , kv "prioritizeCutSimplicity" (jsonBool s.prioritizeCutSimplicity)
  ]

encodeSettings1D :: JsSettings1D -> String
encodeSettings1D s = jsonObj
  [ kv "kerf" (show s.kerf)
  , kv "trim" (show s.trim)
  , kv "trimOffcuts" (jsonBool s.trimOffcuts)
  , kv "minOffcutDim" (show s.minOffcutDim)
  ]

encodeStock2D :: JsStock -> String
encodeStock2D s = jsonObj
  [ kv "id" (Dom.jsonQuote s.id)
  , kv "label" (Dom.jsonQuote s.label)
  , kv "length" (show s.length)
  , kv "width" (show s.width)
  , kv "qty" (show s.qty)
  , kv "cost" (show s.cost)
  , kv "hasGrain" (jsonBool s.hasGrain)
  , kv "isOffcut" (jsonBool s.isOffcut)
  ]

encodePart2D :: JsPart -> String
encodePart2D p = jsonObj
  [ kv "id" (Dom.jsonQuote p.id)
  , kv "label" (Dom.jsonQuote p.label)
  , kv "length" (show p.length)
  , kv "width" (show p.width)
  , kv "qty" (show p.qty)
  , kv "canRotate" (jsonBool p.canRotate)
  , kv "grain" (Dom.jsonQuote p.grain)
  , kv "banding" (encodeBanding p.banding)
  ]

encodeStock1D :: JsStock1D -> String
encodeStock1D s = jsonObj
  [ kv "id" (Dom.jsonQuote s.id)
  , kv "label" (Dom.jsonQuote s.label)
  , kv "length" (show s.length)
  , kv "qty" (show s.qty)
  , kv "cost" (show s.cost)
  , kv "isOffcut" (jsonBool s.isOffcut)
  ]

encodePart1D :: JsPart1D -> String
encodePart1D p = jsonObj
  [ kv "id" (Dom.jsonQuote p.id)
  , kv "label" (Dom.jsonQuote p.label)
  , kv "length" (show p.length)
  , kv "qty" (show p.qty)
  ]

encodeRender :: RenderToggles -> String
encodeRender r = jsonObj
  [ kv "showCuts" (jsonBool r.showCuts)
  , kv "showOffcuts" (jsonBool r.showOffcuts)
  , kv "showBanding" (jsonBool r.showBanding)
  , kv "showGrain" (jsonBool r.showGrain)
  ]

serializeAppState :: AppState -> String
serializeAppState st = jsonObj
  [ kv "mode" (Dom.jsonQuote st.mode)
  , kv "lang" (Dom.jsonQuote (showLang st.lang))
  , kv "unit" (Dom.jsonQuote st.unit)
  , kv "projectName" (Dom.jsonQuote st.projectName)
  , kv "activeProjectId" (Dom.jsonQuote st.activeProjectId)
  , kv "activeStockId" (Dom.jsonQuote st.activeStockId)
  , kv "settings" (encodeSettings2D st.settings)
  , kv "stocks" (jsonArr (map encodeStock2D st.stocks))
  , kv "parts" (jsonArr (map encodePart2D st.parts))
  , kv "settings1d" (encodeSettings1D st.settings1d)
  , kv "stocks1d" (jsonArr (map encodeStock1D st.stocks1d))
  , kv "parts1d" (jsonArr (map encodePart1D st.parts1d))
  , kv "render" (encodeRender st.render)
  ]

prettyJson :: String -> String
prettyJson raw = case Dom.jsonParse raw of
  Just v -> Dom.jsonStringifyPretty v
  Nothing -> raw

serializeProjectPayload :: AppState -> String
serializeProjectPayload st = prettyJson $ jsonObj
  [ kv "version" "1"
  , kv "mode" (Dom.jsonQuote st.mode)
  , kv "projectName" (Dom.jsonQuote st.projectName)
  , kv "unit" (Dom.jsonQuote st.unit)
  , kv "settings" (encodeSettings2D st.settings)
  , kv "stocks" (jsonArr (map encodeStock2D st.stocks))
  , kv "parts" (jsonArr (map encodePart2D st.parts))
  , kv "settings1d" (encodeSettings1D st.settings1d)
  , kv "stocks1d" (jsonArr (map encodeStock1D st.stocks1d))
  , kv "parts1d" (jsonArr (map encodePart1D st.parts1d))
  ]

serializeStockPayload2D :: String -> String -> Array JsStock -> String
serializeStockPayload2D name unit stocks = prettyJson $ jsonObj
  [ kv "version" "1"
  , kv "mode" (Dom.jsonQuote "2d")
  , kv "name" (Dom.jsonQuote name)
  , kv "unit" (Dom.jsonQuote unit)
  , kv "stocks" (jsonArr (map encodeStock2D stocks))
  ]

serializeStockPayload1D :: String -> String -> Array JsStock1D -> String
serializeStockPayload1D name unit stocks = prettyJson $ jsonObj
  [ kv "version" "1"
  , kv "mode" (Dom.jsonQuote "1d")
  , kv "name" (Dom.jsonQuote name)
  , kv "unit" (Dom.jsonQuote unit)
  , kv "stocks" (jsonArr (map encodeStock1D stocks))
  ]

-- =============================================================================
-- State helpers & summaries
-- =============================================================================

persistState :: AppState -> Effect Unit
persistState st = Dom.storageSet storageKey (serializeAppState st)

isSupporter :: Effect Boolean
isSupporter = do
  m <- Dom.storageGet supporterKey
  pure (m == Just "1")

markSupporter :: Effect Unit
markSupporter = Dom.storageSet supporterKey "1"

currentSolveInput :: AppState -> JsSolveInput
currentSolveInput st =
  { unit: st.unit
  , settings: st.settings
  , stocks: map normalizeStock2D st.stocks
  , parts: map normalizePart2D st.parts
  , render:
      { showCuts: st.render.showCuts
      , showOffcuts: st.render.showOffcuts
      , showBanding: st.render.showBanding
      , showGrain: st.render.showGrain
      , trimPrefix: if st.lang == Fr then "D" else "T"
      }
  }

currentSolve1DInput :: AppState -> JsSolve1DInput
currentSolve1DInput st =
  { unit: st.unit
  , trimPrefix: if st.lang == Fr then "D" else "T"
  , settings: st.settings1d
  , stocks: map normalizeStock1D st.stocks1d
  , parts: map normalizePart1D st.parts1d
  }

buildProjectSummary :: AppState -> String
buildProjectSummary st =
  let t = tr st.lang
  in
    if st.mode == "1d" then
      let totalParts = foldl (\acc p -> acc + max 0 p.qty) 0 st.parts1d
      in "1D · " <> show totalParts <> " " <> t.partsCount <> " · " <> show (Array.length st.stocks1d) <> " " <> t.stocksCount
    else
      let totalParts = foldl (\acc p -> acc + max 0 p.qty) 0 st.parts
      in show totalParts <> " " <> t.partsCount <> " · " <> show (Array.length st.stocks) <> " " <> t.stocksCount

buildStockSummary2D :: Lang -> Array JsStock -> String
buildStockSummary2D lang stocks =
  let
    t = tr lang
    offcuts = Array.length (Array.filter _.isOffcut stocks)
    sheets = Array.length stocks - offcuts
  in
    if offcuts > 0 && sheets > 0 then show sheets <> " + " <> show offcuts <> " " <> t.offcutLabel
    else if offcuts > 0 then show offcuts <> " " <> t.offcutLabel
    else show sheets <> " " <> t.stocksCount

buildStockSummary1D :: Lang -> Array JsStock1D -> String
buildStockSummary1D lang stocks =
  let
    t = tr lang
    offcuts = Array.length (Array.filter _.isOffcut stocks)
    bars = Array.length stocks - offcuts
  in
    if offcuts > 0 && bars > 0 then "1D · " <> show bars <> " + " <> show offcuts <> " " <> t.offcutLabel
    else if offcuts > 0 then "1D · " <> show offcuts <> " " <> t.offcutLabel
    else "1D · " <> show bars <> " " <> t.stocksCount

cloneStocksFreshIds :: Array JsStock -> Effect (Array JsStock)
cloneStocksFreshIds = traverse \s -> do
  nid <- Dom.genUid (if s.isOffcut then "offcut" else "sheet")
  pure (s { id = nid })

cloneStocks1DFreshIds :: Array JsStock1D -> Effect (Array JsStock1D)
cloneStocks1DFreshIds = traverse \s -> do
  nid <- Dom.genUid (if s.isOffcut then "offcut1d" else "bar")
  pure (s { id = nid })

-- =============================================================================
-- Default browser localStorage persistence backend (100% PureScript)
-- =============================================================================

type StoredBucketItem =
  { id :: String
  , name :: String
  , updatedAt :: String
  , summary :: String
  , payload :: String
  }

readBucketMap :: String -> Effect (Map String StoredBucketItem)
readBucketMap key = do
  mRaw <- Dom.storageGet key
  pure $ case mRaw >>= Dom.jsonParse of
    Nothing -> Map.empty
    Just obj ->
      foldl
        (\acc item ->
          let
            iid = fieldStr "" item "id"
          in
            if iid == "" then acc
            else Map.insert iid
              { id: iid
              , name: fieldStr "" item "name"
              , updatedAt: fieldStr "" item "updatedAt"
              , summary: fieldStr "" item "summary"
              , payload: fieldStr "" item "payload"
              }
              acc
        )
        Map.empty
        (Dom.jsonObjValues obj)

writeBucketMap :: String -> Map String StoredBucketItem -> Effect Unit
writeBucketMap key m =
  let
    entries = Array.fromFoldable (Map.values m)
    raw = jsonObj $ map (\it -> kv it.id (encodeBucketItem it)) entries
  in
    Dom.storageSet key raw
  where
  encodeBucketItem it = jsonObj
    [ kv "id" (Dom.jsonQuote it.id)
    , kv "name" (Dom.jsonQuote it.name)
    , kv "updatedAt" (Dom.jsonQuote it.updatedAt)
    , kv "summary" (Dom.jsonQuote it.summary)
    , kv "payload" (Dom.jsonQuote it.payload)
    ]

listBucketEntries :: String -> Effect (Array StorageEntry)
listBucketEntries key = do
  m <- readBucketMap key
  let
    entries = map (\it -> { id: it.id, name: it.name, updatedAt: it.updatedAt, summary: it.summary }) (Array.fromFoldable (Map.values m))
  pure $ Array.sortBy (\a b -> compare b.updatedAt a.updatedAt) entries

loadBucketEntry :: String -> String -> Effect StorageLoadResult
loadBucketEntry key id = do
  m <- readBucketMap key
  pure $ case Map.lookup id m of
    Nothing ->
      { found: false
      , entry: { id: "", name: "", updatedAt: "", summary: "" }
      , payload: ""
      }
    Just it ->
      { found: true
      , entry: { id: it.id, name: it.name, updatedAt: it.updatedAt, summary: it.summary }
      , payload: it.payload
      }

saveBucketEntry :: String -> String -> StorageSaveInput -> Effect StorageEntry
saveBucketEntry key prefix inp = do
  m <- readBucketMap key
  let trimmedId = String.trim inp.id
  entryId <- if trimmedId /= "" then pure trimmedId else Dom.genUid prefix
  updatedAt <- Dom.nowIso
  let
    trimmedName = String.trim inp.name
    entryName = if trimmedName /= "" then trimmedName else entryId
    item =
      { id: entryId
      , name: entryName
      , updatedAt
      , summary: inp.summary
      , payload: inp.payload
      }
  writeBucketMap key (Map.insert entryId item m)
  pure { id: entryId, name: entryName, updatedAt, summary: inp.summary }

deleteBucketEntry :: String -> String -> Effect Boolean
deleteBucketEntry key id = do
  m <- readBucketMap key
  if Map.member id m then do
    writeBucketMap key (Map.delete id m)
    pure true
  else
    pure false

makeBrowserStorage :: Effect AppStorageApi
makeBrowserStorage = pure
  { listProjects: \onOk _ -> listBucketEntries projectsKey >>= onOk
  , loadProject: \id onOk _ -> loadBucketEntry projectsKey id >>= onOk
  , saveProject: \inp onOk _ -> saveBucketEntry projectsKey "proj" inp >>= onOk
  , deleteProject: \id onOk _ -> deleteBucketEntry projectsKey id >>= onOk
  , listStocks: \onOk _ -> listBucketEntries stocksKey >>= onOk
  , loadStock: \id onOk _ -> loadBucketEntry stocksKey id >>= onOk
  , saveStock: \inp onOk _ -> saveBucketEntry stocksKey "stk" inp >>= onOk
  , deleteStock: \id onOk _ -> deleteBucketEntry stocksKey id >>= onOk
  , getDataDir: \onOk _ -> onOk ""
  }
