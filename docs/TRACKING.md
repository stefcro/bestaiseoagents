# Tracking plan: bestaiseoagents.com

Adapted from the bestcroagencies.com plan (/mnt/project-files/TRACKING.md). All events go to `window.dataLayer`; Google Tag Manager container **GTM-55GZJ2JH** sends them to GA4 **G-ESBV1ZHBZ5**. Source: `src/scripts/tracking.ts`.

## Loading
- GTM loads on every page from Stef's snippet at the top of `<head>` (`gtm.js` + `gtag('js')`). There is no Consent Mode default script, by Stef's choice.
- The cookie banner pushes `consent_update` (on click) or `consent_ready` (stored choice) with `analytics_consent`. The choice is kept in `localStorage.site_consent`.
- Microsoft Clarity (`ztha4n5xb9`) is a GTM Custom HTML tag that fires only on those events with `analytics_consent = granted`, and calls `clarity('consent')`.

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
| `submit_agent_start` / `generate_lead` / `submit_agent_error` | Submit or contact form | `form_id`, `lead_type`, `error_type`, `field` |
| `page_not_found` | 404 | `missing_path`, `referrer` |
| `consent_update` / `consent_ready` | Cookie choice | `analytics_consent` |

Every event carries `page_type` and `page_id` (for example `agent:surfer`, `ranking:keyword-research`, `compare:surfer-vs-clearscope`).

## Items
`item_id` (agent id), `item_name`, `item_brand`, `item_category` = `agent`, `item_category2` = mode, `item_category3` = task, `item_variant` = `organic`, `item_list_id`, `index` (visible position), `curated_position` (rank in the task), `editorial_score` (fit out of 100), `filter_state`.

List ids: `home_top3_{task}`, `home_agent_cards`, `agent_directory`, `best_{task}`, `best_{task}_reasons`, `best_{task}_also`, `compare_{pair}`, `alternatives_{agent}_{task}`, `profile_alternatives:{agent}`.

## GTM import
File: `docs/gtm/GTM-55GZJ2JH-bestaiseoagents-import.json` (built on Stef's export of workspace 4). It keeps the existing Google tag and adds, in folder "Best AI SEO Agents - listing analytics": 34 data layer variables, 2 constants, 3 custom event triggers, `GA4 Event - Listing impressions, clicks, detail views`, `GA4 Event - Interactions` and `Microsoft Clarity (after cookie Accept)`.

Import: GTM > Admin > Import Container > file > existing workspace > **Merge** > **Rename conflicting** > Confirm. Preview with Tag Assistant on bestaiseoagents.com, then Submit > Publish.

## GA4 setup
1. Item-scoped custom dimensions: `curated_position`, `editorial_score`, `filter_state`.
2. Event-scoped custom dimensions: `page_type`, `page_id`, `click_target`, `entity_id`, `entity_type`, `item_list_id`, `placement_type`, `search_scope`, `filter_name`, `filter_value`, `directory`, `agent_a`, `agent_b`, `task`.
3. Key events: `generate_lead`, `agent_outbound_click`.
4. Turn on BigQuery export for per-vendor statistics (impressions, average position, listing CTR, profile views, website referrals, comparison views).
