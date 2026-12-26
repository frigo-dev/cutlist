# `cutlist` : Plan d'exécution (Web + Desktop hors ligne via `purust --lib` & `octopurs`)

> **Promesse :** Optimiseur de découpe 2D de panneaux et planches (bois massif, contreplaqué, MDF, mélaminé) **100 % local, rapide, sans compte et sans abonnement**, pensé pour de vraies coupes traversantes (guillotine) à l'atelier.
>
> **Architecture cible :** Une seule base de code **PureScript**, déployée à la fois sur le Web (`purjs` sur `https://cutlist.frigo-dev.workers.dev`) et en application Desktop native hors ligne **Windows / Linux / macOS** via **Tauri 2 + `purust --lib` + `octopurs`** (bridge binaire in-process, zéro JSON/Serde, zéro code Tauri dans les compilateurs).

---

## Acquis : Version Web `v1.0` -> `v1.2` (en ligne et validée sur le terrain)

- [x] **Socle PureScript & Solveur guillotine 2D (`Cutlist.Types`, `Cutlist.Solver`) :**
  - Cotes exactes en dixièmes de mm (`0.1 mm`), zéro erreur flottante, 96 stratégies guillotine 2D, priorité aux chutes existantes, trait de scie (*kerf*), délignage périphérique (*trim*), sens du fil verrouillable, chants à plaquer sur les 4 bords.
  - Suite de 7 jeux de tests d'invariants géométriques (`Test.Main`) validée sous `purjs --strict`.
- [x] **Interface Web atelier (`Cutlist.Render`, `Cutlist.Format`, `Cutlist.Export`, `Cutlist.Presets`, `Main`) :**
  - Schéma SVG coté, calculs directs dans les champs de mesure (`+ - * /`, parenthèses, fractions en pouces), unités `mm / cm / pouces`, bilingue FR/EN, 3 exemples préchargés.
  - Import CSV/TSV (copier-coller tableur), export DXF R12 (calques séparés), sauvegarde/import `.cutlist.json`, fiche atelier imprimable / PDF (`@media print`), ajout des chutes au stock.
- [x] **Déploiement & mesure :**
  - En ligne sur Cloudflare Workers Static Assets (`https://cutlist.frigo-dev.workers.dev`) avec Cloudflare Web Analytics.
