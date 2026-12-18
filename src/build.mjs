// Static site generator for DummyDetail. Usage:  SITE_URL=https://your-domain.com node src/build.mjs
import { mkdirSync, writeFileSync, copyFileSync, rmSync, readFileSync } from 'node:fs';
import { minifyJS } from './minify.mjs';
import { ES_PAGES, ES_UI } from './es.mjs';
import { deflateSync } from 'node:zlib';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages, toolPages, bySlug, BRAND } from './pages.mjs';
import { EXTRA, ENTITY, FACTS } from './seo-content.mjs';
import { GUIDES, AUTHOR } from './guides.mjs';
import { createHash } from 'node:crypto';
import { TYPES, PLATFORMS, EXISTING, USE_NOTE, SPOT, QA, TYPE_QA, DEEP } from './platform-pages.mjs';

// Guides are registered as pages so the nav, sitemap and keyword report pick them up.
const guidePages = GUIDES.map((g) => ({ type: 'guide', kw: { primary: g.h1.toLowerCase(), intent: 'Informational', vol: 'M', kd: 'Low', secondary: [], longtail: [] }, ...g }));
pages.push({ type: 'guides', slug: 'guides', nav: 'Guides', title: 'Guides: Fake Chats & Texting Stories | DummyDetail',
  desc: 'Step-by-step guides to making chat mockups and texting story videos, and to checking whether a chat screenshot is real. Free, practical, honest.',
  h1: 'Guides', lead: 'Practical, step-by-step guides to making chat mockups and texting story videos responsibly, and to checking screenshots you see online.',
  kw: { primary: 'fake chat guides', intent: 'Informational', vol: 'L', kd: 'Low', secondary: [], longtail: [] } }, ...guidePages);
// Type hubs (one per studio type) and platform pages (one per platform without a hand-written page).
const typeOf = {}; // platform -> type key
for (const p of PLATFORMS) typeOf[p.p] = p.type;
const TYPE_PLATS = { chat: ['whatsapp', 'imessage', 'instagram', 'tiktokdm', 'messenger', 'xdm', 'ios6', 'telegram', 'snapchat', 'discord', 'threadsdm', 'redditchat', 'linkedin', 'gmessages', 'signal', 'metabiz', 'line', 'kakaotalk', 'tinder', 'bumble', 'grindr', 'wechat', 'slack', 'teams', 'bluesky', 'viber', 'hinge', 'androidold'], aichat: ['aichat', 'aiclaude', 'aigemini', 'aigrok', 'aiperplexity'], email: ['email', 'gmail', 'redactedmail', 'outlook'], screens: ['lockscreen', 'homescreen', 'callscreen', 'recents', 'androidshade', 'datematch'], comments: ['igcomments', 'ttcomments', 'ytcomments', 'xreplies', 'fbcomments', 'threadsreplies', 'redditcomments', 'licomments', 'ttreply'], story: ['igstory', 'wastatus', 'ttstory', 'snapstory'], post: ['igpost', 'ttpost', 'ytpost', 'xpost', 'fbpost', 'threadspost', 'redditpost', 'lipost'], inbox: ['iginbox', 'wainbox', 'imsginbox', 'snapinbox', 'ttinbox', 'msgrinbox'], activity: ['igactivity', 'ttactivity', 'xactivity', 'fbactivity', 'threadsactivity'], feed: ['ttfeed', 'igfeed', 'fbfeed'], profile: ['igprofile', 'waprofile', 'ttprofile', 'xprofile', 'fbprofile', 'snapprofile', 'discordprofile'] };
for (const [k, list] of Object.entries(TYPE_PLATS)) for (const pl of list) typeOf[pl] = typeOf[pl] || k;
const typePages = Object.entries(TYPES).map(([key, t]) => ({ ...t, type: 'typehub', key, platform: t.first, kw: { primary: t.kw, intent: 'Transactional', vol: 'n/a', kd: 'n/a', secondary: t.sec, longtail: [] }, lead: t.desc }));
const platPages = PLATFORMS.map((x) => ({ ...x, type: 'plat', platform: x.p, h1: x.title.split(/ [–|] /)[0], lead: x.desc, short: x.desc, noindex: x.index === false, kw: { primary: x.kw, intent: 'Transactional', vol: x.index === false ? 'none found' : 'n/a', kd: 'n/a', secondary: x.sec, longtail: [] } }));
const hubOf = (pl) => typePages.find((t) => t.key === typeOf[pl]);
const pageFor = (pl) => bySlug[EXISTING[pl]] || platPages.find((x) => x.platform === pl);
pages.push(...typePages, ...platPages);
const PLAT_LINKS = JSON.stringify(Object.fromEntries(Object.keys(typeOf).map((pl) => [pl, pageFor(pl)]).filter(([, t]) => t).map(([pl, t]) => [pl, `/${t.slug}/`])));
for (const g of pages) bySlug[g.slug] = g;

const SRC = dirname(fileURLToPath(import.meta.url));
const OUT = join(SRC, '..', 'site');
const SITE = (process.env.SITE_URL || 'https://dummydetail.com').replace(/\/$/, '');
const TODAY = new Date().toISOString().slice(0, 10);
const VER = Date.now().toString(36);
const UPDATED = process.env.CONTENT_UPDATED || '2026-12-14'; // bump when page copy changes
const ORG = `${SITE}/#org`, WEBSITE = `${SITE}/#website`;
const INDEXNOW_KEY = createHash('sha256').update('dummydetail-indexnow').digest('hex').slice(0, 32);
const fmtDate = (d) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const OG_ACCENT = { whatsapp: [37, 211, 102], imessage: [10, 132, 255], instagram: [225, 48, 108], messenger: [0, 132, 255], telegram: [42, 171, 238], discord: [88, 101, 242], igpost: [225, 48, 108], xpost: [29, 155, 240], igcomments: [225, 48, 108], ttcomments: [254, 44, 85], ytcomments: [255, 0, 0] };
const ogFor = (p) => (p.type === 'tool' ? `og/${p.slug}.png` : p.type === 'typehub' ? `og/type-${p.key}.png` : p.type === 'plat' ? `og/type-${p.type === 'plat' ? typeOf[p.platform] : ''}.png` : 'og.png');
const toolHub = (p) => (p.type === 'plat' ? hubOf(p.platform) : p.type === 'tool' && !p.tab && !p.group && EXISTING[p.platform] === p.slug ? hubOf(p.platform) : null);
const trail = (p) => p.slug ? [['Home', ''], ...(p.type === 'tool' || p.type === 'plat' || p.type === 'typehub' ? [['Generators', 'generators']] : p.type === 'guide' ? [['Guides', 'guides']] : []), ...(toolHub(p) ? [[toolHub(p).nav, toolHub(p).slug]] : []), [p.nav, p.slug]] : [];

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const url = (slug) => `${SITE}/${slug ? slug + '/' : ''}`;
const path = (slug) => `/${slug ? slug + '/' : ''}`;
const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;

const LOGO = `<svg viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7C3AED"/><stop offset="1" stop-color="#DB2777"/></linearGradient></defs><rect width="32" height="32" rx="9" fill="url(#lg)"/><path d="M9.6 7.5H15.6a7.5 7.5 0 0 1 0 15H11.6L7.4 25.3c-.6.4-1.3-.1-1.1-.8L8.2 19.6V8.9a1.4 1.4 0 0 1 1.4-1.4z" fill="#fff"/><circle cx="12.3" cy="15" r="1.45" fill="#7C3AED"/><circle cx="15.8" cy="15" r="1.45" fill="#A23AD8"/><circle cx="19.3" cy="15" r="1.45" fill="#DB2777"/></svg>`;
const WORDMARK = '<span class="wm">Dummy<span>Detail</span></span>';
/* full logo (mark + name) as a standalone file */
const LOGO_FULL = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 236 40" width="236" height="40"><g transform="translate(0 4)"><defs><linearGradient id="lgf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7C3AED"/><stop offset="1" stop-color="#DB2777"/></linearGradient></defs><rect width="32" height="32" rx="9" fill="url(#lgf)"/><path d="M9.6 7.5H15.6a7.5 7.5 0 0 1 0 15H11.6L7.4 25.3c-.6.4-1.3-.1-1.1-.8L8.2 19.6V8.9a1.4 1.4 0 0 1 1.4-1.4z" fill="#fff"/><circle cx="12.3" cy="15" r="1.45" fill="#7C3AED"/><circle cx="15.8" cy="15" r="1.45" fill="#A23AD8"/><circle cx="19.3" cy="15" r="1.45" fill="#DB2777"/></g><text x="42" y="28.5" font-family="Inter,'Segoe UI',system-ui,-apple-system,Arial,sans-serif" font-size="24" font-weight="800" letter-spacing="-0.6" fill="#14112A">Dummy<tspan fill="#6D28D9">Detail</tspan></text></svg>`;

