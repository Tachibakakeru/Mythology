"""Downscale one generated portrait without changing its composition or alpha, and make the small picture its card uses.

python tools/prepare-portrait.py <generated.png> assets/portraits/<pantheon>/<id>.png
python tools/prepare-portrait.py --thumbs     only make the card pictures that are missing
"""
import argparse
from pathlib import Path
import sys
from PIL import Image, ImageFilter

THUMB = 128  # cards draw it at 32-38px: sharp up to 3x zoom on a computer, and at the usual 1.3x on a 3x phone screen


def make_thumb(portrait):
    target = portrait.parents[1] / 'thumbs' / portrait.parent.name / f'{portrait.stem}.webp'
    target.parent.mkdir(parents=True, exist_ok=True)
    with Image.open(portrait) as image:
        small = image.resize((THUMB, THUMB), Image.Resampling.LANCZOS)
    small.filter(ImageFilter.UnsharpMask(1, 60, 0)).save(target, quality=82)  # shrinking twice looks soft; this brings back the crispness of the original on a card
    return target


if sys.argv[1:] == ['--thumbs']:
    portraits = Path(__file__).resolve().parents[1] / 'assets/portraits'
    made = [make_thumb(p) for p in sorted(portraits.glob('*/*.png')) if not (portraits / 'thumbs' / p.parent.name / f'{p.stem}.webp').exists()]
    print(f'{len(made)} card pictures made, {sum(p.stat().st_size for p in made)} bytes')
    sys.exit()

parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
parser.add_argument('source', type=Path)
parser.add_argument('target', type=Path)
args = parser.parse_args()
if args.target.exists():
    parser.error('Refusing to overwrite an existing asset; use a versioned filename')
with Image.open(args.source) as original:
    if original.mode != 'RGBA' or original.width != original.height:
        parser.error('Expected a square generated RGBA portrait')
    image = original.resize((256, 256), Image.Resampling.LANCZOS)
    if any(image.getpixel(p)[3] != 0 for p in [(0, 0), (255, 0), (0, 255), (255, 255)]):
        parser.error('Transparent corners failed; repair with image_gen before registering')
    image.save(args.target, optimize=True)
print(f'{args.target.name}: 256px RGBA, {args.target.stat().st_size} bytes; card picture {make_thumb(args.target.resolve()).stat().st_size} bytes')
