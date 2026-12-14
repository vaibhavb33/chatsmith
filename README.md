# DummyDetail

Free fake chat, post and texting-story generator: a static site with a browser-only studio.
Everything renders on the user's device; nothing is uploaded.

- 28 chat styles (WhatsApp, iMessage, Instagram DM, Telegram, Discord, Snapchat, Signal, WeChat, Slack and more)
- AI chat, email, lock/home/call screens, comments, stories, posts, inboxes, activity, feeds and profiles
- Animated chat videos with typing, pauses, typo fixes, effects and sound, exported as MP4/WebM
- Installable PWA that works offline

## Build

Requires Node.js 18+.

```sh
node src/build.mjs        # builds the site into ./site (set SITE_URL for your own domain)
npx http-server site -p 5317 -c-1   # serve locally at http://localhost:5317
```

## Layout

- `src/build.mjs` — static site generator (pages, SEO tags, sitemap, manifest, icons)
- `src/pages.mjs` — page content and keyword targets
- `src/assets/studio.js` — the studio (canvas renderer and editor)
- `src/assets/site.css` — styles
- `src/assets/sw.js`, `src/assets/pwa.js` — offline support and install prompt
- `site/` — built output, ready for any static host

## Deploy

Vercel picks up `vercel.json` at the repo root: it runs `node src/build.mjs` and serves `site/`.
Live: https://chatsmith-ten.vercel.app
