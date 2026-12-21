import { MOOD_AUDIO_FILES } from '../data.js';

/**
 * Mood-aware audio engine — strictly OFF by default.
 * Supports:
 *   1. User-supplied local MP3s via MOOD_AUDIO_FILES in js/data.js.
 *   2. Built-in gentle Web Audio API melodies when no MP3 is set:
 *      - 'birthday'  : soft music-box Happy Birthday chime
 *      - 'adventure' : bright wandering arpeggio (Fest / Env)
 *      - 'party'     : light upbeat hangout pulse (AirBnb)
 *      - 'hangout'   : warm chill chords (Felicity / 14th Feb / Just Us / Randoms)
 */

const MOOD_PATTERNS = {
  birthday: {
    tempoMs: 480,
    wave: 'sine',
    gain: 0.032,
    notes: [
      261.6, 261.6, 293.7, 261.6, 349.2, 329.6, 0,
      261.6, 261.6, 293.7, 261.6, 392.0, 349.2, 0,
      261.6, 261.6, 523.3, 440.0, 349.2, 329.6, 293.7, 0,
      466.2, 466.2, 440.0, 349.2, 392.0, 349.2, 0, 0,
    ],
  },
  adventure: {
    tempoMs: 420,
    wave: 'sine',
    gain: 0.018,
    notes: [
      293.7, 370.0, 440.0, 0, 440.0, 370.0,
      329.6, 415.3, 493.9, 0, 493.9, 415.3,
      392.0, 493.9, 587.3, 0, 587.3, 493.9,
      329.6, 440.0, 554.4, 0, 440.0, 0,
    ],
  },
  party: {
    tempoMs: 360,
    wave: 'sine',
    gain: 0.02,
    notes: [
      261.6, 329.6, 392.0, 0, 392.0, 329.6, 0, 0,
      220.0, 261.6, 329.6, 0, 329.6, 261.6, 0, 0,
      349.2, 440.0, 523.3, 0, 440.0, 349.2, 0, 0,
      392.0, 493.9, 587.3, 0, 493.9, 392.0, 0, 0,
    ],
  },
  hangout: {
    tempoMs: 680,
    wave: 'sine',
    gain: 0.018,
    notes: [
      261.6, 0, 329.6, 392.0,
      220.0, 0, 261.6, 329.6,
      174.6, 0, 220.0, 261.6,
      196.0, 0, 246.9, 293.7,
    ],
  },
};

let audioCtx = null;
let synthTimer = null;
let stepIndex = 0;
let activeAudioEl = null;
let isPlaying = false;
let currentMood = 'birthday';

function updateButtonUI() {
  const btn = document.getElementById('audio-toggle');
  const label = document.getElementById('audio-mood-label');
  if (!btn) return;
  btn.setAttribute('aria-pressed', isPlaying ? 'true' : 'false');
  btn.setAttribute('aria-label', isPlaying ? `Mute ${currentMood} music` : `Play ${currentMood} music`);
  if (label) {
    label.textContent = isPlaying ? currentMood : 'Music';
  }
}

function stopSynth() {
  if (synthTimer) {
    clearInterval(synthTimer);
    synthTimer = null;
  }
}

function stopFileAudio() {
  if (activeAudioEl) {
    activeAudioEl.pause();
    activeAudioEl = null;
  }
}

function playNote(freq, wave, peakGain, durationSec) {
  if (!audioCtx || freq <= 0) return;
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = wave;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + durationSec + 0.02);
}

function startCurrentMood() {
  stopSynth();
  stopFileAudio();

  const fileSrc = MOOD_AUDIO_FILES[currentMood];
  if (fileSrc) {
    const el = new Audio(fileSrc);
    el.loop = true;
    el.volume = 0.35;
    activeAudioEl = el;
    el.play().catch(() => {
      startSynthMood();
    });
    return;
  }
  startSynthMood();
}

function startSynthMood() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  if (!audioCtx) audioCtx = new Ctx();
  if (audioCtx.state === 'suspended') audioCtx.resume();

  const pattern = MOOD_PATTERNS[currentMood] || MOOD_PATTERNS.hangout;
  stepIndex = 0;

  const tick = () => {
    const freq = pattern.notes[stepIndex % pattern.notes.length];
    playNote(freq, pattern.wave, pattern.gain, (pattern.tempoMs / 1000) * 1.45);
    stepIndex += 1;
  };
  tick();
  synthTimer = setInterval(tick, pattern.tempoMs);
}

export function initAudio() {
  const btn = document.getElementById('audio-toggle');
  if (!btn) return;
  btn.hidden = false;
  updateButtonUI();

  btn.addEventListener('click', () => {
    isPlaying = !isPlaying;
    if (isPlaying) startCurrentMood();
    else {
      stopSynth();
      stopFileAudio();
    }
    updateButtonUI();
  });
}

export function setAudioMood(mood) {
  const valid = MOOD_PATTERNS[mood] ? mood : 'hangout';
  if (valid === currentMood) return;
  currentMood = valid;
  if (isPlaying) startCurrentMood();
  updateButtonUI();
}
