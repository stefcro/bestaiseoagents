// Tracking plan: see docs/TRACKING.md. All events go to window.dataLayer for GTM.
// GTM loads on every page from Stef's snippet in Base.astro (no Consent Mode defaults, by Stef's choice).
// Region-based consent: /api/geo says whether the visitor's country needs opt-in (EU/EEA, UK, CH).
//   opt-in countries: no analytics until Accept.  Everywhere else: analytics on unless the visitor clicks Reject.
// GTM tags (GA4 + Clarity) fire only while analytics_consent = granted; see docs/gtm.
type Dict = Record<string, unknown>;
type Consent = 'granted' | 'denied';
const w = window as unknown as { dataLayer: unknown[]; __page: Dict; __entity: Dict | null; clarity?: (...a: unknown[]) => void; gtag: (...a: unknown[]) => void };
w.dataLayer = w.dataLayer || [];
w.gtag = w.gtag || function () { w.dataLayer.push(arguments); };
const KEY = 'site_consent';
const REGION_KEY = 'site_consent_region';

// Events wait until the consent state is known, so GTM always sees analytics_consent first.
let ready = false;
const pending: Dict[] = [];
function send(o: Dict) { if (ready) w.dataLayer.push(o); else pending.push(o); }
function push(event: string, params: Dict = {}) {
  send({ event, ...w.__page, ...params });
}
function pushEcom(event: string, ecommerce: Dict, params: Dict = {}) {
  send({ ecommerce: null });
  send({ event, ...w.__page, ...params, ecommerce });
}

/* Consent */
function applyConsent(value: Consent, fresh: boolean, source: string) {
  w.gtag('consent', 'update', { analytics_storage: value });
  if (value === 'denied' && typeof w.clarity === 'function') w.clarity('consent', false);
  w.dataLayer.push({ event: fresh ? 'consent_update' : 'consent_ready', ...w.__page, analytics_consent: value, consent_source: source, consent_region: region });
  if (!ready) { ready = true; pending.splice(0).forEach((o) => w.dataLayer.push(o)); }
}
const banner = document.getElementById('consent');
const bannerText = document.getElementById('consent-text');
const acceptBtn = document.querySelector<HTMLButtonElement>('[data-consent="granted"]');
let region: 'opt_in' | 'opt_out' = (sessionStorage.getItem(REGION_KEY) as 'opt_in' | 'opt_out') || 'opt_in';
function showBanner() {
  if (!banner) return;
  if (region === 'opt_out') {
    if (bannerText) bannerText.innerHTML = 'We use analytics cookies to see which pages and listings are useful. Choose Reject to turn them off. See our <a href="/privacy/">privacy policy</a>.';
    if (acceptBtn) acceptBtn.textContent = 'OK';
  }
  banner.hidden = false;
}
async function getRegion(): Promise<'opt_in' | 'opt_out'> {
  const cached = sessionStorage.getItem(REGION_KEY) as 'opt_in' | 'opt_out' | null;
  if (cached) return cached;
  try {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 2000);
    const r = await fetch('/api/geo/', { signal: ctl.signal, headers: { Accept: 'application/json' } });
    clearTimeout(t);
    const d = await r.json();
    const v = d.optIn === false ? 'opt_out' : 'opt_in';
    sessionStorage.setItem(REGION_KEY, v);
    return v;
  } catch { return 'opt_in'; }
}
const stored = localStorage.getItem(KEY) as Consent | null;
(async () => {
  region = await getRegion();
  if (stored) { applyConsent(stored, false, 'stored'); return; }
  showBanner();
  // Outside opt-in regions analytics runs by default until the visitor clicks Reject.
  applyConsent(region === 'opt_out' ? 'granted' : 'denied', false, 'region_default');
})();
document.querySelectorAll<HTMLButtonElement>('[data-consent]').forEach((b) =>
  b.addEventListener('click', () => {
    const v = b.dataset.consent as Consent;
    localStorage.setItem(KEY, v);
    if (banner) banner.hidden = true;
    applyConsent(v, true, 'banner');
  }),
);
document.querySelectorAll('[data-consent-open]').forEach((b) => b.addEventListener('click', showBanner));

