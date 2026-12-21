import { CHAPTER_META, FINALE_DATA } from '../data.js';
import { getState, updateState, markChapterComplete } from '../state.js';
import { lilyBloomSVG, lilyMiniSVG } from '../components/lilies.js';
import { launchLilyPetals, announce } from '../components/effects.js';

export function renderFinale(container, { goToChapter }) {
  markChapterComplete(7);

  const render = () => {
    const state = getState();
    const wished = state.wishesReleased > 0;

    container.innerHTML = `
      <section class="chapter-section finale-wrap" aria-labelledby="finale-heading">
        <div class="finale-lily-hero">
          ${lilyBloomSVG('twilight')}
        </div>

        <p class="eyebrow">Chapter 07 · Starry Finale</p>
        <h1 id="finale-heading" class="chapter-title">${FINALE_DATA.heading}</h1>
        <div class="lily-divider" aria-hidden="true">${lilyMiniSVG('twilight')}</div>
        <p class="chapter-subtitle">${FINALE_DATA.subtitle}</p>

        <article class="finale-letter">
          <div class="lily-corner top-right">${lilyMiniSVG('lavender')}</div>
          <div class="lily-corner bottom-left">${lilyMiniSVG('peach')}</div>
          <p class="letter-salutation">${FINALE_DATA.salutation}</p>
          ${FINALE_DATA.paragraphs.map((p) => `<p class="letter-paragraph">${p}</p>`).join('')}
          <p class="letter-signoff">${FINALE_DATA.signoff}</p>
        </article>

        <div class="wish-box">
          <button type="button" class="wish-btn" id="wish-btn">
            ✦ ${FINALE_DATA.wishButtonLabel}
          </button>
          ${wished ? `<p class="wish-message" role="status">${FINALE_DATA.wishAfterMessage}</p>` : ''}
        </div>

        <div style="margin-top: 2rem;">
          <h2 style="font-size: 1.5rem; color: var(--twilight-ink); margin-bottom: 0.35rem;">Revisit Any Chapter</h2>
          <p style="font-size: var(--text-sm); color: var(--twilight-muted);">
            Every page of this little world is open whenever you want to come back.
          </p>
          <div class="revisit-grid">
            ${CHAPTER_META.slice(0, 6)
              .map(
                (ch) => `
                  <button type="button" class="revisit-chip" data-revisit="${ch.id}">
                    <span style="opacity: 0.72; font-size: 0.72rem;">0${ch.id}</span>
                    <span>${ch.shortTitle}</span>
                  </button>
                `
              )
              .join('')}
          </div>
        </div>
      </section>
    `;

    container.querySelector('#wish-btn').addEventListener('click', () => {
      updateState((s) => {
        s.wishesReleased = (s.wishesReleased || 0) + 1;
      });
      launchLilyPetals(20);
      announce(FINALE_DATA.wishAfterMessage);
      render();
    });

    container.querySelectorAll('[data-revisit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        goToChapter(Number(btn.dataset.revisit));
      });
    });
  };

  launchLilyPetals(8);
  render();
}
