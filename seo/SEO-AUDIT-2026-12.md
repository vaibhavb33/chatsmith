# DummyDetail.com: full-site SEO audit and implementation (14 December 2026)

This report separates **what was implemented** (live after deploy) from **recommendations** (not done, with reasons). Working files are in `seo/audit/`.

| File | Contents |
|---|---|
| `seo/audit/url-inventory.csv` | Every URL (107) with type, status, indexability, canonical, title, description, H1, H2s, word count, keyword, intent, internal links, schema, thin/duplicate flags and action |
| `seo/audit/keyword-map.csv` | One primary keyword per indexable URL (93), secondary keywords, intent, autocomplete evidence and question queries |
| `seo/audit/keyword-database.csv` | 2,859 autocomplete rows: seed, suggestion, country, language, target URL, question flag |
| `seo/audit/metadata-changes.csv` | Old vs new title, description and H1 for every changed page |
| `seo/audit/competitors.md` | Competitor matrix and gap analysis |
| `seo/keyword-map-platforms.md` | Keyword choice and index decision for each platform page |
| `seo/content-calendar.md` | 90-day content plan, updated with this research |
| `seo/CHANGELOG.md` | Implementation changelog |

## 1. Method and limits (read first)

- **What the product is:** a static site built by `src/build.mjs` (not Next.js). Every page is pre-rendered HTML; only the editor needs JavaScript. Hosted on the owner's VPS (nginx), auto-deployed from `main`.
- **Crawl:** every built page was parsed: title, description, canonical, robots, H1/H2, visible words in `<main>` excluding the editor, internal links, JSON-LD, and 5-word-shingle overlap with every other page. Live HTTP status was checked on the production domain.
- **Keyword research:** Google autocomplete (en-US), with question modifiers ("how to make…", "can you…", "is…", "…free", "…app") for every indexable page, plus two seeds per platform. That gives 2,859 suggestion rows.
- **Not available:** search volume, keyword difficulty, CPC, rankings, backlink and traffic data. There is no access to Ahrefs, SEMrush or Keyword Planner, and Search Console, GA4 and Bing Webmaster Tools are not yet set up or shared. These fields are marked **unavailable**; nothing was estimated. The Ahrefs and Similarweb connectors exist in this workspace but need authorising (`/mcp`).
- **Competitors:** identified from live search results for 6 core queries; 7 competitor pages were read directly.
- **Performance:** the PageSpeed Insights API quota was exhausted, so Lighthouse 13 was run locally (mobile emulation) against the live site and the new build.

## 2. Inventory summary

| Type | URLs | Indexable | Notes |
|---|---|---|---|
| Home | 1 | 1 | |
| Generators hub, guides hub | 2 | 2 | |
| Type hubs | 11 | 11 | |
| Hand-written tool pages | 14 | 14 | |
| Platform pages | 70 | 58 | 12 are noindex (no search demand, or demand was mostly scam-related) |
| Guides | 3 | 3 | |
| Company / legal | 5 | 5 | About, Why it's free, Acceptable use, Privacy, Terms |
| Studio app, 404 | 2 | 0 | Both intentionally noindex |
| **Total** | **107** | **93** | Sitemap has exactly the 93 indexable URLs |

All 93 indexable URLs return 200 with a self-referencing canonical. No broken internal links. No duplicate titles or descriptions. One H1 per page.

## 3. Content audit

| Finding | Before | After | Action |
|---|---|---|---|
| Near-duplicate platform pages | Median overlap 0.49; 67 pages above 0.35 | Median 0.34; max 0.43 | Added a platform-specific "How to tell if a … screenshot is fake" section (69 pages). Added researched FAQ answers. Made the first how-to step platform-specific. Removed repeated sibling descriptions from "More styles" cards |
| Generic headings | "How to make it" on 70 pages | "How to make a fake Tinder conversation" etc., keyword-led, brand names capitalised | |
| Content that didn't match the product | Fixed in the previous pass (12 descriptions corrected after comparing with rendered output) | Re-checked: every claim is about a field the studio has | |
| Thin pages | Acceptable use (94 words), Terms (109), Privacy (142), Guides hub (200), About (330) | Unchanged | Kept: legal pages are as long as their purpose needs. Not padded. |
| Orphan page | /terms/ linked only from the footer | Linked in context from About | |
| Hand-written pages | Overlap about 0.2, 700–1,100 words | Added a "How to tell if fake" section to 11 of them | |

