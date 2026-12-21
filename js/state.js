import { CHAPTER_META, SITE_CONFIG } from './data.js';

const TOTAL_CHAPTERS = CHAPTER_META.length;

function createDefaultState() {
  return {
    unlockedChapters: [1],
    completedChapters: [],
    previewAll: false,
    openedSides: [],
    quiz: {
      currentIndex: 0,
      answers: {},
      finished: false,
    },
    bloomedLilies: [],
    lastLilyId: null,
    viewedPhotos: [],
    openedLetters: [],
    wishesReleased: 0,
  };
}

function loadState() {
  const fallback = createDefaultState();
  try {
    const raw = localStorage.getItem(SITE_CONFIG.storageKey);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    const validIds = new Set(CHAPTER_META.map((c) => c.id));
    const unlocked = Array.isArray(parsed.unlockedChapters)
      ? parsed.unlockedChapters.filter((id) => validIds.has(id))
      : [1];
    if (!unlocked.includes(1)) unlocked.unshift(1);
    const completed = Array.isArray(parsed.completedChapters)
      ? parsed.completedChapters.filter((id) => validIds.has(id))
      : [];

    return {
      ...fallback,
      ...parsed,
      unlockedChapters: Array.from(new Set(unlocked)).sort((a, b) => a - b),
      completedChapters: Array.from(new Set(completed)).sort((a, b) => a - b),
      quiz: {
        ...fallback.quiz,
        ...(parsed.quiz || {}),
      },
    };
  } catch {
    return fallback;
  }
}

let state = loadState();
const listeners = new Set();

function persist() {
  try {
    localStorage.setItem(SITE_CONFIG.storageKey, JSON.stringify(state));
  } catch {
    // Private browsing or storage quota reached — continue in memory.
  }
}

function notify() {
  listeners.forEach((fn) => fn(state));
}

export function getState() {
  return state;
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function isChapterUnlocked(chapterId) {
  return state.previewAll || state.unlockedChapters.includes(chapterId);
}

export function isChapterCompleted(chapterId) {
  return state.completedChapters.includes(chapterId);
}

export function getHighestUnlocked() {
  return state.previewAll ? TOTAL_CHAPTERS : Math.max(...state.unlockedChapters, 1);
}

export function unlockChapter(chapterId) {
  if (chapterId < 1 || chapterId > TOTAL_CHAPTERS) return false;
  if (state.unlockedChapters.includes(chapterId)) return false;
  state.unlockedChapters = [...state.unlockedChapters, chapterId].sort((a, b) => a - b);
  persist();
  notify();
  return true;
}

export function markChapterComplete(chapterId) {
  let changed = false;
  if (!state.completedChapters.includes(chapterId)) {
    state.completedChapters = [...state.completedChapters, chapterId].sort((a, b) => a - b);
    changed = true;
  }
  const nextId = chapterId + 1;
  let newlyUnlocked = false;
  if (nextId <= TOTAL_CHAPTERS && !state.unlockedChapters.includes(nextId)) {
    state.unlockedChapters = [...state.unlockedChapters, nextId].sort((a, b) => a - b);
    newlyUnlocked = true;
    changed = true;
  }
  if (changed) {
    persist();
    notify();
  }
  return newlyUnlocked;
}

export function setPreviewAll(enabled) {
  state.previewAll = Boolean(enabled);
  persist();
  notify();
}

export function updateState(mutator) {
  mutator(state);
  persist();
  notify();
}

export function resetProgress() {
  state = createDefaultState();
  persist();
  notify();
}
