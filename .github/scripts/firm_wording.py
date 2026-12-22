#!/usr/bin/env python3
"""Replace firm/firms with business/businesses in visible site copy.

Keeps paid licence tier names (Firm Licence, Firm/adviser licence, Firm edition)
and URLs, slugs and file names unchanged.
"""
import os
import re
import sys

ROOT = sys.argv[1] if len(sys.argv) > 1 else "."

URL_TOKEN = re.compile(r"[A-Za-z0-9_./:?&=%#~+@-]*firm[A-Za-z0-9_./:?&=%#~+@-]*", re.I)
KEEP_PHRASES = [
    re.compile(r"firm licence", re.I),
    re.compile(r"firm/adviser", re.I),
    re.compile(r"firm edition", re.I),
]
WORD = re.compile(r"(?<![A-Za-z])(Firms|Firm|firms|firm)(?![A-Za-z])")
MAP = {"firm": "business", "firms": "businesses", "Firm": "Business", "Firms": "Businesses"}

total = 0
files = 0
for base, dirs, names in os.walk(ROOT):
    dirs[:] = [d for d in dirs if d != ".git"]
    for name in names:
        if not name.endswith((".html", ".js")):
            continue
        path = os.path.join(base, name)
        src = open(path, encoding="utf-8").read()
        protected = []

        def stash(m):
            protected.append(m.group(0))
            return "\x00%d\x00" % (len(protected) - 1)

        out = URL_TOKEN.sub(
            lambda m: stash(m) if ("/" in m.group(0) or "=" in m.group(0) or ".html" in m.group(0)) else m.group(0),
            src,
        )
        for pat in KEEP_PHRASES:
            out = pat.sub(stash, out)
        n = len(WORD.findall(out))
        out = WORD.sub(lambda m: MAP[m.group(1)], out)
        out = re.sub(r"\x00(\d+)\x00", lambda m: protected[int(m.group(1))], out)
        if out != src:
            open(path, "w", encoding="utf-8").write(out)
            total += n
            files += 1
print("changed files:", files, "replacements:", total)
