#!/usr/bin/env python3
"""Resize area photos for the repo and keep full-resolution masters out of git.

- Reads images under assets/areas/
- Archives originals under assets/raw/ (gitignored)
- Writes optimized JPEGs capped at MAX_DIM into assets/areas/
- Updates photo src/width/height in content/areas/**/*.json
"""

from __future__ import annotations

import json
import os
import re
import shutil
import subprocess
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[1]
AREAS_ROOT = REPO_ROOT / "assets" / "areas"
RAW_ROOT = REPO_ROOT / "assets" / "raw" / "areas"
CONTENT_ROOT = REPO_ROOT / "content" / "areas"
SWIFT_SOURCE = REPO_ROOT / "scripts" / "optimize-photo.swift"
TOOL_PATH = REPO_ROOT / "scripts" / "bin" / "optimize-photo"

MAX_DIM = int(os.environ.get("OPENTOPO_PHOTO_MAX_DIM", "1200"))
QUALITY = os.environ.get("OPENTOPO_PHOTO_QUALITY", "0.82")
IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp", ".heic"}

DIM_RE = re.compile(r"^(\d+)x(\d+)$")


def ensure_tool() -> Path:
    TOOL_PATH.parent.mkdir(parents=True, exist_ok=True)
    needs_build = not TOOL_PATH.exists() or TOOL_PATH.stat().st_mtime < SWIFT_SOURCE.stat().st_mtime
    if needs_build:
        print(f"Compiling {SWIFT_SOURCE.name}...")
        subprocess.run(
            ["swiftc", "-O", str(SWIFT_SOURCE), "-o", str(TOOL_PATH)],
            check=True,
        )
    return TOOL_PATH


def iter_images(root: Path) -> list[Path]:
    files: list[Path] = []
    if not root.exists():
        return files
    for path in root.rglob("*"):
        if path.is_file() and path.suffix.lower() in IMAGE_EXTENSIONS and not path.name.startswith("."):
            files.append(path)
    return sorted(files)


def restore_missing_from_raw() -> None:
    """If a previous run deleted an areas file, put the archived original back."""
    for raw_path in iter_images(RAW_ROOT):
        relative = raw_path.relative_to(RAW_ROOT)
        area_path = AREAS_ROOT / relative
        stem_exists = any(
            candidate.is_file()
            and candidate.stem.lower() == area_path.stem.lower()
            and candidate.suffix.lower() in IMAGE_EXTENSIONS
            for candidate in area_path.parent.iterdir()
        ) if area_path.parent.exists() else False
        if not stem_exists:
            area_path.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(raw_path, area_path)
            print(f"Restored missing area photo from raw: {relative}")


def optimized_path_for(source: Path) -> Path:
    return source.with_suffix(".jpg")


def same_file(a: Path, b: Path) -> bool:
    try:
        return a.exists() and b.exists() and os.path.samefile(a, b)
    except OSError:
        return a.resolve().as_posix().lower() == b.resolve().as_posix().lower()


def archive_original(source: Path) -> Path:
    relative = source.relative_to(AREAS_ROOT)
    raw_path = RAW_ROOT / relative
    raw_path.parent.mkdir(parents=True, exist_ok=True)
    if not raw_path.exists():
        # Case-insensitive FS may already have the same stem under different casing.
        existing = next(
            (
                candidate
                for candidate in raw_path.parent.iterdir()
                if candidate.is_file() and candidate.name.lower() == raw_path.name.lower()
            ),
            None,
        )
        if existing is None:
            shutil.copy2(source, raw_path)
        else:
            raw_path = existing
    return raw_path


def remove_path(path: Path) -> None:
    if path.exists() or path.is_symlink():
        path.unlink()


def optimize_image(tool: Path, raw_path: Path, output_path: Path) -> tuple[int, int]:
    if same_file(output_path, raw_path):
        raise RuntimeError(f"refusing to overwrite archived original: {raw_path}")

    output_path.parent.mkdir(parents=True, exist_ok=True)
    temp_output = output_path.parent / f".{output_path.stem}.optimizing.jpg"
    remove_path(temp_output)

    result = subprocess.run(
        [str(tool), str(raw_path), str(temp_output), str(MAX_DIM), QUALITY],
        check=True,
        capture_output=True,
        text=True,
    )
    match = DIM_RE.match(result.stdout.strip().splitlines()[-1])
    if not match:
        remove_path(temp_output)
        raise RuntimeError(f"unexpected optimizer output for {raw_path}: {result.stdout!r}")

    width, height = int(match.group(1)), int(match.group(2))

    # On case-insensitive volumes, clear any same-stem original before publishing
    # the lowercase .jpg so we never unlink the file we just wrote.
    for sibling in output_path.parent.iterdir():
        if not sibling.is_file():
            continue
        if sibling.name.startswith("."):
            continue
        if sibling.stem.lower() == output_path.stem.lower() and sibling.suffix.lower() in IMAGE_EXTENSIONS:
            remove_path(sibling)

    temp_output.replace(output_path)
    return width, height


