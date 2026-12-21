export type Source = {
  id: string;
  title: string;
  url: string;
  publisher: string;
  type: 'vendor-docs' | 'vendor-site' | 'vendor-blog' | 'roundup' | 'personal-site' | 'profile';
  accessed: string;
};

const A = '2026-12-15';
const P = '2026-12-21';

export const sources: Source[] = [
  { id: 'nightwatch-agent', title: 'Nightwatch SEO Agent', url: 'https://docs.nightwatch.io/en/articles/10759219-nightwatch-seo-agent', publisher: 'Nightwatch', type: 'vendor-docs', accessed: A },
  { id: 'semrush-brief', title: 'Semrush MCP prompt library: content brief skill', url: 'https://www.semrush.com/mcp/prompt-library/skills/content-brief', publisher: 'Semrush', type: 'vendor-docs', accessed: A },
  { id: 'frase-research', title: 'Frase SEO research', url: 'https://www.frase.io/features/seo-research', publisher: 'Frase', type: 'vendor-site', accessed: A },
  { id: 'frase-guard', title: 'Frase Content Guard', url: 'https://www.frase.io/features/content-guard', publisher: 'Frase', type: 'vendor-site', accessed: A },
  { id: 'seoagent-opt', title: 'SEOAgent: SEO optimization', url: 'https://seoagent.com/features/seo-optimization', publisher: 'SEOAgent', type: 'vendor-site', accessed: A },
  { id: 'alli-agent', title: 'Alli AI SEO agent', url: 'https://www.alliai.com/seo-ai-agent', publisher: 'Alli AI', type: 'vendor-site', accessed: A },
  { id: 'profound-agents', title: 'Profound Agents', url: 'https://www.tryprofound.com/features/agents', publisher: 'Profound', type: 'vendor-site', accessed: A },
  { id: 'profound-content', title: 'AI agents for content marketers', url: 'https://www.tryprofound.com/articles/ai-agents-for-content-marketers', publisher: 'Profound', type: 'vendor-blog', accessed: A },
  { id: 'profound-competitors', title: 'Answer Engine Insights: competitors', url: 'https://www.tryprofound.com/features/answer-engine-insights/competitors', publisher: 'Profound', type: 'vendor-site', accessed: A },
  { id: 'airops-workflow', title: 'Agentic content workflow prompts', url: 'https://www.airops.com/prompts/agentic-content-workflow', publisher: 'AirOps', type: 'vendor-site', accessed: A },
  { id: 'ahrefs-may-2026', title: 'New Ahrefs features: May 2026', url: 'https://ahrefs.com/blog/new-features-may-2026/', publisher: 'Ahrefs', type: 'vendor-blog', accessed: A },
  { id: 'merchynt-posting', title: 'Paige: automate posting', url: 'https://support.merchynt.com/kb/article/automate-posting-automation-ic-13189018', publisher: 'Merchynt', type: 'vendor-docs', accessed: A },
  { id: 'merchynt-reviews', title: 'Paige: review management automation', url: 'https://support.merchynt.com/kb/article/review-management-automation-ic-13189211', publisher: 'Merchynt', type: 'vendor-docs', accessed: A },
  { id: 'localo-agent', title: 'What is Localo AI Agent for Google Business Profile', url: 'https://docs.localo.com/en/articles/10703741-what-is-localo-ai-agent-for-google-business-profile', publisher: 'Localo', type: 'vendor-docs', accessed: A },
  { id: 'birdeye-listings', title: 'Listings Optimization Agent: AI-powered recommendations', url: 'https://support.birdeye.com/en/articles/12654776-listings-optimization-agent-ai-powered-recommendations', publisher: 'Birdeye', type: 'vendor-docs', accessed: A },
  { id: 'searchatlas-pixel', title: 'OTTO Pixel', url: 'https://searchatlas.com/otto-pixel/', publisher: 'Search Atlas', type: 'vendor-site', accessed: A },
  { id: 'ahrefs-mcp-docs', title: 'What is Ahrefs MCP', url: 'https://docs.ahrefs.com/docs/mcp/introduction', publisher: 'Ahrefs', type: 'vendor-docs', accessed: A },
  { id: 'ahrefs-mcp-help', title: 'Getting started with Ahrefs MCP', url: 'https://help.ahrefs.com/en/articles/13913559-getting-started-with-ahrefs-mcp', publisher: 'Ahrefs', type: 'vendor-docs', accessed: A },
  { id: 'peec-mcp', title: 'Peec AI MCP introduction', url: 'https://docs.peec.ai/mcp/introduction', publisher: 'Peec AI', type: 'vendor-docs', accessed: A },
  { id: 'writesonic-action', title: 'AI Visibility Action Center', url: 'https://writesonic.com/ai-visibility-action-center', publisher: 'Writesonic', type: 'vendor-site', accessed: A },
  { id: 'profound-pricing', title: 'Profound pricing', url: 'https://www.tryprofound.com/pricing', publisher: 'Profound', type: 'vendor-site', accessed: A },
  { id: 'ki-clustering', title: 'Keyword Insights: keyword clustering', url: 'https://www.keywordinsights.ai/features/keyword-clustering/', publisher: 'Keyword Insights', type: 'vendor-site', accessed: A },
  { id: 'ki-journey', title: 'Keyword Insights changelog: user journey mapping and intent mismatch filter', url: 'https://changelog.keywordinsights.ai/user-journey-mapping-filter-clusters-by-intent-mismatch-ai-writer-agent/', publisher: 'Keyword Insights', type: 'vendor-blog', accessed: A },
  { id: 'ki-writer-brief', title: 'Keyword Insights changelog: custom content brief support for AI Writer Agent', url: 'https://changelog.keywordinsights.ai/custom-content-brief-support-for-ai-writer-agent-and-improvements-to-keyword-discovery-330023', publisher: 'Keyword Insights', type: 'vendor-blog', accessed: A },
  { id: 'semrush-kw-skill', title: 'Semrush MCP prompt library: keyword research skill', url: 'https://www.semrush.com/mcp/prompt-library/skills/keyword-research?view=skills', publisher: 'Semrush', type: 'vendor-docs', accessed: A },
  { id: 'semrush-tech-skill', title: 'Semrush MCP prompt library: technical SEO audit skill', url: 'https://www.semrush.com/mcp/prompt-library/skills/technical-seo-audit?view=skills', publisher: 'Semrush', type: 'vendor-docs', accessed: A },
  { id: 'semrush-refresh-wf', title: 'Semrush MCP workflow: prioritize declining pages for recovery', url: 'https://www.semrush.com/mcp/prompt-library/refresh-underperforming-pages/workflow/32', publisher: 'Semrush', type: 'vendor-docs', accessed: A },
  { id: 'semrush-ai-gaps', title: 'How to find AI visibility gaps with Semrush', url: 'https://www.semrush.com/blog/find-ai-visibility-gaps-with-semrush/', publisher: 'Semrush', type: 'vendor-blog', accessed: A },
  { id: 'semrush-gbp', title: 'Semrush knowledge base: GBP AI Agent', url: 'https://www.semrush.com/knowledge-base/en/articles/18184323-gbp-ai-agent', publisher: 'Semrush', type: 'vendor-docs', accessed: A },
  { id: 'surfer-kw', title: 'Surfer: keyword research', url: 'https://docs.surferseo.com/en/articles/11891594-keyword-research', publisher: 'Surfer', type: 'vendor-docs', accessed: A },
  { id: 'surfer-mcp', title: 'Surfer MCP', url: 'https://docs.surferseo.com/en/articles/12944186-surfer-mcp', publisher: 'Surfer', type: 'vendor-docs', accessed: A },
  { id: 'surfer-audit', title: 'Surfer: content audit', url: 'https://docs.surferseo.com/en/articles/9182497-content-audit', publisher: 'Surfer', type: 'vendor-docs', accessed: A },
  { id: 'surfer-autoopt', title: 'Surfer: Auto-Optimize', url: 'https://docs.surferseo.com/en/articles/9172781-auto-optimize', publisher: 'Surfer', type: 'vendor-docs', accessed: A },
  { id: 'surfer-tracker', title: 'Surfer: AI Tracker prompt management dashboard', url: 'https://docs.surferseo.com/en/articles/12352664-ai-tracker-prompt-management-dashboard', publisher: 'Surfer', type: 'vendor-docs', accessed: A },
  { id: 'scalenut-planner', title: 'Scalenut Keyword Planner', url: 'https://www.scalenut.com/bootcamp/keyword-planner', publisher: 'Scalenut', type: 'vendor-docs', accessed: A },
  { id: 'scalenut-cruise', title: 'Scalenut Cruise Mode', url: 'https://www.scalenut.com/features/cruise-mode', publisher: 'Scalenut', type: 'vendor-site', accessed: A },
  { id: 'scalenut-optimizer', title: 'Scalenut help: Content Optimizer', url: 'https://www.scalenut.com/helpcategory/content-optimizer', publisher: 'Scalenut', type: 'vendor-docs', accessed: A },
  { id: 'ahrefs-mcp-tools', title: 'Ahrefs MCP tool categories', url: 'https://docs.ahrefs.com/en/mcp/docs/tool-categories', publisher: 'Ahrefs', type: 'vendor-docs', accessed: A },
  { id: 'ahrefs-content-helper', title: 'About the new AI Content Helper', url: 'https://help.ahrefs.com/en/articles/9879434-about-the-new-ai-content-helper', publisher: 'Ahrefs', type: 'vendor-docs', accessed: A },
  { id: 'dataforseo-mcp', title: 'DataForSEO SEO MCP server', url: 'https://dataforseo.com/seo-mcp-server', publisher: 'DataForSEO', type: 'vendor-site', accessed: A },
  { id: 'seranking-prompts', title: 'SE Ranking prompt library', url: 'https://help.seranking.com/hc/en-us/articles/22903914755100-Prompt-library', publisher: 'SE Ranking', type: 'vendor-docs', accessed: A },
  { id: 'seranking-mcp', title: 'SE Ranking SEO MCP server', url: 'https://seranking.com/mcp.html', publisher: 'SE Ranking', type: 'vendor-site', accessed: A },
  { id: 'seranking-audit-api', title: 'SE Ranking Site Audit API', url: 'https://seranking.com/website-audit-api.html', publisher: 'SE Ranking', type: 'vendor-site', accessed: A },
  { id: 'sevisible-prompts', title: 'SE Visible: prompt research', url: 'https://visible.seranking.com/prompt-research/', publisher: 'SE Visible', type: 'vendor-site', accessed: A },
  { id: 'seoai-kw', title: 'SEO.AI keyword research', url: 'https://seo.ai/features/ai-keyword-research', publisher: 'SEO.AI', type: 'vendor-site', accessed: A },
  { id: 'sitebulb-mcp', title: 'Sitebulb: install the Sitebulb MCP plugin in ChatGPT', url: 'https://support.sitebulb.com/en/articles/18472173-chatgpt-install-the-sitebulb-mcp-plugin', publisher: 'Sitebulb', type: 'vendor-docs', accessed: A },
  { id: 'sf-25', title: 'Screaming Frog SEO Spider version 25.0', url: 'https://www.screamingfrog.co.uk/blog/seo-spider-25/', publisher: 'Screaming Frog', type: 'vendor-blog', accessed: A },
  { id: 'jetoctopus-mcp', title: 'JetOctopus MCP', url: 'https://jetoctopus.com/mcp/', publisher: 'JetOctopus', type: 'vendor-site', accessed: A },
  { id: 'jetoctopus-crawls', title: 'JetOctopus MCP can now run your crawls', url: 'https://jetoctopus.com/jetoctopus-mcp-can-now-run-your-crawls/', publisher: 'JetOctopus', type: 'vendor-blog', accessed: A },
  { id: 'marketmuse-briefs', title: 'MarketMuse content brief type examples (PDF)', url: 'https://docs.marketmuse.com/wp-content/uploads/2024/09/MarketMuse-Content-Brief-Type-Examples-updated.pdf#page=2', publisher: 'MarketMuse', type: 'vendor-docs', accessed: A },
  { id: 'marketmuse-optimize', title: 'MarketMuse: update existing content with Optimize', url: 'https://docs.marketmuse.com/applications/how-to-update-existing-content-with-optimize/', publisher: 'MarketMuse', type: 'vendor-docs', accessed: A },
  { id: 'ch-workflow', title: 'Content Harmony: recommended workflow', url: 'https://www.contentharmony.com/docs/what-workflow-do-you-recommend/', publisher: 'Content Harmony', type: 'vendor-docs', accessed: A },
  { id: 'ch-questions', title: 'Content Harmony: AI suggested questions', url: 'https://www.contentharmony.com/updates/ai-suggested-questions/', publisher: 'Content Harmony', type: 'vendor-blog', accessed: A },
  { id: 'clearscope-write', title: 'Clearscope Write', url: 'https://www.clearscope.io/product/write?_sm_nck=1', publisher: 'Clearscope', type: 'vendor-site', accessed: A },
  { id: 'clearscope-decay', title: 'Clearscope: Content Decay view', url: 'https://www.clearscope.io/support/content-decay', publisher: 'Clearscope', type: 'vendor-docs', accessed: A },
  { id: 'rankmath-rewriter', title: 'Rank Math: rewrite a paragraph with Content AI', url: 'https://rankmath.com/kb/content-ai-paragraph-rewriter-tool/', publisher: 'Rank Math', type: 'vendor-docs', accessed: A },
  { id: 'frase-visibility', title: 'Frase AI Visibility', url: 'https://www.frase.io/features/ai-visibility', publisher: 'Frase', type: 'vendor-site', accessed: A },
  { id: 'scrunch-citations', title: 'Scrunch: citation monitoring', url: 'https://scrunch.com/platform/monitoring/citations', publisher: 'Scrunch', type: 'vendor-site', accessed: A },
  { id: 'otterly-mcp', title: 'OtterlyAI MCP server', url: 'https://otterly.ai/features/mcp', publisher: 'OtterlyAI', type: 'vendor-site', accessed: A },
  { id: 'peec-gaps', title: 'Peec AI MCP use case: prompt gaps', url: 'https://peec.ai/mcp-use-cases/prompt-gaps', publisher: 'Peec AI', type: 'vendor-site', accessed: A },
  { id: 'localfalcon-agent', title: 'Local Falcon: Falcon Agent', url: 'https://www.localfalcon.com/features/falcon-agent', publisher: 'Local Falcon', type: 'vendor-site', accessed: A },
  { id: 'uberall-ubi', title: 'Uberall UB-I', url: 'https://uberall.com/en-us/products/ub-i', publisher: 'Uberall', type: 'vendor-site', accessed: A },
  { id: 'synup-ai', title: 'Synup: AI information', url: 'https://synup.com/ai-info', publisher: 'Synup', type: 'vendor-site', accessed: A },
  { id: 'yext-mcp', title: 'Yext MCP overview', url: 'https://help.yext.com/hc/en-us/articles/51251763809435-Yext-MCP-Overview', publisher: 'Yext', type: 'vendor-docs', accessed: A },
  { id: 'brightlocal-insights', title: 'BrightLocal: generate AI Insights for a location', url: 'https://help.brightlocal.com/hc/en-us/articles/31736210231442-How-do-I-generate-AI-Insights-for-a-location', publisher: 'BrightLocal', type: 'vendor-docs', accessed: A },
  // SEO specialists (people lists). Third-party roundups first, then the person's own site.
  { id: 'ahrefs-geo-experts', title: 'AEO and GEO experts ranked by original AI search studies (Ryan Law, Nov 2026)', url: 'https://ahrefs.com/blog/aeo-geo-experts/', publisher: 'Ahrefs', type: 'roundup', accessed: P },
  { id: 'siege-consultants', title: 'Enterprise SEO consultants (updated Aug 2026)', url: 'https://www.siegemedia.com/strategy/enterprise-seo-consultants', publisher: 'Siege Media', type: 'roundup', accessed: P },
  { id: 'birkett-consultants', title: 'Best SEO consultants to hire (updated Dec 2025)', url: 'https://www.alexbirkett.com/best-seo-consultants', publisher: 'Alex Birkett', type: 'roundup', accessed: P },
  { id: 'nogood-geo', title: 'Top GEO and AEO experts to follow (Jul 2026)', url: 'https://nogood.io/blog/top-geo-aeo-experts/', publisher: 'NoGood', type: 'roundup', accessed: P },
  { id: 'conductor-aeo', title: 'AI search and AEO experts to follow (Jul 2026)', url: 'https://www.conductor.com/academy/aeo-experts/', publisher: 'Conductor', type: 'roundup', accessed: P },
  { id: 'gtm8020-saas', title: 'SEO specialists for B2B SaaS (updated Nov 2026)', url: 'https://www.gtm8020.com/blog/seo-specialists-b2b-saas', publisher: 'GTM 80/20', type: 'roundup', accessed: P },
  { id: 'onelittleweb-ecom', title: 'Ecommerce SEO experts', url: 'https://onelittleweb.com/data-studies/ecommerce-seo-experts/', publisher: 'One Little Web', type: 'roundup', accessed: P },
  { id: 'wix-luke-carthy', title: 'SEO Learning Hub expert profile: Luke Carthy', url: 'https://www.wix.com/seo/learn/experts/luke-carthy', publisher: 'Wix', type: 'profile', accessed: P },
  { id: 'brodie-about', title: 'About Brodie Clark', url: 'https://brodieclark.com/about/', publisher: 'Brodie Clark', type: 'personal-site', accessed: P },
  { id: 'stefan-home', title: 'Stefan Tasevski: SEO and GEO Lead', url: 'https://stefantasevski.com/', publisher: 'Stefan Tasevski', type: 'personal-site', accessed: P },
  { id: 'stefan-tyres', title: 'Case study: Tyres Online', url: 'https://stefantasevski.com/case-studies/tyres-online/', publisher: 'Stefan Tasevski', type: 'personal-site', accessed: P },
];

export const sourceById = Object.fromEntries(sources.map((s) => [s.id, s]));
export const sourceByUrl = Object.fromEntries(sources.map((s) => [s.url, s]));
