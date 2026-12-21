# A Little World Called Brandy

A whimsical, lily-themed interactive birthday scrapbook built with pure **HTML, CSS, and vanilla JavaScript** — zero backend, zero paid APIs, and zero build step.

## Personalizing Your Website (3 Simple Steps)

### 1. Edit your text in `js/data.js`
Open [`js/data.js`](js/data.js) and replace every `[PLACEHOLDER: ...]` line with your real content:
- `WELCOME_DATA` — birthday date, greeting, and subtitle
- `MANY_SIDES_DATA` — cards for **The Senior**, **The Friend**, and **Someone Special**
- `QUIZ_DATA` — Brandy Archives questions, options, `correctIndex` (`0` = first option), and gentle notes
- `GARDEN_DATA` — compliments revealed by blooming lilies
- `GALLERY_DATA` — photo captions, dates, tags, stories, and `alt` descriptions
- `OPEN_WHEN_DATA` — envelope prompts and letter bodies
- `FINALE_DATA` — main birthday letter, sign-off, and birthday wish line

### 2. Add your real photos to `assets/photos/`
1. Save your photos (JPG, PNG, or WebP) into `assets/photos/` — for example `memory-01.jpg`.
   *Tip:* Resizing photos to around `1200 px` wide keeps the site snappy on mobile.
2. In `js/data.js`, update each item's `src` field inside `GALLERY_DATA.items`:
   ```js
   src: 'assets/photos/memory-01.jpg',
   ```
3. Update `alt`, `caption`, `date`, `tag`, and `story` to match the photo. You can add or remove items freely.

### 3. (Optional) Add ambient background music
Music is **strictly OFF by default**. To enable an optional mute/play toggle in the header:
1. Drop an MP3 file into `assets/audio/ambient.mp3`.
2. In `js/data.js`, change:
   ```js
   audioSrc: null,
   ```
   to:
   ```js
   audioSrc: 'assets/audio/ambient.mp3',
   ```

## Local Preview
Because the site uses standard ES Modules (`<script type="module">`), open it through a tiny local server instead of double-clicking `index.html`:
- **VS Code:** Right-click `index.html` → **Open with Live Server**.
- **Python:** Run `python -m http.server 8000` in this folder and visit `http://localhost:8000`.

## Free Static Deployment
- **Netlify Drop (easiest):** Drag and drop the `B_bday` folder onto [app.netlify.com/drop](https://app.netlify.com/drop) for an instant HTTPS link.
- **GitHub Pages:** Push this folder to a public GitHub repo, enable **Pages** in Settings (`.nojekyll` is already included).
- **Cloudflare Pages / Vercel:** Connect the repo with no build command and output directory set to `/`.

## Accessibility & Features
- Full keyboard navigation (`Tab`, `Enter`, `Space`, `Escape`, and Arrow keys in the photo lightbox).
- Respects `prefers-reduced-motion` automatically.
- `Preview all chapters` toggle in the Chapter Map and footer lets you jump ahead anytime.
- Unlocked chapters stay permanently revisitable via `localStorage`.
- `noindex, nofollow` meta tag keeps the site unlisted from search engines.
