-- | Realistic woodworking project presets so users experience instant value on first load.
module Cutlist.Presets
  ( PresetProject
  , allPresets
  , bookshelfPreset
  , kitchenCabinetPreset
  , workshopStoragePreset
  ) where

import Cutlist.Types
  ( CutSettings
  , GrainDirection(..)
  , PartSpec
  , StockSheet
  , UnitSystem(..)
  , allBanding
  , defaultSettings
  , mmToDim
  , noBanding
  )
import Data.Maybe (Maybe(..))

type PresetProject =
  { id :: String
  , nameEn :: String
  , nameFr :: String
  , descEn :: String
  , descFr :: String
  , unit :: UnitSystem
  , settings :: CutSettings
  , stocks :: Array StockSheet
  , parts :: Array PartSpec
  }

allPresets :: Array PresetProject
allPresets =
  [ bookshelfPreset
  , kitchenCabinetPreset
  , workshopStoragePreset
  ]

bookshelfPreset :: PresetProject
bookshelfPreset =
  { id: "bookshelf"
  , nameEn: "Bookshelf (1 sheet)"
  , nameFr: "Bibliothèque (1 panneau)"
  , descEn: "1600 mm birch plywood bookcase, grain-locked, front edge banding, 10 mm trim."
  , descFr: "Bibliothèque 1600 mm en contreplaqué bouleau, fil verrouillé, chants en façade, délignage 10 mm."
  , unit: Metric
  , settings: defaultSettings { kerf = mmToDim 3.2, trim = mmToDim 10.0 }
  , stocks:
      [ { id: "ply-18"
        , label: "Birch Plywood 18mm"
        , length: mmToDim 2440.0
        , width: mmToDim 1220.0
        , qty: Nothing
        , cost: 68.0
        , hasGrain: true
        , isOffcut: false
        }
      ]
  , parts:
      [ { id: "side", label: "Side Panel", length: mmToDim 1600.0, width: mmToDim 300.0, qty: 2, grain: GrainLength, banding: { top: true, bottom: false, left: false, right: false } }
      , { id: "shelf", label: "Shelf", length: mmToDim 764.0, width: mmToDim 285.0, qty: 5, grain: GrainLength, banding: { top: true, bottom: false, left: false, right: false } }
      , { id: "topbot", label: "Top / Bottom", length: mmToDim 764.0, width: mmToDim 300.0, qty: 2, grain: GrainLength, banding: { top: true, bottom: false, left: false, right: false } }
      , { id: "plinth", label: "Plinth", length: mmToDim 764.0, width: mmToDim 80.0, qty: 2, grain: GrainLength, banding: noBanding }
      ]
  }

kitchenCabinetPreset :: PresetProject
kitchenCabinetPreset =
  { id: "kitchen"
  , nameEn: "Kitchen Run + Offcut"
  , nameFr: "Caissons cuisine + chute"
  , descEn: "Three 600 mm base cabinets reusing a shop offcut before opening fresh melamine sheets."
  , descFr: "Trois caissons bas de 600 mm avec réutilisation d'une chute d'atelier avant d'entamer des panneaux neufs."
  , unit: Metric
  , settings: defaultSettings { kerf = mmToDim 3.2, trim = mmToDim 5.0 }
  , stocks:
      [ { id: "offcut-1"
        , label: "Shop Offcut 18mm"
        , length: mmToDim 1180.0
        , width: mmToDim 620.0
        , qty: Just 1
        , cost: 0.0
        , hasGrain: false
        , isOffcut: true
        }
      , { id: "mel-18"
        , label: "White Melamine 18mm"
        , length: mmToDim 2440.0
        , width: mmToDim 1220.0
        , qty: Nothing
        , cost: 46.0
        , hasGrain: false
        , isOffcut: false
        }
      ]
  , parts:
      [ { id: "side", label: "Cabinet Side", length: mmToDim 720.0, width: mmToDim 560.0, qty: 6, grain: GrainFree, banding: { top: true, bottom: false, left: false, right: false } }
      , { id: "bot", label: "Bottom Panel", length: mmToDim 564.0, width: mmToDim 560.0, qty: 3, grain: GrainFree, banding: { top: true, bottom: false, left: false, right: false } }
      , { id: "rail", label: "Top Stretcher", length: mmToDim 564.0, width: mmToDim 100.0, qty: 6, grain: GrainFree, banding: noBanding }
      , { id: "shelf", label: "Interior Shelf", length: mmToDim 562.0, width: mmToDim 520.0, qty: 3, grain: GrainFree, banding: { top: true, bottom: false, left: false, right: false } }
      , { id: "door", label: "Door Front", length: mmToDim 716.0, width: mmToDim 297.0, qty: 6, grain: GrainFree, banding: allBanding }
      ]
  }

workshopStoragePreset :: PresetProject
workshopStoragePreset =
  { id: "us-shop"
  , nameEn: "Shop Cabinet (Imperial)"
  , nameFr: "Meuble d'atelier (pouces)"
  , descEn: "4x8 ft Baltic birch cabinet with drawers in inches and 1/8\" table-saw kerf."
  , descFr: "Meuble d'atelier en panneaux 4x8 pieds (pouces) avec lame de 1/8 de pouce."
  , unit: Imperial
  , settings: defaultSettings { kerf = mmToDim 3.2, trim = mmToDim 0.0, minOffcutDim = mmToDim 152.4 }
  , stocks:
      [ { id: "ply-4x8"
        , label: "Plywood 3/4\" (4x8 ft)"
        , length: mmToDim 2438.4 -- 96 in
        , width: mmToDim 1219.2 -- 48 in
        , qty: Nothing
        , cost: 74.0
        , hasGrain: true
        , isOffcut: false
        }
      ]
  , parts:
      [ { id: "side", label: "Carcass Side", length: mmToDim 863.6, width: mmToDim 584.2, qty: 2, grain: GrainLength, banding: { top: true, bottom: false, left: false, right: false } } -- 34 x 23
      , { id: "top", label: "Top / Bottom", length: mmToDim 1181.1, width: mmToDim 584.2, qty: 2, grain: GrainLength, banding: { top: true, bottom: false, left: false, right: false } } -- 46.5 x 23
      , { id: "div", label: "Center Divider", length: mmToDim 825.5, width: mmToDim 565.15, qty: 1, grain: GrainLength, banding: { top: true, bottom: false, left: false, right: false } } -- 32.5 x 22.25
      , { id: "dside", label: "Drawer Side", length: mmToDim 533.4, width: mmToDim 152.4, qty: 8, grain: GrainFree, banding: noBanding } -- 21 x 6
      , { id: "dfb", label: "Drawer Front/Back", length: mmToDim 527.05, width: mmToDim 152.4, qty: 8, grain: GrainFree, banding: noBanding } -- 20.75 x 6
      , { id: "dface", label: "Drawer Face", length: mmToDim 584.2, width: mmToDim 196.85, qty: 4, grain: GrainLength, banding: allBanding } -- 23 x 7.75
      ]
  }
