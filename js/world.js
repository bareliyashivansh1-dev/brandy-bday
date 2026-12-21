import {
  MEMORY_WORLDS,
  photoSrc,
  getFolderPhotos,
  getBackgroundPhotoPool,
  getHeroChainPhotos,
} from './data.js';
import { lilyMiniSVG } from './components/lilies.js';
import { openModal, updateModalContent } from './components/modal.js';

const CLOUD_FILLS = {
  peach: { bg: '#FFF2E6', stroke: '#E9C3A8' },
  warm: { bg: '#FFF7EC', stroke: '#E8CFB5' },
  honey: { bg: '#FDF3DF', stroke: '#E5CFA2' },
  blush: { bg: '#FCEEE8', stroke: '#E9C7BB' },
  cream: { bg: '#FFF9F0', stroke: '#E6D4C2' },
};

function cloudSVG(tone = 'warm') {
  const c = CLOUD_FILLS[tone] || CLOUD_FILLS.warm;
  return `
    <svg class="cloud-shape" viewBox="0 0 200 105" preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M36 88C16 88 6 75 11 58C15 44 28 38 41 40C45 20 65 9 87 13C99 15 108 22 114 31C124 22 140 20 153 27C167 34 173 48 170 61C184 63 194 74 190 85C187 92 178 88 164 88H36Z"
        fill="${c.bg}"
        fill-opacity="0.96"
        stroke="${c.stroke}"
        stroke-width="2"
        stroke-linejoin="round"
      />
    </svg>
  `;
}

/** Playful varied portal shapes so not everything is just a cloud. */
function portalShapeSVG(id, tone = 'warm') {
  const c = CLOUD_FILLS[tone] || CLOUD_FILLS.warm;
  if (id === 'fest') {
    // Glowing warm fest bulb / lantern
    return `
      <svg class="cloud-shape portal-bulb" viewBox="0 0 130 140" aria-hidden="true">
        <line x1="65" y1="0" x2="65" y2="20" stroke="#B68B64" stroke-width="2.5"/>
        <rect x="50" y="18" width="30" height="12" rx="4" fill="#D5B28B" stroke="#9B7550" stroke-width="1.6"/>
        <circle cx="65" cy="78" r="46" fill="#FFF3CF" stroke="#E8C27A" stroke-width="2.5"/>
        <circle cx="65" cy="78" r="38" fill="#FFE7A8" fill-opacity="0.42"/>
      </svg>
    `;
  }
  if (id === '14th-feb' || id === 'airbnb') {
    // Soft scalloped paper favor / ticket tag
    return `
      <svg class="cloud-shape" viewBox="0 0 180 86" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M14 14 Q90 2 166 14 Q176 43 166 72 Q90 84 14 72 Q4 43 14 14 Z"
          fill="${c.bg}" stroke="${c.stroke}" stroke-width="2" stroke-dasharray="6 4"
        />
      </svg>
    `;
  }
  if (id === 'env' || id === 'randoms') {
    // Small rounded postcard / scrap pill
    return `
      <svg class="cloud-shape" viewBox="0 0 176 82" preserveAspectRatio="none" aria-hidden="true">
        <rect x="6" y="8" width="164" height="66" rx="22" fill="${c.bg}" stroke="${c.stroke}" stroke-width="2"/>
      </svg>
    `;
  }
  return cloudSVG(tone);
}

/**
 * Deterministic pseudo-random scatter so photos sit genuinely randomly
 * across the entire page without obscuring the centered text box.
 */
function seededScatter(idx, total) {
  const s = (n) => {
    const x = Math.sin((idx + 1) * 127.1 + n * 311.7) * 43758.5453;
    return x - Math.floor(x);
  };
  let x = 6 + s(1) * 88;
  let y = 10 + s(2) * 80;

  // Keep the middle text card readable by nudging points gently outside the center box.
  if (x > 26 && x < 74 && y > 28 && y < 74) {
    if (y < 51) y = 9 + s(3) * 16;
    else y = 76 + s(3) * 15;
  }

  // Slightly smaller shrunk-down collage sizes so everything fits one screen.
  const sizes = [72, 82, 92, 102, 78, 96];
  const w = sizes[(idx + Math.floor(s(4) * 3)) % sizes.length];
  const r = Math.round((s(5) - 0.5) * 24);
  const ratios = ['4 / 5', '1 / 1', '4 / 3', '3 / 4'];
  const ratio = ratios[idx % ratios.length];
  const z = 1 + (idx % 4);
  return { x: x.toFixed(1), y: y.toFixed(1), w, r, ratio, z };
}