**Remaining (recommendation):** platform pages average about 600 words against 1,500–2,300 on the leading competitor pages. Expand the 15 highest-demand pages first, using real message-type detail and examples (queue in `seo/content-calendar.md`). Do not pad them.

## 4. Keyword targeting changes

| URL | Old primary | New primary | Why |
|---|---|---|---|
| /generators/ | fake message generator | fake screenshot generator | The old target overlapped the chat hub; this phrase covers all types (free, online and Instagram variants) |
| /chat-generators/ | fake text message generator for every app | fake message generator | The old phrase had no autocomplete demand; the new one has iPhone, Android, Discord, app and free variants |
| /phone-screen-generator/ | fake phone screen generator | fake phone screenshot generator | Has "generator" and "free" variants |
| /chat-list-mockup/ | chat list mockup | fake chat list | The old phrase returned app-settings queries |
| /reel-generator/ | fake reel generator | fake reel template | The old phrase returned unrelated queries |
| /profile-generator/ | social media profile mockup generator | fake social media profile maker | Has maker, template and generator variants |
| /iphone-notification-generator/ | iphone notification generator | fake iphone notification generator | The old phrase returned phone-settings queries |
| /whatsapp-status-generator/ | whatsapp status generator | fake whatsapp status screenshot | The old phrase returned settings queries; the page discourages faking view counts |

17 more descriptions were rewritten to include the page's keyword naturally. All changes are in `metadata-changes.csv`.

Cannibalisation check: every indexable URL has a unique primary keyword. Home → "fake chat generator", /generators/ → "fake screenshot generator", /chat-generators/ → "fake message generator", /imessage-generator/ → "fake text message generator".

## 5. Technical SEO

