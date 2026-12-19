"""Compare element structure (tag, class, style, key attrs) inside <body> between two built sites."""
import os, sys, re, difflib
from bs4 import BeautifulSoup
A, B = sys.argv[1], sys.argv[2]
ATTRS = ["class", "style", "href", "src", "alt", "id", "role", "target", "rel", "aria-label", "datetime", "lang", "colspan", "type"]
def sig(path):
    soup = BeautifulSoup(open(path, encoding="utf-8").read(), "lxml")
    body = soup.find("body") or soup
    out = []
    for el in body.find_all(True):
        if el.name in ("script",):
            out.append("script " + (el.get("type") or "") + " " + (el.get("src") or ""))
            continue
        parts = [el.name]
        for a in ATTRS:
            v = el.get(a)
            if v is None: continue
            if isinstance(v, list): v = " ".join(v)
            v = re.sub(r"\s+", " ", v).strip()
            parts.append(f'{a}="{v}"')
        out.append(" ".join(parts))
    return out
tot = 0
for root, _, files in os.walk(A):
    for f in files:
        if not f.endswith(".html"): continue
        rel = os.path.relpath(os.path.join(root, f), A)
        pb = os.path.join(B, rel)
        if not os.path.exists(pb): continue
        a, b = sig(os.path.join(root, f)), sig(pb)
        if a != b:
            tot += 1
            d = [l for l in difflib.unified_diff(a, b, lineterm="", n=0) if not l.startswith(("---", "+++", "@@"))]
            print(f"== {rel} ({len(d)} lines)")
            for l in d[:int(sys.argv[3]) if len(sys.argv) > 3 else 8]: print("   ", l[:220])
print("pages with structural diffs:", tot)
