export const site = {
  name: 'Best AI SEO Agents',
  brand: 'AI SEO Agent Index',
  url: 'https://bestaiseoagents.com',
  year: 2027,
  reviewed: '2026-12-15',
  nextReview: '2027-03-15',
  researchDesk: 'Best AI SEO Agents research desk',
  // Placeholders until the owner confirms them (see docs/intake.md).
  publisher: 'Best AI SEO Agents',
  contactEmail: '',
  disclosure:
    'These are editorial fit scores based on vendor documentation and a comparison with published roundups. We did not test these products hands-on. Scores do not measure traffic gains, customer ratings or market consensus.',
  method:
    'Each product gets 0 to 5 on four task-specific criteria, weighted 40%, 30%, 20% and 10% into an editorial fit score out of 100. Scores apply to one task only. A connected workflow requires a separate AI assistant; MCP (Model Context Protocol) lets the assistant use the named tool.',
};

export const nav = [
  { href: '/agents/', label: 'All agents' },
  { href: '/#tasks', label: 'Rankings by task' },
  { href: '/compare/', label: 'Compare' },
  { href: '/find-an-agent/', label: 'Find an agent' },
  { href: '/how-we-rank/', label: 'How we score' },
  { href: '/about/', label: 'About' },
];

export function fmtDate(iso: string) {
  return new Date(iso + 'T00:00:00Z').toLocaleDateString('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  });
}

/** Trim to a word boundary for meta descriptions. */
export function clip(s: string, max = 158) {
  if (s.length <= max) return s;
  const cut = s.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:.\s]+$/, '') + '…';
}

/** Lower-case a label but keep acronyms such as AI, SEO, CMS. */
export const lc = (s: string) => s.split(' ').map((w) => (/^[A-Z]{2,}/.test(w) ? w : w.toLowerCase())).join(' ');
