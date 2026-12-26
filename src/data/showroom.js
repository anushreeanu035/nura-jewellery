/**
 * Data for the 360° showroom.
 *
 * `products` describe what the visitor can turn; the geometry for each `kind`
 * lives in `src/three/showroom/pieces.jsx` (built procedurally — see the note
 * in the details panel, which says so plainly).
 *
 * `environments` are the six lighting rigs. Each one swaps an HDRI
 * (Poly Haven, CC0 — see CREDITS.md), the light intensities, the exposure and
 * the backdrop, while the piece stays exactly where it is.
 */
import { collections } from './collections'

export const environments = [
  {
    id: 'sun',
    label: 'Natural Daylight',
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
    label: 'Luxury Night',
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
    label: 'Indoor Warm Lighting',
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
    label: 'Professional Studio',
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
  {
    id: 'boutique',
    label: 'Luxury Boutique',
    blurb: 'Warm architectural light, showcase spots',
    swatch: 'linear-gradient(135deg, #f3e2c9 0%, #c9a678 48%, #5a4632 100%)',
    hdr: '/hdr/boutique.hdr',
    background: 'radial-gradient(120% 130% at 50% 0%, #3a2f26 0%, #241c16 48%, #0f0c0a 100%)',
    envIntensity: 0.72,
    exposure: 0.9,
    ambient: 0.14,
    key: { color: '#ffd9a8', intensity: 2.4, position: [2.4, 3.4, 2.9] },
    fill: { color: '#c79c6a', intensity: 0.7, position: [-3.2, 1.2, 2.2] },
    rim: { color: '#ffc07a', intensity: 2.2, position: [-1.4, 2.4, -3.6] },
    shadow: 0.46,
  },
]

/**
 * The mannequin each `form` is displayed on — shown in the viewer spec sheet
 * and used in the completion report.
 */
export const mannequins = {
  bust: 'Neck & upper-body bust',
  hand: 'Hand — ring finger',
  wrist: 'Wrist & hand',
  ear: 'Ear & head',
}

export const products = [
  {
    id: 'aeterna',
    kind: 'aeterna',
    form: 'bust',
    glyph: 'necklace',
    name: 'Aeterna Rivière',
    tag: 'Geometric luxury · 18k white gold',
    description:
      'A rivière of round brilliants, graduated from back to front and set in white gold so the line follows the collarbone in one unbroken curve.',
    materials: ['18k white gold', 'Round brilliant diamonds'],
    gemstone: 'Diamond · graduated rivière',
    camera: { position: [0, 0.05, 2.95], target: [0, -0.02, 0] },
    credit:
      'Licensed model: “Tennis Chain” by Graphetta (CC BY 4.0), decimated, re-draped and re-lit for this viewer.',
  },
  {
    id: 'blaze',
    kind: 'blaze',
    form: 'hand',
    glyph: 'ring',
    name: 'Blaze Solitaire',
    tag: 'Milestone · 18k gold',
    description:
      'A brilliant-cut solitaire raised in six claws on a hand-thin band — made for the day someone says yes, and the anniversaries after it.',
    materials: ['Recycled 18k gold', 'Brilliant-cut diamond'],
    gemstone: 'Diamond · 1.2 ct',
    camera: { position: [0.5, -0.02, 2.6], target: [0.04, -0.28, 0.04] },
  },
  {
    id: 'aranya',
    kind: 'aranya',
    form: 'ear',
    glyph: 'earrings',
    name: 'Aranya Leaf Drops',
    tag: 'Nature-inspired · 18k gold',
    description:
      'Hand-veined leaves in gold, each holding a tourmaline the green of late rain. Light enough to move when you turn your head.',
    materials: ['18k gold', 'Green tourmaline'],
    gemstone: 'Tourmaline',
    camera: { position: [0, 0.2, 4.0], target: [0, 0.12, 0] },
  },
  {
    id: 'harmony',
    kind: 'harmony',
    form: 'wrist',
    glyph: 'bangle',
    name: 'Harmony Bangle Pair',
    tag: 'Artistic · 18k gold',
    description:
      'Two seamless bands, hand-polished to a soft lustre and worn together, so they move against each other as you do.',
    materials: ['Recycled 18k gold', 'Seamless hand-forming'],
    gemstone: 'No stone — all metal',
    camera: { position: [0.7, 0.45, 3.15], target: [0, 0.18, 0] },
  },
  {
    id: 'butterfly',
    kind: 'butterfly',
    form: 'bust',
    glyph: 'necklace',
    name: 'Butterfly Pendant',
    tag: 'Modern feminine · 18k gold',
    description:
      'Pierced wings on a fine chain, a diamond at the body and a dark gold underwing. Light, bright, and made to move.',
    materials: ['18k gold', 'Pavé diamond'],
    gemstone: 'Diamond',
    camera: { position: [0, -0.15, 3.9], target: [0, -0.35, 0] },
  },
  {
    id: 'lotus',
    kind: 'lotus',
    form: 'bust',
    glyph: 'necklace',
    name: 'Lotus Pendant',
    tag: 'Floral-inspired · 18k gold',
    description:
      'A hand-chased lotus disc that opens in relief on one face, on a fine chain that falls just below the collarbone.',
    materials: ['Recycled 18k gold', 'Hand-chased relief'],
    gemstone: 'Diamond',
    camera: { position: [0, -0.15, 3.9], target: [0, -0.35, 0] },
  },
  {
    id: 'ombre',
    kind: 'ombre',
    form: 'bust',
    glyph: 'necklace',
    name: 'Ombre Bar Necklace',
    tag: 'Colourful gemstones · 18k gold',
    description:
      'Five stones graduated aquamarine, tourmaline, emerald, sapphire, ruby — set across one slim bar so the colour moves like dusk.',
    materials: ['18k gold', 'Aquamarine, tourmaline, emerald, sapphire, ruby'],
    gemstone: 'Mixed · five graduated stones',
    camera: { position: [0, -0.15, 3.9], target: [0, -0.35, 0] },
  },
  {
    id: 'borla',
    kind: 'borla',
    form: 'ear',
    glyph: 'earrings',
    name: 'Borla Drops',
    tag: 'Traditional · 22k gold',
    description:
      'The traditional dome, re-drawn at a scale you can wear on a Tuesday — granulated gold, kundan-set stones and a silhouette that catches the light.',
    materials: ['22k gold', 'Kundan-set stones'],
    gemstone: 'Ruby · Emerald',
    camera: { position: [0, 0.2, 4.0], target: [0, 0.12, 0] },
  },
  {
    id: 'mogra',
    kind: 'mogra',
    form: 'wrist',
    glyph: 'bangle',
    name: 'Mogra Blossom Bracelet',
    tag: 'Floral gold · 18k gold',
    description:
      'Thirteen jasmine blossoms cast in gold and strung on a fine band — each petal its own, as real flowers are.',
    materials: ['18k gold', 'Hand-cast jasmine blossoms'],
    gemstone: 'No stone — all metal',
    camera: { position: [0.7, 0.45, 3.15], target: [0, 0.18, 0] },
  },
  {
    id: 'beyond',
    kind: 'beyond',
    form: 'hand',
    glyph: 'ring',
    name: 'Beyond Emerald Ring',
    tag: 'Nature-inspired luxury · 18k gold',
    description:
      'An emerald held in a full gold bezel, with two small diamonds on the shoulders and nothing else to distract from the stone.',
    materials: ['18k gold', 'Emerald', 'Diamond accents'],
    gemstone: 'Emerald',
    camera: { position: [0.5, -0.02, 2.6], target: [0.04, -0.28, 0.04] },
  },
  {
    id: 'rooted',
    kind: 'rooted',
    form: 'wrist',
    glyph: 'bangle',
    name: 'Rooted Cuff',
    tag: 'Rainforest-inspired · 18k gold',
    description:
      'A wide hand-hammered cuff, open at the back and set with one raw green stone. A piece that will only get better with wear.',
    materials: ['18k gold', 'Hand-hammered finish'],
    gemstone: 'Green tourmaline',
    camera: { position: [0.7, 0.45, 3.15], target: [0, 0.18, 0] },
  },
  {
    id: 'wavemakers',
    kind: 'wavemakers',
    form: 'bust',
    glyph: 'necklace',
    name: 'Wavemakers Pendant',
    tag: 'Ocean-inspired · 18k gold',
    description:
      'A sweep of gold shaped like the underside of a breaking wave, holding a Ceylon sapphire and a smaller aquamarine below it.',
    materials: ['18k gold', 'Ceylon sapphire', 'Aquamarine'],
    gemstone: 'Sapphire · Aquamarine',
    camera: { position: [0, -0.15, 3.9], target: [0, -0.35, 0] },
  },
]

/** the still photograph for a piece (collection card, and the WebGL-off fallback) */
export function productImage(id) {
  return collections.find((c) => c.id === id)?.image ?? '/images/col-blaze.jpg'
}
