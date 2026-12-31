#!/usr/bin/env python3
"""Build indicators.json: the indicators and warnings from the newest MXSG Weekly Risk Outlook.

Usage:  python3 build_indicators.py            (writes indicators.json next to this file)

Source: the same Intelligence Desk collection build_outlook.py reads (https://www.momentumxsg.com/desk?format=json,
RSS as fallback). In the newest Weekly Risk Outlook it looks for a section headed, in this order of preference:
"Indicators and Warnings", "Indicators", "What to watch", "Watch List". Each numbered item in that section becomes
one board item. Fields are only filled from what the post says; anything not stated is left blank ("") and the page
shows a neutral dash:
  date       first explicit day and month in the item (text, then headline), as YYYY-MM-DD
  indicator  the item headline
  source     the sources named in the item's Confidence line (or a "Source:" label)
  grade      an Admiralty grade (A1 to F6) only when the item states one
  trend      Rising, Steady or Falling only when the item states a trend
  points_to  the item's "Points to:" or "So what:" line, first sentence
  confidence the item's stated confidence (High, Moderate, Low), when present
next_to_watch: titles from a separate "What to watch" or "Next to watch" section, when the post has one.
Standard library only. Leaves indicators.json untouched when the Desk cannot be read or nothing changed.
"""
import datetime, email.utils, html, json, os, re, sys, urllib.request
import xml.etree.ElementTree as ET

SITE = "https://www.momentumxsg.com"
JSON_URL = SITE + "/desk?format=json"
RSS_URL = SITE + "/desk?format=rss"
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "indicators.json")
UA = {"User-Agent": "Mozilla/5.0 (MXSG indicators board builder)"}
try:
    from zoneinfo import ZoneInfo
    CT = ZoneInfo("America/Chicago")
except Exception:  # pragma: no cover
    CT = datetime.timezone(datetime.timedelta(hours=-6))

HEADS = [r"indicators\s+(and|&)\s+warnings", r"indicators", r"what\s+to\s+watch", r"watch\s*list"]
NEXT_HEADS = [r"what\s+to\s+watch", r"next\s+to\s+watch"]
MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"]
MON_RE = r"(Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|June?|July?|Aug(?:ust)?|Sept?(?:ember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\.?"