/* Menu */
const menuBtn = document.querySelector<HTMLButtonElement>('.menu-btn');
const navEl = document.getElementById('nav');
menuBtn?.addEventListener('click', () => {
  const open = navEl?.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(!!open));
});

/* Items */
function itemFrom(el: HTMLElement, index?: number): Dict {
  return {
    item_id: el.dataset.item,
    item_name: el.dataset.name,
    item_brand: el.dataset.name,
    item_category: 'agent',
    item_category2: el.dataset.mode || '',
    item_category3: el.dataset.cats || '',
    item_variant: 'organic',
    item_list_id: el.dataset.list,
    item_list_name: el.dataset.list,
    index: index ?? Number(el.dataset.position || 0),
    curated_position: el.dataset.rank ? Number(el.dataset.rank) : undefined,
    editorial_score: el.dataset.score ? Number(el.dataset.score) : undefined,
    filter_state: location.search.replace(/^\?/, ''),
  };
}
function visibleIndex(el: HTMLElement) {
  const list = el.dataset.list;
  const all = Array.from(document.querySelectorAll<HTMLElement>(`[data-item][data-list="${list}"]`)).filter((x) => !x.hidden);
  return all.indexOf(el) + 1;
}

/* view_item_list: >=50% visible for >=1s, once per item and filter state; batched every 2s */
const seen = new Set<string>();
const timers = new Map<Element, number>();
let queue: HTMLElement[] = [];
const io = new IntersectionObserver((entries) => {
  for (const e of entries) {
    const el = e.target as HTMLElement;
    if (e.isIntersecting) {
      timers.set(el, window.setTimeout(() => {
        const key = `${el.dataset.list}|${el.dataset.item}|${location.search}`;
        if (!el.hidden && !seen.has(key)) { seen.add(key); queue.push(el); }
      }, 1000));
    } else {
      clearTimeout(timers.get(el));
    }
  }
}, { threshold: 0.5 });
document.querySelectorAll<HTMLElement>('[data-item]').forEach((el) => io.observe(el));
setInterval(() => {
  if (!queue.length) return;
  const byList = new Map<string, HTMLElement[]>();
  for (const el of queue.splice(0, 20)) byList.set(el.dataset.list!, [...(byList.get(el.dataset.list!) || []), el]);
  for (const [list, els] of byList)
    pushEcom('view_item_list', { item_list_id: list, item_list_name: list, items: els.map((el) => itemFrom(el, visibleIndex(el))) }, { item_list_id: list });
}, 2000);

/* Clicks */
document.addEventListener('click', (ev) => {
  const a = (ev.target as HTMLElement).closest('a, button') as HTMLAnchorElement | null;
  if (!a) return;
  const item = a.closest<HTMLElement>('[data-item]');
  if (item) {
    pushEcom('select_item', { item_list_id: item.dataset.list, item_list_name: item.dataset.list, items: [itemFrom(item, visibleIndex(item))] },
      { click_target: a.dataset.click || 'other', link_url: a.href || '' });
  }
  const out = a.dataset.outbound;
  if (out) {
    push('agent_outbound_click', {
      entity_type: 'agent', entity_id: out, entity_name: item?.dataset.name || w.__entity?.name || out,
      item_list_id: item?.dataset.list || 'profile', position: item ? visibleIndex(item) : 0,
      placement_type: 'organic', link_url: a.href,
    });
  }
  if (a.dataset.cta) push('cta_click', { click_target: a.dataset.cta, link_url: a.href || '', link_text: (a.textContent || '').trim().slice(0, 100) });
});

