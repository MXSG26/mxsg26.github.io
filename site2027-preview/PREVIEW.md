# site2027-preview (promoted to live Dec 30, 2026; see site2027/README.md)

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

## Added Dec 30, 2026 (evening): live hazard layers on the domestic map

Layer chips above the domestic map: Weather alerts (on by default), Earthquakes, Wildfires, Airport delays. Markers are
drawn on the same Albers map (Alaska, Hawaii and Puerto Rico insets included). Hover shows a tip; click or tap opens a
hazard card (facts, official link, "Request a travel or event brief" with data-req subject "Brief request: <place> hazard"
and a summary of the facts). A "List the hazards" disclosure under the map gives keyboard access to every marker. Each
layer has its own legend and source line and fails on its own with a short message; the map and other layers keep working.

- Earthquakes: live in the browser from USGS https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_day.geojson
  (CORS *). Kept when the USGS place names a U.S. state or territory (two-letter code or state name) and the point lies in
  U.S. bounds, which drops Mexico, Canada and the country of Georgia. Circle size by magnitude.
- Wildfires: live in the browser from NIFC WFIGS Current Wildland Fire Incident Locations,
  https://services3.arcgis.com/T4QMspbfLg3qTGWY/arcgis/rest/services/WFIGS_Incident_Locations_Current/FeatureServer/0/query
  (CORS *), where IncidentTypeCategory='WF' AND IncidentSize>=100 AND (PercentContained IS NULL OR PercentContained<100).
  The service has no InciWeb link field, so the card links to the NIFC dataset page. Some small incidents keep a null
  containment for months; the card says "Not reported".
- Airport delays: FAA NAS Status https://nasstatus.faa.gov/api/airport-status-information sends no CORS headers, so it is
  baked: data/build_hazards.py writes data/hazards.json, and the workflow runs it about every 30 minutes (GitHub cron can
  run late). It writes and commits only when the delay list changes, so the page shows "Last change recorded <time>.
  Checked about every 30 minutes." NOTAM closures that only restrict some traffic (CLSD TO NON SKED TRANSIENT GA and
  similar) are skipped; full closures, ground stops, ground delay programs and arrival or departure delays are kept.
  Coordinates come from data/airports_us.json (OurAirports, public domain: 520 U.S. large and scheduled medium airports);
  unknown codes are looked up in the full OurAirports list at build time. Virgin Islands and Guam airports appear in the
  list but not on the map.
- Weather alerts chip off: states go neutral; the state card still shows NWS alerts.
- State card and Trip Risk Snapshot (domestic) now add one line each for earthquakes, wildfires and airport delays in the
  chosen state, if any, and the same lines go into the request summary.

## Added Dec 30, 2026 (evening): Indicators in Hindsight and Build Your Brief

- Indicators in hindsight (section #hindsight, after #indicators): case study of the U.S. strike on the Port of Havana,
  Dec 28, 2026. Vertical timeline that draws in on scroll (static with reduced motion), each item with date, days before,
  indicator, what it pointed to, source link and a conservative Admiralty grade (tooltips). Items and sources:
  Dec 21 more personnel to Guantanamo (AP, B2); Dec 22 SOUTHCOM maritime and amphibious training near Guantanamo
  (AP quoting SOUTHCOM, B1); Dec 24 expeditionary sea base USS Hershel "Woody" Williams filmed off Cuba (CNN, AFP, B2;
  the brief said "amphibious ship", reworded to what the sources say); Dec 25 FAA "special operations" reroutes, shown as
  DISCOUNTED (FAA advisory plus FlightQuant: same routes ran since Dec 12 with a Palm Beach VIP restriction, C4);
  Dec 25 to 26 at least 22 KC-135 and KC-46 tankers to MacDill and Cecil (AFP flight-data review, B2); Dec 26 three HC-130J
  rescue aircraft from Moody AFB to the Florida Keys (AFP, B2); Dec 28 strike (war.gov). Takeaway line, method note
  and "Request an indicators brief" (data-req). No casualty content.
- Build your brief (section #build, after #hindsight): who, where (countries from advisories.json plus U.S. states),
  what, when. Live preview names the product (Travel Risk Intelligence Brief, extended stay variant for relocation;
  Event Threat Matrix and Mitigation Plan for conferences and public events; Protective Intelligence Support Package for
  EP team support), lists sections (six domains, routes and safe havens, evacuation planning at Level 3 to 4 or Severe and
  Extreme NWS alerts, indicators and warnings, monitoring cadence, after-action report for events, EP and mission trips),
  shows the State Department level or live NWS alert count, and delivery timing with a target date. No prices.
  "Request this brief" carries every selection in data-req. The older "Build your intelligence package" configurator
  (#package) was removed at go-live.

## Daily data refresh and go-live note

.github/workflows/refresh-advisories.yml runs data/build_advisories.py and data/build_outlook.py daily at 11:00 UTC
(6 AM Central in winter) and on demand, and data/build_hazards.py (FAA delays) every 30 minutes and on every run, and commits advisories.json, outlook.json and hazards.json only when they changed
(build_advisories.py now leaves the file alone when no advisory changed, and refuses to write if the feed parses to
fewer than 150 destinations).

The live homepage loads the bundle from a pinned commit, so a refreshed JSON in a later commit would never show.
mxsg.js therefore loads data files from GitHub Pages first, which always serves main:
https://brief.momentumxsg.com/<bundle folder>/data/<file> (for this preview,
https://brief.momentumxsg.com/site2027-preview/data/advisories.json, verified 200 with CORS *), and falls back to the
copy next to the bundle. At go-live (bundle in site2027/), it will read brief.momentumxsg.com/site2027/data/, so copy
data/ into site2027/ and point the workflow at site2027/data/ (or keep the workflow on site2027-preview/data and change
PAGES in mxsg.js to that folder).

## Go-live, Dec 30, 2026

These files were copied to site2027/ (live). Since go-live: #package removed; the indicators board reads
data/indicators.json (build_indicators.py, newest Weekly Risk Outlook) and falls back to the fictional sample; loader
injects Organization JSON-LD and preloads mxsg.js. The workflow now builds into site2027/data/ and copies the JSON here.
Live files are minified (sources are site2027/mxsg.src.*). Make further changes in site2027/ sources.
