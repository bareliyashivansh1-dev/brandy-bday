import { MANY_SIDES_DATA } from '../data.js';
import { getState, updateState, markChapterComplete } from '../state.js';
import { lilyMiniSVG } from '../components/lilies.js';
import { showToast, announce } from '../components/effects.js';

export function renderManySides(container, { refreshPager }) {
  const render = () => {
    const state = getState();
    const opened = new Set(state.openedSides);

    container.innerHTML = `
      <section class="chapter-section" aria-labelledby="sides-heading">
        <header class="chapter-head">
          <p class="eyebrow">Chapter 02</p>
          <h1 id="sides-heading" class="chapter-title">${MANY_SIDES_DATA.heading}</h1>
          <div class="lily-divider" aria-hidden="true">${lilyMiniSVG('lavender')}</div>
          <p class="chapter-subtitle">${MANY_SIDES_DATA.subtitle}</p>
        </header>

        <div class="sides-grid">
          ${MANY_SIDES_DATA.cards
            .map((card) => {
              const isOpen = opened.has(card.id);
              return `
                <button
                  type="button"
                  class="side-card ${isOpen ? 'is-open' : ''}"
                  data-accent="${card.accent}"
                  data-side-id="${card.id}"
                  aria-expanded="${isOpen ? 'true' : 'false'}"
                >
                  <span class="washi-tape ${card.accent}" aria-hidden="true"></span>
                  <div class="lily-corner top-right">${lilyMiniSVG(card.lilyVariant)}</div>
                  <span class="side-tag">${card.tag}</span>
                  <h2 class="side-title">${card.title}</h2>
                  <p class="side-summary">${card.summary}</p>
                  <div class="side-details" ${isOpen ? '' : 'hidden'}>
                    <ul class="side-bullets">
                      ${card.bullets.map((b) => `<li>${b}</li>`).join('')}
                    </ul>
                    <p class="side-quote">${card.quote}</p>
                  </div>
                  <span class="side-toggle-hint">${isOpen ? 'Tap to fold note' : 'Tap to unfold note ✦'}</span>
                </button>
              `;
            })
            .join('')}
        </div>

        <div style="text-align: center;">
          <p class="progress-chip">
            ${opened.size} / ${MANY_SIDES_DATA.cards.length} sides unfolded
          </p>
        </div>
      </section>
    `;

    container.querySelectorAll('[data-side-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.sideId;
        updateState((s) => {
          const set = new Set(s.openedSides);
          if (set.has(id)) {
            set.delete(id);
          } else {
            set.add(id);
          }
          s.openedSides = Array.from(set);
        });

        // Relaxed unlock: exploring at least 1 card unlocks Chapter 3.
        if (getState().openedSides.length >= 1) {
          const newlyUnlocked = markChapterComplete(2);
          if (newlyUnlocked) {
            showToast('Chapter 03: Brandy Archives unlocked');
            announce('Chapter 3 unlocked: Brandy Archives');
          }
        }
        render();
        refreshPager();
      });
    });
  };

  render();
}
