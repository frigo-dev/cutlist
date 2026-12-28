-- | All 9 interactive CutList modals written in typed PureScript
-- | (Save stock, Manage stocks, Apply cut to stock, Projects, CSV import, Desktop/Pro, Ko-fi Support, Updates, Feedback).
module Cutlist.UI.Modals
  ( ModalEnv
  , showModal
  , openSaveStockModal
  , openManageStocksModal
  , openApplyCutModal
  , openProjectsModal
  , openCsvModal
  , openProModal
  , openProFeatureModal
  , openSupportModal
  , openUpdatesModal
  , openFeedbackModal
  ) where

import Prelude

import Cutlist.Engine (JsPlan1DResult, JsPlanResult, StorageEntry)
import Cutlist.UI.Dom (El, UpdateCheckResult)
import Cutlist.UI.Dom as Dom
import Cutlist.UI.I18n
  ( Lang(..)
  , desktopReleasesUrl
  , esc
  , isValidSupporterCode
  , kofiUrl
  , proCheckoutUrl
  , showLang
  , tr
  )
import Cutlist.UI.State
  ( AppApi
  , AppState
  , buildStockSummary1D
  , buildStockSummary2D
  , markSupporter
  , normalizePart1D
  , normalizePart2D
  , persistState
  , serializeStockPayload1D
  , serializeStockPayload2D
  )
import Data.Array as Array
import Data.Foldable (foldl, for_)
import Data.Map as Map
import Data.Maybe (Maybe(..), fromMaybe)
import Data.Set as Set
import Data.String (Pattern(..))
import Data.String as String
import Data.Traversable (traverse)
import Effect (Effect)
import Effect.Ref (Ref)
import Effect.Ref as Ref

type ModalEnv =
  { api :: AppApi
  , stateRef :: Ref AppState
  , lastResultRef :: Ref (Maybe JsPlanResult)
  , lastResult1DRef :: Ref (Maybe JsPlan1DResult)
  , savedProjectsRef :: Ref (Array StorageEntry)
  , savedStocksRef :: Ref (Array StorageEntry)
  , dataDirRef :: Ref String
  , renderHeader :: Effect Unit
  , renderSidebar :: Effect Unit
  , renderStockLibraryBar :: Effect Unit
  , recomputeAndRenderOutput :: Effect Unit
  , updateSaveButtonBadge :: Effect Unit
  , markDirty :: Effect Unit
  , saveCurrentProject :: Maybe String -> (Boolean -> Effect Unit) -> Effect Unit
  , openSavedProject :: String -> Boolean -> (Boolean -> Effect Unit) -> Effect Unit
  , loadSavedStockIntoProject :: String -> String -> (Boolean -> Effect Unit) -> Effect Unit
  , exportCurrentProjectJson :: Effect Unit
  , triggerImportJsonFile :: Effect Unit
  , openExternalLink :: String -> Effect Unit
  }

joinHtml :: Array String -> String
joinHtml = String.joinWith ""

whenHtml :: Boolean -> String -> String
whenHtml true s = s
whenHtml false _ = ""

onEl :: El -> String -> (El -> Effect Unit) -> Effect Unit
onEl root sel fn = do
  mEl <- Dom.query root sel
  for_ mEl fn

showModal :: String -> (El -> Effect Unit -> Effect Unit) -> String -> Effect Unit
showModal innerHtml wireFn extraClass = do
  mModal <- Dom.getById "csv-modal"
  for_ mModal \modal -> do
    Dom.setHtml modal $
      "<div class=\"modal-backdrop\"><div class=\"modal-box " <> extraClass <> "\">" <> innerHtml <> "</div></div>"
    Dom.setHidden modal false
    let
      close = do
        Dom.setHidden modal true
        Dom.setHtml modal ""
    onEl modal ".modal-backdrop" \bd -> Dom.onClickBackdrop bd "modal-backdrop" close
    wireFn modal close

-- =============================================================================
-- 1. Save stock modal
-- =============================================================================

openSaveStockModal :: ModalEnv -> Effect Unit
openSaveStockModal env = do
  st <- Ref.read env.stateRef
  savedStocks <- Ref.read env.savedStocksRef
  let
    t = tr st.lang
    is1D = st.mode == "1d"
    curLen = if is1D then Array.length st.stocks1d else Array.length st.stocks
  if curLen == 0 then
    Dom.showToast t.stockEmptyWarn
  else do
    let
      mExisting = Array.find (\s -> s.id == st.activeStockId) savedStocks
      defaultName = case mExisting of
        Just ex -> ex.name
        Nothing -> if st.projectName /= "" then st.projectName else "Stock"
      summaryStr = if is1D then buildStockSummary1D st.lang st.stocks1d else buildStockSummary2D st.lang st.stocks
      btnsHtml = case mExisting of
        Just _ ->
          "<button class=\"btn-secondary\" id=\"stock-save-new\">" <> esc t.stockSaveAsNew <> "</button>"
            <> "<button class=\"btn-primary\" id=\"stock-save-update\">" <> esc t.stockSaveUpdate <> "</button>"
        Nothing ->
          "<button class=\"btn-primary\" id=\"stock-save-new\">" <> esc t.stockSaveBtn <> "</button>"
      html = joinHtml
        [ "<h3>" <> esc t.stockSaveModalTitle <> "</h3>"
        , "<label class=\"modal-field\"><span>" <> esc t.stockSaveNameLabel <> "</span>"
        , "<input type=\"text\" id=\"stock-save-name\" value=\"" <> esc defaultName <> "\" placeholder=\""
            <> esc (if is1D then t.stockSavePlaceholder1D else t.stockSavePlaceholder) <> "\" /></label>"
        , "<p class=\"muted small\">" <> show curLen <> " " <> esc t.stocksCount <> " (" <> esc summaryStr <> ")</p>"
        , "<p class=\"modal-err\" id=\"stock-save-err\"></p>"
        , "<div class=\"modal-actions\">"
        , "<button class=\"btn-secondary\" id=\"stock-save-cancel\">" <> esc t.cancelBtn <> "</button>"
        , btnsHtml
        , "</div>"
        ]
    showModal html (\modal close -> do
      onEl modal "#stock-save-name" Dom.focusSelect
      let
        doSave targetId = do
          mInp <- Dom.query modal "#stock-save-name"
          rawName <- case mInp of
            Just inp -> Dom.getValue inp
            Nothing -> pure ""
          let name = String.trim rawName
          if name == "" then
            onEl modal "#stock-save-err" \e -> Dom.setText e t.stockNameReqWarn
          else do
            curSt <- Ref.read env.stateRef
            let
              payload =
                if is1D then serializeStockPayload1D name curSt.unit curSt.stocks1d
                else serializeStockPayload2D name curSt.unit curSt.stocks
              sumTxt =
                if is1D then buildStockSummary1D curSt.lang curSt.stocks1d
                else buildStockSummary2D curSt.lang curSt.stocks
            env.api.storage.saveStock { id: targetId, name, summary: sumTxt, payload }
              (\saved -> do
                Ref.modify_ (\s -> s { activeStockId = saved.id }) env.stateRef
                Ref.read env.stateRef >>= persistState
                env.api.storage.listStocks
                  (\stks -> do
                    Ref.write stks env.savedStocksRef
                    env.renderStockLibraryBar
                    close
                    Dom.showToast (t.stockSavedToast <> " : " <> saved.name)
                  )
                  (\_ -> do
                    env.renderStockLibraryBar
                    close
                    Dom.showToast (t.stockSavedToast <> " : " <> saved.name)
                  )
              )
              (\err -> onEl modal "#stock-save-err" \e -> Dom.setText e (t.storageErrPrefix <> " " <> err))
      onEl modal "#stock-save-cancel" \b -> Dom.onClick b close
      onEl modal "#stock-save-new" \b -> Dom.onClick b (doSave "")
      case mExisting of
        Just ex -> onEl modal "#stock-save-update" \b -> Dom.onClick b (doSave ex.id)
        Nothing -> pure unit
    ) ""

