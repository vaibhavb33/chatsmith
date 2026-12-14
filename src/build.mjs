// Static site generator for DummyDetail. Usage:  SITE_URL=https://your-domain.com node src/build.mjs
import { mkdirSync, writeFileSync, copyFileSync, rmSync, readFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages, toolPages, bySlug, BRAND } from './pages.mjs';

const SRC = dirname(fileURLToPath(import.meta.url));
const OUT = join(SRC, '..', 'site');
const SITE = (process.env.SITE_URL || 'https://chatsmith-ten.vercel.app').replace(/\/$/, '');
const TODAY = new Date().toISOString().slice(0, 10);
const VER = Date.now().toString(36);

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const url = (slug) => `${SITE}/${slug ? slug + '/' : ''}`;
const path = (slug) => `/${slug ? slug + '/' : ''}`;
const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;

const LOGO = `<svg viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7C3AED"/><stop offset="1" stop-color="#DB2777"/></linearGradient></defs><rect width="32" height="32" rx="9" fill="url(#lg)"/><path d="M9.6 7.5H15.6a7.5 7.5 0 0 1 0 15H11.6L7.4 25.3c-.6.4-1.3-.1-1.1-.8L8.2 19.6V8.9a1.4 1.4 0 0 1 1.4-1.4z" fill="#fff"/><circle cx="12.3" cy="15" r="1.45" fill="#7C3AED"/><circle cx="15.8" cy="15" r="1.45" fill="#A23AD8"/><circle cx="19.3" cy="15" r="1.45" fill="#DB2777"/></svg>`;
const WORDMARK = '<span class="wm">Dummy<span>Detail</span></span>';
/* full logo (mark + name) as a standalone file */
const LOGO_FULL = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 236 40" width="236" height="40"><g transform="translate(0 4)"><defs><linearGradient id="lgf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7C3AED"/><stop offset="1" stop-color="#DB2777"/></linearGradient></defs><rect width="32" height="32" rx="9" fill="url(#lgf)"/><path d="M9.6 7.5H15.6a7.5 7.5 0 0 1 0 15H11.6L7.4 25.3c-.6.4-1.3-.1-1.1-.8L8.2 19.6V8.9a1.4 1.4 0 0 1 1.4-1.4z" fill="#fff"/><circle cx="12.3" cy="15" r="1.45" fill="#7C3AED"/><circle cx="15.8" cy="15" r="1.45" fill="#A23AD8"/><circle cx="19.3" cy="15" r="1.45" fill="#DB2777"/></g><text x="42" y="28.5" font-family="Inter,'Segoe UI',system-ui,-apple-system,Arial,sans-serif" font-size="24" font-weight="800" letter-spacing="-0.6" fill="#14112A">Dummy<tspan fill="#6D28D9">Detail</tspan></text></svg>`;

const NAV = [['generators', 'Generators'], ['chat-video-maker', 'Chat video'], ['texting-story-maker', 'Texting stories']];

function layout(p, main, extraHead = '') {
  const canonical = url(p.slug);
  const crumbs = p.slug ? ld({
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: url('') },
      ...(p.type === 'tool' ? [{ '@type': 'ListItem', position: 2, name: 'Generators', item: url('generators') }] : []),
      { '@type': 'ListItem', position: p.type === 'tool' ? 3 : 2, name: p.nav, item: canonical }],
  }) : '';
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
<link rel="canonical" href="${canonical}">
<meta name="robots" content="${p.noindex ? 'noindex,follow' : 'index,follow,max-image-preview:large,max-snippet:-1'}">
<meta name="theme-color" content="#6D28D9">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${BRAND}">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE}/og.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${BRAND} — free chat screenshot and video maker">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="${BRAND}">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<link rel="stylesheet" href="/assets/site.css?v=${VER}">
${p.studio ? `<link rel="preload" href="/assets/studio.js?v=${VER}" as="script">` : ''}
${crumbs}
${extraHead}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="hd"><div class="wrap">
  <a class="logo" href="/" aria-label="${BRAND} home">${LOGO}${WORDMARK}</a>
  <a class="hd-cta" href="/app/?platform=whatsapp&amp;mode=chat">Open studio</a>
  <button class="menu-btn" aria-expanded="false" aria-controls="nav" aria-label="Open menu"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path class="l1" d="M4 7h16"/><path class="l2" d="M4 12h16"/><path class="l3" d="M4 17h16"/></svg></button>
  <nav class="nav" id="nav" aria-label="Main">${NAV.map(([s, l]) => `<a href="${path(s)}"${s === p.slug ? ' aria-current="page"' : ''}>${l}</a>`).join('')}<button type="button" class="install-btn" data-install hidden>Install app</button><a class="cta" href="/app/?platform=whatsapp&amp;mode=chat">Open studio — free</a></nav>