/** Populate the drifting personal photo mosaic behind the page. */
export function renderBackgroundMosaic(folderOverride = null) {
  const host = document.getElementById('photo-bg-mosaic');
  if (!host) return;

  const pool = folderOverride
    ? getFolderPhotos(folderOverride).map((file) => ({ folder: folderOverride, file }))
    : getBackgroundPhotoPool(14);
  const spots = [
    { x: 3, y: 12, r: -9 },
    { x: 20, y: 6, r: 6 },
    { x: 76, y: 8, r: 8 },
    { x: 88, y: 18, r: -7 },
    { x: 5, y: 42, r: 7 },
    { x: 89, y: 45, r: -10 },
    { x: 16, y: 72, r: -6 },
    { x: 74, y: 70, r: 9 },
    { x: 42, y: 4, r: -4 },
    { x: 58, y: 78, r: 5 },
    { x: 32, y: 82, r: -8 },
    { x: 4, y: 82, r: 10 },
    { x: 88, y: 80, r: -5 },
    { x: 64, y: 16, r: -7 },
  ];

  host.innerHTML = spots
    .map((spot, idx) => {
      const photo = pool[idx];
      const inner = photo
        ? `<img src="${photoSrc(photo.folder, photo.file)}" alt="" loading="lazy" decoding="async">`
        : `<div class="bg-tile-tint"></div>`;
      return `
        <div
          class="bg-tile"
          style="left:${spot.x}%; top:${spot.y}%; --tile-rot:${spot.r}deg; --tile-dur:${14 + (idx % 5) * 3}s; --tile-delay:${(idx % 4) * -2}s;"
        >
          ${inner}
        </div>
      `;
    })
    .join('');
}

/** Opening Home Sky: fun "Happy Birthday Brandy" + hanging photo chain + warm scattered clouds. */
export function renderHomeSky(container, { onNavigate }) {
  const chainPhotos = getHeroChainPhotos(6);
  const tilts = [-4.2, 2.8, -2.1, 3.6, -3.1, 2.4];

  const garlandHTML = `
    <div class="photo-garland" aria-label="Featured photo chain">
      <div class="garland-string" aria-hidden="true"></div>
      <div class="garland-row">
        ${
          chainPhotos.length > 0
            ? chainPhotos
                .map(
                  (p, i) => `
                    <div
                      class="garland-item"
                      style="--g-rot:${tilts[i % tilts.length]}deg; --g-dur:${5.5 + (i % 3) * 1.2}s; --g-delay:${i * -0.7}s;"
                    >
                      <span class="garland-clip" aria-hidden="true"></span>
                      <div class="garland-photo">
                        <img src="${photoSrc(p.folder, p.file)}" alt="" loading="lazy" decoding="async">
                      </div>
                    </div>
                  `
                )
                .join('')
            : [0, 1, 2, 3, 4]
                .map(
                  (i) => `
                    <div
                      class="garland-item"
                      style="--g-rot:${tilts[i % tilts.length]}deg; --g-dur:${5.5 + (i % 3) * 1.2}s; --g-delay:${i * -0.7}s;"
                    >
                      <span class="garland-clip" aria-hidden="true"></span>
                      <div class="garland-photo">
                        <span style="width:32px;height:32px;opacity:0.45;">${lilyMiniSVG(['peach', 'cream', 'lavender'][i % 3])}</span>
                      </div>
                    </div>
                  `
                )
                .join('')
        }
      </div>
    </div>
  `;

  container.innerHTML = `
    <section class="sky-stage" aria-labelledby="hero-heading">
      <div class="home-sticker sticker-legal" aria-hidden="true">finally legal for drinking</div>
      <div class="home-sticker sticker-21" aria-hidden="true">Happy 20 ✨</div>
      <div class="home-sticker sticker-pics" aria-hidden="true">I didn't click many pictures &amp; no one sent them to me</div>

      <div class="hero-center">
        <h1 id="hero-heading" class="hero-heading">
          <span class="hero-script">Happy Birthday</span>
          <span class="hero-name">Brandy</span>
        </h1>
      </div>

      ${garlandHTML}

      <div class="cloud-portals-mobile" role="navigation" aria-label="Memory clouds">
        ${MEMORY_WORLDS.map(
          (w, idx) => `
            <button
              type="button"
              class="cloud-portal"
              data-open-world="${w.id}"
              style="--cx:${w.cloudPos.x}%; --cy:${w.cloudPos.y}%; --cs:${w.cloudPos.scale}; --bob-dur:${6.5 + (idx % 4) * 1.1}s; --bob-delay:${idx * -0.9}s;"
            >
              ${portalShapeSVG(w.id, w.tone)}
              <span class="cloud-portal-text">
                <span class="cloud-title">${w.title}</span>
                <span class="cloud-sub">${w.sublabel}</span>
              </span>
            </button>
          `
        ).join('')}
      </div>
    </section>
  `;

  container.querySelectorAll('[data-open-world]').forEach((btn) => {
    btn.addEventListener('click', () => onNavigate(btn.dataset.openWorld));
  });
}

