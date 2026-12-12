#!/usr/bin/env python3
"""Refresh factual biography metadata and attributed CC BY-SA chronology.
No biography prose, Extras, portraits or other images are downloaded.
Fail closed on structural drift; never replace a snapshot with partial data.
"""
import argparse
import json
import re
import time
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlparse
from urllib.request import Request, urlopen

BASE = "https://mathshistory.st-andrews.ac.uk/"
INDEX = BASE + "Chronology/index/"
BIO = BASE + "Biographies/chronological/"
OUT = Path(__file__).resolve().parents[1] / "src/data/mathHistory.json"
YEAR = r"(-?\d{1,5})\s*(BC(?:E)?|AD|CE)?"
DATES = re.compile(r"^\s*\(" + YEAR + r"\s*[-–—]\s*(?:" + YEAR + r")?\s*\)")
def signed(num, era):
    return -abs(int(num)) if era and era.startswith("BC") else int(num)
def clean(s):
    return " ".join(s.split())
def path(url):
    return urlparse(url).path.rstrip("/")
def permitted(url):
    u = urlparse(url)
    return u.scheme == "https" and u.hostname == urlparse(BASE).hostname

class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.links, self.items = [], []
        self.current, self.anchor, self.heading = None, None, None
        self.year = None
        self.li_depth = 0
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "h4":
            self.heading = []
        if tag == "li":
            self.li_depth += 1
            if self.current is None:
                self.current = {"text": [], "links": [], "year": self.year, "depth": self.li_depth}
        if tag == "a" and attrs.get("href"):
            self.anchor = [attrs["href"], []]
    def handle_data(self, data):
        if self.heading is not None:
            self.heading.append(data)
        if self.current is not None:
            self.current["text"].append(data)
        if self.anchor is not None:
            self.anchor[1].append(data)
    def handle_endtag(self, tag):
        if tag == "h4" and self.heading is not None:
            label = clean("".join(self.heading))
            m = re.fullmatch(YEAR, label)
            self.year = signed(*m.groups()) if m else None
            self.heading = None
        if tag == "a" and self.anchor is not None:
            link = (self.anchor[0], clean("".join(self.anchor[1])))
            self.links.append(link)
            if self.current is not None:
                self.current["links"].append(link)
            self.anchor = None
        if tag == "li":
            if self.current is not None and self.current["depth"] == self.li_depth:
                self.current["text"] = clean("".join(self.current["text"]))
                self.items.append(self.current)
                self.current = None
            self.li_depth = max(0, self.li_depth - 1)

def fetch(url):
    if not permitted(url):
        raise ValueError("Unexpected host")
    request = Request(url, headers={"User-Agent": "GeekToMe-history-index/1.0 (https://github.com/Svyable/geek-to-me)"})
    with urlopen(request, timeout=40) as response:
        if not permitted(response.url):
            raise ValueError("Unexpected redirect")
        raw = response.read(8_000_001)
        if len(raw) > 8_000_000:
            raise ValueError("Response too large")
        page = Page()
        page.feed(raw.decode(response.headers.get_content_charset() or "utf-8"))
    return page

def periods_from(page):
    periods = {}
    for href, label in page.links:
        url = urljoin(INDEX, href)
        if not permitted(url) or not re.fullmatch(r"/+Chronology/\d+", path(url)):
            continue
        match = re.fullmatch(YEAR + r"\s*[-–—]\s*" + YEAR, label)
        if not match:
            raise ValueError("Unrecognized chronology range: " + label)
        a, ae, b, be = match.groups()
        periods[path(url).split("/")[-1]] = {"start": signed(a, ae), "end": signed(b, be), "url": url}
    return sorted(periods.values(), key=lambda row: row["start"])

def people_from(page):
    people = {}
    for item in page.items:
        match = DATES.match(item["text"])
        if not match:
            continue
        for href, name in item["links"]:
            url = urljoin(BIO, href)
            m = re.fullmatch(r"/+Biographies/([^/]+)", path(url))
            if not permitted(url) or not m or not name or m[1] in ("chronological", "index"):
                continue
            a, ae, b, be = match.groups()
            people[m[1]] = {"id": m[1], "name": name, "birth": signed(a, ae),
                "death": signed(b, be) if b else None, "dates": match[0].strip()[1:-1], "url": url}
            break
    return sorted(people.values(), key=lambda row: (row["birth"], row["name"]))

def events_from(page, url):
    # Preserve source wording, dates and related biography URLs. Data is CC BY-SA,
    # separate from MIT application code. Do not guess years from prose.
    result = []
    for item in page.items:
        if item["year"] is None or not item["text"]:
            continue
        links = []
        for href, label in item["links"]:
            target = urljoin(url, href)
            if permitted(target) and re.fullmatch(r"/+Biographies/[^/]+", path(target)):
                links.append({"name": label, "url": target})
        result.append({"year": item["year"], "text": item["text"], "url": url, "people": links})
    return result

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", type=Path, default=OUT)
    args = parser.parse_args()
    periods = periods_from(fetch(INDEX))
    if len(periods) < 39:
        raise ValueError(f"Expected at least 39 chronology periods; parsed {len(periods)}")
    people = people_from(fetch(BIO))
    if len(people) < 3000:
        raise ValueError(f"Expected at least 3000 biographies; parsed {len(people)}")
    events = []
    for period in periods:
        time.sleep(0.5)
        rows = events_from(fetch(period["url"]), period["url"])
        if not rows:
            raise ValueError("No events parsed: " + period["url"])
        events.extend(rows)
    if len(events) < 500:
        raise ValueError(f"Unexpectedly few chronology events: {len(events)}")
    snapshot = {"schemaVersion": 1, "coverage": "archive-index",
        "source": {"name": "MacTutor History of Mathematics, University of St Andrews (DJF/JOC/EFR)",
            "chronology": INDEX, "biographies": BIO,
            "license": "https://creativecommons.org/licenses/by-sa/4.0/",
            "rights": BASE + "Miscellaneous/copyright/"},
        "periods": periods, "people": people, "events": sorted(events, key=lambda r: r["year"])}
    args.output.parent.mkdir(parents=True, exist_ok=True)
    tmp = args.output.with_suffix(".tmp")
    tmp.write_text(json.dumps(snapshot, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    tmp.replace(args.output)
    print(f"{len(periods)} periods, {len(people)} biographies, {len(events)} events")

if __name__ == "__main__":
    main()
