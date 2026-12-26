/** Line glyphs used as the product thumbnails in the showroom rail. */
export default function ProductGlyph({ kind, size = 30 }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 40 40',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  }

  if (kind === 'ring') {
    return (
      <svg {...common}>
        <circle cx="20" cy="24.5" r="8.5" />
        <path d="M16.5 12.5 20 8l3.5 4.5-3.5 4.5-3.5-4.5Z" />
        <path d="M16.5 12.5h7" />
      </svg>
    )
  }

  if (kind === 'necklace') {
    return (
      <svg {...common}>
        <path d="M9 8c0 10 4 16 11 16s11-6 11-16" />
        <circle cx="20" cy="27" r="4.2" />
        <path d="M20 23.5v-2" />
      </svg>
    )
  }

  if (kind === 'bangle') {
    return (
      <svg {...common}>
        <ellipse cx="20" cy="16" rx="11" ry="5.5" />
        <ellipse cx="20" cy="22" rx="11" ry="5.5" />
      </svg>
    )
  }

  // earrings
  return (
    <svg {...common}>
      <path d="M15 7c0 3-2.4 4.6-2.4 7.4 0 2.6 2 3.6 3.6 3.6 1.7 0 3.2-1.2 3.2-3 0-2-1.2-2.8-2.6-2.8-1.6 0-2.4 1.2-2.4 2.4 0 2.4 1.6 3.4 3.4 4.4" />
      <circle cx="17.6" cy="21" r="2.4" />
      <path d="M17.6 23.4v4.2" />
      <path d="M28 12c0 3 2 4.6 2.4 7.4" opacity="0.55" />
      <circle cx="30.4" cy="23" r="2" opacity="0.55" />
    </svg>
  )
}
