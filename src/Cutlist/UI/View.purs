-- | Pure HTML view renderers for CutList (header, stock library bar, 2D & 1D sidebars, 2D & 1D output panes).
module Cutlist.UI.View
  ( HeaderViewProps
  , renderHeaderHtml
  , renderProTeaserBarHtml
  , renderStockLibraryBarHtml
  , renderSidebar1DHtml
  , renderSidebar2DHtml
  , renderOutput1DHtml
  , renderOutput2DHtml
  ) where

import Prelude

import Cutlist.Engine
  ( JsBarResult1D
  , JsCutStep
  , JsCutStep1D
  , JsOffcut
  , JsPart
  , JsPart1D
  , JsPlaced1D
  , JsPlacedPart
  , JsPlan1DResult
  , JsPlanResult
  , JsPreset
  , JsPreset1D
  , JsSheetResult
  , JsStock
  , JsStock1D
  , StorageEntry
  )
import Cutlist.UI.Dom as Dom
import Cutlist.UI.I18n
  ( Lang(..)
  , cutKindLabel
  , cutStepBadge
  , esc
  , grainVisual
  , tr
  , translateReason
  , unitSuffixFor
  )
import Cutlist.UI.State (AppApi, AppState, LicenseInfo, normalizeGrain)
import Data.Array as Array
import Data.Map as Map
import Data.Maybe (Maybe(..), fromMaybe, isJust, isNothing)
import Data.String as String

joinHtml :: Array String -> String
joinHtml = String.joinWith ""

whenHtml :: Boolean -> String -> String
whenHtml true s = s
whenHtml false _ = ""

type HeaderViewProps =
  { isDesktop :: Boolean
  , hasUpdater :: Boolean
  , supporter :: Boolean
  , proLicense :: Maybe LicenseInfo
  , presets :: Array JsPreset
  , presets1d :: Array JsPreset1D
  , savedProjectsCount :: Int
  , state :: AppState
  }

renderHeaderHtml :: HeaderViewProps -> String
renderHeaderHtml p =
  let
    st = p.state
    t = tr st.lang
    presetButtons =
      if st.mode == "1d" then
        joinHtml $ map
          (\pr ->
            "<button class=\"chip-btn\" data-preset=\"" <> esc pr.id
              <> "\" title=\"" <> esc (if st.lang == Fr then pr.descFr else pr.descEn) <> "\">"
              <> esc (if st.lang == Fr then pr.nameFr else pr.nameEn) <> "</button>"
          )
          p.presets1d
      else
        joinHtml $ map
          (\pr ->
            "<button class=\"chip-btn\" data-preset=\"" <> esc pr.id
              <> "\" title=\"" <> esc (if st.lang == Fr then pr.descFr else pr.descEn) <> "\">"
              <> esc (if st.lang == Fr then pr.nameFr else pr.nameEn) <> "</button>"
          )
          p.presets
    badgeText = if p.isDesktop then t.desktopBadge else t.noAccount
    extraBtn =
      if p.isDesktop && p.hasUpdater then
        "<button class=\"btn-ghost\" id=\"btn-updates\">" <> esc t.updatesBtn <> "</button>"
      else if p.isDesktop then
        ""
      else
        "<button class=\"btn-pro\" id=\"btn-pro\">" <> esc t.proBtn <> "</button>"
    proLicBtn = case p.proLicense of
      Nothing -> ""
      Just lic ->
        if lic.licensed then
          "<button class=\"btn-pro-lic is-licensed\" id=\"btn-pro-license\" title=\""
            <> esc (t.proLicensedTipPrefix <> " " <> lic.email) <> "\">✓ " <> esc t.proLicensedBadge <> "</button>"
        else
          "<button class=\"btn-pro-lic is-trial\" id=\"btn-pro-license\" title=\""
            <> esc t.proTrialTip <> "\">" <> esc t.proTrialBadge <> "</button>"
    supportBtn =
      if p.supporter || isJust p.proLicense then ""
      else "<button class=\"btn-support\" id=\"btn-support\" title=\"" <> esc t.supportBtnTip <> "\">♥ " <> esc t.supportBtn <> "</button>"
  in
    joinHtml
      [ "<div class=\"header-left\">"
      , "<div class=\"brand\">"
      , "<img class=\"brand-logo\" src=\"./icon.svg\" alt=\"\" aria-hidden=\"true\" width=\"38\" height=\"38\" />"
      , "<div>"
      , "<div class=\"brand-row\">"
      , "<h1>CutList</h1>"
      , "<div class=\"mode-switch\" role=\"group\" aria-label=\"Optimization mode\">"
      , "<button class=\"" <> whenHtml (st.mode == "2d") "active" <> "\" data-mode=\"2d\">" <> esc t.mode2d <> "</button>"
      , "<button class=\"" <> whenHtml (st.mode == "1d") "active" <> "\" data-mode=\"1d\">" <> esc t.mode1d <> "</button>"
      , "</div>"
      , "<input class=\"project-name-input\" id=\"project-name-input\" type=\"text\" value=\"" <> esc st.projectName
          <> "\" placeholder=\"" <> esc t.projectPlaceholder <> "\" aria-label=\"" <> esc t.projectPlaceholder <> "\" />"
      , "</div>"
      , "<p class=\"brand-sub\">" <> esc t.subtitle <> " · <span class=\"badge-soft\">" <> esc badgeText <> "</span></p>"
      , "</div>"
      , "</div>"
      , "</div>"
      , "<div class=\"header-right\">"
      , "<div class=\"preset-group\">"
      , "<button class=\"chip-btn chip-new\" id=\"btn-new-project\">+ " <> esc t.newProject <> "</button>"
      , "<span class=\"group-label\">" <> esc t.presets <> ":</span>"
      , presetButtons
      , "</div>"
      , "<div class=\"segmented\" role=\"group\" aria-label=\"Unit system\">"
      , "<button class=\"" <> whenHtml (st.unit == "metric") "active" <> "\" data-unit=\"metric\">mm</button>"
      , "<button class=\"" <> whenHtml (st.unit == "cm") "active" <> "\" data-unit=\"cm\">cm</button>"
      , "<button class=\"" <> whenHtml (st.unit == "imperial") "active" <> "\" data-unit=\"imperial\">in</button>"
      , "</div>"
      , "<div class=\"segmented\" role=\"group\" aria-label=\"Language\">"
      , "<button class=\"" <> whenHtml (st.lang == En) "active" <> "\" data-lang=\"en\">EN</button>"
      , "<button class=\"" <> whenHtml (st.lang == Fr) "active" <> "\" data-lang=\"fr\">FR</button>"
      , "</div>"
      , "<div class=\"header-actions\">"
      , "<button class=\"btn-secondary " <> whenHtml st.dirty "is-dirty" <> "\" id=\"btn-save-project\" title=\"Ctrl/Cmd+S\">"
          <> esc t.saveProject <> whenHtml st.dirty " •" <> "</button>"
      , "<button class=\"btn-secondary\" id=\"btn-open-projects\">" <> esc t.projectsBtn <> " (" <> show p.savedProjectsCount <> ")</button>"
      , "<button class=\"btn-primary\" id=\"btn-export-pdf\">" <> esc t.exportPdf <> "</button>"
      , "<button class=\"btn-secondary\" id=\"btn-print\">" <> esc t.printBtn <> "</button>"
      , "<button class=\"btn-ghost\" id=\"btn-feedback\">" <> esc t.feedbackBtn <> "</button>"
      , extraBtn
      , proLicBtn
      , supportBtn
      , "<input type=\"file\" id=\"input-load-json\" accept=\".json,application/json\" hidden />"
      , "</div>"
      , "</div>"
      ]

