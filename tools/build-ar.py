#!/usr/bin/env python3
"""Build the Arabic homepage /ar/index.html from /index.html.

Run after every change to index.html:
    python3 tools/build-ar.py

The two pages share the same body and script; only the <html> language and the
head tags that search engines and link previews read (title, description,
canonical, og:*) are switched to Arabic, so /ar/ is indexed as its own page.
"""
import pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
src = (ROOT / "index.html").read_text(encoding="utf-8")

TITLE = "د. طارق هيكل – طبيب أورام ومطوّر تطبيقات"
DESC = ("د. طارق هيكل، طبيب أورام ومدير عام مركز علاج الأورام بدمياط ومطوّر تطبيقات: "
        "Smart Oncotools وSmart Editor والوسيلة وResearch Data Extractor وSmart MedSummary للتحضير لامتحانات الترخيص، "
        "وقناة الأطفال «حكايات من نور».")
OG_DESC = "تطبيقات صمّمها طبيب أورام: Smart Oncotools وSmart Editor والوسيلة وSmart MedSummary – مع التصوير الفوتوغرافي وقناة للأطفال."

subs = [
    (r'<html lang="en" dir="ltr">', '<html lang="ar" dir="rtl">'),
    (r'<title>[^<]*</title>', f'<title>{TITLE}</title>'),
    (r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{DESC}">'),
    (r'<meta property="og:title" content="[^"]*">', f'<meta property="og:title" content="{TITLE}">'),
    (r'<meta property="og:description" content="[^"]*">', f'<meta property="og:description" content="{OG_DESC}">'),
    (r'<meta property="og:url" content="[^"]*">', '<meta property="og:url" content="https://tarekheikal.com/ar/">'),
    (r'<meta property="og:locale" content="[^"]*">', '<meta property="og:locale" content="ar_EG">'),
    (r'<link rel="canonical" href="[^"]*">', '<link rel="canonical" href="https://tarekheikal.com/ar/">'),
    (r'<!-- The Arabic page[^>]*-->', '<!-- GENERATED FILE – do not edit. Edit /index.html, then run: python3 tools/build-ar.py -->'),
]
out = src
for pat, rep in subs:
    out, n = re.subn(pat, lambda m: rep, out, count=1)
    if n != 1:
        sys.exit(f"build-ar: pattern not found in index.html: {pat}")

dest = ROOT / "ar" / "index.html"
dest.parent.mkdir(exist_ok=True)
dest.write_text(out, encoding="utf-8")
print(f"wrote {dest.relative_to(ROOT)}")
