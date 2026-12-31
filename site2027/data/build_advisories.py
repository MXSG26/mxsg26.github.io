#!/usr/bin/env python3
"""Build advisories.json for the MXSG preview map from the U.S. State Department Travel Advisory RSS feed.

Usage:  python3 build_advisories.py            (writes advisories.json next to this file)
Then commit and push data/advisories.json. Standard library only. The file is rewritten only when an
advisory changed (the daily GitHub Action in .github/workflows/refresh-advisories.yml runs this).
"""
import json, os, re, sys, time, urllib.request, datetime, email.utils
import xml.etree.ElementTree as ET

FEED = "https://travel.state.gov/_res/rss/TAsTWs.xml"
GEO = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json"
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "advisories.json")
UA = {"User-Agent": "Mozilla/5.0 (MXSG advisory map builder)"}

# ISO 3166 alpha-3 to numeric (world-atlas geometry ids are ISO numeric strings)
ISO_NUM = dict(p.split(":") for p in "AFG:004 ALB:008 DZA:012 ASM:016 AND:020 AGO:024 AIA:660 ATA:010 ATG:028 ARG:032 ARM:051 ABW:533 AUS:036 AUT:040 AZE:031 BHS:044 BHR:048 BGD:050 BRB:052 BLR:112 BEL:056 BLZ:084 BEN:204 BMU:060 BTN:064 BOL:068 BIH:070 BWA:072 BVT:074 BRA:076 IOT:086 BRN:096 BGR:100 BFA:854 BDI:108 KHM:116 CMR:120 CAN:124 CPV:132 CYM:136 CAF:140 TCD:148 CHL:152 CHN:156 CXR:162 CCK:166 COL:170 COM:174 COG:178 COD:180 COK:184 CRI:188 CIV:384 HRV:191 CUB:192 CYP:196 CZE:203 DNK:208 DJI:262 DMA:212 DOM:214 ECU:218 EGY:818 SLV:222 GNQ:226 ERI:232 EST:233 ETH:231 FLK:238 FRO:234 FJI:242 FIN:246 FRA:250 GUF:254 PYF:258 ATF:260 GAB:266 GMB:270 GEO:268 DEU:276 GHA:288 GIB:292 GRC:300 GRL:304 GRD:308 GLP:312 GUM:316 GTM:320 GIN:324 GNB:624 GUY:328 HTI:332 HMD:334 VAT:336 HND:340 HKG:344 HUN:348 ISL:352 IND:356 IDN:360 IRN:364 IRQ:368 IRL:372 ISR:376 ITA:380 JAM:388 JPN:392 JOR:400 KAZ:398 KEN:404 KIR:296 PRK:408 KOR:410 KWT:414 KGZ:417 LAO:418 LVA:428 LBN:422 LSO:426 LBR:430 LBY:434 LIE:438 LTU:440 LUX:442 MAC:446 MDG:450 MWI:454 MYS:458 MDV:462 MLI:466 MLT:470 MHL:584 MTQ:474 MRT:478 MUS:480 MYT:175 MEX:484 FSM:583 MDA:498 MCO:492 MNG:496 MSR:500 MAR:504 MOZ:508 MMR:104 NAM:516 NRU:520 NPL:524 NLD:528 NCL:540 NZL:554 NIC:558 NER:562 NGA:566 NIU:570 NFK:574 MNP:580 MKD:807 NOR:578 OMN:512 PAK:586 PLW:585 PSE:275 PAN:591 PNG:598 PRY:600 PER:604 PHL:608 PCN:612 POL:616 PRT:620 PRI:630 QAT:634 REU:638 ROU:642 RUS:643 RWA:646 SHN:654 KNA:659 LCA:662 SPM:666 VCT:670 WSM:882 SMR:674 STP:678 SAU:682 SEN:686 SYC:690 SLE:694 SGP:702 SVK:703 SVN:705 SLB:090 SOM:706 ZAF:710 SGS:239 ESP:724 LKA:144 SDN:729 SUR:740 SJM:744 SWZ:748 SWE:752 CHE:756 SYR:760 TWN:158 TJK:762 TZA:834 THA:764 TLS:626 TGO:768 TKL:772 TON:776 TTO:780 TUN:788 TUR:792 TKM:795 TCA:796 TUV:798 UGA:800 UKR:804 ARE:784 GBR:826 USA:840 UMI:581 URY:858 UZB:860 VUT:548 VEN:862 VNM:704 VGB:092 VIR:850 WLF:876 ESH:732 YEM:887 ZMB:894 ZWE:716 ALA:248 BES:535 CUW:531 GGY:831 IMN:833 JEY:832 MNE:499 BLM:652 MAF:663 SRB:688 SXM:534 SSD:728 XKK:983".split())