-- =============================================================================
-- 2. Manage saved stocks modal
-- =============================================================================

openManageStocksModal :: ModalEnv -> Effect Unit
openManageStocksModal env = do
  renameRef <- Ref.new ""
  confirmDelRef <- Ref.new ""
  let
    renderList modal close = do
      st <- Ref.read env.stateRef
      savedStocks <- Ref.read env.savedStocksRef
      renameId <- Ref.read renameRef
      confirmDelId <- Ref.read confirmDelRef
      let
        t = tr st.lang
        langStr = showLang st.lang
        listHtml =
          if Array.null savedStocks then
            "<p class=\"muted small empty-list-msg\">" <> esc t.stocksModalEmpty <> "</p>"
          else
            "<div class=\"lib-list\">" <> joinHtml
              (map
                (\s ->
                  let
                    isRenaming = renameId == s.id
                    isDelConfirm = confirmDelId == s.id
                    mainHtml =
                      if isRenaming then
                        "<div class=\"inline-rename\">"
                          <> "<input type=\"text\" class=\"in-text\" data-rename-input=\"" <> esc s.id <> "\" value=\"" <> esc s.name <> "\" />"
                          <> "<button class=\"btn-mini btn-mini-accent\" data-rename-ok=\"" <> esc s.id <> "\">" <> esc t.okBtn <> "</button>"
                          <> "<button class=\"btn-mini\" data-rename-cancel>" <> esc t.cancelBtn <> "</button></div>"
                      else
                        "<div class=\"lib-row-title\"><strong>" <> esc s.name <> "</strong>"
                          <> whenHtml (st.activeStockId == s.id) ("<span class=\"tag-green\">" <> esc t.projectsActiveTag <> "</span>")
                          <> "</div><div class=\"lib-row-meta muted small\">" <> esc s.summary
                          <> (if s.updatedAt /= "" then " · " <> esc (Dom.formatIsoDate s.updatedAt langStr) else "") <> "</div>"
                  in
                    "<div class=\"lib-row\" data-stk-row=\"" <> esc s.id <> "\">"
                      <> "<div class=\"lib-row-main\">" <> mainHtml <> "</div>"
                      <> "<div class=\"lib-row-actions\">"
                      <> "<button class=\"btn-mini btn-mini-accent\" data-stk-load=\"" <> esc s.id <> "\">" <> esc t.stockLoad <> "</button>"
                      <> "<button class=\"btn-mini\" data-stk-append=\"" <> esc s.id <> "\" title=\"" <> esc t.stockAppendTip <> "\">+</button>"
                      <> "<button class=\"btn-mini\" data-stk-rename=\"" <> esc s.id <> "\">" <> esc t.projectsRename <> "</button>"
                      <> "<button class=\"btn-mini " <> whenHtml isDelConfirm "btn-mini-danger" <> "\" data-stk-del=\"" <> esc s.id <> "\">"
                      <> esc (if isDelConfirm then t.projectsConfirmDelete else t.projectsDelete) <> "</button>"
                      <> "</div></div>"
                )
                savedStocks
              ) <> "</div>"
      onEl modal ".modal-box" \box -> do
        Dom.setHtml box $ joinHtml
          [ "<div class=\"modal-head\">"
          , "<h3>" <> esc t.stocksModalTitle <> " (" <> show (Array.length savedStocks) <> ")</h3>"
          , "<button class=\"btn-mini btn-mini-accent\" id=\"stk-modal-save-cur\">" <> esc t.stockSaveBtn <> "</button>"
          , "</div>"
          , listHtml
          , "<div class=\"modal-actions\" style=\"margin-top: 14px;\">"
          , "<button class=\"btn-primary\" id=\"stk-modal-close\">" <> esc t.closeBtn <> "</button>"
          , "</div>"
          ]
        onEl box "#stk-modal-close" \b -> Dom.onClick b close
        onEl box "#stk-modal-save-cur" \b -> Dom.onClick b do
          close
          openSaveStockModal env
        loadBtns <- Dom.queryAll box "[data-stk-load]"
        for_ loadBtns \b -> Dom.onClick b do
          sid <- Dom.getData b "stkLoad"
          env.loadSavedStockIntoProject sid "replace" (\_ -> close)
        appBtns <- Dom.queryAll box "[data-stk-append]"
        for_ appBtns \b -> Dom.onClick b do
          sid <- Dom.getData b "stkAppend"
          env.loadSavedStockIntoProject sid "append" (\_ -> close)
        renBtns <- Dom.queryAll box "[data-stk-rename]"
        for_ renBtns \b -> Dom.onClick b do
          sid <- Dom.getData b "stkRename"
          Ref.write sid renameRef
          Ref.write "" confirmDelRef
          renderList modal close
          onEl modal ("[data-rename-input=\"" <> sid <> "\"]") Dom.focusSelect
        onEl box "[data-rename-cancel]" \b -> Dom.onClick b do
          Ref.write "" renameRef
          renderList modal close
        okBtns <- Dom.queryAll box "[data-rename-ok]"
        for_ okBtns \b -> Dom.onClick b do
          sid <- Dom.getData b "renameOk"
          mInp <- Dom.query modal ("[data-rename-input=\"" <> sid <> "\"]")
          rawVal <- case mInp of
            Just inp -> Dom.getValue inp
            Nothing -> pure ""
          let newName = String.trim rawVal
          when (newName /= "") do
            env.api.storage.loadStock sid
              (\loaded -> do
                if loaded.found then do
                  let
                    nextPayload = case Dom.jsonParse loaded.payload of
                      Just obj -> Dom.jsonStringifyPretty (Dom.jsonSetField obj "name" newName)
                      Nothing -> loaded.payload
                  env.api.storage.saveStock { id: sid, name: newName, summary: loaded.entry.summary, payload: nextPayload }
                    (\_ -> env.api.storage.listStocks
                      (\stks -> do
                        Ref.write stks env.savedStocksRef
                        env.renderStockLibraryBar
                        Dom.showToast t.stockRenamedToast
                        Ref.write "" renameRef
                        renderList modal close
                      )
                      (\err -> do
                        Dom.showToast (t.storageErrPrefix <> " " <> err)
                        Ref.write "" renameRef
                        renderList modal close
                      )
                    )
                    (\err -> do
                      Dom.showToast (t.storageErrPrefix <> " " <> err)
                      Ref.write "" renameRef
                      renderList modal close
                    )
                else do
                  Ref.write "" renameRef
                  renderList modal close
              )
              (\err -> do
                Dom.showToast (t.storageErrPrefix <> " " <> err)
                Ref.write "" renameRef
                renderList modal close
              )
        delBtns <- Dom.queryAll box "[data-stk-del]"
        for_ delBtns \b -> Dom.onClick b do
          sid <- Dom.getData b "stkDel"
          curConfirm <- Ref.read confirmDelRef
          if curConfirm /= sid then do
            Ref.write sid confirmDelRef
            Ref.write "" renameRef
            renderList modal close
          else
            env.api.storage.deleteStock sid
              (\_ -> do
                curSt <- Ref.read env.stateRef
                when (curSt.activeStockId == sid) do
                  Ref.modify_ (\s -> s { activeStockId = "" }) env.stateRef
                  Ref.read env.stateRef >>= persistState
                env.api.storage.listStocks
                  (\stks -> do
                    Ref.write stks env.savedStocksRef
                    env.renderStockLibraryBar
                    Dom.showToast t.stockDeletedToast
                    Ref.write "" confirmDelRef
                    renderList modal close
                  )
                  (\err -> do
                    Dom.showToast (t.storageErrPrefix <> " " <> err)
                    Ref.write "" confirmDelRef
                    renderList modal close
                  )
              )
              (\err -> do
                Dom.showToast (t.storageErrPrefix <> " " <> err)
                Ref.write "" confirmDelRef
                renderList modal close
              )
  showModal "" renderList "modal-wide"

