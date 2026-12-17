import type { APIRoute } from 'astro';
export const prerender = false;
// Countries where analytics needs opt-in consent before tracking: EU 27, EEA (IS, LI, NO), UK, Switzerland.
const OPT_IN = new Set(('AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE ' +
  'IS LI NO GB CH GG JE IM GI').split(' '));
export const GET: APIRoute = ({ request }) => {
  const country = (request.headers.get('x-vercel-ip-country') || '').toUpperCase();
  // Unknown country: treat as opt-in (the safe default).
  const optIn = !country || OPT_IN.has(country);
  return new Response(JSON.stringify({ country, optIn }), {
    headers: { 'content-type': 'application/json', 'cache-control': 'private, no-store' },
  });
};
