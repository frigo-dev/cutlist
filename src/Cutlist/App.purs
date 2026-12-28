-- | Shared 100% PureScript browser UI controller for CutList
-- | (used identically by both the Web `purjs` entrypoint and the Desktop `octopurs` `@Browser` entrypoint).
module Cutlist.App
  ( module StateExports
  , mountApp
  ) where

import Prelude

import Cutlist.Engine (JsPlan1DResult, JsPlanResult, StorageEntry)
import Cutlist.UI.Dom (El)
import Cutlist.UI.Dom as Dom
import Cutlist.UI.I18n
  ( Lang(..)
  , formatByteSize
  , grainVisual
  , parseLang
  , showLang
  , slugifyName
  , tr
  )
import Cutlist.UI.Modals as Modals
import Cutlist.UI.State
  ( AppApi
  , AppStorageApi
  , LicenseInfo
  , MaterialSnapshot
  , ProContext
  , ProHooks
  , makeBrowserStorage
  ) as StateExports
import Cutlist.UI.State
  ( AppApi
  , AppState
  , DecodedStock(..)
  , LicenseInfo
  , MaterialSnapshot
  , ProContext
  , blankProjectState
  , buildProjectSummary
  , cloneStocks1DFreshIds
  , cloneStocksFreshIds
  , currentSolve1DInput
  , currentSolveInput
  , decodeProjectIntoState
  , decodeStockPayload
  , isSupporter
  , loadInitialState
  , nextGrainState
  , normalizeGrain
  , normalizeMode
  , normalizeUnit
  , persistState
  , preset1DToState
  , presetToState
  , serializeProjectPayload
  )
import Cutlist.UI.View as View
import Data.Array as Array
import Data.Foldable (for_)
import Data.Int as Int
import Data.Map as Map
import Data.Maybe (Maybe(..), fromMaybe)
import Data.Number as Number
import Data.String (Pattern(..))
import Data.String as String
import Effect (Effect)
import Effect.Ref (Ref)
import Effect.Ref as Ref

onEl :: El -> String -> (El -> Effect Unit) -> Effect Unit
onEl root sel fn = do
  mEl <- Dom.query root sel
  for_ mEl fn

parseIntSafe :: Int -> String -> Int
parseIntSafe def raw = fromMaybe def (Int.fromString (String.trim raw))

parseNumSafe :: Number -> String -> Number
parseNumSafe def raw = case Number.fromString (String.trim raw) of
  Just n | not (Number.isNaN n) && Number.isFinite n -> n
  _ -> def

stripJsonExt :: String -> String
stripJsonExt name =
  let
    s1 = case String.stripSuffix (Pattern ".cutlist.json") name of
      Just r -> r
      Nothing -> name
  in
    case String.stripSuffix (Pattern ".json") s1 of
      Just r -> r
      Nothing -> s1

