import { site } from '../data/site';

const org = {
  '@type': 'Organization', '@id': `${site.url}/#organization`, name: site.name, url: `${site.url}/`,
  logo: `${site.url}/favicon.svg`,
};
const website = { '@type': 'WebSite', '@id': `${site.url}/#website`, name: site.name, url: `${site.url}/`, publisher: { '@id': `${site.url}/#organization` } };

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: site.url + it.path })),
  };
}
export function itemList(name: string, items: { name: string; path: string }[]) {
  return {
    '@type': 'ItemList', name,
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, url: site.url + it.path })),
  };
}
export function faqPage(faqs: { q: string; a: string }[]) {
  return { '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };
}
export function graph(...nodes: object[]) {
  return { '@context': 'https://schema.org', '@graph': [org, website, ...nodes] };
}