const GTM = `<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-WLBCXJP7"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
</script>`;
const ICO = (d) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const MEGA = [
  ['chat', 'Chat screenshots', 'WhatsApp, iMessage, Tinder, Slack and 24 more chat apps.', '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>'],
  ['aichat', 'AI chats', 'ChatGPT, Claude, Gemini, Grok and Perplexity conversations.', '<path d="M12 3l1.8 4.6L18.5 9l-4.7 1.6L12 15l-1.8-4.4L5.5 9l4.7-1.4z"/><path d="M18 15l.8 2 2 .8-2 .7-.8 2-.7-2-2-.7 2-.8z"/>'],
  ['post', 'Social posts', 'Instagram, TikTok, X, YouTube, Facebook, Reddit and LinkedIn.', '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9.5" r="1.6"/><path d="M20 15l-4.5-4.5L6 20"/>'],
  ['comments', 'Comments & replies', 'Comment threads, X replies and TikTok reply stickers.', '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01"/>'],
  ['story', 'Stories & status', 'Instagram, TikTok and Snapchat stories, WhatsApp status.', '<circle cx="12" cy="12" r="8.5" stroke-dasharray="4 2.2"/><circle cx="12" cy="12" r="4.5"/>'],
  ['feed', 'Reels & videos', 'Full-screen TikTok, Reels and Facebook video frames.', '<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M10.5 9.5v5l4-2.5z"/>'],
  ['profile', 'Profiles', 'Instagram, TikTok, X, WhatsApp and Discord profile screens.', '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c1.2-3.6 4-5.2 7-5.2s5.8 1.6 7 5.2"/>'],
  ['inbox', 'Inbox lists', 'Instagram, WhatsApp, iMessage and Messenger chat lists.', '<path d="M4 6h16M4 12h16M4 18h10"/>'],
  ['activity', 'Notifications', 'Likes, follows and mentions activity screens.', '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>'],
  ['screens', 'Phone screens', 'Lock screen notifications, home screens and call screens.', '<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>'],
  ['email', 'Emails', 'Apple Mail, Gmail and Outlook emails, plus redacted emails.', '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/>'],
];
// our own simple glyphs, not app logos
const G = {
  chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>',
  phone: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>',
  photo: '<rect x="4" y="4" width="16" height="16" rx="4.5"/><circle cx="12" cy="12" r="3.6"/><path d="M16.6 7.4h.01"/>',
  play: '<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M10.5 9.5v5l4-2.5z"/>',
  ghost: '<path d="M6 20V11a6 6 0 0 1 12 0v9l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5z"/><path d="M10 11h.01M14 11h.01"/>',
  post: '<path d="M4 6h16M4 12h16M4 18h10"/>',
  people: '<circle cx="9" cy="9" r="3"/><circle cx="16.5" cy="10" r="2.4"/><path d="M3.5 19c.8-3 3-4.6 5.5-4.6s4.7 1.6 5.5 4.6M14.5 15.2c2.6-.5 4.8.8 5.6 3.8"/>',
  spark: '<path d="M12 3l1.8 4.6L18.5 9l-4.7 1.6L12 15l-1.8-4.4L5.5 9l4.7-1.4z"/><path d="M18 15l.8 2 2 .8-2 .7-.8 2-.7-2-2-.7 2-.8z"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
  bubbles: '<path d="M3.5 5h11v8H8l-4.5 3.5z"/><path d="M14.5 9h6v8.5L17 15h-6v-2"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/>',
  forum: '<circle cx="12" cy="12" r="8.5"/><path d="M8 12h8M12 8v8"/>',
};
const APPS = [
  ['WhatsApp', 'linear-gradient(135deg,#16A34A,#0F7A3A)', G.chat, [['whatsapp-chat-generator', 'Chat'], ['group-chat-generator', 'Group chat'], ['whatsapp-status-generator', 'Status'], ['whatsapp-chat-list-mockup', 'Chat list'], ['whatsapp-profile-generator', 'Contact info']]],
  ['iPhone & Android', 'linear-gradient(135deg,#3B82F6,#1D4ED8)', G.phone, [['imessage-generator', 'iMessage'], ['android-text-message-generator', 'Android text'], ['imessage-list-mockup', 'Messages list'], ['iphone-notification-generator', 'Lock screen'], ['iphone-home-screen-generator', 'Home screen'], ['call-screen-generator', 'Call screen'], ['missed-calls-screen-generator', 'Missed calls'], ['android-notification-shade-mockup', 'Android alerts'], ['old-iphone-text-generator', 'Old iPhone'], ['old-android-text-generator', 'Old Android']]],
  ['Instagram', 'linear-gradient(135deg,#F59E0B,#E1306C 45%,#7C3AED)', G.photo, [['instagram-dm-generator', 'DM'], ['instagram-post-generator', 'Post'], ['instagram-story-generator', 'Story'], ['instagram-reel-generator', 'Reel'], ['instagram-comment-generator', 'Comments'], ['instagram-inbox-generator', 'Inbox'], ['instagram-notification-generator', 'Notifications'], ['instagram-profile-generator', 'Profile']]],
  ['TikTok', 'linear-gradient(135deg,#18181B,#0B0B0F)', G.play, [['tiktok-post-generator', 'Post'], ['tiktok-dm-generator', 'DM'], ['tiktok-video-mockup-generator', 'Video screen'], ['tiktok-story-generator', 'Story'], ['tiktok-comment-generator', 'Comments'], ['tiktok-reply-to-comment-generator', 'Reply sticker'], ['tiktok-inbox-mockup', 'Inbox'], ['tiktok-notification-generator', 'Notifications'], ['tiktok-profile-generator', 'Profile']]],
  ['Snapchat', 'linear-gradient(135deg,#FFE600,#FACC15)', G.ghost, [['snapchat-chat-generator', 'Chat'], ['snapchat-story-generator', 'Story'], ['snapchat-chat-list-mockup', 'Chat list'], ['snapchat-profile-generator', 'Profile']], true],
  ['X (Twitter)', 'linear-gradient(135deg,#3F3F46,#18181B)', G.post, [['tweet-generator', 'Post'], ['twitter-dm-generator', 'DM'], ['tweet-reply-generator', 'Replies'], ['twitter-notification-generator', 'Notifications'], ['twitter-profile-generator', 'Profile']]],
  ['Facebook & Messenger', 'linear-gradient(135deg,#1877F2,#8B3DFF)', G.people, [['messenger-chat-generator', 'Messenger'], ['facebook-post-generator', 'Post'], ['facebook-comment-generator', 'Comments'], ['facebook-reel-generator', 'Reel'], ['messenger-chat-list-mockup', 'Chat list'], ['facebook-notification-generator', 'Notifications'], ['facebook-profile-generator', 'Profile'], ['meta-business-inbox-mockup', 'Business inbox']]],
  ['AI chats', 'linear-gradient(135deg,#8B5CF6,#5B21B6)', G.spark, [['chatgpt-conversation-generator', 'ChatGPT-style'], ['claude-chat-generator', 'Claude-style'], ['gemini-chat-generator', 'Gemini-style'], ['grok-chat-generator', 'Grok-style'], ['perplexity-answer-generator', 'Perplexity-style']]],
  ['Dating apps', 'linear-gradient(135deg,#FB7185,#E11D48)', G.heart, [['tinder-chat-generator', 'Tinder'], ['bumble-chat-generator', 'Bumble'], ['hinge-chat-generator', 'Hinge'], ['grindr-chat-generator', 'Grindr'], ['dating-match-screen-mockup', 'Match screen']]],
  ['Discord, Telegram & more', 'linear-gradient(135deg,#6366F1,#4338CA)', G.bubbles, [['discord-message-generator', 'Discord'], ['telegram-chat-generator', 'Telegram'], ['signal-chat-generator', 'Signal'], ['wechat-chat-generator', 'WeChat'], ['line-chat-generator', 'LINE'], ['kakaotalk-chat-generator', 'KakaoTalk'], ['viber-chat-generator', 'Viber'], ['bluesky-dm-generator', 'Bluesky'], ['threads-dm-generator', 'Threads DM'], ['reddit-chat-generator', 'Reddit chat'], ['discord-profile-generator', 'Discord profile']]],
  ['Work & email', 'linear-gradient(135deg,#14B8A6,#0F766E)', G.mail, [['gmail-screenshot-generator', 'Gmail'], ['outlook-email-generator', 'Outlook'], ['slack-message-generator', 'Slack'], ['teams-chat-generator', 'Teams'], ['linkedin-message-generator', 'LinkedIn message'], ['linkedin-post-generator', 'LinkedIn post'], ['linkedin-comment-generator', 'LinkedIn comments'], ['redacted-email-generator', 'Redacted email']]],
  ['Threads, Reddit & YouTube', 'linear-gradient(135deg,#F97316,#DC2626)', G.forum, [['threads-post-generator', 'Threads post'], ['threads-reply-generator', 'Threads replies'], ['threads-notification-generator', 'Threads activity'], ['reddit-post-generator', 'Reddit post'], ['reddit-comment-generator', 'Reddit comments'], ['youtube-video-mockup-generator', 'YouTube video'], ['youtube-comment-generator', 'YouTube comments']]],
];
const POPULAR = [['whatsapp-chat-generator', 'WhatsApp chat'], ['imessage-generator', 'iPhone messages'], ['instagram-dm-generator', 'Instagram DM'], ['snapchat-chat-generator', 'Snapchat chat'], ['instagram-post-generator', 'Instagram post'], ['chat-video-maker', 'Chat video'], ['texting-story-maker', 'Texting story']];
// accent colour for each app's preview pictures
const ACC = { 'WhatsApp': '#16A34A', 'iPhone & Android': '#2563EB', 'Instagram': '#E1306C', 'TikTok': '#111827', 'Snapchat': '#EAB308', 'X (Twitter)': '#27272A', 'Facebook & Messenger': '#1877F2', 'AI chats': '#7C3AED', 'Dating apps': '#E11D48', 'Discord, Telegram & more': '#4F46E5', 'Work & email': '#0F766E', 'Threads, Reddit & YouTube': '#EA580C' };
// which little preview picture fits a generator
const KIND = (s) => /chat-list|inbox|list-mockup/.test(s) ? 'list' : /profile|contact-info/.test(s) ? 'profile' : /story|status/.test(s) ? 'story' : /reel|video-mockup|video-screen/.test(s) ? 'reel'
  : /comment|reply|replies/.test(s) ? 'comments' : /iphone-notification/.test(s) ? 'lock' : /notification/.test(s) ? 'notif' : /home-screen/.test(s) ? 'home' : /call-screen/.test(s) ? 'call' : /missed-calls/.test(s) ? 'recents'
  : /gmail|outlook|email/.test(s) ? 'email' : /chatgpt|claude|gemini|grok|perplexity/.test(s) ? 'ai' : /dating-match/.test(s) ? 'match' : /post|tweet-generator/.test(s) ? 'post' : 'chat';