-- =============================================================================
-- 3. Apply cut plan to stock modal
-- =============================================================================

openApplyCutModal :: ModalEnv -> Effect Unit
openApplyCutModal env = do
  st <- Ref.read env.stateRef
  savedStocks <- Ref.read env.savedStocksRef
  mRes2d <- Ref.read env.lastResultRef
  mRes1d <- Ref.read env.lastResult1DRef
  let
    t = tr st.lang
    is1D = st.mode == "1d"
    usedIds :: Array String
    usedIds =
      if is1D then case mRes1d of
        Just r -> map _.stockId r.bars
        Nothing -> []
      else case mRes2d of
        Just r -> map _.stockId r.sheets
        Nothing -> []
  when (not (Array.null usedIds)) do
    let
      usedByStockId = foldl (\acc sid -> Map.insertWith (+) sid 1 acc) Map.empty usedIds
      finiteRows :: Array { label :: String, used :: Int, remaining :: Int }
      finiteRows =
        if is1D then
          Array.mapMaybe
            (\s ->
              let u = fromMaybe 0 (Map.lookup s.id usedByStockId)
              in if u > 0 && s.qty > 0 then Just { label: s.label, used: u, remaining: max 0 (s.qty - u) } else Nothing
            )
            st.stocks1d
        else
          Array.mapMaybe
            (\s ->
              let u = fromMaybe 0 (Map.lookup s.id usedByStockId)
              in if u > 0 && s.qty > 0 then Just { label: s.label, used: u, remaining: max 0 (s.qty - u) } else Nothing
            )
            st.stocks
      reusableCount =
        if is1D then case mRes1d of
          Just r -> Array.length (Array.filter (\b -> b.reusable && b.leftover > 0) r.bars)
          Nothing -> 0
        else case mRes2d of
          Just r -> foldl (\acc sh -> acc + Array.length sh.reusableOffcuts) 0 r.sheets
          Nothing -> 0
      changesHtml =
        if Array.null finiteRows then
          "<p class=\"muted small\">" <> esc t.applyCutNoFinite <> "</p>"
        else
          "<p class=\"small bold\" style=\"margin: 8px 0 4px;\">" <> esc t.applyCutDeductTitle <> " :</p><ul class=\"pro-list\">"
            <> joinHtml
              (map
                (\ch ->
                  "<li><strong>−" <> show ch.used <> "</strong> × " <> esc ch.label <> " ("
                    <> (if ch.remaining > 0 then show ch.remaining <> " " <> esc t.applyCutRemain else "<em>" <> esc t.applyCutExhausted <> "</em>")
                    <> ")</li>"
                )
                finiteRows
              ) <> "</ul>"
      libOptionsHtml =
        if Array.null savedStocks then ""
        else
          "<label class=\"modal-field\" style=\"margin-top: 10px;\"><span>" <> esc t.applyCutSaveLibLabel <> "</span>"
            <> "<select id=\"apply-cut-lib-target\"><option value=\"\">" <> esc t.applyCutSaveLibNone <> "</option>"
            <> joinHtml
              (map
                (\s ->
                  "<option value=\"" <> esc s.id <> "\" " <> whenHtml (st.activeStockId == s.id) "selected" <> ">" <> esc s.name <> "</option>"
                )
                savedStocks
              ) <> "</select></label>"
      html = joinHtml
        [ "<h3>" <> esc t.applyCutTitle <> "</h3>"
        , "<p class=\"muted small\">" <> esc t.applyCutIntro <> "</p>"
        , changesHtml
        , whenHtml (reusableCount > 0) $
            "<label class=\"chk-pill\" style=\"margin-top: 10px;\"><input type=\"checkbox\" id=\"apply-cut-add-offcuts\" checked />"
              <> "<span>" <> esc t.applyCutAddOffcuts <> " (" <> show reusableCount <> ")</span></label>"
        , libOptionsHtml
        , "<div class=\"modal-actions\" style=\"margin-top: 14px;\">"
        , "<button class=\"btn-secondary\" id=\"apply-cut-cancel\">" <> esc t.cancelBtn <> "</button>"
        , "<button class=\"btn-primary\" id=\"apply-cut-confirm\">" <> esc t.applyCutConfirm <> "</button>"
        , "</div>"
        ]
    showModal html (\modal close -> do
      onEl modal "#apply-cut-cancel" \b -> Dom.onClick b close
      onEl modal "#apply-cut-confirm" \b -> Dom.onClick b do
        mChk <- Dom.query modal "#apply-cut-add-offcuts"
        addOffcuts <- case mChk of
          Just c -> Dom.getChecked c
          Nothing -> pure false
        mSel <- Dom.query modal "#apply-cut-lib-target"
        libTargetId <- case mSel of
          Just sel -> Dom.getValue sel
          Nothing -> pure ""
        curSt <- Ref.read env.stateRef
        let offcutWord = if curSt.lang == Fr then "Chute" else "Offcut"
        let
          finishAfterSave = do
            close
            env.renderSidebar
            env.recomputeAndRenderOutput
            Dom.showToast t.applyCutDoneToast
        if is1D then case mRes1d of
          Nothing -> close
          Just r1d -> do
            let
              existingIds = Set.fromFoldable (map _.id curSt.stocks1d)
              computed = env.api.applyCutToStock1D addOffcuts offcutWord curSt.stocks1d r1d.bars
            nextStocks <- traverse
              (\s -> if Set.member s.id existingIds then pure s else do
                nid <- Dom.genUid "offcut1d"
                pure (s { id = nid }))
              computed
            Ref.modify_ (\s -> s { stocks1d = nextStocks }) env.stateRef
            env.markDirty
            curSaved <- Ref.read env.savedStocksRef
            case Array.find (\x -> x.id == libTargetId) curSaved of
              Just targetEntry | libTargetId /= "" ->
                env.api.storage.saveStock
                  { id: targetEntry.id
                  , name: targetEntry.name
                  , summary: buildStockSummary1D curSt.lang nextStocks
                  , payload: serializeStockPayload1D targetEntry.name curSt.unit nextStocks
                  }
                  (\_ -> env.api.storage.listStocks
                    (\stks -> do
                      Ref.write stks env.savedStocksRef
                      finishAfterSave
                    )
                    (\_ -> finishAfterSave)
                  )
                  (\err -> do
                    Dom.showToast (t.storageErrPrefix <> " " <> err)
                    finishAfterSave
                  )
              _ -> finishAfterSave
        else case mRes2d of
          Nothing -> close
          Just r2d -> do
            let
              existingIds = Set.fromFoldable (map _.id curSt.stocks)
              computed = env.api.applyCutToStock2D addOffcuts offcutWord curSt.stocks r2d.sheets
            nextStocks <- traverse
              (\s -> if Set.member s.id existingIds then pure s else do
                nid <- Dom.genUid "offcut"
                pure (s { id = nid }))
              computed
            Ref.modify_ (\s -> s { stocks = nextStocks }) env.stateRef
            env.markDirty
            curSaved <- Ref.read env.savedStocksRef
            case Array.find (\x -> x.id == libTargetId) curSaved of
              Just targetEntry | libTargetId /= "" ->
                env.api.storage.saveStock
                  { id: targetEntry.id
                  , name: targetEntry.name
                  , summary: buildStockSummary2D curSt.lang nextStocks
                  , payload: serializeStockPayload2D targetEntry.name curSt.unit nextStocks
                  }
                  (\_ -> env.api.storage.listStocks
                    (\stks -> do
                      Ref.write stks env.savedStocksRef
                      finishAfterSave
                    )
                    (\_ -> finishAfterSave)
                  )
                  (\err -> do
                    Dom.showToast (t.storageErrPrefix <> " " <> err)
                    finishAfterSave
                  )
              _ -> finishAfterSave
    ) ""

