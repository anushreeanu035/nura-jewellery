/**
 * Data for the 360° showroom.
 *
 * `products` describe what the visitor can turn; the geometry for each `kind`
 * lives in `src/three/showroom/pieces.jsx` (built procedurally — see the note
 * in the details panel, which says so plainly).
 *
 * `environments` are the five lighting rigs. Each one swaps an HDRI
 * (Poly Haven, CC0 — see CREDITS.md), the light intensities, the exposure and
 * the backdrop, while the piece stays exactly where it is.
 */

export const environments = [
  {
    id: 'sun',
    label: 'Natural Sunlight',
    blurb: 'Open daylight, crisp highlights',
    swatch: 'linear-gradient(135deg, #fff8ea 0%, #ffe4b8 45%, #cfe0ee 100%)',
    hdr: '/hdr/sun.hdr',
    background: 'radial-gradient(120% 130% at 50% 0%, #fff9ee 0%, #f2e7d4 46%, #ddcdb6 100%)',
    envIntensity: 0.9,
    exposure: 0.86,
    ambient: 0.22,
    key: { color: '#fff4e0', intensity: 2.2, position: [3.4, 4.6, 3.6] },
    fill: { color: '#dbe8ff', intensity: 0.6, position: [-4.2, 1.4, 2.6] },
    rim: { color: '#ffe6c2', intensity: 1.0, position: [-1.8, 2.4, -4.2] },
    shadow: 0.34,
  },
  {
    id: 'night',
    label: 'Night / Evening',
    blurb: 'Dark and lamplit, quiet sparkle',
    swatch: 'linear-gradient(135deg, #2a2622 0%, #14110f 55%, #4b3a24 100%)',
    hdr: '/hdr/night.hdr',
    background: 'radial-gradient(120% 130% at 50% 10%, #2b2521 0%, #17130f 52%, #0b0908 100%)',
    envIntensity: 0.6,
    exposure: 0.8,
    ambient: 0.1,
    key: { color: '#ffd9a2', intensity: 1.8, position: [2.6, 3.2, 2.8] },
    fill: { color: '#8fa7cc', intensity: 0.4, position: [-3.6, 1.2, 1.8] },
    rim: { color: '#ffb974', intensity: 2.0, position: [-1.6, 2.2, -3.6] },
    shadow: 0.5,
  },
  {
    id: 'indoor',
    label: 'Indoor Room Lighting',
    blurb: 'Warm lamplight, soft shadows',
    swatch: 'linear-gradient(135deg, #f4e8d8 0%, #e3d0b6 55%, #b99d78 100%)',
    hdr: '/hdr/indoor.hdr',
    background: 'radial-gradient(120% 130% at 50% 0%, #f6ecdd 0%, #e6d6c0 55%, #cdb79a 100%)',
    envIntensity: 0.75,
    exposure: 0.84,
    ambient: 0.2,
    key: { color: '#ffdfb2', intensity: 1.8, position: [2.2, 3.4, 3.0] },
    fill: { color: '#ffe9cf', intensity: 0.7, position: [-3.4, 1.0, 2.2] },
    rim: { color: '#c99a5e', intensity: 0.8, position: [-1.2, 2.0, -3.8] },
    shadow: 0.4,
  },
  {
    id: 'studio',
    label: 'Bright Studio Lighting',
    blurb: 'Clean, balanced product light',
    swatch: 'linear-gradient(135deg, #ffffff 0%, #f2f2f1 50%, #d5d4d1 100%)',
    hdr: '/hdr/studio.hdr',
    background: 'radial-gradient(120% 130% at 50% 0%, #ffffff 0%, #f4f3f1 46%, #dedcd8 100%)',
    envIntensity: 0.72,
    exposure: 0.78,
    ambient: 0.18,
    key: { color: '#ffffff', intensity: 1.5, position: [2.8, 4.2, 3.8] },
    fill: { color: '#f3f6ff', intensity: 0.55, position: [-3.8, 1.6, 2.8] },
    rim: { color: '#ffffff', intensity: 0.8, position: [-1.4, 2.6, -4.0] },
    shadow: 0.26,
  },
  {
    id: 'golden',
    label: 'Golden Hour',
    blurb: 'Low sun, long amber reflections',
    swatch: 'linear-gradient(135deg, #ffd9a0 0%, #f0a75c 48%, #8c4a2a 100%)',
    hdr: '/hdr/golden.hdr',
    background: 'radial-gradient(120% 130% at 50% 0%, #ffe6c2 0%, #f2b877 42%, #9c5a33 100%)',
    envIntensity: 0.85,
    exposure: 0.85,
    ambient: 0.18,
    key: { color: '#ffb163', intensity: 2.6, position: [4.0, 2.4, 3.0] },
    fill: { color: '#ffd2a0', intensity: 0.8, position: [-3.2, 1.2, 2.4] },
    rim: { color: '#ff9d52', intensity: 1.5, position: [-1.2, 1.8, -3.8] },
    shadow: 0.46,
  },
]

export const products = [
  {
    id: 'solitaire',
    kind: 'ring',
    name: 'Aurelia Solitaire',
    tag: 'Engagement · 18k gold',
    description:
      'A brilliant-cut solitaire held in a six-claw crown on a hand-thin band. The stone sits high so light can find it from every side.',
    materials: ['Recycled 18k gold', 'Brilliant-cut diamond'],
    gemstone: 'Diamond · 1.2 ct',
    camera: { position: [0.5, -0.02, 2.6], target: [0.04, -0.28, 0.04] },
  },
  {
    id: 'lotus',
    kind: 'necklace',
    name: 'Lotus Pendant',
    tag: 'Everyday · 18k gold',
    description:
      'A hand-chased lotus disc that opens in relief on one face, on a fine cable chain that falls just below the collarbone.',
    materials: ['Recycled 18k gold', 'Hand-chased relief'],
    gemstone: 'No stone — all metal',
    camera: { position: [0, -0.15, 3.9], target: [0, -0.35, 0] },
  },
  {
    id: 'harmony',
    kind: 'bangle',
    name: 'Harmony Bangle',
    tag: 'Stacking · 18k gold',
    description:
      'Two hand-polished bands, each a single seamless circle. Worn as a pair on the wrist, they move against each other as you do.',
    materials: ['Recycled 18k gold', 'Seamless hand-forming'],
    gemstone: 'No stone — all metal',
    camera: { position: [0.7, 0.45, 3.15], target: [0, 0.18, 0] },
  },
  {
    id: 'borla',
    kind: 'earrings',
    name: 'Borla Drops',
    tag: 'Heirloom · 22k gold',
    description:
      'The traditional dome, re-drawn at a scale you can wear on a Tuesday — granulated gold, kundan-set stones and a silhouette that catches the light as you turn your head.',
    materials: ['22k gold', 'Kundan-set stones'],
    gemstone: 'Ruby · Emerald',
    camera: { position: [0, 0.2, 4.0], target: [0, 0.12, 0] },
  },
]