// our own simple sketches of each screen type, drawn once per page and reused
const PV = {
  chat: '<rect x="6" y="8" width="30" height="9" rx="4.5" fill="#E5E7EB"/><rect x="24" y="21" width="30" height="9" rx="4.5" fill="currentColor"/><rect x="6" y="34" width="24" height="9" rx="4.5" fill="#E5E7EB"/><rect x="20" y="47" width="34" height="9" rx="4.5" fill="currentColor"/><rect x="30" y="60" width="24" height="9" rx="4.5" fill="currentColor" opacity=".55"/><rect x="6" y="72" width="48" height="5" rx="2.5" fill="#F3F4F6"/>',
  list: [8, 24, 40, 56].map((y, i) => '<circle cx="12" cy="' + (y + 6) + '" r="5.5" fill="currentColor" opacity="' + [0.9, 0.6, 0.75, 0.45][i] + '"/><rect x="21" y="' + (y + 2) + '" width="' + [26, 20, 24, 18][i] + '" height="3.5" rx="1.75" fill="#374151" opacity=".75"/><rect x="21" y="' + (y + 8) + '" width="' + [18, 24, 14, 20][i] + '" height="3" rx="1.5" fill="#D1D5DB"/>').join('') + '<rect x="6" y="72" width="48" height="4" rx="2" fill="#F3F4F6"/>',
  profile: '<circle cx="30" cy="15" r="8.5" fill="currentColor"/><rect x="20" y="27" width="20" height="3.5" rx="1.75" fill="#374151"/><rect x="8" y="34" width="12" height="3" rx="1.5" fill="#9CA3AF"/><rect x="24" y="34" width="12" height="3" rx="1.5" fill="#9CA3AF"/><rect x="40" y="34" width="12" height="3" rx="1.5" fill="#9CA3AF"/>' + [0, 1, 2, 3, 4, 5].map((i) => '<rect x="' + (5 + (i % 3) * 17) + '" y="' + (43 + Math.floor(i / 3) * 17) + '" width="16" height="16" rx="2" fill="currentColor" opacity="' + [0.55, 0.3, 0.45, 0.25, 0.5, 0.35][i] + '"/>').join(''),
  post: '<circle cx="9" cy="8" r="4" fill="currentColor"/><rect x="16" y="6.5" width="20" height="3.5" rx="1.75" fill="#9CA3AF"/><rect x="4" y="16" width="52" height="40" rx="3" fill="currentColor" opacity=".8"/><circle cx="8" cy="62" r="2.4" fill="#9CA3AF"/><circle cx="15" cy="62" r="2.4" fill="#9CA3AF"/><circle cx="22" cy="62" r="2.4" fill="#9CA3AF"/><rect x="5" y="69" width="36" height="3" rx="1.5" fill="#D1D5DB"/><rect x="5" y="75" width="26" height="3" rx="1.5" fill="#E5E7EB"/>',
  story: '<rect width="60" height="80" rx="6" fill="currentColor"/><rect x="5" y="4" width="24" height="2" rx="1" fill="#fff"/><rect x="31" y="4" width="24" height="2" rx="1" fill="#fff" opacity=".5"/><circle cx="10" cy="13" r="4" fill="#fff"/><rect x="17" y="11.5" width="16" height="3" rx="1.5" fill="#fff" opacity=".85"/><rect x="6" y="67" width="48" height="8" rx="4" fill="none" stroke="#fff" stroke-width="1.4"/>',
  reel: '<rect width="60" height="80" rx="6" fill="#1F2937"/><path d="M26 33l10 7-10 7z" fill="#fff"/><circle cx="52" cy="42" r="3" fill="#fff" opacity=".85"/><circle cx="52" cy="52" r="3" fill="#fff" opacity=".85"/><circle cx="52" cy="62" r="3" fill="currentColor"/><rect x="6" y="66" width="30" height="3" rx="1.5" fill="#fff" opacity=".85"/><rect x="6" y="72" width="22" height="3" rx="1.5" fill="#fff" opacity=".5"/>',
  comments: '<rect x="4" y="4" width="52" height="18" rx="3" fill="currentColor" opacity=".75"/>' + [30, 44, 58].map((y) => '<circle cx="9" cy="' + (y + 4) + '" r="4" fill="#D1D5DB"/><rect x="16" y="' + y + '" width="22" height="3" rx="1.5" fill="#374151" opacity=".7"/><rect x="16" y="' + (y + 5.5) + '" width="34" height="3" rx="1.5" fill="#D1D5DB"/>').join('') + '<rect x="4" y="72" width="52" height="6" rx="3" fill="#F3F4F6"/>',
  notif: [6, 21, 36, 51, 66].map((y, i) => '<circle cx="10" cy="' + (y + 5) + '" r="5" fill="currentColor" opacity="' + [0.9, 0.6, 0.8, 0.5, 0.7][i] + '"/><rect x="18" y="' + (y + 1.5) + '" width="' + [24, 18, 22, 16, 20][i] + '" height="3" rx="1.5" fill="#374151" opacity=".7"/><rect x="18" y="' + (y + 6.5) + '" width="14" height="2.5" rx="1.25" fill="#D1D5DB"/><rect x="46" y="' + y + '" width="9" height="9" rx="1.5" fill="#E5E7EB"/>').join(''),
  lock: '<rect width="60" height="80" rx="6" fill="#312E81"/><rect x="18" y="9" width="24" height="7" rx="2" fill="#fff" opacity=".9"/><rect x="24" y="19" width="12" height="2.5" rx="1.25" fill="#fff" opacity=".6"/><rect x="5" y="30" width="50" height="15" rx="4" fill="#fff" opacity=".88"/><circle cx="11" cy="37.5" r="3.5" fill="currentColor"/><rect x="17" y="34" width="20" height="2.6" rx="1.3" fill="#374151"/><rect x="17" y="39" width="30" height="2.4" rx="1.2" fill="#9CA3AF"/><rect x="5" y="48" width="50" height="15" rx="4" fill="#fff" opacity=".7"/><circle cx="11" cy="55.5" r="3.5" fill="#22C55E"/><rect x="17" y="52" width="16" height="2.6" rx="1.3" fill="#374151"/><rect x="17" y="57" width="26" height="2.4" rx="1.2" fill="#9CA3AF"/>',
  home: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => '<rect x="' + (6 + (i % 4) * 13) + '" y="' + (8 + Math.floor(i / 4) * 15) + '" width="9" height="9" rx="2.5" fill="' + ['currentColor', '#F59E0B', '#10B981', '#3B82F6', '#EF4444', '#8B5CF6', 'currentColor', '#14B8A6', '#F97316', '#0EA5E9', '#EC4899', '#84CC16'][i] + '"/>').join('') + '<rect x="4" y="64" width="52" height="12" rx="4" fill="#E5E7EB"/><rect x="9" y="66.5" width="7" height="7" rx="2" fill="#22C55E"/><rect x="21" y="66.5" width="7" height="7" rx="2" fill="#3B82F6"/><rect x="33" y="66.5" width="7" height="7" rx="2" fill="currentColor"/><rect x="45" y="66.5" width="7" height="7" rx="2" fill="#F59E0B"/>',
  call: '<rect width="60" height="80" rx="6" fill="#111827"/><circle cx="30" cy="24" r="10" fill="currentColor"/><rect x="18" y="39" width="24" height="3.5" rx="1.75" fill="#fff"/><rect x="23" y="45" width="14" height="2.5" rx="1.25" fill="#fff" opacity=".5"/><circle cx="17" cy="66" r="6" fill="#EF4444"/><circle cx="43" cy="66" r="6" fill="#22C55E"/>',
  recents: [6, 19, 32, 45, 58].map((y, i) => '<rect x="6" y="' + y + '" width="' + [26, 22, 28, 20, 24][i] + '" height="3.5" rx="1.75" fill="' + (i === 0 || i === 2 ? '#EF4444' : '#374151') + '" opacity=".85"/><rect x="6" y="' + (y + 6) + '" width="16" height="2.6" rx="1.3" fill="#D1D5DB"/><circle cx="51" cy="' + (y + 4) + '" r="3" fill="none" stroke="currentColor" stroke-width="1.2"/>').join('') + '<rect x="4" y="72" width="52" height="5" rx="2.5" fill="#F3F4F6"/>',
  email: '<rect x="4" y="5" width="52" height="7" rx="3.5" fill="#F3F4F6"/><circle cx="9" cy="22" r="4.5" fill="currentColor"/><rect x="17" y="18.5" width="24" height="3.5" rx="1.75" fill="#374151"/><rect x="17" y="24" width="16" height="2.6" rx="1.3" fill="#9CA3AF"/><rect x="4" y="34" width="44" height="4.5" rx="2" fill="#111827"/><rect x="4" y="44" width="52" height="3" rx="1.5" fill="#D1D5DB"/><rect x="4" y="50" width="48" height="3" rx="1.5" fill="#D1D5DB"/><rect x="4" y="56" width="50" height="3" rx="1.5" fill="#D1D5DB"/><rect x="4" y="62" width="30" height="3" rx="1.5" fill="#D1D5DB"/>',
  ai: '<rect x="26" y="7" width="28" height="9" rx="4.5" fill="#E5E7EB"/><path d="M9 22l1.6 4 4 1.6-4 1.6L9 33.2l-1.6-4-4-1.6 4-1.6z" fill="currentColor"/><rect x="18" y="23" width="36" height="3" rx="1.5" fill="#9CA3AF"/><rect x="18" y="29" width="32" height="3" rx="1.5" fill="#9CA3AF"/><rect x="18" y="35" width="34" height="3" rx="1.5" fill="#9CA3AF"/><rect x="18" y="41" width="22" height="3" rx="1.5" fill="#9CA3AF"/><rect x="18" y="49" width="30" height="3" rx="1.5" fill="#D1D5DB"/><rect x="4" y="67" width="52" height="10" rx="5" fill="none" stroke="#D1D5DB" stroke-width="1.2"/><circle cx="50" cy="72" r="2.6" fill="currentColor"/>',
  match: '<rect width="60" height="80" rx="6" fill="currentColor" opacity=".12"/><circle cx="22" cy="30" r="11" fill="currentColor" opacity=".55"/><circle cx="38" cy="30" r="11" fill="currentColor"/><path d="M30 46c-3-2-6-4-6-7a3 3 0 0 1 6-1 3 3 0 0 1 6 1c0 3-3 5-6 7z" fill="currentColor"/><rect x="16" y="52" width="28" height="3.5" rx="1.75" fill="#374151"/><rect x="10" y="64" width="40" height="9" rx="4.5" fill="currentColor"/>',
};
const pvSprite = () => '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' + Object.entries(PV).map(([k, d]) => '<symbol id="pv-' + k + '" viewBox="0 0 60 80">' + d + '</symbol>').join('') + '</defs></svg>';
const pv = (s, color) => '<span class="pv" style="color:' + color + '"><svg viewBox="0 0 60 80" aria-hidden="true"><use href="#pv-' + KIND(s) + '"/></svg></span>';
const toolCards = (n, items) => items.map(([s, l], i) => '<li><a href="/' + s + '/">' + pv(s, ACC[n]) + '<span class="tc-l">' + esc(l) + '</span>' + (i === 0 ? '<em>Start here</em>' : '') + '</a></li>').join('');
const appTiles = () => '<ul class="apps">' + APPS.map(([n, bg, ic, items, light], i) => '<li class="app' + (light ? ' app-light' : '') + '" style="--bg:' + bg + '"><a class="app-tile" href="/' + items[0][0] + '/" data-pick="pick-' + i + '" aria-expanded="false" aria-controls="pick-' + i + '"><span class="app-ic">' + ICO(ic) + '</span><span class="app-t"><b>' + esc(n) + '</b><small>' + items.length + ' tools</small></span></a>'
  + '<div class="pick" id="pick-' + i + '" hidden><div class="pick-head"><div><small>' + esc(n) + '</small><b>What do you want to make?</b></div><button type="button" class="pick-x" aria-label="Close">✕</button></div><ul class="pick-grid">' + toolCards(n, items) + '</ul></div></li>').join('') + '</ul>';
