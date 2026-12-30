# site2027-preview (not live)

Preview copy of site2027/ with Uiverse-style effects: button shine and glow, card lift and spotlight,
flip cards on the sample products, glossary tooltips, contact form styling. View it at preview-site/index.html.

Go live later: copy these files over site2027/ (loader.js, mxsg.html, mxsg.css, mxsg.js, chrome/), push,
then swap the pinned commit in the homepage Code Block (site2027/loader.js) and in Settings > Advanced >
Code Injection > Header (site2027/chrome/chrome.css and chrome.js).

## Global advisory map and Trip Risk Snapshot (section #advisories, after "Explore the risk picture")

- Map: every country shaded by its current U.S. State Department Travel Advisory level (1 to 4). Geometry is
  world-atlas countries-110m TopoJSON from jsDelivr, decoded and drawn as inline SVG by mxsg.js with a built-in
  Natural Earth projection (no map library, no tiles, no keys). Loads when the section nears the viewport.
  Hover shows a small glass tip; click or tap pins the country card with "Request a destination brief"
  (data-req, opens the request summary box) and "Official advisory" (State Dept page).
  Composite areas: West Bank and Gaza share one shape at this scale, so the card lists both advisories;
  Kosovo, N. Cyprus, Somaliland and W. Sahara take the Kosovo, Cyprus, Somalia and Morocco advisories.
  If the geometry CDN fails, the country search still works and a message says so.
- Country search: filterable list of all destinations in the feed (includes small islands, Hong Kong, Macau,
  French West Indies, Saba and Sint Eustatius that are too small for the 110m map). Arrow keys move through it.
- Trip Risk Snapshot: destination, dates, group type, email. Shows the level, advisory date and three
  "what we'd look at" lines (Level 3 to 4 vs Level 1 to 2) instantly in the browser. Nothing is stored or emailed;
  "Get the full brief" opens the request summary with destination, dates, group type and email filled in.
- loader.js now sets window.__mxsgBase so mxsg.js can load data/advisories.json next to the bundle.

## Refreshing the advisory data

    cd site2027-preview/data && python3 build_advisories.py

Then commit and push data/advisories.json (standard library only; it fetches
https://travel.state.gov/_res/rss/TAsTWs.xml and prints counts by level, unparsed feed items and any map
shapes without an advisory). The page reads whatever advisories.json is in the pinned commit, so a refresh
means rerun, push, and update the pinned commit. A scheduled refresh (for example a weekly GitHub Action or a
Hark scheduled task) could be set up later.
