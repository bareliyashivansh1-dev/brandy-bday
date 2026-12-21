/**
 * Delicate Botanical Lily SVG Library
 * Minimalist line-art + soft pastel wash lilies used consistently across the site.
 */

const LILY_PALETTES = {
  cream: {
    petal: '#FFF9F0',
    wash: '#F3E7D3',
    stroke: '#7D6A62',
    stamen: '#C9964D',
    leaf: '#98B6A0',
  },
  lavender: {
    petal: '#F3EEFA',
    wash: '#D8CCEC',
    stroke: '#5B4B8A',
    stamen: '#C99D55',
    leaf: '#98B6A0',
  },
  peach: {
    petal: '#FDF0EA',
    wash: '#F2C9B8',
    stroke: '#9E5A42',
    stamen: '#C9964D',
    leaf: '#98B6A0',
  },
  sage: {
    petal: '#F2F7F3',
    wash: '#C7DBC9',
    stroke: '#3E6049',
    stamen: '#C9964D',
    leaf: '#89A991',
  },
  twilight: {
    petal: '#FFF8ED',
    wash: '#E5D8F5',
    stroke: '#D9C8F0',
    stamen: '#F2D28B',
    leaf: '#A8C3B0',
  },
};

function getPalette(variant) {
  return LILY_PALETTES[variant] || LILY_PALETTES.lavender;
}

/** Open blooming six-petal botanical lily */
export function lilyBloomSVG(variant = 'lavender', className = '') {
  const p = getPalette(variant);
  return `
    <svg class="lily-svg ${className}" viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <!-- Subtle stem and leaves -->
      <path d="M60 112C60 98 60 88 60 76" stroke="${p.leaf}" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M60 96C46 94 37 86 34 74C45 77 54 84 60 96Z" fill="${p.leaf}" fill-opacity="0.45" stroke="${p.leaf}" stroke-width="1.3"/>
      <path d="M60 92C74 90 83 82 86 70C75 73 66 80 60 92Z" fill="${p.leaf}" fill-opacity="0.45" stroke="${p.leaf}" stroke-width="1.3"/>
      <!-- Back petals -->
      <path d="M60 56C47 36 33 27 20 34C24 49 38 59 60 56Z" fill="${p.wash}" stroke="${p.stroke}" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M60 56C73 36 87 27 100 34C96 49 82 59 60 56Z" fill="${p.wash}" stroke="${p.stroke}" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M60 56C49 74 37 82 26 76C29 63 42 54 60 56Z" fill="${p.wash}" stroke="${p.stroke}" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M60 56C71 74 83 82 94 76C91 63 78 54 60 56Z" fill="${p.wash}" stroke="${p.stroke}" stroke-width="1.4" stroke-linejoin="round"/>
      <!-- Front petals -->
      <path d="M60 56C49 36 50 18 60 11C70 18 71 36 60 56Z" fill="${p.petal}" stroke="${p.stroke}" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M60 56C47 48 31 50 24 60C36 65 50 64 60 56Z" fill="${p.petal}" stroke="${p.stroke}" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M60 56C73 48 89 50 96 60C84 65 70 64 60 56Z" fill="${p.petal}" stroke="${p.stroke}" stroke-width="1.4" stroke-linejoin="round"/>
      <!-- Delicate vein lines -->
      <path d="M60 54V22" stroke="${p.stroke}" stroke-width="0.9" stroke-opacity="0.45" stroke-linecap="round"/>
      <path d="M58 55L32 39" stroke="${p.stroke}" stroke-width="0.9" stroke-opacity="0.4" stroke-linecap="round"/>
      <path d="M62 55L88 39" stroke="${p.stroke}" stroke-width="0.9" stroke-opacity="0.4" stroke-linecap="round"/>
      <!-- Stamens -->
      <path d="M60 56C56 44 53 38 49 34" stroke="${p.stroke}" stroke-width="1" stroke-linecap="round"/>
      <path d="M60 56C64 44 67 38 71 34" stroke="${p.stroke}" stroke-width="1" stroke-linecap="round"/>
      <path d="M60 56C60 44 60 36 60 30" stroke="${p.stroke}" stroke-width="1" stroke-linecap="round"/>
      <ellipse cx="48.5" cy="33" rx="2.4" ry="1.4" transform="rotate(-32 48.5 33)" fill="${p.stamen}"/>
      <ellipse cx="71.5" cy="33" rx="2.4" ry="1.4" transform="rotate(32 71.5 33)" fill="${p.stamen}"/>
      <ellipse cx="60" cy="29" rx="2.4" ry="1.4" fill="${p.stamen}"/>
    </svg>
  `;
}

/** Closed delicate lily bud for unbloomed garden plots */
export function lilyBudSVG(variant = 'lavender', className = '') {
  const p = getPalette(variant);
  return `
    <svg class="lily-svg ${className}" viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <path d="M60 110C60 92 60 76 60 66" stroke="${p.leaf}" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M60 94C45 92 38 82 36 68C48 72 56 80 60 94Z" fill="${p.leaf}" fill-opacity="0.5" stroke="${p.leaf}" stroke-width="1.3"/>
      <path d="M60 90C75 88 82 78 84 64C72 68 64 76 60 90Z" fill="${p.leaf}" fill-opacity="0.5" stroke="${p.leaf}" stroke-width="1.3"/>
      <path d="M60 70C46 60 44 40 60 22C76 40 74 60 60 70Z" fill="${p.wash}" stroke="${p.stroke}" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M60 70C52 56 53 38 60 22C67 38 68 56 60 70Z" fill="${p.petal}" stroke="${p.stroke}" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M50 66C52 52 56 42 60 32" stroke="${p.leaf}" stroke-width="1.1" stroke-opacity="0.65" stroke-linecap="round"/>
      <path d="M70 66C68 52 64 42 60 32" stroke="${p.leaf}" stroke-width="1.1" stroke-opacity="0.65" stroke-linecap="round"/>
    </svg>
  `;
}

/** Tiny lily icon for headers, dividers, Polaroid corners & envelope seals */
export function lilyMiniSVG(variant = 'lavender', className = '') {
  const p = getPalette(variant);
  return `
    <svg class="lily-mini-svg ${className}" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M24 26C19 16 19 8 24 5C29 8 29 16 24 26Z" fill="${p.petal}" stroke="${p.stroke}" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M24 26C16 19 10 17 6 21C10 26 16 29 24 26Z" fill="${p.wash}" stroke="${p.stroke}" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M24 26C32 19 38 17 42 21C38 26 32 29 24 26Z" fill="${p.wash}" stroke="${p.stroke}" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M24 26C17 31 13 36 14 40C20 39 24 34 24 26Z" fill="${p.petal}" stroke="${p.stroke}" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M24 26C31 31 35 36 34 40C28 39 24 34 24 26Z" fill="${p.petal}" stroke="${p.stroke}" stroke-width="1.3" stroke-linejoin="round"/>
      <circle cx="24" cy="24" r="2.2" fill="${p.stamen}"/>
    </svg>
  `;
}

/** Single floating lily petal SVG for subtle finale drift */
export function lilyPetalSVG(fill = '#F3EEFA') {
  return `<svg viewBox="0 0 24 32" width="18" height="24" fill="none" aria-hidden="true">
    <path d="M12 2C5 9 4 21 12 30C20 21 19 9 12 2Z" fill="${fill}" fill-opacity="0.85" stroke="#B8A9D9" stroke-opacity="0.55" stroke-width="0.8"/>
  </svg>`;
}
