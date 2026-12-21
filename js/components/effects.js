import { lilyPetalSVG } from './lilies.js';

export function populateStars(count = 26) {
  const host = document.getElementById('ambient-stars');
  if (!host) return;
  host.innerHTML = '';

  const glyphs = ['✦', '✧', '·', '⋆'];
  for (let i = 0; i < count; i += 1) {
    const star = document.createElement('span');
    star.className = 'twinkle-star';
    star.textContent = glyphs[i % glyphs.length];
    star.style.left = `${(i * 37 + 7) % 96}%`;
    star.style.top = `${(i * 53 + 5) % 92}%`;
    star.style.fontSize = `${0.62 + (i % 4) * 0.24}rem`;
    star.style.setProperty('--twinkle-dur', `${3.2 + (i % 5) * 0.9}s`);
    star.style.setProperty('--twinkle-delay', `${(i % 7) * 0.55}s`);
    host.appendChild(star);
  }
}

export function launchLilyPetals(count = 14) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const fills = ['#F3EEFA', '#FFF8ED', '#FBE9E1', '#E8F0EA', '#F5E6C4'];

  for (let i = 0; i < count; i += 1) {
    const node = document.createElement('div');
    node.className = 'floating-petal';
    node.innerHTML = lilyPetalSVG(fills[i % fills.length]);
    node.style.left = `${10 + Math.random() * 80}vw`;
    node.style.bottom = `${-4 + Math.random() * 14}vh`;
    node.style.setProperty('--petal-dur', `${3.2 + Math.random() * 2.2}s`);
    node.style.setProperty('--petal-drift', `${(Math.random() - 0.5) * 140}px`);
    node.style.animationDelay = `${i * 0.09}s`;
    document.body.appendChild(node);
    setTimeout(() => node.remove(), 5800);
  }
}

export function showToast(message) {
  const region = document.getElementById('toast-region');
  if (!region) return;
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  region.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

export function announce(message) {
  const el = document.getElementById('sr-announcer');
  if (!el) return;
  el.textContent = '';
  setTimeout(() => {
    el.textContent = message;
  }, 40);
}
