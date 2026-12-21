import { SITE_CONFIG, photoSrc } from './data.js';
import { lilyBloomSVG, lilyMiniSVG } from './components/lilies.js';
import { openModal, updateModalContent } from './components/modal.js';

const DEFAULT_TILTS = [-2.1, 1.6, -1.2, 2.2, -1.7, 1.1];
const TAPE_TONES = ['', 'peach', 'sage'];

function normalizePhoto(entry, index) {
  if (typeof entry === 'string') {
    return {
      file: entry,
      alt: '',
      caption: '',
      ratio: '4 / 3',
      tilt: DEFAULT_TILTS[index % DEFAULT_TILTS.length],
    };
  }
  return {
    file: entry.file,
    alt: entry.alt || entry.caption || '',
    caption: entry.caption || '',
    ratio: entry.ratio || '4 / 3',
    tilt: typeof entry.tilt === 'number' ? entry.tilt : DEFAULT_TILTS[index % DEFAULT_TILTS.length],
  };
}

/**
 * Render the opening cover for Brandy.
 * Naming rule: cover MUST say "Brandy" — never "Brunda".
 */
export function renderCover(container, { spreads, onNavigate }) {
  const tiltCycle = [-1.8, 1.4, -0.9, 1.9, -1.3, 1.1];

  container.innerHTML = `
    <section class="scrap-view cover-sheet" aria-labelledby="cover-title">
      <div class="pressed-lily" style="top: 14px; right: 16px; width: 48px; height: 48px; transform: rotate(18deg);">
        ${lilyMiniSVG('peach')}
      </div>
      <div class="pressed-lily" style="bottom: 14px; left: 16px; width: 44px; height: 44px; transform: rotate(-16deg);">
        ${lilyMiniSVG('sage')}
      </div>

      <div class="cover-lily">${lilyBloomSVG('lavender')}</div>
      <p class="cover-label">scrapbook</p>
      <h1 id="cover-title" class="cover-title">${SITE_CONFIG.coverTitle}</h1>

      <div class="lily-divider" aria-hidden="true">${lilyMiniSVG('lavender')}</div>

      <p class="cover-wander-label">Open a spread</p>
      <div class="cover-scatter" role="navigation" aria-label="Scrapbook spreads">
        ${spreads
          .map(
            (spread, idx) => `
              <button
                type="button"
                class="cover-slip-btn"
                data-tone="${spread.tone}"
                data-open-spread="${spread.id}"
                style="--slip-tilt: ${tiltCycle[idx % tiltCycle.length]}deg"
              >
                <span>${spread.title}</span>
              </button>
            `
          )
          .join('')}
      </div>
    </section>
  `;

  container.querySelectorAll('[data-open-spread]').forEach((btn) => {
    btn.addEventListener('click', () => onNavigate(btn.dataset.openSpread));
  });
}

/**
 * Reusable scrapbook spread renderer.
 * Supports:
 *   - Curated overlapping Polaroids with optional captions (photos stand alone without one).
 *   - Minimal factual context only when explicitly provided in data.js.
 *   - Clean empty curation frame when `photos` is empty (no fake images generated).
 */
