// SEO specialists: people, not products. One record per person.
// Every fact points to a source id in sources.ts. Claims a person makes about their own results are marked 'self-reported'.
// The ranked order lives in specialist-rankings.json (Stef's file); this file holds only sourced facts.
import raw from './specialist-rankings.json';

export type PersonFact = { text: string; sources: string[]; status?: 'self-reported' };
export type Specialist = {
  id: string;
  name: string;
  website: string;
  role: string; // current role or company, as the sources state it
  knownFor: string; // our one-line summary, max ~90 chars
  facts: PersonFact[];
  editor?: boolean; // runs this site: disclosed wherever the person is listed
  researched: string;
};

const R = '2026-12-21';

export const specialists: Specialist[] = [
  {
    id: 'stefan-tasevski', name: 'Stefan Tasevski', website: 'https://stefantasevski.com/', editor: true,
    role: 'SEO / GEO Lead, Socially Powerful',
    knownFor: 'SEO and AI search visibility across B2B lead generation and ecommerce',
    facts: [
      { text: 'Leads SEO and AI search visibility for global brands at Socially Powerful, a social-first creative agency, since June 2026.', sources: ['stefan-home'] },
      { text: 'Lists 10+ years in SEO, 4+ teams led and 50+ independent SEO projects delivered since 2015.', sources: ['stefan-home'], status: 'self-reported' },
      { text: 'Past roles include FieldRoutes (ServiceTitan), HUEMOR, Wavesy and Director of Inbound Marketing at Devine Solutions Group.', sources: ['stefan-home'] },
      { text: 'Reports +65% qualified B2B leads in 12 months for a client.', sources: ['stefan-home'], status: 'self-reported' },
      { text: 'Tyres Online case study reports a #1 ranking for “tyres online”; a second case study covers a German ecommerce store.', sources: ['stefan-tyres', 'stefan-home'], status: 'self-reported' },
      { text: 'Services cover GEO and LLM visibility, technical SEO, content, link building and ecommerce (Shopify, Google Shopping). Publishes a free AI visibility tool and a study of nofollow backlinks and AI search visibility.', sources: ['stefan-home'] },
    ],
    researched: R,
  },
  {
    id: 'kevin-indig', name: 'Kevin Indig', website: 'https://www.kevin-indig.com/',
    role: 'Growth advisor; author of Growth Memo',
    knownFor: 'Original research on AI search and organic growth for tech companies',
    facts: [
      { text: 'Writes the Growth Memo newsletter and publishes original research on search and AI.', sources: ['birkett-consultants'] },
      { text: 'Previously worked in-house at Atlassian, G2 and Shopify.', sources: ['birkett-consultants'] },
      { text: 'Siege Media lists Ramp, Reddit, Dropbox, Hims, Nextdoor and Snapchat among companies he works with or advises.', sources: ['siege-consultants'] },
      { text: 'First of 25 in Ahrefs’ count of original AI search studies (Nov 2026), for work on LLM citation drivers and how people use AI Overviews and AI Mode.', sources: ['ahrefs-geo-experts'] },
    ],
    researched: R,
  },
  {
    id: 'eli-schwartz', name: 'Eli Schwartz', website: 'https://www.elischwartz.co/',
    role: 'Product-led SEO advisor; author of Product-Led SEO',
    knownFor: 'Product-led SEO strategy for SaaS and marketplace growth',
    facts: [
      { text: 'Author of Product-Led SEO. Previously led SEO at SurveyMonkey.', sources: ['birkett-consultants'] },
      { text: 'Past clients include Quora, WordPress, Shutterstock and Zendesk; Siege Media adds Tinder and Coinbase.', sources: ['birkett-consultants', 'siege-consultants'] },
      { text: 'Conductor lists him among AI search and AEO experts, for framing SEO as long-term distribution rather than short-term attribution.', sources: ['conductor-aeo'] },
    ],
    researched: R,
  },
  {
    id: 'gaetano-dinardi', name: 'Gaetano DiNardi', website: 'https://officialgaetano.com/',
    role: 'B2B SaaS growth and SEO advisor',
    knownFor: 'Organic growth in crowded B2B software categories',
    facts: [
      { text: '10+ years in B2B marketing; has helped over 50 SaaS companies, in categories such as VoIP, employee monitoring and LMS software.', sources: ['birkett-consultants'] },
      { text: 'Siege Media lists Semrush, Demandbase, Gong, Kustomer and Aura among companies he advises.', sources: ['siege-consultants'] },
    ],
    researched: R,
  },
  {
    id: 'alex-birkett', name: 'Alex Birkett', website: 'https://www.alexbirkett.com/',
    role: 'Omniscient Digital',
    knownFor: 'B2B SaaS organic growth tied to pipeline, now focused on AI search',
    facts: [
      { text: 'Focuses on B2B SaaS and enterprise organic growth, with a current focus on AI search and GEO. Previously worked on growth at HubSpot and Workato.', sources: ['birkett-consultants'], status: 'self-reported' },
      { text: 'NoGood lists him for tying AEO to pipeline and revenue, for GEO tool reviews and for coining “negative AEO”.', sources: ['nogood-geo'] },
    ],
    researched: R,
  },
  {
    id: 'taylor-scher', name: 'Taylor Scher', website: 'https://www.taylorscherseo.com/',
    role: 'B2B SaaS SEO consultant',
    knownFor: 'Fractional SEO and content for B2B SaaS demand',
    facts: [
      { text: 'Offers SEO consulting, fractional SEO, content creation, and content plus digital PR for B2B SaaS.', sources: ['birkett-consultants'] },
      { text: 'Cites a 333% increase in demos for a legal tech brand over three months.', sources: ['birkett-consultants'], status: 'self-reported' },
    ],
    researched: R,
  },
  {
    id: 'john-henry-scherck', name: 'John-Henry Scherck', website: 'https://jhtscherck.com/',
    role: 'B2B and SaaS SEO consultant',
    knownFor: 'B2B SaaS SEO and content programmes',
    facts: [{ text: 'Siege Media lists his specialties as B2B and SaaS SEO and content.', sources: ['siege-consultants'] }],
    researched: R,
  },
  {
    id: 'matt-bowers', name: 'Matt Bowers', website: 'https://mattb.rs/',
    role: 'SEO and growth consultant',
    knownFor: 'In-house SaaS SEO experience applied to startups and LLM search',
    facts: [{ text: 'Former SEO lead at Zillow and Zapier. Siege Media lists his specialties as growth, LLM search and startups.', sources: ['siege-consultants'] }],
    researched: R,
  },
  {
    id: 'andrew-shotland', name: 'Andrew Shotland', website: 'https://www.localseoguide.com/',
    role: 'Local SEO Guide',
    knownFor: 'Local and technical SEO, including for B2B SaaS',
    facts: [{ text: 'Siege Media lists local and technical SEO and B2B SaaS among his specialties, with clients including PetSmart, The Home Depot and Square.', sources: ['siege-consultants'] }],
    researched: R,
  },
  {
    id: 'tom-critchlow', name: 'Tom Critchlow', website: 'https://tomcritchlow.com/',
    role: 'Independent strategy consultant',
    knownFor: 'Enterprise SEO strategy and AI search for large publishers and software brands',
    facts: [{ text: 'Siege Media lists enterprise strategy and AI search as specialties, with clients including The New York Times, Google, Etsy, Dotdash Meredith and Atlassian.', sources: ['siege-consultants'] }],
    researched: R,
  },
  {
    id: 'aleyda-solis', name: 'Aleyda Solís', website: 'https://www.aleydasolis.com/',
    role: 'Founder, Orainti; SEOFOMO and LearningAIsearch',
    knownFor: 'International, ecommerce and AI search SEO, plus free AI search education',
    facts: [
      { text: 'Runs the consultancy Orainti, the SEOFOMO newsletter (nearly 40,000 subscribers) and a podcast. Specialties include international, ecommerce, marketplace and SaaS SEO.', sources: ['birkett-consultants'] },
      { text: 'Siege Media lists clients including Turo, Trade Republic, Sniffspot and Les Roches.', sources: ['siege-consultants'] },
      { text: 'Tenth in Ahrefs’ count of original AI search studies; NoGood cites her free AI search education, checklists and survey of AI search practice.', sources: ['ahrefs-geo-experts', 'nogood-geo'] },
    ],
    researched: R,
  },
  {
    id: 'brodie-clark', name: 'Brodie Clark', website: 'https://brodieclark.com/',
    role: 'Independent consultant, Brodie Clark Consulting (Melbourne)',
    knownFor: 'SEO for large ecommerce stores and marketplaces',
    facts: [
      { text: 'Independent consultant since 2019 with over a decade in SEO, working on large sites including marketplaces, ecommerce stores and news publishers.', sources: ['brodie-about'] },
      { text: 'Won Young Search Professional of the Year at the 2019 Australian Search Awards.', sources: ['brodie-about'] },
      { text: 'Siege Media lists clients including Tripadvisor, Shutterstock, Hewlett-Packard and Zooplus.', sources: ['siege-consultants'] },
    ],
    researched: R,
  },
  {
    id: 'luke-carthy', name: 'Luke Carthy', website: 'https://lukecarthy.com/',
    role: 'Ecommerce SEO and CRO consultant',
    knownFor: 'Ecommerce SEO combined with conversion rate optimisation',
    facts: [
      { text: 'Describes himself as an ecommerce SEO and CRO consultant, online store founder and international speaker.', sources: ['wix-luke-carthy'], status: 'self-reported' },
      { text: 'Writes for Wix’s SEO Learning Hub on product detail pages and product descriptions.', sources: ['wix-luke-carthy'] },
    ],
    researched: R,
  },
  {
    id: 'sam-underwood', name: 'Sam Underwood', website: 'https://samunderwood.co.uk/',
    role: 'SEO consultant',
    knownFor: 'Technical SEO for ecommerce sites',
    facts: [{ text: 'Siege Media lists ecommerce and technical SEO as his specialties.', sources: ['siege-consultants'] }],
    researched: R,
  },
  {
    id: 'louis-smith', name: 'Louis Smith', website: 'https://louissmith.co.uk/',
    role: 'Ecommerce SEO consultant',
    knownFor: 'Shopify and ecommerce SEO',
    facts: [{ text: 'Siege Media lists ecommerce and Shopify as specialties, with clients including Lenovo, Otrium and Lifehack.', sources: ['siege-consultants'] }],
    researched: R,
  },
  {
    id: 'paul-rogers', name: 'Paul Rogers', website: 'https://vervaunt.com/',
    role: 'Consultant, Vervaunt',
    knownFor: 'Ecommerce platform migrations and technical SEO',
    facts: [{ text: 'One Little Web lists him as a Vervaunt consultant specialising in ecommerce platform migration and technical SEO.', sources: ['onelittleweb-ecom'] }],
    researched: R,
  },
  {
    id: 'nick-leroy', name: 'Nick LeRoy', website: 'https://nickleroy.com/',
    role: 'SEO consultant',
    knownFor: 'Migrations and AI search for ecommerce and marketplace brands',
    facts: [{ text: 'Siege Media lists SEO consulting, migrations and AI search as specialties, with clients including Wix, Apartments.com and Saatva.', sources: ['siege-consultants'] }],
    researched: R,
  },
  {
    id: 'areej-abuali', name: 'Areej AbuAli', website: 'https://areejabuali.com/',
    role: 'SEO consultant',
    knownFor: 'Enterprise SEO roadmaps for fashion, property and travel sites',
    facts: [{ text: 'Siege Media lists enterprise SEO roadmaps across property, fashion, health and travel as her specialty.', sources: ['siege-consultants'] }],
    researched: R,
  },
  {
    id: 'steve-chou', name: 'Steve Chou', website: 'https://mywifequitherjob.com/',
    role: 'Founder, MyWifeQuitHerJob.com',
    knownFor: 'Ecommerce SEO from the point of view of a store owner',
    facts: [{ text: 'One Little Web lists him as founder of MyWifeQuitHerJob.com, with a focus on ecommerce SEO and content marketing.', sources: ['onelittleweb-ecom'] }],
    researched: R,
  },
  {
    id: 'lily-ray', name: 'Lily Ray', website: 'https://lilyray.nyc/',
    role: 'Founder, Algorythmic; VP SEO and AI Search at Amsive per Ahrefs',
    knownFor: 'Studies of how Google visibility and AI citations interact',
    facts: [
      { text: 'Ahrefs lists her as VP of SEO and AI Search at Amsive; GTM 80/20 lists her as an independent consultant and founder of Algorythmic, advising on E-E-A-T and AI search.', sources: ['ahrefs-geo-experts', 'gtm8020-saas'] },
      { text: 'Published studies on self-promotional listicles in AI Overviews, AI citations and Google visibility, and LLMs repeating false claims.', sources: ['ahrefs-geo-experts'] },
      { text: 'Conductor cites her algorithm update analysis and warnings about risky GEO tactics.', sources: ['conductor-aeo'] },
    ],
    researched: R,
  },
  {
    id: 'ethan-smith', name: 'Ethan Smith', website: 'https://graphite.io/',
    role: 'Founder and CEO, Graphite',
    knownFor: 'First-principles AEO and research on what AI models cite',
    facts: [
      { text: 'Published research on AI content’s share of results, claims about SEO traffic decline and AI visibility sampling.', sources: ['ahrefs-geo-experts'] },
      { text: 'NoGood cites his first-principles approach to AEO and prompt mining from sources such as Reddit.', sources: ['nogood-geo'] },
    ],
    researched: R,
  },
  {
    id: 'metehan-yesilyurt', name: 'Metehan Yeşilyurt', website: 'https://metehan.ai/',
    role: 'GEO researcher, Peec AI',
    knownFor: 'Experiments on how ChatGPT, Perplexity and AI Overviews retrieve sources',
    facts: [{ text: 'Sixth in Ahrefs’ count of original AI search studies, for experiments on how ChatGPT, Perplexity and AI Overviews retrieve and cite sources.', sources: ['ahrefs-geo-experts'] }],
    researched: R,
  },
  {
    id: 'josh-blyskal', name: 'Josh Blyskal', website: 'https://joshblyskal.com/',
    role: 'AI Strategy and Research Lead, Profound',
    knownFor: 'Citation volatility across ChatGPT, Perplexity and Claude',
    facts: [{ text: 'Eighth in Ahrefs’ count of original AI search studies, for research on citation volatility and differences between ChatGPT, Perplexity and Claude.', sources: ['ahrefs-geo-experts'] }],
    researched: R,
  },
  {
    id: 'mostafa-elbermawy', name: 'Mostafa ElBermawy', website: 'https://bermawy.com/',
    role: 'NoGood and Goodie AI',
    knownFor: 'Early AEO advocacy and AEO training',
    facts: [{ text: 'NoGood cites his early AEO advocacy, an AEO Masterclass on Maven and Goodie AI research such as the AEO Periodic Table.', sources: ['nogood-geo'] }],
    researched: R,
  },
  {
    id: 'tomek-rudzki', name: 'Tomek Rudzki', website: 'https://tomekseo.com/',
    role: 'GEO researcher, Peec AI and ZipTie.dev',
    knownFor: 'Research on cited domains and ChatGPT fan-out queries',
    facts: [{ text: 'Ahrefs credits him with studies on domains cited by AI search, ChatGPT fan-out queries and AI Overview tracking.', sources: ['ahrefs-geo-experts'] }],
    researched: R,
  },
  {
    id: 'chris-long', name: 'Chris Long', website: 'https://nectivdigital.com/',
    role: 'Co-founder, Nectiv; SEO and AEO consultant',
    knownFor: 'Fan-out query analysis and AI crawler log analysis',
    facts: [{ text: 'Ahrefs credits him with fan-out query analysis and studies of AI crawler activity in server logs.', sources: ['ahrefs-geo-experts'] }],
    researched: R,
  },
  {
    id: 'ross-hudgens', name: 'Ross Hudgens', website: 'https://www.siegemedia.com/',
    role: 'Founder and CEO, Siege Media',
    knownFor: 'Multi-site studies of AI Overview and LLM traffic',
    facts: [{ text: 'Author of Generative Engine Optimization. Ahrefs credits him with multi-site studies of AI Overview and LLM traffic.', sources: ['ahrefs-geo-experts'] }],
    researched: R,
  },
  {
    id: 'mike-king', name: 'Mike King', website: 'https://ipullrank.com/',
    role: 'iPullRank',
    knownFor: 'Technical teardowns of AI search retrieval and “relevance engineering”',
    facts: [
      { text: 'NoGood cites his technical teardowns of how AI search retrieves and cites content, and the idea of “relevance engineering”.', sources: ['nogood-geo'] },
      { text: 'Siege Media lists enterprise content strategy as his specialty, with clients including American Express, SAP and HSBC.', sources: ['siege-consultants'] },
    ],
    researched: R,
  },
  {
    id: 'dan-petrovic', name: 'Dan Petrovic', website: 'https://dejan.ai/',
    role: 'Founder and director, DEJAN and DEJAN AI',
    knownFor: 'How Google and OpenAI ground their answers',
    facts: [{ text: 'Third in Ahrefs’ count of original AI search studies, for research on how Google and OpenAI ground answers and how AI visibility works.', sources: ['ahrefs-geo-experts'] }],
    researched: R,
  },
  {
    id: 'marie-haynes', name: 'Marie Haynes', website: 'https://www.mariehaynes.com/',
    role: 'Marie Haynes Consulting; The Search Bar',
    knownFor: 'Google algorithms and AI search strategy',
    facts: [{ text: 'Specialises in search algorithms, AI search and future-proofed organic strategy. Runs The Search Bar newsletter, podcast and community.', sources: ['birkett-consultants'] }],
    researched: R,
  },
  {
    id: 'suganthan-mohanadasan', name: 'Suganthan Mohanadasan', website: 'https://suganthan.com/',
    role: 'Co-founder, Snippet Digital and Keyword Insights',
    knownFor: 'Network-traffic analysis of how AI assistants pick sources',
    facts: [{ text: 'Ahrefs credits him with network-traffic analysis of how ChatGPT, Perplexity and DeepSeek pick sources.', sources: ['ahrefs-geo-experts'] }],
    researched: R,
  },
];

