import { PHOTO_MANIFEST } from './photo-manifest.js';

/**
 * Brandy's World — Memory & Photo Configuration
 * ----------------------------------------------
 * To add a personal custom message to any memory page:
 *   Set `customNote: 'Your own words here'` inside that memory below.
 *   While `customNote` is '' (empty), nothing extra is shown on the page.
 *
 * To add your real photos automatically:
 *   Run `scripts/update-photos.ps1` (updates js/photo-manifest.js).
 *
 * To use your own MP3 files instead of the built-in soft synth melodies:
 *   Drop MP3s into assets/audio/ and set the paths in `MOOD_AUDIO_FILES`.
 *
 * Deferred stage (not yet added to the UI):
 *   Hidden date Easter eggs: "17 November 2026" and "14 December 2026".
 */

export const SITE_CONFIG = {
  heroHeading: 'Happy Birthday Brandy',
  photosBase: 'assets/photos',
};

export const MOOD_AUDIO_FILES = {
  birthday: null,  // e.g. 'assets/audio/birthday.mp3'
  adventure: null, // e.g. 'assets/audio/fest.mp3'
  party: null,     // e.g. 'assets/audio/airbnb.mp3'
  hangout: null,   // e.g. 'assets/audio/hangout.mp3'
};

export function photoSrc(folder, filename) {
  return `${SITE_CONFIG.photosBase}/${encodeURIComponent(folder)}/${encodeURIComponent(filename)}`;
}

export function getFolderPhotos(folder) {
  return Array.isArray(PHOTO_MANIFEST[folder]) ? PHOTO_MANIFEST[folder] : [];
}

/**
 * Collect photos across folders for the living home-page background mosaic
 * and the hanging photo chain on the opening sky.
 */
export function getBackgroundPhotoPool(limit = 16) {
  const preferredFolders = ['her', 'Randoms', 'just us', 'fest', 'Felicity', '14th Feb', 'Env', 'AirBnb'];
  const pool = [];
  for (const folder of preferredFolders) {
    const files = getFolderPhotos(folder);
    files.forEach((file) => pool.push({ folder, file }));
  }
  // Interleave deterministically so every folder peeks through nicely.
  const out = [];
  const step = Math.max(1, Math.floor(pool.length / limit));
  for (let i = 0; i < pool.length && out.length < limit; i += step) {
    out.push(pool[i]);
  }
  return out;
}

export function getHeroChainPhotos(limit = 6) {
  const primary = [
    ...getFolderPhotos('her').map((file) => ({ folder: 'her', file })),
    ...getFolderPhotos('just us').map((file) => ({ folder: 'just us', file })),
    ...getFolderPhotos('Randoms').map((file) => ({ folder: 'Randoms', file })),
  ];
  return primary.slice(0, limit);
}

/**
 * Memory Clouds scattered around the "Happy Birthday Brandy" sky.
 * Clicking any cloud glides into that memory world smoothly.
 */
export const MEMORY_WORLDS = [
  {
    id: 'felicity',
    title: 'Felicity',
    sublabel: 'hyderabad',
    folder: 'Felicity',
    mood: 'hangout',
    moodLabel: 'hangout',
    tone: 'peach',
    lilyVariant: 'peach',
    cloudPos: { x: 14, y: 19, scale: 1.04 },
    story:
      'We went to IIT Hyderabad for Ripple, showed up way too late, and somehow turned it into our first scooty ride across Hyderabad — wandering around, finding food, and heading back to campus.',
    customNote: 'If it was not for you, we would not be late.',
  },
  {
    id: 'fest',
    title: 'Fest',
    sublabel: "atmos '25 · pearl · '26",
    folder: 'fest',
    mood: 'adventure',
    moodLabel: 'adventurous',
    tone: 'warm',
    lilyVariant: 'lavender',
    cloudPos: { x: 86, y: 22, scale: 1.08 },
    story:
      "Atmos '25, I enjoyed a lot. We went out drinking. It was fun. I would never have thought the fest could be this fun until this sem, and it was all thanks to you.",
    customNote: '',
  },
  {
    id: '14th-feb',
    title: '14th Feb',
    sublabel: 'rocks & view',
    folder: '14th Feb',
    mood: 'hangout',
    moodLabel: 'hangout',
    tone: 'honey',
    lilyVariant: 'sage',
    cloudPos: { x: 11, y: 49, scale: 0.94 },
    story:
      'Four friends, perched on the rocks watching the view, singing badly, dancing anyway, and letting the whole day just happen.',
    customNote: '',
  },
  {
    id: 'env',
    title: 'Env',
    sublabel: 'first sem night',
    folder: 'Env',
    mood: 'adventure',
    moodLabel: 'adventurous',
    tone: 'blush',
    lilyVariant: 'cream',
    cloudPos: { x: 89, y: 45, scale: 0.96 },
    story:
      'A big first-semester group trip to IIT Hyderabad — late-night food, roaming the campus in the dark, and the kind of night that sticks around.',
    customNote: '',
  },
  {
    id: 'airbnb',
    title: 'AirBnb',
    sublabel: 'znmd night',
    folder: 'AirBnb',
    mood: 'party',
    moodLabel: 'party',
    tone: 'peach',
    lilyVariant: 'cream',
    cloudPos: { x: 20, y: 81, scale: 0.95 },
    story:
      'Brandy, Alan, and me — Zindagi Na Milegi Dobara playing, hanging out, and turning a casual stay into a good time. One of the greatest and fun parts of my life. I could not add much of a photo, sorry about that. I really enjoyed our time together. I want to do it again.',
    customNote: '',
  },
  {
    id: 'just-us',
    title: 'Just Us',
    sublabel: 'random days',
    folder: 'just us',
    mood: 'hangout',
    moodLabel: 'hangout',
    tone: 'warm',
    lilyVariant: 'lavender',
    cloudPos: { x: 77, y: 80, scale: 0.97 },
    story:
      "It's just us, you know it is, and I like it. I'm forever grateful to you and you are always going to be one of the best memories for me in this college.",
    customNote: '',
  },
  {
    id: 'her',
    title: 'Brandy',
    sublabel: 'her',
    folder: 'her',
    mood: 'birthday',
    moodLabel: 'birthday',
    tone: 'blush',
    lilyVariant: 'peach',
    cloudPos: { x: 47, y: 88, scale: 0.93 },
    story: 'A mix of random photos and birthday shots — the most beautiful woman in the world.',
    customNote: '',
  },
  {
    id: 'randoms',
    title: 'Randoms',
    sublabel: 'in between',
    folder: 'Randoms',
    mood: 'hangout',
    moodLabel: 'hangout',
    tone: 'honey',
    lilyVariant: 'sage',
    cloudPos: { x: 44, y: 12, scale: 0.89 },
    story: "I ain't gonna stop clicking these pictures of you, dog.",
    customNote: '',
  },
];
