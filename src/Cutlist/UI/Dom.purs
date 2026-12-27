-- | Minimal browser DOM, storage, platform-bridge, and JSON inspection bindings.
-- | All CutList UI logic, state, translations, HTML templates, and modals live in PureScript.
module Cutlist.UI.Dom
  ( El
  , JsonVal
  , UpdateCheckResult
  , hasDocument
  , getById
  , query
  , queryDoc
  , queryAll
  , setHtml
  , setText
  , getValue
  , setValue
  , getChecked
  , setHidden
  , getHidden
  , setClassName
  , setTitle
  , classAdd
  , classRemove
  , classToggle
  , classHas
  , getData
  , focusSelect
  , focusEnd
  , clickEl
  , scrollNearest
  , scrollCardIntoView
  , onClick
  , onClickBackdrop
  , onInput
  , onChange
  , onChangeChecked
  , onBlur
  , onMouseEnter
  , onMouseLeave
  , onEnterKey
  , onFileText
  , onWindowKeydown
  , storageGet
  , storageSet
  , defaultBrowserLang
  , nowMs
  , nowIso
  , genUid
  , formatIsoDate
  , formatFixed1
  , showToast
  , printPage
  , copyToClipboard
  , openExternalUrl
  , downloadTextFile
  , hasUpdater
  , updaterGetVersion
  , updaterCheck
  , updaterInstall
  , jsonParse
  , jsonField
  , jsonAsString
  , jsonAsNumber
  , jsonAsBoolean
  , jsonAsArray
  , jsonObjValues
  , jsonObjEntries
  , jsonStringifyPretty
  , jsonSetField
  , jsonQuote
  ) where

import Prelude

import Data.Maybe (Maybe(..))
import Effect (Effect)

foreign import data El :: Type
foreign import data JsonVal :: Type

type UpdateCheckResult =
  { currentVersion :: String
  , available :: Boolean
  , version :: String
  , body :: String
  , offline :: Boolean
  }

foreign import hasDocument :: Effect Boolean
foreign import getByIdImpl :: forall a. a -> (El -> a) -> String -> Effect a
foreign import queryImpl :: forall a. a -> (El -> a) -> El -> String -> Effect a
foreign import queryDocImpl :: forall a. a -> (El -> a) -> String -> Effect a
foreign import queryAll :: El -> String -> Effect (Array El)
foreign import setHtml :: El -> String -> Effect Unit
foreign import setText :: El -> String -> Effect Unit
foreign import getValue :: El -> Effect String
foreign import setValue :: El -> String -> Effect Unit
foreign import getChecked :: El -> Effect Boolean
foreign import setHidden :: El -> Boolean -> Effect Unit
foreign import getHidden :: El -> Effect Boolean
foreign import setClassName :: El -> String -> Effect Unit
foreign import setTitle :: El -> String -> Effect Unit
foreign import classAdd :: El -> String -> Effect Unit
foreign import classRemove :: El -> String -> Effect Unit
foreign import classToggle :: El -> String -> Boolean -> Effect Unit
foreign import classHas :: El -> String -> Effect Boolean
foreign import getData :: El -> String -> Effect String
foreign import focusSelect :: El -> Effect Unit
foreign import focusEnd :: El -> Int -> Effect Unit
foreign import clickEl :: El -> Effect Unit
foreign import scrollNearest :: El -> Effect Unit
foreign import scrollCardIntoView :: El -> Effect Unit
foreign import onClick :: El -> Effect Unit -> Effect Unit
foreign import onClickBackdrop :: El -> String -> Effect Unit -> Effect Unit
foreign import onInput :: El -> (String -> Effect Unit) -> Effect Unit
foreign import onChange :: El -> (String -> Effect Unit) -> Effect Unit
foreign import onChangeChecked :: El -> (Boolean -> Effect Unit) -> Effect Unit
foreign import onBlur :: El -> Effect Unit -> Effect Unit
foreign import onMouseEnter :: El -> Effect Unit -> Effect Unit
foreign import onMouseLeave :: El -> Effect Unit -> Effect Unit
foreign import onEnterKey :: El -> Effect Unit -> Effect Unit
foreign import onFileText :: El -> (String -> String -> Effect Unit) -> Effect Unit
foreign import onWindowKeydown :: (Boolean -> String -> String -> Effect Boolean) -> Effect Unit
foreign import storageGetImpl :: forall a. a -> (String -> a) -> String -> Effect a
foreign import storageSet :: String -> String -> Effect Unit
foreign import defaultBrowserLang :: Effect String
foreign import nowMs :: Effect Number
foreign import nowIso :: Effect String
foreign import genUid :: String -> Effect String
foreign import formatIsoDate :: String -> String -> String
foreign import formatFixed1 :: Number -> String
foreign import showToast :: String -> Effect Unit
foreign import printPage :: Effect Unit
foreign import copyToClipboard :: String -> Effect Unit -> Effect Unit
foreign import openExternalUrl :: String -> Effect Unit -> Effect Unit
foreign import downloadTextFile :: String -> String -> String -> (Boolean -> String -> Effect Unit) -> (String -> Effect Unit) -> Effect Unit
foreign import hasUpdater :: Effect Boolean
foreign import updaterGetVersion :: (String -> Effect Unit) -> Effect Unit
foreign import updaterCheck :: (UpdateCheckResult -> Effect Unit) -> (String -> Effect Unit) -> Effect Unit
foreign import updaterInstall :: (String -> Effect Unit) -> Effect Unit

foreign import jsonParseImpl :: forall a. a -> (JsonVal -> a) -> String -> a
foreign import jsonFieldImpl :: forall a. a -> (JsonVal -> a) -> JsonVal -> String -> a
foreign import jsonAsStringImpl :: forall a. a -> (String -> a) -> JsonVal -> a
foreign import jsonAsNumberImpl :: forall a. a -> (Number -> a) -> JsonVal -> a
foreign import jsonAsBooleanImpl :: forall a. a -> (Boolean -> a) -> JsonVal -> a
foreign import jsonAsArrayImpl :: forall a. a -> (Array JsonVal -> a) -> JsonVal -> a
foreign import jsonObjValues :: JsonVal -> Array JsonVal
foreign import jsonObjEntries :: JsonVal -> Array { key :: String, value :: JsonVal }
foreign import jsonStringifyPretty :: JsonVal -> String
foreign import jsonSetField :: JsonVal -> String -> String -> JsonVal
foreign import jsonQuote :: String -> String

getById :: String -> Effect (Maybe El)
getById = getByIdImpl Nothing Just

query :: El -> String -> Effect (Maybe El)
query = queryImpl Nothing Just

queryDoc :: String -> Effect (Maybe El)
queryDoc = queryDocImpl Nothing Just

storageGet :: String -> Effect (Maybe String)
storageGet = storageGetImpl Nothing Just

jsonParse :: String -> Maybe JsonVal
jsonParse = jsonParseImpl Nothing Just

jsonField :: JsonVal -> String -> Maybe JsonVal
jsonField = jsonFieldImpl Nothing Just

jsonAsString :: JsonVal -> Maybe String
jsonAsString = jsonAsStringImpl Nothing Just

jsonAsNumber :: JsonVal -> Maybe Number
jsonAsNumber = jsonAsNumberImpl Nothing Just

jsonAsBoolean :: JsonVal -> Maybe Boolean
jsonAsBoolean = jsonAsBooleanImpl Nothing Just

jsonAsArray :: JsonVal -> Maybe (Array JsonVal)
jsonAsArray = jsonAsArrayImpl Nothing Just