-- =============================================================================
-- 4. Saved projects modal
-- =============================================================================

openProjectsModal :: ModalEnv -> Effect Unit
openProjectsModal env = do
  filterRef <- Ref.new ""
  renameRef <- Ref.new ""
  confirmDelRef <- Ref.new ""
  showSaveAsRef <- Ref.new false
  let
    renderBody modal close = do
      st <- Ref.read env.stateRef
      savedProjects <- Ref.read env.savedProjectsRef
      dataDir <- Ref.read env.dataDirRef
      filterText <- Ref.read filterRef
      renameId <- Ref.read renameRef
      confirmDelId <- Ref.read confirmDelRef
      showSaveAs <- Ref.read showSaveAsRef
      let
        t = tr st.lang
        langStr = showLang st.lang
        q = String.toLower (String.trim filterText)
        filtered =
          if q == "" then savedProjects
          else Array.filter (\p -> String.contains (Pattern q) (String.toLower p.name) || String.contains (Pattern q) (String.toLower p.summary)) savedProjects
        dirBanner =
          if dataDir /= "" then
            "<p class=\"dir-banner mono small\"><strong>" <> esc t.projectsDirLabel <> "</strong> " <> esc dataDir <> "</p>"
          else
            "<p class=\"muted small\" style=\"margin: 0 0 10px;\">" <> esc t.projectsBrowserHint <> "</p>"
        saveAsBar =
          whenHtml showSaveAs $
            "<div class=\"save-as-bar\">"
              <> "<input type=\"text\" class=\"in-text\" id=\"proj-save-as-input\" value=\"" <> esc st.projectName <> " " <> esc t.copySuffix
              <> "\" placeholder=\"" <> esc t.projectsSaveAsPlaceholder <> "\" />"
              <> "<button class=\"btn-mini btn-mini-accent\" id=\"proj-save-as-ok\">" <> esc t.okBtn <> "</button>"
              <> "<button class=\"btn-mini\" id=\"proj-save-as-cancel\">" <> esc t.cancelBtn <> "</button></div>"
        listHtml =
          if Array.null filtered then
            "<p class=\"muted small empty-list-msg\">" <> esc t.projectsModalEmpty <> "</p>"
          else
            "<div class=\"lib-list\">" <> joinHtml
              (map
                (\p ->
                  let
                    isRenaming = renameId == p.id
                    isDelConfirm = confirmDelId == p.id
                    isActive = st.activeProjectId == p.id
                    mainHtml =
                      if isRenaming then
                        "<div class=\"inline-rename\">"
                          <> "<input type=\"text\" class=\"in-text\" data-proj-rename-input=\"" <> esc p.id <> "\" value=\"" <> esc p.name <> "\" />"
                          <> "<button class=\"btn-mini btn-mini-accent\" data-proj-rename-ok=\"" <> esc p.id <> "\">" <> esc t.okBtn <> "</button>"
                          <> "<button class=\"btn-mini\" data-proj-rename-cancel>" <> esc t.cancelBtn <> "</button></div>"
                      else
                        "<div class=\"lib-row-title\"><strong>" <> esc p.name <> "</strong>"
                          <> whenHtml isActive ("<span class=\"tag-green\">" <> esc t.projectsActiveTag <> "</span>")
                          <> "</div><div class=\"lib-row-meta muted small\">" <> esc p.summary
                          <> (if p.updatedAt /= "" then " · " <> esc (Dom.formatIsoDate p.updatedAt langStr) else "") <> "</div>"
                  in
                    "<div class=\"lib-row " <> whenHtml isActive "is-active" <> "\">"
                      <> "<div class=\"lib-row-main\">" <> mainHtml <> "</div>"
                      <> "<div class=\"lib-row-actions\">"
                      <> "<button class=\"btn-mini btn-mini-accent\" data-proj-open=\"" <> esc p.id <> "\">" <> esc t.projectsOpen <> "</button>"
                      <> "<button class=\"btn-mini\" data-proj-dup=\"" <> esc p.id <> "\">" <> esc t.projectsDuplicate <> "</button>"
                      <> "<button class=\"btn-mini\" data-proj-rename=\"" <> esc p.id <> "\">" <> esc t.projectsRename <> "</button>"
                      <> "<button class=\"btn-mini " <> whenHtml isDelConfirm "btn-mini-danger" <> "\" data-proj-del=\"" <> esc p.id <> "\">"
                      <> esc (if isDelConfirm then t.projectsConfirmDelete else t.projectsDelete) <> "</button>"
                      <> "</div></div>"
                )
                filtered
              ) <> "</div>"
      onEl modal ".modal-box" \box -> do
        Dom.setHtml box $ joinHtml
          [ "<div class=\"modal-head\">"
          , "<h3>" <> esc t.projectsModalTitle <> " (" <> show (Array.length savedProjects) <> ")</h3>"
          , "<div class=\"head-btns\">"
          , "<button class=\"btn-mini btn-mini-accent\" id=\"proj-modal-save-as\">" <> esc t.projectsSaveAs <> "</button>"
          , "<button class=\"btn-mini\" id=\"proj-modal-export\">" <> esc t.saveJson <> "</button>"
          , "<button class=\"btn-mini\" id=\"proj-modal-import\">" <> esc t.loadJson <> "</button>"
          , "</div></div>"
          , dirBanner
          , saveAsBar
          , whenHtml (Array.length savedProjects >= 4) $
              "<input type=\"text\" class=\"in-text proj-search-input\" id=\"proj-search-input\" value=\"" <> esc filterText
                <> "\" placeholder=\"" <> esc t.projectsSearchPlaceholder <> "\" />"
          , listHtml
          , "<div class=\"modal-actions\" style=\"margin-top: 14px;\">"
          , "<button class=\"btn-primary\" id=\"proj-modal-close\">" <> esc t.closeBtn <> "</button>"
          , "</div>"
          ]
        onEl box "#proj-modal-close" \b -> Dom.onClick b close
        onEl box "#proj-modal-export" \b -> Dom.onClick b env.exportCurrentProjectJson
        onEl box "#proj-modal-import" \b -> Dom.onClick b do
          close
          env.triggerImportJsonFile
        onEl box "#proj-modal-save-as" \b -> Dom.onClick b do
          Ref.modify_ not showSaveAsRef
          renderBody modal close
          onEl box "#proj-save-as-input" Dom.focusSelect
        onEl box "#proj-save-as-cancel" \b -> Dom.onClick b do
          Ref.write false showSaveAsRef
          renderBody modal close
        onEl box "#proj-save-as-ok" \b -> Dom.onClick b do
          mInp <- Dom.query box "#proj-save-as-input"
          rawVal <- case mInp of
            Just inp -> Dom.getValue inp
            Nothing -> pure ""
          let val = String.trim rawVal
          when (val /= "") do
            env.saveCurrentProject (Just val) \_ -> do
              Ref.write false showSaveAsRef
              renderBody modal close
        onEl box "#proj-search-input" \inp -> Dom.onInput inp \val -> do
          Ref.write val filterRef
          renderBody modal close
          onEl box "#proj-search-input" \i2 -> Dom.focusEnd i2 (String.length val)
        openBtns <- Dom.queryAll box "[data-proj-open]"
        for_ openBtns \b -> Dom.onClick b do
          pid <- Dom.getData b "projOpen"
          env.openSavedProject pid false \ok -> when ok close
        dupBtns <- Dom.queryAll box "[data-proj-dup]"
        for_ dupBtns \b -> Dom.onClick b do
          pid <- Dom.getData b "projDup"
          env.openSavedProject pid true \ok -> when ok close
        renBtns <- Dom.queryAll box "[data-proj-rename]"
        for_ renBtns \b -> Dom.onClick b do
          pid <- Dom.getData b "projRename"
          Ref.write pid renameRef
          Ref.write "" confirmDelRef
          renderBody modal close
          onEl box ("[data-proj-rename-input=\"" <> pid <> "\"]") Dom.focusSelect
        onEl box "[data-proj-rename-cancel]" \b -> Dom.onClick b do
          Ref.write "" renameRef
          renderBody modal close
        renOkBtns <- Dom.queryAll box "[data-proj-rename-ok]"
        for_ renOkBtns \b -> Dom.onClick b do
          pid <- Dom.getData b "projRenameOk"
          mInp <- Dom.query box ("[data-proj-rename-input=\"" <> pid <> "\"]")
          rawVal <- case mInp of
            Just inp -> Dom.getValue inp
            Nothing -> pure ""
          let newName = String.trim rawVal
          when (newName /= "") do
            env.api.storage.loadProject pid
              (\loaded -> do
                if loaded.found then do
                  let
                    nextPayload = case Dom.jsonParse loaded.payload of
                      Just obj -> Dom.jsonStringifyPretty (Dom.jsonSetField obj "projectName" newName)
                      Nothing -> loaded.payload
                  env.api.storage.saveProject { id: pid, name: newName, summary: loaded.entry.summary, payload: nextPayload }
                    (\_ -> do
                      curSt <- Ref.read env.stateRef
                      when (curSt.activeProjectId == pid) do
                        Ref.modify_ (\s -> s { projectName = newName }) env.stateRef
                        env.renderHeader
                      env.api.storage.listProjects
                        (\projs -> do
                          Ref.write projs env.savedProjectsRef
                          env.updateSaveButtonBadge
                          Dom.showToast t.projectsRenamedToast
                          Ref.write "" renameRef
                          renderBody modal close
                        )
                        (\err -> do
                          Dom.showToast (t.storageErrPrefix <> " " <> err)
                          Ref.write "" renameRef
                          renderBody modal close
                        )
                    )
                    (\err -> do
                      Dom.showToast (t.storageErrPrefix <> " " <> err)
                      Ref.write "" renameRef
                      renderBody modal close
                    )
                else do
                  Ref.write "" renameRef
                  renderBody modal close
              )
              (\err -> do
                Dom.showToast (t.storageErrPrefix <> " " <> err)
                Ref.write "" renameRef
                renderBody modal close
              )
        delBtns <- Dom.queryAll box "[data-proj-del]"
        for_ delBtns \b -> Dom.onClick b do
          pid <- Dom.getData b "projDel"
          curConfirm <- Ref.read confirmDelRef
          if curConfirm /= pid then do
            Ref.write pid confirmDelRef
            Ref.write "" renameRef
            renderBody modal close
          else
            env.api.storage.deleteProject pid
              (\_ -> do
                curSt <- Ref.read env.stateRef
                when (curSt.activeProjectId == pid) do
                  Ref.modify_ (\s -> s { activeProjectId = "" }) env.stateRef
                  Ref.read env.stateRef >>= persistState
                env.api.storage.listProjects
                  (\projs -> do
                    Ref.write projs env.savedProjectsRef
                    env.updateSaveButtonBadge
                    Dom.showToast t.projectsDeletedToast
                    Ref.write "" confirmDelRef
                    renderBody modal close
                  )
                  (\err -> do
                    Dom.showToast (t.storageErrPrefix <> " " <> err)
                    Ref.write "" confirmDelRef
                    renderBody modal close
                  )
              )
              (\err -> do
                Dom.showToast (t.storageErrPrefix <> " " <> err)
                Ref.write "" confirmDelRef
                renderBody modal close
              )
  showModal "" renderBody "modal-wide"

