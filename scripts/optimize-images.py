"""
Generate responsive WebP variants for every image in public/{banners,images,gallery,products}.

  hero.webp       → original (max 1920px)
  hero-1280.webp  → ≤1280px wide
  hero-640.webp   → ≤640px wide

src/lib/image-loader.ts picks the right file for each srcset width, so
next/image keeps working with `output: "export"` (no image server needed).
Run after adding or replacing images:  python scripts/optimize-images.py
Images whose variants are already newer than the original are skipped, so
originals are never re-compressed twice (use --force to rebuild everything).
Requires Pillow (dev-only tool; not part of the website build).
"""
import sys
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent / "public"
FOLDERS = ["banners", "images", "gallery", "products"]
WIDTHS = [640, 1280]
QUALITY = 68
FORCE = "--force" in sys.argv

for folder in FOLDERS:
    for path in sorted((ROOT / folder).glob("*.webp")):
        if path.stem.rsplit("-", 1)[-1] in {str(w) for w in WIDTHS}:
            continue
        variants = [path.with_name(f"{path.stem}-{w}.webp") for w in WIDTHS]
        if not FORCE and all(v.exists() and v.stat().st_mtime >= path.stat().st_mtime for v in variants):
            continue
        with Image.open(path) as img:
            img = img.convert("RGB")
            img.save(path, "WEBP", quality=QUALITY, method=6)
            for width in WIDTHS:
                variant = img if img.width <= width else img.resize(
                    (width, round(img.height * width / img.width)), Image.LANCZOS
                )
                variant.save(path.with_name(f"{path.stem}-{width}.webp"), "WEBP", quality=QUALITY, method=6)
        print(f"{path.relative_to(ROOT)}  {img.width}x{img.height}")
