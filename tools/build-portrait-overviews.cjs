// npm exec --yes --package=sharp@0.34.5 -- node tools/build-portrait-overviews.cjs [page ...]
// Package existing card thumbnails, in the same namespace:key order as overviewCells in index.html.
const fs = require('node:fs');
const path = require('node:path');
const sharp = require(require.resolve('sharp', { paths: [process.cwd(), ...process.env.PATH.split(path.delimiter)] }));
const root = path.resolve(__dirname, '..');
const output = path.join(root, 'assets', 'portraits', 'overview');
const registry = fs.readFileSync(path.join(root, 'index.html'), 'utf8').split('const NODE_PORTRAITS = {')[1].split('\n};')[0];
const selected = process.argv.slice(2);
const groups = new Map();
for (const [, key, url] of registry.matchAll(/'([^']+)':'([^']+)'/g)) {
  const page = key.split(':')[0];
  if (page === 'yokai' || selected.length && !selected.includes(page)) continue;
  if (!groups.has(page)) groups.set(page, new Map());
  groups.get(page).set(key, url.replace('portraits/', 'portraits/thumbs/').replace('.png', '.webp'));
}
async function build() {
  fs.mkdirSync(output, {recursive:true});
  const size = 32, cols = 16;
  for (const [page, entries] of groups) {
    const cells = [];
    for (const key of [...entries.keys()].sort()) {
      const input = await sharp(path.join(root, entries.get(key))).resize(size, size).png().toBuffer();
      cells.push({input, left: cells.length % cols * size, top: Math.floor(cells.length / cols) * size});
    }
    const create = {width: cols * size, height: Math.ceil(cells.length / cols) * size, channels: 4, background:'#00000000'};
    const file = path.join(output, page+'.webp');
    const buffer = await sharp({create}).composite(cells).webp({quality:80}).toBuffer();
    if (!fs.existsSync(file) || !buffer.equals(fs.readFileSync(file))) fs.writeFileSync(file, buffer);
    console.log(page, cells.length, buffer.length);
  }
}
build();
