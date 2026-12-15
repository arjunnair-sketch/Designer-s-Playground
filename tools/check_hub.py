#!/usr/bin/env python3
"""Check the Petpooja Design Hub before committing.

Run from anywhere:  python3 tools/check_hub.py

Fails (exit code 1) when:
  - a plugin manifest is missing or invalid, or the two disagree on the plugin name
  - a skill's SKILL.md has no frontmatter, a name that differs from its folder,
    no description, or a link to a file that does not exist
  - catalog.json is invalid: duplicate ids, missing fields, an unknown type or
    availability, a hubPath that does not exist, or a hub entry without a hubPath
  - products.json is invalid (a badly formed or duplicate id, an empty name), a
    catalog entry names a product that is not in it, or the Team Library page's
    product list (library/index.html) differs from it
  - a skill, project or asset group has no catalog entry
  - a file under assets/ is not listed in assets/README.md
  - a file is over 10 MB, or looks like a secret (.env, private key)
  - a playground prototype has no meta.json, names a product that is not in
    products.json, or is a variant of a prototype that does not exist
    (the playground's own build, `npm run check`, checks the rest)
Warnings (no failure): local-only catalog entries, assets over 5 MB.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TYPES = {"skill", "project", "video", "asset", "site", "youtube"}
AVAILABILITY = {"hub", "plugin", "install", "link", "local-only"}
REQUIRED = ("type", "title", "summary", "useWhen")
SKIP_DIRS = {".git", "node_modules", "__pycache__", ".claude", ".next", "generated"}
MB = 1024 * 1024
KEY_MARKER = "PRIVATE " + "KEY-----"  # split so this file doesn't flag itself
LINK = re.compile(r"\]\(([^)\s]+)\)")

errors, warnings = [], []


def fail(msg):
    errors.append(msg)


def warn(msg):
    warnings.append(msg)


def load_json(rel):
    path = ROOT / rel
    if not path.is_file():
        fail(f"{rel}: missing")
        return None
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as e:
        fail(f"{rel}: invalid JSON ({e})")
        return None


def hub_files():
    for p in ROOT.rglob("*"):
        if p.is_file() and not any(part in SKIP_DIRS for part in p.relative_to(ROOT).parts):
            yield p


def frontmatter(text):
    if not text.startswith("---\n"):
        return None
    end = text.find("\n---", 4)
    if end == -1:
        return None
    fields = {}
    for line in text[4:end].splitlines():
        m = re.match(r"([A-Za-z0-9_-]+):\s*(.*)", line)
        if m:
            fields[m.group(1)] = m.group(2).strip()
    return fields


def check_links(md):
    for target in LINK.findall(md.read_text(encoding="utf-8")):
        if re.match(r"[a-z]+:", target) or target.startswith("#"):
            continue
        if not (md.parent / target.split("#")[0]).exists():
            fail(f"{md.relative_to(ROOT)}: link to missing file '{target}'")


# 1. Plugin manifests
plugin = load_json(".claude-plugin/plugin.json")
market = load_json(".claude-plugin/marketplace.json")
if plugin:
    for key in ("name", "version", "description"):
        if not plugin.get(key):
            fail(f"plugin.json: '{key}' is missing")
    if plugin.get("version") and not re.fullmatch(r"\d+\.\d+\.\d+", plugin["version"]):
        fail(f"plugin.json: version '{plugin['version']}' is not x.y.z")
if plugin and market:
    if plugin.get("name") not in [p.get("name") for p in market.get("plugins", [])]:
        fail(f"marketplace.json does not list the plugin '{plugin.get('name')}'")

# 2. Skills
skills_dir = ROOT / "skills"
skill_names = sorted(p.name for p in skills_dir.iterdir() if p.is_dir()) if skills_dir.is_dir() else []
if not skill_names:
    fail("skills/: no skills found")
for name in skill_names:
    skill_md = skills_dir / name / "SKILL.md"
    if not skill_md.is_file():
        fail(f"skills/{name}: SKILL.md is missing")
        continue
    fm = frontmatter(skill_md.read_text(encoding="utf-8"))
    if fm is None:
        fail(f"skills/{name}/SKILL.md: no frontmatter")
        continue
    if fm.get("name") != name:
        fail(f"skills/{name}/SKILL.md: name '{fm.get('name')}' should be '{name}'")
    desc = fm.get("description", "")
    if not desc:
        fail(f"skills/{name}/SKILL.md: description is empty")
    elif len(desc) > 1024:
        warn(f"skills/{name}/SKILL.md: description is {len(desc)} characters; keep it under 1024")
    for md in (skills_dir / name).rglob("*.md"):
        check_links(md)
for doc in ("README.md", "CLAUDE.md", "assets/README.md"):
    if (ROOT / doc).is_file():
        check_links(ROOT / doc)

# 3. Products
SLUG = re.compile(r"[a-z0-9]+(-[a-z0-9]+)*")
products = load_json("products.json")
product_ids = []
if products is not None and not isinstance(products, list):
    fail("products.json: must be a list of {id, name}")
for i, prod in enumerate(products if isinstance(products, list) else [], 1):
    pid = prod.get("id") if isinstance(prod, dict) else None
    if not isinstance(pid, str) or not SLUG.fullmatch(pid):
        fail(f"products.json item {i}: id '{pid}' should be lowercase words joined by hyphens")
        continue
    if pid in product_ids:
        fail(f"products.json: duplicate id '{pid}'")
    if not str(prod.get("name", "")).strip():
        fail(f"products.json: '{pid}' has no name")
    product_ids.append(pid)
page = ROOT / "library" / "index.html"
if page.is_file() and isinstance(products, list):
    found = re.search(r"var PRODUCTS = (\[.*?\]);", page.read_text(encoding="utf-8"), re.S)
    try:
        page_products = json.loads(found.group(1)) if found else None
    except json.JSONDecodeError:
        page_products = None
    if page_products is None:
        fail("library/index.html: no readable PRODUCTS list")
    elif page_products != products:
        fail("library/index.html: PRODUCTS differs from products.json; copy the list into the page and republish it")

# 4. Catalog
catalog = load_json("catalog.json")
if catalog is not None and not isinstance(catalog, list):
    fail("catalog.json: must be a list of {id, data} entries")
entries = catalog if isinstance(catalog, list) else []
ids, hub_paths, local_only = set(), [], []
for i, entry in enumerate(entries, 1):
    eid = entry.get("id") if isinstance(entry, dict) else None
    where = f"catalog.json entry {i}" + (f" ({eid})" if eid else "")
    if not eid:
        fail(f"{where}: no id")
        continue
    if eid in ids:
        fail(f"{where}: duplicate id")
    ids.add(eid)
    data = entry.get("data") or {}
    for key in REQUIRED:
        if not data.get(key):
            fail(f"{where}: '{key}' is missing")
    if data.get("type") and data["type"] not in TYPES:
        fail(f"{where}: unknown type '{data['type']}'")
    avail = data.get("availability")
    if avail not in AVAILABILITY:
        fail(f"{where}: availability '{avail}' should be one of {', '.join(sorted(AVAILABILITY))}")
    hub_path = data.get("hubPath")
    if hub_path:
        if not (ROOT / hub_path).exists():
            fail(f"{where}: hubPath '{hub_path}' does not exist")
        hub_paths.append(hub_path.rstrip("/"))
    if avail == "hub" and not hub_path:
        fail(f"{where}: availability is 'hub' but there is no hubPath")
    if avail == "link" and not data.get("url"):
        fail(f"{where}: availability is 'link' but there is no url")
    if avail == "local-only":
        local_only.append(eid)
    if not isinstance(data.get("tags", []), list):
        fail(f"{where}: tags must be a list")
    prods = data.get("products", [])
    if not isinstance(prods, list):
        fail(f"{where}: products must be a list of product ids")
    else:
        for pid in prods:
            if pid not in product_ids:
                fail(f"{where}: unknown product '{pid}' (see products.json)")
        if len(set(map(str, prods))) != len(prods):
            fail(f"{where}: a product is listed twice")


def covered(folder):
    return any(hp == folder or hp.startswith(folder + "/") for hp in hub_paths)


for name in skill_names:
    if not covered(f"skills/{name}"):
        fail(f"skills/{name}: no catalog entry has this hubPath")
for group in ("projects", "assets"):
    base = ROOT / group
    if base.is_dir():
        for sub in sorted(p for p in base.iterdir() if p.is_dir()):
            if not covered(f"{group}/{sub.name}"):
                fail(f"{group}/{sub.name}: no catalog entry has this hubPath")

# 5. Asset manifest
assets_dir = ROOT / "assets"
manifest_path = assets_dir / "README.md"
manifest = manifest_path.read_text(encoding="utf-8") if manifest_path.is_file() else ""
if assets_dir.is_dir() and not manifest:
    fail("assets/README.md is missing")
if assets_dir.is_dir():
    for p in sorted(assets_dir.rglob("*")):
        if p.is_file() and p.name not in ("README.md", ".DS_Store"):
            if f"`{p.name}`" not in manifest:
                fail(f"{p.relative_to(ROOT)}: not listed in assets/README.md")
            if p.stat().st_size > 5 * MB:
                warn(f"{p.relative_to(ROOT)}: {p.stat().st_size / MB:.1f} MB; assets should stay under 5 MB")

# 6. Size and secrets
SECRET_NAME = re.compile(r"(^\.env($|\.)|\.pem$|\.key$|^id_rsa)")
for p in hub_files():
    rel = p.relative_to(ROOT)
    if p.stat().st_size > 10 * MB:
        fail(f"{rel}: {p.stat().st_size / MB:.1f} MB; link big files instead of committing them")
    if SECRET_NAME.search(p.name):
        fail(f"{rel}: looks like a secret; remove it")
    elif p.suffix in {".md", ".json", ".py", ".html", ".txt", ".js"}:
        if KEY_MARKER in p.read_text(encoding="utf-8", errors="ignore"):
            fail(f"{rel}: contains a private key")

# 7. Playground prototypes
protos_dir = ROOT / "playground" / "prototypes"
proto_slugs = sorted(p.name for p in protos_dir.iterdir() if p.is_dir()) if protos_dir.is_dir() else []
for slug in proto_slugs:
    where = f"playground/prototypes/{slug}"
    meta = load_json(f"{where}/meta.json")
    if not isinstance(meta, dict):
        continue
    for pid in meta.get("products") or []:
        if pid not in product_ids:
            fail(f"{where}/meta.json: unknown product '{pid}' (see products.json)")
    if meta.get("variantOf") and meta["variantOf"] not in proto_slugs:
        fail(f"{where}/meta.json: variantOf '{meta['variantOf']}' is not a prototype")

# Report
print(f"Petpooja Design Hub check: {len(skill_names)} skills, {len(entries)} catalog entries, {len(product_ids)} products, {len(proto_slugs)} prototypes")
if local_only:
    warn(f"{len(local_only)} catalog entries are local-only (still on one laptop): {', '.join(local_only)}")
for w in warnings:
    print(f"  warn  {w}")
for e in errors:
    print(f"  FAIL  {e}")
if errors:
    print(f"{len(errors)} problem(s) to fix.")
    sys.exit(1)
print("All checks passed." + (f" {len(warnings)} warning(s)." if warnings else ""))
