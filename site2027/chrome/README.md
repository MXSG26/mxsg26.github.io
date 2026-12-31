# MXSG site chrome 2027

New header, footer and restyle for every momentumxsg.com page except the homepage (the homepage embed is skipped: `#mxsg-root` / `html.mxsg-on`).

- `chrome.js`: inserts the header and footer (same markup as the homepage), mobile menu, Intelligence Desk list heading, BLUF callout on posts.
- `chrome.css`: built from `chrome.src.css` (inline-style attribute selectors are expanded so they match both `prop: value` and `prop:value`).
- Loaded from Squarespace Settings > Advanced > Code Injection > Header, pinned to a commit on jsDelivr.
- Active only while `<html>` has `mxc-on` (set by the inline snippet); if `chrome.js` has not mounted within 6 seconds the snippet removes `mxc-on` and the native Squarespace header and footer return.

Minified at go-live (Dec 30, 2026): chrome.css is chrome.src.css expanded and then minified; chrome.js is minified from
chrome.src.js. Rebuild after edits: `npx esbuild chrome.src.js --minify --target=es2017 --outfile=chrome.js`, and
minify the expanded CSS with `npx esbuild <expanded>.css --minify --outfile=chrome.css`.
