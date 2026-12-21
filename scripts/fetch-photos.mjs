// Downloads each specialist's portrait (URLs in src/data/specialist-photos.json, taken from their own sites)
// into public/people/ and writes src/data/people-photos.json. Never fails the build: missing photos fall back to initials.
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const outDir = path.join(root, 'public/people');
const manifestPath = path.join(root, 'src/data/people-photos.json');
await fs.mkdir(outDir, { recursive: true });
const urls = JSON.parse(await fs.readFile(path.join(root, 'src/data/specialist-photos.json'), 'utf8'));
const manifest = {};
try { Object.assign(manifest, JSON.parse(await fs.readFile(manifestPath, 'utf8'))); } catch {}
const UA = 'Mozilla/5.0 (compatible; BestAISEOAgentsBot/1.0; photo fetch)';

async function one(id, url) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), 10000);
  try {
    const r = await fetch(url, { signal: ctl.signal, redirect: 'follow', headers: { 'user-agent': UA, accept: 'image/webp,image/png,image/jpeg,image/*' } });
    if (!r.ok) return `${id}: HTTP ${r.status}`;
    const buf = Buffer.from(await r.arrayBuffer());
    const file = `${id}.webp`;
    await sharp(buf).resize(240, 240, { fit: 'cover', position: sharp.strategy.attention }).webp({ quality: 82 }).toFile(path.join(outDir, file));
    manifest[id] = `/people/${file}`;
    return `${id}: ok`;
  } catch (e) { return `${id}: ${e.name === 'AbortError' ? 'timeout' : 'failed'}`; } finally { clearTimeout(t); }
}
const results = await Promise.all(Object.entries(urls).filter(([k]) => !k.startsWith('_')).map(([id, url]) => one(id, url)));
// Keep only entries whose file exists (an earlier run may have left one).
for (const id of Object.keys(manifest)) { try { await fs.access(path.join(root, 'public', manifest[id])); } catch { delete manifest[id]; } }
await fs.writeFile(manifestPath, JSON.stringify(manifest, null, 1));
console.log(`fetch-photos: ${Object.keys(manifest).length}/${results.length} photos\n` + results.filter((r) => !r.endsWith('ok')).join('\n'));
