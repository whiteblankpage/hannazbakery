# Bakery site

Plain HTML, CSS, and vanilla JavaScript. No build step or third-party requests.

## Files
- `index.html`: all content. Search for `EDIT` comments.
- `style.css`: colours are at the top (`--wine`, `--petal`, `--leaf`).
- `script.js`: navigation, photo carousel, and public menu rendering.
- `menu-data.json`: menu categories, items, prices, and descriptions.
- `images/`: put your photos here (JPG/WebP, under 300 KB each).
- `_headers`: security headers (Netlify and Cloudflare Pages read this file).
- `favicon.svg`: rose icon.

## Managing the menu
Open `../menu-editor.html` on your computer and load this folder's `menu-data.json`. Add, edit, or remove items and categories, including their descriptions, then download the updated JSON file. Replace `menu-data.json` in this folder with the downloaded file before deploying. The editor is outside this folder and should not be uploaded to Netlify.

## Adding a photo
Replace `<div class="ph">...</div>` with
`<img src="images/name.jpg" alt="Describe it" width="1200" height="800" loading="lazy">`

The photo carousel uses one `<figure class="slide">` per photo in `index.html`.
Duplicate the existing slide and replace its placeholder with the image tag above.
The carousel controls, touch gestures, auto-rotation and reduced-motion behavior
are provided by `script.js`.

## Deploy to Netlify (free)
1. Go to app.netlify.com/drop
2. Drag the folder containing this `README.md`, `index.html`, and `menu-data.json` onto the page. Do not upload its parent folder.
3. Contact form messages appear under Netlify > Forms. Turn on email alerts there.
4. Add a custom domain under Domain settings. HTTPS is automatic.

If you embed the site in an iframe on another domain, change `frame-ancestors` and `X-Frame-Options` in `_headers`.
