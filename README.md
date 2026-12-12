# Naman Shah — portfolio
Static site: `index.html`, `styles.css`, `main.js` (compiled from `src/main.ts`), `images/` (full + thumb WebP), `photos/<name>/index.html` (one real page per photo for Google).

## Before you publish
1. Replace `https://YOUR-DOMAIN.com` with your real address in `index.html`, `sitemap.xml`, `robots.txt` and every `photos/*/index.html` (Find & Replace in any editor, or: `grep -rl YOUR-DOMAIN.com . | xargs sed -i 's#https://YOUR-DOMAIN.com#https://yourname.com#g'`).
2. Check the places, dates and facts on each photo page.
3. After it is live, add the site in Google Search Console and submit `sitemap.xml`.

## Editing
Photos, titles, treks and prints are lists at the top of `src/main.ts`. Run `npm install` then `npm run build` to rebuild `main.js`. Photo pages in `photos/` are generated from the same text, so if you change a photo story, edit its page too.

## Deploy
Drag this folder onto app.netlify.com/drop, or use GitHub Pages, Vercel or Cloudflare Pages. `_headers` sets long caching for images on Netlify and Cloudflare Pages.
# portfolio-photography
