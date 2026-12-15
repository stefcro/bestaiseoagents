// Vendor pricing pages, checked on the research date. Prices are copied as shown,
// in the vendor's own currency, and never estimated. `from` is the lowest published
// paid price, used in summaries; leave it out when the vendor publishes none.
export type Plan = { name: string; price: string; note?: string };
export type Pricing = {
  vendor: string;
  url: string;
  title: string;
  plans: Plan[];
  from?: string;
  trial?: string;
  note?: string; // what the plan structure means for this product
};

export const pricingChecked = '2026-12-15';

const p: Record<string, Pricing> = {
  nightwatch: {
    vendor: 'Nightwatch', url: 'https://nightwatch.io/pricing/', title: 'Nightwatch pricing',
    plans: [
      { name: 'Starter', price: '€79/month', note: '€948 billed yearly' },
      { name: 'Professional', price: '€159/month', note: '€1,908 billed yearly' },
      { name: 'Agency', price: '€399/month', note: '€4,788 billed yearly' },
      { name: 'Enterprise', price: 'Custom' },
    ],
    from: '€79/month', trial: '14-day free trial, no card needed',
    note: 'Plans are sized by tracked keywords, with unlimited seats.',
  },
  semrush: {
    vendor: 'Semrush', url: 'https://www.semrush.com/kb/1547-seo-toolkit-pricing-and-plans', title: 'Semrush SEO Toolkit pricing and plans',
    plans: [
      { name: 'SEO Toolkit Pro', price: '$139.95/month' },
      { name: 'SEO Toolkit Guru', price: '$249.95/month' },
      { name: 'SEO Toolkit Business', price: '$499.95/month' },
    ],
    from: '$139.95/month',
    note: 'MCP queries use API units; the skill pages do not say which plan is required.',
  },
  'semrush-ai': {
    vendor: 'Semrush', url: 'https://www.semrush.com/pricing/ai/', title: 'Semrush AI Visibility Toolkit pricing',
    plans: [{ name: 'AI Visibility Toolkit Base', price: '$99/month per domain', note: 'billed annually' }],
    from: '$99/month', trial: '7-day free trial',
  },
  'semrush-local': {
    vendor: 'Semrush', url: 'https://www.semrush.com/pricing/local/', title: 'Semrush Local Toolkit pricing',
    plans: [
      { name: 'Local Base', price: '$30/month per location', note: 'billed annually; includes the GBP AI Agent' },
      { name: 'Local Pro', price: '$60/month per location', note: 'billed annually' },
      { name: 'Business', price: 'Custom' },
    ],
    from: '$30/month per location',
  },
  frase: {
    vendor: 'Frase', url: 'https://www.frase.io/features/ai-visibility', title: 'Frase AI Visibility (plans)',
    plans: [{ name: 'Starter', price: '$55/month billed yearly', note: '$69 billed monthly' }],
    from: '$55/month', trial: '7-day free trial',
    note: 'Higher tiers (Professional, Scale, Enterprise) are listed on Frase’s feature pages.',
  },
  seoagent: {
    vendor: 'SEOAgent', url: 'https://seoagent.com/pricing', title: 'SEOAgent pricing',
    plans: [
      { name: 'Free (the Skill)', price: '$0', note: 'runs in your own coding agent; you pay model tokens' },
      { name: 'Autopilot', price: '$79/site/month' },
      { name: 'Fleet', price: '$79/site/month', note: 'one subscription for all sites' },
      { name: 'Agency Beta', price: '$49/site/month', note: 'from 3 sites, by call' },
    ],
    from: '$49/site/month', trial: '7-day free trial on Autopilot (card required)',
  },
  alliai: {
    vendor: 'Alli AI', url: 'https://www.alliai.com/pricing', title: 'Alli AI pricing',
    plans: [
      { name: 'Business', price: '$249/month', note: '$2,990 billed annually' },
      { name: 'Agency', price: '$499/month', note: '$5,990 billed annually' },
      { name: 'Enterprise', price: 'On request' },
    ],
    from: '$249/month', trial: '10-day free trial',
    note: 'The SEO agent itself is a free beta waitlist; these are the main product plans.',
  },
  profound: {
    vendor: 'Profound', url: 'https://www.tryprofound.com/pricing', title: 'Profound pricing',
    plans: [{ name: 'Enterprise', price: 'Custom', note: 'includes Agents on a credit model' }],
    note: 'Starter and Growth plans were retired in September 2026.',
  },
  airops: {
    vendor: 'AirOps', url: 'https://airops.com/pricing', title: 'AirOps pricing',
    plans: [
      { name: 'Pro', price: 'Not published', note: 'free start; priced by task volume' },
      { name: 'Enterprise', price: 'Custom' },
    ],
  },
  ahrefs: {
    vendor: 'Ahrefs', url: 'https://ahrefs.com/pricing', title: 'Ahrefs pricing',
    plans: [
      { name: 'Ahrefs Free', price: '$0', note: 'limited Site Explorer and Site Audit' },
      { name: 'Lite', price: '$129/month' },
      { name: 'Standard', price: '$249/month' },
      { name: 'Advanced', price: '$449/month' },
      { name: 'Enterprise', price: 'Custom' },
      { name: 'Brand Radar AI add-on', price: '$50 / $100 / $250 per month', note: 'Basic / Growth / Scale' },
    ],
    from: '$129/month', note: 'Ahrefs says it does not run free trials.',
  },
  merchynt: {
    vendor: 'Merchynt', url: 'https://www.merchynt.com/pricing', title: 'Paige by Merchynt pricing',
    plans: [
      { name: 'Paige', price: '$99/month per Business Profile' },
      { name: 'Paige reviews-only', price: '$50/month per profile' },
      { name: 'Directory listings sync add-on', price: '$40/month per profile' },
    ],
    from: '$99/month per profile', trial: '3-day free trial (card required)',
    note: 'Billed monthly; annual pricing is not offered yet.',
  },
  localo: {
    vendor: 'Localo', url: 'https://localo.com/pricing', title: 'Localo pricing',
    plans: [
      { name: 'Single Business', price: '$39/month', note: 'billed annually (list $49)' },
      { name: 'Pro', price: '$149/month', note: 'billed annually (list $169); up to 30 seats' },
      { name: 'Enterprise', price: 'Custom' },
    ],
    from: '$39/month billed annually', trial: '14-day free trial, no card needed',
    note: 'Optimization seats include the AI agent.',
  },
  birdeye: {
    vendor: 'Birdeye', url: 'https://birdeye.com/pricing/', title: 'Birdeye pricing',
    plans: [
      { name: 'Starter', price: 'Quote', note: 'per location per month' },
      { name: 'Growth', price: 'Quote', note: 'per location per month' },
      { name: 'Dominate', price: 'Quote', note: 'per location per month' },
    ],
  },
  searchatlas: {
    vendor: 'Search Atlas', url: 'https://searchatlas.com/otto-pixel/', title: 'Search Atlas OTTO Pixel',
    plans: [{ name: 'Growth', price: '$199/month', note: 'billed monthly' }],
    from: '$199/month', trial: '7-day trial',
  },
  peec: {
    vendor: 'Peec AI', url: 'https://peec.ai/pricing', title: 'Peec AI pricing',
    plans: [
      { name: 'Starter', price: '$95/month' },
      { name: 'Pro', price: '$245/month' },
      { name: 'Advanced', price: '$495/month' },
      { name: 'Enterprise', price: 'Custom', note: 'billed annually' },
    ],
    from: '$95/month', note: 'MCP is included on every plan. Annual billing saves 15%.',
  },
  writesonic: {
    vendor: 'Writesonic', url: 'https://docs.writesonic.com/docs/different-subscription-plans-of-writesonic', title: 'Writesonic subscription plans',
    plans: [
      { name: 'Basic', price: '$249/month', note: '$199/month billed annually' },
      { name: 'Growth', price: '$499/month', note: '$399/month billed annually' },
      { name: 'Enterprise', price: 'Custom', note: 'includes Action Center' },
    ],
    note: 'Writesonic’s plan table lists Action Center on Enterprise only.',
  },
  keywordinsights: {
    vendor: 'Keyword Insights', url: 'https://www.keywordinsights.ai/pricing/', title: 'Keyword Insights pricing',
    plans: [
      { name: 'Basic', price: '$58/month', note: '10,000 credits' },
      { name: 'Professional', price: '$99/month', note: '20,000 credits' },
      { name: 'Enterprise', price: 'Custom' },
      { name: 'Pay-as-you-go', price: 'Per credit' },
    ],
    from: '$58/month', trial: '$1 for 7 days with 5,000 credits',
    note: 'Annual billing saves 20%.',
  },
  surfer: {
    vendor: 'Surfer', url: 'https://surferseo.com/pricing/', title: 'Surfer pricing',
    plans: [
      { name: 'Discovery', price: '$49/month', note: 'no AI Tracker prompts' },
      { name: 'Standard', price: '$99/month', note: 'AI Tracker: 25 prompts, weekly' },
      { name: 'Peace of Mind', price: '$299/month', note: 'AI Tracker: 100 prompts, daily' },
      { name: 'Enterprise', price: '$999/month' },
    ],
    from: '$49/month', trial: '7-day free trial of Pro for new accounts',
    note: 'Annual plans save up to 23%. Surfer’s MCP article names Pro, Peace of Mind, Enterprise and AI Search Analytics as the plans with MCP access.',
  },
  scalenut: {
    vendor: 'Scalenut', url: 'https://www.scalenut.com/pricing', title: 'Scalenut pricing',
    plans: [
      { name: 'Starter', price: '$59/month list', note: 'shown at $24 in a limited 60%-off offer' },
      { name: 'Plus', price: '$89/month list', note: 'offer price $36' },
      { name: 'Professional', price: '$199/month list', note: 'offer price $80' },
      { name: 'VIP Service', price: 'Custom' },
    ],
    from: '$59/month (list)', trial: '7-day free trial',
  },
  dataforseo: {
    vendor: 'DataForSEO', url: 'https://dataforseo.com/seo-mcp-server', title: 'DataForSEO MCP server',
    plans: [{ name: 'Pay-as-you-go API', price: 'Per request', note: 'e.g. about $0.024 for 100 related keywords; $50 minimum top-up' }],
    trial: '$1 free credit', note: 'The MCP server itself is free and open source.',
  },
  seranking: {
    vendor: 'SE Ranking', url: 'https://seranking.com/mcp.html', title: 'SE Ranking MCP',
    plans: [{ name: 'Pay-as-you-go API', price: 'From $50 for 250K credits' }],
    from: '$50', trial: 'Trial with 100K credits',
    note: 'MCP is included in every SE Ranking subscription and uses the plan’s API credits.',
  },
  sevisible: {
    vendor: 'SE Visible', url: 'https://visible.seranking.com/prompt-research/', title: 'SE Visible prompt research',
    plans: [{ name: 'Plans', price: '$71 to $319/month', note: 'Agency tier at the top' }],
    from: '$71/month',
  },
  sitebulb: {
    vendor: 'Sitebulb', url: 'https://sitebulb.com/subscriptions/pricing/index', title: 'Sitebulb Desktop pricing',
    plans: [
      { name: 'Desktop Lite / Pro', price: 'Not shown in page text', note: 'extra Pro users from £7/month' },
      { name: 'Cloud', price: 'Not shown in page text', note: 'no free trial for Cloud' },
    ],
    trial: '14-day free Desktop trial, no card needed',
    note: 'Prices load in the browser and did not appear in the page text we could read. Yearly plans save 15%.',
  },
  screamingfrog: {
    vendor: 'Screaming Frog', url: 'https://www.screamingfrog.co.uk/seo-spider/pricing/', title: 'Screaming Frog SEO Spider pricing',
    plans: [
      { name: 'Free', price: '£0', note: 'crawls up to 500 URLs' },
      { name: 'Paid licence', price: '£199/year per licence', note: '£189 for 5–9, £179 for 10–19, £169 for 20+' },
    ],
    from: '£199/year',
  },
  jetoctopus: {
    vendor: 'JetOctopus', url: 'https://jetoctopus.com/pricing/', title: 'JetOctopus pricing',
    plans: [
      { name: 'Growth', price: 'From $349/month' },
      { name: 'Pro', price: 'From $809/month' },
      { name: 'Ultra', price: 'From $1,559/month' },
      { name: 'Unlimited', price: 'Custom' },
    ],
    from: '$349/month', trial: '7-day free trial after a demo',
    note: 'Each plan shows two prices; the page text does not label which is the annual rate. We show the lower one.',
  },
  marketmuse: {
    vendor: 'MarketMuse', url: 'https://www.siteimprove.com/marketmuse/', title: 'MarketMuse is now part of Siteimprove',
    plans: [{ name: 'Plans', price: 'Not published' }],
    note: 'MarketMuse’s pricing page now redirects to Siteimprove, which acquired it in late 2024.',
  },
  contentharmony: {
    vendor: 'Content Harmony', url: 'https://www.contentharmony.com/pricing/', title: 'Content Harmony pricing',
    plans: [
      { name: 'Standard-5', price: '$50/month', note: '5 workflows' },
      { name: 'Standard-12', price: '$99/month', note: '12 workflows' },
      { name: 'Standard-25', price: '$199/month', note: '25 workflows' },
      { name: 'Standard-50 to 150', price: '$299 to $799/month' },
      { name: 'Enterprise', price: 'From $1,000/month' },
    ],
    from: '$50/month', trial: '$10 trial for 10 workflow credits',
    note: 'Annual billing is about 10–15% less.',
  },
  rankmath: {
    vendor: 'Rank Math', url: 'https://rankmath.com/pricing/', title: 'Rank Math pricing',
    plans: [
      { name: 'PRO', price: '$7.99/month', note: 'billed annually, ex VAT (list $8.99)' },
      { name: 'Business', price: '$24.99/month', note: 'billed annually (list $27.99)' },
      { name: 'Agency', price: '$54.99/month', note: 'billed annually (list $64.99)' },
    ],
    from: '$7.99/month billed annually', trial: '15-day free Content AI trial',
    note: 'Content AI credits are a separate allowance; heavier use needs a higher Content AI plan.',
  },
  scrunch: {
    vendor: 'Scrunch', url: 'https://scrunch.com/pricing/', title: 'Scrunch pricing',
    plans: [
      { name: 'Core', price: '$250/month', note: 'MCP included' },
      { name: 'Enterprise', price: 'Custom', note: 'billed yearly' },
    ],
    from: '$250/month', trial: '7-day free trial',
  },
  otterly: {
    vendor: 'OtterlyAI', url: 'https://otterly.ai/pricing', title: 'OtterlyAI pricing',
    plans: [
      { name: 'Lite', price: '€29/month', note: 'no MCP' },
      { name: 'Standard', price: '€189/month', note: '2,000 MCP requests/month' },
      { name: 'Premium', price: '€489/month', note: '5,000 MCP requests/month' },
      { name: 'Enterprise', price: 'Custom' },
    ],
    from: '€189/month for MCP access', trial: 'Free trial for new users',
  },
  localfalcon: {
    vendor: 'Local Falcon', url: 'https://www.localfalcon.com/features/falcon-agent', title: 'Local Falcon: Falcon Agent',
    plans: [{ name: 'Basic', price: '$49.99/month', note: 'full Falcon Agent access' }],
    from: '$49.99/month', note: 'Free and Starter accounts get limited use.',
  },
  uberall: {
    vendor: 'Uberall', url: 'https://uberall.com/en-us/pricing', title: 'Uberall pricing',
    plans: [
      { name: 'Show Up / Stand Out / Connect', price: 'On request' },
      { name: 'GEO Studio Starter', price: '$109/month' },
      { name: 'GEO Studio Scale', price: '$449/month' },
    ],
    note: 'UB-I is included in every Uberall plan. Platform plans are quoted by sales.',
  },
  synup: {
    vendor: 'Synup', url: 'https://synup.com/pricing', title: 'Synup pricing',
    plans: [
      { name: 'Solo', price: '$49/month', note: '1 location' },
      { name: 'Premium', price: '$299/month', note: 'up to 10 locations' },
      { name: 'Pro', price: '$499/month', note: 'up to 25 locations' },
      { name: 'Scale', price: '$899/month', note: 'up to 50 locations' },
      { name: 'Enterprise', price: 'Custom', note: '50+ locations' },
    ],
    from: '$49/month', trial: '14-day free trial',
    note: 'Sydekick is included on every plan and metered by credits. Annual billing saves 20%.',
  },
  yext: {
    vendor: 'Yext', url: 'https://www.yext.com/knowledge-center/yext-faq', title: 'How much does Yext cost?',
    plans: [{ name: 'Custom', price: 'Quote', note: 'per location, usually billed annually' }],
    note: 'Yext publishes no list prices and offers no free tier or standard trial.',
  },
  brightlocal: {
    vendor: 'BrightLocal', url: 'https://www.brightlocal.com/pricing/', title: 'BrightLocal pricing',
    plans: [
      { name: 'Track', price: '$41/month', note: '$31/month billed annually; single location' },
      { name: 'Manage', price: '$54/month', note: '$40/month billed annually; includes AI Insights' },
      { name: 'Grow', price: '$65/month', note: '$49/month billed annually; includes AI Insights' },
    ],
    from: '$40/month billed annually (Manage)', trial: '14-day free trial, no card needed',
  },
  clearscope: {
    vendor: 'Clearscope', url: 'https://www.clearscope.io/product/write?_sm_nck=1', title: 'Clearscope Write',
    plans: [{ name: 'Plans', price: 'From $129/month' }],
    from: '$129/month',
  },
};

