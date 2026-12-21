# Tracking plan: bestaiseoagents.com

Adapted from the bestcroagencies.com plan (/mnt/project-files/TRACKING.md). All events go to `window.dataLayer`; Google Tag Manager container **GTM-55GZJ2JH** sends them to GA4 **G-ESBV1ZHBZ5**. Source: `src/scripts/tracking.ts`.

## Loading
- GTM loads on every page from Stef's snippet at the top of `<head>` (`gtm.js` + `gtag('js')`). There is no Consent Mode default script, by Stef's choice.
- **Region-based consent.** `/api/geo/` reads Vercel's `x-vercel-ip-country` and returns `optIn`. Opt-in countries (EU 27, Iceland, Liechtenstein, Norway, UK, Switzerland and the Crown dependencies; list in `src/pages/api/geo.ts`) get no analytics until they click Accept. Everywhere else analytics runs by default, and stops only if the visitor clicks Reject. Unknown country is treated as opt-in. The region is cached in `sessionStorage.site_consent_region`.
- The site pushes `consent_ready` once the state is known (stored choice, or the region default), then `consent_update` on a banner click, each with `analytics_consent` (granted/denied), `consent_source` (stored, region_default, banner) and `consent_region` (opt_in, opt_out). All other events wait in a queue until `consent_ready` is pushed. The choice is kept in `localStorage.site_consent`.
- In GTM, every tag fires only while `analytics_consent = granted`: Stef's Google tag (GA4 config) and Microsoft Clarity (`ztha4n5xb9`) fire once per page on `consent_ready`/`consent_update` with granted; both GA4 event triggers carry the same filter. Reject also sends `gtag('consent','update',{analytics_storage:'denied'})` and `clarity('consent', false)` for the current page.

## Events
| Event | When | Key parameters |
| --- | --- | --- |
| `view_item_list` | Listing item ≥50% visible ≥1s; once per list/item/filter state; batched every 2s | `item_list_id`, `ecommerce.items[]` |
| `select_item` | Click inside a listing item | `click_target` (`profile`, `name`, `website`, …), `link_url`, `ecommerce.items[0]` |
| `view_item` | Agent profile, alternatives or comparison page | `entity_type`, `entity_id`, `ecommerce.items[0]` |
| `agent_outbound_click` | Click to a vendor website | `entity_id`, `entity_name`, `item_list_id`, `position`, `placement_type`, `link_url` |
| `view_comparison` | Comparison page view | `agent_a`, `agent_b`, `comparison_id` |
| `search` | Directory search (debounced) | `search_term`, `search_scope`, `result_count` |
| `directory_filter` | Directory task/mode filter | `directory`, `filter_name`, `filter_value`, `action`, `result_count` |
| `picker_change` | Agent finder answer changed | `task`, `setup`, `budget`, `results` |
| `faq_open` | FAQ expanded | `question` |
| `cta_click` | Tagged hero/header links | `click_target`, `link_url`, `link_text` |
| `submit_agent_start` / `generate_lead` / `submit_agent_error` | Submit, contact or pre-footer quick submission form (`form_id` = `quick_submit`) | `form_id`, `lead_type`, `error_type`, `field` |
| `page_not_found` | 404 | `missing_path`, `referrer` |
| `consent_update` / `consent_ready` | Consent state known / banner click | `analytics_consent`, `consent_source`, `consent_region` |

Every event carries `page_type` and `page_id` (for example `agent:surfer`, `ranking:keyword-research`, `compare:surfer-vs-clearscope`).

## Items
`item_id` (agent id), `item_name`, `item_brand`, `item_category` = `agent`, `item_category2` = mode, `item_category3` = task, `item_variant` = `organic`, `item_list_id`, `index` (visible position), `curated_position` (rank in the task), `editorial_score` (fit out of 100), `filter_state`.

List ids: `home_top3_{task}`, `home_agent_cards`, `agent_directory`, `best_{task}`, `best_{task}_reasons`, `best_{task}_also`, `compare_{pair}`, `alternatives_{agent}_{task}`, `profile_alternatives:{agent}`.

## GTM import
File: `docs/gtm/GTM-55GZJ2JH-bestaiseoagents-import.json` (built on Stef's export of workspace 4). It keeps the existing Google tag and adds, in folder "Best AI SEO Agents - listing analytics": 36 data layer variables, 2 constants, 3 custom event triggers (all filtered on `analytics_consent = granted`), `GA4 Event - Listing impressions, clicks, detail views`, `GA4 Event - Interactions` and `Microsoft Clarity (consent granted)`. It also moves the existing Google tag from All Pages to `CE - Analytics consent granted` (once per page). Rebuild with `python3 docs/gtm/mkgtm.py <export.json> <out.json>`.

Import: GTM > Admin > Import Container > file > existing workspace > **Merge** > **Rename conflicting** > Confirm. Preview with Tag Assistant on bestaiseoagents.com, then Submit > Publish.

## GA4 setup
1. Item-scoped custom dimensions: `curated_position`, `editorial_score`, `filter_state`.
2. Event-scoped custom dimensions: `page_type`, `page_id`, `click_target`, `entity_id`, `entity_type`, `item_list_id`, `placement_type`, `search_scope`, `filter_name`, `filter_value`, `directory`, `agent_a`, `agent_b`, `task`.
3. Key events: `generate_lead`, `agent_outbound_click`.
4. Turn on BigQuery export for per-vendor statistics (impressions, average position, listing CTR, profile views, website referrals, comparison views).
