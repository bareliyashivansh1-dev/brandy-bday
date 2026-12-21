import { OPEN_WHEN_DATA } from '../data.js';
import { getState, updateState, markChapterComplete } from '../state.js';
import { lilyMiniSVG } from '../components/lilies.js';
import { openModal } from '../components/modal.js';
import { showToast, announce } from '../components/effects.js';

export function renderOpenWhen(container, { refreshPager }) {
  const render = () => {
    const state = getState();
    const openedSet = new Set(state.openedLetters);
    const needed = OPEN_WHEN_DATA.unlockThreshold;

    container.innerHTML = `
      <section class="chapter-section" aria-labelledby="openwhen-heading">
        <header class="chapter-head">
          <p class="eyebrow">Chapter 06</p>
          <h1 id="openwhen-heading" class="chapter-title">${OPEN_WHEN_DATA.heading}</h1>
          <div class="lily-divider" aria-hidden="true">${lilyMiniSVG('lavender')}</div>
          <p class="chapter-subtitle">${OPEN_WHEN_DATA.subtitle}</p>
        </header>

        <div class="envelope-grid">
          ${OPEN_WHEN_DATA.letters
            .map((letter) => {
              const isOpened = openedSet.has(letter.id);
              return `
                <button
                  type="button"
                  class="envelope-card"
                  data-accent="${letter.accent}"
                  data-letter-id="${letter.id}"
                  aria-label="${letter.prompt}${isOpened ? ' (already opened)' : ''}"
                >
                  ${isOpened ? '<span class="envelope-stamp">Opened ✓</span>' : ''}
                  <span class="envelope-seal" aria-hidden="true">${lilyMiniSVG(letter.accent)}</span>
                  <span class="envelope-prompt">${letter.prompt}</span>
                </button>
              `;
            })
            .join('')}
        </div>

        <div style="text-align: center;">
          <p class="progress-chip">
            ${openedSet.size} / ${OPEN_WHEN_DATA.letters.length} envelopes opened
            ${openedSet.size < needed ? ` · open ${needed - openedSet.size} more for the finale` : ' · finale unlocked!'}
          </p>
        </div>
      </section>
    `;

    container.querySelectorAll('[data-letter-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.letterId;
        const letter = OPEN_WHEN_DATA.letters.find((l) => l.id === id);
        if (!letter) return;

        updateState((s) => {
          const set = new Set(s.openedLetters);
          set.add(id);
          s.openedLetters = Array.from(set);
        });

        if (getState().openedLetters.length >= needed) {
          const newlyUnlocked = markChapterComplete(6);
          if (newlyUnlocked) {
            showToast('Chapter 07: Birthday Letter & Finale unlocked');
            announce('Chapter 7 unlocked: Personal Birthday Letter and Starry Finale');
          }
        }

        const html = `
          <article class="letter-modal-body">
            <div style="width: 40px; height: 40px; margin-bottom: 0.5rem;">${lilyMiniSVG(letter.accent)}</div>
            <p class="eyebrow" style="margin-bottom: 0.35rem;">${letter.prompt}</p>
            <p class="letter-salutation">${letter.salutation}</p>
            ${letter.paragraphs.map((p) => `<p class="letter-paragraph">${p}</p>`).join('')}
            <p class="letter-signoff">${letter.signoff}</p>
          </article>
        `;

        render();
        refreshPager();
        openModal({ title: letter.prompt, html });
      });
    });
  };

  render();
}