</div></header>
<main id="main">
${main}
</main>
<footer class="ft"><div class="wrap">
  <div class="cols">
    <div><a class="logo" href="/">${LOGO}${WORDMARK}</a><p style="color:var(--muted);max-width:340px">Free chat screenshots, chat videos and post mockups. Private by design — everything renders on your device.</p></div>
    <div><h4>Chat generators</h4><ul>${toolPages.filter((t) => !['igpost', 'xpost'].includes(t.platform) && !t.tab && !t.kind).map((t) => `<li><a href="${path(t.slug)}">${t.nav}</a></li>`).join('')}</ul></div>
    <div><h4>Posts, comments & video</h4><ul>${['instagram-post-generator', 'tweet-generator', 'instagram-comment-generator', 'tiktok-comment-generator', 'youtube-comment-generator', 'chat-video-maker', 'texting-story-maker'].map((s) => `<li><a href="${path(s)}">${bySlug[s].nav}</a></li>`).join('')}<li><a href="/generators/">All generators</a></li></ul></div>
    <div><h4>Company</h4><ul>${['pricing', 'about', 'acceptable-use', 'privacy', 'terms'].map((s) => `<li><a href="${path(s)}">${bySlug[s].nav}</a></li>`).join('')}</ul></div>
  </div>
  <div class="ft-legal" role="note"><b>Disclaimer</b><p>${BRAND} is provided for entertainment purposes only. All chats, posts, comments and videos created with it are fictional mockups and do not depict real conversations, people or events. You may not use ${BRAND} to deceive, defame, harass or impersonate anyone, or for fraud or any other unlawful purpose. You are solely responsible for the content you create and how you share it.</p><p>${BRAND} is an independent tool and is not affiliated with, endorsed by or sponsored by WhatsApp, Meta, Instagram, Apple, Telegram, Discord, X or any other company whose style it shows. All trademarks belong to their respective owners.</p></div>
  <small>© ${new Date().getFullYear()} ${BRAND}. For entertainment purposes only.</small>
