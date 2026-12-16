// Writes src/config/image-hashes.json: the md5 (first 12 digits) of every bundled
// picture that also exists in the admin (alstar-backend). The API sends the md5 of its
// pictures, so the site can tell "same picture" (shown from our responsive copies) from
// "replaced in the admin" (shown from the API). Runs before every build.
import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(await readFile(path.join(root, 'src/config/image-manifest.json'), 'utf8'));
const hash = async (file) => createHash('md5').update(await readFile(path.join(root, 'public', file))).digest('hex').slice(0, 12);

const hashes = {};
for (const [name, { widths }] of Object.entries(manifest)) {
  if (/^(product|gallery|shot|article|tech|cert)-/.test(name)) hashes[name] = await hash(`images/${name}-${widths.at(-1)}.webp`);
}
for (const file of (await readdir(path.join(root, 'public/colours'))).sort()) {
  if (file.endsWith('.webp')) hashes[`colours/${file.slice(0, -5)}`] = await hash(`colours/${file}`);
}
await writeFile(path.join(root, 'src/config/image-hashes.json'), JSON.stringify(hashes, null, 1) + '\n');
console.log(`image-hashes.json: ${Object.keys(hashes).length} images`);
