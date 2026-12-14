# SEO changelog

## 2026-12-14: expanded the 15 highest-demand platform pages

- Twitter DM, Android text, Snapchat, Tinder, Slack, Teams, LinkedIn message, ChatGPT, iPhone notification, call screen, Instagram story, Facebook post, Reddit post, TikTok post and Instagram profile pages each gained three sections: "Everything you can add" (only fields that exist in the studio), "Tips for a realistic mockup" and "Mockup ideas to try" (original examples).
- These pages grew from about 600 to 660–850 words. Their overlap with the closest other page fell from about 0.34 to 0.24–0.30.

## 2026-12-14: full-site audit pass (see seo/SEO-AUDIT-2026-12.md)

- Crawled all 107 URLs; inventory, keyword map, 2,859-row keyword database and old-vs-new metadata in `seo/audit/`.
- Retargeted 8 pages to researched keywords (/generators/ → fake screenshot generator, /chat-generators/ → fake message generator, and 6 more). Rewrote 17 descriptions to contain the page keyword.
- Added a platform-specific "How to tell if a … screenshot is fake" section to 69 pages. Added 32 researched FAQ answers. Made the "How to make a fake …" headings keyword-led, with brand names capitalised. Sibling cards no longer repeat descriptions. Median duplicate overlap on platform pages went from 0.49 to 0.34.
- Accessibility: contrast, heading order (footer and editor), 24px tap targets, studio dialog label and tab roles. Lighthouse Accessibility, Best Practices and SEO are now 100 on home and tool pages.
- /terms/ linked in context from About.
- Keyword metrics: volume and KD columns now say n/a instead of estimates for type and platform pages.

## 2026-12-14: one URL per type and per platform

- 11 type hubs (chat apps, AI chats, emails, phone screens, comments, stories, posts, inbox lists, notifications, reels, profiles) and 70 platform pages. The 12 platforms that already had a page keep it.
- Each page has its own primary keyword from Google autocomplete research (see `seo/keyword-map-platforms.md`), its own answer-first copy, and a "what it looks like" section checked against the rendered studio. Each also has its own uses, FAQs, a responsible-use note for its type, and the studio preloaded with that platform.
- 12 platforms with no search demand (Meta Business Suite, Bluesky, old Android, Grok, Perplexity, redacted email, Threads replies and activity, and the WhatsApp, iMessage, TikTok and Messenger inbox lists) are live but `noindex,follow`, so they are not thin doorway pages.
- Breadcrumbs are now Home › Generators › Type › Page, including on the existing platform pages. /generators/ has a "Browse by type" section, the footer has a "Browse by type" column, and llms.txt lists the pages by type. The sitemap has 93 URLs.

## 2026-12-14: SEO, GEO and trust pass

The site is a custom static generator (`node src/build.mjs` → `site/`) that already outputs pre-rendered HTML, so the brief was implemented in the generator rather than by migrating to Next.js.

### Known issues from the brief

| Issue | Result |
|---|---|
| Cross-domain links | No `vercel.app` links remain; all internal links are relative and canonicals use `https://dummydetail.com`. `*.vercel.app` hosts now send `X-Robots-Tag: noindex, nofollow` (vercel.json `has: host`). A 301 to the domain was deliberately **not** added until the domain is confirmed live. |
| "No structured data" | Schema existed but was fragmented. It is now one connected `@graph` per page (see Phase 4). |
| Pricing contradiction | `/pricing/` is now "Free forever: here's why" (nav label "Why it's free"), with an answer-first explanation and a commitment FAQ. |
| Server-rendered text | All landing copy is in the static HTML; only the editor needs JS. |
| Trust signals | Acceptable-use section on every generator page; About rewritten (who, privacy model, purpose, non-affiliation). **Founder name and contact email are TODOs.** |

### Phase 1: research
- `seo/research.md`: keyword clusters, SERP and competitor notes, gap table, sources.
- `seo/ai-visibility.md`: 20-prompt AI citation set and log. The baseline is not yet run.