-- =============================================================================
-- 5. CSV paste import modal
-- =============================================================================

openCsvModal :: ModalEnv -> Effect Unit
openCsvModal env = do
  st <- Ref.read env.stateRef
  let
    t = tr st.lang
    is1D = st.mode == "1d"
    html = joinHtml
      [ "<h3>" <> esc t.csvModalTitle <> "</h3>"
      , "<p class=\"muted small\">" <> esc (if is1D then t.csvModalHint1D else t.csvModalHint) <> "</p>"
      , "<textarea id=\"csv-textarea\" rows=\"8\" placeholder=\"" <> esc (if is1D then t.csvPlaceholder1D else t.csvPlaceholder) <> "\"></textarea>"
      , "<p class=\"modal-err\" id=\"csv-err\"></p>"
      , "<div class=\"modal-actions\">"
      , "<button class=\"btn-secondary\" id=\"csv-cancel\">" <> esc t.csvCancel <> "</button>"
      , "<button class=\"btn-primary\" id=\"csv-confirm\">" <> esc t.csvImport <> "</button>"
      , "</div>"
      ]
  showModal html (\modal close -> do
    onEl modal "#csv-cancel" \b -> Dom.onClick b close
    onEl modal "#csv-confirm" \b -> Dom.onClick b do
      mTa <- Dom.query modal "#csv-textarea"
      raw <- case mTa of
        Just ta -> Dom.getValue ta
        Nothing -> pure ""
      curSt <- Ref.read env.stateRef
      if is1D then do
        let parsed = env.api.parseCsv1D curSt.unit (Array.length curSt.parts1d) raw
        if Array.null parsed then
          onEl modal "#csv-err" \e -> Dom.setText e t.csvEmptyWarn
        else do
          Ref.modify_ (\s -> s { parts1d = s.parts1d <> map normalizePart1D parsed }) env.stateRef
          env.markDirty
          close
          env.renderSidebar
          env.recomputeAndRenderOutput
      else do
        let parsed = env.api.parseCsv curSt.unit (Array.length curSt.parts) raw
        if Array.null parsed then
          onEl modal "#csv-err" \e -> Dom.setText e t.csvEmptyWarn
        else do
          Ref.modify_ (\s -> s { parts = s.parts <> map normalizePart2D parsed }) env.stateRef
          env.markDirty
          close
          env.renderSidebar
          env.recomputeAndRenderOutput
  ) ""

