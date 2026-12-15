import { site } from '../data/site';
import { categories } from '../data/categories';
import { agents } from '../data/agents';
import { pricingSummary } from '../data/pricing';
export const GET = () => {
  const lines = [
    `# ${site.name}`, '',
    `> Top 10 AI SEO agents and tools for each of six tasks, scored for editorial fit out of 100 (8A + 6B + 4C + 2D on four task-specific criteria). Scores are local to each task and never averaged. Reviewed ${site.reviewed}; next review ${site.nextReview}.`, '',
    `Method: ${site.method}`, `Disclosure: ${site.disclosure}`, '',
    '## Key pages', `- [How we score](${site.url}/how-we-rank/)`, `- [All agents](${site.url}/agents/)`, `- [Dataset (JSON)](${site.url}/data/agents.json)`, '',
    '## Rankings by task',
    ...categories.map((c) => `- [${c.h1}](${site.url}${c.path}): ${c.picks.map((p) => `#${p.rank} ${p.name} ${p.score}/100 (${p.best_for})`).join('; ')}`), '',
    '## Agents',
    ...agents.map((a) => `- [${a.name}](${site.url}/agents/${a.id}/): ${a.vendor}. Mode: ${a.mode}. Best for: ${a.bestFor}. Pricing: ${pricingSummary(a.id)}`),
  ];
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
