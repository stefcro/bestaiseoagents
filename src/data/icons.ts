export const taskIcon: Record<string, string> = {
  'keyword-research': 'search',
  'technical-audits': 'scan-search',
  'content-briefs': 'clipboard-list',
  'content-refreshes': 'refresh-cw',
  'ai-search-visibility': 'sparkles',
  'local-seo': 'map-pin',
};
export function modeIcon(mode: string) {
  const m = mode.toLowerCase();
  if (m.includes('ai-assisted')) return 'wand-sparkles';
  if (m.includes('built-in')) return 'message-square';
  if (m.includes('connected')) return 'plug';
  if (m.includes('approval')) return 'shield-check';
  if (m.includes('developer')) return 'code';
  if (m.includes('beta')) return 'flask-conical';
  if (m.includes('autonomous')) return 'rocket';
  return 'sliders-horizontal';
}
