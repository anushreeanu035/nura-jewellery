# Credits & licences

## Code

All code in this repository was written for this project. No UI framework, template or
component library code is included (React, Vite, Three.js, @react-three/fiber,
@react-three/drei and lucide-react are used as dependencies under their own MIT licences).

## Typefaces

- **Cormorant Garamond** — Christian Thalmann / Catharsis Fonts — SIL Open Font License 1.1
- **Jost** — Owen Earl / indestructible type* — SIL Open Font License 1.1

Loaded from Google Fonts via `index.html`.

## Photography

### Rendered for this project

These images were generated for this concept and carry no third-party licence:

- `hero.jpg` — hero backdrop
- `col-blaze.jpg` — Blaze
- `col-aranya.jpg` — Aranya

### Free-to-use stock

Used under the **Pexels License** (free for commercial use, no attribution required —
credit given as a courtesy):

| File | Source | Link |
| --- | --- | --- |
| `col-harmony.jpg` | Pexels | https://www.pexels.com/search/gold%20bangle/ |
| `col-rooted.jpg` | Pexels | https://www.pexels.com/search/gold%20bangle/ |
| `col-lotus.jpg` | Pexels — "Elegant Gold Lotus Pendant Necklace on Fabric" | https://www.pexels.com/photo/elegant-gold-lotus-pendant-necklace-on-fabric-34465737/ |
| `col-aeterna.jpg` | Pexels — "A Close-Up Shot of Gold Earrings" | https://www.pexels.com/photo/a-close-up-shot-of-gold-earrings-12145309/ |
| `col-butterfly.jpg` | Pexels | https://www.pexels.com/photo/39193811/ |
| `col-borla.jpg` | Pexels | https://www.pexels.com/photo/28928621/ |
| `craft.jpg` | Pexels — "Close-up of Artisan Crafting Jewelry with Tools" | https://www.pexels.com/photo/close-up-of-artisan-crafting-jewelry-with-tools-32076602/ |
| `craft-wide.jpg` | Pexels — "Jeweler's Workbench with Tools and Materials" | https://www.pexels.com/photo/33873069/ |
| `editorial.jpg` | Pexels — "A Woman Wearing a Gold Necklace" | https://www.pexels.com/photo/a-woman-wearing-a-gold-necklace-9509036/ |

Used under **CC0 / public domain** (PxHere, Rawpixel free collection) or the
**StockCake** public-domain licence:

| File | Source | Link |
| --- | --- | --- |
| `col-wavemakers.jpg` | PxHere (CC0) | https://pxhere.com/en/photo/1640022 |
| `col-beyond.jpg` | PxHere (CC0) | https://pxhere.com/en/photo/900798 |
| `col-ombre.jpg` | Rawpixel (CC0) — "Colorful gemstone ring close up" | https://www.rawpixel.com/image/6022364/photo-image-public-domain-shape-vintage |
| `col-mogra.jpg` | StockCake — "Jasmine Meets Gold" | https://stockcake.com/i/jasmine-meets-gold_1681622_1223152 |
| `story.jpg` | StockCake — "Craftsman's Jewelry Workshop" | https://stockcake.com/i/craftsman-s-jewelry-workshop_1732838_1224867 |

All photographs were cropped to 4:5 (1000×1250) and re-compressed for the web; a light
CSS grade is applied at render time so the set reads as one campaign.

## Environment maps (HDRI)

The showroom's five lighting environments use 1k HDRIs from [Poly Haven](https://polyhaven.com)
under **CC0** (public domain):

| File | Poly Haven asset |
| --- | --- |
| `public/hdr/sun.hdr` | kloofendal_48d_partly_cloudy_puresky |
| `public/hdr/night.hdr` | evening_road_01 |
| `public/hdr/indoor.hdr` | small_empty_room_1 |
| `public/hdr/studio.hdr` | studio_small_08 |
| `public/hdr/golden.hdr` | sunset_in_the_chalk_quarry |
| `public/hdr/boutique.hdr` | hotel_room |

## 3D models

### Aeterna rivière (showroom)

- **"Tennis Chain"** by **Graphetta** — https://sketchfab.com/3d-models/tennis-chain-9c4bde4a2ac9487daeb5ab6dc99ce9a8 —
  licensed under **CC-BY-4.0** (https://creativecommons.org/licenses/by/4.0/).
- Changes made: decimated 349k → 144k triangles for the web, levelled and draped onto the
  bust, re-scaled, and the authored materials replaced with the showroom's white gold and
  diamond materials. Attribution is shown in the showroom details panel.

Required credit line: *This work is based on "Tennis Chain"
(https://sketchfab.com/3d-models/tennis-chain-9c4bde4a2ac9487daeb5ab6dc99ce9a8) by Graphetta
(https://sketchfab.com/Graphetta) licensed under CC-BY-4.0
(http://creativecommons.org/licenses/by/4.0/).*

### Everything else

All 3D geometry in the project — the hero ring, the craft stone and every showroom piece and
display form — is built procedurally in code with Three.js geometries. No third-party model
files are used.

## Icons

Brand glyphs in `src/components/SocialIcons.jsx` are hand-drawn SVGs for this project.
Interface icons are from [lucide](https://lucide.dev/) (ISC licence).

## Naming

The twelve collection names (Blaze, Aranya, Harmony, Butterfly, Lotus, Ombre, Borla,
Mogra, Aeterna, Beyond, Rooted, Wavemakers) echo the jewellery-division collections of
Titan Company Limited as a design homage. Nothing else is borrowed — the brand, writing,
art direction and code are original, and the site carries a disclaimer to that effect.
