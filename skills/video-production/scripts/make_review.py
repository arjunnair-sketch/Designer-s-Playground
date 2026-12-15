#!/usr/bin/env python3
"""Write <project>/review.html from the skill's review-player.html template.

Usage:
  python3 make_review.py <project_dir> '<config json>'

Config keys: title, cut (version label, e.g. "Cut 2 · 20 Nov"), video (path relative
to the project, e.g. "renders/<slug>-r2.mp4"), fps, shots: [{n, title, start, end}]
with start/end in seconds, taken from STORYBOARD.md, non-overlapping.
"""
import json
import pathlib
import re
import sys

here = pathlib.Path(__file__).resolve().parent
project = pathlib.Path(sys.argv[1]).resolve()
cfg = json.loads(sys.argv[2])

for key in ("title", "cut", "video", "fps", "shots"):
    if key not in cfg:
        sys.exit(f"config is missing '{key}'")
if not (project / cfg["video"]).is_file():
    sys.exit(f"video not found: {project / cfg['video']}")

tpl = (here / "review-player.html").read_text()
block = (
    '<script type="application/json" id="review-config">\n'
    + json.dumps(cfg, indent=2, ensure_ascii=False)
    + "\n    </script>"
)
out, n = re.subn(
    r'<script type="application/json" id="review-config">.*?</script>',
    lambda _m: block,
    tpl,
    count=1,
    flags=re.S,
)
if n != 1:
    sys.exit("config block not found in the template")
(project / "review.html").write_text(out)
print(project / "review.html")