renderProTeaserBarHtml :: AppState -> String
renderProTeaserBarHtml st =
  let t = tr st.lang
  in joinHtml
    [ "<div class=\"pro-teaser-bar\">"
    , "<button class=\"btn-pro-teaser\" id=\"btn-pro-add-material\" title=\"" <> esc t.proMultiMatHint <> "\">"
    , "<span>" <> esc t.proMultiMatBtn <> "</span>"
    , "<span class=\"pro-tag\">Pro</span>"
    , "</button>"
    , "</div>"
    ]

renderStockLibraryBarHtml :: AppState -> Array StorageEntry -> String
renderStockLibraryBarHtml st savedStocks =
  let
    t = tr st.lang
    n = Array.length savedStocks
    dis = whenHtml (n == 0) "disabled"
    optionsHtml =
      if n == 0 then
        "<option value=\"\">" <> esc t.stockLibEmpty <> "</option>"
      else
        "<option value=\"\">" <> esc t.stockLibPlaceholder <> " (" <> show n <> ")</option>"
          <> joinHtml
            (map
              (\s ->
                "<option value=\"" <> esc s.id <> "\" " <> whenHtml (st.activeStockId == s.id) "selected" <> ">"
                  <> esc s.name
                  <> (if s.summary /= "" then " (" <> esc s.summary <> ")" else "")
                  <> "</option>"
              )
              savedStocks
            )
  in
    joinHtml
      [ "<div class=\"stock-lib-row\">"
      , "<select class=\"stock-lib-select\" id=\"stock-lib-select\" " <> dis <> ">" <> optionsHtml <> "</select>"
      , "<button class=\"btn-mini\" id=\"btn-stock-load\" title=\"" <> esc t.stockLoadTip <> "\" " <> dis <> ">" <> esc t.stockLoad <> "</button>"
      , "<button class=\"btn-mini\" id=\"btn-stock-append\" title=\"" <> esc t.stockAppendTip <> "\" " <> dis <> ">+</button>"
      , "</div>"
      , "<div class=\"stock-lib-actions\">"
      , "<button class=\"btn-mini btn-mini-accent\" id=\"btn-stock-save\">" <> esc t.stockSaveBtn <> "</button>"
      , "<button class=\"btn-mini\" id=\"btn-stock-reset\" title=\"" <> esc t.stockResetTip <> "\">" <> esc t.stockResetBtn <> "</button>"
      , "<button class=\"btn-mini\" id=\"btn-stock-manage\">" <> esc t.stockManageBtn <> " (" <> show n <> ")</button>"
      , "</div>"
      ]

