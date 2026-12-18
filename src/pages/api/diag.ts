import type { APIRoute } from 'astro';
import { sendDiscord } from '../../lib/notify';
export const prerender = false;
// Temporary check: sends one test embed to Discord when called with the DIAG_TOKEN secret.
export const GET: APIRoute = async ({ url }) => {
  const token = process.env.DIAG_TOKEN || '';
  if (!token || url.searchParams.get('k') !== token) return new Response('not found', { status: 404 });
  const hasUrl = !!process.env.DISCORD_WEBHOOK_URL;
  const looksRight = /^https:\/\/(discord|discordapp)\.com\/api\/webhooks\/\d+\/[\w-]+$/.test((process.env.DISCORD_WEBHOOK_URL || '').trim());
  let ok = false, err = '';
  try { ok = await sendDiscord('Test from bestaiseoagents.com', [{ name: 'message', value: 'Discord delivery check. You can ignore this.' }], 0x4338ca, { form: 'diag' }); }
  catch (e) { err = String(e); }
  return new Response(JSON.stringify({ hasUrl, looksRight, ok, err }), { headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
};