def normalize_asset_key(src: str, area_id: str | None = None) -> str:
    posix = src.replace("\\", "/").lstrip("./")
    if posix.startswith("assets/areas/"):
        return posix
    if area_id:
        return f"assets/areas/{area_id}/{posix}"
    return f"assets/areas/{posix}"


def stem_key(path_str: str) -> str:
    path = Path(path_str.replace("\\", "/"))
    return path.with_suffix("").as_posix().lower()


def update_content_json(replacements: dict[str, dict]) -> int:
    """replacements maps absolute assets/areas/... keys -> {src, width, height}."""
    by_stem = {stem_key(key): value for key, value in replacements.items()}
    updated_files = 0

    for json_path in sorted(CONTENT_ROOT.glob("*/boulders/*.json")):
        data = json.loads(json_path.read_text(encoding="utf-8"))
        photos = data.get("photos")
        if not isinstance(photos, list):
            continue

        area_id = json_path.parent.parent.name
        changed = False
        for photo in photos:
            src = photo.get("src")
            if not isinstance(src, str):
                continue

            absolute = normalize_asset_key(src, area_id)
            match = replacements.get(absolute) or by_stem.get(stem_key(absolute))
            if not match:
                continue

            new_absolute = match["src"]
            if src.startswith("assets/"):
                photo["src"] = new_absolute
            else:
                prefix = f"assets/areas/{area_id}/"
                photo["src"] = new_absolute[len(prefix):] if new_absolute.startswith(prefix) else new_absolute

            photo["width"] = match["width"]
            photo["height"] = match["height"]
            changed = True

        if changed:
            json_path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
            updated_files += 1

    return updated_files


def main() -> int:
    if not AREAS_ROOT.exists():
        print(f"Missing {AREAS_ROOT}", file=sys.stderr)
        return 1

    tool = ensure_tool()
    restore_missing_from_raw()

    # Prefer archived masters when present so reruns stay idempotent.
    raw_images = iter_images(RAW_ROOT)
    area_images = iter_images(AREAS_ROOT)
    jobs: list[tuple[Path, Path, Path]] = []

    seen_stems: set[str] = set()
    for raw_path in raw_images:
        relative = raw_path.relative_to(RAW_ROOT)
        stem_id = relative.with_suffix("").as_posix().lower()
        seen_stems.add(stem_id)
        jobs.append((raw_path, relative, AREAS_ROOT / relative.with_suffix(".jpg")))

    for source in area_images:
        relative = source.relative_to(AREAS_ROOT)
        stem_id = relative.with_suffix("").as_posix().lower()
        if stem_id in seen_stems:
            continue
        raw_path = archive_original(source)
        jobs.append((raw_path, relative, optimized_path_for(source)))

    if not jobs:
        print("No area photos found.")
        return 0

    replacements: dict[str, dict] = {}
    bytes_before = 0
    bytes_after = 0
    optimized_count = 0

    print(f"Optimizing {len(jobs)} photos to max {MAX_DIM}px JPEG (quality {QUALITY})")

    for raw_path, relative, output_path in jobs:
        bytes_before += raw_path.stat().st_size
        # Also record any pre-existing areas source size for reporting when no raw yet.
        width, height = optimize_image(tool, raw_path, output_path)
        size_kb = output_path.stat().st_size / 1024
        bytes_after += output_path.stat().st_size
        optimized_count += 1

        new_rel = output_path.relative_to(AREAS_ROOT)
        new_src = f"assets/areas/{new_rel.as_posix()}"
        payload = {
            "src": new_src,
            "width": width,
            "height": height,
        }
        replacements[new_src] = payload
        replacements[f"assets/areas/{relative.as_posix()}"] = payload
        for ext in sorted(IMAGE_EXTENSIONS):
            replacements[f"assets/areas/{relative.with_suffix(ext).as_posix()}"] = payload
            replacements[f"assets/areas/{relative.with_suffix(ext.upper()).as_posix()}"] = payload

        print(f"  {relative} -> {new_rel} ({width}x{height}, {size_kb:.0f} KB)")

    updated = update_content_json(replacements)
    print(
        f"\nDone. Optimized {optimized_count} photos: "
        f"{bytes_before / (1024 * 1024):.1f} MB -> {bytes_after / (1024 * 1024):.1f} MB. "
        f"Updated {updated} boulder JSON files."
    )
    print(f"Full-resolution originals archived under {RAW_ROOT.relative_to(REPO_ROOT)} (gitignored).")
    return 0



if __name__ == "__main__":
    raise SystemExit(main())
