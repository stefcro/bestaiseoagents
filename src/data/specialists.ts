// SEO specialists: people, not products. One record per person.
// Every fact points to a source id in sources.ts. Claims a person makes about their own results keep status 'self-reported' in the data (not shown on the site, Stef's call 2026-12-21).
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
  // Optional longer profile, in the person's own account of their work: written from their own site and description of their work.
  profile?: { intro: string; focus: { title: string; text: string }[]; sources: string[] };
  researched: string;
};

const R = '2026-12-21';

export const specialists: Specialist[] = [
  {
    id: 'stefan-tasevski', name: 'Stefan Tasevski', website: 'https://stefantasevski.com/', editor: true,
    role: 'SEO and GEO lead',
    knownFor: 'E-E-A-T-led SEO, GEO and CRO for B2B SaaS and ecommerce brands',
    profile: {
      intro: 'Stefan is an SEO and GEO lead who helps B2B SaaS and ecommerce brands grow organic traffic and sales. His background covers technical SEO, content strategy, growth roles and paid social, with earlier roles at FieldRoutes (ServiceTitan), HUEMOR and Devine Solutions Group. That mix means he looks at search from the crawl through to the conversion.',
      focus: [
        { title: 'Technical SEO', text: 'Crawl, indexing, site architecture and internal linking problems that stop good pages from being found and ranked.' },
        { title: 'Content strategy built on E-E-A-T', text: 'Content plans that show real experience and expertise, so pages earn trust with readers, Google and AI search engines.' },
        { title: 'Keyword research with a paid-media lens', text: 'Growth and paid social work shows which audiences and searches actually convert, so keyword research weighs buying intent, not only search volume.' },
        { title: 'CRO', text: 'Turning organic traffic into leads and sales, so SEO work is judged on pipeline and revenue rather than visits alone.' },
        { title: 'GEO and AI search visibility', text: 'Getting brands cited in AI answers. He publishes a free AI visibility tool and a study of nofollow backlinks and AI search visibility.' },
        { title: 'Ecommerce SEO', text: 'Category, product and Google Shopping work for online stores, documented in his Tyres Online and German ecommerce case studies.' },
      ],
      sources: ['stefan-home', 'stefan-tyres'],
    },
    facts: [
      { text: 'Helps B2B SaaS and ecommerce brands grow organic traffic and sales, with a strong focus on E-E-A-T in content and hands-on conversion rate optimization (CRO) experience.', sources: ['stefan-home'] },
      { text: 'Publishes case studies on Tyres Online and a German ecommerce store.', sources: ['stefan-tyres', 'stefan-home'] },
      { text: 'Publishes a free AI visibility tool and a study of nofollow backlinks and AI search visibility.', sources: ['stefan-home'] },
    ],
    researched: R,
  },
  {
    id: 'kevin-indig', name: 'Kevin Indig', website: 'https://www.kevin-indig.com/',
    role: 'Growth advisor; author of Growth Memo',
    knownFor: 'Original research on AI search and organic growth for tech companies',
    facts: [
      { text: 'Describes himself as an organic growth advisor who helps companies grow through search, AI visibility and research-backed strategy.', sources: ['site-kevin-indig'], status: 'self-reported' },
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
      { text: 'Says he has advised Anthropic, LinkedIn, Tinder, Coinbase, Shutterstock, Quora, Zendesk and WordPress.', sources: ['site-eli-schwartz'], status: 'self-reported' },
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
    role: 'Organic growth and revenue leader; Omniscient Digital',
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
      { text: 'Helps SaaS brands grow organic ARR with SEO and AEO strategies, per his own site.', sources: ['site-taylor-scher'] },
      { text: 'Offers SEO consulting, fractional SEO, content creation, and content plus digital PR for B2B SaaS.', sources: ['birkett-consultants'] },
      { text: 'Cites a 333% increase in demos for a legal tech brand over three months.', sources: ['birkett-consultants'], status: 'self-reported' },
    ],
    researched: R,
  },
  {
    id: 'john-henry-scherck', name: 'John-Henry Scherck', website: 'https://jhtscherck.com/',
    role: 'B2B and SaaS SEO consultant',
    knownFor: 'B2B SaaS SEO and content programmes',
    facts: [
      { text: 'Siege Media lists his specialties as B2B and SaaS SEO and content.', sources: ['siege-consultants'] },
      { text: 'Runs Growth Plays, his B2B content strategy and SEO consultancy.', sources: ['site-jh-scherck'] },
    ],
    researched: R,
  },
  {
    id: 'matt-bowers', name: 'Matt Bowers', website: 'https://mattb.rs/',
    role: 'SEO and growth consultant',
    knownFor: 'In-house SaaS SEO experience applied to startups and LLM search',
    facts: [
      { text: 'Built the SEO programme at Zillow from 2010 to 2019, then ran SEO at Zapier from 2019 to 2024. Co-founded the SEO firm Pike in 2025.', sources: ['site-matt-bowers'] },
      { text: 'Siege Media lists his specialties as growth, LLM search and startups.', sources: ['siege-consultants'] },
    ],
    researched: R,
  },
  {
    id: 'andrew-shotland', name: 'Andrew Shotland', website: 'https://www.localseoguide.com/',
    role: 'Local SEO Guide',
    knownFor: 'Local and technical SEO, including for B2B SaaS',
    facts: [
      { text: 'Siege Media lists local and technical SEO and B2B SaaS among his specialties, with clients including PetSmart, The Home Depot and Square.', sources: ['siege-consultants'] },
      { text: 'Local SEO Guide describes one senior team working on multi-location, enterprise and AI search since 2006.', sources: ['site-local-seo-guide'] },
    ],
    researched: R,
  },
  {
    id: 'tom-critchlow', name: 'Tom Critchlow', website: 'https://tomcritchlow.com/',
    role: 'Independent strategy consultant',
    knownFor: 'Enterprise SEO strategy and AI search for large publishers and software brands',
    facts: [
      { text: 'Siege Media lists enterprise strategy and AI search as specialties, with clients including The New York Times, Google, Etsy, Dotdash Meredith and Atlassian.', sources: ['siege-consultants'] },
      { text: 'Works at Alephic on AI and marketing, and is building AI Search Leaders, a community for search operators.', sources: ['site-tom-critchlow'] },
    ],
    researched: R,
  },
  {
    id: 'aleyda-solis', name: 'Aleyda Solís', website: 'https://www.aleydasolis.com/',
    role: 'Founder, Orainti; SEOFOMO and LearningAIsearch',
    knownFor: 'International, ecommerce and AI search SEO, plus free AI search education',
    facts: [
      { text: 'Runs the consultancy Orainti, the SEOFOMO newsletter (nearly 40,000 subscribers) and a podcast. Specialties include international, ecommerce, marketplace and SaaS SEO.', sources: ['birkett-consultants'] },
      { text: 'Siege Media lists clients including Turo, Trade Republic, Sniffspot and Les Roches.', sources: ['siege-consultants'] },
      { text: 'Her site lists over 200 talks in 30 countries.', sources: ['site-aleyda-solis'], status: 'self-reported' },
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
      { text: 'Works with DTC and B2B brands. Named clients include CAT, Schneider Electric, Nature’s Menu, Paperchase, Mayflex and Chemist Direct.', sources: ['site-luke-carthy'] },
      { text: 'Writes for Wix’s SEO Learning Hub on product detail pages and product descriptions.', sources: ['wix-luke-carthy'] },
    ],
    researched: R,
  },
  {
    id: 'sam-underwood', name: 'Sam Underwood', website: 'https://samunderwood.co.uk/',
    role: 'SEO consultant',
    knownFor: 'Technical SEO for ecommerce sites',
    facts: [
      { text: 'Siege Media lists ecommerce and technical SEO as his specialties.', sources: ['siege-consultants'] },
      { text: 'Past consulting clients include Autodesk, Sephora, Joules, Virgin Experiences, REISS, AO.com and Photobox. He now takes occasional consulting work alongside his own businesses.', sources: ['site-sam-underwood'] },
    ],
    researched: R,
  },
  {
    id: 'louis-smith', name: 'Louis Smith', website: 'https://louissmith.co.uk/',
    role: 'Ecommerce SEO consultant',
    knownFor: 'Shopify and ecommerce SEO',
    facts: [
      { text: 'Independent ecommerce SEO consultant with over 11 years of experience and 100+ clients, mainly Shopify stores.', sources: ['site-louis-smith'], status: 'self-reported' },
      { text: 'Siege Media lists ecommerce and Shopify as specialties, with clients including Lenovo, Otrium and Lifehack.', sources: ['siege-consultants'] },
    ],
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
    facts: [
      { text: 'SEO, AI and growth consultant with 17+ years of experience. Writes the weekly #SEOForLunch newsletter and owns SEOJobs.com. Clients on his site include Keurig Dr Pepper, Pipedrive and Grow Therapy.', sources: ['site-nick-leroy'], status: 'self-reported' },
      { text: 'Siege Media lists SEO consulting, migrations and AI search as specialties, with clients including Wix, Apartments.com and Saatva.', sources: ['siege-consultants'] },
    ],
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
    facts: [
      { text: 'Runs a seven-figure ecommerce store, BumblebeeLinens.com, with his wife.', sources: ['site-steve-chou'], status: 'self-reported' },
      { text: 'One Little Web lists him as founder of MyWifeQuitHerJob.com, with a focus on ecommerce SEO and content marketing.', sources: ['onelittleweb-ecom'] },
    ],
    researched: R,
  },
  {
    id: 'lily-ray', name: 'Lily Ray', website: 'https://lilyray.nyc/',
    role: 'VP, SEO and AI Search, Amsive',
    knownFor: 'Studies of how Google visibility and AI citations interact',
    facts: [
      { text: 'Brooklyn-based SEO and AI search professional and VP of SEO and AI Search at Amsive, per her own site. GTM 80/20 also lists her as founder of Algorythmic, advising on E-E-A-T and AI search.', sources: ['site-lily-ray', 'gtm8020-saas'] },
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
    facts: [
      { text: 'Publishes research and experiments on AI search, SEO and LLM visibility on his own site.', sources: ['site-metehan'] },
      { text: 'Sixth in Ahrefs’ count of original AI search studies, for experiments on how ChatGPT, Perplexity and AI Overviews retrieve and cite sources.', sources: ['ahrefs-geo-experts'] },
    ],
    researched: R,
  },
  {
    id: 'josh-blyskal', name: 'Josh Blyskal', website: 'https://joshblyskal.com/',
    role: 'Head of Insights, Profound',
    knownFor: 'Citation volatility across ChatGPT, Perplexity and Claude',
    facts: [
      { text: 'Head of Insights at Profound, where he studies how to make brands visible in AI search.', sources: ['site-josh-blyskal'] },
      { text: 'Eighth in Ahrefs’ count of original AI search studies, for research on citation volatility and differences between ChatGPT, Perplexity and Claude.', sources: ['ahrefs-geo-experts'] },
    ],
    researched: R,
  },
  {
    id: 'mostafa-elbermawy', name: 'Mostafa ElBermawy', website: 'https://bermawy.com/',
    role: 'NoGood and Goodie AI',
    knownFor: 'Early AEO advocacy and AEO training',
    facts: [
      { text: 'Investor and growth advisor for startups and Fortune 500 brands.', sources: ['site-bermawy'], status: 'self-reported' },
      { text: 'NoGood cites his early AEO advocacy, an AEO Masterclass on Maven and Goodie AI research such as the AEO Periodic Table.', sources: ['nogood-geo'] },
    ],
    researched: R,
  },
  {
    id: 'tomek-rudzki', name: 'Tomek Rudzki', website: 'https://tomekseo.com/',
    role: 'GEO researcher, Peec AI and ZipTie.dev',
    knownFor: 'Research on cited domains and ChatGPT fan-out queries',
    facts: [
      { text: 'Has worked in SEO for seven years and publishes guides on surviving AI search.', sources: ['site-tomek'], status: 'self-reported' },
      { text: 'Ahrefs credits him with studies on domains cited by AI search, ChatGPT fan-out queries and AI Overview tracking.', sources: ['ahrefs-geo-experts'] },
    ],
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
    id: 'rand-fishkin', name: 'Rand Fishkin', website: 'https://sparktoro.com/',
    role: 'CEO and co-founder, SparkToro',
    knownFor: 'Zero-click search and how AI tools recommend brands',
    facts: [
      { text: 'CEO and co-founder of SparkToro. Formerly co-founder and CEO of Moz, and co-founder of Inbound.org.', sources: ['sparktoro-about'] },
      { text: 'Ahrefs credits him with studies on how inconsistent AI brand recommendations are, and on Google versus ChatGPT search volume.', sources: ['ahrefs-geo-experts'] },
      { text: 'NoGood cites his zero-click search research using clickstream data.', sources: ['nogood-geo'] },
    ],
    researched: R,
  },
  {
    id: 'evan-bailyn', name: 'Evan Bailyn', website: 'https://firstpagesage.com/',
    role: 'Founder, First Page Sage',
    knownFor: 'GEO for B2B lead generation',
    facts: [
      { text: 'Founder of First Page Sage. An interview credits him with pioneering generative engine optimisation.', sources: ['focus-bailyn'] },
    ],
    researched: R,
  },
  {
    id: 'mark-williams-cook', name: 'Mark Williams-Cook', website: 'https://withcandour.co.uk/',
    role: 'Director, Candour; founder, AlsoAsked',
    knownFor: 'Search research on Google and AI, plus the AlsoAsked tool',
    facts: [
      { text: 'Director at Candour, where he leads research and strategy. Over 20 years in search, with clients including Expedia, Semrush and FatFace.', sources: ['candour-mwc'] },
      { text: 'Founder of AlsoAsked, which Candour says is used by 100,000+ people at companies including Tripadvisor, Lego, IKEA and Oracle.', sources: ['candour-mwc'] },
      { text: 'His research into Google and AI has been covered by the Wall Street Journal and BBC News, per Candour.', sources: ['candour-mwc'] },
    ],
    researched: R,
  },
  {
    id: 'koray-tugberk-gubur', name: 'Koray Tuğberk Gübür', website: 'https://www.holisticseo.digital/',
    role: 'Founder, Holistic SEO & Digital',
    knownFor: 'Semantic SEO and topical authority',
    facts: [
      { text: 'Runs the agency Holistic SEO & Digital, which credits him with founding the topical authority concept and publishing semantic SEO case studies.', sources: ['holistic-koray'], status: 'self-reported' },
      { text: 'Writes for Search Engine Land on topical authority and query templates.', sources: ['sel-koray'] },
    ],
    researched: R,
  },
  {
    id: 'ana-precup', name: 'Ana Precup', website: 'https://anaprecup.com/',
    role: 'UK SEO consultant',
    knownFor: 'Ecommerce SEO, migrations and AI search for UK and European brands',
    facts: [
      { text: 'UK-based SEO consultant since 2012, with 14 years of ecommerce projects in UK and European markets.', sources: ['site-ana-precup'], status: 'self-reported' },
      { text: 'Services cover ecommerce SEO, technical audits and migrations, and AI search visibility in ChatGPT, Perplexity, Gemini and Google AI Overviews.', sources: ['site-ana-precup'] },
    ],
    researched: R,
  },
  {
    id: 'edward-sturm', name: 'Edward Sturm', website: 'https://edwardsturm.com/',
    role: 'SEO consultant and creator; Compact Keywords',
    knownFor: 'SEO for startups and enterprise software, plus SEO training',
    facts: [
      { text: 'Lists SEO consulting for Microsoft, Procter & Gamble, ADP and Time Inc.', sources: ['site-edward-sturm'], status: 'self-reported' },
      { text: 'Co-founded a remote communication tool with over one million users, and sells an SEO course, Compact Keywords.', sources: ['site-edward-sturm'], status: 'self-reported' },
    ],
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
    facts: [
      { text: 'DEJAN has run search campaigns from Australia since 2008.', sources: ['site-dejan'] },
      { text: 'Third in Ahrefs’ count of original AI search studies, for research on how Google and OpenAI ground answers and how AI visibility works.', sources: ['ahrefs-geo-experts'] },
    ],
    researched: R,
  },
  {
    id: 'marie-haynes', name: 'Marie Haynes', website: 'https://www.mariehaynes.com/',
    role: 'Marie Haynes Consulting; The Search Bar',
    knownFor: 'Google algorithms and AI search strategy',
    facts: [
      { text: 'Specialises in search algorithms, AI search and future-proofed organic strategy. Runs The Search Bar newsletter, podcast and community.', sources: ['birkett-consultants'] },
      { text: 'Runs Marie Haynes Consulting, which publishes guidance on Google updates and AI search.', sources: ['site-marie-haynes'] },
    ],
    researched: R,
  },
  {
    id: 'suganthan-mohanadasan', name: 'Suganthan Mohanadasan', website: 'https://suganthan.com/',
    role: 'Co-founder, Snippet Digital and Keyword Insights',
    knownFor: 'Network-traffic analysis of how AI assistants pick sources',
    facts: [
      { text: 'Co-founder of Snippet Digital, an AI SEO agency, and Keyword Insights, an SEO SaaS.', sources: ['site-suganthan'] },
      { text: 'Ahrefs credits him with network-traffic analysis of how ChatGPT, Perplexity and DeepSeek pick sources.', sources: ['ahrefs-geo-experts'] },
    ],
    researched: R,
  },
];

export const specialistById = Object.fromEntries(specialists.map((s) => [s.id, s]));
export const editor = specialists.find((s) => s.editor)!;

export type SpecialistPick = { rank: number; best_for: string; why: string; lead?: string; evidence?: string[]; person: Specialist };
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
    return { rank: i.rank, best_for: i.best_for, why: i.why, lead: (i as { lead?: string }).lead, evidence: (i as { evidence?: string[] }).evidence, person };
  }),
}));

export function listingsFor(id: string) {
  const out: { list: SpecialistList; pick: SpecialistPick }[] = [];
  for (const l of specialistLists) for (const p of l.picks) if (p.person.id === id) out.push({ list: l, pick: p });
  return out;
}
