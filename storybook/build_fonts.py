#!/usr/bin/env python3
"""Rebuild the storybook's self-hosted fonts.

Run from the hub root after adding or changing icons in storybook/index.html:

    python3 storybook/build_fonts.py

Why: the page ships its own fonts so it works offline and loads fast.
The full Material Symbols font is about 3.7 MB; this script asks Google Fonts
for a subset holding only the icons the page uses (a few dozen KB).

What it does:
1. Reads every Material Symbol name the page can show (quoted names,
   >name</span> and CSS content:"name"), keeping only real symbol names.
2. Downloads the Outlined variable subset (FILL 0..1, weight 400) for them.
3. Downloads Inter (latin and latin-ext, weights 400 to 700).
All fonts are under the SIL Open Font License or Apache 2.0.
"""
import pathlib, re, subprocess

ROOT = pathlib.Path(__file__).resolve().parent
PAGE = ROOT / "index.html"
OUT = ROOT / "fonts"
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36"
CODEPOINTS = ("https://raw.githubusercontent.com/google/material-design-icons/master/variablefont/"
              "MaterialSymbolsOutlined%5BFILL%2CGRAD%2Copsz%2Cwght%5D.codepoints")


def get(url):
    # curl copes better than urllib with proxies that drop long responses.
    return subprocess.run(["curl", "-sSfL", "--retry", "3", "-m", "120", "-A", UA, url],
                          check=True, capture_output=True).stdout


def icon_names():
    valid = {line.split()[0] for line in get(CODEPOINTS).decode().splitlines() if line.strip()}
    html = PAGE.read_text()
    found = set(re.findall(r"['\"]([a-z][a-z0-9_]*)['\"]", html))
    found |= set(re.findall(r">([a-z][a-z0-9_]*)</span>", html))
    found |= set(re.findall(r'content:"([a-z0-9_]+)"', html))
    return sorted(found & valid)


def fetch_faces(css_url):
    css = get(css_url).decode()
    return re.findall(r"/\* ([\w-]+) \*/\s*@font-face \{[^}]*?url\((https://[^)]+)\)", css) or \
        [("all", u) for u in re.findall(r"url\((https://[^)]+)\)", css)]


def main():
    OUT.mkdir(exist_ok=True)
    names = icon_names()
    icons_css = ("https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,400,0..1,0"
                 "&icon_names=" + ",".join(names) + "&display=block")
    (_, url), = fetch_faces(icons_css)
    (OUT / "material-symbols-outlined.woff2").write_bytes(get(url))
    for subset, url in fetch_faces("https://fonts.googleapis.com/css2?family=Inter:wght@400..700&display=swap"):
        if subset in ("latin", "latin-ext"):
            (OUT / f"inter-{subset}.woff2").write_bytes(get(url))
    for f in sorted(OUT.glob("*.woff2")):
        print(f"{f.name}: {f.stat().st_size // 1024} KB")
    print(f"{len(names)} icons: {', '.join(names)}")


if __name__ == "__main__":
    main()
