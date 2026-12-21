// Share images for the SEO specialist pages, rendered at build time: /og/seo-specialists.png,
// /og/<list-slug>.png and /og/seo-specialists/<id>.png.
import type { APIRoute } from 'astro';
import { specialists, specialistLists, listingsFor } from '../../data/specialists';
import { hubOg, listOg, profileOg } from '../../lib/og-people';

export function getStaticPaths() {
  return [
    { params: { img: 'seo-specialists' }, props: { kind: 'hub' } },
    ...specialistLists.map((l) => ({ params: { img: l.slug }, props: { kind: 'list', id: l.id } })),
    ...specialists.map((s) => ({ params: { img: `seo-specialists/${s.id}` }, props: { kind: 'person', id: s.id } })),
  ];
}

export const GET: APIRoute = async ({ props }) => {
  const { kind, id } = props as { kind: string; id?: string };
  let png: Buffer;
  if (kind === 'hub') png = await hubOg(specialistLists, specialists);
  else if (kind === 'list') png = await listOg(specialistLists.find((l) => l.id === id)!);
  else {
    const s = specialists.find((x) => x.id === id)!;
    png = await profileOg(s, listingsFor(s.id).map((p) => ({ rank: p.pick.rank, short: p.list.short })).sort((a, b) => a.rank - b.rank));
  }
  return new Response(new Uint8Array(png), { headers: { 'content-type': 'image/png' } });
};
