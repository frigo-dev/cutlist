# `cutlist` : Plan d'exécution (Optimiseur de découpe 2D atelier, 100 % local)

> **Promesse :** Optimiseur de découpe 2D de panneaux (bois, contreplaqué, MDF, verre, tôle) **100 % navigateur, instantané, sans compte et sans abonnement**, conçu pour de vraies coupes traversantes (guillotine) à la scie sur table ou scie à format.
>
> **Stack :** PureScript compilé en un seul bundle ES2022+ via `purjs --spago --bundle-only`, zéro serveur, zéro Webpack/Vite, déploiement statique.

---

## Étape 1 : Socle PureScript & Solveur guillotine 2D prouvé

- [x] Initialiser le projet `frigo/cutlist` (`spago.yaml`, dépendances, scripts build/test `purjs`).
- [x] **`Cutlist.Types`** : modèle géométrique strict en entiers précis (dixièmes de mm, `0.1 mm`) pour zéro erreur d'arrondi flottant :
  - Unités d'affichage/saisie : `mm` et `pouces` (fractions atelier).
  - Panneaux de stock (taille, quantité ou illimité, prix unitaire, chutes existantes, sens du fil).
  - Pièces à découper (étiquette, largeur, hauteur, quantité, rotation autorisée / sens du fil verrouillé, chants à plaquer sur les 4 bords : Haut/Bas/Gauche/Droite).
  - Paramètres atelier : épaisseur de lame (*kerf*), délignage périphérique (*trim*), stratégie de coupe.
  - Résultat complet : panneaux utilisés, pièces placées (coordonnées exactes + orientation), chutes restantes exploitables, séquence de coupes guillotine numérotées, pièces non placées, métriques (rendement %, surface utile/chutes, longueur totale de coupe, métrage de chants, coût matière).
- [x] **`Cutlist.Solver`** : moteur de découpe guillotine 2D multi-stratégies 100 % pur :
  - Coupes traversantes réelles (chaque découpe divise un rectangle en deux sous-rectangles en retranchant le *kerf*).
  - Évaluation automatique de plusieurs combinaisons (ordres de tri des pièces x règles de sélection de rectangle libre x règles de séparation horizontale/verticale) pour retenir le meilleur plan (1. toutes les pièces placées, 2. moins de panneaux, 3. moins de surface achetée / coût, 4. plus grandes chutes réutilisables, 5. moins de coupes).
  - Prise en compte des panneaux hétérogènes (priorité aux chutes existantes avant d'entamer un panneau neuf).
  - Arbre de découpe guillotine converti en liste ordonnée d'étapes de coupe atelier.
- [x] **Suite de tests automatisés (`Test.Main`)** exécutée via `purjs` + `node` :
  - Invariants géométriques stricts vérifiés sur chaque plan : zéro chevauchement, zéro dépassement hors zone utile (`trim`), espacement minimal `>= kerf`, respect strict du sens du fil, conservation exacte des quantités (placées + non placées = demandées), cohérence des surfaces et des coupes guillotine.
  - Jeux de test réalistes : bibliothèque complète, caisson cuisine avec chants et fil du bois, réutilisation de chutes, cas limites (pièce trop grande, `kerf = 0`, `trim > 0`, rotations interdites, panneaux mixtes).

---

## Étape 2 : Vertical slice interactif dans le navigateur (`purjs --bundle-only`)

- [x] **`Cutlist.Render`** : générateur SVG pur (cotations lisibles, couleurs distinctes par dimension/étiquette, flèche de sens du fil, repères visuels des chants à plaquer, affichage des dimensions des chutes réutilisables, vue des traits de coupe).
- [x] **`Cutlist.Presets`** : 3 projets d'exemple réalistes prêts en 1 clic (Bibliothèque 5 étagères, Caisson cuisine 60 cm, Bureau atelier avec chutes).
- [x] **Persistance JSON** : sauvegarde locale `localStorage` + téléchargement/import de fichier `.cutlist.json` pour ne jamais perdre un projet.
- [x] **UI navigateur (`Main` + FFI DOM léger + `index.html` / `styles.css`)** :
  - Saisie fluide des panneaux et des pièces (ajout, duplication, suppression, toggle sens du fil et chants).
  - Recalcul instantané à chaque modification + résumé chiffré en direct (panneaux, rendement %, coût, chants, longueur de coupe).
  - Interface bilingue **EN / FR** (bascule FR/EN en 1 clic, français accentué vérifié).
  - Bascule unités **mm / cm / pouces** en 1 clic, nom du projet éditable, bouton "Nouveau projet", modales Feedback & Pro (bientôt).
- [ ] Vérification visuelle manuelle dans un vrai navigateur (desktop + mobile) sur `http://127.0.0.1:4188/`.

---

## Étape 3 : Fonctions "atelier" qui différencient vraiment

- [x] **Guide de coupe étape par étape :** tableau listant les coupes traversantes numérotées avec réglage guide (*fence setting*) et surlignage sur le SVG au survol.
- [x] **Vue impression / PDF atelier (`@media print`) :** mise en page propre prête à imprimer ou sauvegarder en PDF (1 panneau coté par page + liste des coupes + récapitulatif).
- [x] **Import CSV / copier-coller tableur :** coller directement un tableau depuis Excel ou Google Sheets (`Nom, Longueur, Largeur, Quantité`).
- [x] **Export DXF 2D :** fichier DXF R12 propre (calques séparés : `SHEET`, `TRIM`, `PARTS`, `CUTS`, `LABELS`) pour CNC et scies numériques.
- [x] **Gestion des chutes réutilisables :** bouton "+ Ajouter chutes au stock" pour réutiliser les chutes dans le stock.

---

## Étape 4 : Packaging statique, bêta gratuite & test terrain

- [x] Script de build `dist/` autonome (`index.html`, `styles.css`, `app.mjs`) vérifié en mode release strict (`purjs --release --strict --spago --bundle-only`).
- [ ] Déploiement sur hébergement statique gratuit (Cloudflare Pages ou GitHub Pages).
- [ ] Enregistrement d'une démo GIF/vidéo de 25 secondes montrant la vitesse et la fiche atelier imprimable.
- [ ] Test terrain (bêta gratuite sans paywall d'abord) sur 3 à 5 lieux ciblés (`r/woodworking`, `r/BeginnerWoodWorking`, `r/cabinetry`, forums menuiserie FR) pour recueillir les vrais retours avant d'activer la version Pro one-shot.

---

## Notes & métriques

- **Concurrents relevés :** CutList Optimizer (180 à 300 USD/an), OptiCutter (limites strictes en gratuit), MaxCut (desktop rigide), CutlistEvo / CutListCalc (alternatives communautaires).
- **Positionnement envisagé après validation bêta :** cœur gratuit généreux (projets illimités locaux) + **licence Pro paiement unique (29 à 49 euros à vie)** pour export DXF, fiches atelier PDF multi-pages avancées, import CSV/batch et bibliothèques de matériaux/chutes.
