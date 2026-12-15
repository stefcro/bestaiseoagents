# Tracking plan

All events go to `window.dataLayer` for **Google Tag Manager**. GA4 and Microsoft Clarity are configured as tags inside GTM (container ID in `PUBLIC_GTM_ID`). Source: `src/scripts/tracking.ts`.

The design goal is data we can later show to each agent ("your listing was seen 4,210 times at an average position of 2.3 and clicked 188 times"), so every listing event carries a stable `item_id` equal to the agent's record ID.

## Consent

- Consent Mode v2 defaults: `analytics_storage`, `ad_storage`, `ad_user_data`, `ad_personalization` all **denied**.
- Accept sets `analytics_storage: granted` and pushes `consent_update`. The choice is stored in `localStorage.site_consent`.
- In GTM: GA4 tags use built-in consent checks; the Clarity tag must require `analytics_storage` (and call `clarity('consent')`).
- Events are always pushed to the dataLayer; GTM and Consent Mode decide what is sent. The optional first-party collector only receives events after consent.

## Events

| Event | When | Key parameters |
| --- | --- | --- |
| `view_item_list` | Listing items ≥50% visible for ≥1s; once per list, item and filter state per page view; batched every 2s (max 20 items) | `item_list_id`, `item_list_name`, `ecommerce.items[]` |
| `select_item` | Click on anything inside a listing item | `click_target` (`profile`, `name`, `compare`, `website`, `disclosure`, `case_study`), `link_url`, `ecommerce.items[0]` |
| `agent_outbound_click` | Click to an agent or tool website (from a list or a profile) | `entity_type`, `entity_id`, `entity_name`, `item_list_id`, `position`, `placement_type`, `link_url` |
| `view_item` | Agent, tool or comparison page view | `ecommerce.items[0]`, `entity_type`, `entity_id` |
| `view_comparison` | Comparison page view | `agent_a`, `agent_b`, `comparison_id` |
| `search` | Directory or homepage search (debounced) | `search_term`, `search_scope`, `result_count` |
| `directory_filter` | Filter added, removed or reset | `directory`, `filter_name`, `filter_value`, `action`, `result_count` |
| `directory_sort` | Sort changed | `directory`, `sort_by` |
| `faq_open` | FAQ expanded | `question` |
| `cta_click` | Tagged non-listing link (hero, hubs, guides) | `click_target`, `link_url`, `link_text` |
| `submit_agent_start` | First focus in the submission form | `form_id` |
| `generate_lead` | Agent submission succeeded | `form_id`, `lead_type` |
| `submit_agent_error` | Validation or server error | `form_id`, `error_type`, `field` |
| `page_not_found` | 404 page view | `missing_path`, `referrer` |
| `consent_update` / `consent_ready` | Consent choice | `analytics_consent` |

Every event also has `page_type` (home, directory, agent_profile, ranking, comparison, article, ...) and `page_id` (for example `agent:wavesy`, `ranking:saas`).

## Item schema (GA4 ecommerce items)

| Key | Meaning | Example |
| --- | --- | --- |
| `item_id` | Stable record ID | `wavesy` |
| `item_name` / `item_brand` | Display name | `Wavesy` |
| `item_category` | Entity type | `agent`, `platform`, `comparison` |
| `item_category2` | Specialization (agent) or tool category | `cro-led` |
| `item_category3` | Business types | `saas,b2b,b2c` |
| `item_category4` | AI readiness level | `advanced` |
| `item_variant` | Placement type | `organic`, `editor_pick` (future: `sponsored`) |
| `item_list_id` / `item_list_name` | Where it was shown | `home_ranking_table`, `best_saas`, `agent_directory` |
| `index` | Position among **visible** items in that list (reflects filters and sort) | `3` |
| `overall_rank` | Overall rank at render time | `2` |
| `curated_position` | Position in a curated ranking | `1` |
| `editorial_score` | Score at render time | `8.3` |
| `filter_state` | URL query when shown | `spec=cro-only&ind=health-wellness` |

### List IDs

`home_ranking_table`, `home_leader_feature`, `home_agent_cards`, `home_platform_cards`, `home_ranking_hubs`, `agent_directory`, `platform_directory`, `best_{slug}` and `best_{slug}_reasons`, `compare_{slug}`, `profile_alternatives:{id}`, `ranking_index_{group}`, `topic_tools_{slug}`, `report_{year}_top10`.

## GA4 setup checklist

1. Register custom **item-scoped** dimensions: `overall_rank`, `curated_position`, `editorial_score`, `filter_state` (GA4 allows 10 item-scoped custom dimensions).
2. Register **event-scoped** dimensions: `page_type`, `page_id`, `click_target`, `entity_id`, `entity_type`, `placement_type`, `item_list_id`, `search_scope`, `filter_name`, `filter_value`, `directory`.
3. Mark `generate_lead` and `agent_outbound_click` as key events.
4. Turn on the **BigQuery export** (free, daily + streaming). Vendor statistics should be computed from BigQuery, not the GA4 UI, to avoid sampling and thresholds.
5. Built-in reports to use: Monetization > Ecommerce purchases > Item list name / Item ID gives "items viewed in list", "items clicked in list" and item list CTR per agent and per list.

## Vendor metrics (from BigQuery)

| Metric | Definition |
| --- | --- |
| Impressions | count of items in `view_item_list` with `item_id = X` |
| Average position | mean `index` across those impressions, by list |
| Listing CTR | `select_item` / impressions, by list |
| Profile views | `view_item` with `entity_id = X` |
| Website referrals | `agent_outbound_click` with `entity_id = X` |
| Comparison views | `view_comparison` where X is `agent_a` or `agent_b` |
| Share of voice | impressions of X / all agent impressions, by list |

## Optional first-party collector

Set `PUBLIC_COLLECT_ENDPOINT` to a URL that accepts JSON via `navigator.sendBeacon`. After consent, every event is also sent there with a session ID (`sessionStorage`), path and referrer. This is the planned feed for vendor dashboards (see `docs/CMS-PLAN.md`). Disabled by default.

## GTM import

`docs/gtm/GTM-MSKWKGQC-cro-index-import.json` is built on the live container export (GTM-MSKWKGQC, GA4 `G-9ZKE3KXPBE`). It keeps the existing Google tag and settings and adds, in the folder "CRO Agent Index - listing analytics":

| Item | What it does |
| --- | --- |
| 31 Data Layer Variables (`DLV - …`) | Read the event parameters listed above |
| `CE - Listing ecommerce events` | `view_item_list`, `select_item`, `view_item` |
| `CE - Interaction events` | `agent_outbound_click`, `view_comparison`, `search`, `directory_filter`, `directory_sort`, `faq_open`, `cta_click`, `submit_agent_start`, `generate_lead`, `submit_agent_error`, `page_not_found` |
| `CE - Analytics consent granted` | `consent_update` / `consent_ready` with `analytics_consent = granted` |
| `GA4 Event - Listing impressions, clicks, detail views` | Sends the ecommerce events with `items[]` from the dataLayer |
| `GA4 Event - Interactions` | Sends the interaction events with their parameters |
| `Microsoft Clarity (after analytics consent)` | Loads Clarity only with `analytics_storage` consent. **Imported paused**: set the `Clarity Project ID` constant, then unpause |

Import: GTM > Admin > Import Container > choose the file > workspace "Default" (or a new one) > **Merge** > **Rename conflicting tags, triggers and variables**. Preview with Tag Assistant, then publish.

GA4 tags rely on Google's built-in consent checks (Consent Mode v2 defaults are set in the page before GTM loads).
