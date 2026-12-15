import raw from './rankings.json';
import { agentByName, agentById, type Agent } from './agents';

export type Criterion = { key: 'A' | 'B' | 'C' | 'D'; label: string; weight: number; question: string };
export type Roundup = { publisher: string; url: string; title: string };
export type Pick = {
  rank: number; name: string; mode: string; best_for: string; rationale: string; tradeoff: string; sources: string[];
  scores: Record<'A' | 'B' | 'C' | 'D', number>;
  score: number; // editorial fit out of 100: 8A + 6B + 4C + 2D
  agent: Agent;
};
export type Category = {
  id: string; slug: string; path: string; h1: string; short: string; lower: string; intro: string; buyer_test: string;
  criteria: Criterion[];
  external_comparison: string;
  roundups: Roundup[];
  picks: Pick[];
  alsoConsider: { agent: Agent; reason: string; sources: string[] }[];
};

export const methodology = raw.methodology;
export const indexTitle = raw.index_title;

const short: Record<string, string> = {
  'keyword-research': 'Keyword Research',
  'technical-audits': 'Technical Audits',
  'content-briefs': 'Content Briefs',
  'content-refreshes': 'Content Refreshes',
  'ai-search-visibility': 'AI Search Visibility',
  'local-seo': 'Local SEO',
};

// Researched products that are not in any top ten, shown unranked below the list.
const also: Record<string, { id: string; reason: string; sources: string[] }[]> = {
  'technical-audits': [
    { id: 'search-atlas-otto', reason: 'Deploys technical fixes, schema and meta tags through one script on any CMS. It deploys automatically by default, so turn on approval mode first.', sources: ['https://searchatlas.com/otto-pixel/'] },
  ],
  'content-refreshes': [
    { id: 'writesonic-action-center', reason: 'Suggests refreshes (FAQs, schema, fresher data) ranked by impact, confidence and effort, and can push changes to your CMS.', sources: ['https://writesonic.com/ai-visibility-action-center'] },
  ],
  'ai-search-visibility': [
    { id: 'writesonic-action-center', reason: 'Turns visibility gaps into a prioritised list of fixes, including outreach to sites that cite competitors.', sources: ['https://writesonic.com/ai-visibility-action-center'] },
  ],
  'local-seo': [
    { id: 'search-atlas-otto', reason: 'Also manages Google Business Profile posts, review replies and Q&A alongside on-site fixes.', sources: ['https://searchatlas.com/otto-pixel/'] },
  ],
};

const fit = (s: Pick['scores']) => 8 * s.A + 6 * s.B + 4 * s.C + 2 * s.D;

export const categories: Category[] = raw.categories.map((c) => {
  const path = c.slug;
  const id = path.replace(/^\/best-ai-seo-agents-for-|\/$/g, '');
  const picks = [...c.items].sort((a, b) => a.rank - b.rank).map((i) => {
    const agent = agentByName[i.name];
    if (!agent) throw new Error(`No agent record for "${i.name}"`);
    const scores = i.scores as Pick['scores'];
    if (fit(scores) !== i.score) throw new Error(`Score for "${i.name}" in ${id} does not match the formula`);
    return { rank: i.rank, name: i.name, mode: i.mode, best_for: i.best_for, rationale: i.rationale, tradeoff: i.tradeoff, sources: i.sources, scores, score: i.score, agent };
  });
  const alsoConsider = (also[id] ?? []).map((x) => ({ agent: agentById[x.id], reason: x.reason, sources: x.sources }));
  const label = short[id] ?? c.h1;
  const lower = label.split(' ').map((w) => (/^[A-Z]{2,}$/.test(w) ? w : w.toLowerCase())).join(' ');
  return {
    id, slug: path.replace(/\//g, ''), path, h1: c.h1, short: label, lower, intro: c.intro, buyer_test: c.buyer_test,
    criteria: c.criteria as Criterion[], external_comparison: c.external_comparison, roundups: c.roundups,
    picks, alsoConsider,
  };
});

export const placementCount = categories.reduce((n, c) => n + c.picks.length, 0);

export function placementsFor(agentId: string) {
  const out: { category: Category; pick: Pick }[] = [];
  for (const c of categories) for (const p of c.picks) if (p.agent.id === agentId) out.push({ category: c, pick: p });
  return out;
}
export function alsoFor(agentId: string) {
  return categories.filter((c) => c.alsoConsider.some((a) => a.agent.id === agentId));
}