- [x] **Itérations issues des premiers retours réels (L'Air du Bois, > 420 vues, 9 coups de cœur) :**
  - `v1.1` (retour Ry3873) : verrouillage d'une coupe au clic sur le SVG, barre pas-à-pas `← / →` collée sous le plan avec cote du guide, tableau d'ordre de coupe compact et défilant.
  - `v1.2` (retours mbh8358 & Mammouth) : séparation de la numérotation du délignage (`D1-D4` / `T1-T4` avec nom du bord) et des coupes principales (`#1+`), renommage de « Chute min. » en « Chute réutilisable ≥ » avec infobulle explicative.
  - `v1.4.0` (retours terrain Atelier Eustache Linux & Ry3873 Windows) : mode **1D Barres / Tasseaux** complet (optimiseur 1D ExactFill/BFD/FFD, rendu SVG linéaire, presets 1D, CSV 1D, stocks/projets 1D), **export PDF vectoriel 1.4 direct** ultra léger (~8 à 40 Ko, accents WinAnsi, sauvegarde directe dans Téléchargements sur Desktop), **sens du fil explicite 3 états** (`↻ Libre` / `↔ Fil L` / `↕ Fil l` avec rétrocompatibilité `.cutlist.json`), et dégagement de la barre de défilement sur les boutons de chants.

---

## Phase 1 : `purust --lib` + portabilité Windows (généraliste, dans `htdocs/purust/`)

*Objectif : permettre à n'importe quel projet Rust (Tauri, Axum, Bevy, PyO3, napi-rs, UniFFI...) d'embarquer directement des modules PureScript compilés par `purust`, sur Linux, macOS et Windows.*

- [x] **Mode librairie embarquable (`--lib` / `--lib-name <name>`) dans `purust` :**
  - Génère un crate librairie Rust sans `src/main.rs` ni `#[global_allocator]` ni dépendance `mimalloc`, avec nettoyage automatique des fichiers `src/main.rs` / `src/lib.rs` obsolètes lors des bascules de mode.
  - Expose `purust_init()` (idempotent via `std::sync::Once` avec initialisation automatique des tables `ValueEnum`), `purust_run(...)`, `purust_run_with_stack(...)` (utile sur les piles courtes Windows / Tokio) et `purust_run_aff(...)` (si `Effect.Aff` est lié).
  - Active automatiquement `--threaded` (`Arc` + `Send + Sync`, zéro dépendance `tokio` pour du code synchrone) sauf si `--single-threaded` est demandé ; parité octet pour octet validée entre l'hôte JS (`bin/purust.js`) et le binaire natif (`bin/purust-native`), `test:cli` (6/6), `test:daemon` (6/6), `test:runtime` (27/27) et `check` (conventions/docs/module-map) verts.
- [x] **Validation compilation Windows (`x86_64-pc-windows-msvc`) :**
  - `cargo check --target x86_64-pc-windows-msvc` validé sur `perceus_ptr` (local + threaded), `purust_core`, `purust-node-fs` et 149 modules réels de CutList + stdlib.
  - Portage Windows MSVC (`_localtime64_s`, `_mktime64`, `_mkgmtime64` sous `#[cfg(windows)]`) ajouté dans `purust-js-date` et `purust-now` (éliminant les symboles POSIX `localtime_r`/`mktime` non résolus à l'édition de liens Windows), suites de tests `purust-js-date` et `purust-now` vertes.
- [x] **Test d'intégration réel sur `cutlist` :**
  - Compilation de `Cutlist.Solver`, `Cutlist.Render`, `Cutlist.Export`, `Cutlist.Format`, `Cutlist.Presets`, `Node.FS.Sync` et `Effect.Now` avec `purust --lib --lib-name cutlist_core` et exécution depuis un hôte Rust externe multi-thread (`--release` : `sheets=1, placed=11, unplaced=0, firstMainCut=16000`, parité exacte avec `purjs`, 3,81 ms pour les 96 stratégies + SVG + DXF, 1 000 parses d'expressions en 5,83 ms).

---

## Phase 2 : `octopurs` transport pluggable & mode librairie `--lib` (généraliste, dans `htdocs/octopurs/`)

*Objectif : rendre le transport client <-> serveur d'`octopurs` injectable sans aucune dépendance ni surspécialisation Tauri dans le compilateur.*

- [x] **Portabilité Windows et dispatch in-process dans `octopurs/lib/src/Octo/Runtime.rs` :**
  - `std::os::unix`, `UnixStream`, `UnixListener`, `mmap`/`munmap` et `ShmRing` isolés sous `#[cfg(unix)]`, `octo_shm_dir()` rendu portable via `std::env::temp_dir()`.
  - Ajout de `dispatchEmbeddedImpl` et `dispatchEmbeddedStreamImpl` (in-process via `ReplySink::Channel`, zéro socket Unix, zéro serveur HTTP, capture des panics `PurustExceptionError`).
- [x] **Hook de transport pluggable côté navigateur (`lib/browser-ffi/Octo/Runtime.js`) :**
  - Ajout de `globalThis.__OCTO_TRANSPORT__` (`call`, `callStream`, `callForget`, `subscribePush`), avec repli par défaut inchangé sur `fetch` / WebSocket / SSE pour le Web.
- [x] **Sortie librairie (`octopurs build --lib` / `--lib-name <name>` / `mode = "library"`) côté serveur Rust :**
  - Compile la slice `@Rust` via `purust --lib` et génère une façade Cargo propre (`.octopurs/lib/rust/` ou `-o <dir>`) exposant `OCTO_SCHEMA_HASH`, `octo_init()`, `octo_dispatch(op_id, payload)`, `octo_dispatch_with_stack(...)` et `octo_dispatch_stream(...)`.
  - Validé par les **32/32 suites `make test`** d'`octopurs` (dont le nouveau **Test 32** : bundle `@Browser` -> `__OCTO_TRANSPORT__` -> `octo_dispatch` unaire, `Octo.throw`/`catch`, `callStream`, 4 threads concurrents + `x86_64-pc-windows-msvc` cross-check) et documenté dans `octopurs/docs/architecture.md`.
- [ ] **Exemple de référence externe (`examples/tauri-desktop` dans `octopurs`, optionnel) :**
  - Mini adaptateur (~30 lignes) branchant `globalThis.__OCTO_TRANSPORT__` sur `tauri::ipc::Request` / `Response` (payload binaire brut Tauri 2, zéro JSON/Serde).

---

## Phase 3 : Fonctions métier atelier pour la version Desktop (demandes L'Air du Bois)

*Directement issues du cahier des charges exprimé par Ry3873 (Windows, vieux PC portable d'atelier hors ligne) et Atelier Eustache (Linux).*

- [x] **Bibliothèque de stocks de bois nommés (panneaux, massif / « surfaces capables », chutes) :**
  - Créer, nommer, renommer, mettre à jour et supprimer plusieurs stocks (ex. « Panneaux atelier », « Pin massif raboté », « Chutes contreplaqué 18 mm ») directement depuis la carte stock et la modale « Gérer ».
  - Rappeler un stock enregistré en remplacement (« Charger ») ou en cumul (« + ») dans n'importe quel projet.
  - Bouton « Vider (0) » pour remettre le stock du projet à zéro sans effacer les stocks enregistrés.
  - Action « Appliquer au stock » après découpe (aperçu clair, déduction des planches/chutes en quantité finie, réinjection des chutes réutilisables et mise à jour optionnelle d'un stock enregistré).
- [x] **Gestionnaire de projets locaux sur disque :**
  - Enregistrer des projets nommés (`Enregistrer` / `Ctrl/Cmd+S` et `Enregistrer sous...`) dans un vrai dossier local sur l'ordinateur (fichiers `.cutlist.json` et `.stock.json` lisibles et portables, zéro base opaque, découverte automatique des fichiers ajoutés manuellement, chemin du dossier affiché dans la modale).
  - Modale « Projets » : rouvrir en 1 clic, filtrer, renommer, supprimer (confirmation intégrée sans popup bloquante), ou **dupliquer comme base** pour un nouveau projet sans écraser l'original.
  - Base de code unique (`Cutlist.Engine` + `Cutlist.App`) partagée avec la version Web (`localStorage` + export/import `.cutlist.json`, CSV et DXF).
- [x] **Garantie 100 % hors ligne :**
  - Aucune requête réseau externe (Cloudflare Web Analytics absent du build Desktop, vérifié par `scripts/build-desktop.sh` et la CI, CSP stricte `default-src 'self'`), démarrage instantané et binaire natif léger (`7.0 Mo` en release macOS).

---

## Phase 4 : Application Desktop Tauri 2 multi-OS & CI

- [x] **Intégration `src-tauri/` dans `frigo/cutlist` :**
  - Frontend : bundle `purjs` (`@Browser`) avec l'adaptateur binaire `__OCTO_TRANSPORT__` (`desktop/web/tauri-transport.js`, 16 lignes).
  - Backend natif : modules PureScript (`@Rust`) compilés via `purust --lib` + `octopurs --lib` (`Cutlist.Solver`, `Cutlist.Render`, `Cutlist.Export`, `Cutlist.Desktop.Disk`), reliés par une seule commande binaire `#[tauri::command(async)] fn octo_dispatch` (`src-tauri/src/lib.rs`, 43 lignes).
- [x] **Finition Desktop :**
  - Icônes CutList multi-OS générées (`32x32.png`, `128x128.png`, `128x128@2x.png`, `icon.ico`, `icon.icns`, logo vectoriel `web/icon.svg`), titre de fenêtre, raccourcis clavier atelier (`Ctrl/Cmd+S`, `Ctrl/Cmd+P`, flèches `← / →` pas-à-pas), surlignage instantané `0 ms` des coupes sans recalcul.
  - Bouton manuel **« Mises à jour »** (`tauri-plugin-updater` avec signature Ed25519 via `TAURI_SIGNING_PRIVATE_KEY` et `latest.json` sur GitHub Releases, zéro appel réseau automatique au démarrage).
  - Vérification locale complète sur macOS (`cargo test` verts, test E2E Node <-> Rust sur `Octo.Wire` + disque, `codesign --verify --deep --strict` validé en CI et `cargo check --target x86_64-pc-windows-msvc` vert).
- [x] **Pipeline de release multi-OS (`.github/workflows/release.yml` via `tauri-apps/tauri-action`) :**
  - Windows (`windows-latest`) : installeur `.msi` / `-setup.exe` (NSIS).
  - Linux (`ubuntu-22.04`) : `.AppImage` (lancement direct sans installation) + `.deb` (Ubuntu / Debian / Mint).
  - macOS (`macos-latest`) : `.dmg`.
  - Déclenchement sur tag `v*` ou manuellement (`workflow_dispatch`), publication en brouillon (*draft*) pour relecture avant mise en ligne.

---

## Phase 5 : Bêta terrain, rayonnement & monétisation

- [ ] **Livraison bêta gratuite aux demandeurs de L'Air du Bois :**
  - Partager les installeurs Windows (Ry3873) et Linux `.AppImage` / `.deb` (Atelier Eustache) sur le fil L'Air du Bois, noter la mention SmartScreen / Gatekeeper (binaires non signés en bêta), et corriger les frictions terrain.
- [ ] **Partage technique (écosystème PureScript & Rust) :**
  - Publier le retour d'expérience concret sur `purust --lib` + `octopurs` transport pluggable + Tauri 2 (une vraie app atelier Windows/Linux/macOS comme démonstration).
- [ ] **Modèle Open Source (`AGPL-3.0`) & financement durable (modèle Ardour / Krita / Aseprite) :**
  - Code source publié sous licence libre **GNU AGPL-3.0** (`LICENSE`), compilable et modifiable librement (copyleft fort incluant les déploiements SaaS).
  - Séparation claire entre le code libre et la marque/logo **CutList** + installeurs officiels précompilés et signés.
  - Immatriculation micro-entreprise BNC (INPI, `formalites.entreprises.gouv.fr`) + page de paiement via Merchant of Record (Polar.sh ou Lemon Squeezy) après la bêta si l'adoption terrain se confirme.
  - Modèle cible : version Web gratuite + code source libre (`AGPL-3.0`) + installeurs Desktop officiels précompilés et signés à **paiement unique** (sans abonnement, ex. 19 à 39 EUR) pour financer la maintenance et les certificats de signature (Azure Trusted Signing Windows / Apple Developer notarization).
