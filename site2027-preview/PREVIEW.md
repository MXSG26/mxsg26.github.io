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

## Added Dec 30, 2026: domestic map, indicators board, Desk card, trust strip

- Global / Domestic toggle in #advisories (deep link: #domestic opens the domestic view). Domestic view: US states map
  colored by the highest severity of active National Weather Service alerts (Extreme, Severe, Moderate, Minor), deeper
  shade for more alerts. Data is fetched live in the browser from https://api.weather.gov/alerts/active?status=actual
  (CORS open, no key), counting Alert and Update messages and skipping Cancel. The brief asked for
  &message_type=alert, but that filter drops every alert that has since been updated (267 of 739 at build time), so
  it undercounts; switch back in mxsg.js (NWS_URL) if preferred. States come from the UGC codes' first two letters
  (SAME codes as a fallback); marine zones are not counted. Geometry: us-atlas states-10m from jsDelivr, decoded by the
  same in-house TopoJSON decoder, drawn with a built-in Albers equal-area projection plus Alaska, Hawaii and Puerto Rico
  insets. Click or tap a state for its card (count, top 3 events with severity, "Request an event or travel brief" via
  data-req, and an NWS link). The NWS alert pages at alerts.weather.gov were retired in Dec 2025, so the link goes to
  https://www.weather.gov/alerts (national map; click the state there). Searchable state picker replaces the country
  picker in this view. If the API fails, a message shows and the picker still offers the request button.
- Trip Risk Snapshot accepts U.S. states ("Texas, USA" in the autocomplete): shows the live NWS alert count and top
  events for the state, three domestic "what we'd look at" lines, and the same Get the full brief flow. "Georgia" alone
  is the country; "Georgia, USA" is the state.
- Indicators and warnings board (section #indicators, after #advisories): sample board for a fictional corporate summit,
  six indicators with date, source type, Admiralty grade (tooltips), trend and what it points to, an overall trend
  meter, next to watch, filter chips (trend or grade) and a timeline that animates in on scroll (static with reduced motion).
- Latest from the Intelligence Desk (section #latest, before #samples): newest Weekly Risk Outlook post, baked into the
  markup and refreshed from data/outlook.json (built by data/build_outlook.py from the Squarespace
  /desk?format=json collection, RSS as fallback; Squarespace sends no CORS headers, so it cannot be fetched in the browser).
- Trust strip under the hero proof row: SAM.gov registered, D-U-N-S 150021808, ISO 31030 aligned, Practitioner-led,
  Open-source, lawful collection.
- #mxsg-root now clips sideways overflow: hidden tooltip bubbles near the right edge were widening the page to 435px on
  a 390px phone (this was already the case before these changes).
- "How we work" Reach line no longer mentions the Upper Midwest.

## Daily data refresh and go-live note

.github/workflows/refresh-advisories.yml runs data/build_advisories.py and data/build_outlook.py daily at 11:00 UTC
(6 AM Central in winter) and on demand, and commits advisories.json and outlook.json only when they changed
(build_advisories.py now leaves the file alone when no advisory changed, and refuses to write if the feed parses to
fewer than 150 destinations).

The live homepage loads the bundle from a pinned commit, so a refreshed JSON in a later commit would never show.
mxsg.js therefore loads data files from GitHub Pages first, which always serves main:
https://brief.momentumxsg.com/<bundle folder>/data/<file> (for this preview,
https://brief.momentumxsg.com/site2027-preview/data/advisories.json, verified 200 with CORS *), and falls back to the
copy next to the bundle. At go-live (bundle in site2027/), it will read brief.momentumxsg.com/site2027/data/, so copy
data/ into site2027/ and point the workflow at site2027/data/ (or keep the workflow on site2027-preview/data and change
PAGES in mxsg.js to that folder).
