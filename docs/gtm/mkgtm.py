import json, sys
src = json.load(open(sys.argv[1]))
cv = src['containerVersion']
ACC, CON = cv['accountId'], cv['containerId']
GA4 = 'G-ESBV1ZHBZ5'
FOLDER = '100'
nid = [100]
def new_id():
    nid[0] += 1; return str(nid[0])
def T(k, v): return {'type': 'TEMPLATE', 'key': k, 'value': v}
def B(k, v): return {'type': 'BOOLEAN', 'key': k, 'value': 'true' if v else 'false'}

dlv_names = ['page_type','page_id','click_target','link_url','link_text','entity_type','entity_id','entity_name',
  'item_list_id','item_list_name','position','placement_type','agent_a','agent_b','comparison_id','search_term',
  'search_scope','result_count','directory','filter_name','filter_value','action','question','form_id','lead_type',
  'error_type','field','missing_path','referrer','analytics_consent','consent_source','consent_region','task','setup','budget','results']
variables = []
for n in dlv_names:
    variables.append({'accountId': ACC, 'containerId': CON, 'variableId': new_id(), 'name': f'DLV - {n}', 'type': 'v',
      'parameter': [{'type': 'INTEGER', 'key': 'dataLayerVersion', 'value': '2'}, B('setDefaultValue', False), T('name', n)],
      'parentFolderId': FOLDER})
for name, val in [('Const - GA4 Measurement ID', GA4), ('Const - Clarity Project ID', 'ztha4n5xb9')]:
    variables.append({'accountId': ACC, 'containerId': CON, 'variableId': new_id(), 'name': name, 'type': 'c',
      'parameter': [T('value', val)], 'parentFolderId': FOLDER})

def ce(name, regex, filt=None):
    t = {'accountId': ACC, 'containerId': CON, 'triggerId': new_id(), 'name': name, 'type': 'CUSTOM_EVENT',
      'customEventFilter': [{'type': 'MATCH_REGEX', 'parameter': [T('arg0', '{{_event}}'), T('arg1', regex)]}],
      'parentFolderId': FOLDER}
    if filt: t['filter'] = filt
    return t
GRANTED = [{'type': 'EQUALS', 'parameter': [T('arg0', '{{DLV - analytics_consent}}'), T('arg1', 'granted')]}]
tr_ecom = ce('CE - Listing ecommerce events (consent granted)', '^(view_item_list|select_item|view_item)$', GRANTED)
interactions = ['agent_outbound_click','view_comparison','search','directory_filter','faq_open','cta_click',
  'submit_agent_start','generate_lead','submit_agent_error','page_not_found','picker_change']
tr_int = ce('CE - Interaction events (consent granted)', '^(' + '|'.join(interactions) + ')$', GRANTED)
tr_consent = ce('CE - Analytics consent granted', '^(consent_update|consent_ready)$', GRANTED)

def params_table(names):
    return {'type': 'LIST', 'key': 'eventSettingsTable', 'list': [
      {'type': 'MAP', 'map': [T('parameter', n), T('parameterValue', '{{DLV - %s}}' % n)]} for n in names]}
def ga4_event(name, trig, names, ecom):
    p = [T('eventName', '{{Event}}'), T('measurementIdOverride', '{{Const - GA4 Measurement ID}}'), params_table(names)]
    if ecom: p += [B('sendEcommerceData', True), T('getEcommerceDataFrom', 'dataLayer')]
    return {'accountId': ACC, 'containerId': CON, 'tagId': new_id(), 'name': name, 'type': 'gaawe', 'parameter': p,
      'firingTriggerId': [trig['triggerId']], 'tagFiringOption': 'ONCE_PER_EVENT', 'parentFolderId': FOLDER,
      'consentSettings': {'consentStatus': 'NOT_SET'}}
tags = [
  ga4_event('GA4 Event - Listing impressions, clicks, detail views', tr_ecom,
            ['page_type','page_id','item_list_id','click_target','link_url','entity_type','entity_id'], True),
  ga4_event('GA4 Event - Interactions', tr_int,
            [n for n in dlv_names if n not in ('analytics_consent','consent_source','consent_region','item_list_name')], False),
]
clarity_html = '''<script type="text/javascript">
  (function(c,l,a,r,i,t,y){
      c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
      t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
      y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
  })(window, document, "clarity", "script", "{{Const - Clarity Project ID}}");
  window.clarity('consent');
</script>'''
tags.append({'accountId': ACC, 'containerId': CON, 'tagId': new_id(), 'name': 'Microsoft Clarity (consent granted)', 'type': 'html',
  'parameter': [T('html', clarity_html), B('supportDocumentWrite', False)],
  'firingTriggerId': [tr_consent['triggerId']], 'tagFiringOption': 'ONCE_PER_LOAD', 'parentFolderId': FOLDER,
  'consentSettings': {'consentStatus': 'NOT_SET'}})

out = json.loads(json.dumps(src))
v = out['containerVersion']
# Region-based consent: Stef's Google tag (GA4 config) fires once per page when analytics_consent = granted,
# instead of on All Pages. Opt-in countries: only after Accept. Elsewhere: on load unless Reject was stored.
for t in v.get('tag', []):
    if t.get('type') == 'googtag' or t.get('name', '').startswith('Google Analytics'):
        t['firingTriggerId'] = [tr_consent['triggerId']]
        t['tagFiringOption'] = 'ONCE_PER_LOAD'
v['tag'] = v.get('tag', []) + tags
v['trigger'] = v.get('trigger', []) + [tr_ecom, tr_int, tr_consent]
v['variable'] = v.get('variable', []) + variables
v['folder'] = v.get('folder', []) + [{'accountId': ACC, 'containerId': CON, 'folderId': FOLDER, 'name': 'Best AI SEO Agents - listing analytics'}]
have = {b['type'] for b in v.get('builtInVariable', [])}
for t, n in [('EVENT', 'Event'), ('PAGE_PATH', 'Page Path'), ('PAGE_URL', 'Page URL'), ('REFERRER', 'Referrer'), ('CLICK_URL', 'Click URL')]:
    if t not in have: v.setdefault('builtInVariable', []).append({'accountId': ACC, 'containerId': CON, 'type': t, 'name': n})
for k in ('fingerprint', 'tagManagerUrl'): pass
json.dump(out, open(sys.argv[2], 'w'), indent=2, ensure_ascii=False)
print(len(v['tag']), 'tags', len(v['trigger']), 'triggers', len(v['variable']), 'variables')