/* FAQ */
document.querySelectorAll<HTMLDetailsElement>('.faq details').forEach((d) =>
  d.addEventListener('toggle', () => { if (d.open) push('faq_open', { question: d.querySelector('summary')?.textContent || '' }); }),
);

/* Profile view */
if (w.__entity) {
  pushEcom('view_item', { items: [{ item_id: w.__entity.id, item_name: w.__entity.name, item_category: w.__entity.type }] },
    { entity_type: w.__entity.type, entity_id: w.__entity.id });
}
if (w.__entity?.type === 'comparison') {
  push('view_comparison', { agent_a: w.__entity.agent_a, agent_b: w.__entity.agent_b, comparison_id: w.__entity.id });
}
if (w.__page.page_type === '404') push('page_not_found', { missing_path: location.pathname, referrer: document.referrer });

/* Directory filters and search */
const dir = document.querySelector<HTMLElement>('[data-directory]');
if (dir) {
  const q = dir.querySelector<HTMLInputElement>('#q')!;
  const mode = dir.querySelector<HTMLSelectElement>('#mode')!;
  const task = dir.querySelector<HTMLSelectElement>('#task')!;
  const count = dir.querySelector<HTMLElement>('#count')!;
  const empty = dir.querySelector<HTMLElement>('#empty')!;
  const cards = Array.from(dir.querySelectorAll<HTMLElement>('[data-item]'));
  const params = new URLSearchParams(location.search);
  q.value = params.get('q') || ''; mode.value = params.get('mode') || ''; task.value = params.get('task') || '';
  let t: number | undefined;
  const apply = (source?: string) => {
    const term = q.value.trim().toLowerCase();
    let n = 0;
    for (const c of cards) {
      const ok = (!term || (c.textContent || '').toLowerCase().includes(term)) && (!mode.value || c.dataset.mode === mode.value) && (!task.value || (c.dataset.cats || '').split(' ').includes(task.value));
      c.hidden = !ok; if (ok) n++;
    }
    count.textContent = `${n} of ${cards.length} agents`;
    empty.hidden = n > 0;
    const p = new URLSearchParams();
    if (q.value) p.set('q', q.value); if (mode.value) p.set('mode', mode.value); if (task.value) p.set('task', task.value);
    history.replaceState(null, '', p.toString() ? `?${p}` : location.pathname);
    if (source === 'search') { clearTimeout(t); t = window.setTimeout(() => push('search', { search_term: q.value, search_scope: 'directory', result_count: n }), 800); }
    if (source === 'mode' || source === 'task') {
      const el = source === 'mode' ? mode : task;
      push('directory_filter', { directory: 'agents', filter_name: source, filter_value: el.value, action: el.value ? 'add' : 'remove', result_count: n });
    }
  };
  q.addEventListener('input', () => apply('search'));
  mode.addEventListener('change', () => apply('mode'));
  task.addEventListener('change', () => apply('task'));
  apply();
}

/* Forms: progressive enhancement */
document.querySelectorAll<HTMLFormElement>('form[data-form]').forEach((form) => {
  const id = form.dataset.form!;
  const status = form.querySelector<HTMLElement>('.form-status');
  let started = false;
  form.addEventListener('focusin', () => { if (!started) { started = true; push('submit_agent_start', { form_id: id }); } });
  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const btn = form.querySelector<HTMLButtonElement>('button[type=submit]');
    if (btn) btn.disabled = true;
    if (status) status.textContent = 'Sending…';
    try {
      const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw Object.assign(new Error(data.error || 'server'), { field: data.field });
      push('generate_lead', { form_id: id, lead_type: id });
      if (status) status.textContent = 'Thanks. We received it and will reply by email.';
      form.reset();
    } catch (e) {
      const err = e as Error & { field?: string };
      push('submit_agent_error', { form_id: id, error_type: err.message, field: err.field || '' });
      if (status) status.textContent = err.message === 'server' ? 'Something went wrong. Please try again.' : err.message;
    } finally { if (btn) btn.disabled = false; }
  });
});
