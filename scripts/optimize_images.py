"""Turn raw screenshots into responsive WebP sets plus tiny blur placeholders.

Usage:
  python3 scripts/optimize_images.py vien <src_dir> <game_poster.png>
  python3 scripts/optimize_images.py add <name> <image> phone|wide [--trim]

Writes public/img/<name>-<w>.webp and merges sizes + placeholders into
src/data/images.generated.json. `--trim` crops empty background around the content.
"""
import base64, io, json, sys
from pathlib import Path
from PIL import Image, ImageChops

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "img"
OUT.mkdir(parents=True, exist_ok=True)

META = ROOT / "src" / "data" / "images.generated.json"
WIDTHS = {"phone": [300, 600], "wide": [640, 1100, 1600]}


def trim(im: Image.Image, pad: int = 24) -> Image.Image:
    """Crop to the bounding box of everything that differs from the corner colour."""
    bg = Image.new("RGB", im.size, im.getpixel((1, 1)))
    diff = ImageChops.difference(im, bg).convert("L").point(lambda v: 255 if v > 18 else 0)
    box = diff.getbbox()
    if not box:
        return im
    l, t, r, b = box
    return im.crop((max(0, l - pad), max(0, t - pad), min(im.width, r + pad), min(im.height, b + pad)))


def process(src: Path, name: str, widths: list[int], crop_border=False, trim_bg=False):
    im = Image.open(src).convert("RGB")
    if trim_bg:
        im = trim(im)
    if crop_border:  # mobile captures have a dark device-frame margin
        bg = im.getpixel((2, im.height // 2))
        w, h = im.size
        l = next(x for x in range(w) if abs(sum(im.getpixel((x, h // 2))) - sum(bg)) > 30)
        r = next(x for x in range(w - 1, 0, -1) if abs(sum(im.getpixel((x, h // 2))) - sum(bg)) > 30)
        t = next(y for y in range(h) if abs(sum(im.getpixel((w // 2, y))) - sum(bg)) > 30)
        b = next(y for y in range(h - 1, 0, -1) if abs(sum(im.getpixel((w // 2, y))) - sum(bg)) > 30)
        im = im.crop((l, t, r + 1, b + 1))
    made = []
    for w in widths:
        if w > im.width:
            w = im.width
        h = round(im.height * w / im.width)
        im.resize((w, h), Image.LANCZOS).save(OUT / f"{name}-{w}.webp", "WEBP", quality=80, method=6)
        made.append(w)
    tiny = im.resize((20, max(1, round(im.height * 20 / im.width))), Image.LANCZOS)
    buf = io.BytesIO(); tiny.save(buf, "WEBP", quality=40)
    return {
        "widths": sorted(set(made)),
        "width": im.width, "height": im.height,
        "placeholder": "data:image/webp;base64," + base64.b64encode(buf.getvalue()).decode(),
    }

def load_meta() -> dict:
    return json.loads(META.read_text()) if META.exists() else {}


def main():
    meta = load_meta()
    mode = sys.argv[1]
    if mode == "vien":
        src_dir, poster = Path(sys.argv[2]), Path(sys.argv[3])
        for f in sorted(src_dir.glob("*.png")):
            stem = f.stem
            if stem.startswith("desktop"):
                meta[stem] = process(f, stem, WIDTHS["wide"])
            else:
                meta[stem] = process(f, stem, WIDTHS["phone"], crop_border=True)
        meta["card-duel-poster"] = process(poster, "card-duel-poster", [430, 860])
    elif mode == "add":
        name, src, kind = sys.argv[2], Path(sys.argv[3]), sys.argv[4]
        meta[name] = process(src, name, WIDTHS[kind], trim_bg="--trim" in sys.argv)
    else:
        sys.exit(__doc__)
    META.parent.mkdir(parents=True, exist_ok=True)
    META.write_text(json.dumps(meta, indent=1))


if __name__ == "__main__":
    main()
