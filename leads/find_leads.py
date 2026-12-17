#!/usr/bin/env python3
"""Find local businesses with no website using Google Places API (New).

Usage:
  set GOOGLE_PLACES_KEY=...   (or put it in a git-ignored .env file)
  python leads/find_leads.py "car garage" "Al Quoz, Dubai" [--min-rating 4.0] [--min-reviews 20]
"""
import argparse
import csv
import datetime
import json
import os
import re
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path
from urllib.parse import urlparse

URL = "https://places.googleapis.com/v1/places:searchText"
FIELDS = [
    "displayName", "rating", "userRatingCount", "nationalPhoneNumber",
    "internationalPhoneNumber", "websiteUri", "formattedAddress",
    "googleMapsUri", "businessStatus",
]
FIELD_MASK = ",".join(["nextPageToken"] + [f"places.{f}" for f in FIELDS])
MAX_RESULTS = 60
PAGE_SIZE = 20

SOCIAL = {"facebook.com", "fb.com", "fb.me", "instagram.com", "linktr.ee", "wa.me", "tiktok.com"}
DIRECTORIES = {
    "yelp.com", "yellowpages.com", "yellowpages.ae", "justdial.com", "tripadvisor.com",
    "foursquare.com", "zomato.com", "talabat.com", "dubaiyellowpages.com", "ae.kompass.com",
    "cylex.ae", "cylex.com", "hotfrog.ae", "hotfrog.com", "yalwa.ae", "dubizzle.com",
    "business.site", "business.google.com", "sites.google.com", "mapquest.com", "bing.com",
    "uaeyellow.com", "connect.ae", "2gis.ae", "ae.2gis.com", "carsome.ae", "yelu.ae",
}


def load_env():
    """Load KEY=VALUE lines from a local .env (git-ignored) without overriding real env vars."""
    for d in (Path.cwd(), Path(__file__).resolve().parent, Path(__file__).resolve().parent.parent):
        f = d / ".env"
        if f.is_file():
            for line in f.read_text(encoding="utf-8").splitlines():
                line = line.strip()
                if line and not line.startswith("#") and "=" in line:
                    k, v = line.split("=", 1)
                    os.environ.setdefault(k.strip(), v.strip().strip('"').strip("'"))
            return


def host_matches(host, domains):
    return any(host == d or host.endswith("." + d) for d in domains)


def classify(website):
    """Return 'no website', 'social only', 'directory only', or None (has a real website)."""
    if not website:
        return "no website"
    host = (urlparse(website).hostname or "").lower()
    if host.startswith("www."):
        host = host[4:]
    if host_matches(host, SOCIAL):
        return "social only"
    if host_matches(host, DIRECTORIES):
        return "directory only"
    return None


def search(key, query, counter):
    places, token = [], None
    while len(places) < MAX_RESULTS:
        body = {"textQuery": query, "pageSize": PAGE_SIZE}
        if token:
            body["pageToken"] = token
        req = urllib.request.Request(
            URL, data=json.dumps(body).encode(), method="POST",
            headers={"Content-Type": "application/json", "X-Goog-Api-Key": key,
                     "X-Goog-FieldMask": FIELD_MASK},
        )
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                data = json.load(r)
        except urllib.error.HTTPError as e:
            msg = e.read().decode(errors="replace")
            sys.exit(f"Places API error {e.code}: {msg}")
        counter[0] += 1
        places += data.get("places", [])
        token = data.get("nextPageToken")
        if not token:
            break
        time.sleep(2)  # next-page tokens need a moment to become valid
    return places[:MAX_RESULTS]


def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("business_type")
    ap.add_argument("area")
    ap.add_argument("--min-rating", type=float, default=4.0)
    ap.add_argument("--min-reviews", type=int, default=20)
    a = ap.parse_args()

    load_env()
    key = os.environ.get("GOOGLE_PLACES_KEY")
    if not key:
        sys.exit("GOOGLE_PLACES_KEY is not set. Set it in the environment or in a .env file.")

    calls = [0]
    places = search(key, f"{a.business_type} in {a.area}", calls)

    rows = []
    for p in places:
        if p.get("businessStatus") != "OPERATIONAL":
            continue
        status = classify(p.get("websiteUri"))
        if status is None:
            continue
        rating, count = p.get("rating", 0), p.get("userRatingCount", 0)
        if rating < a.min_rating or count < a.min_reviews:
            continue
        rows.append({
            "name": p.get("displayName", {}).get("text", ""),
            "rating": rating,
            "reviews": count,
            "website_status": status,
            "website": p.get("websiteUri", ""),
            "phone": p.get("nationalPhoneNumber", ""),
            "international_phone": p.get("internationalPhoneNumber", ""),
            "address": p.get("formattedAddress", ""),
            "google_maps": p.get("googleMapsUri", ""),
        })
    rows.sort(key=lambda r: (r["reviews"], r["rating"]), reverse=True)

    out_dir = Path(__file__).resolve().parent
    out = out_dir / f"{slug(a.business_type)}_{slug(a.area)}_{datetime.date.today():%Y-%m-%d}.csv"
    cols = ["name", "rating", "reviews", "website_status", "website", "phone",
            "international_phone", "address", "google_maps"]
    with open(out, "w", newline="", encoding="utf-8-sig") as f:
        w = csv.DictWriter(f, fieldnames=cols)
        w.writeheader()
        w.writerows(rows)

    print(f"API calls made: {calls[0]} (Text Search, up to {MAX_RESULTS} results)")
    print(f"Places returned: {len(places)}; kept as leads: {len(rows)}")
    print(f"Saved: {out}")


if __name__ == "__main__":
    main()
