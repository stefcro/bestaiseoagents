import { site } from '../../data/site';
import { agents } from '../../data/agents';
import { placementsFor } from '../../data/categories';
import { sourceById } from '../../data/sources';
export const GET = () => new Response(JSON.stringify({
  name: `${site.name} dataset`, reviewed: site.reviewed, license: 'CC BY 4.0: cite Best AI SEO Agents with a link.',
  disclosure: site.disclosure,
  agents: agents.map((a) => ({
    id: a.id, name: a.name, vendor: a.vendor, website: a.website, mode: a.mode, bestFor: a.bestFor,
    url: `${site.url}/agents/${a.id}/`, pricing: a.pricing.text,
    rankings: placementsFor(a.id).map((p) => ({ task: p.category.id, rank: p.pick.rank, bestFor: p.pick.best_for })),
    sources: [...new Set([a.pricing, ...a.capabilities, ...a.controls, ...a.requirements].flatMap((f) => f.sources))].map((id) => sourceById[id].url),
    researched: a.researched,
  })),
}, null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
