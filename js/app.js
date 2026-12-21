import { MEMORY_WORLDS } from './data.js';
import { renderBackgroundMosaic, renderHomeSky, renderMemoryWorld } from './world.js';
import { lilyMiniSVG, lilyBloomSVG } from './components/lilies.js';
import { initModal, closeModal } from './components/modal.js';
import { initAudio, setAudioMood } from './components/audio.js';
import { populateStars, launchLilyPetals, announce } from './components/effects.js';

let currentRoute = 'home';
let isTransitioning = false;

function parseRoute() {
  const hash = window.location.hash.replace(/^#/, '');
  if (!hash || hash === 'home' || hash === 'cover') return 'home';
  return MEMORY_WORLDS.some((w) => w.id === hash) ? hash : 'home';
}

function renderRoute(route, { updateHash = true, focusHeading = true } = {}) {
  currentRoute = route;
  if (updateHash) {
    const nextHash = `#${route}`;
    if (window.location.hash !== nextHash) window.location.hash = nextHash;
  }

  document.body.dataset.view = route === 'home' ? 'home' : 'memory';
  document.body.dataset.world = route;
  closeModal();

  const mount = document.getElementById('world-container');
  const homePill = document.getElementById('home-pill');

  if (route === 'home') {
    if (homePill) homePill.hidden = true;
    renderBackgroundMosaic(null);
    setAudioMood('birthday');
    renderHomeSky(mount, { onNavigate: (id) => transitionTo(id) });
  } else {
    if (homePill) homePill.hidden = false;
    const world = MEMORY_WORLDS.find((w) => w.id === route);
    renderBackgroundMosaic(world.folder);
    setAudioMood(world.mood);
    renderMemoryWorld(mount, { world, onNavigate: (id) => transitionTo(id) });
  }

  window.scrollTo({ top: 0, behavior: 'auto' });

  if (focusHeading) {
    const h1 = mount.querySelector('h1');
    if (h1) {
      h1.setAttribute('tabindex', '-1');
      h1.focus({ preventScroll: true });
      announce(`Opened ${h1.textContent}`);
    }
  }
}

function transitionTo(route) {
  if (route === currentRoute || isTransitioning) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const veil = document.getElementById('cloud-transition');

  if (reduced || !veil) {
    renderRoute(route);
    return;
  }

  isTransitioning = true;
  veil.classList.add('is-active');
  launchLilyPetals(6);

  setTimeout(() => {
    renderRoute(route);
    setTimeout(() => {
      veil.classList.remove('is-active');
      isTransitioning = false;
    }, 140);
  }, 340);
}

function init() {
  const pillLily = document.getElementById('home-pill-lily');
  if (pillLily) pillLily.innerHTML = lilyMiniSVG('lavender');

  const transLily = document.getElementById('transition-lily');
  if (transLily) transLily.innerHTML = lilyBloomSVG('lavender');

  renderBackgroundMosaic();
  populateStars(24);
  initModal();
  initAudio();

  const homePill = document.getElementById('home-pill');
  if (homePill) {
    homePill.addEventListener('click', (e) => {
      e.preventDefault();
      transitionTo('home');
    });
  }

  window.addEventListener('hashchange', () => {
    const next = parseRoute();
    if (next !== currentRoute) renderRoute(next, { updateHash: false });
  });

  renderRoute(parseRoute(), { updateHash: true, focusHeading: false });
}

document.addEventListener('DOMContentLoaded', init);
