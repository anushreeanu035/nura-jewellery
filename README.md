# Nūra — Fine Jewellery

A production-quality concept website for a fictional fine jewellery house, built as a
front-end portfolio piece.

> **Independent portfolio concept.** Nūra is not a real brand. This project is not
> affiliated with, endorsed by or connected to Titan Company Limited. The collection
> names are used as an homage to Indian jewellery retail; all copy, layout, code and
> branding are original. Photography credits are in [`CREDITS.md`](./CREDITS.md).

---

## Run it locally

Requires Node 20+.

```bash
npm install        # install dependencies
npm run dev        # dev server → http://localhost:5173
npm run build      # production build → dist/
npm run preview    # serve the production build → http://localhost:4173
```

---

## What is in here

| Section | What it does |
| --- | --- |
| **Navigation** | Fixed bar: transparent over the hero, frosted ivory after 24px of scroll; full-screen mobile sheet with staggered links and body-scroll lock. |
| **Hero** | Full-bleed photograph, word-by-word headline reveal, and a live WebGL gold solitaire that turns with the pointer. |
| **Our Story** | Sticky editorial image column with a wipe reveal, an animation seal, drop-cap copy and three craft marks. |
| **The Standard** | Four principles (Precision, Provenance, Patience, Play) as a hairline-ruled list with Lucide icons. |
| **Featured Collections** | Twelve distinct collections. Each card has its own photograph, tone colour, hover tilt (CSS 3D), image zoom, line reveal and a detail sheet that opens on click. |
| **The 360° Showroom** | Real-time 3D viewer with **one piece per collection** (twelve: rivière, solitaire, cuff, bangles, pendant, hoops, drops …) on velvet display forms you can drag through 360°, zoom into, reset, or take full screen — with six switchable lighting environments (Natural Daylight, Luxury Night, Indoor Warm Lighting, Professional Studio, Golden Hour, Luxury Boutique), a contact shadow, a product rail and a details panel. The Aeterna rivière is the reference piece: a graduated line of instanced brilliant-cut diamonds with dispersion, bezel-set in white gold on a satin bust. |
| **Craftsmanship** | Dark band with a **draggable 3D emerald** (orbit controls), the four craft pillars, and a wide workbench image with a wipe reveal. |
| **Editorial CTA** | Full-width portrait with a dark veil, "Made to be remembered." and an Explore More button. |
| **Footer** | Brand block, navigation, six collections, contact placeholders, social icons, copyright and the independent-concept disclaimer. |
| **Back to top** | Appears after 700px with a scroll-progress ring. |

---

## Stack

- **React 19 + Vite 8** — no framework overhead, instant HMR.
- **Three.js via @react-three/fiber + @react-three/drei** — the two 3D scenes.
- **Clean modular CSS** — one stylesheet per component plus design tokens; no utility
  framework, no runtime CSS-in-JS.
- **lucide-react** — interface icons only.
- Animations are **CSS + IntersectionObserver**: no animation library, and every
  transition respects `prefers-reduced-motion`.

Total production payload: ~250 kB of JS for the page itself, with the ~980 kB Three.js
chunk **lazily loaded** only when a 3D scene mounts (and skipped entirely on devices
without WebGL, which get a still photograph instead).

---

## Project structure

```
nura-jewellery/
├── index.html                     # fonts, meta, favicon
├── vite.config.js
├── public/images/                 # optimised photography (JPEG, ~2.8 MB total)
├── public/hdr/                    # five CC0 HDRI environments (Poly Haven, 1k)
├── src/
│   ├── main.jsx
│   ├── App.jsx                    # section order
│   ├── styles/
│   │   ├── tokens.css             # palette, type, rhythm, motion tokens
│   │   └── base.css               # reset, type scale, buttons, reveal utilities
│   ├── data/
│   │   ├── collections.js         # the 12 collections + nav links
│   │   └── content.js             # standard rules, craft steps, story marks
│   ├── hooks/
│   │   ├── useInView.js           # IntersectionObserver reveal
│   │   ├── useHasWebGL.js         # capability check → image fallback
│   │   └── useReducedMotion.js
│   ├── three/
│   │   ├── StudioEnv.jsx          # procedural light-card environment (no HDR fetch)
│   │   ├── RingScene.jsx          # hero solitaire
│   │   ├── GemScene.jsx           # draggable emerald in the craft section
│   │   └── showroom/
│   │       ├── ShowroomScene.jsx  # lighting rigs, camera rig, env switching
│   │       └── pieces.jsx         # four procedural pieces + display forms
│   └── components/
│       ├── Navbar.jsx / .css
│       ├── Hero.jsx / .css
│       ├── OurStory.jsx / .css
│       ├── Standard.jsx / .css
│       ├── Collections.jsx / .css
│       ├── CollectionCard.jsx
│       ├── CollectionModal.jsx
│       ├── Showroom.jsx / .css    # 360° showroom UI
│       ├── ProductGlyph.jsx
│       ├── Craftsmanship.jsx / .css
│       ├── EditorialCta.jsx / .css
│       ├── Footer.jsx / .css
│       ├── BackToTop.jsx / .css
│       ├── Reveal.jsx             # scroll-reveal wrapper (up / mask / fade)
│       ├── SceneBoundary.jsx      # error boundary → still image
│       └── SocialIcons.jsx
└── CREDITS.md
```