renderSidebar1DHtml :: (String -> Int -> String) -> AppState -> String
renderSidebar1DHtml fmtBare st =
  let
    t = tr st.lang
    unitSuffix = unitSuffixFor st.unit
    fBare d = fmtBare st.unit d
    renderStockRow :: Int -> JsStock1D -> String
    renderStockRow idx s =
      joinHtml
        [ "<tr data-stock1d-idx=\"" <> show idx <> "\" class=\"" <> whenHtml s.isOffcut "row-offcut" <> "\">"
        , "<td><input class=\"in-text\" type=\"text\" data-sf1d=\"label\" value=\"" <> esc s.label <> "\" /></td>"
        , "<td><input class=\"in-dim\" type=\"text\" data-sf1d=\"length\" value=\"" <> esc (fBare s.length) <> "\" title=\"" <> esc t.mathTip <> "\" /></td>"
        , "<td><input class=\"in-qty\" type=\"number\" min=\"0\" data-sf1d=\"qty\" value=\"" <> (if s.qty > 0 then show s.qty else "")
            <> "\" placeholder=\"" <> esc t.unlimited <> "\" title=\"" <> esc t.qtyTip <> "\" /></td>"
        , "<td><input class=\"in-cost\" type=\"number\" min=\"0\" step=\"0.5\" data-sf1d=\"cost\" value=\"" <> show s.cost <> "\" /></td>"
        , "<td class=\"cell-actions\">"
        , "<button class=\"icon-toggle " <> whenHtml s.isOffcut "on-green" <> "\" data-s1dtoggle=\"isOffcut\" title=\"" <> esc t.offcutTip <> "\">♻</button>"
        , "<button class=\"icon-del\" data-s1ddel=\"" <> show idx <> "\" title=\"" <> esc t.delTip <> "\">×</button>"
        , "</td></tr>"
        ]
    renderPartRow :: Int -> JsPart1D -> String
    renderPartRow idx p =
      joinHtml
        [ "<tr data-part1d-idx=\"" <> show idx <> "\">"
        , "<td><input class=\"in-text\" type=\"text\" data-pf1d=\"label\" value=\"" <> esc p.label <> "\" /></td>"
        , "<td><input class=\"in-dim\" type=\"text\" data-pf1d=\"length\" value=\"" <> esc (fBare p.length) <> "\" title=\"" <> esc t.mathTip <> "\" /></td>"
        , "<td><input class=\"in-qty\" type=\"number\" min=\"1\" data-pf1d=\"qty\" value=\"" <> show p.qty <> "\" /></td>"
        , "<td class=\"cell-actions\">"
        , "<button class=\"icon-dup\" data-p1ddup=\"" <> show idx <> "\" title=\"" <> esc t.dupTip <> "\">⧉</button>"
        , "<button class=\"icon-del\" data-p1ddel=\"" <> show idx <> "\" title=\"" <> esc t.delTip <> "\">×</button>"
        , "</td></tr>"
        ]
    stockRows = joinHtml (Array.mapWithIndex renderStockRow st.stocks1d)
    partRows = joinHtml (Array.mapWithIndex renderPartRow st.parts1d)
  in
    joinHtml
      [ "<div class=\"pro-materials-host\" id=\"pro-materials-host\"></div>"
      , "<section class=\"panel-card\">"
      , "<div class=\"card-head\"><h2>" <> esc t.shopSettings1D <> "</h2></div>"
      , "<div class=\"settings-grid\">"
      , "<label><span>" <> esc t.kerf <> " (" <> unitSuffix <> ")</span>"
      , "<input class=\"in-dim\" type=\"text\" id=\"set1d-kerf\" value=\"" <> esc (fBare st.settings1d.kerf) <> "\" /></label>"
      , "<label><span>" <> esc t.trim1d <> " (" <> unitSuffix <> ")</span>"
      , "<input class=\"in-dim\" type=\"text\" id=\"set1d-trim\" value=\"" <> esc (fBare st.settings1d.trim) <> "\" /></label>"
      , "<label title=\"" <> esc t.minOffcut1dTip <> "\"><span>" <> esc t.minOffcut <> " (" <> unitSuffix <> ")</span>"
      , "<input class=\"in-dim\" type=\"text\" id=\"set1d-min-offcut\" value=\"" <> esc (fBare st.settings1d.minOffcutDim)
          <> "\" title=\"" <> esc t.minOffcut1dTip <> "\" /></label>"
      , "</div></section>"
      , "<section class=\"panel-card\">"
      , "<div class=\"card-head\"><h2>" <> esc t.stockTitle1D <> "</h2>"
      , "<div class=\"head-btns\">"
      , "<button class=\"btn-mini\" id=\"btn-add-bar1d\">" <> esc t.addBar1D <> "</button>"
      , "<button class=\"btn-mini btn-mini-green\" id=\"btn-add-offcut1d\">" <> esc t.addOffcut <> "</button>"
      , "</div></div>"
      , "<div class=\"stock-lib-bar\" id=\"stock-lib-bar\"></div>"
      , "<div class=\"table-wrap\"><table class=\"edit-table\"><thead><tr>"
      , "<th>" <> esc t.colName <> "</th><th>" <> esc t.colLen <> "</th><th>" <> esc t.colQty
          <> "</th><th>" <> esc t.colPrice <> "</th><th>" <> esc t.colFlags <> "</th>"
      , "</tr></thead><tbody>" <> stockRows <> "</tbody></table></div></section>"
      , "<section class=\"panel-card\">"
      , "<div class=\"card-head\"><h2>" <> esc t.partsTitle1D <> "</h2>"
      , "<div class=\"head-btns\">"
      , "<button class=\"btn-mini\" id=\"btn-paste-csv\">" <> esc t.pasteCsv <> "</button>"
      , "<button class=\"btn-mini btn-mini-accent\" id=\"btn-add-part1d\">" <> esc t.addPart <> "</button>"
      , "</div></div>"
      , "<div class=\"table-wrap\"><table class=\"edit-table\"><thead><tr>"
      , "<th>" <> esc t.colName <> "</th><th>" <> esc t.colLen <> "</th><th>" <> esc t.colQty <> "</th><th>" <> esc t.colFlags <> "</th>"
      , "</tr></thead><tbody>" <> partRows <> "</tbody></table></div></section>"
      ]

