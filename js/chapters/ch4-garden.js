import { GARDEN_DATA } from '../data.js';
import { getState, updateState, markChapterComplete } from '../state.js';
import { lilyBloomSVG, lilyBudSVG, lilyMiniSVG } from '../components/lilies.js';
import { showToast, announce, launchLilyPetals } from '../components/effects.js';

export function renderGarden(container, { refreshPager }) {
  const render = () => {
    const state = getState();
    const bloomedSet = new Set(state.bloomedLilies);
    const activeLily = GARDEN_DATA.lilies.find((l) => l.id === state.lastLilyId) || null;
    const needed = GARDEN_DATA.unlockThreshold;

    container.innerHTML = `
      <section class="chapter-section" aria-labelledby="garden-heading">
        <header class="chapter-head">
          <p class="eyebrow">Chapter 04</p>
          <h1 id="garden-heading" class="chapter-title">${GARDEN_DATA.heading}</h1>
          <div class="lily-divider" aria-hidden="true">${lilyMiniSVG('sage')}</div>
          <p class="chapter-subtitle">${GARDEN_DATA.subtitle}</p>
        </header>

        <div class="garden-bed">
          <div class="garden-grid">
            ${GARDEN_DATA.lilies
              .map((lily) => {
                const isBloomed = bloomedSet.has(lily.id);
                return `
                  <button
                    type="button"
                    class="lily-plot ${isBloomed ? 'is-bloomed' : ''}"
                    data-lily-id="${lily.id}"
                    aria-pressed="${isBloomed ? 'true' : 'false'}"
                    aria-label="${isBloomed ? `Read note from ${lily.label}` : `Bloom ${lily.label}`}"
                  >
                    <div class="lily-plot-svg">
                      ${isBloomed ? lilyBloomSVG(lily.variant) : lilyBudSVG(lily.variant)}
                    </div>
                    <span class="lily-plot-label">${isBloomed ? lily.label + ' ✓' : lily.label}</span>
                  </button>
                `;
              })
              .join('')}
          </div>

          <div style="text-align: center;">
            <p class="progress-chip">
              ${bloomedSet.size} / ${GARDEN_DATA.lilies.length} lilies bloomed
              ${bloomedSet.size < needed ? ` · bloom ${needed - bloomedSet.size} more to unlock next` : ' · next chapter ready!'}
            </p>
          </div>
        </div>

        ${
          activeLily
            ? `
              <div class="compliment-card" role="status" aria-live="polite">
                <p class="compliment-label">${activeLily.label}</p>
                <p class="compliment-text">${activeLily.text}</p>
              </div>
            `
            : ''
        }
      </section>
    `;

    container.querySelectorAll('[data-lily-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.lilyId;
        const lilyObj = GARDEN_DATA.lilies.find((l) => l.id === id);
        const wasNew = !getState().bloomedLilies.includes(id);

        updateState((s) => {
          const set = new Set(s.bloomedLilies);
          set.add(id);
          s.bloomedLilies = Array.from(set);
          s.lastLilyId = id;
        });

        if (wasNew) {
          launchLilyPetals(5);
        }
        if (lilyObj) {
          announce(`${lilyObj.label}: ${lilyObj.text}`);
        }

        if (getState().bloomedLilies.length >= needed) {
          const newlyUnlocked = markChapterComplete(4);
          if (newlyUnlocked) {
            showToast('Chapter 05: Photo & Memory Collection unlocked');
            announce('Chapter 5 unlocked: Photo and Memory Collection');
          }
        }
        render();
        refreshPager();
      });
    });
  };

  render();
}
