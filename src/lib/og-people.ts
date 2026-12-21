// Social share images (1200x630 PNG) for the SEO specialist pages: hub, the four lists and each profile.
// Same palette as og-default.png, but with people (photos, or initials when a photo is missing) instead of the agent mark.
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import type { Specialist, SpecialistList } from '../data/specialists';

const C = { navy: '#0b1533', paper: '#eef2fb', indigo: '#4338ca', mint: '#5eead4', muted: '#47506a', white: '#ffffff' };
const W = 1200, H = 630;
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const cut = (s: string, n: number) => (s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s);
const initials = (name: string) => name.split(/\s+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join('').toUpperCase();

const photoCache = new Map<string, string | null>();
async function photo(id: string): Promise<string | null> {
  if (photoCache.has(id)) return photoCache.get(id)!;
  let uri: string | null = null;
  try {
    const buf = await fs.readFile(path.join(process.cwd(), 'public/people', `${id}.webp`));
    const png = await sharp(buf).resize(240, 240, { fit: 'cover' }).png().toBuffer();
    uri = `data:image/png;base64,${png.toString('base64')}`;
  } catch { /* no photo: initials */ }
  photoCache.set(id, uri);
  return uri;
}

// A round avatar centred on (cx, cy) with radius r.
async function avatar(p: Specialist, cx: number, cy: number, r: number, key: string) {
  const img = await photo(p.id);
  const ring = `<circle cx="${cx}" cy="${cy}" r="${r + 4}" fill="none" stroke="${C.paper}" stroke-width="6"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${C.navy}" stroke-width="${Math.max(3, r / 18)}"/>`;
  if (img) {
    return `<clipPath id="c${key}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath>` +
      `<image href="${img}" x="${cx - r}" y="${cy - r}" width="${r * 2}" height="${r * 2}" clip-path="url(#c${key})" preserveAspectRatio="xMidYMid slice"/>` + ring;
  }
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${C.indigo}"/>` +
    `<text x="${cx}" y="${cy + r * 0.34}" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="${Math.round(r * 0.9)}" fill="${C.white}">${esc(initials(p.name))}</text>` + ring;
}

const badge = (n: number, cx: number, cy: number) =>
  `<circle cx="${cx}" cy="${cy}" r="22" fill="${C.mint}" stroke="${C.navy}" stroke-width="3"/>` +
  `<text x="${cx}" y="${cy + 8}" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="22" fill="${C.navy}">${n}</text>`;

// Brand line top-left: a small "people" glyph and the site name, so the card reads as people, not agents.
const brand = `<g transform="translate(80,60)">
<rect width="44" height="44" rx="11" fill="${C.mint}" stroke="${C.navy}" stroke-width="3"/>
<circle cx="22" cy="17" r="6.5" fill="${C.navy}"/><path d="M10 35c1.5-7 6.5-10 12-10s10.5 3 12 10" fill="${C.navy}"/>
<text x="60" y="31" font-family="Arial, sans-serif" font-weight="700" font-size="24" fill="${C.navy}">BestAISEOAgents.com · SEO specialists</text></g>`;

const pill = (x: number, y: number, label: string) => {
  const w = Math.round(label.length * 14.5 + 56);
  return `<rect x="${x}" y="${y}" width="${w}" height="52" rx="26" fill="${C.mint}" stroke="${C.navy}" stroke-width="3"/>` +
    `<text x="${x + w / 2}" y="${y + 35}" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="24" fill="${C.navy}">${esc(label)}</text>`;
};

const frame = (body: string) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
<rect width="${W}" height="${H}" fill="${C.paper}"/><rect x="0" y="${H - 30}" width="${W}" height="30" fill="${C.indigo}"/>${brand}${body}</svg>`;

const toPng = (svg: string) => sharp(Buffer.from(svg)).png().toBuffer();

export async function listOg(l: SpecialistList) {
  const top = l.picks.slice(0, 5);
  const r = 78, gap = 34, x0 = 80 + r;
  const faces = (await Promise.all(top.map(async (p, i) => {
    const cx = x0 + i * (r * 2 + gap);
    return (await avatar(p.person, cx, 420, r, `l${i}`)) + badge(p.rank, cx + r * 0.72, 420 - r * 0.72);
  }))).join('');
  return toPng(frame(`
<text x="80" y="200" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="72" fill="${C.navy}">${esc(l.h1)}</text>
<text x="80" y="260" font-family="Arial, sans-serif" font-size="32" fill="${C.muted}">${l.picks.length} people, ranked with the sources behind every pick</text>
${faces}`));
}

export async function hubOg(lists: SpecialistList[], people: Specialist[]) {
  // One face from the top of each list first, then fill to eight.
  const seen = new Set<string>(); const pick: Specialist[] = [];
  for (let i = 0; pick.length < 8 && i < 12; i++) for (const l of lists) {
    const p = l.picks[i]?.person; if (p && !seen.has(p.id) && pick.length < 8) { seen.add(p.id); pick.push(p); }
  }
  // Overlapping row, first face on top: draw right to left.
  const r = 70, step = 122, x0 = 80 + r;
  const faces = (await Promise.all(pick.map((p, i) => avatar(p, x0 + i * step, 430, r, `h${i}`)))).reverse().join('');
  return toPng(frame(`
<text x="80" y="200" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="76" fill="${C.navy}">Best SEO Specialists</text>
<text x="80" y="262" font-family="Arial, sans-serif" font-size="34" fill="${C.muted}">${people.length} people for B2B SaaS, ecommerce, GEO and AI SEO</text>
${faces}`));
}

export async function profileOg(p: Specialist, places: { rank: number; short: string }[]) {
  const r = 150, cx = 80 + r, cy = 345;
  const tx = cx + r + 60;
  const nameSize = p.name.length > 18 ? 54 : 64;
  const pills: string[] = []; let y = 440;
  for (const pl of places.slice(0, 2)) { pills.push(pill(tx, y, `#${pl.rank} ${pl.short}`)); y += 66; }
  return toPng(frame(`
${await avatar(p, cx, cy, r, 'p')}
<text x="${tx}" y="290" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="${nameSize}" fill="${C.navy}">${esc(cut(p.name, 26))}</text>
<text x="${tx}" y="345" font-family="Arial, sans-serif" font-size="30" fill="${C.muted}">${esc(cut(p.role, 42))}</text>
<text x="${tx}" y="390" font-family="Arial, sans-serif" font-size="26" fill="${C.indigo}">${esc(new URL(p.website).hostname.replace(/^www\./, ''))}</text>
${pills.join('')}`));
}