renderSidebar2DHtml :: (String -> Int -> String) -> AppState -> String
renderSidebar2DHtml fmtBare st =
  let
    t = tr st.lang
    unitSuffix = unitSuffixFor st.unit
    fBare d = fmtBare st.unit d
    renderStockRow :: Int -> JsStock -> String
    renderStockRow idx s =
      joinHtml
        [ "<tr data-stock-idx=\"" <> show idx <> "\" class=\"" <> whenHtml s.isOffcut "row-offcut" <> "\">"
        , "<td><input class=\"in-text\" type=\"text\" data-sf=\"label\" value=\"" <> esc s.label <> "\" /></td>"
        , "<td><input class=\"in-dim\" type=\"text\" data-sf=\"length\" value=\"" <> esc (fBare s.length) <> "\" title=\"" <> esc t.mathTip <> "\" /></td>"
        , "<td><input class=\"in-dim\" type=\"text\" data-sf=\"width\" value=\"" <> esc (fBare s.width) <> "\" title=\"" <> esc t.mathTip <> "\" /></td>"
        , "<td><input class=\"in-qty\" type=\"number\" min=\"0\" data-sf=\"qty\" value=\"" <> (if s.qty > 0 then show s.qty else "")
            <> "\" placeholder=\"" <> esc t.unlimited <> "\" title=\"" <> esc t.qtyTip <> "\" /></td>"
        , "<td><input class=\"in-cost\" type=\"number\" min=\"0\" step=\"0.5\" data-sf=\"cost\" value=\"" <> show s.cost <> "\" /></td>"
        , "<td class=\"cell-actions\">"
        , "<button class=\"icon-toggle " <> whenHtml s.hasGrain "on" <> "\" data-stoggle=\"hasGrain\" title=\"" <> esc t.grainTip <> "\">▤</button>"
        , "<button class=\"icon-toggle " <> whenHtml s.isOffcut "on-green" <> "\" data-stoggle=\"isOffcut\" title=\"" <> esc t.offcutTip <> "\">♻</button>"
        , "<button class=\"icon-del\" data-sdel=\"" <> show idx <> "\" title=\"" <> esc t.delTip <> "\">×</button>"
        , "</td></tr>"
        ]
    renderPartRow :: Int -> JsPart -> String
    renderPartRow idx p =
      let
        g = normalizeGrain p.grain p.canRotate
        gv = grainVisual st.lang g
      in
        joinHtml
          [ "<tr data-part-idx=\"" <> show idx <> "\">"
          , "<td><input class=\"in-text\" type=\"text\" data-pf=\"label\" value=\"" <> esc p.label <> "\" /></td>"
          , "<td><input class=\"in-dim\" type=\"text\" data-pf=\"length\" value=\"" <> esc (fBare p.length) <> "\" title=\"" <> esc t.mathTip <> "\" /></td>"
          , "<td><input class=\"in-dim\" type=\"text\" data-pf=\"width\" value=\"" <> esc (fBare p.width) <> "\" title=\"" <> esc t.mathTip <> "\" /></td>"
          , "<td><input class=\"in-qty\" type=\"number\" min=\"1\" data-pf=\"qty\" value=\"" <> show p.qty <> "\" /></td>"
          , "<td><button class=\"" <> gv.cls <> "\" data-pgrain=\"" <> show idx <> "\" title=\"" <> esc gv.tip <> "\">" <> esc gv.label <> "</button></td>"
          , "<td class=\"cell-banding\"><div class=\"band-box\" title=\"" <> esc t.colBanding <> "\">"
          , "<button class=\"band-edge band-top " <> whenHtml p.banding.top "on" <> "\" data-band=\"top\" aria-label=\"Top edge\"></button>"
          , "<button class=\"band-edge band-right " <> whenHtml p.banding.right "on" <> "\" data-band=\"right\" aria-label=\"Right edge\"></button>"
          , "<button class=\"band-edge band-bottom " <> whenHtml p.banding.bottom "on" <> "\" data-band=\"bottom\" aria-label=\"Bottom edge\"></button>"
          , "<button class=\"band-edge band-left " <> whenHtml p.banding.left "on" <> "\" data-band=\"left\" aria-label=\"Left edge\"></button>"
          , "</div></td>"
          , "<td class=\"cell-actions\">"
          , "<button class=\"icon-dup\" data-pdup=\"" <> show idx <> "\" title=\"" <> esc t.dupTip <> "\">⧉</button>"
          , "<button class=\"icon-del\" data-pdel=\"" <> show idx <> "\" title=\"" <> esc t.delTip <> "\">×</button>"
          , "</td></tr>"
          ]
    stockRows = joinHtml (Array.mapWithIndex renderStockRow st.stocks)
    partRows = joinHtml (Array.mapWithIndex renderPartRow st.parts)
  in
    joinHtml
      [ "<div class=\"pro-materials-host\" id=\"pro-materials-host\"></div>"
      , "<section class=\"panel-card\">"
      , "<div class=\"card-head\"><h2>" <> esc t.shopSettings <> "</h2></div>"
      , "<div class=\"settings-grid\">"
      , "<label><span>" <> esc t.kerf <> " (" <> unitSuffix <> ")</span>"
      , "<input class=\"in-dim\" type=\"text\" id=\"set-kerf\" value=\"" <> esc (fBare st.settings.kerf) <> "\" /></label>"
      , "<label><span>" <> esc t.trim <> " (" <> unitSuffix <> ")</span>"
      , "<input class=\"in-dim\" type=\"text\" id=\"set-trim\" value=\"" <> esc (fBare st.settings.trim) <> "\" /></label>"
      , "<label title=\"" <> esc t.minOffcutTip <> "\"><span>" <> esc t.minOffcut <> " (" <> unitSuffix <> ")</span>"
      , "<input class=\"in-dim\" type=\"text\" id=\"set-min-offcut\" value=\"" <> esc (fBare st.settings.minOffcutDim) <> "\" title=\"" <> esc t.minOffcutTip <> "\" /></label>"
      , "<label><span>" <> esc t.priority <> "</span>"
      , "<select id=\"set-priority\">"
      , "<option value=\"waste\" " <> whenHtml (not st.settings.prioritizeCutSimplicity) "selected" <> ">" <> esc t.minWaste <> "</option>"
      , "<option value=\"cuts\" " <> whenHtml st.settings.prioritizeCutSimplicity "selected" <> ">" <> esc t.simplerCuts <> "</option>"
      , "</select></label>"
      , "</div></section>"
      , "<section class=\"panel-card\">"
      , "<div class=\"card-head\"><h2>" <> esc t.stockTitle <> "</h2>"
      , "<div class=\"head-btns\">"
      , "<button class=\"btn-mini\" id=\"btn-add-sheet\">" <> esc t.addSheet <> "</button>"
      , "<button class=\"btn-mini btn-mini-green\" id=\"btn-add-offcut\">" <> esc t.addOffcut <> "</button>"
      , "</div></div>"
      , "<div class=\"stock-lib-bar\" id=\"stock-lib-bar\"></div>"
      , "<div class=\"table-wrap\"><table class=\"edit-table\"><thead><tr>"
      , "<th>" <> esc t.colName <> "</th><th>" <> esc t.colLen <> "</th><th>" <> esc t.colWid
          <> "</th><th>" <> esc t.colQty <> "</th><th>" <> esc t.colPrice <> "</th><th>" <> esc t.colFlags <> "</th>"
      , "</tr></thead><tbody>" <> stockRows <> "</tbody></table></div></section>"
      , "<section class=\"panel-card\">"
      , "<div class=\"card-head\"><h2>" <> esc t.partsTitle <> "</h2>"
      , "<div class=\"head-btns\">"
      , "<button class=\"btn-mini\" id=\"btn-paste-csv\">" <> esc t.pasteCsv <> "</button>"
      , "<button class=\"btn-mini btn-mini-accent\" id=\"btn-add-part\">" <> esc t.addPart <> "</button>"
      , "</div></div>"
      , "<div class=\"table-wrap\"><table class=\"edit-table\"><thead><tr>"
      , "<th>" <> esc t.colName <> "</th><th>" <> esc t.colLen <> "</th><th>" <> esc t.colWid
          <> "</th><th>" <> esc t.colQty <> "</th><th>" <> esc t.colGrain
          <> "</th><th>" <> esc t.colBanding <> "</th><th>" <> esc t.colFlags <> "</th>"
      , "</tr></thead><tbody>" <> partRows <> "</tbody></table></div></section>"
      ]