const findBox = (id, ph) => `<div class="find"><label><span class="sr-only">Find a generator</span><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4-4"/></svg><input type="search" data-find placeholder="${ph}" autocomplete="off" aria-controls="${id}"></label><ul class="find-hits" id="${id}" hidden></ul></div>`;
const megaHtml = () => '<div class="mega" id="mega"><div class="mega-in">'
  + '<div class="mega-lead">' + findBox('mega-hits', 'Search apps') + '<b>Pick an app</b><p>' + APPS.reduce((a, x) => a + x[3].length, 0) + ' generators in ' + APPS.length + ' groups, all free in one editor.</p><a href="/generators/">Browse all generators →</a>'
  + '<div class="mega-vid"><a href="/chat-video-maker/">' + ICO('<rect x="3" y="6" width="13" height="12" rx="2.5"/><path d="M16 10.5l5-3v9l-5-3z"/>') + 'Chat video maker</a><a href="/texting-story-maker/">' + ICO('<path d="M5 4h14v12H9l-4 4z"/><path d="M9 8h6M9 11h4"/>') + 'Texting story maker</a></div></div>'
  + '<div class="mega-body"><div class="mega-home"><p class="mega-h">Apps</p><ul class="mega-tiles">' + APPS.map(([n, bg, ic, items, light], i) => '<li><button type="button" class="mt' + (light ? ' mt-light' : '') + '" style="--bg:' + bg + '" data-drill="' + i + '"><b>' + esc(n) + '</b><small>' + items.length + ' tools</small></button></li>').join('') + '</ul>'
  + '<p class="mega-h">Quick access</p><div class="mega-quick">' + MEGA.map(([k, t]) => '<a href="/' + TYPES[k].slug + '/">' + t + '</a>').join('') + '<a href="/examples/">Examples</a><a href="/generators/">All generators</a></div></div>'
  + APPS.map(([n, bg, ic, items], i) => '<div class="mega-drill" data-drill-p="' + i + '" hidden><div class="md-head"><button type="button" class="md-back">← All apps</button><b>' + esc(n) + '</b></div><ul class="md-grid">' + toolCards(n, items) + '</ul></div>').join('')
  + '</div></div></div>';
const NAV = [['generators', 'Generators'], ['chat-video-maker', 'Chat video'], ['texting-story-maker', 'Texting stories'], ['examples', 'Examples'], ['guides', 'Guides']];
// the full editor opens on the app of the page you are on
const editorHref = (p) => (p && p.platform ? `/app/?platform=${p.platform}` : '/app/?platform=whatsapp&amp;mode=chat');

const studioLoader = () => `<script>/* load the editor when it is on screen or about to be; pages stay light until then */(function(){var d=document,w=window,on=0,el=d.getElementById("studio");function go(){if(on)return;on=1;var s=d.createElement("script");s.src="/assets/studio.js?v=${VER}";d.body.appendChild(s);}if(!el||el.getBoundingClientRect().top<innerHeight*1.5||location.hash){go();return;}if("IntersectionObserver" in w){new IntersectionObserver(function(e,o){if(e.some(function(x){return x.isIntersecting})){o.disconnect();go();}},{rootMargin:"900px 0px"}).observe(el);}["pointerdown","keydown","touchstart"].forEach(function(t){w.addEventListener(t,go,{once:true,passive:true});});w.addEventListener("load",function(){setTimeout(go,2500);});})();</script>`;
// hreflang only between an English page and a Spanish page that a fluent speaker has reviewed
const esFor = (slug) => ES_PAGES.find((e) => e.en === slug && e.reviewed);
const altLinks = (enSlug, esSlug) => `<link rel="alternate" hreflang="en" href="${url(enSlug)}">\n<link rel="alternate" hreflang="es" href="${url(esSlug)}">\n<link rel="alternate" hreflang="x-default" href="${url(enSlug)}">`;
function layout(p, main, nodes = []) {
  const canonical = url(p.slug);
  const t = trail(p);
  const graph = [
    { '@type': 'Organization', '@id': ORG, name: BRAND, url: url(''), description: ENTITY, logo: { '@type': 'ImageObject', url: `${SITE}/icon-512.png`, width: 512, height: 512 }, email: 'dummydetaills@gmail.com', contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email: 'dummydetaills@gmail.com', availableLanguage: 'en' } /* TODO(owner): add sameAs profile URLs once they exist */ },
    { '@type': 'WebSite', '@id': WEBSITE, name: BRAND, url: url(''), description: ENTITY, publisher: { '@id': ORG }, inLanguage: 'en' },
    { '@type': p.type === 'guides' || p.type === 'hub' || p.type === 'typehub' ? 'CollectionPage' : p.slug === 'about' ? 'AboutPage' : 'WebPage', '@id': canonical + '#webpage', url: canonical, name: p.title, description: p.desc, isPartOf: { '@id': WEBSITE }, about: { '@id': ORG }, inLanguage: 'en', dateModified: p.updated || UPDATED, primaryImageOfPage: { '@type': 'ImageObject', url: `${SITE}/${ogFor(p)}` }, ...(t.length ? { breadcrumb: { '@id': canonical + '#breadcrumb' } } : {}) },
    ...(t.length ? [{ '@type': 'BreadcrumbList', '@id': canonical + '#breadcrumb', itemListElement: t.map(([n, sl], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: url(sl) })) }] : []),
    ...nodes,
  ];
  const crumbs = p.noindex ? '' : ld({ '@context': 'https://schema.org', '@graph': graph });
  const extraHead = esFor(p.slug) ? altLinks(p.slug, esFor(p.slug).slug) : '';
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
${GTM}
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
<link rel="canonical" href="${canonical}">
<meta name="robots" content="${p.noindex ? 'noindex,follow' : 'index,follow,max-image-preview:large,max-snippet:-1'}">
<meta name="theme-color" content="#6D28D9">
<meta property="og:type" content="${p.type === 'guide' ? 'article' : 'website'}">
<meta property="og:site_name" content="${BRAND}">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE}/${ogFor(p)}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(p.h1 || BRAND)}: ${BRAND} chat mockup preview">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(p.title)}">
<meta name="twitter:description" content="${esc(p.desc)}">
<meta name="twitter:image" content="${SITE}/${ogFor(p)}">${p.type === 'guide' ? `
<meta property="article:published_time" content="${p.published}">
<meta property="article:modified_time" content="${p.updated}">` : ''}
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="${BRAND}">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<link rel="stylesheet" href="/assets/site.css?v=${VER}">
${crumbs}
${extraHead}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${pvSprite()}
<header class="hd"><div class="wrap">
  <a class="logo" href="/" aria-label="${BRAND} home">${LOGO}${WORDMARK}</a>
  <a class="hd-cta" href="${editorHref(p)}">Full editor</a>
  <button class="menu-btn" aria-expanded="false" aria-controls="nav" aria-label="Open menu"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path class="l1" d="M4 7h16"/><path class="l2" d="M4 12h16"/><path class="l3" d="M4 17h16"/></svg></button>
  <nav class="nav" id="nav" aria-label="Main"><div class="nav-head"><a class="logo" href="/" aria-label="${BRAND} home">${LOGO}${WORDMARK}</a><button type="button" class="nav-x" aria-label="Close menu"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><div class="nav-find">${findBox('nav-hits', 'Search apps, e.g. Tinder')}</div>${NAV.map(([s, l]) => s === 'generators' ? `<div class="nav-dd"><button type="button" class="dd-btn" aria-expanded="false" aria-controls="mega"${s === p.slug ? ' aria-current="page"' : ''}>${l}<svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>${megaHtml()}</div>` : `<a href="${path(s)}"${s === p.slug ? ' aria-current="page"' : ''}>${l}</a>`).join('')}<button type="button" class="install-btn" data-install hidden>Install app</button><a class="cta" href="${editorHref(p)}">Open full editor</a></nav>
</div></header>
<main id="main">
${main}
</main>
<footer class="ft"><div class="wrap">
  <div class="cols">
    <div><a class="logo" href="/">${LOGO}${WORDMARK}</a><p style="color:var(--muted);max-width:340px">Free chat screenshots, chat videos and post mockups. Private by design — everything renders on your device.</p></div>
    <div><h2 class="ft-h">Chat generators</h2><ul>${toolPages.filter((t) => !['igpost', 'xpost'].includes(t.platform) && !t.tab && !t.kind).map((t) => `<li><a href="${path(t.slug)}">${t.nav}</a></li>`).join('')}</ul></div>
    <div><h2 class="ft-h">Browse by type</h2><ul>${typePages.map((t) => `<li><a href="${path(t.slug)}">${esc(t.nav)}</a></li>`).join('')}<li><a href="/chat-video-maker/">Chat videos</a></li><li><a href="/texting-story-maker/">Texting stories</a></li><li><a href="/generators/">All generators</a></li></ul></div>
    <div><h2 class="ft-h">Guides</h2><ul><li><a href="/guides/">All guides</a></li>${guidePages.map((g) => `<li><a href="${path(g.slug)}">${esc(g.nav)}</a></li>`).join('')}</ul></div>
    <div><h2 class="ft-h">Company</h2><ul>${['pricing', 'about', 'whats-new', 'examples', 'acceptable-use', 'privacy', 'terms'].map((s) => `<li><a href="${path(s)}">${bySlug[s].nav}</a></li>`).join('')}<li><a href="mailto:dummydetaills@gmail.com?subject=DummyDetail">Contact us</a></li></ul></div>
  </div>
  <div class="ft-legal" role="note"><b>Disclaimer</b><p>${BRAND} is provided for entertainment purposes only. All chats, posts, comments and videos created with it are fictional mockups and do not depict real conversations, people or events. You may not use ${BRAND} to deceive, defame, harass or impersonate anyone, or for fraud or any other unlawful purpose. You are solely responsible for the content you create and how you share it.</p><p>${BRAND} is an independent tool and is not affiliated with, endorsed by or sponsored by WhatsApp, Meta, Instagram, Apple, Telegram, Discord, X or any other company whose style it shows. All trademarks belong to their respective owners.</p></div>
  <small>© ${new Date().getFullYear()} ${BRAND}. For entertainment purposes only.</small>