-- =============================================================================
-- 6. Desktop / Pro info modal
-- =============================================================================

openProModal :: ModalEnv -> Effect Unit
openProModal env = openProFeatureModal env "overview"

openProFeatureModal :: ModalEnv -> String -> Effect Unit
openProFeatureModal env feature = do
  st <- Ref.read env.stateRef
  let
    t = tr st.lang
    isFr = st.lang == Fr
    title = case feature of
      "multi" -> t.proFeatureMultiTitle
      "labels" -> t.proFeatureLabelsTitle
      "quote" -> t.proFeatureQuoteTitle
      _ -> t.proModalTitle
    intro = case feature of
      "multi" -> t.proFeatureMultiDesc
      "labels" -> t.proFeatureLabelsDesc
      "quote" -> t.proFeatureQuoteDesc
      _ -> t.proModalIntro
    previewHtml = case feature of
      "labels" ->
        joinHtml
          [ "<div class=\"pro-preview-card\">"
          , "<div class=\"pro-label-mock\">"
          , "<div>"
          , "<div class=\"small muted mono\">" <> (if isFr then "Panneau #1 · 2/4 · Mélaminé 18 mm" else "Sheet #1 · 2/4 · Melamine 18mm") <> "</div>"
          , "<div class=\"bold\" style=\"margin:2px 0;\">" <> (if isFr then "Côté gauche caisson" else "Cabinet Left Side") <> "</div>"
          , "<div class=\"mono bold\" style=\"font-size:13px;\">720 × 560 mm</div>"
          , "<div class=\"small muted\" style=\"margin-top:3px;\">" <> (if isFr then "Fil : → Longueur · Chants : Haut + Avant" else "Grain: → Length · Banding: Top + Front") <> "</div>"
          , "</div>"
          , "<svg width=\"66\" height=\"52\" viewBox=\"0 0 66 52\" aria-hidden=\"true\">"
          , "<rect x=\"6\" y=\"6\" width=\"54\" height=\"40\" fill=\"#f5efe4\" stroke=\"#8a8175\" stroke-width=\"1.2\" />"
          , "<line x1=\"6\" y1=\"6\" x2=\"60\" y2=\"6\" stroke=\"#c83e37\" stroke-width=\"3.5\" />"
          , "<line x1=\"60\" y1=\"6\" x2=\"60\" y2=\"46\" stroke=\"#c83e37\" stroke-width=\"3.5\" />"
          , "<line x1=\"18\" y1=\"26\" x2=\"48\" y2=\"26\" stroke=\"#6c584c\" stroke-width=\"1.2\" />"
          , "<polygon points=\"48,26 42,23 42,29\" fill=\"#6c584c\" />"
          , "</svg>"
          , "</div></div>"
          ]
      "multi" ->
        joinHtml
          [ "<div class=\"pro-preview-card\">"
          , "<table class=\"pro-quote-table\"><thead><tr><th>"
          , if isFr then "Matériau" else "Material"
          , "</th><th>Mode</th><th class=\"num\">"
          , if isFr then "Achat" else "Order"
          , "</th><th class=\"num\">"
          , if isFr then "Coût" else "Cost"
          , "</th></tr></thead><tbody>"
          , "<tr><td>" <> (if isFr then "Mélaminé blanc 18 mm" else "White Melamine 18mm") <> "</td><td>2D</td><td class=\"num\">2</td><td class=\"num\">118.00</td></tr>"
          , "<tr><td>" <> (if isFr then "Fond MDF 8 mm" else "MDF Back 8mm") <> "</td><td>2D</td><td class=\"num\">1</td><td class=\"num\">24.00</td></tr>"
          , "<tr><td>" <> (if isFr then "Tasseaux pin 45×45" else "Pine Battens 45x45") <> "</td><td>1D</td><td class=\"num\">3</td><td class=\"num\">18.00</td></tr>"
          , "</tbody></table></div>"
          ]
      "quote" ->
        joinHtml
          [ "<div class=\"pro-preview-card\">"
          , "<table class=\"pro-quote-table\"><tbody>"
          , "<tr><td>" <> (if isFr then "Panneaux & barres consommés" else "Consumed sheets & bars") <> "</td><td class=\"num\">160.00</td></tr>"
          , "<tr><td>" <> (if isFr then "Chants à plaquer (14,2 m × 1,50)" else "Edge banding (14.2m × 1.50)") <> "</td><td class=\"num\">21.30</td></tr>"
          , "<tr><td>" <> (if isFr then "Quincaillerie (6 charnières, vis)" else "Hardware (6 hinges, screws)") <> "</td><td class=\"num\">34.00</td></tr>"
          , "<tr><td class=\"bold\">" <> (if isFr then "Total projet estimé" else "Estimated project total") <> "</td><td class=\"num bold\">215.30</td></tr>"
          , "</tbody></table></div>"
          ]
      _ ->
        "<ul class=\"pro-list\">" <> joinHtml (map (\item -> "<li>" <> esc item <> "</li>") t.proItems) <> "</ul>"
    html = joinHtml
      [ "<h3>" <> esc title <> "</h3>"
      , "<p class=\"small\">" <> esc intro <> "</p>"
      , previewHtml
      , "<p class=\"pro-value-pill\">" <> esc t.proValueNote <> "</p>"
      , "<p class=\"muted small\" style=\"margin-top:8px;\">" <> esc t.proModalCta <> "</p>"
      , "<div class=\"modal-actions\" style=\"margin-top:12px;\">"
      , "<button class=\"btn-ghost\" id=\"modal-close\">" <> esc t.closeBtn <> "</button>"
      , "<button class=\"btn-secondary\" id=\"btn-download-desktop\">" <> esc t.proDownloadBtn <> "</button>"
      , "<button class=\"btn-primary\" id=\"btn-buy-pro\">" <> esc t.proBuyBtn <> "</button>"
      , "</div>"
      ]
  showModal html (\modal close -> do
    onEl modal "#modal-close" \b -> Dom.onClick b close
    onEl modal "#btn-download-desktop" \b -> Dom.onClick b (env.openExternalLink desktopReleasesUrl)
    onEl modal "#btn-buy-pro" \b -> Dom.onClick b (env.openExternalLink proCheckoutUrl)
  ) ""