### Phase 2: pages and architecture
- 14 generator pages each gained an answer-first "What is…?" block, two question-led H2 sections, a "What do people use it for?" H2, an "Is it OK to…?" acceptable-use section, merged FAQs (6–7 each) and related guides. Main-content length is now 611–998 words (header, footer and editor excluded).
- Removed the "Related searches this page covers" line, which was keyword-stuffy.
- New `/guides/` hub plus 3 full guides.
- Breadcrumbs (HTML and schema) on every page except home; guides use Home › Guides › …
- Hub page gained a "Which generator should you choose?" HTML comparison table.
- Home: "What is DummyDetail?" entity block with key facts, guides section, corrected stat ("8 app styles" → "80+ mockup styles").

### Phase 3: technical
- Every title is ≤ 60 characters and ends "| DummyDetail"; every description is ≤ 155 characters. The audit script checks both.
- Per-generator OG images, `/og/<slug>.png` at 1200×630 in platform colours, plus twitter:title, description and image tags. Article meta on guides.
- `robots.txt` names GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User, Google-Extended, Applebot-Extended and Bingbot.
- `/llms.txt` added.
- IndexNow: key file `/<key>.txt` generated at build time, plus `scripts/indexnow.mjs`. Not submitted yet; run it after deploy.
- Sitemap includes guides and uses `CONTENT_UPDATED` for lastmod instead of the build date.

### Phase 4: schema
- Every page has Organization (`/#org`), WebSite (`/#website`), a WebPage, AboutPage or CollectionPage (`#webpage`) and a BreadcrumbList (`#breadcrumb`), all linked by `@id`.
- Generators: WebApplication (price 0, `isAccessibleForFree`, **no ratings**) plus a FAQPage built from the same array as the visible FAQ.
- Guides: Article (author is currently the Organization; TODO: a real Person) plus a FAQPage parsed from the visible FAQ.
- Validation: every JSON-LD block parses, every `@id` reference resolves within its page, FAQ questions are visible on the page, and no ratings or reviews are present.

### Phases 5–6: entity and GEO
- One entity sentence (`ENTITY` in `src/seo-content.mjs`) is used in Organization and WebSite schema, llms.txt, the home and About pages.
- Quotable facts (`FACTS`) were checked against the studio code: 81 styles, 4K/60 fps, 4× PNG, on-device rendering.
- Visible "Last updated" dates.

## Prioritized backlog

| # | Priority | Item | Owner input needed |
|---|---|---|---|
| 1 | High | Contact email added 2026-12-14. Still to do: maintainer name and bio on About, and the guide Article author as a Person | **Yes** |
| 2 | High | Verify dummydetail.com in Google Search Console and Bing Webmaster Tools; submit the sitemap; run `node scripts/indexnow.mjs` after deploy | Yes (account access) |
| 3 | High | Once the domain is live, add a 301 from chatsmith-ten.vercel.app to dummydetail.com, keeping the noindex header for other preview hosts | Yes |
| 4 | High | Run the 20 AI-visibility prompts and record the baseline | — |
| 5 | Done | Studio link "Request it" now resolves to `/about/#contact` | — |
| 6 | Medium | OG images have no text (the in-repo PNG writer can't draw text); render titled OG cards with a headless browser or `@vercel/og` | — |
| 7 | Medium | Off-site: Product Hunt launch; AlternativeTo listings as an alternative to FakeWhats, ChatFalso and TextingStory; add `sameAs` to Organization afterwards | Yes |
| 8 | Medium | Publish the week 2–4 guides from `seo/content-calendar.md` (legal, comparison, iPhone vs Android) | — |
| 9 | Medium | Expand Acceptable use, Privacy and Terms (86–113 words each) with question-led sections | — |
| 10 | Low | Measure Core Web Vitals on the live site (PageSpeed Insights); studio.js is already deferred and there are no web fonts | — |
| 11 | Low | Replace H/M/L volume estimates in research.md with Search Console or Ahrefs data | — |
| 12 | Low | A short demo video per generator page plus VideoObject schema (only once real videos exist) | — |
