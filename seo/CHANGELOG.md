# SEO changelog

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
| 1 | High | Add the founder/maintainer name, short bio and contact email to About; switch the guide Article author to a Person | **Yes** |
| 2 | High | Verify dummydetail.com in Google Search Console and Bing Webmaster Tools; submit the sitemap; run `node scripts/indexnow.mjs` after deploy | Yes (account access) |
| 3 | High | Once the domain is live, add a 301 from chatsmith-ten.vercel.app to dummydetail.com, keeping the noindex header for other preview hosts | Yes |
| 4 | High | Run the 20 AI-visibility prompts and record the baseline | — |
| 5 | Medium | Studio link "Missing a view? Request it" points to `/about/#contact`, which has no target until the contact section exists | Contact email |
| 6 | Medium | OG images have no text (the in-repo PNG writer can't draw text); render titled OG cards with a headless browser or `@vercel/og` | — |
| 7 | Medium | Off-site: Product Hunt launch; AlternativeTo listings as an alternative to FakeWhats, ChatFalso and TextingStory; add `sameAs` to Organization afterwards | Yes |
| 8 | Medium | Publish the week 2–4 guides from `seo/content-calendar.md` (legal, comparison, iPhone vs Android) | — |
| 9 | Medium | Expand Acceptable use, Privacy and Terms (86–113 words each) with question-led sections | — |
| 10 | Low | Measure Core Web Vitals on the live site (PageSpeed Insights); studio.js is already deferred and there are no web fonts | — |
| 11 | Low | Replace H/M/L volume estimates in research.md with Search Console or Ahrefs data | — |
| 12 | Low | A short demo video per generator page plus VideoObject schema (only once real videos exist) | — |
