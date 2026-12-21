import { QUIZ_DATA } from '../data.js';
import { getState, updateState, markChapterComplete } from '../state.js';
import { lilyMiniSVG } from '../components/lilies.js';
import { showToast, announce } from '../components/effects.js';

export function renderQuiz(container, { refreshPager, goToChapter }) {
  const render = () => {
    const state = getState();
    const { currentIndex, answers, finished } = state.quiz;
    const total = QUIZ_DATA.questions.length;

    if (finished) {
      const score = QUIZ_DATA.questions.reduce(
        (acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0),
        0
      );

      container.innerHTML = `
        <section class="chapter-section" aria-labelledby="quiz-heading">
          <header class="chapter-head">
            <p class="eyebrow">Chapter 03</p>
            <h1 id="quiz-heading" class="chapter-title">${QUIZ_DATA.heading}</h1>
            <div class="lily-divider" aria-hidden="true">${lilyMiniSVG('lavender')}</div>
          </header>

          <div class="paper-card quiz-card">
            <span class="washi-tape sage" aria-hidden="true"></span>
            <div class="quiz-result">
              <div class="result-stamp">
                <span class="result-score">${score}/${total}</span>
                <span style="font-size: 0.72rem; letter-spacing: 0.08em; text-transform: uppercase;">Archived</span>
              </div>
              <h2 style="font-size: 1.8rem; margin-bottom: 0.5rem;">All stamped and saved!</h2>
              <p style="color: var(--ink-muted); max-width: 440px; margin: 0 auto 1.4rem;">
                Score is just for giggles — every guess belongs in the Brandy Archives.
              </p>
              <div style="display: flex; justify-content: center; gap: 0.75rem; flex-wrap: wrap;">
                <button type="button" class="btn-outline" id="quiz-retake">Retake Quiz</button>
                <button type="button" class="btn-primary" id="quiz-to-garden">Visit the Lily Garden →</button>
              </div>
            </div>
          </div>
        </section>
      `;

      container.querySelector('#quiz-retake').addEventListener('click', () => {
        updateState((s) => {
          s.quiz = { currentIndex: 0, answers: {}, finished: false };
        });
        render();
      });

      container.querySelector('#quiz-to-garden').addEventListener('click', () => {
        goToChapter(4);
      });
      return;
    }

    const q = QUIZ_DATA.questions[currentIndex];
    const picked = answers[q.id];
    const hasAnswered = typeof picked === 'number';
    const isCorrect = hasAnswered && picked === q.correctIndex;

    container.innerHTML = `
      <section class="chapter-section" aria-labelledby="quiz-heading">
        <header class="chapter-head">
          <p class="eyebrow">Chapter 03</p>
          <h1 id="quiz-heading" class="chapter-title">${QUIZ_DATA.heading}</h1>
          <div class="lily-divider" aria-hidden="true">${lilyMiniSVG('lavender')}</div>
          <p class="chapter-subtitle">${QUIZ_DATA.subtitle}</p>
        </header>

        <div class="paper-card quiz-card">
          <span class="washi-tape peach" aria-hidden="true"></span>
          <div class="lily-corner top-right">${lilyMiniSVG('lavender')}</div>

          <div class="quiz-dots" aria-hidden="true">
            ${QUIZ_DATA.questions
              .map(
                (item, idx) => `
                  <span class="quiz-dot ${idx === currentIndex ? 'is-current' : ''} ${typeof answers[item.id] === 'number' ? 'is-done' : ''}"></span>
                `
              )
              .join('')}
          </div>

          <p class="quiz-index-label">Archive Card ${currentIndex + 1} of ${total}</p>
          <h2 class="quiz-question">${q.question}</h2>

          <div class="quiz-options">
            ${q.options
              .map((opt, idx) => {
                let cls = 'quiz-option';
                if (hasAnswered) {
                  if (idx === q.correctIndex) cls += ' is-correct';
                  else if (idx === picked) cls += ' is-gentle-wrong';
                }
                return `
                  <button
                    type="button"
                    class="${cls}"
                    data-option-index="${idx}"
                    ${hasAnswered ? 'disabled' : ''}
                  >
                    ${opt}
                  </button>
                `;
              })
              .join('')}
          </div>

          ${
            hasAnswered
              ? `
                <div class="quiz-feedback" role="status">
                  ${isCorrect ? q.noteCorrect : q.noteWrong}
                </div>
              `
              : ''
          }

          <div class="quiz-actions">
            <button type="button" class="btn-link" id="quiz-skip-unlock">Skip to next chapter</button>
            ${
              hasAnswered
                ? `<button type="button" class="btn-primary" id="quiz-next-btn">
                     ${currentIndex === total - 1 ? 'See Archive Stamp →' : 'Next Card →'}
                   </button>`
                : `<span style="font-size: var(--text-xs); color: var(--ink-muted);">Pick an option to reveal a note</span>`
            }
          </div>
        </div>
      </section>
    `;

    container.querySelectorAll('[data-option-index]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.optionIndex);
        updateState((s) => {
          s.quiz.answers = { ...s.quiz.answers, [q.id]: idx };
        });
        announce(idx === q.correctIndex ? q.noteCorrect : q.noteWrong);
        render();
      });
    });

    const nextBtn = container.querySelector('#quiz-next-btn');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (currentIndex === total - 1) {
          updateState((s) => {
            s.quiz.finished = true;
          });
          const newlyUnlocked = markChapterComplete(3);
          if (newlyUnlocked) {
            showToast('Chapter 04: Lily Compliment Garden unlocked');
            announce('Chapter 4 unlocked: Lily Compliment Garden');
          }
          refreshPager();
        } else {
          updateState((s) => {
            s.quiz.currentIndex = currentIndex + 1;
          });
        }
        render();
      });
    }

    container.querySelector('#quiz-skip-unlock').addEventListener('click', () => {
      markChapterComplete(3);
      refreshPager();
      goToChapter(4);
    });
  };

  render();
}