---

## How the 3D is built

There are three 3D experiences: the hero ring, the craft-section emerald, and the
showroom. **No `.glb`/`.gltf` models were available under a usable licence**, so every piece
is modelled procedurally in Three.js geometry — the display forms (hand, bust, wrist, ear)
too. They are demonstration models, and the showroom says so in its details panel; they are
not scans or photographs of real pieces.

**Showroom mechanics**

- **Rotation & zoom:** `OrbitControls` with damping and no panning, distance clamped per
  piece (the ring zooms in to 1.15 units for stone-level inspection). Auto-rotation resumes
  2.6 s after the visitor stops dragging.
- **Lighting environments (six):** each mode swaps a 1k HDRI (Poly Haven, CC0), a key/fill/rim
  light rig, `toneMappingExposure`, `scene.environmentIntensity`, the contact-shadow
  opacity and the CSS backdrop. Intensities and colours are lerped frame by frame, so a
  switch reads as a fade rather than a flash.
- **Shadows:** a soft `ContactShadows` pass grounds the piece on the stage (no shadow maps).
- **Performance:** the whole showroom is a separate lazy chunk, the canvas only mounts when
  the section is within 500 px of the viewport, `dpr` is capped at 1.7, and a missing WebGL
  context falls back to a still.

The hero ring and the craft emerald use procedural `<Lightformer>` studio environments
instead of HDRIs, so they cost no downloads:

- The ring is a `torusGeometry` band, a comfort ring, a setting collar and an
  octahedron stone with a transmissive `meshPhysicalMaterial`.
- The emerald is an octahedron with a gold girdle, four claws and a slow halo, wrapped
  in `OrbitControls` (`autoRotate`, no zoom/pan) so it can be dragged on touch or mouse.
- Lighting comes from `<Environment>` plus `<Lightformer>` cards, which renders a warm
  studio into an environment map locally — the scene works offline and never blocks on a
  network request. No shadow maps, `dpr` capped at 1.75, and the Three.js chunk is split
  out by `React.lazy`.

## Accessibility & performance notes

- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), one `h1`, real
  `<button>`s for cards and the modal, `aria-modal` + Escape + body-scroll lock on the
  dialog, visible `:focus-visible` rings, a skip link, and `aria-label`s on icon buttons.
- Canvas elements are `aria-hidden`; the 3D is decoration only.
- `prefers-reduced-motion` disables entrance animation, smooth scrolling and 3D
  auto-rotation.
- Images are pre-cropped to 4:5 (1000×1250, quality 84, progressive) with `width` /
  `height` set to avoid layout shift and `loading="lazy"` below the fold.

## Replacing the rivière with a real GLB

The showroom has a drop-in slot for a licensed model: put it at
`public/models/riviere.glb`. `src/three/showroom/ExternalPiece.jsx` checks for that
file (HEAD request), and when it exists the showroom renders it instead of the
code-built Aeterna rivière — everything else (bust, six light rigs, orbit
controls, zoom, reset, full screen, details panel) is unchanged. The loader
re-centres and scales the model and turns on shadow flags; authored PBR
materials are kept.

## Customising

- Add or rename a collection in `src/data/collections.js`; the grid, modal and footer
  pick it up automatically.
- Change the palette, type pairing or spacing rhythm in `src/styles/tokens.css`.
- Adjust the 3D framing in `src/three/RingScene.jsx` (camera) and `GemScene.jsx`.

## Known limitations

- Contact details, telephone number and social links are intentional placeholders
  (`hello@nura.example`, `#`).
- The collections are gallery-only: there is no product/cart flow (out of scope for the
  concept).
- Only the home page exists; the navigation anchors scroll to sections.
- Three collection photographs are AI-rendered for this project and three more are
  free-licence stock (see `CREDITS.md`), so their lighting differs slightly from the
  AI set — the CSS grade on each image pulls them together, but a real launch would
  reshoot the whole set to one art direction.
- The 3D scenes need WebGL; without it (or if the scene throws) a still photograph is
  shown automatically.
- The showroom's pieces are **procedural demonstration models**, not photoreal GLB assets: all
  twelve pieces are modelled in code (lathe-cut stones, lathe profiles, extrusions) on velvet
  sculpted forms. The Aeterna rivière gets closest to the reference — instanced brilliant
  stones with dispersion — but the forms are still abstractions, not scanned mannequins.
  Replacing them with licensed GLB/GLTF assets is a drop-in change in
  `src/three/showroom/pieces.jsx`.
- There is no 360° image-sequence fallback, because no turntable photo sequences exist for
  these pieces — the viewer is real-time 3D, not a sequence.
