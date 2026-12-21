import { CHAPTER_META } from '../data.js';
import {
  getState,
  isChapterUnlocked,
  isChapterCompleted,
  setPreviewAll,
  resetProgress,
} from '../state.js';

let navigateFn = () => {};

function getEls() {
  return {
    indicator: document.getElementById('chapter-indicator'),
    progressFill: document.getElementById('progress-fill'),
    mapToggle: document.getElementById('map-toggle'),
    drawer: document.getElementById('chapter-drawer'),
    drawerBackdrop: document.getElementById('drawer-backdrop'),
    drawerClose: document.getElementById('drawer-close'),
    chapterList: document.getElementById('chapter-list'),
    previewDrawer: document.getElementById('preview-toggle-drawer'),
    previewFooter: document.getElementById('preview-toggle-footer'),
    resetBtn: document.getElementById('reset-progress'),
  };
}

export function openDrawer() {
  const { drawer, drawerBackdrop, mapToggle, drawerClose } = getEls();
  drawer.hidden = false;
  drawerBackdrop.hidden = false;
  drawer.setAttribute('aria-hidden', 'false');
  mapToggle.setAttribute('aria-expanded', 'true');
  drawerClose.focus();
}

export function closeDrawer() {
  const { drawer, drawerBackdrop, mapToggle } = getEls();
  if (drawer.hidden) return;
  drawer.hidden = true;
  drawerBackdrop.hidden = true;
  drawer.setAttribute('aria-hidden', 'true');
  mapToggle.setAttribute('aria-expanded', 'false');
  mapToggle.focus();
}

export function initNav({ onNavigate, onReset }) {
  navigateFn = onNavigate;
  const { mapToggle, drawerBackdrop, drawerClose, previewDrawer, previewFooter, resetBtn } =
    getEls();

  mapToggle.addEventListener('click', () => {
    const isExpanded = mapToggle.getAttribute('aria-expanded') === 'true';
    if (isExpanded) closeDrawer();
    else openDrawer();
  });

  drawerBackdrop.addEventListener('click', closeDrawer);
  drawerClose.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', (event) => {
    const { drawer } = getEls();
    if (event.key === 'Escape' && !drawer.hidden) {
      closeDrawer();
    }
  });

  const handlePreviewToggle = (event) => {
    setPreviewAll(event.target.checked);
  };
  previewDrawer.addEventListener('change', handlePreviewToggle);
  previewFooter.addEventListener('change', handlePreviewToggle);

  resetBtn.addEventListener('click', () => {
    if (window.confirm('Start over and reset all chapter progress?')) {
      resetProgress();
      if (typeof onReset === 'function') onReset();
    }
  });
}

export function renderNav(currentChapterId) {
  const { indicator, progressFill, chapterList, previewDrawer, previewFooter } = getEls();
  const state = getState();
  const total = CHAPTER_META.length;

  indicator.textContent = `${String(currentChapterId).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
  progressFill.style.width = `${(currentChapterId / total) * 100}%`;

  previewDrawer.checked = state.previewAll;
  previewFooter.checked = state.previewAll;

  chapterList.innerHTML = CHAPTER_META.map((ch) => {
    const unlocked = isChapterUnlocked(ch.id);
    const completed = isChapterCompleted(ch.id);
    const isCurrent = ch.id === currentChapterId;

    let statusText = 'Locked';
    if (isCurrent) statusText = 'Reading now';
    else if (completed) statusText = 'Revisit anytime ✓';
    else if (unlocked) statusText = state.previewAll && !state.unlockedChapters.includes(ch.id) ? 'Preview available' : 'Unlocked';

    const classes = [
      'chapter-item-btn',
      isCurrent ? 'is-current' : '',
      completed ? 'is-completed' : '',
    ]
      .filter(Boolean)
      .join(' ');

    return `
      <li>
        <button
          type="button"
          class="${classes}"
          data-goto-chapter="${ch.id}"
          ${unlocked ? '' : 'disabled'}
          ${isCurrent ? 'aria-current="page"' : ''}
        >
          <span class="chapter-num">${String(ch.id).padStart(2, '0')}</span>
          <span class="chapter-item-meta">
            <span class="chapter-item-title">${ch.title}</span>
            <span class="chapter-item-status">${statusText}</span>
          </span>
        </button>
      </li>
    `;
  }).join('');

  chapterList.querySelectorAll('[data-goto-chapter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = Number(btn.dataset.gotoChapter);
      closeDrawer();
      navigateFn(targetId);
    });
  });
}