LABELS = {1: "Exercise Normal Precautions", 2: "Exercise Increased Caution", 3: "Reconsider Travel", 4: "Do Not Travel"}

# State Department slugs or names that need a fixed code or display name
SLUG_FIX = {"tonga-travel-advisory": "TON", "french-west-indies-travel-advisory": "XFW"}
NAME_FIX = {"Naoero": "Nauru", "Burma": "Burma (Myanmar)", "Mexico Travel Advisory": "Mexico",
            "The West Bank": "West Bank", "Saint Barthelemy": "Saint Barthélemy"}
# extra search words for the picker
AKA = {"MMR": ["Myanmar"], "CIV": ["Ivory Coast", "Cote d'Ivoire"], "COD": ["Congo, Democratic Republic", "DRC", "Congo Kinshasa"],
       "COG": ["Congo Brazzaville", "Congo, Republic"], "PRK": ["Korea, North", "DPRK"], "KOR": ["Korea, South"],
       "CHN": ["Mainland China", "People's Republic of China"], "HKG": ["Hong Kong SAR"], "MAC": ["Macao", "Macau SAR"],
       "KGZ": ["Kyrgyzstan"], "CZE": ["Czech Republic"], "SWZ": ["Swaziland"], "CPV": ["Cape Verde"], "TLS": ["East Timor"],
       "MKD": ["Macedonia"], "TUR": ["Turkiye", "Türkiye"], "BHS": ["Bahamas"], "GMB": ["Gambia"], "NRU": ["Nauru"],
       "XGZ": ["Gaza Strip", "Palestinian Territories"], "XWB": ["Palestinian Territories"], "FSM": ["Micronesia"],
       "STP": ["Sao Tome and Principe"], "CUW": ["Curacao"], "ARE": ["UAE", "Dubai", "Abu Dhabi"], "GBR": ["UK", "Britain", "England", "Scotland"],
       "RUS": ["Russian Federation"], "LAO": ["Lao PDR"], "VNM": ["Viet Nam"], "SYR": ["Syrian Arab Republic"], "IRN": ["Persia"],
       "XFW": ["Guadeloupe", "Martinique", "Saint Martin", "Saint Barthelemy"]}
# map features that carry another advisory (Natural Earth names or ids)
MAP_ALIASES = {"name:Kosovo": ["XKS"], "name:N. Cyprus": ["CYP"], "name:Somaliland": ["SOM"],
               "732": ["MAR"], "275": ["XWB", "XGZ"]}
NO_ADVISORY = {"840": "United States", "630": "Puerto Rico (U.S. territory)",
               "238": "Falkland Islands (no separate advisory listed)", "260": "French Southern and Antarctic Lands (no separate advisory listed)"}


