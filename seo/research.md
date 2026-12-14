# DummyDetail — SEO research (December 2026)

**Scope and honesty note.** No paid SEO tool (Ahrefs, Semrush, GSC) was connected when this was written, so:

- Search volume and difficulty are **relative estimates** (H / M / L) based on how many results and competing tools appear in each SERP. They are not measured numbers. Replace them with real figures from Google Search Console or Ahrefs once available.
- AI Overview presence could not be observed directly (US web search via an API does not show the AI Overview box). Rows marked **AIO?** are queries where an AI Overview is *likely*, because the query is a question or a "best X" comparison. Check them by hand in an incognito Google window.
- AI citation (ChatGPT, Perplexity, Gemini) was **not** tested from here. The prompt set and an empty log are in `seo/ai-visibility.md`; run them by hand and record what you see.

Sources reviewed are listed at the end.

---

## 1A. Keyword universe, clustered by intent

### Cluster 1 — Head terms (tool intent)

| Primary | Secondary / variants | Intent | Target URL | Likely SERP features |
|---|---|---|---|---|
| fake chat generator | fake message generator, chat mockup generator, fake conversation generator, chat simulator | Transactional | `/` | PAA, listicles ("best fake chat generators 2026"), **AIO?** |
| fake text message generator | fake text generator, fake sms generator, fake text conversation generator | Transactional | `/imessage-generator/` | PAA, video, **AIO?** |
| fake message generator free no watermark | no sign-up, online, free | Transactional + modifier | `/` (modifiers in copy) | Listicles, **AIO?** |

### Cluster 2 — One per platform (tool intent)

| Primary | Close variants | Target URL |
|---|---|---|
| fake whatsapp chat generator | whatsapp chat generator, fake whatsapp chat, whatsapp chat simulator, blue ticks, dark mode | `/whatsapp-chat-generator/` |
| fake imessage generator | fake iphone text, green bubble sms, imessage chat generator | `/imessage-generator/` |
| fake instagram dm generator | instagram chat generator, fake ig dm | `/instagram-dm-generator/` |
| fake messenger chat generator | facebook messenger fake chat | `/messenger-chat-generator/` |
| fake telegram chat generator | telegram chat mockup | `/telegram-chat-generator/` |
| fake discord message generator | discord chat generator, fake discord dm | `/discord-message-generator/` |
| fake group chat generator | group text generator, group chat simulator | `/group-chat-generator/` |
| fake tweet generator | fake x post generator, tweet mockup | `/tweet-generator/` |
| fake instagram post generator | instagram post mockup | `/instagram-post-generator/` |
| fake instagram comment generator | ig comment generator | `/instagram-comment-generator/` |
| fake tiktok comment generator | tiktok reply to comment template | `/tiktok-comment-generator/` |
| fake youtube comment generator | youtube comment mockup | `/youtube-comment-generator/` |

The SERPs are dominated by **one landing page per platform** (CommonNinja, 10015.io, TryMyPost, CodeItBro, Faceless). Our existing one-page-per-platform structure matches what ranks.

### Cluster 3 — Video and texting stories

| Primary | Variants | Target URL | Notes |
|---|---|---|---|
| texting story video maker | text story video maker, chat story maker, texting story app | `/texting-story-maker/` | Apps dominate (TextingStory, ChatTales, Vidulk). Web editors (Kapwing, CapCut, Filmora, HeyGen) rank with "how to" pages. |
| fake text message video maker | chat video generator, sms video maker, text conversation video | `/chat-video-maker/` | Video carousels likely. |
| text story video for tiktok / reels / shorts | 9:16 chat video | guide + `/chat-video-maker/` | **AIO?** (how-to). |

### Cluster 4 — How-to (informational, guide targets)

| Query | Target URL | AIO? |
|---|---|---|
| how to make a fake text conversation | `/guides/how-to-make-a-fake-text-conversation/` (new) | Yes, likely |
| how to make a texting story video (for TikTok) | `/guides/texting-story-video-for-tiktok/` (new) | Yes, likely |
| how to spot a fake chat screenshot | `/guides/how-to-spot-a-fake-chat-screenshot/` (new) | Yes, likely; Poynter, PBS and Edesy rank |
| is it legal to make fake text messages | `/guides/is-making-fake-text-messages-legal/` (calendar) | Yes, likely; law-firm blogs rank; jurisdiction-dependent |
| best fake chat generators (2026) | `/guides/fake-chat-generators-compared/` (calendar) | Yes, likely; Edesy and Clippie listicles rank |

### Cluster 5 — Use case (commercial investigation)

texting stories for TikTok; UX chat mockup; chat screenshot for presentation; online-safety lesson (fake screenshots); meme chat template; storyboard a text conversation for film. Covered in landing page "use cases" sections and future guides.

---

## 1B. Competitor research