| Check | Result |
|---|---|
| Rendering | All copy is in server-built HTML; the editor is progressive enhancement |
| Robots | Allows all, including AI search and answer bots (OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot, Google-Extended, Applebot-Extended, Bingbot). /404.html disallowed |
| Sitemap | 93 URLs = all indexable pages; noindex pages excluded |
| Canonicals | Self-referencing on all indexable pages; noindex on *.vercel.app via header |
| Redirects | http → https, www → apex (nginx) |
| Lighthouse mobile (live, before) | Home: Performance 83, Accessibility 92, Best Practices 100, SEO 100. Tool pages: Performance 90–94, Accessibility 95, SEO 100 |
| Accessibility fixes | Contrast (#16A34A → #15803D), footer heading order (h4 → h2), editor heading order (h4 → h3 under a hidden h2), 24px tap targets, studio dialog label and tab roles |
| Lighthouse (after, local build) | Home and tool pages: Accessibility 100, Best Practices 100, SEO 100. Studio app: Accessibility 100 (SEO 66 is expected, because it is noindex) |
| Performance (recommendation) | Main costs: render-blocking CSS (about 0.6 s) and studio.js (171 KiB unused on first paint). Options: inline critical CSS for the hero, load studio.js after first interaction on long pages. Not done in this pass, because it touches the editor start-up and needs its own testing |

## 6. Structured data

- One connected `@graph` per page: Organization (with email and ContactPoint), WebSite, WebPage/CollectionPage/AboutPage, BreadcrumbList, plus WebApplication and FAQPage on tool pages, ItemList on hubs, and Article on guides.
- Validation script over all 93 JSON-LD blocks: valid JSON, no duplicate `@id`, WebPage URL equals the canonical, every FAQ question visible on the page, breadcrumbs sequential. **No ratings or reviews anywhere.**
- Since 2023 Google shows FAQ rich results only for authoritative government and health sites. The FAQPage markup is kept because it matches visible content and helps other engines parse it, not in expectation of rich results. HowTo rich results are no longer shown either, so they were not added.
- TODO (owner): run a handful of URLs through the Rich Results Test and validator.schema.org after deploy. Both are manual web tools.

## 7. GEO, AEO and LLMO

Implemented:
- Consistent entity sentence (`ENTITY` in `src/seo-content.mjs`) used in Organization and WebSite schema, llms.txt and About.
- llms.txt lists all generators grouped by type. It is treated as optional documentation, not a ranking signal.
- Answer-first opening paragraph on every tool, hub and platform page, phrased as "A fake X generator is…".
- Question-shaped H2s ("How to make a fake…", "How to tell if a … screenshot is fake") taken from real autocomplete questions.
- Honest answers to sensitive questions (legality, fake accounts, fake views) that say what the tool cannot do.

Entity map (topical structure):

```
DummyDetail (Organization, WebApplication)
├── Mockup types (11 type hubs): chat, AI chat, email, phone screens, comments, stories, posts, inbox lists, notifications, reels, profiles
│   └── App styles (81 platform pages): WhatsApp, iMessage, Tinder, ChatGPT, Gmail, iPhone lock screen …
│       ├── Features: message types, dark mode, group chat, export PNG / video 4K 60 fps
│       ├── Use cases: storytelling, memes, UX design, teaching, training
│       └── Questions: how to make, how to tell if fake, is it legal, is it free, is anything uploaded
├── Formats: PNG, long screenshot, MP4 (9:16, 1:1, 4:5, 16:9)
├── Guides: make a fake text conversation, texting story for TikTok, spot a fake screenshot
└── Trust: acceptable use, privacy (on-device), terms, about, contact
```

AI-visibility monitoring plan: keep using the prompt set in `seo/ai-visibility.md`. Run it monthly in ChatGPT, Perplexity, Gemini, Copilot and Google AI Mode, and record whether DummyDetail is cited and which URL. In GA4, add a channel group or segment for referrers matching `chatgpt.com|perplexity.ai|gemini.google.com|copilot.microsoft.com|claude.ai`. No citations are promised.

## 8. Internal linking

- Breadcrumbs go Home › Generators › Type hub › Page on all tool and platform pages.
- Each type hub links to every style in its type. Each platform page links to 5 sibling styles, its hub, and the "spot a fake" guide.
- The editor's style buttons are real links to each style's page.
- /generators/ links to all 11 hubs. The footer "Browse by type" column links to the hubs.
- No orphans after the /terms/ fix. Anchors use page names, not repeated exact-match keywords.

## 9. International SEO (recommendation, not implemented)

The studio interface already has several UI languages, but page content is English only. trymypost runs about 20 languages, which shows there is demand in other markets. But no volume data is available to choose markets, and the brief rules out machine-translated pages. Suggested first step: verify demand in Search Console (country report) after 8–12 weeks. Then hand-translate the home page and the top 5 tool pages for the strongest non-English market, with hreflang (including x-default) and a self-referencing canonical per language.

## 10. Off-page (recommendation)

Relevant, non-spam opportunities:
1. Product Hunt launch (several competitors are listed there).
2. AlternativeTo: list DummyDetail as an alternative to FakeWhats and TextingStory, which are already listed.
3. Media-literacy and online-safety resource pages (school or library lists), pitching the "How to spot a fake chat screenshot" guide rather than the generator.
4. "Best fake chat generator" round-ups, such as the edesy.in 2026 comparison: ask to be included, with accurate facts.

Avoid PBNs, paid link packages, automated directory blasts and fake reviews.

## 11. Analytics and monitoring (owner actions)

1. Google Search Console: verify the domain (DNS TXT record in Hostinger) and submit `https://dummydetail.com/sitemap.xml`.
2. Bing Webmaster Tools: import from Search Console. IndexNow is already wired (`node scripts/indexnow.mjs`).
3. GA4: GTM container GTM-WLBCXJP7 is on every page. Add a GA4 Configuration tag in GTM and publish. Consider a consent banner before GA4 if you target EU/UK visitors.
4. Monthly dashboard (Looker Studio on GSC + GA4): clicks, impressions, CTR and position by page and query; indexed pages; branded vs non-branded queries (brand regex `dummy ?detail`); AI referral segment; top landing pages by engagement.

## 12. Remaining issues

- **Brand similarity:** "DummyDetail" is very close to the established competitor "FakeDetail" (fakedetail.com, 238 tools). This may cause confusion in branded search and could raise trademark questions. Consider checking this before investing in brand building. This is not legal advice.
- Maintainer name and bio on About are still a TODO (E-E-A-T). Only you can supply this.
- Performance work listed in section 5.
- Platform page expansion queue (section 3).
- Delete the old Vercel project once the domain has been stable for a few weeks.