def fetch(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
        return r.read()


def parse(xml):
    root = ET.fromstring(xml)
    out, bad = {}, []
    for it in root.iter("item"):
        title = re.sub(r"\s+", " ", (it.findtext("title") or "")).strip()
        link = (it.findtext("link") or "").strip()
        m = re.match(r"^(.*?)\s*-\s*Level\s*([1-4])\s*:\s*(.*)$", title)
        if not m:
            bad.append(title); continue
        name, level = m.group(1).strip(), int(m.group(2))
        name = NAME_FIX.get(name, name)
        sm = re.search(r"/destination\.([a-z]{3})\.html", link)
        slug = re.search(r"/([^/]+)\.html", link)
        code = sm.group(1).upper() if sm else SLUG_FIX.get(slug.group(1) if slug else "", None)
        if not code:
            bad.append(title); continue
        pd = it.findtext("pubDate") or ""
        try:
            date = email.utils.parsedate_to_datetime(pd + (" 00:00:00 +0000" if re.match(r"^\w{3}, \d{1,2} \w{3} \d{4}$", pd.strip()) else "")).date().isoformat()
        except Exception:
            date = ""
        rec = {"name": name, "iso3": code, "id": ISO_NUM.get(code), "level": level, "label": LABELS[level],
               "title": title, "link": link, "date": date}
        if code in AKA:
            rec["aka"] = AKA[code]
        if code in out and out[code]["date"] >= date:
            continue  # duplicate entry (feed lists Tonga twice): keep the newest
        out[code] = rec
    return sorted(out.values(), key=lambda r: r["name"].lower()), bad


def check_geometry(countries):
    try:
        topo = json.loads(fetch(GEO))
    except Exception as e:
        print("geometry check skipped:", e); return []
    ids = {c["id"] for c in countries if c["id"]}
    codes = {c["iso3"] for c in countries}
    missing = []
    for g in topo["objects"]["countries"]["geometries"]:
        gid, nm = g.get("id"), g["properties"]["name"]
        if gid in ids or gid in NO_ADVISORY: continue
        alias = MAP_ALIASES.get(gid or "") or MAP_ALIASES.get("name:" + nm)
        if alias and any(a in codes for a in alias): continue
        missing.append(f"{nm} ({gid})")
    return missing


def utc_now_iso():
    # build the stamp from epoch seconds so a patched strftime or isoformat cannot change its format
    t = time.gmtime(int(time.time()))
    return "%04d-%02d-%02dT%02d:%02d:%02dZ" % (t.tm_year, t.tm_mon, t.tm_mday, t.tm_hour, t.tm_min, t.tm_sec)


def main():
    countries, bad = parse(fetch(FEED))
    aliased = {a for v in MAP_ALIASES.values() for a in v}
    no_geo = [c["name"] for c in countries if not c["id"] and c["iso3"] not in aliased]
    data = {
        "updated": utc_now_iso(),
        "source": FEED,
        "source_name": "U.S. Department of State, Travel Advisories",
        "levels": {str(k): v for k, v in LABELS.items()},
        "map_aliases": MAP_ALIASES,
        "no_advisory": NO_ADVISORY,
        "countries": countries,
    }
    if len(countries) < 150:
        print(f"only {len(countries)} destinations parsed; feed looks incomplete, advisories.json left as is")
        return 1
    try:  # keep the file (and its date) when nothing in the feed changed, so the daily job only commits real changes
        with open(OUT, encoding="utf-8") as f:
            old = json.load(f)
        same = old.get("countries") == countries
    except Exception:
        same = False
    if same:
        print("no advisory changes; advisories.json left as is")
    else:
        with open(OUT, "w", encoding="utf-8") as f:
            json.dump(data, f, ensure_ascii=False, separators=(",", ":"))
    counts = {k: sum(1 for c in countries if c["level"] == k) for k in LABELS}
    print(f"{len(countries)} destinations; by level {counts}")
    print("unparsed feed items:", bad or "none")
    print("advisories too small for the 110m map (picker only):", ", ".join(no_geo) or "none")
    missing = check_geometry(countries)
    print("map features with no advisory:", ", ".join(missing) or "none")


if __name__ == "__main__":
    sys.exit(main())