Observed from the SERPs listed under Sources. Word counts and backlinks were **not measured** (TODO with Ahrefs). This table only records what was visible in titles, snippets and listings.

| Competitor | Structure | Positioning seen | Watermark / price (as advertised) | Off-site signals seen |
|---|---|---|---|---|
| CommonNinja free tools | One page per platform (WhatsApp, iMessage, Messenger…) | "Free … no sign-up" | Advertises no watermark | Large domain; ranks for many platform terms |
| 10015.io | One page per tool | Multi-tool site | Advertises no watermark | Big general-tools domain |
| TryMyPost | Per platform, per screen (`/whatsapp/messages`) | "Chat simulator" wording | Free, no sign-up | — |
| CodeItBro | Per-tool pages | Mentions privacy ("nothing you type is sent") and classroom use | Free | — |
| Faceless.so | Per-tool pages, `.md` versions for LLMs | AI-video creator angle | Free tool, no login | Publishes markdown pages (LLM-friendly) |
| Edesy | Blog: comparisons, how-tos, "how to spot a fake" | Content-led SEO | Comparison notes Pro watermark on animated previews | Ranks for comparison and trust queries |
| FakeAnyChat, Messagesy, MockChat | Single tool pages | — | MockChat: free tier watermark | **Product Hunt** listings |
| ChatFalso, FakeWhats | WhatsApp-focused | — | ChatFalso: "no ads, no watermark" | **AlternativeTo** listings |
| TextingStory, ChatTales, Vidulk, ChitChat | Mobile apps | Texting-story video | Freemium | App Store |
| Kapwing, CapCut, Filmora, HeyGen | "How to make a texting story video" resource pages | General video editors | Freemium | Huge domains |
| FluxNote, Clippie | AI text-story generators | Script + voice + video | Free tier with limits or watermark | Comparison blogs |
| Faker 2 | iOS app | Fake messages | Paid / in-app | App Store |

### Gap table

| What competitors have | We have? | Action |
|---|---|---|
| Per-platform landing pages | Yes (14) | Expand each to 600+ unique words (done in this pass) |
| Comparison / "best of" blog content | No | `/guides/` hub + comparison guide (calendar, week 4) |
| "How to spot a fake screenshot" trust content | No | Guide written in full (this pass) |
| How-to video guides | No | Guide written in full (this pass); demo video TODO |
| Product Hunt / AlternativeTo listings | No | Backlog: launch + list as an alternative to FakeWhats, ChatFalso, TextingStory |
| Markdown / LLM-friendly copies | No | `/llms.txt` added (optional, unproven) |
| AI script + voice (FluxNote, Vidulk) | Script assistant only, no voice | Positioning: privacy and free; consider TTS later |

**Differentiators nobody else in the observed set claims together:**

1. Every feature free, with no watermark on images or video.
2. Chat **video** export up to 2160p (4K) at 60 fps in 9:16, 1:1, 4:5 and 16:9, in the browser.
3. **On-device rendering**: nothing is uploaded (CodeItBro also claims this for its own tool).
4. Breadth: **81 mockup styles** (28 chat apps, 8 post styles, 9 comment styles, 36 others such as AI chat, inbox, profile, lock screen).
5. Script assistant for texting stories; batch ZIP export; character library.
6. Visible responsible-use stance (entertainment-only disclaimer on every page).

---

## AI citation baseline

Not measured. See `seo/ai-visibility.md` for the 20-prompt set and the monthly log template. Record the first run as the baseline.

---

## Sources

- https://www.commoninja.com/free-tools/social-media/fake-whatsapp-chat-generator
- https://www.commoninja.com/free-tools/social-media/fake-imessage-generator
- https://10015.io/tools/whatsapp-chat-generator
- https://www.trymypost.com/whatsapp/messages
- https://www.codeitbro.com/tool/fake-whatsapp-chat-generator
- https://faceless.so/tools/fake-imessage-generator
- https://edesy.in/blog/best-fake-chat-generators-compared-2026
- https://edesy.in/blog/how-to-spot-fake-whatsapp-chat-screenshot
- https://www.producthunt.com/products/fakeanychat
- https://www.producthunt.com/products/mockchat
- https://alternativeto.net/software/chatfalso/about
- https://alternativeto.net/software/fakewhats/about
- https://kapwing.com/resources/how-to-make-a-fake-texting-story-video
- https://www.capcut.com/resource/texting-video-maker
- https://www.heygen.com/video/sms-video-maker
- https://clippie.ai/best-fake-text-story-generators
- https://www.poynter.org/tfcn/2022/dont-be-fooled-by-fake-screenshots/
- https://www.pbs.org/newshour/classroom/2022/11/lesson-plan-how-to-spot-fake-screenshots-on-social-media
- https://www.azleg.gov/ars/13/03002.htm
