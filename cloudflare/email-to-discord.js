// Cloudflare Email Worker: info@bestaiseoagents.com -> Discord (+ forward to a mailbox).
// Secrets/vars set in Cloudflare (Worker > Settings > Variables and Secrets):
//   DISCORD_WEBHOOK_URL (Secret)  - the Discord webhook
//   FORWARD_TO (Text)             - a verified Email Routing destination, e.g. your Gmail
// No dependencies: paste this file into the Cloudflare dashboard editor as-is.

function decodeQP(s) {
  return s.replace(/=\r?\n/g, '').replace(/=([0-9A-F]{2})/gi, (_, h) => String.fromCharCode(parseInt(h, 16)));
}
function decodeBody(body, headers) {
  const enc = (headers.match(/content-transfer-encoding:\s*([^\s;]+)/i) || [])[1] || '';
  try {
    if (/base64/i.test(enc)) {
      const bin = atob(body.replace(/\s+/g, ''));
      return new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0)));
    }
    if (/quoted-printable/i.test(enc)) {
      const bin = decodeQP(body);
      return new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0)));
    }
  } catch (e) {}
  return body;
}
// Find the text/plain part (or strip tags from text/html) in a raw MIME message.
function extractText(raw) {
  const split = raw.search(/\r?\n\r?\n/);
  const topHeaders = raw.slice(0, split);
  const topBody = raw.slice(split).replace(/^\r?\n\r?\n/, '');
  const boundary = (topHeaders.match(/boundary="?([^";\r\n]+)"?/i) || [])[1];
  if (!boundary) return decodeBody(topBody, topHeaders);
  let html = '';
  const parts = raw.split('--' + boundary);
  for (const part of parts) {
    const i = part.search(/\r?\n\r?\n/);
    if (i < 0) continue;
    const h = part.slice(0, i), b = part.slice(i).replace(/^\r?\n\r?\n/, '');
    const nested = (h.match(/boundary="?([^";\r\n]+)"?/i) || [])[1];
    if (nested) { const t = extractText(part.trim()); if (t) return t; continue; }
    if (/content-type:\s*text\/plain/i.test(h)) return decodeBody(b, h);
    if (!html && /content-type:\s*text\/html/i.test(h)) html = decodeBody(b, h);
  }
  return html.replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n\n').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').trim();
}
function decodeWord(s) {
  // RFC 2047 encoded headers like =?UTF-8?B?...?=
  return (s || '').replace(/=\?([^?]+)\?([BQ])\?([^?]*)\?=/gi, (_, cs, t, txt) => {
    try {
      const bin = t.toUpperCase() === 'B' ? atob(txt) : decodeQP(txt.replace(/_/g, ' '));
      return new TextDecoder(cs).decode(Uint8Array.from(bin, c => c.charCodeAt(0)));
    } catch (e) { return txt; }
  });
}
const clip = (s, n) => (s.length > n ? s.slice(0, n - 1) + '…' : s);

export default {
  async email(message, env, ctx) {
    // 1) Always keep a copy in a real inbox first, so nothing is lost if Discord fails.
    if (env.FORWARD_TO) {
      try { await message.forward(env.FORWARD_TO); } catch (e) { console.log('forward failed', e); }
    }
    // 2) Post a formatted embed to Discord.
    try {
      const raw = await new Response(message.raw).text();
      const subject = decodeWord(message.headers.get('subject')) || '(no subject)';
      const fromHeader = decodeWord(message.headers.get('from')) || message.from;
      const text = extractText(raw).replace(/\r/g, '').replace(/\n{3,}/g, '\n\n').trim();
      const payload = {
        username: 'Best AI SEO Agents',
        content: '**New email to ' + message.to + '**',
        allowed_mentions: { parse: [] },
        embeds: [{
          title: clip(subject, 250),
          color: 0x5eead4,
          description: clip(text || '(empty message)', 4000),
          fields: [
            { name: 'From', value: clip(fromHeader, 1000), inline: true },
            { name: 'To', value: clip(message.to, 1000), inline: true },
            { name: 'Size', value: Math.round(message.rawSize / 1024) + ' KB', inline: true },
          ],
          footer: { text: 'bestaiseoagents.com · inbound email' },
          timestamp: new Date().toISOString(),
        }],
      };
      const r = await fetch(env.DISCORD_WEBHOOK_URL, {
        method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload),
      });
      if (!r.ok) console.log('discord', r.status, await r.text());
    } catch (e) { console.log('discord failed', e); }
  },
};
