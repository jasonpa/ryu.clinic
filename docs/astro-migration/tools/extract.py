"""Extract URL list and SEO/content facts from a built static site.

usage: python3 -I extract.py SITE_DIR OUT_JSON
"""
import json, os, re, sys
from bs4 import BeautifulSoup

site, out = sys.argv[1], sys.argv[2]

def norm(s):
    return re.sub(r"\s+", " ", s or "").strip()

def jsonld(soup):
    res = []
    for s in soup.find_all("script", type="application/ld+json"):
        try:
            res.append(json.loads(s.string or ""))
        except Exception as e:
            res.append({"_parse_error": str(e), "_raw": norm(s.string)[:200]})
    return res

pages = {}
for root, _, files in os.walk(site):
    for f in files:
        p = os.path.join(root, f)
        rel = os.path.relpath(p, site)
        if not f.endswith(".html"):
            pages[rel] = {"kind": "file", "size": os.path.getsize(p)}
            continue
        html = open(p, encoding="utf-8").read()
        soup = BeautifulSoup(html, "lxml")
        meta = {}
        for m in soup.find_all("meta"):
            k = m.get("property") or m.get("name") or m.get("http-equiv")
            if k and k.lower() not in ("generator", "viewport"):
                key = k.lower()
                meta.setdefault(key, []).append(norm(m.get("content")))
        links = {}
        for l in soup.find_all("link"):
            rel_ = " ".join(l.get("rel") or [])
            if rel_ in ("canonical", "alternate", "manifest", "icon", "apple-touch-icon", "mask-icon"):
                links.setdefault(rel_, []).append((l.get("hreflang") or "") + " " + (l.get("href") or ""))
        main = soup.find("main")
        main_text = norm(main.get_text(" ")) if main else None
        main_links = sorted(set(a.get("href") for a in main.find_all("a") if a.get("href"))) if main else []
        main_imgs = sorted(set(i.get("src") for i in main.find_all("img") if i.get("src"))) if main else []
        body = soup.find("body")
        pages[rel] = {
            "kind": "html",
            "lang": (soup.find("html") or {}).get("lang") if soup.find("html") else None,
            "title": norm(soup.title.get_text()) if soup.title else None,
            "meta": meta,
            "links": links,
            "jsonld": jsonld(soup),
            "h1": [norm(h.get_text(" ")) for h in soup.find_all("h1")],
            "main_text": main_text,
            "main_links": main_links,
            "main_imgs": main_imgs,
            "heading_ids": [h.get("id") for h in (main or soup).find_all(re.compile("^h[1-6]$")) if h.get("id")],
            "body_text": norm(body.get_text(" ")) if body else norm(soup.get_text(" ")),
            "refresh": [norm(m.get("content")) for m in soup.find_all("meta", attrs={"http-equiv": re.compile("refresh", re.I)})],
        }
json.dump(pages, open(out, "w"), ensure_ascii=False, indent=1, sort_keys=True)
print(len(pages), "files")