</div></footer>
${p.studio ? `<a class="m-cta" href="#studio" aria-hidden="true" tabindex="-1"><span>The editor is on this page</span><b>Start editing ↑</b></a>` : `<a class="m-cta" href="${editorHref(p)}" aria-hidden="true" tabindex="-1"><span>Make your own chat — free</span><b>Open the editor →</b></a>`}
${p.studio ? studioLoader() : ''}
<script src="/assets/pwa.js?v=${VER}" defer></script>
</body>
</html>
`;
}

const crumbsHtml = (p) => `<nav class="crumbs wrap" aria-label="Breadcrumb"><ol>${trail(p).map(([n, sl], i, a) => i === a.length - 1 ? `<li aria-current="page">${esc(n)}</li>` : `<li><a href="${path(sl)}">${esc(n)}</a></li>`).join('')}</ol></nav>`;
const studioDiv = (p) => `<div id="studio" data-platform="${p.platform}" data-links="${esc(PLAT_LINKS)}"${p.tab ? ` data-start-tab="${p.tab}"` : ''}${p.group ? ' data-group="1"' : ''}><noscript><p>The ${BRAND} editor needs JavaScript. Everything runs locally in your browser.</p></noscript></div>`;
const NOTE_SHORT = `<strong>For entertainment purposes only.</strong> Everything made with ${BRAND} is a fictional mockup, not a real conversation, post or person. Please don't use it to mislead, impersonate, harass or defraud anyone. <a href="/acceptable-use/">Acceptable use</a>`;
const noteBox = `<p class="ent-note" role="note">${NOTE_SHORT}</p>`;
const badges = `<ul class="badges"><li>100% free</li><li>No watermark</li><li>No sign-up</li><li>Nothing uploaded</li></ul>`;
const faqHtml = (faqs, title) => `<section class="faq"><div class="wrap"><h2>${title}</h2>${faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div></section>`;
const faqLd = (faqs, p) => ({ '@type': 'FAQPage', '@id': url(p.slug) + '#faq', isPartOf: { '@id': url(p.slug) + '#webpage' }, mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const appLd = (p, name) => ({
  '@type': 'WebApplication', '@id': url(p.slug) + '#app', name, url: url(p.slug), description: p.desc, mainEntityOfPage: { '@id': url(p.slug) + '#webpage' },
  applicationCategory: 'MultimediaApplication', operatingSystem: 'Any (web browser)', browserRequirements: 'Requires JavaScript and HTML5 canvas',
  isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  publisher: { '@id': ORG }, // no aggregateRating: we have no verified ratings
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
const updatedLine = () => ''; // visible "Last updated" removed at the owner's request; dates remain in schema and sitemap
const useNote = (p) => `<section><div class="wrap narrow"><h2>Is it OK to make a fake ${esc(p.nav)} ${p.kind === 'comments' ? 'comment' : ['igpost', 'xpost'].includes(p.platform) ? 'post' : p.tab ? 'video' : 'chat'}?</h2>
<p class="answer">Yes, for entertainment, storytelling, parody, design and teaching. ${BRAND} mockups are fictional, so don't present one as a real conversation or post, use real people's names or photos without permission, or use it as evidence, to impersonate someone, or to harass or defraud anyone. Where a mockup could be mistaken for the real thing, label it as fiction.</p>
<p>${BRAND} is not affiliated with or endorsed by the companies whose app styles it imitates. Read the full <a href="/acceptable-use/">acceptable use policy</a>.</p></div></section>`;
const guideCards = (slug) => guidePages.filter((g) => g.related.includes(slug)).map((g) => `<a class="card" href="${path(g.slug)}"><h3>${esc(g.h1)}</h3><p>${esc(g.desc)}</p><span class="go">Read the guide →</span></a>`).join('');
const allFaqs = (p) => [...p.faqs, ...((EXTRA[p.slug] || {}).faqs || [])];
function toolPage(p) {
  p.studio = true;
  const X = EXTRA[p.slug] || { answer: p.lead, qa: [] };
  const what = p.kind === 'comments' ? 'comment generator' : p.tab === 'video' || p.slug === 'chat-video-maker' ? 'chat video maker' : p.tab ? 'texting story maker' : ['igpost', 'xpost'].includes(p.platform) ? 'post generator' : 'chat generator';
  const faqs = allFaqs(p);
  const gc = guideCards(p.slug);
  const kwName = p.kw.primary.replace(/^fake /, '');
  const main = `${crumbsHtml(p)}
<div class="wrap"><div class="hero"><h1>${esc(p.h1)}</h1><p class="lead">${esc(p.lead)}</p>${badges}</div>${studioDiv(p)}<p class="ex-link"><a href="/examples/">See example mockups</a> · <a href="/whats-new/">What’s new</a></p><p class="disclaimer"><a href="/app/?platform=${p.platform}&amp;mode=${p.kind === 'comments' ? 'comments' : ['igpost', 'xpost'].includes(p.platform) ? 'post' : 'chat'}"><strong>Open in the full-screen studio →</strong></a></p>${noteBox}</div>
<section><div class="wrap narrow"><h2>What is a fake ${esc(p.nav)} ${what}?</h2><p class="answer">${esc(X.answer)}</p>${updatedLine(UPDATED)}</div></section>
<section><div class="wrap"><h2>How to make ${esc(howTo(p))}</h2><p class="sub">${STEPN[p.steps.length] || p.steps.length} quick steps — no download, no account.</p><ol class="steps">${p.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol></div></section>
<section><div class="wrap"><h2>${esc(p.nav)} generator features — all free</h2><p class="sub">Everything other ${esc(kwName)} tools put behind a paywall is included.</p><div class="grid">${p.features.map(([h, d]) => `<div class="card"><h3>${esc(h)}</h3><p>${esc(d)}</p></div>`).join('')}</div></div></section>
${X.qa.map(([q, a, more]) => `<section><div class="wrap narrow"><h2>${esc(q)}</h2><p class="answer">${esc(a)}</p>${more ? `<p>${esc(more)}</p>` : ''}</div></section>`).join('')}
<section><div class="wrap"><h2>What do people use a fake ${esc(p.nav)} ${what} for?</h2><ul class="uses">${p.uses.map((u) => `<li>${esc(u)}</li>`).join('')}</ul></div></section>
${!p.tab && !p.group && EXISTING[p.platform] === p.slug ? spotSection(p.platform, p.nav) : ''}
${useNote(p)}
${faqHtml(faqs, `${esc(p.nav)} ${what} FAQ`)}
${gc ? `<section><div class="wrap"><h2>Related guides</h2><div class="grid">${gc}</div></div></section>` : ''}
<section><div class="wrap"><h2>More free generators</h2><div class="grid">${p.related.map((s) => bySlug[s]).filter((t) => t.type === 'tool').map(cardFor).join('')}${p.related.includes('generators') ? '<a class="card" href="/generators/"><h3>All generators</h3><p>Browse every chat, post and video tool.</p><span class="go">See all →</span></a>' : ''}</div></div></section>
${ctaBand}`;
  return layout(p, main, [appLd(p, `${BRAND} ${p.h1}`), faqLd(faqs, p)]);
}

const platCard = (pl) => { const t = pageFor(pl); return t ? `<a class="card" href="${path(t.slug)}"><h3>${esc(t.h1)}</h3><p>${esc(t.short)}</p><span class="go">Open generator →</span></a>` : ''; };
const platLink = (pl) => { const t = pageFor(pl); return t ? `<a class="card" href="${path(t.slug)}"><h3>${esc(t.h1)}</h3><span class="go">Open →</span></a>` : ''; };
const GEN_FAQ = (noun) => [[`Is the ${noun} generator free?`, `Yes. Every style, export size and feature in ${BRAND} is free, with no watermark and no account.`], ['Is anything I type uploaded?', 'No. The mockup is drawn in your browser and your text and photos stay on your device.']];
const spotSection = (pl, nav) => SPOT[pl] ? `<section><div class="wrap narrow"><h2>How to tell if a ${esc(nav)} screenshot is fake</h2><p>Screenshots are easy to make, with this tool or any image editor, so a screenshot on its own proves nothing. A few checks help:</p><ul class="uses">${SPOT[pl].map((x) => `<li>${esc(x)}</li>`).join('')}</ul><p>More checks in our guide: <a href="/guides/how-to-spot-a-fake-chat-screenshot/">how to spot a fake chat screenshot</a>.</p></div></section>` : '';
const BRANDCASE = { tiktok: 'TikTok', twitter: 'Twitter', instagram: 'Instagram', whatsapp: 'WhatsApp', iphone: 'iPhone', imessage: 'iMessage', snapchat: 'Snapchat', threads: 'Threads', reddit: 'Reddit', linkedin: 'LinkedIn', android: 'Android', signal: 'Signal', line: 'LINE', kakaotalk: 'KakaoTalk', tinder: 'Tinder', bumble: 'Bumble', grindr: 'Grindr', wechat: 'WeChat', slack: 'Slack', teams: 'Teams', viber: 'Viber', hinge: 'Hinge', chatgpt: 'ChatGPT', claude: 'Claude', gemini: 'Gemini', gmail: 'Gmail', outlook: 'Outlook', youtube: 'YouTube', facebook: 'Facebook', discord: 'Discord', ai: 'AI', dm: 'DM', ios: 'iOS' };
const kwCase = (kw) => kw.replace(/\b[a-z]+\b/g, (w) => BRANDCASE[w] || w);
const topicOf = (kw) => kwCase(kw).replace(/\b(generator|maker|creator|editor)\b/g, '').replace(/\s+/g, ' ').trim();
const respNote = (type, extra) => `<section><div class="wrap narrow"><h2>Use it responsibly</h2><p class="answer">${esc(USE_NOTE[type])}${extra ? ' ' + esc(extra) : ''}</p><p>${BRAND} is not affiliated with or endorsed by the companies whose app styles it imitates. Read the full <a href="/acceptable-use/">acceptable use policy</a>.</p></div></section>`;
function typeHubPage(p) {
  p.studio = true;
  const list = TYPE_PLATS[p.key];
  const faqs = [...GEN_FAQ(p.noun), ...(TYPE_QA[p.key] || []), ['Can I switch to another app style later?', `Yes. Every ${p.noun} style uses the same editor, so you can switch styles in the full-screen studio and keep what you wrote.`]];
  const main = `${crumbsHtml(p)}
<div class="wrap"><div class="hero"><h1>${esc(p.h1)}</h1><p class="lead">${esc(p.desc)}</p>${badges}</div>${studioDiv(p)}<p class="ex-link"><a href="/examples/">See example mockups</a> · <a href="/whats-new/">What’s new</a></p><p class="disclaimer"><a href="/app/?platform=${p.first}&amp;mode=${p.mode}"><strong>Open in the full-screen studio →</strong></a></p>${noteBox}</div>
<section><div class="wrap narrow"><h2>What is a ${esc(kwCase(p.kw.primary))}?</h2><p class="answer">${esc(p.answer)}</p></div></section>
<section><div class="wrap"><h2>Choose a ${esc(p.noun)} style</h2><p class="sub">${list.length} styles, one editor.</p><div class="grid">${list.map(platCard).join('')}</div></div></section>
<section><div class="wrap"><h2>How to make a ${esc(p.noun)} mockup</h2><ol class="steps">${p.steps.map((x) => `<li>${esc(x)}</li>`).join('')}</ol></div></section>
${respNote(p.key)}
${faqHtml(faqs, `${esc(p.nav)} FAQ`)}
${ctaBand}`;
  return layout(p, main, [appLd(p, `${BRAND} ${p.h1}`), faqLd(faqs, p), { '@type': 'ItemList', '@id': url(p.slug) + '#list', itemListElement: list.map(pageFor).filter(Boolean).map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.h1, url: url(t.slug) })) }]);
}
function platPage(p) {
  p.studio = true;
  const hub = hubOf(p.platform);
  const faqs = [...p.faqs, ...(QA[p.platform] || []), GEN_FAQ(p.nav)[1]];
  const sib = TYPE_PLATS[hub.key].filter((x) => x !== p.platform).slice(0, 5);
  const main = `${crumbsHtml(p)}
<div class="wrap"><div class="hero"><h1>${esc(p.h1)}</h1><p class="lead">${esc(p.desc)}</p>${badges}</div>${studioDiv(p)}<p class="ex-link"><a href="/examples/">See example mockups</a> · <a href="/whats-new/">What’s new</a></p><p class="disclaimer"><a href="/app/?platform=${p.platform}&amp;mode=${hub.mode}"><strong>Open in the full-screen studio →</strong></a></p>${noteBox}</div>
<section><div class="wrap narrow"><h2>What is a ${esc(kwCase(p.kw.primary))}?</h2><p class="answer">${esc(p.answer)}</p></div></section>
<section><div class="wrap narrow"><h2>What the ${esc(p.nav)} mockup looks like</h2><p>${esc(p.look)}</p></div></section>
${DEEP[p.platform] ? `<section><div class="wrap"><h2>Everything you can add to a ${esc(p.nav)} mockup</h2><div class="grid">${DEEP[p.platform].add.map(([h, d]) => `<div class="card"><h3>${esc(h)}</h3><p>${esc(d)}</p></div>`).join('')}</div></div></section>` : ''}
<section><div class="wrap"><h2>How to make a ${esc(topicOf(p.kw.primary))}</h2><ol class="steps"><li>${esc(`The ${p.nav} style is already loaded in the editor above, or open it in the full-screen studio.`)}</li>${hub.steps.slice(1).map((x) => `<li>${esc(x)}</li>`).join('')}</ol></div></section>
${DEEP[p.platform] ? `<section><div class="wrap narrow"><h2>Tips for a realistic ${esc(p.nav)} mockup</h2><ul class="uses">${DEEP[p.platform].tips.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></section>
<section><div class="wrap"><h2>${esc(p.nav)} mockup ideas to try</h2><div class="grid">${DEEP[p.platform].ideas.map(([h, d]) => `<div class="card"><h3>${esc(h)}</h3><p>${esc(d)}</p></div>`).join('')}</div></div></section>` : ''}
<section><div class="wrap"><h2>What people use it for</h2><ul class="uses">${p.uses.map((u) => `<li>${esc(u)}</li>`).join('')}</ul></div></section>
${p.noindex ? '' : spotSection(p.platform, p.nav)}
${respNote(hub.key, p.extraNote)}
${faqHtml(faqs, `${esc(p.nav)} FAQ`)}
<section><div class="wrap"><h2>More ${esc(hub.noun)} styles</h2><div class="grid">${sib.map(platLink).join('')}<a class="card" href="${path(hub.slug)}"><h3>All ${esc(hub.nav.toLowerCase())}</h3><p>See every ${esc(hub.noun)} style DummyDetail supports.</p><span class="go">Browse →</span></a></div></div></section>
${ctaBand}`;
  return layout(p, main, [appLd(p, `${BRAND} ${p.h1}`), faqLd(faqs, p)]);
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
    ['81 app styles, each with its own page', 'Chats in 28 apps, plus posts, comments, stories, profiles, notifications, reels, inbox lists, AI chats, emails and phone screens.'],
    ['Chat video export', 'Typing indicators, typed replies, auto-scroll. 9:16, 1:1, 4:5, 16:9 up to 4K/60 FPS.'],
    ['Script assistant', 'Generate funny, drama, romance, horror, mystery or prank stories — or paste your own script.'],
    ['Character & sticker library', 'Save recurring characters and stickers and reuse them in any chat.'],
    ['Carousel & batch ZIP', 'Export every carousel slide or all saved projects as one ZIP.'],
    ['Long screenshots', 'Capture an entire conversation in one tall image at up to 4×.'],
    ['Group chats', 'Unlimited members with names, colours and avatars.'],
    ['Private by design', 'Rendering happens on your device. Nothing is uploaded.'],
  ];
  const main = `<div class="wrap"><div class="hero home-hero"><h1><span class="grad">Fake Chat Generator</span> for Screenshots, Posts & Chat Videos</h1><p class="home-sub">Pick an app, type your messages, download. Free, no watermark, nothing uploaded.</p>
${findBox('home-hits', 'Search apps, e.g. WhatsApp, Tinder')}
<nav class="pop" aria-label="Quick start"><span>Quick start</span>${POPULAR.map(([s, l]) => `<a href="/${s}/">${l}</a>`).join('')}</nav>
${appTiles()}
<nav class="fmt" aria-label="Browse by format">${MEGA.map(([k, t, d, ic]) => `<a href="/${TYPES[k].slug}/">${ICO(ic)}${t}</a>`).join('')}<a href="/chat-video-maker/">${ICO('<rect x="3" y="6" width="13" height="12" rx="2.5"/><path d="M16 10.5l5-3v9l-5-3z"/>')}Chat videos</a><a href="/examples/">${ICO('<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/>')}Examples</a></nav></div><div class="try-head"><h2>Or try it right here</h2><p class="sub">Edit the chat below — changes show instantly. <a href="/generators/">Browse all ${toolPages.length + platPages.length + typePages.length} generators →</a></p></div>${studioDiv(p)}${noteBox}</div>
<section><div class="wrap narrow"><h2>What is ${BRAND}?</h2><p class="lead home-lead">${esc(p.lead)}</p><p class="answer">${esc(ENTITY)} Everything is drawn on your device, so your chats and photos are never uploaded.</p><h3>Key facts</h3><ul class="facts">${FACTS.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>${updatedLine(UPDATED)}</div></section>
<section><div class="wrap"><div class="stats"><div><b>80+</b><span>mockup styles</span></div><div><b>4K</b><span>video export</span></div><div><b>4×</b><span>PNG export</span></div><div><b>$0</b><span>every feature</span></div></div></div></section>
<section><div class="wrap"><h2>Everything a fake message generator should do — free</h2><p class="sub">No “Pro” plan. Video, AI-style script help, carousels, batch export and libraries are included for everyone.</p><div class="grid">${feats.map(([h, d]) => `<div class="card"><h3>${h}</h3><p>${d}</p></div>`).join('')}</div></div></section>
<section><div class="wrap"><h2>How to make a fake text conversation</h2><ol class="steps"><li>Pick an app style: WhatsApp, iMessage, Instagram, Messenger, Telegram or Discord.</li><li>Set the contact name, photo and status, then write the messages.</li><li>Add photos, voice notes, reactions, ticks and read receipts.</li><li>Download a PNG or export an animated chat video.</li></ol></div></section>
<section><div class="wrap"><h2>Pick a generator</h2><p class="sub">Every generator uses the same editor, so you can restyle a conversation in one click.</p><div class="grid">${toolPages.map(cardFor).join('')}</div></div></section>
<section><div class="wrap"><h2>Guides</h2><div class="grid">${guidePages.map((g) => `<a class="card" href="${path(g.slug)}"><h3>${esc(g.h1)}</h3><p>${esc(g.desc)}</p><span class="go">Read →</span></a>`).join('')}</div></div></section>
<section><div class="wrap"><h2>Who uses ${BRAND}?</h2><ul class="uses"><li>TikTok & Reels texting-story creators</li><li>YouTube video essayists</li><li>Social media managers</li><li>UX & product designers</li><li>Marketers & ad creatives</li><li>Teachers teaching online safety</li><li>Writers & filmmakers</li><li>Meme pages</li></ul></div></section>
<section><div class="wrap"><h2>Free vs. typical paid fake chat apps</h2><table class="cmp"><thead><tr><th>Feature</th><th>${BRAND}</th><th>Typical paid tools</th></tr></thead><tbody>
<tr><td>HD PNG, no watermark</td><td>Free</td><td>Free</td></tr><tr><td>Chat video export (up to 4K/60 FPS)</td><td>Free</td><td>Paid plan</td></tr><tr><td>Script assistant</td><td>Free</td><td>Paid plan</td></tr><tr><td>Carousel & batch ZIP export</td><td>Free</td><td>Paid plan</td></tr><tr><td>Character & sticker library</td><td>Free</td><td>Paid plan</td></tr><tr><td>Account required</td><td>Never</td><td>For saving</td></tr></tbody></table></div></section>
${faqHtml(p.faqs, 'Fake chat generator FAQ')}
${ctaBand}`;
  return layout(p, main, [appLd(p, `${BRAND} Fake Chat Generator`), faqLd(p.faqs, p)]);
}

function hubPage(p) {
  const groups = [['Chat generators', toolPages.filter((t) => !['igpost', 'xpost'].includes(t.platform) && !t.tab && !t.kind)], ['Post generators', toolPages.filter((t) => ['igpost', 'xpost'].includes(t.platform))], ['Comment generators', toolPages.filter((t) => t.kind === 'comments')], ['Video & stories', toolPages.filter((t) => t.tab)]];
  const main = `${crumbsHtml(p)}<div class="wrap"><div class="hero"><h1>${esc(p.h1)}</h1><p class="lead">${esc(p.lead)}</p>${badges}</div></div>
${groups.map(([h, list]) => `<section><div class="wrap"><h2>${h}</h2><div class="grid">${list.map(cardFor).join('')}</div></div></section>`).join('')}
<section><div class="wrap"><h2>Browse by type</h2><div class="grid">${typePages.map((t) => `<a class="card" href="${path(t.slug)}"><h3>${esc(t.h1)}</h3><p>${esc(t.desc)}</p><span class="go">${TYPE_PLATS[t.key].length} styles →</span></a>`).join('')}</div></div></section>
<section><div class="wrap"><h2>Which generator should you choose?</h2><table class="cmp plain"><thead><tr><th>You want to make…</th><th>Use</th><th>Exports</th></tr></thead><tbody>${[['A one-to-one text chat', 'whatsapp-chat-generator', 'PNG, long screenshot, video'], ['An iPhone text conversation', 'imessage-generator', 'PNG, long screenshot, video'], ['A chat with three or more people', 'group-chat-generator', 'PNG, long screenshot, video'], ['A social post', 'instagram-post-generator', 'PNG, carousel ZIP'], ['An X post', 'tweet-generator', 'PNG'], ['A comment thread', 'youtube-comment-generator', 'PNG'], ['A TikTok reply sticker', 'tiktok-comment-generator', 'PNG'], ['A vertical chat video', 'chat-video-maker', 'MP4 up to 4K, 60 fps'], ['A scripted texting story', 'texting-story-maker', 'MP4 up to 4K, 60 fps']].map(([w, sl, ex]) => `<tr><td>${w}</td><td><a href="${path(sl)}">${esc(bySlug[sl].h1)}</a></td><td>${ex}</td></tr>`).join('')}</tbody></table>${updatedLine(UPDATED)}</div></section>`;
  return layout(p, main, [{ '@type': 'ItemList', '@id': url(p.slug) + '#list', itemListElement: toolPages.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.h1, url: url(t.slug) })) }]);
}

