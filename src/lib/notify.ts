// Delivers form submissions to Discord and/or email (Resend).
// Secrets live only in Vercel environment variables:
// DISCORD_WEBHOOK_URL, RESEND_API_KEY, SUBMIT_TO_EMAIL, SUBMIT_FROM_EMAIL
type Field = { name: string; value: string };
const env = (k: string) => (typeof process !== 'undefined' ? process.env[k] : undefined) || '';

const ALLOWED_HOSTS = [/^bestaiseoagents\.com$/, /^www\.bestaiseoagents\.com$/, /\.vercel\.app$/, /^localhost(:\d+)?$/];
export function sameSite(request: Request) {
  const origin = request.headers.get('origin') || request.headers.get('referer');
  if (!origin) return false;
  try { const h = new URL(origin).host; return ALLOWED_HOSTS.some((r) => r.test(h)); } catch { return false; }
}

const hits = new Map<string, number[]>();
export function rateLimited(ip: string, max = 5, windowMs = 10 * 60 * 1000) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < windowMs);
  list.push(now); hits.set(ip, list);
  return list.length > max;
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));

const LABELS: Record<string, string> = {
  name: 'Agent / product', website: 'Website', task: 'Main task', mode: 'How it works', pricing: 'Pricing',
  controls: 'Review controls', evidence: 'Documentation links', contact_name: 'Contact name', email: 'Email',
  role: 'Role', need: 'Needs help with', topic: 'Topic', about: 'About', message: 'Message',
};
const SHORT = new Set(['need', 'task', 'mode', 'contact_name', 'email', 'role', 'topic', 'pricing']);
const label = (k: string) => LABELS[k] || k.replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase());

export async function sendDiscord(title: string, fields: Field[], color: number, meta: { form: string; page?: string }) {
  const url = env('DISCORD_WEBHOOK_URL');
  if (!url) { console.error('discord: DISCORD_WEBHOOK_URL is not set'); return false; }
  const site = fields.find((f) => f.name === 'website')?.value;
  const embed = {
    title: title.slice(0, 256),
    ...(site && /^https?:\/\//.test(site) ? { url: site } : {}),
    color,
    fields: fields.slice(0, 25).map((f) => ({
      name: label(f.name).slice(0, 256),
      value: (f.name === 'email' ? f.value : f.value || '—').slice(0, 1024),
      inline: SHORT.has(f.name) && f.value.length < 60,
    })),
    footer: { text: `bestaiseoagents.com · ${meta.form}${meta.page ? ` · from ${meta.page}` : ''}`.slice(0, 2048) },
    timestamp: new Date().toISOString(),
  };
  const res = await fetch(url, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: 'Best AI SEO Agents', content: `**${title}**`.slice(0, 2000), embeds: [embed], allowed_mentions: { parse: [] } }),
  });
  if (!res.ok) console.error('discord: webhook returned', res.status, (await res.text()).slice(0, 300));
  else console.log('discord: delivered', res.status);
  return res.ok;
}

async function sendEmail(subject: string, fields: Field[], replyTo?: string) {
  const key = env('RESEND_API_KEY'), to = env('SUBMIT_TO_EMAIL'), from = env('SUBMIT_FROM_EMAIL');
  if (!key || !to || !from) return false;
  const html = `<h2>${esc(subject)}</h2><table cellpadding="6" border="1" style="border-collapse:collapse">${fields.map((f) => `<tr><th align="left">${esc(f.name)}</th><td>${esc(f.value).replace(/\n/g, '<br>')}</td></tr>`).join('')}</table>`;
  const text = fields.map((f) => `${f.name}: ${f.value}`).join('\n');
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST', headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from, to: to.split(',').map((s) => s.trim()), subject, html, text, ...(replyTo ? { reply_to: replyTo } : {}) }),
  });
  if (res.ok) console.log('email: delivered', res.status);
  if (!res.ok) console.error('email: resend returned', res.status, (await res.text()).slice(0, 300));
  return res.ok;
}

export async function notifyAll(subject: string, fields: Field[], color: number, replyTo?: string, meta: { form: string; page?: string } = { form: 'form' }) {
  const results = await Promise.allSettled([sendDiscord(subject, fields, color, meta), sendEmail(subject, fields.map((f) => ({ name: label(f.name), value: f.value })), replyTo)]);
  results.forEach((r, i) => { if (r.status === 'rejected') console.error(i ? 'email' : 'discord', 'failed:', String(r.reason)); });
  return results.some((r) => r.status === 'fulfilled' && r.value === true);
}

export async function handleForm(
  request: Request, clientAddress: string,
  spec: { required: string[]; limits: Record<string, number>; subject: (d: Record<string, string>) => string; color: number; consentNotice?: boolean },
) {
  const wantsJson = (request.headers.get('accept') || '').includes('application/json');
  const reply = (status: number, body: Record<string, unknown>) =>
    wantsJson ? new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })
      : new Response(null, { status: 303, headers: { Location: body.ok ? '/thanks/' : '/contact/?error=1' } });

  if (!sameSite(request)) return reply(403, { ok: false, error: 'Please submit the form from our website.' });
  if (rateLimited(clientAddress || 'unknown')) return reply(429, { ok: false, error: 'Too many submissions. Please try again later.' });
  const form = await request.formData();
  if (String(form.get('company_url') || '')) return reply(200, { ok: true }); // honeypot
  const d: Record<string, string> = {};
  for (const [k, max] of Object.entries(spec.limits)) {
    const v = String(form.get(k) || '').trim();
    if (v.length > max) return reply(400, { ok: false, error: `The field "${k}" is too long.`, field: k });
    d[k] = v;
  }
  for (const k of spec.required) if (!d[k]) return reply(400, { ok: false, error: 'Please fill in every required field.', field: k });
  // consentNotice: the form shows a privacy notice next to the button instead of a checkbox.
  if (!spec.consentNotice && !form.get('consent')) return reply(400, { ok: false, error: 'Please tick the consent box.', field: 'consent' });
  if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) return reply(400, { ok: false, error: 'Please enter a valid email.', field: 'email' });
  const fields = Object.entries(d).filter(([, v]) => v).map(([name, value]) => ({ name, value }));
  let page = '';
  try { page = new URL(request.headers.get('referer') || '').pathname; } catch {}
  const ok = await notifyAll(spec.subject(d), fields, spec.color, d.email, { form: new URL(request.url).pathname.replace(/^\/api\/|\/$/g, ''), page });
  return ok ? reply(200, { ok: true }) : reply(502, { ok: false, error: 'We could not deliver your message. Please try again shortly.' });
}