mountApp :: AppApi -> Effect Unit
mountApp api = do
  okDoc <- Dom.hasDocument
  when okDoc do
    let
      presets = api.getPresets unit
      presets1d = api.getPresets1D unit
    initState <- loadInitialState presets presets1d
    stateRef <- Ref.new initState
    lastResultRef <- Ref.new (Nothing :: Maybe JsPlanResult)
    lastResult1DRef <- Ref.new (Nothing :: Maybe JsPlan1DResult)
    lastSolveMsRef <- Ref.new 0.0
    solveSeqRef <- Ref.new 0
    savedProjectsRef <- Ref.new ([] :: Array StorageEntry)
    savedStocksRef <- Ref.new ([] :: Array StorageEntry)
    dataDirRef <- Ref.new ""

    -- Forward-declared cyclic callbacks via Ref (avoids mutual recursion complexity in Effect)
    renderHeaderRef <- Ref.new (pure unit :: Effect Unit)
    renderSidebarRef <- Ref.new (pure unit :: Effect Unit)
    renderStockLibBarRef <- Ref.new (pure unit :: Effect Unit)
    renderOutputPaneRef <- Ref.new (pure unit :: Effect Unit)
    recomputeRef <- Ref.new (pure unit :: Effect Unit)

    let
      runRef :: Ref (Effect Unit) -> Effect Unit
      runRef r = join (Ref.read r)

      updateSaveButtonBadge :: Effect Unit
      updateSaveButtonBadge = do
        st <- Ref.read stateRef
        savedProjects <- Ref.read savedProjectsRef
        let t = tr st.lang
        mSave <- Dom.getById "btn-save-project"
        for_ mSave \btn -> do
          Dom.setText btn (t.saveProject <> if st.dirty then " •" else "")
          Dom.classToggle btn "is-dirty" st.dirty
        mProj <- Dom.getById "btn-open-projects"
        for_ mProj \btn ->
          Dom.setText btn (t.projectsBtn <> " (" <> show (Array.length savedProjects) <> ")")

      markDirty :: Effect Unit
      markDirty = do
        st <- Ref.read stateRef
        when (not st.dirty) do
          Ref.modify_ (\s -> s { dirty = true }) stateRef
          updateSaveButtonBadge

      openExternalLink :: String -> Effect Unit
      openExternalLink url = do
        st <- Ref.read stateRef
        let t = tr st.lang
        Dom.openExternalUrl url (Dom.copyToClipboard url (Dom.showToast t.copiedToast))

      triggerImportJsonFile :: Effect Unit
      triggerImportJsonFile = do
        mInp <- Dom.getById "input-load-json"
        for_ mInp \inp -> do
          Dom.setValue inp ""
          Dom.clickEl inp

      renderAll :: Effect Unit
      renderAll = do
        runRef renderHeaderRef
        runRef renderSidebarRef
        runRef recomputeRef

      applyMaterialSnapshot :: MaterialSnapshot -> Effect Unit
      applyMaterialSnapshot snap = do
        Ref.modify_
          (\s -> s
            { mode = normalizeMode snap.mode
            , settings = snap.settings
            , stocks = snap.stocks
            , parts = snap.parts
            , settings1d = snap.settings1d
            , stocks1d = snap.stocks1d
            , parts1d = snap.parts1d
            , activeStockId = ""
            , selectedCuts = Map.empty
            })
          stateRef
        renderAll

      buildProContext :: Effect ProContext
      buildProContext = do
        st <- Ref.read stateRef
        r2d <- Ref.read lastResultRef
        r1d <- Ref.read lastResult1DRef
        pure
          { lang: st.lang
          , unit: st.unit
          , mode: st.mode
          , projectName: st.projectName
          , settings: st.settings
          , stocks: st.stocks
          , parts: st.parts
          , settings1d: st.settings1d
          , stocks1d: st.stocks1d
          , parts1d: st.parts1d
          , activeResult2d: r2d
          , activeResult1d: r1d
          , formatDim: api.formatDim
          , formatDimBare: api.formatDimBare
          , parseDim: api.parseDim
          , openExternalLink
          , showToast: Dom.showToast
          , downloadTextFile: Dom.downloadTextFile
          , refreshHeader: runRef renderHeaderRef
          , refreshSidebar: runRef renderSidebarRef
          , applyMaterialSnapshot
          , markDirty
          }

      exportCurrentProjectJson :: Effect Unit
      exportCurrentProjectJson = do
        st <- Ref.read stateRef
        let
          t = tr st.lang
          filename = slugifyName st.projectName <> ".cutlist.json"
          basePayload = serializeProjectPayload st
        payload <- case api.pro of
          Nothing -> pure basePayload
          Just pro -> do
            ctx <- buildProContext
            pro.enrichProjectJson ctx basePayload
        Dom.downloadTextFile filename payload "application/json"
          (\isDesk path -> Dom.showToast (if isDesk then t.fileSavedToast <> " : " <> path else t.savedToast))
          (\err -> Dom.showToast (t.storageErrPrefix <> " " <> err))

      exportCurrentPdf :: Effect Unit
      exportCurrentPdf = do
        st <- Ref.read stateRef
        let
          t = tr st.lang
          suffix = if st.mode == "1d" then "-1d" else ""
          filename = slugifyName st.projectName <> suffix <> ".pdf"
          onPdf pdfBytes = do
            let sizeStr = formatByteSize (String.length pdfBytes) st.lang
            Dom.downloadTextFile filename pdfBytes "application/pdf"
              (\isDesk path ->
                Dom.showToast $
                  if isDesk then t.pdfSavedToast <> " (" <> sizeStr <> ") : " <> path
                  else t.pdfExportedToast <> " (" <> sizeStr <> ") : " <> filename
              )
              (\err -> Dom.showToast (t.pdfExportErrPrefix <> " " <> err))
          onErr err = Dom.showToast (t.pdfExportErrPrefix <> " " <> err)
        if st.mode == "1d" then
          api.exportPdf1DAsync (currentSolve1DInput st) (showLang st.lang) st.projectName onPdf onErr
        else
          api.exportPdf2DAsync (currentSolveInput st) (showLang st.lang) st.projectName onPdf onErr

      saveCurrentProject :: Maybe String -> (Boolean -> Effect Unit) -> Effect Unit
      saveCurrentProject mAsNewName onDone = do
        st <- Ref.read stateRef
        let
          t = tr st.lang
          targetName = case mAsNewName of
            Just n | String.trim n /= "" -> String.trim n
            _ ->
              let cur = String.trim st.projectName
              in if cur /= "" then cur else t.defaultNewName
          targetId = case mAsNewName of
            Just _ -> ""
            Nothing -> st.activeProjectId
        Ref.modify_ (\s -> s { projectName = targetName }) stateRef
        st1 <- Ref.read stateRef
        let basePayload = serializeProjectPayload st1
        payload <- case api.pro of
          Nothing -> pure basePayload
          Just pro -> do
            ctx <- buildProContext
            pro.enrichProjectJson ctx basePayload
        api.storage.saveProject
          { id: targetId
          , name: targetName
          , summary: buildProjectSummary st1
          , payload
          }
          (\saved -> do
            Ref.modify_ (\s -> s { activeProjectId = saved.id, dirty = false }) stateRef
            Ref.read stateRef >>= persistState
            api.storage.listProjects
              (\projs -> do
                Ref.write projs savedProjectsRef
                runRef renderHeaderRef
                Dom.showToast (t.projectsSavedToast <> " : " <> saved.name)
                onDone true
              )
              (\_ -> do
                runRef renderHeaderRef
                Dom.showToast (t.projectsSavedToast <> " : " <> saved.name)
                onDone true
              )
          )
          (\err -> do
            Dom.showToast (t.storageErrPrefix <> " " <> err)
            onDone false
          )

      openSavedProject :: String -> Boolean -> (Boolean -> Effect Unit) -> Effect Unit
      openSavedProject id asCopy onDone = do
        st <- Ref.read stateRef
        let t = tr st.lang
        api.storage.loadProject id
          (\loaded -> do
            if not loaded.found then do
              Dom.showToast t.invalidJsonToast
              onDone false
            else do
              curSt <- Ref.read stateRef
              mNext <- decodeProjectIntoState loaded.payload loaded.entry.name loaded.entry.id asCopy curSt
              case mNext of
                Nothing -> do
                  Dom.showToast t.invalidJsonToast
                  onDone false
                Just nextSt -> do
                  Ref.write nextSt stateRef
                  for_ api.pro \pro -> do
                    ctx <- buildProContext
                    pro.onProjectLoaded loaded.payload ctx
                  renderAll
                  Dom.showToast (if asCopy then t.projectsDuplicatedToast else t.projectsOpenedToast <> " : " <> nextSt.projectName)
                  onDone true
          )
          (\_ -> do
            Dom.showToast t.invalidJsonToast
            onDone false
          )

      loadSavedStockIntoProject :: String -> String -> (Boolean -> Effect Unit) -> Effect Unit
      loadSavedStockIntoProject stockId loadMode onDone =
        if stockId == "" then onDone false
        else do
          st <- Ref.read stateRef
          let t = tr st.lang
          api.storage.loadStock stockId
            (\loaded -> do
              if not loaded.found then onDone false
              else do
                mDecoded <- decodeStockPayload loaded.payload
                curSt <- Ref.read stateRef
                case mDecoded of
                  Nothing -> onDone false
                  Just (DecodedStock1D items1d) ->
                    if curSt.mode == "2d" then do
                      Dom.showToast t.stockModeMismatchWarn
                      onDone false
                    else do
                      cloned <- cloneStocks1DFreshIds items1d
                      if loadMode == "append" then do
                        Ref.modify_ (\s -> s { stocks1d = s.stocks1d <> cloned }) stateRef
                        Dom.showToast (t.stockAppendedToast <> " (" <> loaded.entry.name <> ")")
                      else do
                        Ref.modify_ (\s -> s { stocks1d = cloned, activeStockId = loaded.entry.id }) stateRef
                        Dom.showToast (t.stockLoadedToast <> " (" <> loaded.entry.name <> ")")
                      markDirty
                      runRef renderSidebarRef
                      runRef recomputeRef
                      onDone true
                  Just (DecodedStock2D items2d) ->
                    if curSt.mode == "1d" then do
                      -- Allow loading 2D stock items into 1D mode by keeping their lengths
                      cloned <- cloneStocks1DFreshIds
                        (map (\x -> { id: x.id, label: x.label, length: x.length, qty: x.qty, cost: x.cost, isOffcut: x.isOffcut }) items2d)
                      if loadMode == "append" then do
                        Ref.modify_ (\s -> s { stocks1d = s.stocks1d <> cloned }) stateRef
                        Dom.showToast (t.stockAppendedToast <> " (" <> loaded.entry.name <> ")")
                      else do
                        Ref.modify_ (\s -> s { stocks1d = cloned, activeStockId = loaded.entry.id }) stateRef
                        Dom.showToast (t.stockLoadedToast <> " (" <> loaded.entry.name <> ")")
                      markDirty
                      runRef renderSidebarRef
                      runRef recomputeRef
                      onDone true
                    else do
                      cloned <- cloneStocksFreshIds items2d
                      if loadMode == "append" then do
                        Ref.modify_ (\s -> s { stocks = s.stocks <> cloned }) stateRef
                        Dom.showToast (t.stockAppendedToast <> " (" <> loaded.entry.name <> ")")
                      else do
                        Ref.modify_ (\s -> s { stocks = cloned, activeStockId = loaded.entry.id }) stateRef
                        Dom.showToast (t.stockLoadedToast <> " (" <> loaded.entry.name <> ")")
                      markDirty
                      runRef renderSidebarRef
                      runRef recomputeRef
                      onDone true
            )
            (\err -> do
              Dom.showToast (t.storageErrPrefix <> " " <> err)
              onDone false
            )

      modalEnv :: Modals.ModalEnv
      modalEnv =
        { api
        , stateRef
        , lastResultRef
        , lastResult1DRef
        , savedProjectsRef
        , savedStocksRef
        , dataDirRef
        , renderHeader: runRef renderHeaderRef
        , renderSidebar: runRef renderSidebarRef
        , renderStockLibraryBar: runRef renderStockLibBarRef
        , recomputeAndRenderOutput: runRef recomputeRef
        , updateSaveButtonBadge
        , markDirty
        , saveCurrentProject
        , openSavedProject
        , loadSavedStockIntoProject
        , exportCurrentProjectJson
        , triggerImportJsonFile
        , openExternalLink
        }

      showCutOverlayOnStage :: El -> Int -> Int -> Effect Unit
      showCutOverlayOnStage rootEl sIdx cIdx = do
        mRes <- Ref.read lastResultRef
        mStage <- Dom.query rootEl ("[data-svg-stage=\"" <> show sIdx <> "\"]")
        case mRes, mStage of
          Just res, Just stage -> case Array.find (\s -> s.sheetIndex == sIdx) res.sheets of
            Nothing -> pure unit
            Just sheet -> do
              mLayer <- Dom.query stage ".cut-highlight-layer"
              for_ mLayer \layer ->
                if cIdx > 0 then case Array.find (\c -> c.index == cIdx) sheet.cuts of
                  Just cutObj -> Dom.setHtml layer cutObj.highlightOverlay
                  Nothing -> Dom.setHtml layer ""
                else
                  Dom.setHtml layer ""
          _, _ -> pure unit

      stepSheetCut :: Int -> String -> Maybe Int -> Boolean -> Effect Unit
      stepSheetCut sIdx dir mExact scrollToDiagram = do
        mEl <- Dom.getById "output-pane"
        mRes <- Ref.read lastResultRef
        case mEl, mRes of
          Just el, Just res -> case Array.find (\s -> s.sheetIndex == sIdx) res.sheets of
            Just sheet | sheet.cutCount > 0 -> do
              st <- Ref.read stateRef
              let
                cur = fromMaybe 0 (Map.lookup sIdx st.selectedCuts)
                next = case mExact of
                  Just n -> n
                  Nothing -> case dir of
                    "next" -> if cur >= sheet.cutCount then 1 else cur + 1
                    "prev" -> if cur <= 1 then sheet.cutCount else cur - 1
                    _ -> 0
              Ref.modify_ (\s -> s { selectedCuts = Map.insert sIdx next s.selectedCuts }) stateRef
              runRef renderOutputPaneRef
              when (next > 0) do
                onEl el (".cut-step-row[data-sheet-idx=\"" <> show sIdx <> "\"][data-cut-idx=\"" <> show next <> "\"]") Dom.scrollNearest
                when scrollToDiagram do
                  onEl el ("[data-sheet-card=\"" <> show sIdx <> "\"]") Dom.scrollCardIntoView
            _ -> pure unit
          _, _ -> pure unit

      renderStockLibraryBarImpl :: Effect Unit
      renderStockLibraryBarImpl = do
        mBar <- Dom.getById "stock-lib-bar"
        for_ mBar \bar -> do
          st <- Ref.read stateRef
          savedStocks <- Ref.read savedStocksRef
          Dom.setHtml bar (View.renderStockLibraryBarHtml st savedStocks)
          let
            getSelId = do
              mSel <- Dom.query bar "#stock-lib-select"
              case mSel of
                Just sel -> Dom.getValue sel
                Nothing -> pure ""
          onEl bar "#btn-stock-load" \b -> Dom.onClick b do
            sid <- getSelId
            when (sid /= "") (loadSavedStockIntoProject sid "replace" (\_ -> pure unit))
          onEl bar "#btn-stock-append" \b -> Dom.onClick b do
            sid <- getSelId
            when (sid /= "") (loadSavedStockIntoProject sid "append" (\_ -> pure unit))
          onEl bar "#btn-stock-save" \b -> Dom.onClick b (Modals.openSaveStockModal modalEnv)
          onEl bar "#btn-stock-reset" \b -> Dom.onClick b do
            curSt <- Ref.read stateRef
            let t = tr curSt.lang
            if curSt.mode == "1d" then
              Ref.modify_ (\s -> s { stocks1d = [], activeStockId = "" }) stateRef
            else
              Ref.modify_ (\s -> s { stocks = [], activeStockId = "" }) stateRef
            markDirty
            runRef renderSidebarRef
            runRef recomputeRef
            Dom.showToast t.stockClearedToast
          onEl bar "#btn-stock-manage" \b -> Dom.onClick b (Modals.openManageStocksModal modalEnv)

      renderMaterialsBarImpl :: Effect Unit
      renderMaterialsBarImpl = do
        mHost <- Dom.getById "pro-materials-host"
        for_ mHost \host -> do
          st <- Ref.read stateRef
          case api.pro of
            Nothing -> do
              Dom.setHtml host (View.renderProTeaserBarHtml st)
              onEl host "#btn-pro-add-material" \b ->
                Dom.onClick b (Modals.openProFeatureModal modalEnv "multi")
            Just pro -> do
              ctx <- buildProContext
              html <- pro.renderMaterialsBarHtml ctx
              Dom.setHtml host html
              pro.bindMaterialsBar host ctx

      renderHeaderImpl :: Effect Unit
      renderHeaderImpl = do
        mEl <- Dom.getById "app-header"
        for_ mEl \el -> do
          st <- Ref.read stateRef
          savedProjects <- Ref.read savedProjectsRef
          supporter <- isSupporter
          hasUpd <- Dom.hasUpdater
          proLicense <- case api.pro of
            Nothing -> pure (Nothing :: Maybe LicenseInfo)
            Just pro -> Just <$> pro.getLicenseInfo
          Dom.setHtml el $ View.renderHeaderHtml
            { isDesktop: api.isDesktop
            , hasUpdater: hasUpd
            , supporter
            , proLicense
            , presets
            , presets1d
            , savedProjectsCount: Array.length savedProjects
            , state: st
            }
          modeBtns <- Dom.queryAll el "[data-mode]"
          for_ modeBtns \btn -> Dom.onClick btn do
            rawMode <- Dom.getData btn "mode"
            let nextMode = normalizeMode rawMode
            curSt <- Ref.read stateRef
            when (nextMode /= curSt.mode) do
              Ref.modify_ (\s -> s { mode = nextMode, activeStockId = "" }) stateRef
              renderAll
          onEl el "#project-name-input" \inp -> Dom.onInput inp \val -> do
            Ref.modify_ (\s -> s { projectName = val }) stateRef
            curSt <- Ref.read stateRef
            let t = tr curSt.lang
            mPrintH <- Dom.queryDoc ".print-header h1"
            for_ mPrintH \h1 -> Dom.setText h1 (t.printTitle <> " · " <> val)
            markDirty
            persistState curSt
          onEl el "#btn-new-project" \btn -> Dom.onClick btn do
            curSt <- Ref.read stateRef
            let t = tr curSt.lang
            fresh <- blankProjectState curSt.lang curSt.unit curSt.mode
            Ref.write fresh stateRef
            for_ api.pro \pro -> do
              ctx <- buildProContext
              pro.onProjectReset ctx
            renderAll
            Dom.showToast t.newProjectToast
          presetBtns <- Dom.queryAll el "[data-preset]"
          for_ presetBtns \btn -> Dom.onClick btn do
            pid <- Dom.getData btn "preset"
            curSt <- Ref.read stateRef
            if curSt.mode == "1d" then
              for_ (Array.find (\p -> p.id == pid) presets1d) \found -> do
                Ref.write (preset1DToState found curSt.lang curSt) stateRef
                for_ api.pro \pro -> do
                  ctx <- buildProContext
                  pro.onProjectReset ctx
                renderAll
            else
              for_ (Array.find (\p -> p.id == pid) presets) \found -> do
                let d1 = { settings1d: curSt.settings1d, stocks1d: curSt.stocks1d, parts1d: curSt.parts1d }
                Ref.write (presetToState found curSt.lang d1) stateRef
                for_ api.pro \pro -> do
                  ctx <- buildProContext
                  pro.onProjectReset ctx
                renderAll
          unitBtns <- Dom.queryAll el "[data-unit]"
          for_ unitBtns \btn -> Dom.onClick btn do
            rawUnit <- Dom.getData btn "unit"
            Ref.modify_ (\s -> s { unit = normalizeUnit rawUnit }) stateRef
            markDirty
            renderAll
          langBtns <- Dom.queryAll el "[data-lang]"
          for_ langBtns \btn -> Dom.onClick btn do
            rawLang <- Dom.getData btn "lang"
            Ref.modify_ (\s -> s { lang = parseLang rawLang }) stateRef
            renderAll
          onEl el "#btn-save-project" \b -> Dom.onClick b (saveCurrentProject Nothing (\_ -> pure unit))
          onEl el "#btn-open-projects" \b -> Dom.onClick b (Modals.openProjectsModal modalEnv)
          onEl el "#input-load-json" \inp -> Dom.onFileText inp \fileName rawText -> do
            curSt <- Ref.read stateRef
            let t = tr curSt.lang
            mNext <- decodeProjectIntoState rawText (stripJsonExt fileName) "" true curSt
            case mNext of
              Nothing -> Dom.showToast t.invalidJsonToast
              Just nextSt -> do
                Ref.write (nextSt { dirty = true }) stateRef
                for_ api.pro \pro -> do
                  ctx <- buildProContext
                  pro.onProjectLoaded rawText ctx
                renderAll
          onEl el "#btn-export-pdf" \b -> Dom.onClick b exportCurrentPdf
          onEl el "#btn-print" \b -> Dom.onClick b Dom.printPage
          onEl el "#btn-feedback" \b -> Dom.onClick b (Modals.openFeedbackModal modalEnv)
          onEl el "#btn-updates" \b -> Dom.onClick b (Modals.openUpdatesModal modalEnv)
          onEl el "#btn-pro" \b -> Dom.onClick b (Modals.openProModal modalEnv)
          onEl el "#btn-pro-license" \b -> Dom.onClick b do
            for_ api.pro \pro -> do
              ctx <- buildProContext
              pro.openLicenseModal ctx
          onEl el "#btn-support" \b -> Dom.onClick b (Modals.openSupportModal modalEnv)

      renderSidebar1DImpl :: El -> AppState -> Effect Unit
      renderSidebar1DImpl el st = do
        Dom.setHtml el (View.renderSidebar1DHtml api.formatDimBare st)
        renderMaterialsBarImpl
        renderStockLibraryBarImpl
        let
          bindDim1D sel getter setter = onEl el sel \inp -> do
            Dom.onInput inp \val -> do
              curSt <- Ref.read stateRef
              let parsed = api.parseDim curSt.unit val
              if parsed >= 0 then do
                Dom.classRemove inp "invalid"
                Ref.modify_ (\s -> s { settings1d = setter parsed s.settings1d }) stateRef
                markDirty
                runRef recomputeRef
              else
                Dom.classAdd inp "invalid"
            Dom.onBlur inp do
              inv <- Dom.classHas inp "invalid"
              when (not inv) do
                curSt <- Ref.read stateRef
                Dom.setValue inp (api.formatDimBare curSt.unit (getter curSt.settings1d))
        bindDim1D "#set1d-kerf" _.kerf (\v s -> s { kerf = v })
        bindDim1D "#set1d-trim" _.trim (\v s -> s { trim = v })
        bindDim1D "#set1d-min-offcut" _.minOffcutDim (\v s -> s { minOffcutDim = v })
        onEl el "#btn-add-bar1d" \b -> Dom.onClick b do
          curSt <- Ref.read stateRef
          let
            isImp = curSt.unit == "imperial"
            t = tr curSt.lang
          nid <- Dom.genUid "bar"
          Ref.modify_ (\s -> s { stocks1d = Array.snoc s.stocks1d { id: nid, label: if isImp then "2x4 Stud 8ft" else t.defaultNewBar1D, length: if isImp then 24384 else 24000, qty: 0, cost: 6.0, isOffcut: false } }) stateRef
          markDirty
          runRef renderSidebarRef
          runRef recomputeRef
        onEl el "#btn-add-offcut1d" \b -> Dom.onClick b do
          curSt <- Ref.read stateRef
          let isImp = curSt.unit == "imperial"
          nid <- Dom.genUid "offcut1d"
          Ref.modify_ (\s -> s { stocks1d = Array.snoc s.stocks1d { id: nid, label: if curSt.lang == Fr then "Chute barre" else "Linear Offcut", length: if isImp then 12192 else 12000, qty: 1, cost: 0.0, isOffcut: true } }) stateRef
          markDirty
          runRef renderSidebarRef
          runRef recomputeRef
        onEl el "#btn-add-part1d" \b -> Dom.onClick b do
          curSt <- Ref.read stateRef
          let isImp = curSt.unit == "imperial"
          nid <- Dom.genUid "p1d"
          Ref.modify_ (\s -> s { parts1d = Array.snoc s.parts1d { id: nid, label: (if curSt.lang == Fr then "Pièce " else "Piece ") <> show (Array.length s.parts1d + 1), length: if isImp then 6096 else 8000, qty: 2 } }) stateRef
          markDirty
          runRef renderSidebarRef
          runRef recomputeRef
        onEl el "#btn-paste-csv" \b -> Dom.onClick b (Modals.openCsvModal modalEnv)
        stkRows <- Dom.queryAll el "tr[data-stock1d-idx]"
        for_ stkRows \trEl -> do
          idx <- parseIntSafe (-1) <$> Dom.getData trEl "stock1dIdx"
          inps <- Dom.queryAll trEl "[data-sf1d]"
          for_ inps \inp -> do
            field <- Dom.getData inp "sf1d"
            Dom.onInput inp \val -> do
              curSt <- Ref.read stateRef
              case Array.index curSt.stocks1d idx of
                Nothing -> pure unit
                Just stock -> do
                  mNext <- case field of
                    "label" -> pure (Just (stock { label = val }))
                    "length" ->
                      let parsed = api.parseDim curSt.unit val
                      in if parsed > 0 then Dom.classRemove inp "invalid" $> Just (stock { length = parsed })
                         else Dom.classAdd inp "invalid" $> Nothing
                    "qty" -> pure (Just (stock { qty = max 0 (parseIntSafe 0 val) }))
                    "cost" -> pure (Just (stock { cost = max 0.0 (parseNumSafe 0.0 val) }))
                    _ -> pure Nothing
                  for_ mNext \ns -> do
                    Ref.modify_ (\s -> s { stocks1d = fromMaybe s.stocks1d (Array.updateAt idx ns s.stocks1d) }) stateRef
                    markDirty
                    runRef recomputeRef
            when (field == "length") $ Dom.onBlur inp do
              inv <- Dom.classHas inp "invalid"
              when (not inv) do
                curSt <- Ref.read stateRef
                for_ (Array.index curSt.stocks1d idx) \stock -> Dom.setValue inp (api.formatDimBare curSt.unit stock.length)
          onEl trEl "[data-s1dtoggle]" \b -> Dom.onClick b do
            Ref.modify_ (\s -> s { stocks1d = fromMaybe s.stocks1d (Array.modifyAt idx (\x -> x { isOffcut = not x.isOffcut }) s.stocks1d) }) stateRef
            markDirty
            runRef renderSidebarRef
            runRef recomputeRef
          onEl trEl "[data-s1ddel]" \b -> Dom.onClick b do
            Ref.modify_ (\s -> s { stocks1d = fromMaybe s.stocks1d (Array.deleteAt idx s.stocks1d) }) stateRef
            markDirty
            runRef renderSidebarRef
            runRef recomputeRef
        partRows <- Dom.queryAll el "tr[data-part1d-idx]"
        for_ partRows \trEl -> do
          idx <- parseIntSafe (-1) <$> Dom.getData trEl "part1dIdx"
          inps <- Dom.queryAll trEl "[data-pf1d]"
          for_ inps \inp -> do
            field <- Dom.getData inp "pf1d"
            Dom.onInput inp \val -> do
              curSt <- Ref.read stateRef
              case Array.index curSt.parts1d idx of
                Nothing -> pure unit
                Just part -> do
                  mNext <- case field of
                    "label" -> pure (Just (part { label = val }))
                    "length" ->
                      let parsed = api.parseDim curSt.unit val
                      in if parsed > 0 then Dom.classRemove inp "invalid" $> Just (part { length = parsed })
                         else Dom.classAdd inp "invalid" $> Nothing
                    "qty" -> pure (Just (part { qty = max 1 (parseIntSafe 1 val) }))
                    _ -> pure Nothing
                  for_ mNext \np -> do
                    Ref.modify_ (\s -> s { parts1d = fromMaybe s.parts1d (Array.updateAt idx np s.parts1d) }) stateRef
                    markDirty
                    runRef recomputeRef
            when (field == "length") $ Dom.onBlur inp do
              inv <- Dom.classHas inp "invalid"
              when (not inv) do
                curSt <- Ref.read stateRef
                for_ (Array.index curSt.parts1d idx) \part -> Dom.setValue inp (api.formatDimBare curSt.unit part.length)
          onEl trEl "[data-p1ddup]" \b -> Dom.onClick b do
            curSt <- Ref.read stateRef
            for_ (Array.index curSt.parts1d idx) \orig -> do
              nid <- Dom.genUid "p1d"
              Ref.modify_ (\s -> s { parts1d = fromMaybe s.parts1d (Array.insertAt (idx + 1) (orig { id = nid }) s.parts1d) }) stateRef
              markDirty
              runRef renderSidebarRef
              runRef recomputeRef
          onEl trEl "[data-p1ddel]" \b -> Dom.onClick b do
            Ref.modify_ (\s -> s { parts1d = fromMaybe s.parts1d (Array.deleteAt idx s.parts1d) }) stateRef
            markDirty
            runRef renderSidebarRef
            runRef recomputeRef

      renderSidebarImpl :: Effect Unit
      renderSidebarImpl = do
        mEl <- Dom.getById "sidebar"
        for_ mEl \el -> do
          st <- Ref.read stateRef
          if st.mode == "1d" then renderSidebar1DImpl el st
          else do
            Dom.setHtml el (View.renderSidebar2DHtml api.formatDimBare st)
            renderMaterialsBarImpl
            renderStockLibraryBarImpl
            let
              bindDim sel getter setter = onEl el sel \inp -> do
                Dom.onInput inp \val -> do
                  curSt <- Ref.read stateRef
                  let parsed = api.parseDim curSt.unit val
                  if parsed >= 0 then do
                    Dom.classRemove inp "invalid"
                    Ref.modify_ (\s -> s { settings = setter parsed s.settings }) stateRef
                    markDirty
                    runRef recomputeRef
                  else
                    Dom.classAdd inp "invalid"
                Dom.onBlur inp do
                  inv <- Dom.classHas inp "invalid"
                  when (not inv) do
                    curSt <- Ref.read stateRef
                    Dom.setValue inp (api.formatDimBare curSt.unit (getter curSt.settings))
            bindDim "#set-kerf" _.kerf (\v s -> s { kerf = v })
            bindDim "#set-trim" _.trim (\v s -> s { trim = v })
            bindDim "#set-min-offcut" _.minOffcutDim (\v s -> s { minOffcutDim = v })
            onEl el "#set-priority" \sel -> Dom.onChange sel \val -> do
              Ref.modify_ (\s -> s { settings = s.settings { prioritizeCutSimplicity = val == "cuts" } }) stateRef
              markDirty
              runRef recomputeRef
            onEl el "#btn-add-sheet" \b -> Dom.onClick b do
              curSt <- Ref.read stateRef
              let isImp = curSt.unit == "imperial"
              nid <- Dom.genUid "sheet"
              Ref.modify_ (\s -> s { stocks = Array.snoc s.stocks { id: nid, label: if isImp then "Plywood 3/4\" (4x8)" else if curSt.lang == Fr then "Contreplaqué 18 mm" else "Plywood 18mm", length: if isImp then 24384 else 24400, width: if isImp then 12192 else 12200, qty: 0, cost: 60.0, hasGrain: true, isOffcut: false } }) stateRef
              markDirty
              runRef renderSidebarRef
              runRef recomputeRef
            onEl el "#btn-add-offcut" \b -> Dom.onClick b do
              curSt <- Ref.read stateRef
              let isImp = curSt.unit == "imperial"
              nid <- Dom.genUid "offcut"
              Ref.modify_ (\s -> s { stocks = Array.snoc s.stocks { id: nid, label: if curSt.lang == Fr then "Chute atelier" else "Shop Offcut", length: if isImp then 12192 else 10000, width: if isImp then 6096 else 6000, qty: 1, cost: 0.0, hasGrain: false, isOffcut: true } }) stateRef
              markDirty
              runRef renderSidebarRef
              runRef recomputeRef
            onEl el "#btn-add-part" \b -> Dom.onClick b do
              curSt <- Ref.read stateRef
              let isImp = curSt.unit == "imperial"
              nid <- Dom.genUid "part"
              Ref.modify_ (\s -> s { parts = Array.snoc s.parts { id: nid, label: (if curSt.lang == Fr then "Pièce " else "Part ") <> show (Array.length s.parts + 1), length: if isImp then 6096 else 6000, width: if isImp then 3048 else 3000, qty: 1, canRotate: true, grain: "free", banding: { top: false, bottom: false, left: false, right: false } } }) stateRef
              markDirty
              runRef renderSidebarRef
              runRef recomputeRef
            onEl el "#btn-paste-csv" \b -> Dom.onClick b (Modals.openCsvModal modalEnv)
            stkRows <- Dom.queryAll el "tr[data-stock-idx]"
            for_ stkRows \trEl -> do
              idx <- parseIntSafe (-1) <$> Dom.getData trEl "stockIdx"
              inps <- Dom.queryAll trEl "[data-sf]"
              for_ inps \inp -> do
                field <- Dom.getData inp "sf"
                Dom.onInput inp \val -> do
                  curSt <- Ref.read stateRef
                  case Array.index curSt.stocks idx of
                    Nothing -> pure unit
                    Just stock -> do
                      mNext <- case field of
                        "label" -> pure (Just (stock { label = val }))
                        "length" ->
                          let parsed = api.parseDim curSt.unit val
                          in if parsed > 0 then Dom.classRemove inp "invalid" $> Just (stock { length = parsed })
                             else Dom.classAdd inp "invalid" $> Nothing
                        "width" ->
                          let parsed = api.parseDim curSt.unit val
                          in if parsed > 0 then Dom.classRemove inp "invalid" $> Just (stock { width = parsed })
                             else Dom.classAdd inp "invalid" $> Nothing
                        "qty" -> pure (Just (stock { qty = max 0 (parseIntSafe 0 val) }))
                        "cost" -> pure (Just (stock { cost = max 0.0 (parseNumSafe 0.0 val) }))
                        _ -> pure Nothing
                      for_ mNext \ns -> do
                        Ref.modify_ (\s -> s { stocks = fromMaybe s.stocks (Array.updateAt idx ns s.stocks) }) stateRef
                        markDirty
                        runRef recomputeRef
                when (field == "length" || field == "width") $ Dom.onBlur inp do
                  inv <- Dom.classHas inp "invalid"
                  when (not inv) do
                    curSt <- Ref.read stateRef
                    for_ (Array.index curSt.stocks idx) \stock ->
                      Dom.setValue inp (api.formatDimBare curSt.unit (if field == "length" then stock.length else stock.width))
              togs <- Dom.queryAll trEl "[data-stoggle]"
              for_ togs \btn -> Dom.onClick btn do
                field <- Dom.getData btn "stoggle"
                Ref.modify_
                  (\s -> s
                    { stocks = fromMaybe s.stocks
                        (Array.modifyAt idx
                          (\x -> if field == "hasGrain" then x { hasGrain = not x.hasGrain } else x { isOffcut = not x.isOffcut })
                          s.stocks)
                    })
                  stateRef
                markDirty
                runRef renderSidebarRef
                runRef recomputeRef
              onEl trEl "[data-sdel]" \b -> Dom.onClick b do
                Ref.modify_ (\s -> s { stocks = fromMaybe s.stocks (Array.deleteAt idx s.stocks) }) stateRef
                markDirty
                runRef renderSidebarRef
                runRef recomputeRef
            partRows <- Dom.queryAll el "tr[data-part-idx]"
            for_ partRows \trEl -> do
              idx <- parseIntSafe (-1) <$> Dom.getData trEl "partIdx"
              inps <- Dom.queryAll trEl "[data-pf]"
              for_ inps \inp -> do
                field <- Dom.getData inp "pf"
                Dom.onInput inp \val -> do
                  curSt <- Ref.read stateRef
                  case Array.index curSt.parts idx of
                    Nothing -> pure unit
                    Just part -> do
                      mNext <- case field of
                        "label" -> pure (Just (part { label = val }))
                        "length" ->
                          let parsed = api.parseDim curSt.unit val
                          in if parsed > 0 then Dom.classRemove inp "invalid" $> Just (part { length = parsed })
                             else Dom.classAdd inp "invalid" $> Nothing
                        "width" ->
                          let parsed = api.parseDim curSt.unit val
                          in if parsed > 0 then Dom.classRemove inp "invalid" $> Just (part { width = parsed })
                             else Dom.classAdd inp "invalid" $> Nothing
                        "qty" -> pure (Just (part { qty = max 1 (parseIntSafe 1 val) }))
                        _ -> pure Nothing
                      for_ mNext \np -> do
                        Ref.modify_ (\s -> s { parts = fromMaybe s.parts (Array.updateAt idx np s.parts) }) stateRef
                        markDirty
                        runRef recomputeRef
                when (field == "length" || field == "width") $ Dom.onBlur inp do
                  inv <- Dom.classHas inp "invalid"
                  when (not inv) do
                    curSt <- Ref.read stateRef
                    for_ (Array.index curSt.parts idx) \part ->
                      Dom.setValue inp (api.formatDimBare curSt.unit (if field == "length" then part.length else part.width))
              bandBtns <- Dom.queryAll trEl "[data-band]"
              for_ bandBtns \btn -> Dom.onClick btn do
                edge <- Dom.getData btn "band"
                curSt <- Ref.read stateRef
                for_ (Array.index curSt.parts idx) \part -> do
                  let
                    b = part.banding
                    nb = case edge of
                      "top" -> b { top = not b.top }
                      "right" -> b { right = not b.right }
                      "bottom" -> b { bottom = not b.bottom }
                      _ -> b { left = not b.left }
                    isOn = case edge of
                      "top" -> nb.top
                      "right" -> nb.right
                      "bottom" -> nb.bottom
                      _ -> nb.left
                  Ref.modify_ (\s -> s { parts = fromMaybe s.parts (Array.updateAt idx (part { banding = nb }) s.parts) }) stateRef
                  Dom.classToggle btn "on" isOn
                  markDirty
                  runRef recomputeRef
              onEl trEl "[data-pgrain]" \btn -> Dom.onClick btn do
                curSt <- Ref.read stateRef
                for_ (Array.index curSt.parts idx) \part -> do
                  let
                    cur = normalizeGrain part.grain part.canRotate
                    nxt = nextGrainState cur
                    gv = grainVisual curSt.lang nxt
                  Ref.modify_ (\s -> s { parts = fromMaybe s.parts (Array.updateAt idx (part { grain = nxt, canRotate = nxt == "free" }) s.parts) }) stateRef
                  Dom.setClassName btn gv.cls
                  Dom.setText btn gv.label
                  Dom.setTitle btn gv.tip
                  markDirty
                  runRef recomputeRef
              onEl trEl "[data-pdup]" \b -> Dom.onClick b do
                curSt <- Ref.read stateRef
                for_ (Array.index curSt.parts idx) \orig -> do
                  nid <- Dom.genUid "part"
                  Ref.modify_ (\s -> s { parts = fromMaybe s.parts (Array.insertAt (idx + 1) (orig { id = nid }) s.parts) }) stateRef
                  markDirty
                  runRef renderSidebarRef
                  runRef recomputeRef
              onEl trEl "[data-pdel]" \b -> Dom.onClick b do
                Ref.modify_ (\s -> s { parts = fromMaybe s.parts (Array.deleteAt idx s.parts) }) stateRef
                markDirty
                runRef renderSidebarRef
                runRef recomputeRef

      renderOutputPane1DImpl :: El -> AppState -> Effect Unit
      renderOutputPane1DImpl el st = do
        mRes <- Ref.read lastResult1DRef
        for_ mRes \res -> do
          solveMs <- Ref.read lastSolveMsRef
          Dom.setHtml el (View.renderOutput1DHtml { api, state: st, result: res, solveMs })
          onEl el "#btn-apply-cut-stock" \b -> Dom.onClick b (Modals.openApplyCutModal modalEnv)
          onEl el "#btn-pro-labels" \b -> Dom.onClick b case api.pro of
            Nothing -> Modals.openProFeatureModal modalEnv "labels"
            Just pro -> buildProContext >>= pro.onExportLabels
          onEl el "#btn-pro-quote" \b -> Dom.onClick b case api.pro of
            Nothing -> Modals.openProFeatureModal modalEnv "quote"
            Just pro -> buildProContext >>= pro.onExportQuote
          tabBtns <- Dom.queryAll el "[data-tab1d-bar]"
          for_ tabBtns \btn -> Dom.onClick btn do
            bIdx <- parseIntSafe 0 <$> Dom.getData btn "tab1dBar"
            tabName <- Dom.getData btn "tab1d"
            Ref.modify_ (\s -> s { activeTabs1d = Map.insert bIdx tabName s.activeTabs1d }) stateRef
            runRef renderOutputPaneRef
          saveOffBtns <- Dom.queryAll el "[data-save-offcut1d]"
          for_ saveOffBtns \btn -> Dom.onClick btn do
            bIdx <- parseIntSafe 0 <$> Dom.getData btn "saveOffcut1d"
            for_ (Array.find (\b -> b.barIndex == bIdx) res.bars) \bar ->
              when (bar.reusable && bar.leftover > 0) do
                curSt <- Ref.read stateRef
                let t = tr curSt.lang
                nid <- Dom.genUid "offcut1d"
                let
                  item =
                    { id: nid
                    , label: bar.stockLabel <> " (" <> (if curSt.lang == Fr then "Chute" else "Offcut") <> ")"
                    , length: bar.leftover
                    , qty: 1
                    , cost: 0.0
                    , isOffcut: true
                    }
                Ref.modify_ (\s -> s { stocks1d = Array.cons item s.stocks1d }) stateRef
                markDirty
                runRef renderSidebarRef
                runRef recomputeRef
                Dom.showToast t.offcutsAddedToast

      renderOutputPaneImpl :: Effect Unit
      renderOutputPaneImpl = do
        mEl <- Dom.getById "output-pane"
        for_ mEl \el -> do
          st <- Ref.read stateRef
          if st.mode == "1d" then renderOutputPane1DImpl el st
          else do
            mRes <- Ref.read lastResultRef
            for_ mRes \res -> do
              solveMs <- Ref.read lastSolveMsRef
              -- Clamp any out-of-range selected cut indices
              let
                clampedCuts = Map.mapMaybeWithKey
                  (\sIdx rawSel -> case Array.find (\sh -> sh.sheetIndex == sIdx) res.sheets of
                    Just sh | rawSel >= 1 && rawSel <= sh.cutCount -> Just rawSel
                    _ -> Nothing
                  )
                  st.selectedCuts
                st' = st { selectedCuts = clampedCuts }
              Ref.write st' stateRef
              Dom.setHtml el (View.renderOutput2DHtml { api, state: st', result: res, solveMs })
              for_ res.sheets \sh -> do
                let sel = fromMaybe 0 (Map.lookup sh.sheetIndex st'.selectedCuts)
                when (sel > 0) (showCutOverlayOnStage el sh.sheetIndex sel)
              onEl el "#btn-apply-cut-stock" \b -> Dom.onClick b (Modals.openApplyCutModal modalEnv)
              onEl el "#btn-pro-labels" \b -> Dom.onClick b case api.pro of
                Nothing -> Modals.openProFeatureModal modalEnv "labels"
                Just pro -> buildProContext >>= pro.onExportLabels
              onEl el "#btn-pro-quote" \b -> Dom.onClick b case api.pro of
                Nothing -> Modals.openProFeatureModal modalEnv "quote"
                Just pro -> buildProContext >>= pro.onExportQuote
              renderChks <- Dom.queryAll el "[data-render]"
              for_ renderChks \chk -> Dom.onChangeChecked chk \flag -> do
                field <- Dom.getData chk "render"
                Ref.modify_
                  (\s -> s
                    { render = case field of
                        "showCuts" -> s.render { showCuts = flag }
                        "showOffcuts" -> s.render { showOffcuts = flag }
                        "showBanding" -> s.render { showBanding = flag }
                        _ -> s.render { showGrain = flag }
                    })
                  stateRef
                runRef recomputeRef
              tabBtns <- Dom.queryAll el "[data-tab-sheet]"
              for_ tabBtns \btn -> Dom.onClick btn do
                sIdx <- parseIntSafe 0 <$> Dom.getData btn "tabSheet"
                tabName <- Dom.getData btn "tab"
                Ref.modify_ (\s -> s { activeTabs = Map.insert sIdx tabName s.activeTabs }) stateRef
                runRef renderOutputPaneRef
              dxfBtns <- Dom.queryAll el "[data-dl-dxf]"
              for_ dxfBtns \btn -> Dom.onClick btn do
                sIdx <- parseIntSafe 0 <$> Dom.getData btn "dlDxf"
                curSt <- Ref.read stateRef
                let t = tr curSt.lang
                for_ (Array.find (\sh -> sh.sheetIndex == sIdx) res.sheets) \sheet ->
                  Dom.downloadTextFile ("cutlist-sheet-" <> show sIdx <> ".dxf") sheet.dxf "application/dxf"
                    (\isDesk path -> when isDesk (Dom.showToast (t.fileSavedToast <> " : " <> path)))
                    (\err -> Dom.showToast (t.storageErrPrefix <> " " <> err))
              saveOffBtns <- Dom.queryAll el "[data-save-offcuts]"
              for_ saveOffBtns \btn -> Dom.onClick btn do
                sIdx <- parseIntSafe 0 <$> Dom.getData btn "saveOffcuts"
                curSt <- Ref.read stateRef
                let t = tr curSt.lang
                for_ (Array.find (\sh -> sh.sheetIndex == sIdx) res.sheets) \sheet -> do
                  for_ (Array.mapWithIndex (\i o -> { i, o }) sheet.reusableOffcuts) \{ i, o } -> do
                    nid <- Dom.genUid "offcut"
                    let
                      item =
                        { id: nid
                        , label: sheet.stockLabel <> " (" <> (if curSt.lang == Fr then "Chute " else "Offcut ") <> show (i + 1) <> ")"
                        , length: o.w
                        , width: o.h
                        , qty: 1
                        , cost: 0.0
                        , hasGrain: sheet.hasGrain
                        , isOffcut: true
                        }
                    Ref.modify_ (\s -> s { stocks = Array.cons item s.stocks }) stateRef
                  markDirty
                  runRef renderSidebarRef
                  runRef recomputeRef
                  Dom.showToast t.offcutsAddedToast
              stepBtns <- Dom.queryAll el "[data-step-dir]"
              for_ stepBtns \btn -> Dom.onClick btn do
                sIdx <- parseIntSafe 0 <$> Dom.getData btn "stepSheet"
                dir <- Dom.getData btn "stepDir"
                stepSheetCut sIdx dir Nothing false
              cutRows <- Dom.queryAll el ".cut-step-row"
              for_ cutRows \row -> do
                sIdx <- parseIntSafe 0 <$> Dom.getData row "sheetIdx"
                cIdx <- parseIntSafe 0 <$> Dom.getData row "cutIdx"
                Dom.onClick row do
                  curSt <- Ref.read stateRef
                  let
                    cur = fromMaybe 0 (Map.lookup sIdx curSt.selectedCuts)
                    nxt = if cur == cIdx then 0 else cIdx
                  stepSheetCut sIdx "" (Just nxt) true
                Dom.onMouseEnter row (showCutOverlayOnStage el sIdx cIdx)
                Dom.onMouseLeave row do
                  curSt <- Ref.read stateRef
                  let pinned = fromMaybe 0 (Map.lookup sIdx curSt.selectedCuts)
                  showCutOverlayOnStage el sIdx pinned

      recomputeImpl :: Effect Unit
      recomputeImpl = do
        st <- Ref.read stateRef
        persistState st
        for_ api.pro \pro -> do
          ctx <- buildProContext
          pro.onStateChanged ctx
        mySeq <- Ref.modify (_ + 1) solveSeqRef
        t0 <- Dom.nowMs
        let t = tr st.lang
        if st.mode == "1d" then
          api.computePlan1DAsync (currentSolve1DInput st)
            (\res -> do
              curSeq <- Ref.read solveSeqRef
              when (mySeq == curSeq) do
                t1 <- Dom.nowMs
                Ref.write (Just res) lastResult1DRef
                Ref.write (max 0.1 (t1 - t0)) lastSolveMsRef
                runRef renderOutputPaneRef
            )
            (\err -> do
              curSeq <- Ref.read solveSeqRef
              when (mySeq == curSeq) (Dom.showToast (t.solverErrPrefix <> " " <> err))
            )
        else
          api.computePlanAsync (currentSolveInput st)
            (\res -> do
              curSeq <- Ref.read solveSeqRef
              when (mySeq == curSeq) do
                t1 <- Dom.nowMs
                Ref.write (Just res) lastResultRef
                Ref.write (max 0.1 (t1 - t0)) lastSolveMsRef
                runRef renderOutputPaneRef
            )
            (\err -> do
              curSeq <- Ref.read solveSeqRef
              when (mySeq == curSeq) (Dom.showToast (t.solverErrPrefix <> " " <> err))
            )

      refreshLibraries :: Effect Unit
      refreshLibraries = do
        st <- Ref.read stateRef
        let t = tr st.lang
        api.storage.listProjects
          (\projs -> do
            Ref.write projs savedProjectsRef
            curSt <- Ref.read stateRef
            when (curSt.activeProjectId /= "" && not (Array.any (\p -> p.id == curSt.activeProjectId) projs))
              (Ref.modify_ (\s -> s { activeProjectId = "" }) stateRef)
            updateSaveButtonBadge
          )
          (\err -> Dom.showToast (t.storageErrPrefix <> " " <> err))
        api.storage.listStocks
          (\stks -> do
            Ref.write stks savedStocksRef
            curSt <- Ref.read stateRef
            when (curSt.activeStockId /= "" && not (Array.any (\s -> s.id == curSt.activeStockId) stks))
              (Ref.modify_ (\s -> s { activeStockId = "" }) stateRef)
            runRef renderStockLibBarRef
          )
          (\err -> Dom.showToast (t.storageErrPrefix <> " " <> err))
        api.storage.getDataDir
          (\dir -> Ref.write dir dataDirRef)
          (\_ -> pure unit)

    Ref.write renderHeaderImpl renderHeaderRef
    Ref.write renderSidebarImpl renderSidebarRef
    Ref.write renderStockLibraryBarImpl renderStockLibBarRef
    Ref.write renderOutputPaneImpl renderOutputPaneRef
    Ref.write recomputeImpl recomputeRef

    Dom.onWindowKeydown \isMod key tag ->
      if isMod && String.toLower key == "s" then do
        saveCurrentProject Nothing (\_ -> pure unit)
        pure true
      else do
        st <- Ref.read stateRef
        if st.mode /= "2d" || tag == "input" || tag == "textarea" || tag == "select" then
          pure false
        else do
          mModal <- Dom.getById "csv-modal"
          modalOpen <- case mModal of
            Just md -> not <$> Dom.getHidden md
            Nothing -> pure false
          if modalOpen || (key /= "ArrowRight" && key /= "ArrowLeft") then
            pure false
          else do
            mRes <- Ref.read lastResultRef
            case mRes >>= (\r -> Array.head r.sheets) of
              Just firstSheet | firstSheet.cutCount > 0 -> do
                stepSheetCut firstSheet.sheetIndex (if key == "ArrowRight" then "next" else "prev") Nothing false
                pure true
              _ -> pure false

    renderAll
    refreshLibraries
