import { site } from '../data/site';
import { categories } from '../data/categories';
import { agents } from '../data/agents';
import { pricingSummary } from '../data/pricing';
import { pairs, pairPath, rankedAgents, alternativesFor } from '../data/compare';
import { specialists, specialistLists, specialistsPath, specialistMeta } from '../data/specialists';
export const GET = () => {
  const lines = [
    `# ${site.name}`, '',
    `> Top 10 AI SEO agents and tools for each of six tasks, scored for editorial fit out of 100 (8A + 6B + 4C + 2D on four task-specific criteria). Scores are local to each task and never averaged. Reviewed ${site.reviewed}; next review ${site.nextReview}.`, '',
    `Method: ${site.method}`, `Disclosure: ${site.disclosure}`, '',
    '## Key pages', `- [How we score](${site.url}/how-we-rank/)`, `- [All agents](${site.url}/agents/)`, `- [Dataset (JSON)](${site.url}/data/agents.json)`, `- [Compare agents head to head](${site.url}/compare/)`, `- [Agent finder: pick by task, setup and budget](${site.url}/find-an-agent/)`, '',
    '## Rankings by task',
    ...categories.map((c) => `- [${c.h1}](${site.url}${c.path}): ${c.picks.map((p) => `#${p.rank} ${p.name} ${p.score}/100 (${p.best_for})`).join('; ')}`), '',
    '## SEO specialists (people)',
    `Editorial picks, no scores. ${specialistMeta.disclosure}`,
    `- [All SEO specialists](${site.url}${specialistsPath})`,
    ...specialistLists.map((l) => `- [${l.h1}](${site.url}${l.path}): ${l.picks.map((p) => `#${p.rank} ${p.person.name} (${p.best_for})`).join('; ')}`), '',
    '## Specialist profiles',
    ...specialists.map((s) => `- [${s.name}](${site.url}${specialistsPath}${s.id}/): ${s.role}. ${s.knownFor}. Site: ${s.website}`), '',
    '## Agents',
    ...agents.map((a) => `- [${a.name}](${site.url}/agents/${a.id}/): ${a.vendor}. Mode: ${a.mode}. Best for: ${a.bestFor}. Pricing: ${pricingSummary(a.id)}`), '',
    '## Head-to-head comparisons',
    ...pairs.map((p) => `- [${p.a.name} vs ${p.b.name}](${site.url}${pairPath(p)}): ${p.shared.map((s) => `${s.category.short} ${s.a.score} vs ${s.b.score}/100`).join('; ')}`), '',
    '## Alternatives',
    ...rankedAgents.map((a) => { const g = alternativesFor(a.id)[0]; return `- [${a.name} alternatives](${site.url}/alternatives/${a.id}/): for ${g.category.lower}, ${g.others.slice(0, 3).map((o) => `${o.name} ${o.score}/100`).join(', ')}`; }),
  ];
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