/** Memory Page: centered text surrounded by small randomly scattered collage photos. */
export function renderMemoryWorld(container, { world, onNavigate }) {
  const files = getFolderPhotos(world.folder);

  const openLightbox = (index, reuse = false) => {
    const safeIdx = (index + files.length) % files.length;
    const src = photoSrc(world.folder, files[safeIdx]);
    const thumbsHTML =
      files.length > 1
        ? `
          <div class="gallery-thumbs" role="tablist" aria-label="Choose a photo">
            ${files
              .map(
                (f, i) => `
                  <button
                    type="button"
                    class="gallery-thumb ${i === safeIdx ? 'is-active' : ''}"
                    data-lb-jump="${i}"
                    aria-label="Photo ${i + 1} of ${files.length}"
                    ${i === safeIdx ? 'aria-current="true"' : ''}
                  >
                    <img src="${photoSrc(world.folder, f)}" alt="" loading="lazy">
                  </button>
                `
              )
              .join('')}
          </div>
        `
        : '';

    const html = `
      <div class="gallery-counter">${safeIdx + 1} / ${files.length}</div>
      <div class="lightbox-frame">
        <img src="${src}" alt="${world.title} photo ${safeIdx + 1}">
      </div>
      ${
        files.length > 1
          ? `
            <div class="lightbox-nav">
              <button type="button" class="btn-outline" data-lb-prev>← Prev</button>
              <button type="button" class="btn-soft" data-lb-next>Next →</button>
            </div>
          `
          : ''
      }
      ${thumbsHTML}
    `;

    const bind = () => {
      const prevBtn = document.querySelector('[data-lb-prev]');
      const nextBtn = document.querySelector('[data-lb-next]');
      if (prevBtn) prevBtn.addEventListener('click', () => openLightbox(safeIdx - 1, true));
      if (nextBtn) nextBtn.addEventListener('click', () => openLightbox(safeIdx + 1, true));
      document.querySelectorAll('[data-lb-jump]').forEach((t) => {
        t.addEventListener('click', () => openLightbox(Number(t.dataset.lbJump), true));
      });
      const activeThumb = document.querySelector('.gallery-thumb.is-active');
      if (activeThumb) activeThumb.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    };

    if (reuse) {
      updateModalContent(world.title, html);
      bind();
    } else {
      openModal({
        title: world.title,
        html,
        onKeyDown: (e) => {
          if (files.length <= 1) return;
          if (e.key === 'ArrowLeft') {
            e.preventDefault();
            openLightbox(safeIdx - 1, true);
          } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            openLightbox(safeIdx + 1, true);
          }
        },
      });
      requestAnimationFrame(bind);
    }
  };

  const otherWorlds = MEMORY_WORLDS.filter((w) => w.id !== world.id);

  const justUsDatesHTML =
    world.id === 'just-us'
      ? `
        <div class="date-keepsake date-nov" aria-label="17 November 2026">17 November 2026</div>
        <div class="date-keepsake date-dec" aria-label="14 December 2026">14 December 2026</div>
      `
      : '';

  container.innerHTML = `
    <article class="collage-page" aria-labelledby="memory-title">
      ${justUsDatesHTML}
      <div class="collage-center-note">
        <h1 id="memory-title" class="collage-title">${world.title}</h1>
        ${world.story ? `<p class="collage-story">${world.story}</p>` : ''}
        ${world.customNote ? `<p class="collage-custom-note">${world.customNote}</p>` : ''}
      </div>

      ${
        files.length > 0
          ? `
            <div class="collage-scatter" aria-label="${world.title} photo collage">
              ${files
                .map((file, idx) => {
                  const slot = seededScatter(idx, files.length);
                  return `
                    <button
                      type="button"
                      class="collage-photo"
                      style="--px:${slot.x}%; --py:${slot.y}%; --pw:${slot.w}px; --c-rot:${slot.r}deg; --c-ratio:${slot.ratio}; z-index:${slot.z};"
                      data-photo-idx="${idx}"
                      aria-label="Open photo ${idx + 1} from ${world.title}"
                    >
                      <img src="${photoSrc(world.folder, file)}" alt="" loading="lazy" decoding="async">
                    </button>
                  `;
                })
                .join('')}
            </div>
          `
          : `
            <div class="empty-memory-banner">
              Run <code>python scripts/update-photos.py</code> to load your photos from
              <code>assets/photos/${world.folder}/</code> into this collage.
            </div>
          `
      }

      <nav class="cloud-hop-dock" aria-label="Switch memory page">
        <button type="button" class="cloud-hop-btn" data-hop="home">← Home</button>
        ${otherWorlds
          .map(
            (w) => `<button type="button" class="cloud-hop-btn" data-hop="${w.id}">${w.title}</button>`
          )
          .join('')}
      </nav>
    </article>
  `;

  container.querySelectorAll('[data-photo-idx]').forEach((btn) => {
    btn.addEventListener('click', () => openLightbox(Number(btn.dataset.photoIdx), false));
  });
  container.querySelectorAll('[data-hop]').forEach((btn) => {
    btn.addEventListener('click', () => onNavigate(btn.dataset.hop));
  });
}
