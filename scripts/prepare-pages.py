#!/usr/bin/env python3
"""Validate the static showcase and optionally stage only its public files."""
import argparse
import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ("index.html", "work.html", "landing.css", "landing.js", "styles.css", "app.js", "pitch-deck.html", "recruiter-brief.html", "Ahmed-Hamdoun-Futuristic-Showcase.pdf")
ASSET_PATTERN = re.compile(r"\./(assets/[\w./-]+\.(?:png|jpg|jpeg|webp|gif|svg))", re.I)

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, help="Fresh directory to stage the reviewed public site")
    parser.add_argument("--check", action="store_true", help="Only validate local files and references")
    args = parser.parse_args()
    paths = set(PUBLIC)
    for name in PUBLIC[:-1]:
        p = ROOT / name
        if p.is_file():
            paths.update(ASSET_PATTERN.findall(p.read_text(encoding="utf-8")))
    missing = [name for name in sorted(paths) if not (ROOT / name).is_file() or (ROOT / name).stat().st_size == 0]
    if missing:
        parser.exit(1, "Missing or empty files:\n" + "\n".join(missing) + "\n")
    pdf = ROOT / PUBLIC[-1]
    with pdf.open("rb") as f:
        if f.read(5) != b"%PDF-":
            parser.exit(1, "Executive deck is not a PDF.\n")
        f.seek(max(0, pdf.stat().st_size - 2048))
        if b"%%EOF" not in f.read():
            parser.exit(1, "Executive deck PDF is incomplete.\n")
    print(f"Checked {len(paths)} public files and literal asset references. External links and rendered layout require separate review.")
    if args.output:
        out = args.output.resolve()
        if out.exists():
            parser.exit(1, "Output must be a fresh directory; refusing to overwrite.\n")
        out.mkdir(parents=True)
        for name in sorted(paths):
            dest = out / name
            dest.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(ROOT / name, dest)
        (out / ".nojekyll").touch()
        print(f"Staged public files at {out}. Review and serve this directory before deploying.")

if __name__ == "__main__":
    main()
