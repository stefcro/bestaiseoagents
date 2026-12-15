// Comparison, alternatives and picker data, derived only from the rankings,
// agent profiles and pricing pages. Nothing here adds a new claim.
import { categories, placementsFor, type Category, type Pick } from './categories';
import { agents, agentById, type Agent } from './agents';
import { pricingFor, pricingSummary } from './pricing';

export type Placement = { category: Category; pick: Pick };

// Pairs: products that both sit in the top 5 of the same task.
export const PAIR_DEPTH = 5;
export type Pair = { slug: string; a: Agent; b: Agent; shared: { category: Category; a: Pick; b: Pick }[] };

const pairMap = new Map<string, Pair>();
for (const c of categories) {
  const top: Pick[] = [];
  for (const p of c.picks) if (!top.some((t) => t.agent.id === p.agent.id)) top.push(p);
  const head = top.slice(0, PAIR_DEPTH);
  for (let i = 0; i < head.length; i++) {
    for (let j = i + 1; j < head.length; j++) {
      const [x, y] = [head[i], head[j]];
      const key = [x.agent.id, y.agent.id].sort().join('|');
      if (!pairMap.has(key)) {
        // First listed = higher ranked in the first task where they meet.
        pairMap.set(key, { slug: `${x.agent.id}-vs-${y.agent.id}`, a: x.agent, b: y.agent, shared: [] });
      }
    }
  }
}
// Fill every task the two products share (in any position, top 10).
for (const pair of pairMap.values()) {
  for (const c of categories) {
    const pa = c.picks.find((p) => p.agent.id === pair.a.id);
    const pb = c.picks.find((p) => p.agent.id === pair.b.id);
    if (pa && pb) pair.shared.push({ category: c, a: pa, b: pb });
  }
}
export const pairs: Pair[] = [...pairMap.values()];
export const pairBySlug = Object.fromEntries(pairs.map((p) => [p.slug, p]));
export const pairsFor = (agentId: string) => pairs.filter((p) => p.a.id === agentId || p.b.id === agentId);
export const pairPath = (p: Pair) => `/compare/${p.slug}/`;
export function pairBetween(x: string, y: string) {
  return pairs.find((p) => (p.a.id === x && p.b.id === y) || (p.a.id === y && p.b.id === x));
}

// Alternatives: every ranked product gets a page.
export const rankedAgents: Agent[] = agents.filter((a) => placementsFor(a.id).length > 0);
export function alternativesFor(agentId: string) {
  return placementsFor(agentId)
    .sort((x, y) => y.pick.score - x.pick.score)
    .map(({ category, pick }) => ({
      category,
      self: pick,
      others: category.picks.filter((p) => p.agent.id !== agentId),
    }));
}

// Picker: a monthly figure only when the vendor's lowest published price is per month or per year.
export function monthlyFrom(agentId: string): { amount: number; currency: string } | null {
  const from = pricingFor(agentId)?.from;
  if (!from) return null;
  const m = from.match(/([$€£])\s?([\d,]+(?:\.\d+)?)\s*\/\s*(?:[a-z]+\/)?(month|year)/i);
  if (!m) return null;
  const n = parseFloat(m[2].replace(/,/g, ''));
  return { amount: m[3].toLowerCase() === 'year' ? Math.round((n / 12) * 100) / 100 : n, currency: m[1] };
}

export type PickerRow = {
  id: string; name: string; task: string; rank: number; score: number; mode: string; best_for: string;
  price: string; monthly: number | null; trial: boolean; path: string;
};
export const pickerRows: PickerRow[] = categories.flatMap((c) =>
  c.picks.map((p) => {
    const mo = monthlyFrom(p.agent.id);
    return {
      id: p.agent.id, name: p.name, task: c.id, rank: p.rank, score: p.score, mode: p.mode, best_for: p.best_for,
      price: pricingSummary(p.agent.id), monthly: mo ? mo.amount : null, trial: !!pricingFor(p.agent.id)?.trial,
      path: `/agents/${p.agent.id}/`,
    };
  }),
);

// Setup groups for the picker, mapped from the ranking modes.
export const setupGroups: { id: string; label: string; help: string; modes: string[] }[] = [
  { id: 'in-tool', label: 'Inside one tool', help: 'Built-in assistants and AI-assisted tools. No extra AI assistant needed.', modes: ['Built-in assistant', 'AI-assisted tool'] },
  { id: 'connected', label: 'From my AI assistant (MCP)', help: 'Connected workflows: you ask your own AI assistant, which uses the tool.', modes: ['Connected workflow'] },
  { id: 'agent', label: 'An agent that runs tasks', help: 'Configurable agents, workflows and automations, including approval and deployment flows.', modes: ['Configurable agent', 'Configurable workflow', 'Configurable automation', 'Approval workflow', 'Autonomous deployment', 'Vendor beta'] },
  { id: 'dev', label: 'Developer setup', help: 'APIs or workflows that need developer time.', modes: ['Developer workflow'] },
];

export { agentById };