// Which vendor pricing applies to each profile.
const byAgent: Record<string, string> = {
  'nightwatch-seo-agent': 'nightwatch', 'semrush-mcp': 'semrush', 'semrush-ai-visibility': 'semrush-ai', 'semrush-gbp-agent': 'semrush-local',
  'frase-mcp': 'frase', 'frase-content-guard': 'frase', 'frase-ai-visibility': 'frase', seoagent: 'seoagent', 'alli-ai-seo-agent': 'alliai',
  'profound-agents': 'profound', airops: 'airops', 'ask-ahrefs-brand-radar': 'ahrefs', 'ahrefs-mcp': 'ahrefs', 'ahrefs-ai-content-helper': 'ahrefs',
  'paige-merchynt': 'merchynt', 'localo-ai-agent': 'localo', 'birdeye-listings-agent': 'birdeye', 'search-atlas-otto': 'searchatlas',
  'peec-ai-mcp': 'peec', 'writesonic-action-center': 'writesonic', 'keyword-insights': 'keywordinsights', surfer: 'surfer', 'surfer-mcp': 'surfer',
  scalenut: 'scalenut', 'dataforseo-mcp': 'dataforseo', 'se-ranking-mcp': 'seranking', 'se-visible-prompt-research': 'sevisible',
  'sitebulb-mcp': 'sitebulb', 'screaming-frog-mcp': 'screamingfrog', 'jetoctopus-mcp': 'jetoctopus', marketmuse: 'marketmuse',
  'content-harmony': 'contentharmony', 'rank-math-content-ai': 'rankmath', scrunch: 'scrunch', 'otterly-mcp': 'otterly',
  'local-falcon-agent': 'localfalcon', 'uberall-ubi': 'uberall', 'synup-sydekick': 'synup', 'yext-scout-mcp': 'yext',
  'brightlocal-ai-insights': 'brightlocal', clearscope: 'clearscope',
};

export const pricingFor = (agentId: string): Pricing | undefined => p[byAgent[agentId]];
export const pricingSummary = (agentId: string) => {
  const x = pricingFor(agentId);
  if (!x) return 'Not published';
  return x.from ? `From ${x.from.replace(/^From /, '')}` : x.plans.every((pl) => /custom|quote|request|not/i.test(pl.price)) ? 'Custom or on request' : 'See plans';
};