function pricingPage(p) {
  const faqs = [
    ['Why is everything free?', 'Rendering happens in your browser, so the studio costs very little to run. We would rather have more creators using it than lock features behind a paywall.'],
    ['Is there a watermark on the free plan?', 'No. There is only one plan, and it never adds a watermark.'],
    ['Do I need an account?', 'No. Projects are saved in your browser. Export JSON backups from the Library tab.'],
    ['Can I use exports commercially?', 'Yes, for lawful uses such as ads, videos and client mockups — see the acceptable use policy.'],
  ];
  const rows = [['Every chat, post & comment style', '✓'], ['Comment replies, pins & creator hearts', '✓'], ['HD PNG up to 4×, no watermark', '✓'], ['Long (full-conversation) screenshots', '✓'], ['Chat video export — 9:16, 1:1, 4:5, 16:9', '✓'], ['Up to 4K resolution and 60 FPS', '✓'], ['Typing indicators & typed replies', '✓'], ['Script assistant (6 genres)', '✓'], ['Import chat from text', '✓'], ['Character library (100 characters)', '✓'], ['Sticker library', '✓'], ['Instagram carousel ZIP export', '✓'], ['Batch export all projects as ZIP', '✓'], ['Saved projects & JSON backup', '✓'], ['Copy to clipboard', '✓']];
  faqs.unshift(['Will DummyDetail start charging later?', 'There is no paid plan and none is planned for the features on this page. If that ever changes, it will be announced on this page first, and features listed here as free will not move behind a paywall.']);
  const main = `${crumbsHtml(p)}<div class="wrap"><div class="hero"><h1>${esc(p.h1)}</h1><p class="lead">${esc(p.lead)}</p></div>
<div class="narrow" style="margin:0 auto 32px"><h2>Why is ${BRAND} free?</h2><p class="answer">${BRAND} is free because it costs very little to run. Every screenshot and video is rendered by your own browser, not by our servers, so there is no per-export cost to pass on. The site is a set of static pages, and there are no accounts, uploads or storage to pay for.</p>
<h2>What's the catch?</h2><p>There isn't a hidden one: no watermark, no trial that ends, no export limit and no sign-up. The trade-off is that your projects live only in your browser, so export a JSON backup from the Library tab if you want to keep them.</p>${updatedLine(UPDATED)}</div>
<div class="card" style="max-width:560px;margin:0 auto;text-align:center;padding:30px"><h2 style="margin:0">Free</h2><p style="font-size:44px;font-weight:800;margin:6px 0;letter-spacing:-.04em">$0 <span style="font-size:16px;color:var(--muted);font-weight:500">forever</span></p><p>All features. No card. No sign-up.</p><p style="margin-top:16px"><a class="btn btn-primary btn-lg" href="/#studio">Open the studio</a></p></div></div>
<section><div class="wrap"><h2>What's included</h2><table class="cmp"><thead><tr><th>Feature</th><th>Free plan</th></tr></thead><tbody>${rows.map(([f, v]) => `<tr><td>${f}</td><td>${v}</td></tr>`).join('')}</tbody></table></div></section>
${faqHtml(faqs, 'Pricing FAQ')}`;
  return layout(p, main, [appLd(p, BRAND), faqLd(faqs, p)]);
}

