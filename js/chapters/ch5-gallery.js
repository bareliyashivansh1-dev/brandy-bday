import { GALLERY_DATA } from '../data.js';
import { getState, updateState, markChapterComplete } from '../state.js';
import { lilyMiniSVG } from '../components/lilies.js';
import { openModal, updateModalContent } from '../components/modal.js';
import { showToast, announce } from '../components/effects.js';

export function renderGallery(container, { refreshPager }) {
  let activeTag = 'All';

  const getFilteredItems = () =>
    activeTag === 'All'
      ? GALLERY_DATA.items
      : GALLERY_DATA.items.filter((item) => item.tag === activeTag);

  const buildLightboxHTML = (item, index, list) => `
    <div class="lightbox-frame">
      <img src="${item.src}" alt="${item.alt}">
    </div>
    <h3 class="lightbox-caption">${item.caption}</h3>
    <p class="lightbox-meta">${item.date} · ${item.tag} · ${index + 1} / ${list.length}</p>
    <p class="lightbox-story">${item.story}</p>
    <div class="lightbox-nav">
      <button type="button" class="btn-outline" data-lb-prev ${list.length <= 1 ? 'disabled' : ''}>← Previous</button>
      <button type="button" class="btn-soft" data-lb-next ${list.length <= 1 ? 'disabled' : ''}>Next →</button>
    </div>
  `;

  const showLightboxAt = (index, list, reuseModal = false) => {
    const safeIndex = (index + list.length) % list.length;
    const item = list[safeIndex];

    updateState((s) => {
      const set = new Set(s.viewedPhotos);
      set.add(item.id);
      s.viewedPhotos = Array.from(set);
    });

    const newlyUnlocked = markChapterComplete(5);
    if (newlyUnlocked) {
      showToast('Chapter 06: Open When Letters unlocked');
      announce('Chapter 6 unlocked: Open When Letters');
    }
    refreshPager();

    const html = buildLightboxHTML(item, safeIndex, list);
    const bindNav = () => {
      const prevBtn = document.querySelector('[data-lb-prev]');
      const nextBtn = document.querySelector('[data-lb-next]');
      if (prevBtn) prevBtn.addEventListener('click', () => showLightboxAt(safeIndex - 1, list, true));
      if (nextBtn) nextBtn.addEventListener('click', () => showLightboxAt(safeIndex + 1, list, true));
    };

    if (reuseModal) {
      updateModalContent(item.caption, html);
      bindNav();
    } else {
      openModal({
        title: item.caption,
        html,
        onKeyDown: (event) => {
          if (event.key === 'ArrowLeft') {
            event.preventDefault();
            showLightboxAt(safeIndex - 1, list, true);
          } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            showLightboxAt(safeIndex + 1, list, true);
          }
        },
      });
      requestAnimationFrame(bindNav);
    }
  };

  const render = () => {
    const list = getFilteredItems();
    const state = getState();
    const viewedCount = state.viewedPhotos.length;

    container.innerHTML = `
      <section class="chapter-section" aria-labelledby="gallery-heading">
        <header class="chapter-head">
          <p class="eyebrow">Chapter 05</p>
          <h1 id="gallery-heading" class="chapter-title">${GALLERY_DATA.heading}</h1>
          <div class="lily-divider" aria-hidden="true">${lilyMiniSVG('peach')}</div>
          <p class="chapter-subtitle">${GALLERY_DATA.subtitle}</p>
        </header>

        <div class="filter-row" role="tablist" aria-label="Filter memories by tag">
          ${GALLERY_DATA.tags
            .map(
              (tag) => `
                <button
                  type="button"
                  role="tab"
                  class="filter-chip ${activeTag === tag ? 'is-active' : ''}"
                  aria-selected="${activeTag === tag ? 'true' : 'false'}"
                  data-filter-tag="${tag}"
                >
                  ${tag}
                </button>
              `
            )
            .join('')}
        </div>

        <div class="gallery-grid">
          ${list
            .map(
              (item, idx) => `
                <button
                  type="button"
                  class="polaroid-btn"
                  style="--tilt: ${item.tilt}deg"
                  data-photo-index="${idx}"
                  aria-label="Open memory: ${item.caption}"
                >
                  <span class="washi-tape ${idx % 3 === 0 ? '' : idx % 3 === 1 ? 'peach' : 'sage'}" aria-hidden="true"></span>
                  <div class="polaroid-frame">
                    <img src="${item.src}" alt="${item.alt}" loading="lazy" decoding="async">
                    <span class="polaroid-lily" aria-hidden="true">${lilyMiniSVG('cream')}</span>
                  </div>
                  <p class="polaroid-caption">${item.caption}</p>
                  <p class="polaroid-date">${item.date}</p>
                </button>
              `
            )
            .join('')}
        </div>

        <div style="text-align: center;">
          <p class="progress-chip">
            ${viewedCount} / ${GALLERY_DATA.items.length} memories opened
          </p>
        </div>
      </section>
    `;

    container.querySelectorAll('[data-filter-tag]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTag = btn.dataset.filterTag;
        render();
      });
    });

    container.querySelectorAll('[data-photo-index]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.photoIndex);
        showLightboxAt(idx, list, false);
      });
    });
  };

  render();
}
