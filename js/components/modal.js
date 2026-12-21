/**
 * Accessible Modal / Lightbox Dialog
 * Handles focus trapping, Escape closing, background scroll locking, and focus restore.
 */

let lastFocused = null;
let keyHandler = null;
let extraKeyCallback = null;

function getElements() {
  return {
    root: document.getElementById('modal-root'),
    dialog: document.getElementById('modal-dialog'),
    title: document.getElementById('modal-title'),
    content: document.getElementById('modal-content'),
    closeBtn: document.getElementById('modal-close'),
  };
}

function getFocusable(container) {
  return Array.from(
    container.querySelectorAll(
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
    )
  ).filter((el) => el.offsetParent !== null);
}

export function initModal() {
  const { root, closeBtn } = getElements();
  if (!root) return;

  root.addEventListener('click', (event) => {
    if (event.target.hasAttribute('data-modal-close')) {
      closeModal();
    }
  });
  closeBtn.addEventListener('click', closeModal);
}

export function openModal({ title = 'Dialog', html = '', onKeyDown = null }) {
  const { root, dialog, title: titleEl, content } = getElements();
  if (!root) return;

  lastFocused = document.activeElement;
  titleEl.textContent = title;
  content.innerHTML = html;
  extraKeyCallback = onKeyDown;

  root.hidden = false;
  document.body.style.overflow = 'hidden';

  requestAnimationFrame(() => {
    const focusables = getFocusable(dialog);
    if (focusables.length > 0) {
      focusables[0].focus();
    } else {
      dialog.focus();
    }
  });

  if (keyHandler) document.removeEventListener('keydown', keyHandler);
  keyHandler = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeModal();
      return;
    }
    if (extraKeyCallback) {
      extraKeyCallback(event);
    }
    if (event.key === 'Tab') {
      const focusables = getFocusable(dialog);
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  };
  document.addEventListener('keydown', keyHandler);
}

export function updateModalContent(title, html) {
  const { title: titleEl, content } = getElements();
  if (!content) return;
  titleEl.textContent = title;
  content.innerHTML = html;
}

export function closeModal() {
  const { root, content } = getElements();
  if (!root || root.hidden) return;

  root.hidden = true;
  content.innerHTML = '';
  document.body.style.overflow = '';

  if (keyHandler) {
    document.removeEventListener('keydown', keyHandler);
    keyHandler = null;
  }
  extraKeyCallback = null;

  if (lastFocused && typeof lastFocused.focus === 'function') {
    lastFocused.focus();
  }
  lastFocused = null;
}

export function isModalOpen() {
  const { root } = getElements();
  return Boolean(root && !root.hidden);
}