function appPage(p) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
${GTM}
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
  if (p.examples) p.studio = true;
  const bodyHtml = p.body.replace('<!--EXAMPLES-->', `<div id="studio" data-layout="examples" data-platform="whatsapp" data-links="${esc(PLAT_LINKS)}"><noscript><p>The examples are drawn by JavaScript in your browser.</p></noscript></div>`);
  return layout(p, `${crumbsHtml(p)}<div class="wrap"><div class="hero" style="text-align:left"><h1>${esc(p.h1)}</h1></div><div class="prose${p.examples ? ' prose-wide' : ''}">${bodyHtml}${updatedLine(UPDATED)}</div></div>`);
}
function guidesHub(p) {
  const main = `${crumbsHtml(p)}<div class="wrap"><div class="hero"><h1>${esc(p.h1)}</h1><p class="lead">${esc(p.lead)}</p></div>
<div class="grid">${guidePages.map((g) => `<a class="card" href="${path(g.slug)}"><h2 style="font-size:18px;margin:0 0 6px">${esc(g.h1)}</h2><p>${esc(g.desc)}</p><span class="go">${g.minutes} min read →</span></a>`).join('')}</div></div>
<section><div class="wrap"><h2>Free generators</h2><div class="grid">${['whatsapp-chat-generator', 'imessage-generator', 'chat-video-maker', 'texting-story-maker'].map((sl) => cardFor(bySlug[sl])).join('')}</div></div></section>`;
  return layout(p, main, [{ '@type': 'ItemList', '@id': url(p.slug) + '#list', itemListElement: guidePages.map((g, i) => ({ '@type': 'ListItem', position: i + 1, name: g.h1, url: url(g.slug) })) }]);
}
function guidePage(p) {
  const toc = [...p.body.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)];
  const main = `${crumbsHtml(p)}<article class="wrap narrow guide">
<header><h1>${esc(p.h1)}</h1><p class="byline">By <a href="${AUTHOR.url}">${esc(AUTHOR.name)}</a> · Updated <time datetime="${p.updated}">${fmtDate(p.updated)}</time> · ${p.minutes} min read</p></header>
<div class="answer-box"><b>Quick answer</b><p>${esc(p.summary)}</p></div>
<nav class="toc" aria-label="On this page"><b>On this page</b><ol>${toc.map(([, id, t]) => `<li><a href="#${id}">${t}</a></li>`).join('')}</ol></nav>
<div class="prose">${p.body}</div>${noteBox}
</article>
<section><div class="wrap"><h2>Try it free</h2><div class="grid">${p.related.map((sl) => cardFor(bySlug[sl])).join('')}</div></div></section>
<section><div class="wrap"><h2>More guides</h2><div class="grid">${guidePages.filter((g) => g !== p).map((g) => `<a class="card" href="${path(g.slug)}"><h3>${esc(g.h1)}</h3><p>${esc(g.desc)}</p><span class="go">Read →</span></a>`).join('')}</div></div></section>`;
  const faqs = [...p.body.matchAll(/<h3>([^<]+)<\/h3>\s*<p>([\s\S]*?)<\/p>/g)].map(([, q, a]) => [q, a.replace(/<[^>]+>/g, '')]);
  // TODO(owner): replace the Organization author with a named Person (name, url, sameAs) once confirmed.
  return layout(p, main, [{ '@type': 'Article', '@id': url(p.slug) + '#article', headline: p.h1, description: p.desc, datePublished: p.published, dateModified: p.updated, author: { '@id': ORG }, publisher: { '@id': ORG }, image: `${SITE}/og.png`, mainEntityOfPage: { '@id': url(p.slug) + '#webpage' }, inLanguage: 'en' }, ...(faqs.length ? [faqLd(faqs, p)] : [])]);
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
function ogImage(accent = [167, 139, 250]) {
  const bubbles = [[640, 120, 360, 70, 35, [255, 255, 255]], [760, 215, 300, 70, 35, accent], [640, 310, 420, 70, 35, [255, 255, 255]], [820, 405, 240, 70, 35, accent], [640, 500, 180, 50, 25, [255, 255, 255]]];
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
function esPage(p) {
  const U = ES_UI, en = bySlug[p.en], canonical = url(p.slug), index = p.reviewed;
  const faqs = p.faqs;
  const ldGraph = index ? ld({ '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', '@id': canonical + '#webpage', url: canonical, name: p.title, description: p.desc, inLanguage: 'es', isPartOf: { '@id': WEBSITE } },
    { '@type': 'FAQPage', '@id': canonical + '#faq', inLanguage: 'es', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ] }) : '';
  const studioEl = `<div id="studio" data-platform="${p.platform}" data-lang="es" data-links="{}"><noscript><p>${esc(U.noscript)}</p></noscript></div>`;
  const main = `<div class="wrap"><div class="hero"><h1>${esc(p.h1)}</h1><p class="lead">${esc(p.lead)}</p><ul class="badges">${U.badges.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>${studioEl}
<p class="disclaimer">${esc(U.editorNote)} <a href="/app/?platform=${p.platform}&amp;mode=chat&amp;lang=es">${esc(U.fullStudio)}</a> · <a href="/examples/">${esc(U.examples)}</a></p></div>
<section><div class="wrap narrow"><h2>${esc(p.answerH)}</h2><p class="answer">${esc(p.answer)}</p></div></section>
<section><div class="wrap"><h2>${esc(p.stepsH)}</h2><p class="sub">${esc(p.stepsSub)}</p><ol class="steps">${p.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol></div></section>
<section><div class="wrap"><h2>${esc(p.featuresH)}</h2><div class="grid">${p.features.map(([h, d]) => `<div class="card"><h3>${esc(h)}</h3><p>${esc(d)}</p></div>`).join('')}</div></div></section>
${p.qa.map(([q, a]) => `<section><div class="wrap narrow"><h2>${esc(q)}</h2><p class="answer">${esc(a)}</p></div></section>`).join('')}
<section><div class="wrap"><h2>${esc(p.usesH)}</h2><ul class="uses">${p.uses.map((u) => `<li>${esc(u)}</li>`).join('')}</ul></div></section>
<section><div class="wrap narrow"><h2>${esc(p.spotH)}</h2><p>${esc(p.spotIntro)}</p><ul class="uses">${p.spot.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></section>
<section><div class="wrap narrow"><h2>${esc(p.okH)}</h2><p class="answer">${esc(p.ok)}</p><p>${esc(p.okMore)} <a href="/acceptable-use/" hreflang="en">Acceptable use policy</a> (en inglés).</p></div></section>
${faqHtml(faqs, esc(p.faqH))}
<section><div class="wrap"><div class="ctaband"><h2>${esc(U.ctaH)}</h2><p>${esc(U.ctaP)}</p><a class="btn btn-primary btn-lg" href="#studio">${esc(U.ctaBtn)}</a></div></div></section>`;
  return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
${GTM}
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
<link rel="canonical" href="${canonical}">
<meta name="robots" content="${index ? 'index,follow,max-image-preview:large,max-snippet:-1' : 'noindex,follow'}">
${index ? altLinks(p.en, p.slug) : ''}
<meta name="theme-color" content="#6D28D9">
<meta property="og:type" content="website">
<meta property="og:locale" content="es_ES">
<meta property="og:site_name" content="${BRAND}">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE}/${ogFor(en)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="stylesheet" href="/assets/site.css?v=${VER}">
${ldGraph}
</head>
<body>
<a class="skip" href="#main">${esc(U.skip)}</a>
<header class="hd"><div class="wrap">
  <a class="logo" href="/" aria-label="${esc(U.home)}">${LOGO}${WORDMARK}</a>
  <a class="hd-lang" href="${path(p.en)}" hreflang="en" lang="en">${esc(U.english)}</a>
  <a class="hd-cta" href="/app/?platform=${p.platform}&amp;mode=chat&amp;lang=es">${esc(U.openStudio)}</a>
</div></header>
<main id="main">
${main}
</main>
<footer class="ft"><div class="wrap">
  <div class="cols">
    <div><a class="logo" href="/">${LOGO}${WORDMARK}</a><p style="color:var(--muted);max-width:340px">${esc(U.footerAbout)}</p></div>
    <div><h2 class="ft-h">${esc(U.footerLinks)}</h2><ul lang="en">${['about', 'acceptable-use', 'privacy', 'terms'].map((s) => `<li><a href="${path(s)}" hreflang="en">${bySlug[s].nav}</a></li>`).join('')}<li><a href="mailto:dummydetaills@gmail.com?subject=DummyDetail" lang="es">${esc(U.contact)}</a></li></ul></div>
  </div>
  <div class="ft-legal" role="note"><b>${esc(U.disclaimerH)}</b><p>${esc(U.disclaimer)}</p></div>
  <small>© ${new Date().getFullYear()} ${BRAND}. ${esc(U.rights)}</small>
</div></footer>
${studioLoader()}
<script src="/assets/pwa.js?v=${VER}" defer></script>
</body>
</html>
`;
}
const write = (rel, content) => { const f = join(OUT, rel); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, content); };

for (const p of pages) {
  const html = p.type === 'home' ? homePage(p) : p.type === 'tool' ? toolPage(p) : p.type === 'hub' ? hubPage(p) : p.type === 'pricing' ? pricingPage(p) : p.type === 'app' ? appPage(p) : p.type === 'guides' ? guidesHub(p) : p.type === 'guide' ? guidePage(p) : p.type === 'typehub' ? typeHubPage(p) : p.type === 'plat' ? platPage(p) : plainPage(p);
  write(p.slug ? `${p.slug}/index.html` : 'index.html', html);
}
for (const p of ES_PAGES) write(`${p.slug}/index.html`, esPage(p));
write('404.html', layout({ slug: '404', type: 'page', nav: 'Not found', title: `Page not found | ${BRAND}`, desc: 'This page does not exist.', noindex: true }, `<div class="wrap"><div class="hero"><h1>Page not found</h1><p class="lead">That page doesn't exist. Try one of our free generators instead.</p><a class="btn btn-primary btn-lg" href="/generators/">See all generators</a></div></div>`).replace(/<link rel="canonical"[^>]*>\n/, ''));

mkdirSync(join(OUT, 'assets'), { recursive: true });
copyFileSync(join(SRC, 'assets', 'site.css'), join(OUT, 'assets', 'site.css'));
// scripts are shrunk at build time (comments and indentation only; see minify.mjs). Set NO_MINIFY=1 to ship the source as is.
const shrink = (src) => (process.env.NO_MINIFY ? src : minifyJS(src));
write('assets/studio.js', shrink(readFileSync(join(SRC, 'assets', 'studio.js'), 'utf8')));
write('favicon.svg', LOGO.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '));
write('logo.svg', LOGO_FULL);
write('og.png', ogImage());
for (const t of toolPages) write(`og/${t.slug}.png`, ogImage(OG_ACCENT[t.platform] || [167, 139, 250]));
for (const t of typePages) write(`og/type-${t.key}.png`, ogImage(OG_ACCENT[t.first] || [167, 139, 250]));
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
write('assets/find.json', JSON.stringify([...toolPages, ...platPages, ...typePages].filter((t) => t.slug).map((t) => [t.nav || t.h1, path(t.slug), (t.h1 || '') + ' ' + t.slug.replace(/-/g, ' ') + ' ' + (t.kw?.primary || '')])));
write('assets/pwa.js', shrink(readFileSync(join(SRC, 'assets', 'pwa.js'), 'utf8')));
write('sw.js', shrink(readFileSync(join(SRC, 'assets', 'sw.js'), 'utf8').replaceAll('__VER__', VER)));
const AI_BOTS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Bingbot'];
write('robots.txt', `# ${BRAND}: all public pages may be crawled, including by AI search and answer engines.\nUser-agent: *\nAllow: /\nDisallow: /404.html\n\n${AI_BOTS.map((b) => `User-agent: ${b}\nAllow: /\nDisallow: /404.html`).join('\n\n')}\n\nSitemap: ${SITE}/sitemap.xml\n`);
write('llms.txt', `# ${BRAND}\n\n> ${ENTITY}\n\nAll chats, posts and videos made with ${BRAND} are fictional mockups for entertainment, storytelling, design and teaching. Using them to deceive, impersonate, harass or defraud is not allowed: ${url('acceptable-use')}\n\n## Key facts\n\n${FACTS.map((f) => `- ${f}`).join('\n')}\n\n## Generators\n\n${toolPages.map((t) => `- [${t.h1}](${url(t.slug)}): ${t.desc}`).join('\n')}\n\n## Generators by type\n\n${typePages.map((t) => `- [${t.h1}](${url(t.slug)}): ${t.desc}\n${TYPE_PLATS[t.key].map(pageFor).filter((x) => x && !x.noindex && x.type === 'plat').map((x) => `  - [${x.h1}](${url(x.slug)}): ${x.desc}`).join('\n')}`).join('\n')}\n\n## Guides\n\n${guidePages.map((g) => `- [${g.h1}](${url(g.slug)}): ${g.desc}`).join('\n')}\n\n## About\n\n- [About](${url('about')})\n- [Why it's free](${url('pricing')})\n- [Acceptable use](${url('acceptable-use')})\n- [Privacy](${url('privacy')})\n`);
write(`${INDEXNOW_KEY}.txt`, INDEXNOW_KEY);
const prio = (p) => (p.type === 'home' ? '1.0' : p.type === 'tool' ? '0.9' : p.type === 'hub' || p.type === 'guides' || p.type === 'typehub' || p.type === 'plat' ? '0.8' : p.type === 'guide' ? '0.7' : p.type === 'pricing' ? '0.6' : '0.3');
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter((p) => !p.noindex).map((p) => `  <url><loc>${url(p.slug)}</loc><lastmod>${p.updated || UPDATED}</lastmod><priority>${prio(p)}</priority></url>`).join('\n')}${ES_PAGES.filter((p) => p.reviewed).map((p) => `\n  <url><loc>${url(p.slug)}</loc><lastmod>${p.reviewedOn || UPDATED}</lastmod><priority>0.6</priority></url>`).join('')}\n</urlset>\n`);
// Netlify / Cloudflare Pages headers
write('_headers', `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Frame-Options: SAMEORIGIN\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n  Content-Security-Policy: default-src 'self'; img-src 'self' data: blob:; media-src 'self' blob:; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com; connect-src 'self' https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'self'\n\n/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n\n/*.png\n  Cache-Control: public, max-age=604800\n\n/sw.js\n  Cache-Control: no-cache\n  Service-Worker-Allowed: /\n`);
// Vercel equivalent
const VERCEL = { cleanUrls: false, trailingSlash: true, headers: [
  // Keep preview / *.vercel.app hosts out of search results; dummydetail.com is the canonical host.
  { source: '/(.*)', has: [{ type: 'host', value: 'chatsmith-ten.vercel.app' }], headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
  { source: '/(.*)', has: [{ type: 'host', value: '(?<sub>.*)\\.vercel\\.app' }], headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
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

write('../seo/indexnow-key.txt', INDEXNOW_KEY + '\n');
console.log(`Built ${pages.length + 1} pages into ${OUT} for ${SITE}`);