-- =============================================================================
-- 7. Ko-fi Support modal (with 100% offline thank-you code dismissal)
-- =============================================================================

openSupportModal :: ModalEnv -> Effect Unit
openSupportModal env = do
  st <- Ref.read env.stateRef
  let
    t = tr st.lang
    html = joinHtml
      [ "<h3>♥ " <> esc t.supportModalTitle <> "</h3>"
      , "<p class=\"small\">" <> esc t.supportModalIntro <> "</p>"
      , "<div class=\"support-cta-row\">"
      , "<button class=\"btn-kofi\" id=\"btn-open-kofi\">♥ " <> esc t.supportOpenKofi <> "</button>"
      , "<button class=\"btn-secondary\" id=\"btn-copy-kofi\">" <> esc t.supportCopyLink <> "</button>"
      , "</div>"
      , "<p class=\"muted small\">" <> esc t.supportOfflineNote <> "</p>"
      , "<hr class=\"support-divider\" />"
      , "<p class=\"small bold\" style=\"margin:0 0 4px;\">" <> esc t.supportAlreadyTitle <> "</p>"
      , "<p class=\"muted small\" style=\"margin:0;\">" <> esc t.supportAlreadyHint <> "</p>"
      , "<div class=\"support-code-row\">"
      , "<input type=\"text\" id=\"support-code-input\" placeholder=\"" <> esc t.supportCodePlaceholder <> "\" autocomplete=\"off\" />"
      , "<button class=\"btn-secondary\" id=\"btn-unlock-support\">" <> esc t.supportUnlockBtn <> "</button>"
      , "</div>"
      , "<p class=\"modal-err\" id=\"support-code-err\"></p>"
      , "<div class=\"modal-actions\" style=\"margin-top:12px;\">"
      , "<button class=\"btn-ghost\" id=\"modal-close\">" <> esc t.closeBtn <> "</button>"
      , "</div>"
      ]
  showModal html (\modal close -> do
    onEl modal "#btn-open-kofi" \b -> Dom.onClick b (env.openExternalLink kofiUrl)
    onEl modal "#btn-copy-kofi" \b -> Dom.onClick b (Dom.copyToClipboard kofiUrl (Dom.showToast t.copiedToast))
    let
      tryUnlock = do
        mInp <- Dom.query modal "#support-code-input"
        raw <- case mInp of
          Just inp -> Dom.getValue inp
          Nothing -> pure ""
        if not (isValidSupporterCode raw) then
          onEl modal "#support-code-err" \e -> Dom.setText e t.supportCodeInvalid
        else do
          markSupporter
          close
          env.renderHeader
          Dom.showToast t.supportThankYouToast
    onEl modal "#btn-unlock-support" \b -> Dom.onClick b tryUnlock
    onEl modal "#support-code-input" \inp -> Dom.onEnterKey inp tryUnlock
    onEl modal "#modal-close" \b -> Dom.onClick b close
  ) ""

-- =============================================================================
-- 8. Manual signed updates modal (Desktop Tauri updater)
-- =============================================================================

data UpdatePhase = UpdIdle | UpdChecking | UpdUpToDate | UpdOffline | UpdAvailable | UpdInstalling | UpdError

derive instance eqUpdatePhase :: Eq UpdatePhase

