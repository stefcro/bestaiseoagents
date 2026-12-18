import type { APIRoute } from 'astro';
import { sendDiscord, notifyAll } from '../../lib/notify';
export const prerender = false;
// Temporary check: sends one test embed to Discord when called with the DIAG_TOKEN secret.
export const GET: APIRoute = async ({ url }) => {
  const token = process.env.DIAG_TOKEN || '';
  if (!token || url.searchParams.get('k') !== token) return new Response('not found', { status: 404 });
  const hasUrl = !!process.env.DISCORD_WEBHOOK_URL;
  const looksRight = /^https:\/\/(discord|discordapp)\.com\/api\/webhooks\/\d+\/[\w-]+$/.test((process.env.DISCORD_WEBHOOK_URL || '').trim());
  let ok = false, err = '';
  if (url.searchParams.get('full') === '1') {
    // Same delivery path as the Submit/Contact forms: Discord embed + email.
    const fields = [{ name: 'contact_name', value: 'Claude (test)' }, { name: 'topic', value: 'test' }, { name: 'message', value: 'End-to-end form delivery test: Discord + email. You can ignore this.' }];
    try { ok = await notifyAll('Contact (test): form delivery check', fields, 0x5eead4, undefined, { form: 'contact', page: '/contact/' }); } catch (e) { err = String(e); }
    return new Response(JSON.stringify({ full: true, ok, err }), { headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
  }
  try { ok = await sendDiscord('Test from bestaiseoagents.com', [{ name: 'message', value: 'Discord delivery check. You can ignore this.' }], 0x4338ca, { form: 'diag' }); }
  catch (e) { err = String(e); }
  return new Response(JSON.stringify({ hasUrl, looksRight, ok, err }), { headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
};
