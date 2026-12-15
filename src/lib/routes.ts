import { agents } from '../data/agents';
import { categories } from '../data/categories';
import { site } from '../data/site';
export function indexableRoutes() {
  return [
    { path: '/', lastmod: site.reviewed },
    ...categories.map((c) => ({ path: c.path, lastmod: site.reviewed })),
    { path: '/agents/', lastmod: site.reviewed },
    ...agents.map((a) => ({ path: `/agents/${a.id}/`, lastmod: a.researched })),
    { path: '/how-we-rank/', lastmod: site.reviewed },
    { path: '/about/', lastmod: site.reviewed },
    { path: '/privacy/', lastmod: site.reviewed },
    { path: '/submit/', lastmod: site.reviewed },
    { path: '/contact/', lastmod: site.reviewed },
  ];
}