def fetch(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
        return r.read()


def clean(s):
    s = html.unescape(re.sub(r"<[^>]+>", "", s or "")).replace("\u00a0", " ")
    s = re.sub(r"\s*[\u2014\u2013]\s*", ", ", s)  # no em or en dashes in visible text
    return re.sub(r"\s+", " ", s).strip()


def is_outlook(title, tags):
    return "Weekly Risk Outlook" in (tags or []) or "weekly risk outlook" in (title or "").lower()


def newest_post():
    try:
        d = json.loads(fetch(JSON_URL))
        items = [i for i in d.get("items", []) if is_outlook(i.get("title"), i.get("tags"))]
        if items:
            i = max(items, key=lambda x: x.get("publishOn") or 0)
            when = datetime.datetime.fromtimestamp((i.get("publishOn") or 0) / 1000, tz=CT)
            return clean(i.get("title")), when.date(), SITE + i.get("fullUrl", "/desk"), i.get("body") or ""
    except Exception as e:
        print("json failed:", e)
    root = ET.fromstring(fetch(RSS_URL))
    best = None
    for it in root.iter("item"):
        title = it.findtext("title") or ""
        if not is_outlook(title, [c.text for c in it.findall("category")]):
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
    return clean(it.findtext("title")), when.date(), (it.findtext("link") or SITE + "/desk").strip(), it.findtext("description") or ""


def sections(body):
    """[(heading, html_until_next_heading)] for h1 to h4 headings."""
    parts = re.split(r"(<h[1-4][^>]*>.*?</h[1-4]>)", body, flags=re.S | re.I)
    out = []
    for k in range(1, len(parts), 2):
        out.append((clean(parts[k]), parts[k + 1] if k + 1 < len(parts) else ""))
    return out


def blocks(fragment):
    """Paragraph and list item texts, in order."""
    return [clean(b) for b in re.findall(r"<(?:p|li)[^>]*>(.*?)</(?:p|li)>", fragment, flags=re.S | re.I) if clean(b)]


def find_date(texts, post_day):
    for t in texts:
        m = re.search(r"\b(\d{1,2})\s+" + MON_RE + r"(?:\s+(\d{4}))?\b", t) or None
        if m:
            day, mon, yr = int(m.group(1)), m.group(2), m.group(3)
        else:
            m = re.search(r"\b" + MON_RE + r"\s+(\d{1,2})(?:st|nd|rd|th)?(?:,?\s+(\d{4}))?\b", t)
            if not m:
                continue
            mon, day, yr = m.group(1), int(m.group(2)), m.group(3)
        mi = next((i for i, n in enumerate(MONTHS) if n.startswith(mon.lower()[:3])), None)
        if mi is None or not 1 <= day <= 31:
            continue
        if yr:
            y = int(yr)
        else:  # nearest year to the post date
            y = post_day.year
            if mi + 1 - post_day.month > 6:
                y -= 1
            elif post_day.month - (mi + 1) > 6:
                y += 1
        try:
            return datetime.date(y, mi + 1, day).isoformat()
        except ValueError:
            continue
    return ""


def first_sentence(s, cap=160):
    s = re.split(r"(?<=[a-z0-9)][.!?])\s+(?=[A-Z])", s.strip())[0].strip()
    return s if len(s) <= cap else s[:cap].rsplit(" ", 1)[0] + "..."


def source_of(conf_detail, texts):
    for t in texts:
        m = re.match(r"^Sources?:\s*(.+)$", t, re.I)
        if m:
            return first_sentence(m.group(1), 110).rstrip(".")
    if not conf_detail:
        return ""
    s = first_sentence(conf_detail, 200).split(";")[0].rstrip(".")
    for pat in (r"^(.+?)\s+(?:all\s+)?agree\b", r"^Based on (.+?)(?:\s*\(.*\))?$", r"^Relayed by (.+?)(?:;|$)",
                r"^(?:Both |The )?(.+?)\s+(?:was|were) read directly"):
        m = re.match(pat, s, re.I)
        if m:
            s = m.group(1)
            break
    s = re.sub(r"\s*\([^)]*\)", "", s).strip(" ,;")
    s = re.sub(r"^the\s+", "", s, flags=re.I)
    s = s[:1].upper() + s[1:]
    return s if len(s) <= 110 else s[:110].rsplit(" ", 1)[0] + "..."


def parse_items(fragment, post_day):
    bl = blocks(fragment)
    items, cur = [], None
    for b in bl:
        m = re.match(r"^(\d{1,2})[.)]\s+(.+)$", b)
        if m and len(b) < 260:
            cur = {"title": m.group(2), "texts": []}
            items.append(cur)
        elif cur is not None:
            cur["texts"].append(b)
    out = []
    for it in items:
        texts = it["texts"]
        conf, conf_detail = "", ""
        for t in texts:
            m = re.match(r"^Confidence:\s*(High|Moderate|Medium|Low)\b\.?\s*(.*)$", t, re.I)
            if m:
                conf, conf_detail = m.group(1).capitalize(), m.group(2)
        joined = " ".join([it["title"]] + texts)
        g = re.search(r"(?:Admiralty|grade[d]?)\D{0,20}\b([A-F][1-6])\b", joined) or re.search(r"\(([A-F][1-6])\)", joined)
        tr = re.search(r"\bTrend:\s*(Rising|Steady|Falling|Increasing|Decreasing|Stable)\b", joined, re.I)
        trend = ""
        if tr:
            trend = {"increasing": "Rising", "decreasing": "Falling", "stable": "Steady"}.get(tr.group(1).lower(), tr.group(1).capitalize())
        pts = ""
        for t in texts:
            m = re.match(r"^(?:Points to|So what):\s*(.+)$", t, re.I)
            if m:
                pts = first_sentence(m.group(1)).rstrip(".")
                break
        body_texts = [t for t in texts if not re.match(r"^(Confidence|Sources?|So what|Points to|Trend):", t, re.I)]
        out.append({
            "date": find_date(body_texts + [it["title"]], post_day),
            "indicator": it["title"].rstrip("."),
            "source": source_of(conf_detail, texts),
            "grade": g.group(1) if g else "",
            "trend": trend,
            "points_to": pts,
            "confidence": conf,
        })
    return out


def main():
    try:
        post = newest_post()
    except Exception as e:
        print("Desk unreadable:", e, "; indicators.json left as is")
        return 1
    if not post:
        print("no Weekly Risk Outlook found; indicators.json left as is")
        return 1
    title, day, url, body = post
    secs = sections(body)
    used, items = "", []
    for pat in HEADS:
        for h, frag in secs:
            if re.fullmatch(r"\s*" + pat + r"\s*[.:]?\s*", h, re.I):
                items = parse_items(frag, day)
                if items:
                    used = h
                    break
        if items:
            break
    nxt = []
    for pat in NEXT_HEADS:
        for h, frag in secs:
            if h != used and re.fullmatch(r"\s*" + pat + r"\s*[.:]?\s*", h, re.I):
                for b in blocks(frag):
                    m = re.match(r"^(?:\d{1,2}[.)]\s+)?(.+)$", b)
                    if m and len(b) < 220:
                        nxt.append(first_sentence(m.group(1), 160))
        if nxt:
            break
    rec = {"updated": day.isoformat(), "source_url": url, "title": title, "section": used, "items": items, "next_to_watch": nxt[:5]}
    new = json.dumps(rec, ensure_ascii=False, indent=1)
    old = open(OUT, encoding="utf-8").read() if os.path.exists(OUT) else ""
    if new.strip() != old.strip():
        with open(OUT, "w", encoding="utf-8") as f:
            f.write(new + "\n")
        print("wrote", OUT)
    else:
        print("unchanged", OUT)
    print(new)
    return 0


if __name__ == "__main__":
    sys.exit(main())
