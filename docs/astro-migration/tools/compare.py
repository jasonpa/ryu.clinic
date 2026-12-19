"""Compare two extract.py outputs. usage: python3 -I compare.py BASE.json NEW.json [--verbose]"""
import json, sys, difflib

base = json.load(open(sys.argv[1]))
new = json.load(open(sys.argv[2]))
verbose = "--verbose" in sys.argv

only_base = sorted(set(base) - set(new))
only_new = sorted(set(new) - set(base))
print("only in baseline:", only_base)
print("only in new:", only_new)

FIELDS = ["lang", "title", "meta", "links", "jsonld", "h1", "main_links", "main_imgs", "heading_ids", "main_text", "body_text", "refresh"]
summary = {f: 0 for f in FIELDS}
for k in sorted(set(base) & set(new)):
    b, n = base[k], new[k]
    if b["kind"] != "html":
        if b != n:
            print(f"[file] {k}: size {b['size']} -> {n.get('size')}")
        continue
    for f in FIELDS:
        if b.get(f) != n.get(f):
            summary[f] += 1
            if verbose or f in ("title", "meta", "links", "jsonld", "lang", "h1", "refresh"):
                bv, nv = b.get(f), n.get(f)
                if isinstance(bv, dict):
                    for kk in sorted(set(bv or {}) | set(nv or {})):
                        if (bv or {}).get(kk) != (nv or {}).get(kk):
                            print(f"[{f}] {k} {kk}: {json.dumps((bv or {}).get(kk), ensure_ascii=False)[:300]} -> {json.dumps((nv or {}).get(kk), ensure_ascii=False)[:300]}")
                elif f in ("main_text", "body_text"):
                    sm = difflib.SequenceMatcher(None, bv or "", nv or "", autojunk=False)
                    for op, i1, i2, j1, j2 in sm.get_opcodes():
                        if op != "equal":
                            print(f"[{f}] {k} {op}: {bv[max(0,i1-40):i2+40]!r} -> {nv[max(0,j1-40):j2+40]!r}")
                            break
                else:
                    print(f"[{f}] {k}: {json.dumps(bv, ensure_ascii=False)[:400]} -> {json.dumps(nv, ensure_ascii=False)[:400]}")
print("pages differing per field:", summary)