openUpdatesModal :: ModalEnv -> Effect Unit
openUpdatesModal env = do
  hasUpd <- Dom.hasUpdater
  when hasUpd do
    verRef <- Ref.new "..."
    phaseRef <- Ref.new UpdIdle
    statusRef <- Ref.new (Nothing :: Maybe UpdateCheckResult)
    errRef <- Ref.new ""
    let
      renderBody modal close = do
        st <- Ref.read env.stateRef
        installedVer <- Ref.read verRef
        phase <- Ref.read phaseRef
        mStatus <- Ref.read statusRef
        errText <- Ref.read errRef
        let
          t = tr st.lang
          stateHtml = case phase of
            UpdIdle -> ""
            UpdChecking -> "<p class=\"small muted\">" <> esc t.updatesChecking <> "</p>"
            UpdUpToDate -> "<div class=\"update-box update-ok\"><strong>✓ " <> esc t.updatesUpToDate <> " (v" <> esc installedVer <> ")</strong></div>"
            UpdOffline -> "<div class=\"update-box update-muted\">" <> esc t.updatesOffline <> "</div>"
            UpdAvailable -> case mStatus of
              Just sd ->
                "<div class=\"update-box update-avail\"><strong>" <> esc t.updatesAvailablePrefix <> " v" <> esc sd.version <> "</strong>"
                  <> whenHtml (sd.body /= "") ("<pre class=\"summary-pre\" style=\"margin:8px 0 0;max-height:160px;overflow:auto;\">" <> esc sd.body <> "</pre>")
                  <> "</div>"
              Nothing -> ""
            UpdInstalling -> "<div class=\"update-box update-avail\"><strong>" <> esc t.updatesInstalling <> "</strong></div>"
            UpdError -> "<div class=\"update-box update-err\">" <> esc t.updatesInstallErrPrefix <> " " <> esc errText <> "</div>"
          actionBtn =
            if phase == UpdAvailable then
              "<button class=\"btn-primary\" id=\"btn-upd-install\">" <> esc t.updatesInstallBtn <> "</button>"
            else
              "<button class=\"btn-primary\" id=\"btn-upd-check\" " <> whenHtml (phase == UpdChecking || phase == UpdInstalling) "disabled" <> ">"
                <> esc t.updatesCheckBtn <> "</button>"
        onEl modal ".modal-box" \box -> do
          Dom.setHtml box $ joinHtml
            [ "<h3>" <> esc t.updatesModalTitle <> "</h3>"
            , "<p class=\"muted small\">" <> esc t.updatesModalIntro <> "</p>"
            , "<p class=\"small\"><strong>" <> esc t.updatesInstalledLabel <> "</strong> <span class=\"mono\">v" <> esc installedVer <> "</span></p>"
            , stateHtml
            , "<p class=\"muted small\" style=\"margin-top:10px;\">" <> esc t.updatesManualHint
                <> " <span class=\"mono\">" <> esc desktopReleasesUrl <> "</span>"
                <> "<button class=\"btn-mini\" id=\"btn-upd-copy-url\" style=\"margin-left:6px;\">" <> esc t.updatesCopyLink <> "</button></p>"
            , "<div class=\"modal-actions\" style=\"margin-top:14px;\">"
            , "<button class=\"btn-secondary\" id=\"btn-upd-close\" " <> whenHtml (phase == UpdInstalling) "disabled" <> ">" <> esc t.closeBtn <> "</button>"
            , actionBtn
            , "</div>"
            ]
          onEl box "#btn-upd-close" \b -> Dom.onClick b close
          onEl box "#btn-upd-copy-url" \b -> Dom.onClick b (Dom.copyToClipboard desktopReleasesUrl (Dom.showToast t.copiedToast))
          onEl box "#btn-upd-check" \b -> Dom.onClick b do
            Ref.write UpdChecking phaseRef
            Ref.write "" errRef
            renderBody modal close
            Dom.updaterCheck
              (\res -> do
                Ref.write (Just res) statusRef
                when (res.currentVersion /= "") (Ref.write res.currentVersion verRef)
                if res.available then Ref.write UpdAvailable phaseRef
                else if res.offline then Ref.write UpdOffline phaseRef
                else Ref.write UpdUpToDate phaseRef
                renderBody modal close
              )
              (\err -> do
                Ref.write UpdOffline phaseRef
                Ref.write err errRef
                renderBody modal close
              )
          onEl box "#btn-upd-install" \b -> Dom.onClick b do
            Ref.write UpdInstalling phaseRef
            Ref.write "" errRef
            renderBody modal close
            Dom.updaterInstall \err -> do
              Ref.write UpdError phaseRef
              Ref.write err errRef
              renderBody modal close
    showModal "" (\modal close -> do
      renderBody modal close
      Dom.updaterGetVersion \v -> do
        Ref.write v verRef
        hid <- Dom.getHidden modal
        when (not hid) (renderBody modal close)
    ) ""

-- =============================================================================
-- 9. Workshop feedback modal
-- =============================================================================

openFeedbackModal :: ModalEnv -> Effect Unit
openFeedbackModal env = do
  st <- Ref.read env.stateRef
  mRes2d <- Ref.read env.lastResultRef
  mRes1d <- Ref.read env.lastResult1DRef
  let
    t = tr st.lang
    summaryText =
      if st.mode == "1d" then case mRes1d of
        Just r ->
          let m = r.metrics
          in st.projectName <> " (1D, " <> st.unit <> "): " <> show m.barsUsed <> " bars, " <> m.efficiencyText
               <> " yield, " <> show m.totalPartsPlaced <> "/" <> show m.totalPartsRequested <> " parts, "
               <> show m.totalCutCount <> " cuts (" <> r.strategy <> ")."
        Nothing -> st.projectName
      else case mRes2d of
        Just r ->
          let m = r.metrics
          in st.projectName <> " (2D, " <> st.unit <> "): " <> show m.sheetsUsed <> " sheets, " <> m.efficiencyText
               <> " yield, " <> show m.totalPartsPlaced <> "/" <> show m.totalPartsRequested <> " parts, "
               <> show m.totalCutCount <> " cuts (" <> r.strategy <> ")."
        Nothing -> st.projectName
    html = joinHtml
      [ "<h3>" <> esc t.feedbackModalTitle <> "</h3>"
      , "<p class=\"small\">" <> esc t.feedbackModalBody <> "</p>"
      , "<pre class=\"summary-pre mono\">" <> esc summaryText <> "</pre>"
      , "<div class=\"modal-actions\">"
      , "<button class=\"btn-secondary\" id=\"btn-copy-summary\">" <> esc t.copySummaryBtn <> "</button>"
      , "<button class=\"btn-primary\" id=\"modal-close\">" <> esc t.closeBtn <> "</button>"
      , "</div>"
      ]
  showModal html (\modal close -> do
    onEl modal "#btn-copy-summary" \b -> Dom.onClick b (Dom.copyToClipboard summaryText (Dom.showToast t.copiedToast))
    onEl modal "#modal-close" \b -> Dom.onClick b close
  ) ""
