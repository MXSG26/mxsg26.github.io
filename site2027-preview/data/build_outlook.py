#!/usr/bin/env python3
"""Build outlook.json: the newest MXSG Weekly Risk Outlook post on the Intelligence Desk blog.

Usage:  python3 build_outlook.py            (writes outlook.json next to this file)
Reads the Squarespace collection JSON (https://www.momentumxsg.com/desk?format=json), falls back to the RSS
feed (?format=rss). Standard library only. Leaves outlook.json untouched when nothing usable is found.
"""
import html, json, os, re, sys, urllib.request, datetime
import xml.etree.ElementTree as ET
import email.utils

SITE = "https://www.momentumxsg.com"
JSON_URL = SITE + "/desk?format=json"
RSS_URL = SITE + "/desk?format=rss"
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "outlook.json")
UA = {"User-Agent": "Mozilla/5.0 (MXSG outlook card builder)"}
try:
    from zoneinfo import ZoneInfo
    CT = ZoneInfo("America/Chicago")
except Exception:  # pragma: no cover
    CT = datetime.timezone(datetime.timedelta(hours=-6))

ABBR = ["U.S.", "U.K.", "U.N.", "E.U.", "a.m.", "p.m.", "St.", "Mr.", "Mrs.", "Ms.", "Dr.", "No.", "Gen.", "Lt.", "Col.", "Sgt.", "Jan.", "Feb.",
        "Aug.", "Sept.", "Oct.", "Nov.", "Dec.", "vs.", "etc.", "approx."]


def fetch(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
        return r.read()


def text_of(fragment):
    t = re.sub(r"<(br|/p|/h\d|/li|/div)[^>]*>", "\n", fragment or "", flags=re.I)
    t = html.unescape(re.sub(r"<[^>]+>", "", t))
    t = t.replace("\u00a0", " ")
    return [re.sub(r"\s+", " ", ln).strip() for ln in t.split("\n") if ln.strip()]


def clean(s):
    s = re.sub(r"\s*[\u2014\u2013]\s*", ", ", s)  # no em or en dashes in visible text
    return re.sub(r"\s+", " ", s).strip()


def two_sentences(par):
    p = par
    for i, a in enumerate(ABBR):
        p = p.replace(a, a.replace(".", "\u0000"))
    parts = re.split(r"(?<=[.!?])\s+(?=[A-Z\"'(])", p)
    out = " ".join(parts[:2]).replace("\u0000", ".")
    return clean(out)


def excerpt(item_excerpt, body):
    lines = text_of(item_excerpt)
    if lines and len(" ".join(lines)) > 40:
        return two_sentences(" ".join(lines))
    lines = text_of(body)
    for i, ln in enumerate(lines):  # prefer the BLUF paragraph
        if re.match(r"^BLUF\.?$", ln, re.I) and i + 1 < len(lines):
            return two_sentences(lines[i + 1])
        m = re.match(r"^BLUF[.:]\s+(.{40,})", ln, re.I)
        if m:
            return two_sentences(m.group(1))
    for ln in lines:
        if len(ln) > 80:
            return two_sentences(ln)
    return ""


def is_outlook(title, tags):
    return "Weekly Risk Outlook" in (tags or []) or "weekly risk outlook" in (title or "").lower()


def image_ok(url):
    if not url:
        return ""
    try:
        req = urllib.request.Request(url + ("" if "?" in url else "?format=750w"), headers=UA, method="HEAD")
        with urllib.request.urlopen(req, timeout=30) as r:
            if r.headers.get("Content-Type", "").startswith("image/"):
                return url + ("" if "?" in url else "?format=750w")
    except Exception:
        pass
    return ""


def from_json():
    d = json.loads(fetch(JSON_URL))
    items = [i for i in d.get("items", []) if is_outlook(i.get("title"), i.get("tags"))]
    if not items:
        return None
    i = max(items, key=lambda x: x.get("publishOn") or 0)
    when = datetime.datetime.fromtimestamp((i.get("publishOn") or 0) / 1000, tz=CT)
    return {"title": clean(i.get("title", "")), "date": when.date().isoformat(),
            "excerpt": excerpt(i.get("excerpt"), i.get("body")), "url": SITE + i.get("fullUrl", "/desk"),
            "image": image_ok(i.get("assetUrl", ""))}


def from_rss():
    root = ET.fromstring(fetch(RSS_URL))
    best = None
    for it in root.iter("item"):
        title = it.findtext("title") or ""
        cats = [c.text for c in it.findall("category")]
        if not is_outlook(title, cats):
            continue
        try:
            when = email.utils.parsedate_to_datetime(it.findtext("pubDate") or "").astimezone(CT)
        except Exception:
            continue
        if best is None or when > best[0]:
            best = (when, it)
    if not best:
        return None
    when, it = best
    body = it.findtext("description") or ""
    m = re.search(r"<img[^>]+src=\"([^\"]+)\"", body)
    return {"title": clean(it.findtext("title") or ""), "date": when.date().isoformat(), "excerpt": excerpt("", body),
            "url": (it.findtext("link") or SITE + "/desk").strip(), "image": image_ok(m.group(1)) if m else ""}


def main():
    rec = None
    for fn in (from_json, from_rss):
        try:
            rec = fn()
        except Exception as e:
            print(fn.__name__, "failed:", e)
        if rec and rec.get("title") and rec.get("url"):
            break
    if not rec:
        print("no Weekly Risk Outlook found; outlook.json left as is")
        return 1
    rec["source"] = SITE + "/desk"
    new = json.dumps(rec, ensure_ascii=False, indent=1)
    old = open(OUT, encoding="utf-8").read() if os.path.exists(OUT) else ""
    if new.strip() != old.strip():
        with open(OUT, "w", encoding="utf-8") as f:
            f.write(new + "\n")
        print("wrote", OUT)
    else:
        print("unchanged", OUT)
    print(json.dumps(rec, ensure_ascii=False, indent=1))
    return 0


if __name__ == "__main__":
    sys.exit(main())