renderOutput1DHtml :: { api :: AppApi, state :: AppState, result :: JsPlan1DResult, solveMs :: Number } -> String
renderOutput1DHtml p =
  let
    st = p.state
    res = p.result
    m = res.metrics
    t = tr st.lang
    effClass =
      if m.efficiencyPct >= 80.0 then "kpi-good"
      else if m.efficiencyPct >= 60.0 then "kpi-warn"
      else "kpi-low"
    barsDetail =
      if m.offcutsUsed > 0 then
        show m.freshBarsUsed <> " " <> t.freshLabel <> " + " <> show m.offcutsUsed <> " " <> t.offcutLabel
      else
        show m.totalPartsPlaced <> "/" <> show m.totalPartsRequested <> " " <> t.partsCount
    unplacedBanner =
      if Array.null res.unplaced then ""
      else
        joinHtml
          [ "<div class=\"alert-banner\"><strong>" <> esc t.unplacedTitle <> " (" <> show m.totalPartsUnplaced <> ") :</strong><ul>"
          , joinHtml $ map
              (\u ->
                "<li><b>" <> esc u.label <> "</b> (" <> show u.qty <> " × " <> esc (p.api.formatDim st.unit u.length)
                  <> ") : " <> esc (translateReason st.lang u.reason) <> "</li>"
              )
              res.unplaced
          , "</ul></div>"
          ]
    renderBarCut :: JsCutStep1D -> String
    renderBarCut c =
      let
        badge = if c.isTrim then (if st.lang == Fr then "D" else "T") <> show c.seqNum else "#" <> show c.seqNum
        kind =
          if c.isTrim then
            if c.seqNum == 1 then t.cutTrimStart1D else t.cutTrimEnd1D
          else
            c.label
      in
        "<tr class=\"" <> whenHtml c.isTrim "cut-step-trim" <> "\">"
          <> "<td class=\"mono\">" <> esc badge <> "</td>"
          <> "<td><span class=\"cut-pill " <> (if c.isTrim then "pill-trim" else "pill-v") <> "\">" <> esc kind <> "</span></td>"
          <> "<td class=\"mono bold\">" <> esc c.measureText <> "</td>"
          <> "<td class=\"mono muted\">" <> esc c.positionText <> "</td></tr>"
    renderBarPart :: JsPlaced1D -> String
    renderBarPart pp =
      "<span class=\"part-pill\">" <> esc pp.label <> " <span class=\"mono\">" <> esc pp.dimText <> "</span></span>"
    renderBar :: JsBarResult1D -> String
    renderBar b =
      let
        tab = fromMaybe "cuts" (Map.lookup b.barIndex st.activeTabs1d)
      in
        joinHtml
          [ "<article class=\"sheet-card\" data-bar1d-card=\"" <> show b.barIndex <> "\">"
          , "<div class=\"sheet-head\"><div class=\"sheet-title\">"
          , "<span class=\"sheet-num\">" <> esc t.barLabel <> " #" <> show b.barIndex <> "</span>"
          , "<h3>" <> esc b.stockLabel <> "</h3>"
          , "<span class=\"mono muted\">" <> esc b.dimText <> "</span>"
          , whenHtml b.isOffcut ("<span class=\"tag-green\">" <> esc t.offcutBadge <> "</span>")
          , "</div><div class=\"sheet-meta\">"
          , "<span class=\"eff-badge\">" <> esc b.efficiencyText <> "</span>"
          , "<span class=\"muted small\">" <> show b.partCount <> " " <> esc t.partsCount <> " · " <> show b.cutCount <> " " <> esc t.cutsCount <> "</span>"
          , whenHtml (b.reusable && b.leftover > 0)
              ("<button class=\"btn-mini btn-mini-green no-print\" data-save-offcut1d=\"" <> show b.barIndex <> "\">"
                <> esc t.addOffcut1DBtn <> " (" <> esc b.leftoverText <> ")</button>")
          , "</div></div>"
          , "<div class=\"svg-stage\">" <> b.svg <> "</div>"
          , "<div class=\"sheet-details\">"
          , "<div class=\"detail-tabs no-print\">"
          , "<button class=\"" <> whenHtml (tab == "cuts") "active" <> "\" data-tab1d-bar=\"" <> show b.barIndex <> "\" data-tab1d=\"cuts\">"
              <> esc t.cutSeqTab <> " (" <> show b.cutCount <> ")</button>"
          , "<button class=\"" <> whenHtml (tab == "parts") "active" <> "\" data-tab1d-bar=\"" <> show b.barIndex <> "\" data-tab1d=\"parts\">"
              <> esc t.partsTab1D <> " (" <> show b.partCount <> ")</button>"
          , "</div>"
          , "<div class=\"tab-panel " <> (if tab == "cuts" then "open" else "print-show") <> "\">"
          , "<div class=\"cuts-scroll-wrap\"><table class=\"cuts-table\"><thead><tr>"
          , "<th>" <> esc t.cutColIdx <> "</th><th>" <> esc t.cutColDir <> "</th><th>" <> esc t.cutColStop1D <> "</th><th>" <> esc t.cutColPos1D <> "</th>"
          , "</tr></thead><tbody>" <> joinHtml (map renderBarCut b.cuts) <> "</tbody></table></div></div>"
          , "<div class=\"tab-panel " <> whenHtml (tab == "parts") "open" <> "\"><div class=\"pills-wrap\">"
              <> joinHtml (map renderBarPart b.parts) <> "</div></div>"
          , "</div></article>"
          ]
    barsHtml =
      if Array.null res.bars then "<div class=\"empty-state\">" <> esc t.emptyState1D <> "</div>"
      else joinHtml (map renderBar res.bars)
  in
    joinHtml
      [ "<div class=\"print-only print-header\">"
      , "<h1>" <> esc t.printTitle <> " (1D) · " <> esc st.projectName <> "</h1>"
      , "<p>" <> esc t.printSummary <> " : " <> show m.barsUsed <> " " <> esc (String.toLower t.kpiBars) <> ", "
          <> esc m.efficiencyText <> " " <> esc (String.toLower t.kpiEff) <> ", " <> esc t.kpiCuts1D <> " : " <> show m.totalCutCount <> ".</p>"
      , "</div>"
      , "<section class=\"kpi-grid kpi-grid-5\">"
      , "<div class=\"kpi-card\"><span class=\"kpi-label\">" <> esc t.kpiBars <> "</span><strong class=\"kpi-val\">" <> show m.barsUsed
          <> "</strong><span class=\"kpi-sub\">" <> esc barsDetail <> "</span></div>"
      , "<div class=\"kpi-card " <> effClass <> "\"><span class=\"kpi-label\">" <> esc t.kpiEff <> "</span><strong class=\"kpi-val\">" <> esc m.efficiencyText
          <> "</strong><span class=\"kpi-sub\">" <> esc m.usedLengthText <> " / " <> esc m.wasteLengthText <> "</span></div>"
      , "<div class=\"kpi-card\"><span class=\"kpi-label\">" <> esc t.kpiCost <> "</span><strong class=\"kpi-val\">" <> esc m.totalCostText
          <> "</strong><span class=\"kpi-sub\">" <> show m.freshBarsUsed <> " " <> esc t.freshLabel <> "</span></div>"
      , "<div class=\"kpi-card\"><span class=\"kpi-label\">" <> esc t.kpiCuts1D <> "</span><strong class=\"kpi-val\">" <> show m.totalCutCount
          <> "</strong><span class=\"kpi-sub\">" <> show m.totalPartsPlaced <> " " <> esc t.partsCount <> "</span></div>"
      , "<div class=\"kpi-card\"><span class=\"kpi-label\">" <> esc t.kpiOffcuts <> "</span><strong class=\"kpi-val\">" <> esc m.reusableOffcutText
          <> "</strong><span class=\"kpi-sub\">≥ " <> esc (p.api.formatDim st.unit st.settings1d.minOffcutDim) <> "</span></div>"
      , "</section>"
      , unplacedBanner
      , "<div class=\"overlay-bar no-print\">"
      , "<div class=\"overlay-toggles\"><span class=\"group-label\">" <> esc t.mode1d <> "</span></div>"
      , "<div class=\"overlay-right\">"
      , whenHtml (not (Array.null res.bars)) ("<button class=\"btn-mini btn-mini-green\" id=\"btn-apply-cut-stock\">" <> esc t.applyCutBtn <> "</button>")
      , "<button class=\"btn-mini btn-pro-action\" id=\"btn-pro-labels\">" <> esc t.proLabelsBtn <> whenHtml (isNothing p.api.pro) " <span class=\"pro-tag\">Pro</span>" <> "</button>"
      , "<button class=\"btn-mini btn-pro-action\" id=\"btn-pro-quote\">" <> esc t.proQuoteBtn <> whenHtml (isNothing p.api.pro) " <span class=\"pro-tag\">Pro</span>" <> "</button>"
      , "<span class=\"perf-pill mono\" title=\"" <> esc p.api.engineLabel <> "\">" <> esc res.strategy <> " · " <> Dom.formatFixed1 p.solveMs <> " ms</span>"
      , "</div></div>"
      , "<div class=\"sheets-stack\">" <> barsHtml <> "</div>"
      ]