</div></footer>
<a class="m-cta" href="/app/?platform=whatsapp&amp;mode=chat" aria-hidden="true" tabindex="-1"><span>Make your own chat — free</span><b>Open studio →</b></a>
${p.studio ? `<script src="/assets/studio.js?v=${VER}" defer></script>` : ''}
<script src="/assets/pwa.js?v=${VER}" defer></script>
</body>
</html>
`;
}

const crumbsHtml = (p) => `<nav class="crumbs wrap" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li>${p.type === 'tool' ? '<li><a href="/generators/">Generators</a></li>' : ''}<li aria-current="page">${esc(p.nav)}</li></ol></nav>`;
const studioDiv = (p) => `<div id="studio" data-platform="${p.platform}"${p.tab ? ` data-start-tab="${p.tab}"` : ''}${p.group ? ' data-group="1"' : ''}><noscript><p>The ${BRAND} editor needs JavaScript. Everything runs locally in your browser.</p></noscript></div>`;
const NOTE_SHORT = `<strong>For entertainment purposes only.</strong> Everything made with ${BRAND} is a fictional mockup, not a real conversation, post or person. Please don't use it to mislead, impersonate, harass or defraud anyone. <a href="/acceptable-use/">Acceptable use</a>`;
const noteBox = `<p class="ent-note" role="note">${NOTE_SHORT}</p>`;
const badges = `<ul class="badges"><li>100% free</li><li>No watermark</li><li>No sign-up</li><li>Nothing uploaded</li></ul>`;
const faqHtml = (faqs, title) => `<section class="faq"><div class="wrap"><h2>${title}</h2>${faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div></section>`;
const faqLd = (faqs) => ld({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const appLd = (p, name) => ld({
  '@context': 'https://schema.org', '@type': 'WebApplication', name, url: url(p.slug), description: p.desc,
  applicationCategory: 'MultimediaApplication', operatingSystem: 'Any (web browser)', browserRequirements: 'Requires JavaScript and HTML5 canvas',
  isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  publisher: { '@type': 'Organization', name: BRAND, url: url('') },
});
const cardFor = (t) => `<a class="card" href="${path(t.slug)}"><h3>${esc(t.h1)}</h3><p>${esc(t.short)}</p><span class="go">Open generator →</span></a>`;
const ctaBand = `<section><div class="wrap"><div class="ctaband"><h2>Make your first mockup in under a minute</h2><p>No account, no watermark, no upload. Just open the studio and start typing.</p><a class="btn btn-primary btn-lg" href="#studio">Start creating — free</a></div></div></section>`;

const HOWTO = {
  'whatsapp-chat-generator': 'a fake WhatsApp chat', 'imessage-generator': 'a fake iMessage text conversation', 'instagram-dm-generator': 'a fake Instagram DM',
  'messenger-chat-generator': 'a fake Messenger chat', 'telegram-chat-generator': 'a fake Telegram chat', 'discord-message-generator': 'a fake Discord message',
  'group-chat-generator': 'a fake group chat', 'instagram-post-generator': 'a fake Instagram post', 'tweet-generator': 'a fake tweet',
  'instagram-comment-generator': 'a fake Instagram comment', 'tiktok-comment-generator': 'a fake TikTok comment', 'youtube-comment-generator': 'a fake YouTube comment',
  'chat-video-maker': 'a fake chat video', 'texting-story-maker': 'a texting story',
};
const howTo = (p) => HOWTO[p.slug] || 'a ' + p.kw.primary.replace(/s+(generator|maker)$/i, '');
const STEPN = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'];
function toolPage(p) {
  p.studio = true;
  const kwName = p.kw.primary.replace(/^fake /, '');
  const main = `${crumbsHtml(p)}
<div class="wrap"><div class="hero"><h1>${esc(p.h1)}</h1><p class="lead">${esc(p.lead)}</p>${badges}</div>${studioDiv(p)}<p class="disclaimer"><a href="/app/?platform=${p.platform}&amp;mode=${p.kind === 'comments' ? 'comments' : ['igpost', 'xpost'].includes(p.platform) ? 'post' : 'chat'}"><strong>Open in the full-screen studio →</strong></a></p>${noteBox}</div>
<section><div class="wrap"><h2>How to make ${esc(howTo(p))}</h2><p class="sub">${STEPN[p.steps.length] || p.steps.length} quick steps — no download, no account.</p><ol class="steps">${p.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol></div></section>
<section><div class="wrap"><h2>${esc(p.nav)} generator features — all free</h2><p class="sub">Everything other ${esc(kwName)} tools put behind a paywall is included.</p><div class="grid">${p.features.map(([h, d]) => `<div class="card"><h3>${esc(h)}</h3><p>${esc(d)}</p></div>`).join('')}</div></div></section>
<section><div class="wrap"><h2>What people use it for</h2><ul class="uses">${p.uses.map((u) => `<li>${esc(u)}</li>`).join('')}</ul>
<p class="sub" style="margin-top:18px">Related searches this page covers: ${p.kw.secondary.slice(0, 4).map(esc).join(', ')}.</p></div></section>
${faqHtml(p.faqs, `${esc(p.nav)} generator FAQ`)}
<section><div class="wrap"><h2>More free generators</h2><div class="grid">${p.related.map((s) => bySlug[s]).filter((t) => t.type === 'tool').map(cardFor).join('')}${p.related.includes('generators') ? '<a class="card" href="/generators/"><h3>All generators</h3><p>Browse every chat, post and video tool.</p><span class="go">See all →</span></a>' : ''}</div></div></section>
${ctaBand}`;
  return layout(p, main, appLd(p, `${BRAND} ${p.h1}`) + faqLd(p.faqs));
}

const START_IC = {"chat":"<svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 11.5a8.4 8.4 0 0 1-12.3 7.5L3 21l2-5.5A8.4 8.4 0 1 1 21 11.5z\"/><path d=\"M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01\"/></svg>","video":"<svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"3\"/><path d=\"m10 9 5 3-5 3z\"/></svg>","story":"<svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2 5.5A1.5 1.5 0 0 1 3.5 4H9a3 3 0 0 1 3 3v13a2.5 2.5 0 0 0-2.5-2.5h-6A1.5 1.5 0 0 1 2 16z\"/><path d=\"M22 5.5A1.5 1.5 0 0 0 20.5 4H15a3 3 0 0 0-3 3v13a2.5 2.5 0 0 1 2.5-2.5h6a1.5 1.5 0 0 0 1.5-1.5z\"/></svg>","post":"<svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"3\"/><circle cx=\"9\" cy=\"9\" r=\"2\"/><path d=\"m21 15-4.5-4.5L6 21\"/></svg>","comments":"<svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M14 9a2 2 0 0 1-2 2H6l-3 3V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2z\"/><path d=\"M18 9h1a2 2 0 0 1 2 2v10l-3-3h-6a2 2 0 0 1-2-2v-1\"/></svg>","aichat":"<svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"4\" y=\"8\" width=\"16\" height=\"12\" rx=\"3\"/><path d=\"M12 8V4M9.5 4h5M2 14h2M20 14h2M9 13v1.5M15 13v1.5\"/></svg>"};
const START = [
  ['chat', 'Chat screenshot', 'WhatsApp, iMessage, Instagram and 20+ more apps', '/app/?mode=chat&start=chat', '💬'],
  ['video', 'Animated chat video', 'Messages pop in with typing and sounds', '/app/?mode=chat&start=video', '🎬'],
  ['story', 'Texting story', 'Start from a ready-made script', '/app/?mode=chat&start=story', '📖'],
  ['post', 'Social media post', 'Instagram, X, TikTok, Reddit, LinkedIn…', '/app/?mode=post&start=post', '🖼️'],
  ['comments', 'Comments and replies', 'Instagram, TikTok, YouTube, X…', '/app/?mode=comments&start=comments', '💭'],
  ['aichat', 'AI chat, email and more', 'AI assistant chats, Gmail, inboxes, profiles', '/app/?mode=aichat&start=aichat', '✨'],
];
const startGrid = `<div class="start"><h2 class="start-h">What do you want to make?</h2>
<div class="start-grid">${START.map(([k, t, d, href, ic]) => `<a class="start-card" href="${href.replace(/&/g, '&amp;')}" data-k="${k}"><span class="start-ic">${START_IC[k]}</span><b>${t}</b><small>${d}</small><span class="start-go">Start <i aria-hidden="true">→</i></span></a>`).join('')}</div>
<ol class="start-steps"><li><b>1</b><span>Pick what to make</span></li><li><b>2</b><span>Tap anything to edit it</span></li><li><b>3</b><span>Download the image or video</span></li></ol></div>`;
function homePage(p) {
  p.studio = true;
  const feats = [
    ['6 chat styles, 2 post styles, 4 comment styles', 'WhatsApp, iMessage, Instagram DM, Messenger, Telegram, Discord, Instagram and X posts, plus Instagram, TikTok, YouTube comments and X replies.'],
    ['Chat video export', 'Typing indicators, typed replies, auto-scroll. 9:16, 1:1, 4:5, 16:9 up to 4K/60 FPS.'],
    ['Script assistant', 'Generate funny, drama, romance, horror, mystery or prank stories — or paste your own script.'],
    ['Character & sticker library', 'Save recurring characters and stickers and reuse them in any chat.'],
    ['Carousel & batch ZIP', 'Export every carousel slide or all saved projects as one ZIP.'],
    ['Long screenshots', 'Capture an entire conversation in one tall image at up to 4×.'],
    ['Group chats', 'Unlimited members with names, colours and avatars.'],
    ['Private by design', 'Rendering happens on your device. Nothing is uploaded.'],
  ];
  const main = `<div class="wrap"><div class="hero"><h1><span class="grad">Fake Chat Generator</span> for Screenshots, Posts & Chat Videos</h1><p class="lead">${esc(p.lead)}</p>${badges}
${startGrid}</div><div class="try-head"><h2>Or try it right here</h2><p class="sub">Edit the chat below — changes show instantly. <a href="/generators/">Browse all ${toolPages.length} generators →</a></p></div>${studioDiv(p)}${noteBox}</div>
<section><div class="wrap"><div class="stats"><div><b>8</b><span>app styles</span></div><div><b>4K</b><span>video export</span></div><div><b>4×</b><span>PNG export</span></div><div><b>$0</b><span>every feature</span></div></div></div></section>
<section><div class="wrap"><h2>Everything a fake message generator should do — free</h2><p class="sub">No “Pro” plan. Video, AI-style script help, carousels, batch export and libraries are included for everyone.</p><div class="grid">${feats.map(([h, d]) => `<div class="card"><h3>${h}</h3><p>${d}</p></div>`).join('')}</div></div></section>
<section><div class="wrap"><h2>How to make a fake text conversation</h2><ol class="steps"><li>Pick an app style: WhatsApp, iMessage, Instagram, Messenger, Telegram or Discord.</li><li>Set the contact name, photo and status, then write the messages.</li><li>Add photos, voice notes, reactions, ticks and read receipts.</li><li>Download a PNG or export an animated chat video.</li></ol></div></section>
<section><div class="wrap"><h2>Pick a generator</h2><p class="sub">Every generator uses the same editor, so you can restyle a conversation in one click.</p><div class="grid">${toolPages.map(cardFor).join('')}</div></div></section>
<section><div class="wrap"><h2>Who uses ${BRAND}</h2><ul class="uses"><li>TikTok & Reels texting-story creators</li><li>YouTube video essayists</li><li>Social media managers</li><li>UX & product designers</li><li>Marketers & ad creatives</li><li>Teachers teaching online safety</li><li>Writers & filmmakers</li><li>Meme pages</li></ul></div></section>
<section><div class="wrap"><h2>Free vs. typical paid fake chat apps</h2><table class="cmp"><thead><tr><th>Feature</th><th>${BRAND}</th><th>Typical paid tools</th></tr></thead><tbody>
<tr><td>HD PNG, no watermark</td><td>Free</td><td>Free</td></tr><tr><td>Chat video export (up to 4K/60 FPS)</td><td>Free</td><td>Paid plan</td></tr><tr><td>Script assistant</td><td>Free</td><td>Paid plan</td></tr><tr><td>Carousel & batch ZIP export</td><td>Free</td><td>Paid plan</td></tr><tr><td>Character & sticker library</td><td>Free</td><td>Paid plan</td></tr><tr><td>Account required</td><td>Never</td><td>For saving</td></tr></tbody></table></div></section>
${faqHtml(p.faqs, 'Fake chat generator FAQ')}
${ctaBand}`;
  const head = ld({ '@context': 'https://schema.org', '@graph': [
    { '@type': 'Organization', '@id': `${SITE}/#org`, name: BRAND, url: url(''), logo: `${SITE}/apple-touch-icon.png` },
    { '@type': 'WebSite', '@id': `${SITE}/#website`, name: BRAND, url: url(''), publisher: { '@id': `${SITE}/#org` }, inLanguage: 'en' },
  ] }) + appLd(p, `${BRAND} — Fake Chat Generator`) + faqLd(p.faqs);
  return layout(p, main, head);
}

function hubPage(p) {
  const groups = [['Chat generators', toolPages.filter((t) => !['igpost', 'xpost'].includes(t.platform) && !t.tab && !t.kind)], ['Post generators', toolPages.filter((t) => ['igpost', 'xpost'].includes(t.platform))], ['Comment generators', toolPages.filter((t) => t.kind === 'comments')], ['Video & stories', toolPages.filter((t) => t.tab)]];
  const main = `${crumbsHtml(p)}<div class="wrap"><div class="hero"><h1>${esc(p.h1)}</h1><p class="lead">${esc(p.lead)}</p>${badges}</div></div>
${groups.map(([h, list]) => `<section><div class="wrap"><h2>${h}</h2><div class="grid">${list.map(cardFor).join('')}</div></div></section>`).join('')}`;
  return layout(p, main, ld({ '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: toolPages.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.h1, url: url(t.slug) })) }));
}

function pricingPage(p) {
  const faqs = [
    ['Why is everything free?', 'Rendering happens in your browser, so the studio costs very little to run. We would rather have more creators using it than lock features behind a paywall.'],
    ['Is there a watermark on the free plan?', 'No. There is only one plan, and it never adds a watermark.'],
    ['Do I need an account?', 'No. Projects are saved in your browser. Export JSON backups from the Library tab.'],
    ['Can I use exports commercially?', 'Yes, for lawful uses such as ads, videos and client mockups — see the acceptable use policy.'],
  ];
  const rows = [['Every chat, post & comment style', '✓'], ['Comment replies, pins & creator hearts', '✓'], ['HD PNG up to 4×, no watermark', '✓'], ['Long (full-conversation) screenshots', '✓'], ['Chat video export — 9:16, 1:1, 4:5, 16:9', '✓'], ['Up to 4K resolution and 60 FPS', '✓'], ['Typing indicators & typed replies', '✓'], ['Script assistant (6 genres)', '✓'], ['Import chat from text', '✓'], ['Character library (100 characters)', '✓'], ['Sticker library', '✓'], ['Instagram carousel ZIP export', '✓'], ['Batch export all projects as ZIP', '✓'], ['Saved projects & JSON backup', '✓'], ['Copy to clipboard', '✓']];
  const main = `${crumbsHtml(p)}<div class="wrap"><div class="hero"><h1>${esc(p.h1)}</h1><p class="lead">${esc(p.lead)}</p></div>
<div class="card" style="max-width:560px;margin:0 auto;text-align:center;padding:30px"><h2 style="margin:0">Free</h2><p style="font-size:44px;font-weight:800;margin:6px 0;letter-spacing:-.04em">$0 <span style="font-size:16px;color:var(--muted);font-weight:500">forever</span></p><p>All features. No card. No sign-up.</p><p style="margin-top:16px"><a class="btn btn-primary btn-lg" href="/#studio">Open the studio</a></p></div></div>
<section><div class="wrap"><h2>What's included</h2><table class="cmp"><thead><tr><th>Feature</th><th>Free plan</th></tr></thead><tbody>${rows.map(([f, v]) => `<tr><td>${f}</td><td>${v}</td></tr>`).join('')}</tbody></table></div></section>
${faqHtml(faqs, 'Pricing FAQ')}`;
  return layout(p, main, appLd(p, BRAND) + faqLd(faqs));
}

function appPage(p) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
<meta name="robots" content="noindex,follow">
<link rel="canonical" href="${url('')}">
<meta name="theme-color" content="#6D28D9">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="${BRAND}">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<link rel="stylesheet" href="/assets/site.css?v=${VER}">
</head>
<body class="ap-body">
<h1 class="skip">DummyDetail Studio</h1>
<main id="studio" data-layout="app" data-platform="whatsapp"><noscript><p>The studio needs JavaScript. Everything runs locally in your browser.</p></noscript></main>
<script src="/assets/studio.js?v=${VER}" defer></script>
<script src="/assets/pwa.js?v=${VER}" defer></script>
</body>
</html>
`;
}

function plainPage(p) {
  return layout(p, `${crumbsHtml(p)}<div class="wrap"><div class="hero" style="text-align:left"><h1>${esc(p.h1)}</h1></div><div class="prose">${p.body}</div></div>`);
}

/* ── PNG writer for og.png / apple-touch-icon ── */
function png(w, h, pixel) {
  const raw = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) { raw[y * (w * 4 + 1)] = 0; for (let x = 0; x < w; x++) { const [r, g, b] = pixel(x, y); const o = y * (w * 4 + 1) + 1 + x * 4; raw[o] = r; raw[o + 1] = g; raw[o + 2] = b; raw[o + 3] = 255; } }
  const crcT = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; crcT[n] = c >>> 0; }
  const crc = (b) => { let c = 0xFFFFFFFF; for (const x of b) c = crcT[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
  const chunk = (type, data) => { const len = Buffer.alloc(4); len.writeUInt32BE(data.length); const td = Buffer.concat([Buffer.from(type), data]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([len, td, c]); };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 6;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}
const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const inRR = (x, y, bx, by, bw, bh, r) => { if (x < bx || y < by || x > bx + bw || y > by + bh) return false; const cx = Math.min(Math.max(x, bx + r), bx + bw - r), cy = Math.min(Math.max(y, by + r), by + bh - r); return (x - cx) ** 2 + (y - cy) ** 2 <= r * r; };
function ogImage() {
  const bubbles = [[640, 120, 360, 70, 35, [255, 255, 255]], [760, 215, 300, 70, 35, [167, 139, 250]], [640, 310, 420, 70, 35, [255, 255, 255]], [820, 405, 240, 70, 35, [167, 139, 250]], [640, 500, 180, 50, 25, [255, 255, 255]]];
  const blocks = [[110, 200, 380, 44, 12], [110, 270, 300, 44, 12], [110, 360, 230, 22, 11], [110, 400, 270, 22, 11]];
  return png(1200, 630, (x, y) => {
    let c = mix([30, 19, 56], [109, 40, 217], (x / 1200) * 0.7 + (y / 630) * 0.3);
    for (const [bx, by, bw, bh, r, col] of bubbles) if (inRR(x, y, bx, by, bw, bh, r)) c = col;
    for (const [bx, by, bw, bh, r] of blocks) if (inRR(x, y, bx, by, bw, bh, r)) c = [255, 255, 255];
    if (inRR(x, y, 110, 110, 64, 64, 18)) { c = mix([124, 58, 237], [219, 39, 119], (x - 110) / 64); const u = (x - 110) / 2, v = (y - 110) / 2; if ((u >= 8.2 && u <= 15.6 && v >= 7.5 && v <= 22.5) || ((u - 15.6) ** 2 + (v - 15) ** 2 <= 56.25 && u >= 15.6) || ((t) => { const [ax, ay, bx, by, cx, cy] = [8.2, 19.4, 11.8, 22.6, 6.6, 25.2]; const d1 = (u - bx) * (ay - by) - (ax - bx) * (v - by), d2 = (u - cx) * (by - cy) - (bx - cx) * (v - cy), d3 = (u - ax) * (cy - ay) - (cx - ax) * (v - ay); return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0)); })()) c = [255, 255, 255]; for (const dx of [12.3, 15.8, 19.3]) if ((u - dx) ** 2 + (v - 15) ** 2 <= 2.1) c = [124, 58, 237]; }
    return c;
  });
}
// App icon at any size; `pad` shrinks the glyph for maskable icons (safe zone).
function touchIcon(size = 180, pad = 1) {
  const k = 32 / size, dots = [[12.3, [124, 58, 237]], [15.8, [162, 58, 216]], [19.3, [219, 39, 119]]];
  return png(size, size, (px, py) => {
    const u = 16 + (px * k - 16) / pad, v = 16 + (py * k - 16) / pad;
    let c = mix([124, 58, 237], [219, 39, 119], (px + py) / (2 * size));
    const body = (u >= 8.2 && u <= 15.6 && v >= 7.5 && v <= 22.5) || ((u - 15.6) ** 2 + (v - 15) ** 2 <= 56.25 && u >= 15.6);
    const tail = ((t) => { const [ax, ay, bx, by, cx, cy] = [8.2, 19.4, 11.8, 22.6, 6.6, 25.2]; const d1 = (u - bx) * (ay - by) - (ax - bx) * (v - by), d2 = (u - cx) * (by - cy) - (bx - cx) * (v - cy), d3 = (u - ax) * (cy - ay) - (cx - ax) * (v - ay); return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0)); })();
    if (body || tail) c = [255, 255, 255];
    for (const [dx, col] of dots) if ((u - dx) ** 2 + (v - 15) ** 2 <= 1.45 ** 2) c = col;
    return c;
  });
}

/* ── build ── */
rmSync(OUT, { recursive: true, force: true });
const write = (rel, content) => { const f = join(OUT, rel); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, content); };

for (const p of pages) {
  const html = p.type === 'home' ? homePage(p) : p.type === 'tool' ? toolPage(p) : p.type === 'hub' ? hubPage(p) : p.type === 'pricing' ? pricingPage(p) : p.type === 'app' ? appPage(p) : plainPage(p);
  write(p.slug ? `${p.slug}/index.html` : 'index.html', html);
}
write('404.html', layout({ slug: '404', type: 'page', nav: 'Not found', title: `Page not found | ${BRAND}`, desc: 'This page does not exist.', noindex: true }, `<div class="wrap"><div class="hero"><h1>Page not found</h1><p class="lead">That page doesn't exist. Try one of our free generators instead.</p><a class="btn btn-primary btn-lg" href="/generators/">See all generators</a></div></div>`).replace(/<link rel="canonical"[^>]*>\n/, ''));

mkdirSync(join(OUT, 'assets'), { recursive: true });
copyFileSync(join(SRC, 'assets', 'site.css'), join(OUT, 'assets', 'site.css'));
copyFileSync(join(SRC, 'assets', 'studio.js'), join(OUT, 'assets', 'studio.js'));
write('favicon.svg', LOGO.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '));
write('logo.svg', LOGO_FULL);
write('og.png', ogImage());
write('apple-touch-icon.png', touchIcon());
write('icon-192.png', touchIcon(192));
write('icon-512.png', touchIcon(512));
write('icon-maskable-512.png', touchIcon(512, 0.78));
write('site.webmanifest', JSON.stringify({
  id: '/', name: `${BRAND} – Fake Chat & Post Generator`, short_name: BRAND, description: 'Make chat screenshots, texting-story videos and social post mockups. Free, private, works offline.',
  start_url: '/app/?source=pwa', scope: '/', display: 'standalone', display_override: ['window-controls-overlay', 'standalone'], orientation: 'any',
  background_color: '#FAFAFB', theme_color: '#6D28D9', categories: ['productivity', 'photo', 'entertainment'],
  icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' }, { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }, { src: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  shortcuts: [{ name: 'New chat', url: '/app/?platform=whatsapp&mode=chat', icons: [{ src: '/icon-192.png', sizes: '192x192' }] }, { name: 'Texting story', url: '/texting-story-maker/', icons: [{ src: '/icon-192.png', sizes: '192x192' }] }, { name: 'Post mockup', url: '/app/?platform=igpost&mode=post', icons: [{ src: '/icon-192.png', sizes: '192x192' }] }],
}, null, 1));
copyFileSync(join(SRC, 'assets', 'pwa.js'), join(OUT, 'assets', 'pwa.js'));
write('sw.js', readFileSync(join(SRC, 'assets', 'sw.js'), 'utf8').replaceAll('__VER__', VER));
write('robots.txt', `User-agent: *\nAllow: /\nDisallow: /404.html\n\nSitemap: ${SITE}/sitemap.xml\n`);
const prio = (p) => (p.type === 'home' ? '1.0' : p.type === 'tool' ? '0.9' : p.type === 'hub' ? '0.8' : p.type === 'pricing' ? '0.6' : '0.3');
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter((p) => !p.noindex).map((p) => `  <url><loc>${url(p.slug)}</loc><lastmod>${TODAY}</lastmod><priority>${prio(p)}</priority></url>`).join('\n')}\n</urlset>\n`);
// Netlify / Cloudflare Pages headers
write('_headers', `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Frame-Options: SAMEORIGIN\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n  Content-Security-Policy: default-src 'self'; img-src 'self' data: blob:; media-src 'self' blob:; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'self'\n\n/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n\n/*.png\n  Cache-Control: public, max-age=604800\n\n/sw.js\n  Cache-Control: no-cache\n  Service-Worker-Allowed: /\n`);
// Vercel equivalent
const VERCEL = { cleanUrls: false, trailingSlash: true, headers: [
  { source: '/sw.js', headers: [{ key: 'Cache-Control', value: 'no-cache' }, { key: 'Service-Worker-Allowed', value: '/' }] },
  { source: '/assets/(.*)', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
  { source: '/(.*)', headers: [{ key: 'X-Content-Type-Options', value: 'nosniff' }, { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' }, { key: 'X-Frame-Options', value: 'SAMEORIGIN' }, { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' }] }] };
write('vercel.json', JSON.stringify(VERCEL, null, 1));
// Repo-root config: Vercel deploys the prebuilt ./site folder (no install or build step needed).
writeFileSync(join(SRC, '..', 'vercel.json'), JSON.stringify({ framework: null, buildCommand: 'node src/build.mjs', outputDirectory: 'site', ...VERCEL }, null, 1) + '\n');

/* ── keyword research report ── */
const kwRows = pages.map((p) => `| \`${path(p.slug)}\` | **${p.kw.primary}** | ${p.kw.intent} | ${p.kw.vol} | ${p.kw.kd} | ${p.kw.secondary.join(', ') || '—'} | ${p.kw.longtail.join(', ') || '—'} |`).join('\n');
const onpage = pages.map((p) => `| \`${path(p.slug)}\` | ${p.title.length} | ${p.desc.length} | ${esc(p.h1)} |`).join('\n');
write('../KEYWORDS.md', readFileSync(join(SRC, 'keywords-intro.md'), 'utf8') + `\n## Keyword map (one primary keyword per URL — no cannibalisation)\n\nVol/KD are directional estimates (H/M/L). Validate in Ahrefs, Semrush or Google Search Console before investing in more content.\n\n| URL | Primary keyword | Intent | Vol | KD | Secondary keywords | Long-tail (used in FAQ/H2s) |\n|---|---|---|---|---|---|---|\n${kwRows}\n\n## On-page checklist output\n\n| URL | Title length (≤60) | Meta description length (≤160) | H1 |\n|---|---|---|---|\n${onpage}\n`);

console.log(`Built ${pages.length + 1} pages into ${OUT} for ${SITE}`);
