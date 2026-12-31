# MXSG homepage 2027 (Squarespace embed) - LIVE

Served through jsDelivr pinned to a commit. Homepage Code Block:

    <div id="mxsg-root"></div><script src="https://cdn.jsdelivr.net/gh/MXSG26/mxsg26.github.io@COMMIT/site2027/loader.js"></script>

Other pages: Settings > Advanced > Code Injection > Header loads site2027/chrome/chrome.css and chrome.js (see chrome/README.md).
To update: edit the sources, rebuild the minified files, push, then swap COMMIT in the Code Block (and in the Header
injection if chrome/ changed).

## Files

- loader.js: entry. Reads its own URL, so the files below load from the same commit. Hides the theme header and
  footer, preloads mxsg.js in parallel with the markup, injects the Organization / ProfessionalService JSON-LD
  (id mxsg-ld) into head.
- mxsg.html, mxsg.css, mxsg.js: what the loader requests (minified). Readable sources: mxsg.src.html,
  mxsg.src.css, mxsg.src.js. Edit the sources, then rebuild:

      npx esbuild mxsg.src.js --minify --target=es2017 --legal-comments=none --outfile=mxsg.js
      npx esbuild mxsg.src.css --minify --outfile=mxsg.css
      python3 -c "import re;s=open('mxsg.src.html').read();s=re.sub(r'\n[ \t]+','\n',s);s=re.sub(r'<!--(?!\[).*?-->','',s,flags=re.S);open('mxsg.html','w').write(re.sub(r'\n{2,}','\n',s))"

- assets/: images. Image URLs inside the markup are pinned to the commit that added assets/.
- chrome/: header, footer and restyle for every other page (button, card and contact form styles included).
- data/: JSON the page reads, plus the builders.

## Data

mxsg.js loads data files from GitHub Pages first, https://brief.momentumxsg.com/site2027/data/<file> (not pinned, so
refreshes show without a new commit hash), and falls back to the copy next to the pinned bundle.

- advisories.json: State Department advisories (build_advisories.py), daily.
- outlook.json: newest Weekly Risk Outlook card (build_outlook.py), daily.
- indicators.json: Indicators and warnings board items from the newest Weekly Risk Outlook (build_indicators.py), daily,
  so a new Monday Outlook shows the next morning. It reads a section headed Indicators and Warnings, Indicators,
  What to watch or Watch List (in that order), one item per numbered entry; fields not stated in the post stay blank
  and show as a dash. The board shows these items labelled "From this week's Risk Outlook" when there are 3 or more,
  otherwise the fictional sample in the markup, labelled as such.
- hazards.json: FAA airport delays (build_hazards.py), about every 30 minutes, committed only on change.

.github/workflows/refresh-advisories.yml runs the builders in site2027/data/, copies the JSON to
site2027-preview/data/ for the preview, and commits only on change.
