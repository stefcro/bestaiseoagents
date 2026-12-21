import { agents } from '../data/agents';
import { categories } from '../data/categories';
import { site } from '../data/site';
import { pairs, pairPath, rankedAgents } from '../data/compare';
import { specialists, specialistLists, specialistsPath, specialistMeta } from '../data/specialists';
export function indexableRoutes() {
  return [
    { path: '/', lastmod: site.reviewed },
    ...categories.map((c) => ({ path: c.path, lastmod: site.reviewed })),
    { path: '/agents/', lastmod: site.reviewed },
    ...agents.map((a) => ({ path: `/agents/${a.id}/`, lastmod: a.researched })),
    { path: '/compare/', lastmod: site.reviewed },
    ...pairs.map((p) => ({ path: pairPath(p), lastmod: site.reviewed })),
    ...rankedAgents.map((a) => ({ path: `/alternatives/${a.id}/`, lastmod: site.reviewed })),
    { path: specialistsPath, lastmod: specialistMeta.reviewed },
    ...specialistLists.map((l) => ({ path: l.path, lastmod: specialistMeta.reviewed })),
    ...specialists.map((s) => ({ path: `${specialistsPath}${s.id}/`, lastmod: s.researched })),
    { path: '/find-an-agent/', lastmod: site.reviewed },
    { path: '/how-we-rank/', lastmod: site.reviewed },
    { path: '/about/', lastmod: site.reviewed },
    { path: '/privacy/', lastmod: site.reviewed },
    { path: '/submit/', lastmod: site.reviewed },
    { path: '/contact/', lastmod: site.reviewed },
  ];
}