renderOutput2DHtml :: { api :: AppApi, state :: AppState, result :: JsPlanResult, solveMs :: Number } -> String
renderOutput2DHtml p =
  let
    st = p.state
    res = p.result
    m = res.metrics
    t = tr st.lang
    effClass =
      if m.efficiencyPct >= 75.0 then "kpi-good"
      else if m.efficiencyPct >= 55.0 then "kpi-warn"
      else "kpi-low"
    sheetsDetail =
      if m.offcutsUsed > 0 then
        show m.freshSheetsUsed <> " " <> t.freshLabel <> " + " <> show m.offcutsUsed <> " " <> t.offcutLabel
      else
        show m.totalPartsPlaced <> "/" <> show m.totalPartsRequested <> " " <> t.partsCount
    unplacedBanner =
      if Array.null res.unplaced then ""
      else
        joinHtml
          [ "<div class=\"alert-banner\"><strong>" <> esc t.unplacedTitle <> " (" <> show m.totalPartsUnplaced <> ") :</strong><ul>"
          , joinHtml $ map
              (\u ->
                "<li><b>" <> esc u.label <> "</b> (" <> show u.qty <> " × " <> esc (p.api.formatDimBare st.unit u.length)
                  <> " × " <> esc (p.api.formatDim st.unit u.width) <> ") : " <> esc (translateReason st.lang u.reason) <> "</li>"
              )
              res.unplaced
          , "</ul></div>"
          ]
    pillCls :: JsCutStep -> String
    pillCls c =
      if c.isTrim then "pill-trim"
      else if c.orientation == "horizontal" then "pill-h"
      else "pill-v"
    renderPlaced :: JsPlacedPart -> String
    renderPlaced pp =
      "<span class=\"part-pill\">" <> esc pp.label <> " <span class=\"mono\">" <> esc pp.dimText <> "</span>"
        <> whenHtml pp.rotated (" <em>(" <> esc t.rotatedTag <> ")</em>") <> "</span>"
    renderOffcut :: JsOffcut -> String
    renderOffcut o =
      "<span class=\"offcut-pill " <> whenHtml o.reusable "is-reusable" <> "\">" <> esc o.dimText <> " <em>"
        <> esc (if o.reusable then t.reusableTag else t.scrapTag) <> "</em></span>"
    renderSheet :: JsSheetResult -> String
    renderSheet sh =
      let
        tab = fromMaybe "cuts" (Map.lookup sh.sheetIndex st.activeTabs)
        rawSel = fromMaybe 0 (Map.lookup sh.sheetIndex st.selectedCuts)
        selCutIdx = if rawSel >= 1 && rawSel <= sh.cutCount then rawSel else 0
        mSelCut = if selCutIdx > 0 then Array.find (\c -> c.index == selCutIdx) sh.cuts else Nothing
        realCutCount = Array.length (Array.filter (\c -> not c.isTrim) sh.cuts)
        cutRows = joinHtml $ map
          (\c ->
            "<tr class=\"cut-step-row " <> whenHtml c.isTrim "cut-step-trim" <> " " <> whenHtml (selCutIdx == c.index) "is-selected"
              <> "\" data-sheet-idx=\"" <> show sh.sheetIndex <> "\" data-cut-idx=\"" <> show c.index <> "\">"
              <> "<td class=\"mono\">" <> esc (cutStepBadge st.lang c) <> "</td>"
              <> "<td><span class=\"cut-pill " <> pillCls c <> "\">" <> esc (cutKindLabel st.lang c) <> "</span></td>"
              <> "<td class=\"mono bold\">" <> esc c.fenceText <> "</td>"
              <> "<td class=\"mono\">" <> esc c.spanText <> "</td>"
              <> "<td class=\"mono muted\">" <> esc c.regionText <> "</td></tr>"
          )
          sh.cuts
        stepperStatusHtml = case mSelCut of
          Just selCut ->
            joinHtml
              [ "<span class=\"stepper-badge\">" <> esc (cutStepBadge st.lang selCut)
                  <> whenHtml (not selCut.isTrim) (" / " <> show realCutCount) <> "</span>"
              , "<span class=\"cut-pill " <> pillCls selCut <> "\">" <> esc (cutKindLabel st.lang selCut) <> "</span>"
              , "<span class=\"stepper-measure\">" <> esc t.stepperFence <> " : <strong class=\"mono\">" <> esc selCut.fenceText <> "</strong></span>"
              , "<span class=\"mono muted small\">(" <> esc selCut.spanText <> ")</span>"
              ]
          Nothing ->
            "<span class=\"muted small\">" <> esc t.stepperIdle <> " " <> show realCutCount <> " " <> esc t.cutsCount <> "</span>"
        offcutsSummary =
          if Array.null sh.offcuts then "<p class=\"muted\">-</p>"
          else joinHtml (map renderOffcut sh.offcuts)
      in
        joinHtml
          [ "<article class=\"sheet-card\" data-sheet-card=\"" <> show sh.sheetIndex <> "\">"
          , "<div class=\"sheet-head\"><div class=\"sheet-title\">"
          , "<span class=\"sheet-num\">" <> esc t.sheetLabel <> " #" <> show sh.sheetIndex <> "</span>"
          , "<h3>" <> esc sh.stockLabel <> "</h3>"
          , "<span class=\"mono muted\">" <> esc sh.dimText <> "</span>"
          , whenHtml sh.isOffcut ("<span class=\"tag-green\">" <> esc t.offcutBadge <> "</span>")
          , whenHtml sh.hasGrain ("<span class=\"tag-wood\">" <> esc t.grainBadge <> "</span>")
          , "</div><div class=\"sheet-meta\">"
          , "<span class=\"eff-badge\">" <> esc sh.efficiencyText <> "</span>"
          , "<span class=\"muted small\">" <> show sh.partCount <> " " <> esc t.partsCount <> " · " <> show sh.cutCount <> " " <> esc t.cutsCount <> "</span>"
          , whenHtml (not (Array.null sh.reusableOffcuts))
              ("<button class=\"btn-mini btn-mini-green no-print\" data-save-offcuts=\"" <> show sh.sheetIndex <> "\">" <> esc t.addOffcutsBtn <> "</button>")
          , "<button class=\"btn-mini no-print\" data-dl-dxf=\"" <> show sh.sheetIndex <> "\">" <> esc t.downloadDxf <> "</button>"
          , "</div></div>"
          , "<div class=\"svg-stage\" data-svg-stage=\"" <> show sh.sheetIndex <> "\">" <> sh.svg <> "</div>"
          , whenHtml (sh.cutCount > 0) $ joinHtml
              [ "<div class=\"cut-stepper no-print\" data-stepper-sheet=\"" <> show sh.sheetIndex <> "\">"
              , "<div class=\"stepper-controls\">"
              , "<button class=\"btn-mini\" data-step-dir=\"prev\" data-step-sheet=\"" <> show sh.sheetIndex <> "\" title=\"" <> esc t.stepperPrev <> "\">←</button>"
              , "<button class=\"btn-mini\" data-step-dir=\"next\" data-step-sheet=\"" <> show sh.sheetIndex <> "\" title=\"" <> esc t.stepperNext <> "\">→</button>"
              , "</div>"
              , "<div class=\"stepper-info\" data-stepper-info=\"" <> show sh.sheetIndex <> "\">" <> stepperStatusHtml <> "</div>"
              , whenHtml (selCutIdx > 0)
                  ("<button class=\"btn-mini\" data-step-dir=\"clear\" data-step-sheet=\"" <> show sh.sheetIndex <> "\">" <> esc t.stepperClear <> "</button>")
              , "</div>"
              ]
          , "<div class=\"sheet-details\">"
          , "<div class=\"detail-tabs no-print\">"
          , "<button class=\"" <> whenHtml (tab == "cuts") "active" <> "\" data-tab-sheet=\"" <> show sh.sheetIndex <> "\" data-tab=\"cuts\">"
              <> esc t.cutSeqTab <> " (" <> show sh.cutCount <> ")</button>"
          , "<button class=\"" <> whenHtml (tab == "parts") "active" <> "\" data-tab-sheet=\"" <> show sh.sheetIndex <> "\" data-tab=\"parts\">"
              <> esc t.partsTab <> " (" <> show sh.partCount <> ")</button>"
          , "<button class=\"" <> whenHtml (tab == "offcuts") "active" <> "\" data-tab-sheet=\"" <> show sh.sheetIndex <> "\" data-tab=\"offcuts\">"
              <> esc t.offcutsTab <> " (" <> show (Array.length sh.reusableOffcuts) <> "/" <> show (Array.length sh.offcuts) <> ")</button>"
          , "</div>"
          , "<div class=\"tab-panel " <> (if tab == "cuts" then "open" else "print-show") <> "\">"
          , "<p class=\"hint-line no-print\">" <> esc t.hoverHint <> "</p>"
          , "<div class=\"cuts-scroll-wrap\"><table class=\"cuts-table\"><thead><tr>"
          , "<th>" <> esc t.cutColIdx <> "</th><th>" <> esc t.cutColDir <> "</th><th>" <> esc t.cutColFence
              <> "</th><th>" <> esc t.cutColSpan <> "</th><th>" <> esc t.cutColPanel <> "</th>"
          , "</tr></thead><tbody>" <> cutRows <> "</tbody></table></div></div>"
          , "<div class=\"tab-panel " <> whenHtml (tab == "parts") "open" <> "\"><div class=\"pills-wrap\">"
              <> joinHtml (map renderPlaced sh.parts) <> "</div></div>"
          , "<div class=\"tab-panel " <> whenHtml (tab == "offcuts") "open" <> "\"><div class=\"pills-wrap\">"
              <> offcutsSummary <> "</div></div>"
          , "</div></article>"
          ]
    sheetsHtml =
      if Array.null res.sheets then "<div class=\"empty-state\">" <> esc t.emptyState <> "</div>"
      else joinHtml (map renderSheet res.sheets)
  in
    joinHtml
      [ "<div class=\"print-only print-header\">"
      , "<h1>" <> esc t.printTitle <> " · " <> esc st.projectName <> "</h1>"
      , "<p>" <> esc t.printSummary <> " : " <> show m.sheetsUsed <> " " <> esc (String.toLower t.kpiSheets) <> ", "
          <> esc m.efficiencyText <> " " <> esc (String.toLower t.kpiEff) <> ", " <> esc t.kpiBanding <> " : " <> esc m.totalEdgeBandingText
          <> ", " <> esc t.kpiCuts <> " : " <> show m.totalCutCount <> " (" <> esc m.totalCutLengthText <> ").</p>"
      , "</div>"
      , "<section class=\"kpi-grid\">"
      , "<div class=\"kpi-card\"><span class=\"kpi-label\">" <> esc t.kpiSheets <> "</span><strong class=\"kpi-val\">" <> show m.sheetsUsed
          <> "</strong><span class=\"kpi-sub\">" <> esc sheetsDetail <> "</span></div>"
      , "<div class=\"kpi-card " <> effClass <> "\"><span class=\"kpi-label\">" <> esc t.kpiEff <> "</span><strong class=\"kpi-val\">" <> esc m.efficiencyText
          <> "</strong><span class=\"kpi-sub\">" <> esc m.usedAreaText <> " / " <> esc m.wasteAreaText <> "</span></div>"
      , "<div class=\"kpi-card\"><span class=\"kpi-label\">" <> esc t.kpiCost <> "</span><strong class=\"kpi-val\">" <> esc m.totalCostText
          <> "</strong><span class=\"kpi-sub\">" <> show m.freshSheetsUsed <> " " <> esc t.freshLabel <> "</span></div>"
      , "<div class=\"kpi-card\"><span class=\"kpi-label\">" <> esc t.kpiBanding <> "</span><strong class=\"kpi-val\">" <> esc m.totalEdgeBandingText
          <> "</strong><span class=\"kpi-sub\">" <> esc t.colBanding <> "</span></div>"
      , "<div class=\"kpi-card\"><span class=\"kpi-label\">" <> esc t.kpiCuts <> "</span><strong class=\"kpi-val\">" <> show m.totalCutCount
          <> "</strong><span class=\"kpi-sub\">" <> esc m.totalCutLengthText <> "</span></div>"
      , "<div class=\"kpi-card\"><span class=\"kpi-label\">" <> esc t.kpiOffcuts <> "</span><strong class=\"kpi-val\">" <> esc m.reusableOffcutAreaText
          <> "</strong><span class=\"kpi-sub\">≥ " <> esc (p.api.formatDim st.unit st.settings.minOffcutDim) <> "</span></div>"
      , "</section>"
      , unplacedBanner
      , "<div class=\"overlay-bar no-print\">"
      , "<div class=\"overlay-toggles\">"
      , "<span class=\"group-label\">" <> esc t.viewOverlays <> " :</span>"
      , "<label class=\"chk-pill\"><input type=\"checkbox\" data-render=\"showCuts\" " <> whenHtml st.render.showCuts "checked" <> " /> " <> esc t.showCuts <> "</label>"
      , "<label class=\"chk-pill\"><input type=\"checkbox\" data-render=\"showOffcuts\" " <> whenHtml st.render.showOffcuts "checked" <> " /> " <> esc t.showOffcuts <> "</label>"
      , "<label class=\"chk-pill\"><input type=\"checkbox\" data-render=\"showBanding\" " <> whenHtml st.render.showBanding "checked" <> " /> " <> esc t.showBanding <> "</label>"
      , "<label class=\"chk-pill\"><input type=\"checkbox\" data-render=\"showGrain\" " <> whenHtml st.render.showGrain "checked" <> " /> " <> esc t.showGrain <> "</label>"
      , "</div><div class=\"overlay-right\">"
      , whenHtml (not (Array.null res.sheets)) ("<button class=\"btn-mini btn-mini-green\" id=\"btn-apply-cut-stock\">" <> esc t.applyCutBtn <> "</button>")
      , "<button class=\"btn-mini btn-pro-action\" id=\"btn-pro-labels\">" <> esc t.proLabelsBtn <> whenHtml (isNothing p.api.pro) " <span class=\"pro-tag\">Pro</span>" <> "</button>"
      , "<button class=\"btn-mini btn-pro-action\" id=\"btn-pro-quote\">" <> esc t.proQuoteBtn <> whenHtml (isNothing p.api.pro) " <span class=\"pro-tag\">Pro</span>" <> "</button>"
      , "<span class=\"perf-pill mono\" title=\"" <> esc p.api.engineLabel <> "\">" <> esc res.strategy <> " · " <> Dom.formatFixed1 p.solveMs <> " ms</span>"
      , "</div></div>"
      , "<div class=\"sheets-stack\">" <> sheetsHtml <> "</div>"
      ]
