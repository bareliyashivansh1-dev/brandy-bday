import { WELCOME_DATA } from '../data.js';
import { markChapterComplete } from '../state.js';
import { lilyBloomSVG, lilyMiniSVG } from '../components/lilies.js';
import { launchLilyPetals } from '../components/effects.js';

export function renderWelcome(container, { goToChapter }) {
  container.innerHTML = `
    <section class="chapter-section welcome-stage" aria-labelledby="welcome-heading">
      <div class="lily-corner top-right">${lilyMiniSVG('peach')}</div>
      <div class="lily-corner bottom-left">${lilyMiniSVG('sage')}</div>

      <div class="welcome-lily-wrap">
        ${lilyBloomSVG('lavender')}
      </div>

      <p class="welcome-badge">${WELCOME_DATA.badge}</p>
      <h1 id="welcome-heading" class="welcome-title">${WELCOME_DATA.heading}</h1>
      <div class="lily-divider" aria-hidden="true">${lilyMiniSVG('lavender')}</div>

      <p class="welcome-subtitle">${WELCOME_DATA.subtitle}</p>
      <p class="welcome-note">${WELCOME_DATA.handwrittenNote}</p>

      <button type="button" class="seal-btn" id="enter-world-btn">
        <span class="seal-icon" aria-hidden="true">${lilyMiniSVG('cream')}</span>
        <span>${WELCOME_DATA.enterButton}</span>
      </button>
    </section>
  `;

  container.querySelector('#enter-world-btn').addEventListener('click', () => {
    markChapterComplete(1);
    launchLilyPetals(10);
    goToChapter(2);
  });
}