export const specialistById = Object.fromEntries(specialists.map((s) => [s.id, s]));
export const editor = specialists.find((s) => s.editor)!;

export type SpecialistPick = { rank: number; best_for: string; why: string; person: Specialist };
export type SpecialistList = {
  id: string; slug: string; path: string; h1: string; short: string; intro: string; hire_test: string;
  roundups: { publisher: string; title: string; url: string }[];
  picks: SpecialistPick[];
};

export const specialistsPath = '/seo-specialists/';
export const specialistMeta = { reviewed: raw.reviewed, criteria: raw.criteria, disclosure: raw.disclosure };

export const specialistLists: SpecialistList[] = raw.lists.map((l) => ({
  id: l.id, slug: l.slug, path: `/${l.slug}/`, h1: l.h1, short: l.short, intro: l.intro, hire_test: l.hire_test, roundups: l.roundups,
  picks: [...l.items].sort((a, b) => a.rank - b.rank).map((i) => {
    const person = specialistById[i.id];
    if (!person) throw new Error(`No specialist record for "${i.id}" in ${l.id}`);
    return { rank: i.rank, best_for: i.best_for, why: i.why, person };
  }),
}));

export function listingsFor(id: string) {
  const out: { list: SpecialistList; pick: SpecialistPick }[] = [];
  for (const l of specialistLists) for (const p of l.picks) if (p.person.id === id) out.push({ list: l, pick: p });
  return out;
}
