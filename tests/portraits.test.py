"""Validate the actual portrait assets registered in index.html (Pillow)."""
import hashlib
from pathlib import Path
import re
from PIL import Image, ImageChops, ImageStat

root = Path(__file__).resolve().parents[1]
source = (root / 'index.html').read_text(encoding='utf-8')
registry = re.search(r'const NODE_PORTRAITS = \{([\s\S]*?)\n\};', source).group(1)
entries = re.findall(r"'([^']+)':'([^']+)'", registry)
assert len({key for key, _ in entries}) == len(entries), 'Duplicate portrait keys'
japanese_defs = re.search(r'const JP_NODE_DEFS = \[([\s\S]*?)\n\];', source).group(1)
japanese_ids = set(re.findall(r'\["([^"]+)"', japanese_defs))
yokai_defs = re.search(r'const YOKAI_DEFS = \[([\s\S]*?)\n\];', source).group(1)
yokai_ids = set(re.findall(r'\["([^"]+)"', yokai_defs))
greek_defs = re.search(r'const GR_NODE_DEFS = \[([\s\S]*?)\n\];', source).group(1)
greek_ids = set(re.findall(r'\["([^"]+)"', greek_defs))
meso_defs = re.search(r'const MP_NODE_DEFS = \[([\s\S]*?)\n\];', source).group(1)
meso_ids = set(re.findall(r'\["([^"]+)"', meso_defs))
assert japanese_ids == {key[6:] for key, _ in entries if key.startswith('japan:')}, 'Japanese nodes missing portraits'
assert yokai_ids == {key[6:] for key, _ in entries if key.startswith('yokai:')}, 'Yokai nodes missing portraits'
assert greek_ids == {key[6:] for key, _ in entries if key.startswith('greek:')}, 'Greek nodes missing portraits'
assert meso_ids == {key[12:] for key, _ in entries if key.startswith('mesopotamia:')}, 'Mesopotamian nodes missing portraits'
hashes = {}
for key, relative in entries:
    if key.startswith('japan:'):
        assert key[6:] in japanese_ids, (key, 'Unknown Japanese node')
    if key.startswith('yokai:'):
        assert key[6:] in yokai_ids, (key, 'Unknown yokai node')
    if key.startswith('greek:'):
        assert key[6:] in greek_ids, (key, 'Unknown Greek node')
    if key.startswith('mesopotamia:'):
        assert key[12:] in meso_ids, (key, 'Unknown Mesopotamian node')
    path = root / relative
    assert path.is_file(), (key, 'Missing file', relative)
    with Image.open(path) as image:
        assert image.size == (256, 256), (key, image.size)
        assert image.mode == 'RGBA', (key, image.mode)
        alpha = image.getchannel('A')
        assert all(alpha.getpixel(p) == 0 for p in [(0, 0), (255, 0), (0, 255), (255, 255)]), (key, 'Opaque corners')
        assert alpha.getextrema() == (0, 255), (key, 'Missing alpha range')
        assert sum(alpha.histogram()[128:]) > 256 * 256 // 4, (key, 'Empty image')
    digest = hashlib.sha256(path.read_bytes()).hexdigest()
    assert digest not in hashes, (key, 'Shared portrait with', hashes.get(digest))
    hashes[digest] = key
    assert path.stat().st_size < 300_000, (key, 'Oversized node asset')
    thumb = root / relative.replace('portraits/', 'portraits/thumbs/').replace('.png', '.webp')
    assert thumb.is_file(), (key, 'Missing card picture; run: python tools/prepare-portrait.py --thumbs')
    assert thumb.stat().st_size < 20_000, (key, 'Oversized card picture')
    with Image.open(path) as image, Image.open(thumb) as small:
        assert (small.size, small.mode) == ((128, 128), 'RGBA'), (key, 'Card picture', small.size, small.mode)
        gap = ImageStat.Stat(ImageChops.difference(image.resize((16, 16)), small.resize((16, 16)))).mean
        assert sum(gap) / 4 < 8, (key, 'Card picture shows something else', gap)  # its own original stays below 4, any other is above 12
counts = {}
for namespace in sorted({key.split(':')[0] for key, _ in entries}):
    registered = {relative for _, relative in entries if relative.startswith(f'assets/portraits/{namespace}/')}
    actual = {p.relative_to(root).as_posix() for p in (root / f'assets/portraits/{namespace}').glob('*.png')}
    assert registered == actual, (f'Unregistered or missing {namespace} portraits', registered ^ actual)
    spare = {p.stem for p in (root / f'assets/portraits/thumbs/{namespace}').glob('*')} - {Path(relative).stem for relative in registered}
    assert not spare, (f'Card pictures without a {namespace} portrait', spare)
    counts[namespace] = len(registered)
    if namespace == 'yokai':
        continue  # This page uses a lazy grid rather than a zoomable family tree.
    urls = dict(entries)
    keys = sorted(key for key in urls if key.startswith(namespace + ':'))
    with Image.open(root / 'assets' / 'portraits' / 'overview' / (namespace + '.webp')) as sheet:
        assert sheet.size == (512, 32 * ((len(keys) + 15) // 16)), (namespace, 'Stale overview')
        for pos, key in enumerate(keys):
            x, y = 32 * (pos % 16), 32 * (pos // 16)
            cell = sheet.crop((x, y, x+32, y+32)).resize((12, 12))
            with Image.open(root / urls[key].replace('portraits/', 'portraits/thumbs/').replace('.png', '.webp')) as small:
                # Compare visible colors. Fully transparent edge pixels carry arbitrary RGB.
                gap = ImageStat.Stat(ImageChops.difference(small.resize(cell.size).convert('RGBa'), cell.convert('RGBa'))).mean
                assert sum(gap)/4 < 8, (key, 'Wrong overview cell', gap)
print(f'Validated {len(counts)} portrait sets including {len(counts)-1} graph overviews')
print(f"Portraits OK: {len(entries)} total, {counts['japan']} Japanese, {counts['yokai']} yokai, {counts['greek']} Greek, {counts['mesopotamia']} Mesopotamian; unique RGBA assets, 256px, transparent corners, each with a 128px card picture")
