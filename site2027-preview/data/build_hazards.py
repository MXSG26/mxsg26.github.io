#!/usr/bin/env python3
"""Build hazards.json for the domestic hazard map: FAA airport delays.

The FAA NAS Status feed (https://nasstatus.faa.gov/api/airport-status-information) sends no CORS
headers, so the browser cannot read it directly. This script runs in the refresh workflow about every
30 minutes and writes hazards.json only when the list of delays changes (the FAA update time alone does
not count as a change), so the repository gets a commit only when the picture changes.

Earthquakes (USGS) and wildfires (NIFC WFIGS) are read live in the browser and are not baked here.

Standard library only. Airport coordinates come from airports_us.json (OurAirports, public domain);
codes not in that table are looked up in the full OurAirports list once per run.
"""
import csv
import io
import json
import os
import re
import sys
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone

FAA = "https://nasstatus.faa.gov/api/airport-status-information"
FAA_PAGE = "https://nasstatus.faa.gov/"
OURAIRPORTS = "https://davidmegginson.github.io/ourairports-data/airports.csv"
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "hazards.json")
UA = {"User-Agent": "MXSG hazard map builder (brief.momentumxsg.com)"}

# kind: closure (most severe), stop, gdp (ground delay program), delay (arrival or departure delay)
RANK = {"closure": 4, "stop": 3, "gdp": 2, "delay": 1}
LABEL = {"closure": "Airport closure", "stop": "Ground stop", "gdp": "Ground delay program", "delay": "Arrival or departure delay"}


def get(url, timeout=40):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read()


def txt(node, tag):
    e = node.find(tag)
    return (e.text or "").strip() if e is not None and e.text else ""


CODES = {"ESP": "en route spacing", "MIT": "miles in trail", "MINIT": "minutes in trail", "VOL": "volume", "WX": "weather",
         "RWY": "runway", "EQ": "equipment", "TM": "traffic management", "STOP": "stop", "OTHER": "other", "SWAP": "severe weather avoidance"}


def clean_reason(r):
    r = (r or "").strip()
    m = re.match(r"^TM Initiatives:\s*(.*)$", r)
    if m:
        parts = [CODES.get(p.strip().upper(), p.strip()) for p in m.group(1).split(":") if p.strip()]
        r = "Traffic management (" + ", ".join(parts) + ")" if parts else "Traffic management"
    elif re.fullmatch(r"[A-Z]{2,6}(:[A-Za-z ]+)?", r):
        head, _, tail = r.partition(":")
        r = tail.strip() or CODES.get(head, head)
    return r[:160]


def parse(xml_bytes):
    root = ET.fromstring(xml_bytes)
    upd = txt(root, "Update_Time")
    items = []
    for dt in root.findall("Delay_type"):
        for g in dt.iter("Ground_Delay"):
            items.append({"code": txt(g, "ARPT"), "kind": "gdp", "reason": clean_reason(txt(g, "Reason")),
                          "avg": txt(g, "Avg"), "max": txt(g, "Max")})
        for g in dt.iter("Program"):  # ground stops
            items.append({"code": txt(g, "ARPT"), "kind": "stop", "reason": clean_reason(txt(g, "Reason")),
                          "end": txt(g, "End_Time")})
        for g in dt.iter("Delay"):
            ad = g.find("Arrival_Departure")
            d = {"code": txt(g, "ARPT"), "kind": "delay", "reason": clean_reason(txt(g, "Reason"))}
            if ad is not None:
                d.update({"dir": ad.get("Type", ""), "min": txt(ad, "Min"), "max": txt(ad, "Max"), "trend": txt(ad, "Trend")})
            items.append(d)
        for g in dt.iter("Airport"):
            reason = txt(g, "Reason")
            # NOTAM closures that only restrict some traffic ("CLSD TO NON SKED TRANSIENT GA", "CLSD TO V-22")
            # do not affect airline passengers; keep only full closures.
            if re.search(r"\bCLSD TO\b", reason, re.I):
                continue
            items.append({"code": txt(g, "ARPT"), "kind": "closure", "reason": clean_reason(reason),
                          "start": txt(g, "Start"), "reopen": txt(g, "Reopen")})
    return upd, [i for i in items if re.fullmatch(r"[A-Z0-9]{3,4}", i["code"] or "")]


def main():
    try:
        upd, items = parse(get(FAA))
    except Exception as e:  # leave the last good file in place
        print("FAA feed failed:", e, file=sys.stderr)
        return 1
    table = json.load(open(os.path.join(HERE, "airports_us.json"), encoding="utf-8"))
    missing = sorted({i["code"] for i in items if i["code"] not in table})
    if missing:
        try:
            rows = csv.DictReader(io.StringIO(get(OURAIRPORTS, 60).decode("utf-8")))
            for r in rows:
                code = r["iata_code"] or r["local_code"]
                if code in missing and r["iso_country"] in ("US", "PR", "VI", "GU", "AS", "MP"):
                    reg = r["iso_region"].split("-")[-1] if r["iso_country"] == "US" else r["iso_country"]
                    table[code] = [r["name"], r["municipality"], reg, round(float(r["latitude_deg"]), 4), round(float(r["longitude_deg"]), 4)]
        except Exception as e:
            print("OurAirports lookup failed:", e, file=sys.stderr)

    by = {}
    for i in items:
        a = table.get(i["code"])
        rec = by.setdefault(i["code"], {"code": i["code"], "name": a[0] if a else i["code"], "city": a[1] if a else "",
                                        "state": a[2] if a else "", "lat": a[3] if a else None, "lon": a[4] if a else None, "events": []})
        ev = {k: v for k, v in i.items() if k != "code" and v}
        ev["label"] = LABEL[i["kind"]]
        if ev not in rec["events"]:
            rec["events"].append(ev)
    airports = []
    for rec in by.values():
        rec["events"].sort(key=lambda e: -RANK[e["kind"]])
        rec["kind"] = rec["events"][0]["kind"]
        airports.append(rec)
    airports.sort(key=lambda r: (-RANK[r["kind"]], r["code"]))

    old = None
    if os.path.exists(OUT):
        try:
            old = json.load(open(OUT, encoding="utf-8"))
        except Exception:
            old = None
    if old and old.get("faa", {}).get("airports") == airports:
        print("No change in FAA delays (%d airports). hazards.json left as is." % len(airports))
        return 0

    try:
        as_of = datetime.strptime(upd, "%a %b %d %H:%M:%S %Y GMT").strftime("%Y-%m-%dT%H:%M:%SZ")
    except Exception:
        as_of = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    out = {"faa": {"source": FAA, "page": FAA_PAGE, "source_name": "FAA National Airspace System Status",
                   "as_of": as_of, "cadence": "checked about every 30 minutes; written when the delay list changes",
                   "airports": airports}}
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, separators=(",", ":"))
        f.write("\n")
    kinds = {}
    for r in airports:
        kinds[r["kind"]] = kinds.get(r["kind"], 0) + 1
    print("Wrote hazards.json: %d airports %s, unmapped %s" % (len(airports), kinds, [r["code"] for r in airports if r["lat"] is None]))
    return 0


if __name__ == "__main__":
    sys.exit(main())