export function renderSpread(container, { spread, spreads, onNavigate }) {
  const photos = spread.photos.map(normalizePhoto);

  const openLightbox = (index, reuse = false) => {
    const safeIdx = (index + photos.length) % photos.length;
    const item = photos[safeIdx];
    const src = photoSrc(spread.folder, item.file);

    const html = `
      <div class="lightbox-frame">
        <img src="${src}" alt="${item.alt}">
      </div>
      ${item.caption ? `<p class="lightbox-caption">${item.caption}</p>` : ''}
      ${
        photos.length > 1
          ? `
            <div class="lightbox-nav">
              <button type="button" class="btn-outline" data-lb-prev>← Prev</button>
              <button type="button" class="btn-soft" data-lb-next>Next →</button>
            </div>
          `
          : ''
      }
    `;

    const bind = () => {
      const prevBtn = document.querySelector('[data-lb-prev]');
      const nextBtn = document.querySelector('[data-lb-next]');
      if (prevBtn) prevBtn.addEventListener('click', () => openLightbox(safeIdx - 1, true));
      if (nextBtn) nextBtn.addEventListener('click', () => openLightbox(safeIdx + 1, true));
    };

    if (reuse) {
      updateModalContent(item.caption || spread.title, html);
      bind();
    } else {
      openModal({
        title: item.caption || spread.title,
        html,
        onKeyDown: (event) => {
          if (photos.length <= 1) return;
          if (event.key === 'ArrowLeft') {
            event.preventDefault();
            openLightbox(safeIdx - 1, true);
          } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            openLightbox(safeIdx + 1, true);
          }
        },
      });
      requestAnimationFrame(bind);
    }
  };

  const photoAreaHTML =
    photos.length > 0
      ? `
        <div class="polaroid-scatter">
          ${photos
            .map(
              (item, idx) => `
                <button
                  type="button"
                  class="scrap-photo"
                  style="--photo-tilt: ${item.tilt}deg; --photo-ratio: ${item.ratio};"
                  data-photo-idx="${idx}"
                  aria-label="${item.caption ? `View photo: ${item.caption}` : `View photo from ${spread.title}`}"
                >
                  <span class="washi-tape ${TAPE_TONES[idx % TAPE_TONES.length]}" aria-hidden="true"></span>
                  <div class="scrap-photo-frame photo-corners">
                    <img
                      src="${photoSrc(spread.folder, item.file)}"
                      alt="${item.alt}"
                      loading="lazy"
                      decoding="async"
                    >
                  </div>
                  ${item.caption ? `<p class="scrap-photo-caption">${item.caption}</p>` : ''}
                </button>
              `
            )
            .join('')}
        </div>
      `
      : `
        <div class="empty-slot-board" aria-label="Empty curated photo slots">
          ${[-1.8, 1.5, -1.1]
            .map(
              (tilt, idx) => `
                <div class="empty-polaroid" style="--photo-tilt: ${tilt}deg;">
                  <span class="washi-tape ${TAPE_TONES[idx % TAPE_TONES.length]}" aria-hidden="true"></span>
                  <div class="empty-polaroid-well">
                    <span class="empty-polaroid-lily">${lilyMiniSVG(spread.lilyVariant)}</span>
                    <span>curated slot</span>
                  </div>
                </div>
              `
            )
            .join('')}
        </div>
        <p class="curate-hint">
          Add selected filenames from <code>assets/photos/${spread.folder}/</code> to
          <code>js/data.js</code>.
        </p>
      `;

  const otherSpreads = spreads.filter((s) => s.id !== spread.id);

  container.innerHTML = `
    <article class="scrap-view spread-shell" data-tone="${spread.tone}" aria-labelledby="spread-title">
      <div class="pressed-lily" style="top: 12px; right: 14px; width: 42px; height: 42px; transform: rotate(14deg);">
        ${lilyMiniSVG(spread.lilyVariant)}
      </div>

      <header class="spread-head">
        ${spread.label ? `<p class="spread-kicker">${spread.label}</p>` : ''}
        <h1 id="spread-title" class="spread-title">${spread.title}</h1>
        <div class="lily-divider" aria-hidden="true">${lilyMiniSVG(spread.lilyVariant)}</div>
        ${spread.context ? `<p class="spread-fact">${spread.context}</p>` : ''}
        ${
          spread.subtags && spread.subtags.length
            ? `<div class="spread-subtags">${spread.subtags
                .map((t) => `<span class="subtag-pill">${t}</span>`)
                .join('')}</div>`
            : ''
        }
      </header>

      ${photoAreaHTML}

      <div class="spread-wander-bar">
        <button type="button" class="btn-outline" data-back-cover>← Cover</button>
        <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
          ${otherSpreads
            .map(
              (s) =>
                `<button type="button" class="btn-soft" data-goto-spread="${s.id}">${s.title}</button>`
            )
            .join('')}
        </div>
      </div>
    </article>
  `;

  container.querySelector('[data-back-cover]').addEventListener('click', () => onNavigate('cover'));
  container.querySelectorAll('[data-goto-spread]').forEach((btn) => {
    btn.addEventListener('click', () => onNavigate(btn.dataset.gotoSpread));
  });
  container.querySelectorAll('[data-photo-idx]').forEach((btn) => {
    btn.addEventListener('click', () => openLightbox(Number(btn.dataset.photoIdx), false));
  });
}
