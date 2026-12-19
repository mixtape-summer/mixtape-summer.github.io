# miXtape — band website

Live at **https://mixtape-summer.github.io** once deployed.

A plain static site (HTML, CSS and JS, no build step) that mixes 80s synthwave, a 90s desktop and web look, and 2000s Y2K gloss.

## Editing content

Almost everything lives in **`js/content.js`**: email, social links, ticker text, the About blurb, band members, the setlist, shows, video clips and the photo list. Search for `TODO` to find the placeholders.

- **Shows:** add `{ date: "2027-06-12", venue: "...", city: "...", link: "..." }`. Past dates hide on their own.
- **New photos or videos:** run the converter from this folder. It handles JPG, PNG, HEIC, MP4 and MOV, turns photos upright, writes the web-sized copies into `assets/`, and prints the lines to paste into `photos` or `clips` in `js/content.js`:

```bash
python3 tools/prep_media.py ../images/NEW_PHOTO.heic ../video/NEW_CLIP.mp4
```

  Then replace the `TODO` alt text with a short description of each photo. The `date` stamp comes from the filename, which may be when the file was saved rather than when it was taken, so check it.

## Preview locally

```bash
python3 -m http.server 8765
```

Then open http://localhost:8765.

## Deploy to GitHub Pages (first time)

1. Sign in to GitHub as **mixtape-summer** and create a new **public** repository named exactly **`mixtape-summer.github.io`**. Don't add a README.
2. From this folder:

```bash
git init -b main
git add .
git commit -m "miXtape website"
git remote add origin https://github.com/mixtape-summer/mixtape-summer.github.io.git
git push -u origin main
```

3. On GitHub, go to **Settings → Pages** and check that the source is **Deploy from a branch**, with branch **main** and folder **/ (root)**. The site goes live in a minute or two.

After that, publish edits with `git add . && git commit -m "update" && git push`.

Easter egg: ↑ ↑ ↓ ↓ ← → ← → B A
