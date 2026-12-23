/*! DummyDetail Studio — canvas chat, post & video mockup editor. Every feature free. */
(async () => {
'use strict';
const root = document.getElementById('studio');
if (!root) return;

/* ───────────────────────── constants ───────────────────────── */
const W = 390, SB = 47, HOME = 34;
/* tap-to-edit hit map, filled only while the live preview draws */
const START_IC = {"chat":"<svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 11.5a8.4 8.4 0 0 1-12.3 7.5L3 21l2-5.5A8.4 8.4 0 1 1 21 11.5z\"/><path d=\"M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01\"/></svg>","video":"<svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"3\"/><path d=\"m10 9 5 3-5 3z\"/></svg>","story":"<svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2 5.5A1.5 1.5 0 0 1 3.5 4H9a3 3 0 0 1 3 3v13a2.5 2.5 0 0 0-2.5-2.5h-6A1.5 1.5 0 0 1 2 16z\"/><path d=\"M22 5.5A1.5 1.5 0 0 0 20.5 4H15a3 3 0 0 0-3 3v13a2.5 2.5 0 0 1 2.5-2.5h6a1.5 1.5 0 0 0 1.5-1.5z\"/></svg>","post":"<svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"3\"/><circle cx=\"9\" cy=\"9\" r=\"2\"/><path d=\"m21 15-4.5-4.5L6 21\"/></svg>","comments":"<svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M14 9a2 2 0 0 1-2 2H6l-3 3V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2z\"/><path d=\"M18 9h1a2 2 0 0 1 2 2v10l-3-3h-6a2 2 0 0 1-2-2v-1\"/></svg>","aichat":"<svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"4\" y=\"8\" width=\"16\" height=\"12\" rx=\"3\"/><path d=\"M12 8V4M9.5 4h5M2 14h2M20 14h2M9 13v1.5M15 13v1.5\"/></svg>"};
const START_INTENTS = [
  ['chat', 'Chat screenshot', 'WhatsApp, iMessage, Instagram + 20 more', '💬'],
  ['video', 'Animated chat video', 'Messages pop in with typing and sound', '🎬'],
  ['story', 'Texting story', 'Start from a ready-made script', '📖'],
  ['post', 'Social media post', 'Instagram, X, TikTok, Reddit…', '🖼️'],
  ['comments', 'Comments and replies', 'Instagram, TikTok, YouTube, X…', '💭'],
  ['aichat', 'AI chat, email and more', 'Assistant chats, Gmail, profiles', '✨'],
];
let HIT = null;
function hitAdd(ctx, kind, id, x, y, w, h) {
  if (!HIT || w <= 0 || h <= 0) return;
  const t = ctx.getTransform(), a = t.transformPoint(new DOMPoint(x, y)), b = t.transformPoint(new DOMPoint(x + w, y + h));
  HIT.push({ kind, id, x: Math.min(a.x, b.x), y: Math.min(a.y, b.y), w: Math.abs(b.x - a.x), h: Math.abs(b.y - a.y) });
}
let H = 693; // 9:16 screen by default; 844 for the tall iPhone shape
const useScreen = (s) => { H = s?.screen === 'tall' ? 844 : 693; };
const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';
const CHAT = ['whatsapp', 'imessage', 'instagram', 'tiktokdm', 'messenger', 'xdm', 'ios6', 'telegram', 'snapchat', 'discord', 'threadsdm', 'redditchat', 'linkedin', 'gmessages', 'signal', 'metabiz', 'line', 'kakaotalk', 'tinder', 'bumble', 'grindr', 'wechat', 'slack', 'teams', 'bluesky', 'viber', 'hinge', 'androidold'];
const CORE_CHAT = ['whatsapp', 'imessage', 'instagram', 'messenger', 'telegram', 'discord'];
const POST = ['igpost', 'ttpost', 'ytpost', 'xpost', 'fbpost', 'threadspost', 'redditpost', 'lipost'];
const COMMENTS = ['igcomments', 'ttcomments', 'ytcomments', 'xreplies', 'fbcomments', 'threadsreplies', 'redditcomments', 'licomments', 'ttreply'];
const LABELS = { tiktokdm: 'TikTok DM', xdm: 'X DM', ios6: 'iOS 6 (Classic)', snapchat: 'Snapchat', threadsdm: 'Threads DM', redditchat: 'Reddit chat', linkedin: 'LinkedIn', gmessages: 'Google Messages', signal: 'Signal', metabiz: 'Meta Business Suite', line: 'LINE', kakaotalk: 'KakaoTalk', tinder: 'Tinder', bumble: 'Bumble', grindr: 'Grindr', wechat: 'WeChat', slack: 'Slack', teams: 'Microsoft Teams', bluesky: 'Bluesky', viber: 'Viber', hinge: 'Hinge', androidold: 'Android Old', whatsapp: 'WhatsApp', imessage: 'iMessage', instagram: 'Instagram DM', messenger: 'Messenger', telegram: 'Telegram', discord: 'Discord', igpost: 'IG post', ttpost: 'TikTok post', ytpost: 'YouTube video', xpost: 'X post', fbpost: 'Facebook post', threadspost: 'Threads post', redditpost: 'Reddit post', lipost: 'LinkedIn post', aichat: 'AI chat', email: 'Email', lockscreen: 'Lock screen', callscreen: 'Call screen', igstory: 'IG story', iginbox: 'IG inbox', wainbox: 'WhatsApp chats', igactivity: 'IG activity', ttfeed: 'TikTok feed', igprofile: 'IG profile', igcomments: 'IG comments', ttcomments: 'TikTok comments', ytcomments: 'YouTube comments', xreplies: 'X replies' };
const COLORS = ['#E5484D', '#0091FF', '#30A46C', '#F76B15', '#8E4EC6', '#D6409F', '#12A594', '#C29100'];
const RTL = /[֐-ࣿיִ-ﻼ]/;
const TYPES = [['text', 'Text'], ['image', 'Photo'], ['sticker', 'Sticker'], ['voice', 'Voice note'], ['call', 'Call'], ['snap', 'Snap status'], ['poll', 'Poll'], ['location', 'Location'], ['file', 'File'], ['contact', 'Contact'], ['link', 'Link preview'], ['date', 'Date / system']];
const CARD_T = new Set(['poll', 'location', 'file', 'contact', 'link']);
function fwdArrow(ctx, x, y, c) { ctx.save(); ctx.strokeStyle = c; ctx.lineWidth = 1.5; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x + 1, y + 5); ctx.quadraticCurveTo(x + 1, y - 2, x + 8, y - 2); ctx.lineTo(x + 11, y - 2); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x + 8, y - 5.5); ctx.lineTo(x + 11.5, y - 2); ctx.lineTo(x + 8, y + 1.5); ctx.stroke(); ctx.restore(); }
const FWD = (m) => m.fwdFrom ? 'Forwarded from ' + m.fwdFrom : m.fwd === 'many' ? 'Forwarded many times' : 'Forwarded';
const SNAPK = { photo: ['Photo Snap', '#F23C57'], video: ['Video Snap', '#A05DCD'], chat: ['Chat', '#0FADFF'] };
const SNAPS = { opened: 'Opened', delivered: 'Delivered', new: 'New Snap', received: 'Received', screenshot: 'Screenshot', replayed: 'Replayed', saved: 'Saved' };
const snapLabel = (m) => SNAPS[m.snapState || 'opened'] || 'Opened';
const CALLS = { voice: 'Voice call', video: 'Video call', 'missed-voice': 'Missed voice call', 'missed-video': 'Missed video call', declined: 'Declined call', 'no-answer': 'No answer' };

const THEMES = {
  whatsapp: { style: 'wa', radius: 8, fs: 16, px: 9, py: 6, side: 14, gap: 2, groupGap: 10, maxW: .8, timeInside: true, ticks: true, nameInside: true, imgPad: 3, imgW: 250, datePill: true, headerH: 56, inputH: 52, typing: 'header', jumbo: true,
    light: { bg: '#EFEAE2', header: '#F7F8FA', headerText: '#111B21', sub: '#667781', icon: '#111B21', accent: '#008069', line: '#D1D7DB', out: '#D9FDD3', outText: '#111B21', in: '#FFFFFF', inText: '#111B21', metaOut: '#667781', metaIn: '#667781', meta: '#667781', tick: '#53BDEB', input: '#F7F8FA', field: '#FFFFFF', placeholder: '#8696A0', datePill: '#FFFFFF', dateText: '#54656F', reactBg: '#FFFFFF', send: '#00A884' },
    dark: { bg: '#0B141A', header: '#1F2C34', headerText: '#E9EDEF', sub: '#8696A0', icon: '#AEBAC1', accent: '#00A884', line: '#222D34', out: '#005C4B', outText: '#E9EDEF', in: '#1F2C34', inText: '#E9EDEF', metaOut: 'rgba(255,255,255,.6)', metaIn: '#8696A0', meta: '#8696A0', tick: '#53BDEB', input: '#1F2C34', field: '#2A3942', placeholder: '#8696A0', datePill: '#182229', dateText: '#8696A0', reactBg: '#1F2C34', send: '#00A884' } },
  imessage: { style: 'ios', radius: 18, fs: 17, px: 13, py: 8, side: 14, gap: 2, groupGap: 12, maxW: .74, receipt: true, reactTop: true, imgPad: 0, imgW: 230, headerH: 92, inputH: 52, typing: 'bubble', jumbo: true,
    light: { bg: '#FFFFFF', header: '#F5F5F7', headerText: '#000000', sub: '#8E8E93', icon: '#007AFF', accent: '#007AFF', line: '#D1D1D6', out: '#0B84FE', outText: '#FFFFFF', in: '#E9E9EB', inText: '#000000', meta: '#8E8E93', metaIn: '#8E8E93', metaOut: '#FFFFFF', input: '#FFFFFF', field: '#FFFFFF', fieldStroke: '#C7C7CC', placeholder: '#C7C7CC', dateText: '#8E8E93', reactBg: '#E9E9EB', send: '#0B84FE' },
    dark: { bg: '#000000', header: '#1C1C1E', headerText: '#FFFFFF', sub: '#8E8E93', icon: '#0A84FF', accent: '#0A84FF', line: '#38383A', out: '#0A84FF', outText: '#FFFFFF', in: '#26252A', inText: '#FFFFFF', meta: '#8E8E93', metaIn: '#8E8E93', metaOut: '#FFFFFF', input: '#000000', field: '#000000', fieldStroke: '#3A3A3C', placeholder: '#5A5A5E', dateText: '#8E8E93', reactBg: '#3A3A3C', send: '#0A84FF' } },
  instagram: { style: 'grp', quoteOut: true, photoStack: true, radius: 22, fs: 15.5, px: 13, py: 10, side: 12, gap: 2, groupGap: 12, maxW: .72, avatarIn: true, receipt: true, imgPad: 0, imgW: 220, headerH: 56, inputH: 60, outGrad: ['#9B36F0', '#5B5CF6', '#3797F0'], typing: 'bubble', jumbo: true,
    light: { bg: '#FFFFFF', header: '#FFFFFF', headerText: '#000000', sub: '#737373', icon: '#000000', accent: '#0095F6', line: '#DBDBDB', out: '#3797F0', outText: '#FFFFFF', in: '#EFEFEF', inText: '#000000', meta: '#737373', metaIn: '#737373', metaOut: '#FFFFFF', input: '#FFFFFF', field: '#EFEFEF', placeholder: '#737373', dateText: '#737373', reactBg: '#EFEFEF', send: '#0095F6' },
    dark: { bg: '#000000', header: '#000000', headerText: '#F5F5F5', sub: '#A8A8A8', icon: '#F5F5F5', accent: '#0095F6', line: '#262626', out: '#3797F0', outText: '#FFFFFF', in: '#262626', inText: '#F5F5F5', meta: '#A8A8A8', metaIn: '#A8A8A8', metaOut: '#FFFFFF', input: '#000000', field: '#262626', placeholder: '#A8A8A8', dateText: '#A8A8A8', reactBg: '#262626', send: '#0095F6' } },
  messenger: { style: 'grp', radius: 18, fs: 16, px: 12, py: 8, side: 12, gap: 2, groupGap: 12, maxW: .72, avatarIn: true, receipt: true, imgPad: 0, imgW: 220, headerH: 58, inputH: 56, typing: 'bubble', jumbo: true,
    light: { bg: '#FFFFFF', header: '#FFFFFF', headerText: '#050505', sub: '#65676B', icon: '#0084FF', accent: '#0084FF', line: '#E4E6EB', out: '#0084FF', outText: '#FFFFFF', in: '#F0F0F0', inText: '#050505', meta: '#65676B', metaIn: '#65676B', metaOut: '#FFFFFF', input: '#FFFFFF', field: '#F0F2F5', placeholder: '#65676B', dateText: '#65676B', reactBg: '#FFFFFF', send: '#0084FF' },
    dark: { bg: '#000000', header: '#000000', headerText: '#E4E6EB', sub: '#B0B3B8', icon: '#0A7CFF', accent: '#0A7CFF', line: '#303030', out: '#0A7CFF', outText: '#FFFFFF', in: '#303030', inText: '#E4E6EB', meta: '#B0B3B8', metaIn: '#B0B3B8', metaOut: '#FFFFFF', input: '#000000', field: '#303030', placeholder: '#B0B3B8', dateText: '#B0B3B8', reactBg: '#303030', send: '#0A7CFF' } },
  telegram: { style: 'ios', radius: 15, fs: 16, px: 10, py: 6, side: 10, gap: 2, groupGap: 8, maxW: .8, timeInside: true, ticks: true, nameInside: true, imgPad: 2, imgW: 250, datePill: true, headerH: 56, inputH: 50, typing: 'header', bgGrad: ['#D6E5BD', '#A2C690'], jumbo: true,
    light: { bg: '#B8D4A0', header: '#F7F7F7', headerText: '#000000', sub: '#8E8E93', icon: '#037EE5', accent: '#037EE5', line: '#D9D9D9', out: '#E1FEC6', outText: '#000000', in: '#FFFFFF', inText: '#000000', metaOut: '#45A946', metaIn: '#A0ACB6', meta: '#8E8E93', tick: '#45A946', input: '#F7F7F7', field: '#FFFFFF', fieldStroke: '#E0E0E0', placeholder: '#A0A0A5', datePill: 'rgba(0,0,0,.22)', dateText: '#FFFFFF', reactBg: '#FFFFFF', send: '#037EE5' },
    dark: { bg: '#0E1621', header: '#17212B', headerText: '#FFFFFF', sub: '#7F91A4', icon: '#5EB5F7', accent: '#5EB5F7', line: '#0B121A', out: '#2B5278', outText: '#FFFFFF', in: '#182533', inText: '#FFFFFF', metaOut: '#7DA8D3', metaIn: '#6D7F8F', meta: '#7F91A4', tick: '#5EB5F7', input: '#17212B', field: '#0E1621', fieldStroke: '#2B3B4C', placeholder: '#6D7F8F', datePill: 'rgba(0,0,0,.35)', dateText: '#FFFFFF', reactBg: '#2B5278', send: '#5EB5F7' } },
  discord: { flat: true, headerH: 52, inputH: 60, typing: 'discord',
    light: { bg: '#FFFFFF', header: '#FFFFFF', headerText: '#060607', sub: '#5C5E66', icon: '#4E5058', accent: '#5865F2', line: '#E1E2E4', inText: '#2E3338', meta: '#5C5E66', input: '#FFFFFF', field: '#EBEDEF', placeholder: '#80848E', dateText: '#5C5E66', reactBg: '#E6E8FD' },
    dark: { bg: '#313338', header: '#313338', headerText: '#F2F3F5', sub: '#B5BAC1', icon: '#B5BAC1', accent: '#5865F2', line: '#26282C', inText: '#DBDEE1', meta: '#949BA4', input: '#313338', field: '#383A40', placeholder: '#6D6F78', dateText: '#949BA4', reactBg: '#3B405A' } },
};
// Extra chat apps reuse one of the six base layouts with their own colours and texts.
const mkTheme = (base, o = {}) => { const b = THEMES[base]; return { ...b, ...o, base, light: { ...b.light, ...(o.light || {}) }, dark: { ...b.dark, ...(o.dark || {}) } }; };
const DARKS = (bg, header, inC, field, txt = '#F2F2F2', sub = '#A0A0A0') => ({ bg, header, headerText: txt, inText: txt, in: inC, input: header, field, sub, meta: sub, metaIn: sub, placeholder: sub, dateText: sub, reactBg: inC, line: field });
Object.assign(THEMES, {
  tiktokdm: mkTheme('instagram', { ph: 'Send a message…', outGrad: null, light: { accent: '#FE2C55', out: '#2F80ED', send: '#FE2C55', in: '#F1F1F2' }, dark: { accent: '#FE2C55', out: '#2F80ED', send: '#FE2C55', in: '#2F2F2F' } }),
  xdm: mkTheme('instagram', { ph: 'Start a message', outGrad: null, radius: 22, light: { accent: '#1D9BF0', out: '#1D9BF0', in: '#EFF3F4', inText: '#0F1419', icon: '#0F1419', send: '#1D9BF0' }, dark: { accent: '#1D9BF0', out: '#1D9BF0', in: '#2F3336', send: '#1D9BF0' } }),
  ios6: mkTheme('imessage', { ph: 'iMessage', radius: 16, light: { bg: '#DBE2ED', header: '#8C9DB5', headerText: '#FFFFFF', icon: '#FFFFFF', accent: '#FFFFFF', sub: '#EEF2F8', out: '#2E8CF7', in: '#E5E5EA', input: '#D6DBE3', send: '#2E8CF7', dateText: '#6D7A8D' }, dark: { header: '#3B4658', out: '#2E8CF7' } }),
  snapchat: mkTheme('discord', { ph: 'Send a chat', light: { accent: '#0FADFF', headerText: '#000000', inText: '#000000', field: '#F2F2F2', reactBg: '#FFF8C5' }, dark: { accent: '#0FADFF', bg: '#121212', header: '#121212', input: '#121212', field: '#2B2B2B' } }),
  threadsdm: mkTheme('instagram', { ph: 'Message…', outGrad: null, light: { out: '#000000', outText: '#FFFFFF', in: '#EFEFEF' }, dark: { out: '#FFFFFF', outText: '#000000', metaOut: '#000000', in: '#262626' } }),
  redditchat: mkTheme('messenger', { ph: 'Message', light: { accent: '#0045AC', out: '#0045AC', in: '#EAEDEF', icon: '#0045AC', send: '#0045AC' }, dark: { accent: '#648EFC', out: '#115BCA', in: '#2A3236', bg: '#0B1416', header: '#0B1416', input: '#0B1416' } }),
  linkedin: mkTheme('discord', { ph: 'Write a message…', light: { accent: '#0A66C2', bg: '#FFFFFF', field: '#F3F2EF', reactBg: '#E8F1FB' }, dark: { accent: '#71B7FB', bg: '#1B1F23', header: '#1B1F23', input: '#1B1F23', field: '#38434F' } }),
  gmessages: mkTheme('instagram', { ph: 'RCS message', outGrad: null, radius: 20, light: { accent: '#0B57D0', out: '#D3E3FD', outText: '#041E49', metaOut: '#44474F', in: '#E9EEF6', inText: '#1F1F1F', field: '#E9EEF6', bg: '#FFFFFF', send: '#0B57D0' }, dark: { accent: '#A8C7FA', out: '#0842A0', outText: '#D3E3FD', in: '#303030', bg: '#131314', header: '#131314', input: '#131314' } }),
  signal: mkTheme('messenger', { ph: 'Signal message', radius: 18, light: { accent: '#2C6BED', out: '#2C6BED', in: '#E9E9E9', icon: '#3B3B3B', send: '#2C6BED' }, dark: { accent: '#2C6BED', out: '#2C6BED', in: '#3B3B3B', bg: '#121212', header: '#121212', input: '#121212' } }),
  metabiz: mkTheme('messenger', { ph: 'Reply in Messenger…', light: { accent: '#0866FF', out: '#0866FF', in: '#E4E6EB', icon: '#0866FF', send: '#0866FF', bg: '#F0F2F5' } }),
  line: mkTheme('messenger', { ph: 'Aa', radius: 20, light: { bg: '#B4C6E0', header: '#FFFFFF', accent: '#06C755', icon: '#111111', out: '#86E25C', outText: '#111111', metaOut: '#FFFFFF', in: '#FFFFFF', send: '#06C755', dateText: '#FFFFFF' }, dark: { bg: '#1E2733', out: '#4FB82E', outText: '#FFFFFF', in: '#2D3846', accent: '#06C755' } }),
  kakaotalk: mkTheme('messenger', { ph: '', radius: 14, light: { bg: '#B2C7D9', header: '#B2C7D9', headerText: '#191919', icon: '#191919', accent: '#3C1E1E', out: '#FEE500', outText: '#191919', metaOut: '#556677', in: '#FFFFFF', line: '#A3B8CA', send: '#FEE500', dateText: '#4E5C68' }, dark: { bg: '#1C1C1E', header: '#1C1C1E', out: '#FEE500', outText: '#191919', in: '#2C2C2E', accent: '#FEE500' } }),
  tinder: mkTheme('instagram', { ph: 'Type a message', outGrad: null, light: { accent: '#FD267A', out: '#2F8CFF', in: '#F0F2F4', send: '#FD267A' }, dark: { accent: '#FD267A', out: '#2F8CFF', in: '#2A2D33', bg: '#111418', header: '#111418', input: '#111418' } }),
  bumble: mkTheme('instagram', { ph: 'Aa', outGrad: null, light: { accent: '#FFC629', icon: '#000000', out: '#FFC629', outText: '#000000', metaOut: '#5A4500', in: '#F2F2F2', send: '#FFC629' }, dark: { out: '#FFC629', outText: '#000000', accent: '#FFC629' } }),
  grindr: mkTheme('messenger', { ph: 'Say something…', light: { ...DARKS('#0A0A0A', '#000000', '#2A2A2A', '#1E1E1E'), accent: '#FFCB00', icon: '#FFFFFF', out: '#FFCB00', outText: '#000000', metaOut: '#4A3B00', send: '#FFCB00' }, dark: { accent: '#FFCB00', out: '#FFCB00', outText: '#000000' } }),
  wechat: mkTheme('messenger', { ph: '', radius: 6, maxW: 0.7, light: { bg: '#EDEDED', header: '#EDEDED', headerText: '#000000', icon: '#000000', accent: '#07C160', out: '#95EC69', outText: '#000000', metaOut: '#5B7F4A', in: '#FFFFFF', inText: '#000000', line: '#D6D6D6', input: '#F7F7F7', field: '#FFFFFF', send: '#07C160' }, dark: { bg: '#111111', header: '#191919', out: '#3EB575', outText: '#000000', in: '#2C2C2C', accent: '#07C160' } }),
  slack: mkTheme('discord', { ph: 'Message', light: { accent: '#1164A3', headerText: '#1D1C1D', inText: '#1D1C1D', field: '#FFFFFF', reactBg: '#E8F5FA' }, dark: { accent: '#1D9BD1', bg: '#1A1D21', header: '#1A1D21', input: '#1A1D21', field: '#222529' } }),
  teams: mkTheme('messenger', { ph: 'Type a message', radius: 8, light: { accent: '#5B5FC7', send: '#5B5FC7', icon: '#424242', bg: '#F5F5F5', header: '#FFFFFF', input: '#FFFFFF', field: '#FFFFFF', fieldStroke: '#E0E0E0', out: '#E8EBFA', outText: '#242424', metaOut: '#616161', in: '#FFFFFF', inText: '#242424', reactBg: '#E8EBFA' }, dark: { accent: '#7F85F5', send: '#7F85F5', icon: '#D6D6D6', bg: '#1F1F1F', header: '#292929', input: '#1F1F1F', field: '#292929', out: '#2F2F4A', outText: '#FFFFFF', metaOut: '#ADADAD', in: '#292929', inText: '#FFFFFF' } }),
  bluesky: mkTheme('instagram', { ph: 'Write a message', outGrad: null, light: { accent: '#1083FE', out: '#1083FE', in: '#F1F3F5', send: '#1083FE' }, dark: { accent: '#1083FE', out: '#1083FE', in: '#1E2936', bg: '#161E27', header: '#161E27', input: '#161E27' } }),
  viber: mkTheme('messenger', { ph: 'Type a message…', light: { accent: '#7360F2', out: '#7360F2', in: '#F1F0F7', icon: '#7360F2', send: '#7360F2' }, dark: { accent: '#7360F2', out: '#7360F2', in: '#2B2A33' } }),
  hinge: mkTheme('instagram', { ph: 'Send a message', outGrad: null, light: { accent: '#3D2C4F', icon: '#000000', out: '#3D2C4F', in: '#F1EEEA', send: '#3D2C4F' }, dark: { accent: '#B89BD6', out: '#5C4378', in: '#2A2730' } }),
  androidold: mkTheme('messenger', { ph: 'Type message', radius: 4, light: { bg: '#F2F2F2', header: '#33B5E5', headerText: '#FFFFFF', sub: '#E3F6FD', icon: '#FFFFFF', accent: '#33B5E5', out: '#33B5E5', in: '#FFFFFF', line: '#2A9CC6', send: '#33B5E5' }, dark: { bg: '#111111', header: '#0099CC', out: '#0099CC', in: '#2B2B2B', accent: '#33B5E5' } }),
});
/* current app layouts: header (hdr) and typing bar (inp); hdrA/inpA are the Android versions */
const SPEC = {
  whatsapp: { radius: 12, hdr: { glass: 1, av: 38, right: ['video', 'phone'] }, inp: { glass: 1, left: ['plus'], ph: '', inside: ['sticker'], right: ['camera', 'mic'], plane: 1 },
    hdrA: { back: 'arrow', av: 38, right: ['video', 'phone', 'dotsV'] }, inpA: { ph: 'Message', insideL: ['smile'], inside: ['clip', 'camera'], right: ['micA'], plane: 1, fh: 46, line: false } },
  imessage: { hdr: { glass: 1, center: 'stack', av: 52, right: ['video'] }, inp: { glass: 1, left: ['plus'], ph: 'iMessage', inside: ['mic'], send: 'in' } },
  telegram: { hdr: { glass: 1, center: 'capsule', avRight: 42 }, inp: { glass: 1, left: ['clip'], ph: 'Message', inside: ['sticker'], right: ['mic'] },
    hdrA: { back: 'arrow', av: 40, right: ['dotsV'], bar: ['#517DA2', '#212D3B'], fg: '#FFFFFF', noLine: 1 }, inpA: { field: false, ph: 'Message', insideL: ['smile'], inside: ['clip'], right: ['mic'], send: 'plane' } },
  xdm: { headerH: 40, hdr: { glass: 1, center: 'stack', av: 46, right: ['video'] }, inp: { glass: 1, left: ['plus'], ph: 'Message', inside: ['mic'], send: 'in' } },
  instagram: { hdr: { back: 'arrow', av: 34, nameF: `700 15.5px ${FONT}`, right: ['phone', 'video'], noLine: 1 } },
  tiktokdm: { hdr: { back: 'arrow', av: 36, dot: 1, nameF: `700 16px ${FONT}`, right: ['flag', 'dots'] }, inp: { ph: 'Send a message…', inside: ['at', 'smile', 'image'], plane: 1, fh: 42 } },
  messenger: { hdr: { back: 'arrow', backC: 'accent', ic: 'accent', av: 36, dot: 1, right: ['phone', 'video'], noLine: 1 }, inp: { ic: 'accent', inIc: 'accent', left: ['plus', 'camera', 'image', 'mic'], ph: 'Message', inside: ['smile'], right: ['thumb'], send: 'plane', line: false } },
  snapchat: { snap: 1, hdr: { back: 'chev', av: 34, nameF: `700 16px ${FONT}`, right: ['phone', 'video'] }, inp: { left: ['cameraF'], ph: 'Send a chat', inside: ['mic'], right: ['smile', 'sticker'], send: 'plane', fh: 40, line: false } },
  discord: { hdr: { back: 'arrow', av: 28, dot: 1, chev: 1, nameF: `700 16px ${FONT}`, right: ['phone', 'video'] }, inp: { left: ['plusF', 'appsF', 'giftF'], ph: 'Message @{name}', inside: ['smile'], right: ['micF'], plane: 1, fh: 40, line: false } },
  threadsdm: { hdr: { back: 'arrow', av: 34, nameF: `700 15.5px ${FONT}`, right: ['info'], noLine: 1 } },
  redditchat: { hdr: { back: 'arrow', av: 32, right: ['dots'] }, inp: { left: ['image'], ph: 'Message', send: 'plane', fh: 40 } },
  linkedin: { inputH: 100, hdr: { back: 'arrow', av: 34, dot: 1, right: ['video', 'dots'] }, inp: { toolbar: ['image', 'clip', 'gif', 'smile'], ph: 'Write a message…', fr: 8, fh: 40, send: 'pill', label: 'Send' } },
  gmessages: { hdr: { back: 'arrow', av: 36, right: ['video', 'dotsV'], noLine: 1 }, inp: { left: ['plusF'], ph: 'RCS message', inside: ['smile', 'image'], right: ['micF'], plane: 1, fh: 44, line: false } },
  signal: { hdr: { back: 'arrow', av: 36, right: ['video', 'phone'] }, inp: { left: ['plus'], ph: 'Signal message', inside: ['sticker'], right: ['camera', 'mic'], plane: 1 } },
  metabiz: { inputH: 100, hdr: { back: 'arrow', av: 36, right: ['dots'] }, inp: { toolbar: ['image', 'smile', 'clip', 'gif'], ph: 'Reply in Messenger…', fr: 10, fh: 40, stroke: 1, send: 'pill', label: 'Send' } },
  line: { hdr: { back: 'chev', nameF: `700 17px ${FONT}`, right: ['search', 'phone', 'menu'] }, inp: { left: ['plus', 'camera', 'image'], ph: 'Aa', inside: ['smile'], right: ['mic'], send: 'plane' } },
  kakaotalk: { hdr: { back: 'chev', nameF: `600 17px ${FONT}`, right: ['search', 'menu'], noLine: 1 }, inp: { left: ['plus'], ph: '', inside: ['smile'], right: ['hash'], send: 'rect', label: 'Send', fr: 18 } },
  tinder: { headerH: 68, hdr: { back: 'arrow', center: 'stack', av: 36, right: ['shield', 'video'], backC: 'accent' }, inp: { left: ['gif'], ph: 'Type a message', send: 'text', label: 'SEND', sendAlways: 1, fh: 40 } },
  bumble: { hdr: { back: 'arrow', av: 36, right: ['video', 'dots'] }, inp: { left: ['plus'], ph: 'Aa', inside: ['gif'], right: ['mic'] } },
  grindr: { hdr: { back: 'arrow', av: 36, right: ['phone', 'dotsV'] }, inp: { left: ['camera'], ph: 'Say something…', right: ['image'], plane: 1 } },
  wechat: { hdr: { back: 'chev', center: 'name', sub: false, nameF: `600 17px ${FONT}`, right: ['dots'] }, inp: { left: ['voiceO'], ph: '', fr: 6, fh: 40, right: ['smileO', 'plusO'], send: 'rect', label: 'Send' } },
  slack: { inputH: 100, hdr: { back: 'arrow', av: 30, nameF: `700 16px ${FONT}`, right: ['huddle'] }, inp: { toolbar: ['plus', 'aa', 'smile', 'at', 'image', 'mic'], ph: 'Message {name}', fr: 10, fh: 40, stroke: 1, send: 'plane' } },
  teams: { hdr: { back: 'arrow', av: 34, dot: 1, right: ['video', 'phone'] }, inp: { left: ['plus'], ph: 'Type a message', inside: ['smile'], right: ['mic'], send: 'plane', fr: 8, stroke: 1 } },
  bluesky: { headerH: 66, hdr: { back: 'arrow', center: 'stack', av: 32, right: ['dots'] }, inp: { left: ['smile'], ph: 'Write a message', sendAlways: 1, fh: 42 } },
  viber: { hdr: { back: 'arrow', av: 36, ic: 'accent', right: ['phone', 'video'] }, inp: { left: ['plus'], ph: 'Type a message…', inside: ['smile'], right: ['micA'], plane: 1 } },
  hinge: { hdr: { back: 'arrow', center: 'name', right: ['dots'] }, inp: { ph: 'Send a message', send: 'text', label: 'Send', sendAlways: 1, fh: 42 } },
};
Object.assign(SPEC.whatsapp, { doodle: ['rgba(150,132,104,.13)', 'rgba(255,255,255,.045)'] }); SPEC.whatsapp.hdr = { ...SPEC.whatsapp.hdr, pill: 1, av: 34 };
Object.assign(SPEC.telegram, { doodle: ['rgba(60,110,40,.16)', 'rgba(255,255,255,.04)'] });
SPEC.instagram = { ...SPEC.instagram, intro: 'ig', hdr: { back: 'arrow', av: 34, nameF: `700 15.5px ${FONT}`, right: ['phone', 'video'], noLine: 1 }, hdrA: { back: 'arrow', av: 34, nameF: `700 15.5px ${FONT}`, right: ['phone', 'video'], noLine: 1 } };
Object.assign(THEMES.snapchat, { headerH: 62, inputH: 52 });
Object.assign(THEMES.xdm, { pill: true, lhK: 1.2, headerH: 40, inputH: 104, radius: 20, fs: 16.5, px: 14, py: 9, side: 20, gap: 4, groupGap: 12, maxW: 0.78, avatarIn: false, intro: 'x' });
Object.assign(THEMES.xdm.light, { in: '#F0F0F0', inText: '#0F1419', dateText: '#536471', sub: '#536471', meta: '#536471', field: '#F0F0F0', placeholder: '#8B98A5', bg: '#FFFFFF', header: '#FFFFFF', input: '#FFFFFF' });
Object.assign(THEMES.xdm.dark, { in: '#202327', inText: '#E7E9EA', dateText: '#71767B', sub: '#71767B', meta: '#71767B', field: '#202327', placeholder: '#71767B', bg: '#000000', header: '#000000', input: '#000000' });
THEMES.snapchat.light = { ...THEMES.snapchat.light, line: '#DCDCDE', dateText: '#8E8E93', meta: '#8E8E93', placeholder: '#9A9A9E' };
THEMES.instagram.ios = { headerH: 79, inputH: 56,
  light: { bg: '#FFFFFF', header: '#FFFFFF', input: '#FFFFFF', field: '#F0F1F3', placeholder: '#8A8D91', dateText: '#8A8D91' },
  dark: { bg: '#0B1014', header: '#0B1014', input: '#0B1014', field: '#1A1E21', placeholder: '#92979D', dateText: '#8B9096', sub: '#E4E6EB', in: '#25292E', reactBg: '#25292E' } };
Object.assign(SPEC.line, { style: 'side', avTop: 34, nameAlways: 1, timeOut: 1, readOut: 'Read', avatarIn: false, time12: 0 });
Object.assign(SPEC.kakaotalk, { style: 'side', avTop: 38, avSq: 14, nameAlways: 1, timeOut: 1, unreadOne: 1, avatarIn: false });
Object.assign(SPEC.wechat, { style: 'tri', radius: 5, avTop: 40, avSq: 5, avMe: 1, timeOut: 'none', avatarIn: false });
Object.assign(SPEC.discord, { intro: 1 });
for (const [k, v] of Object.entries(SPEC)) if (THEMES[k]) Object.assign(THEMES[k], v);
Object.assign(THEMES.discord.dark, { bg: '#1A1A1E', header: '#1A1A1E', input: '#1A1A1E', field: '#26262C', line: '#2A2A30' });
/* WhatsApp on iOS (2025-26): bottom tails, larger bubbles, near-black dark mode, plain typing bar with a green mic */
THEMES.whatsapp.ios = { style: 'ios', radius: 18, fs: 18, px: 12, py: 10, side: 12, gap: 4, groupGap: 12, metaFs: 12.5, headerH: 60,
  hdr: { glass: 1, pill: 1, av: 40, nameF: `600 17px ${FONT}`, subF: `13px ${FONT}`, right: ['video', 'phone'], gap: 48 },
  inp: { left: ['plus'], ph: '', fh: 36, inside: ['sticker'], right: ['camera', 'micG'], payIN: 1, plane: 1, line: false, ic: 'headerText', inIc: 'headerText' },
  doodle: ['rgba(150,132,104,.13)', 'rgba(255,255,255,.075)'],
  light: { quoteOut: 'rgba(0,0,0,.06)', quoteIn: 'rgba(0,0,0,.05)' },
  dark: { bg: '#0A0A0A', header: '#121212', headerText: '#FFFFFF', sub: '#8E8E93', icon: '#FFFFFF', out: '#144D37', outText: '#FFFFFF', in: '#222423', inText: '#FFFFFF', metaOut: 'rgba(255,255,255,.5)', metaIn: 'rgba(255,255,255,.5)', meta: '#8E8E93', line: '#1C1C1C', input: '#121212', field: '#292929', placeholder: '#8E8E93', datePill: 'rgba(28,28,28,.92)', dateText: '#8E8E93', reactBg: '#222423', send: '#31B861', quoteOut: '#0E3D2B', quoteIn: '#191B1A' } };
const TH = (st) => { const t = THEMES[st.platform] || THEMES.whatsapp; return st.os !== 'android' && t.ios ? (t._ios ||= { ...t, ...t.ios, light: { ...t.light, ...t.ios.light }, dark: { ...t.dark, ...t.ios.dark } }) : t; };
const PB = (s) => THEMES[s.platform]?.base || s.platform;
const PAL = (st) => {
  const base = TH(st)[st.dark ? 'dark' : 'light'];
  const o = st.colors || {};
  const out = { ...base };
  for (const k of ['out', 'outText', 'in', 'inText']) if (o[k]) out[k] = o[k];
  if (o.out) out.metaOut = o.outText ? o.outText + 'B3' : base.metaOut;
  return out;
};
// Inline script tokens: "[1.5s]" = pause while typing, "wrong→right" = animated typo fix.
const NS = (t) => String(t ?? '')
  .replace(/\{\{\s*pause:\s*(\d+(?:\.\d+)?)\s*s?\s*\}\}/g, '[$1s]')
  .replace(/\{\{([^{}|]+?)->([^{}|]+?)(?:\|\s*pause:\s*(\d+(?:\.\d+)?)\s*s?)?\}\}/g, (m, a, b, p) => `${a.trim().replace(/\s/g, '\u00a0')}→${b.trim().replace(/\s/g, '\u00a0')}${p ? '⧗' + p : ''}`)
  .replace(/\s*\[(shake|slam|loud|gentle|invisible)\]\s*/gi, ' ').trim();
const fxOf = (t) => (String(t ?? '').match(/\[(shake|slam|loud|gentle|invisible)\]/i) || [])[1]?.toLowerCase() || '';
const PAUSE_RE = /\s?\[(\d+(?:\.\d+)?)s\]\s?/g;
const TYPO_RE = /(\S+)→(\S+)/g;
const cleanText = (t) => NS(t).replace(PAUSE_RE, (m) => (m.startsWith(' ') && m.endsWith(' ') ? ' ' : m.trim() ? '' : m)).replace(TYPO_RE, '$2').replace(/⧗[\d.]+/g, '').replace(/\u00a0/g, ' ');
function typingScript(text, sp = 1) {
  // returns keyframes [{t, text}] and total duration (ms) to type `text` with pauses and typo fixes
  const frames = []; let t = 0, cur = '';
  const CH = 45 / sp, BS = 30 / sp;
  const typeStr = (s) => { for (const ch of [...s]) { t += CH; cur += ch; frames.push({ t, text: cur }); } };
  const norm = NS(text).replace(/\s*(\[\d+(?:\.\d+)?s\])\s*/g, ' $1').replace(/^ /, '');
  const tokens = norm.split(/(\[\d+(?:\.\d+)?s\]|\S+→\S+)/);
  for (const tok of tokens) {
    if (!tok) continue;
    const p = tok.match(/^\[(\d+(?:\.\d+)?)s\]$/);
    const ty = tok.match(/^(\S+)→(\S+)$/);
    if (p) { t += parseFloat(p[1]) * 1000; frames.push({ t, text: cur }); }
    else if (ty) { const tp = ty[2].match(/⧗([\d.]+)$/); const right = ty[2].replace(/⧗[\d.]+$/, ''); typeStr(ty[1]); t += tp ? parseFloat(tp[1]) * 1000 : 350 / sp; for (let k = 0; k < [...ty[1]].length; k++) { t += BS; cur = [...cur].slice(0, -1).join(''); frames.push({ t, text: cur }); } t += 150 / sp; typeStr(right); }
    else typeStr(tok);
  }
  return { frames, dur: t };
}
const pauseTotal = (text) => [...NS(text).matchAll(PAUSE_RE)].reduce((a, m) => a + parseFloat(m[1]) * 1000, 0);

/* ───────────────────────── utils ───────────────────────── */
const uid = () => Math.random().toString(36).slice(2, 9);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const ease = (p) => 1 - Math.pow(1 - p, 3);
const mcv = document.createElement('canvas');
const mctx = mcv.getContext('2d');
const measure = (font, s) => { mctx.font = font; return mctx.measureText(s || '').width; };

function rr(ctx, x, y, w, h, r) {
  if (!Array.isArray(r)) r = [r, r, r, r];
  const [a, b, c, d] = r.map((v) => Math.max(0, Math.min(v, w / 2, h / 2)));
  ctx.beginPath();
  ctx.moveTo(x + a, y);
  ctx.arcTo(x + w, y, x + w, y + h, b);
  ctx.arcTo(x + w, y + h, x, y + h, c);
  ctx.arcTo(x, y + h, x, y, d);
  ctx.arcTo(x, y, x + w, y, a);
  ctx.closePath();
}
function txt(ctx, s, x, y, font, color, align = 'left', base = 'middle') {
  ctx.font = font; ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = base; ctx.fillText(s, x, y);
}
function fit(font, s, max) {
  s = String(s || '');
  if (measure(font, s) <= max) return s;
  let chars = [...s];
  while (chars.length > 1 && measure(font, chars.join('') + '…') > max) chars.pop();
  return chars.join('') + '…';
}
function breakLong(word, maxW, out) {
  let chunk = '';
  for (const ch of [...word]) {
    if (mctx.measureText(chunk + ch).width > maxW && chunk) { out.push(chunk); chunk = ch; } else chunk += ch;
  }
  return chunk;
}
// wrap: mctx.font must be set first
function wrap(text, maxW, firstIndent = 0) {
  const out = [];
  String(text ?? '').split('\n').forEach((para) => {
    const parts = para.split(/(\s+)/);
    let line = '';
    for (const w of parts) {
      if (!w) continue;
      const avail = maxW - (out.length === 0 ? firstIndent : 0);
      const test = line + w;
      if (mctx.measureText(test).width <= avail) { line = test; continue; }
      if (!line.trim()) { line = breakLong(w.trimStart(), avail, out); continue; }
      out.push(line.trimEnd());
      line = w.trimStart();
      if (mctx.measureText(line).width > maxW) line = breakLong(line, maxW, out);
    }
    out.push(line.trimEnd());
  });
  return out;
}
// Inline formatting: *bold* _italic_ +underline+ ~strike~ `code`, links, "- " lists and "> " quotes.
const FMT_RE = /\*([^*\n]+)\*|(^|[\s(])_([^_\n]+)_(?=$|[\s.,!?:;)])|\+([^+\n\s][^+\n]*)\+|~([^~\n]+)~|`([^`\n]+)`|(https?:\/\/[^\s]+|www\.[^\s]+\.[a-z]{2,}[^\s]*)|(?<=^|\s)(@[A-Za-z0-9_.\u00C0-\u024F]+[A-Za-z0-9_\u00C0-\u024F])/g;
function parseFmt(text) {
  let plain = '', st = [], any = false;
  String(text ?? '').split('\n').forEach((line, li) => {
    if (li) { plain += '\n'; st.push(0); }
    let base = 0;
    const lm = line.match(/^\s*([-*•])\s+(.*)$/), qm = line.match(/^>\s?(.*)$/);
    if (lm) { line = lm[2]; plain += '•\u00a0'; st.push(0, 0); any = true; }
    else if (qm) { line = qm[1]; base = 64; plain += '┃\u00a0'; st.push(64 | 128, 64); any = true; }
    let last = 0; FMT_RE.lastIndex = 0; let m;
    const put = (str, f) => { plain += str; for (let i = 0; i < str.length; i++) st.push(f | base); };
    while ((m = FMT_RE.exec(line))) {
      put(line.slice(last, m.index), 0); any = true;
      if (m[1] != null) put(m[1], 1); else if (m[3] != null) { put(m[2], 0); put(m[3], 2); } else if (m[4] != null) put(m[4], 4);
      else if (m[5] != null) put(m[5], 8); else if (m[6] != null) put(m[6], 16); else if (m[7] != null) put(m[7], 32); else put(m[8], 256);
      last = m.index + m[0].length;
    }
    put(line.slice(last), 0);
  });
  return any ? { plain, st } : null;
}
const fmtFont = (f, fs, w = '') => (f & 256 && (f |= 1), f & 16) ? `${fs - 1}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` : `${f & 2 || f & 64 ? 'italic ' : ''}${f & 1 ? 700 : w} ${fs}px ${FONT}`.replace('  ', ' ').trim();
function fmtRuns(fm, line, off) {
  const runs = []; let i = 0;
  while (i < line.length) { const f = fm.st[off + i] || 0; let j = i + 1; while (j < line.length && (fm.st[off + j] || 0) === f) j++; runs.push([line.slice(i, j), f]); i = j; }
  return runs;
}
function fmtOffsets(plain, lines) { const o = []; let cur = 0; for (const l of lines) { const k = l ? plain.indexOf(l, cur) : cur; o.push(k < 0 ? cur : k); cur = (k < 0 ? cur : k) + l.length; } return o; }
const fmtWidth = (fm, line, off, fs) => fmtRuns(fm, line, off).reduce((a, [t, f]) => a + measure(fmtFont(f, fs), t), 0);
function drawFmt(ctx, fm, line, off, x, y, fs, color, link) {
  for (const [t, f] of fmtRuns(fm, line, off)) {
    const font = fmtFont(f, fs), w = measure(font, t), col = f & 32 || f & 128 || f & 256 ? link : color;
    if (f & 16) { ctx.fillStyle = 'rgba(127,127,127,.18)'; rr(ctx, x - 1, y - fs * 0.62, w + 2, fs * 1.24, 4); ctx.fill(); }
    ctx.globalAlpha = f & 64 && !(f & 128) ? 0.8 : 1;
    txt(ctx, t, x, y, font, col);
    ctx.globalAlpha = 1;
    if (f & 4 || f & 32 || f & 8) { ctx.fillStyle = col; ctx.fillRect(x, f & 8 ? y - 0.5 : y + fs * 0.52, w, f & 8 ? 1.3 : 1.1); }
    x += w;
  }
}
function isJumbo(t) {
  const s = String(t || '').trim();
  if (!s || s.length > 16) return false;
  return /^(?:\p{Extended_Pictographic}(?:️|‍\p{Extended_Pictographic}|\p{Emoji_Modifier})*\s*){1,3}$/u.test(s);
}
function hash(s) { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function fmt12(t) {
  t = String(t || '').trim();
  if (/am|pm/i.test(t) || !/^\d{1,2}:\d{2}$/.test(t)) return t;
  let [h, m] = t.split(':').map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
}

// Display a message time using the chosen clock format and separator.
function dispTime(s, t) {
  t = String(t ?? '').trim();
  const m = t.match(/^(\d{1,2})[:.h](\d{2})(?:\s*([AaPp][Mm]))?$/);
  if (!m) return t;
  let h = +m[1]; const mi = m[2], ap = m[3] && m[3].toUpperCase();
  const hf = s.hour || 'auto', sep = s.sep || ':';
  if (hf === 'auto') return `${m[1]}${sep}${mi}${ap ? ' ' + ap : ''}`;
  if (ap) { if (ap === 'PM' && h < 12) h += 12; if (ap === 'AM' && h === 12) h = 0; }
  if (hf === '24') return `${String(h).padStart(2, '0')}${sep}${mi}`;
  return `${h % 12 || 12}${sep}${mi} ${h < 12 ? 'AM' : 'PM'}`;
}
const addMin = (t, d) => { const m = String(t || '').match(/^(\d{1,2})[:.h](\d{2})/); if (!m) return t; let x = (+m[1] * 60 + +m[2] + d + 1440) % 1440; return `${Math.floor(x / 60)}:${String(x % 60).padStart(2, '0')}`; };

/* image cache */
const imgCache = new Map();
function getImg(src) {
  if (!src || (typeof src === 'string' && src.startsWith('ddimg:'))) return null;
  let im = imgCache.get(src);
  if (!im) { im = new Image(); im.onload = () => schedule(); im.src = src; imgCache.set(src, im); }
  return im.complete && im.naturalWidth ? im : null;
}
function loadImg(src) {
  return new Promise((res) => {
    if (!src) return res();
    const im = getImg(src);
    if (im) return res();
    const e = imgCache.get(src);
    if (!e || e.complete) return res(); // already failed (broken or unreadable photo): draw without it
    const t = setTimeout(res, 6000);
    e.addEventListener('load', () => { clearTimeout(t); res(); }, { once: true });
    e.addEventListener('error', () => { clearTimeout(t); res(); }, { once: true });
  });
}
function allSrcs(s) {
  const out = [s.avatar, s.meAvatar, s.wallpaper, s.post?.avatar, ...(s.post?.images || []), ...(s.people || []).map((p) => p.avatar), ...(s.messages || []).map((m) => m.img), ...deepSrcs(s.x?.[s.platform]), ...Object.values(s.igIcons || {})];
  if (s.video?.nextState) out.push(...allSrcs(s.video.nextState));
  return out.filter(Boolean);
}
const preload = (s) => Promise.all(allSrcs(s).map(loadImg));
function cover(ctx, im, x, y, w, h) {
  const nw = im.naturalWidth || im.width, nh = im.naturalHeight || im.height, s = Math.max(w / nw, h / nh);
  const iw = nw * s, ih = nh * s;
  ctx.drawImage(im, x + (w - iw) / 2, y + (h - ih) / 2, iw, ih);
}
function contain(ctx, im, x, y, w, h) {
  const s = Math.min(w / im.naturalWidth, h / im.naturalHeight);
  const iw = im.naturalWidth * s, ih = im.naturalHeight * s;
  ctx.drawImage(im, x + (w - iw) / 2, y + (h - ih) / 2, iw, ih);
}

/* ───────────────────────── icons ───────────────────────── */
function stroke(ctx, pts, color, lw = 2) {
  ctx.beginPath(); ctx.moveTo(...pts[0]); pts.slice(1).forEach((p) => ctx.lineTo(...p));
  ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
}
const PHONE_PATH = new Path2D('M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z');
const IC = {
  back(ctx, x, y, c, s = 1) { stroke(ctx, [[x + 7 * s, y - 9 * s], [x, y], [x + 7 * s, y + 9 * s]], c, 2.6); },
  video(ctx, x, y, c) { ctx.strokeStyle = c; ctx.lineWidth = 2; rr(ctx, x, y - 7, 15, 14, 3.5); ctx.stroke(); stroke(ctx, [[x + 16, y - 2], [x + 22, y - 6], [x + 22, y + 6], [x + 16, y + 2]], c, 2); },
  phone(ctx, x, y, c) {
    ctx.save(); ctx.translate(x - 1, y - 10); ctx.scale(0.85, 0.85); ctx.fillStyle = c; ctx.fill(PHONE_PATH); ctx.restore();
  },
  plus(ctx, x, y, c, s = 8) { stroke(ctx, [[x - s, y], [x + s, y]], c, 2.2); stroke(ctx, [[x, y - s], [x, y + s]], c, 2.2); },
  camera(ctx, x, y, c) { ctx.strokeStyle = c; ctx.lineWidth = 2; rr(ctx, x - 11, y - 7, 22, 16, 4); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y + 1, 4.5, 0, 7); ctx.stroke(); },
  mic(ctx, x, y, c) { ctx.strokeStyle = c; ctx.lineWidth = 2; rr(ctx, x - 4, y - 10, 8, 14, 4); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y - 1, 8, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke(); stroke(ctx, [[x, y + 7], [x, y + 10]], c, 2); },
  smile(ctx, x, y, c) { ctx.strokeStyle = c; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(x, y, 10, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y + 1, 5.5, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x - 3.5, y - 3, 1.3, 0, 7); ctx.arc(x + 3.5, y - 3, 1.3, 0, 7); ctx.fill(); },
  image(ctx, x, y, c) { ctx.strokeStyle = c; ctx.lineWidth = 2; rr(ctx, x - 10, y - 9, 20, 18, 4); ctx.stroke(); stroke(ctx, [[x - 8, y + 6], [x - 2, y], [x + 2, y + 4], [x + 5, y + 1], [x + 9, y + 6]], c, 1.8); },
  clip(ctx, x, y, c) { ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI / 5); ctx.strokeStyle = c; ctx.lineWidth = 2; rr(ctx, -4, -11, 8, 22, 4); ctx.stroke(); ctx.restore(); },
  heart(ctx, x, y, s, c, fill) {
    ctx.beginPath(); ctx.moveTo(x, y + s * 0.3);
    ctx.bezierCurveTo(x, y, x - s * 0.5, y, x - s * 0.5, y + s * 0.3);
    ctx.bezierCurveTo(x - s * 0.5, y + s * 0.6, x, y + s * 0.78, x, y + s * 0.95);
    ctx.bezierCurveTo(x, y + s * 0.78, x + s * 0.5, y + s * 0.6, x + s * 0.5, y + s * 0.3);
    ctx.bezierCurveTo(x + s * 0.5, y, x, y, x, y + s * 0.3); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); } else { ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.stroke(); }
  },
  comment(ctx, x, y, c) { ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 10, 0.75 * Math.PI, 0.6 * Math.PI); ctx.lineTo(x - 11, y + 11); ctx.closePath(); ctx.stroke(); },
  send(ctx, x, y, c) { ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x - 11, y - 9); ctx.lineTo(x + 11, y - 9); ctx.lineTo(x - 1, y + 11); ctx.lineTo(x - 3, y - 1); ctx.closePath(); ctx.stroke(); stroke(ctx, [[x - 3, y - 1], [x + 11, y - 9]], c, 2); },
  bookmark(ctx, x, y, c, fill) { ctx.beginPath(); ctx.moveTo(x - 8, y - 10); ctx.lineTo(x + 8, y - 10); ctx.lineTo(x + 8, y + 10); ctx.lineTo(x, y + 3); ctx.lineTo(x - 8, y + 10); ctx.closePath(); if (fill) { ctx.fillStyle = c; ctx.fill(); } else { ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.stroke(); } },
  repost(ctx, x, y, c) { stroke(ctx, [[x - 9, y + 3], [x - 9, y - 5], [x + 5, y - 5]], c, 1.8); stroke(ctx, [[x + 2, y - 8], [x + 5, y - 5], [x + 2, y - 2]], c, 1.8); stroke(ctx, [[x + 9, y - 3], [x + 9, y + 5], [x - 5, y + 5]], c, 1.8); stroke(ctx, [[x - 2, y + 2], [x - 5, y + 5], [x - 2, y + 8]], c, 1.8); },
  share(ctx, x, y, c) { stroke(ctx, [[x, y + 4], [x, y - 9]], c, 1.8); stroke(ctx, [[x - 5, y - 4], [x, y - 9], [x + 5, y - 4]], c, 1.8); stroke(ctx, [[x - 9, y + 1], [x - 9, y + 9], [x + 9, y + 9], [x + 9, y + 1]], c, 1.8); },
  dots(ctx, x, y, c) { ctx.fillStyle = c; [-6, 0, 6].forEach((d) => { ctx.beginPath(); ctx.arc(x + d, y, 1.7, 0, 7); ctx.fill(); }); },
  badge(ctx, x, y, r, color) {
    ctx.fillStyle = color; ctx.beginPath();
    for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2, rad = i % 2 ? r * 0.86 : r; ctx.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad); }
    ctx.closePath(); ctx.fill();
    stroke(ctx, [[x - r * 0.42, y + r * 0.02], [x - r * 0.1, y + r * 0.34], [x + r * 0.45, y - r * 0.3]], '#fff', r * 0.24);
  },
};
const STEPS = [['setup', 'Layout', 'layout'], ['chat', 'Chat', 'chat'], ['export', 'Download', 'export']];
const midLabel = () => (isPost(st) ? (KINDS.find((k) => k[0] === modeOf(st)) || [])[1] || 'Post' : 'Chat');
const stepLbl = (k, l) => (k === 'chat' ? midLabel() : l);
const curStep = () => (ui.view === 'export' ? 'export' : ui.step || 'chat');
const stepBar = () => `<div class="ap-steps" role="tablist" aria-label="Editor sections">${STEPS.map(([k, l, ic], i) => `<button type="button" role="tab" data-act="step" data-k="${k}" aria-selected="${curStep() === k}" class="${curStep() === k ? 'on' : ''}">${ICONS[ic] || ''}<span>${tr(stepLbl(k, l))}</span><em>${i + 1}</em></button>`).join('')}</div>`;
function stepNext() {
  const i = STEPS.findIndex((x) => x[0] === curStep()), p = STEPS[i - 1], n = STEPS[i + 1];
  return `<div class="ap-stepnav">${p ? `<button type="button" class="btn btn-sm" data-act="step" data-k="${p[0]}">← ${tr(stepLbl(p[0], p[1]))}</button>` : '<span></span>'}${n ? `<button type="button" class="btn btn-sm btn-primary" data-act="step" data-k="${n[0]}">${tr('Next')}: ${tr(stepLbl(n[0], n[1]))} →</button>` : ''}</div>`;
}
const ICONS = (() => {
  const s = (d) => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  return {
    layout: s('<rect x="5" y="2.5" width="14" height="19" rx="3"/><path d="M5 7h14M5 17h14"/>'),
    editor: s('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>'),
    projects: s('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>'),
    gallery: s('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'),
    library: s('<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M16 4.5a3 3 0 0 1 0 6M18.5 14.5c1.6.8 2.5 2.7 2.5 5.5"/>'),
    export: s('<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>'),
    rupee: s('<circle cx="12" cy="12" r="9"/><path d="M8.5 7.5h7M8.5 10.5h7M11 7.5c2.6 0 2.6 6 0 6H9l4.5 4"/>'),
    moon: s('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>'),
    back: s('<path d="m15 18-6-6 6-6"/>'),
    plus: s('<path d="M12 5v14M5 12h14"/>'),
    file: s('<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z"/><path d="M14 3v6h6M12 12v6M9 15h6"/>'),
    save: s('<path d="M5 3h11l5 5v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M7 3v5h8"/><rect x="7" y="13" width="10" height="8"/>'),
    share: s('<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>'),
    undo: s('<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>'),
    redo: s('<path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>'),
    history: s('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/>'),
    play: s('<path d="M7 4v16l13-8Z" fill="currentColor"/>'),
    pause: s('<rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor"/><rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor"/>'),
    camera: s('<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13.5" r="3.5"/>'),
    sliders: s('<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>'),
    chev: s('<path d="m6 9 6 6 6-6"/>'),
    device: s('<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>'),
    frame: s('<rect x="3" y="5" width="18" height="14" rx="2"/><rect x="9" y="8" width="6" height="8" rx="1"/>'),
    film: s('<rect x="3" y="9" width="18" height="11" rx="1.5"/><path d="m3 9 17-4.5.6 2.4L3.6 11.4M8 8l2.5 2.7M13.5 6.6l2.5 2.7"/>'),
    sun: s('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
    signal: s('<path d="M4 20v-3M9 20v-7M14 20v-11M19 20V5"/>'),
    list: s('<path d="M8 6h12M8 12h12M8 18h8M4 6h.01M4 12h.01M4 18h.01"/>'),
    cal: s('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'),
    clock: s('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    minus: s('<path d="M5 12h14"/>'),
    pencil: s('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>'),
    smile: s('<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/>'),
    reply: s('<path d="M10 8 5 12l5 4"/><path d="M5 12h9a5 5 0 0 1 5 5v1"/>'),
    copy: s('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>'),
    trash: s('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'),
    grip: s('<circle cx="9" cy="6" r="1.2"/><circle cx="15" cy="6" r="1.2"/><circle cx="9" cy="12" r="1.2"/><circle cx="15" cy="12" r="1.2"/><circle cx="9" cy="18" r="1.2"/><circle cx="15" cy="18" r="1.2"/>'),
    up: s('<path d="m6 15 6-6 6 6"/>'),
    ticks: s('<path d="m2 13 4 4 8-9M10 15l2 2 8-9"/>'),
    tick: s('<path d="m5 13 4 4 10-10"/>'),
    fresh: s('<path d="M4 12a8 8 0 1 0 2.4-5.7L4 8.6"/><path d="M4 4v4.6h4.6"/>'),
    globe: s('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'),
    eye: s('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>'),
    eyeoff: s('<path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4M6.6 6.6C3.7 8.4 2 12 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6M9.9 9.9a3 3 0 0 0 4.2 4.2"/>'),
    link: s('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'),
    upload: s('<path d="M12 16V4M7 9l5-5 5 5M5 20h14"/>'),
    palette: s('<path d="M12 3a9 9 0 1 0 0 18c1 0 1.5-.7 1.5-1.5 0-1.2-1-1.5-1-2.5s.8-1.5 2-1.5H17a4 4 0 0 0 4-4c0-4.7-4-8.5-9-8.5Z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/>'),
    chat: s('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"/>'),
    post: s('<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/>'),
    x: s('<path d="M6 6l12 12M18 6 6 18"/>'),
    comments: s('<path d="M4 5h12v8H9l-3 3v-3H4z"/><path d="M19 9h1v8h-2v2l-3-2h-4"/>'),
    image: s('<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="m21 16-4.5-4.5L7 20"/>'),
    aichat: s('<path d="M12 3c.4 3.6 2.4 5.6 6 6-3.6.4-5.6 2.4-6 6-.4-3.6-2.4-5.6-6-6 3.6-.4 5.6-2.4 6-6Z"/><path d="M19 14c.2 1.6 1 2.4 2.5 2.5-1.5.2-2.3 1-2.5 2.5-.2-1.5-1-2.3-2.5-2.5 1.5-.1 2.3-.9 2.5-2.5Z"/>'),
    email: s('<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/>'),
    screens: s('<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M10.5 5h3"/><path d="M10 18.5h4"/>'),
    story: s('<path d="M12 3a9 9 0 0 1 0 18" /><path d="M12 21a9 9 0 0 1-8.5-6" stroke-dasharray="2 2.6"/><path d="M3.5 9A9 9 0 0 1 12 3" stroke-dasharray="2 2.6"/><path d="M12 8.5v7M8.5 12h7"/>'),
    inbox: s('<path d="M3 13h5l1.5 3h5L16 13h5"/><path d="M5.5 5h13L21 13v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Z"/>'),
    activity: s('<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.5 2.4C19.5 15.4 12 20 12 20Z"/>'),
    feed: s('<rect x="5" y="2.5" width="14" height="19" rx="3"/><path d="m10.5 9.5 4 2.5-4 2.5Z"/>'),
    profile: s('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="10" r="3"/><path d="M6.6 18.2a6.5 6.5 0 0 1 10.8 0"/>'),
  };
})();
function ticks(ctx, xr, y, status, color, grey) {
  const c = status === 'read' ? color : grey;
  stroke(ctx, [[xr - 15, y], [xr - 11.5, y + 3.5], [xr - 5.5, y - 3.5]], c, 1.5);
  if (status !== 'sent') stroke(ctx, [[xr - 8, y + 2.5], [xr - 7, y + 3.5], [xr - 1, y - 3.5]], c, 1.5);
}
function avatar(ctx, p, x, y, size, sq) {
  const im = getImg(p?.avatar);
  ctx.save(); if (sq != null) rr(ctx, x, y, size, size, sq); else { ctx.beginPath(); ctx.arc(x + size / 2, y + size / 2, size / 2, 0, 7); ctx.closePath(); }
  if (im) { ctx.clip(); cover(ctx, im, x, y, size, size); }
  else {
    ctx.fillStyle = p?.color || '#A1A1AA'; ctx.fill();
    const ini = String(p?.name || '?').trim().split(/\s+/).map((w) => [...w][0] || '').slice(0, 2).join('').toUpperCase();
    txt(ctx, ini, x + size / 2, y + size / 2 + 0.5, `600 ${Math.round(size * 0.4)}px ${FONT}`, '#fff', 'center');
  }
  ctx.restore();
}

/* ───────────────────────── state ───────────────────────── */
const mkMsg = (o) => ({ id: uid(), from: 'them', pid: 'p1', type: 'text', text: '', time: '9:41', status: 'read', reaction: '', img: '', dur: '0:12', call: 'voice', delay: '', edited: false, replyTo: '', viewOnce: false, ...o });
function sampleMessages() {
  return [
    { type: 'date', text: 'Today' },
    { from: 'them', text: 'Are you still coming tonight? 👀', time: '9:32' },
    { from: 'me', text: 'Yes!! Leaving in 10 min', time: '9:33' },
    { from: 'me', text: 'Should I bring anything?', time: '9:33' },
    { from: 'them', text: 'Just snacks. And that board game you keep bragging about 😂', time: '9:35' },
    { from: 'me', text: 'Say less. Prepare to lose 😎', time: '9:36', reaction: '😂' },
    { from: 'them', type: 'voice', dur: '0:14', time: '9:38' },
    { from: 'me', text: 'On my way 🚗', time: '9:41', status: 'delivered' },
  ].map(mkMsg);
}
function groupSample() {
  return [
    { type: 'date', text: 'Today' },
    { from: 'them', pid: 'p1', text: 'Who ate my leftover pizza from the fridge?', time: '18:02' },
    { from: 'them', pid: 'p2', text: 'not me 👀', time: '18:03' },
    { from: 'them', pid: 'p3', text: 'Define "ate"', time: '18:03' },
    { from: 'me', text: 'There is a pizza box in Sam\'s room btw', time: '18:04', reaction: '💀' },
    { from: 'them', pid: 'p3', text: 'TRAITOR', time: '18:04' },
    { from: 'them', pid: 'p1', text: 'Sam you owe me a large pepperoni 😤', time: '18:05' },
  ].map(mkMsg);
}
function defaultPost() {
  return { name: 'Nova Studio', handle: 'novastudio', avatar: '', verified: true, badge: 'blue', location: 'Lisbon, Portugal', partner: '', images: [], slide: 0, ratio: '4:5',
    caption: 'Golden hour hits different when the whole team finally ships 🚀 #behindthescenes', likes: '12.4K', likedBy: 'mira.designs', comments: '214', time: '2 hours ago', liked: false, saved: false,
    text: 'We just shipped the feature you asked for most.\n\nIt\'s free. Forever. 🎉', date: '9:41 AM · Dec 9, 2026', views: '1.2M', reposts: '1,204', quotes: '86', xlikes: '9,882', bookmarks: '640',
    title: 'I built a free mockup studio in 7 days (full breakdown)', duration: '12:48', subs: '1.24M subscribers', topComment: 'Okay this is genuinely useful, subscribed 🙌', music: 'original sound - novastudio', saves: '31.4K', shares: '56', igMusic: '', igReposts: '18', igShares: '1.2K', social: 'liked', collab: '', ring: true, ad: false, cta: '', ctaColor: '#E0483E', video: false, translate: false, phone: true, followers: '24K',
    reactions: '2.4K', headline: 'Design studio · Free tools for creators', degree: '2nd', subreddit: 'webdev', upvotes: '4.2k', rtime: '5h', ttime: '2h' };
}
function defaultState(platform = 'whatsapp') {
  return {
    v: 1, platform, dark: false, clock: '9:41', battery: 82, longShot: false,
    title: 'Alex', subtitle: 'online', avatar: '', meName: 'You', meAvatar: '', wallpaper: '',
    group: false, people: [{ id: 'p1', name: 'Alex', avatar: '', color: COLORS[0] }, { id: 'p2', name: 'Jordan', avatar: '', color: COLORS[1] }, { id: 'p3', name: 'Sam', avatar: '', color: COLORS[2] }],
    messages: sampleMessages(), post: defaultPost(), comments: defaultComments(), colors: { out: '', outText: '', in: '', inText: '' },
    video: { format: '9:16', res: 1080, fps: 30, speed: 1, typing: true, typeMine: true, bg: '#0F172A', pause: 'natural', pauseMs: 800, audio: AUDIO_DEF() },
    os: 'ios', screen: '916', unread: 0, verified: false, out: { mode: 'device', size: '9:16', zoom: 100, bg: '#E9E4F5' },
    show: { status: true, messagesOnly: false, dates: true, times: true },
    hour: 'auto', sep: ':', convDate: '', startTime: '09:41', autoStep: false, network: 'auto', signal: 100,
  };
}
function AUDIO_DEF() { return { on: true, vol: 70, profile: 'auto', click: true, clickVol: 60, sent: true, sentVol: 80, recv: true, recvVol: 80 }; }
const AU = (s) => (s.video.audio = { ...AUDIO_DEF(), ...(s.video.audio || {}) });
function merge(saved, platform) {
  const d = defaultState(platform);
  if (!saved || saved.v !== 1) return d;
  return { ...d, ...saved, post: { ...d.post, ...saved.post }, video: { ...d.video, ...saved.video }, out: { ...d.out, ...saved.out }, show: { ...d.show, ...saved.show }, people: saved.people?.length ? saved.people : d.people, comments: saved.comments?.list ? saved.comments : d.comments, x: Object.fromEntries(Object.entries(saved.x || {}).map(([k, v]) => [k, XDEF[k] ? { ...XDEF[k](), ...v } : v])), messages: Array.isArray(saved.messages) ? saved.messages.map(mkMsg) : d.messages };
}
function person(s, m) {
  if (m.from === 'me') return { name: s.meName || 'You', avatar: s.meAvatar, color: '#C29100' };
  if (s.group) return s.people.find((p) => p.id === m.pid) || s.people[0] || { name: '?', color: '#888' };
  return { name: s.title, avatar: s.avatar, color: s.people[0]?.color || '#5865F2' };
}
/* photos are kept in IndexedDB (hundreds of MB) and saved chats only hold a short "ddimg:" reference,
   so the small localStorage space (about 5 MB) no longer fills up after a few photos */
const IMG = (() => {
  const mem = new Map(), known = new Set(); let db = null;
  const key = (s) => { let h = 2166136261; const n = s.length, step = Math.max(1, Math.floor(n / 6000));
    for (let i = 0; i < n; i += step) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    for (let i = Math.max(0, n - 400); i < n; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return 'ddimg:' + (h >>> 0).toString(36) + n.toString(36); };
  const ready = new Promise((done) => {
    let over = false; const t = setTimeout(() => { over = true; done(false); }, 4000);
    try {
      const rq = indexedDB.open('dd_images', 1);
      rq.onupgradeneeded = () => rq.result.createObjectStore('img');
      rq.onerror = () => { clearTimeout(t); done(false); };
      rq.onsuccess = () => {
        const d = rq.result, cur = d.transaction('img').objectStore('img').openCursor();
        cur.onsuccess = () => { const c = cur.result; if (c) { mem.set(c.key, c.value); known.add(c.key); c.continue(); } else { db = d; clearTimeout(t); done(true); if (over) setTimeout(() => IMG.late?.(), 0); } };
        cur.onerror = () => { clearTimeout(t); done(false); };
      };
    } catch { clearTimeout(t); done(false); }
  });
  const put = (k, v) => { mem.set(k, v); if (known.has(k)) return; known.add(k); try { db.transaction('img', 'readwrite').objectStore('img').put(v, k); } catch { known.delete(k); } };
  return {
    ready, get on() { return !!db; },
    pack(v) { if (!db || typeof v !== 'string' || v.length < 4096 || !v.startsWith('data:')) return v; const k = key(v); put(k, v); return k; },
    unpack(v) { return typeof v === 'string' && v.startsWith('ddimg:') ? (mem.get(v) || v) : v; },
    fill(o) { if (!o || typeof o !== 'object') return 0; let n = 0; for (const k of Object.keys(o)) { const v = o[k]; if (typeof v === 'string' && v.startsWith('ddimg:') && mem.has(v)) { o[k] = mem.get(v); n++; } else if (v && typeof v === 'object') n += IMG.fill(v); } return n; },
    late: null,
    // drop stored photos no saved chat, project or sticker uses any more
    sweep() { if (!db) return; let all = ''; try { for (let i = 0; i < localStorage.length; i++) all += localStorage.getItem(localStorage.key(i)) || ''; } catch { return; }
      const st0 = db.transaction('img', 'readwrite').objectStore('img'); for (const k of [...known]) if (!all.includes(k)) { st0.delete(k); known.delete(k); mem.delete(k); } },
  };
})();
let LS_WARNED = 0;
const LS = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v, (_, x) => IMG.unpack(x)) : d; } catch { return d; } },
  set(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v, (_, x) => IMG.pack(x))); return true; }
    catch { if (!LS_WARNED++) toast(tr('Couldn’t save on this device: browser storage is full. Downloads still work. Delete old projects to free space.')); return false; }
  },
};
/* move photos out of chats saved before this change, then clear unused ones */
IMG.late = () => { try { const n = IMG.fill(st) + (typeof docs !== 'undefined' ? IMG.fill(docs) : 0); if (n) { renderAll(); preview(); } } catch {} };
IMG.ready.then((ok) => { if (!ok) return; setTimeout(() => {
  for (const k of ['cs_docs', 'cs_state_v1', 'cs_projects', 'cs_stickers', 'cs_chars', 'cs_import']) { let raw = null; try { raw = localStorage.getItem(k); } catch {} if (raw && raw.includes('"data:image')) LS.set(k, LS.get(k, null)); }
  setTimeout(() => IMG.sweep(), 4000);
}, 1200); });

const caretOn = (f) => f.caret != null ? !!f.caret : Math.floor((f.t || 0) / 450) % 2 === 0;
const caretC = (s, c) => ({ whatsapp: '#25D366', imessage: '#0A84FF', telegram: '#3E88F7' })[PB(s)] || c.send || c.accent;
function callHit(ctx, n, x, y) { if (n === 'phone' || n === 'video' || n === 'videoF' || n === 'phoneF') hitAdd(ctx, 'call', /video/.test(n) ? 'video' : 'voice', x - 21, y - 22, 42, 44); }
/* online / last seen wording per app */
const isOnlineSub = (t) => /^(online|active now|en línea)$/i.test(String(t || '').trim());
function statusPresets(s) {
  const lt = [...s.messages].reverse().find((m) => m.from !== 'me')?.time || '9:12';
  switch (PB(s)) {
    case 'instagram': case 'messenger': return ['Active now', 'Active 5m ago', 'Active 1h ago', 'Active yesterday', ''];
    case 'telegram': return ['online', 'last seen just now', 'last seen at ' + lt, 'last seen recently', 'last seen within a week'];
    case 'imessage': return ['', 'iMessage', 'Text Message'];
    default: return uiLang === 'es' ? ['en línea', 'últ. vez hoy a las ' + lt, 'últ. vez ayer a las ' + lt, 'últ. vez recientemente', ''] : ['online', 'last seen today at ' + lt, 'last seen yesterday at ' + lt, 'last seen recently', ''];
  }
}
function onlineWord(s) { return ['instagram', 'messenger'].includes(PB(s)) ? 'Active now' : 'online'; }
/* ───────────────────────── chat layout ───────────────────────── */
function toonPanel() {
  if (st.group) return '';
  const o = toonOf(st), sw = (k, list) => '<div class="toon-sw">' + list.map((v) => '<button type="button" data-act="toon" data-k="' + k + '" data-v="' + v + '" class="' + (o[k] === v ? 'on' : '') + '" style="--c:' + v + '" aria-label="' + k + ' ' + v + '"></button>').join('') + '</div>';
  const open = ui.toonOpen;
  let h = '<div class="toon"><button type="button" class="toon-head" data-act="toon-open" aria-expanded="' + !!open + '"><span class="toon-mini">' + (toonActive(st) ? '<img src="' + st.avatar + '" alt="">' : '🙂') + '</span><b>Cartoon avatar</b><small>' + (toonActive(st) ? 'In use for the contact' : 'Make a simple illustrated face') + '</small><i>' + (open ? '−' : '+') + '</i></button>';
  if (open) {
    h += '<div class="toon-body"><canvas class="toon-pv" width="160" height="160" aria-label="Cartoon avatar preview"></canvas><div class="toon-opts">'
      + '<span>Skin</span>' + sw('skin', TOON.skin) + '<span>Hair</span><div class="toon-hair">' + TOON.hair.map(([k, l]) => '<button type="button" data-act="toon" data-k="hair" data-v="' + k + '" class="' + (o.hair === k ? 'on' : '') + '">' + l + '</button>').join('') + '</div>'
      + '<span>Hair colour</span>' + sw('hairC', TOON.hairC) + '<span>Top</span>' + sw('top', TOON.top)
      + ['mood', 'beard', 'glasses', 'hat', 'outfit'].map((key) => '<span>' + { mood: 'Expression', beard: 'Facial hair', glasses: 'Glasses', hat: 'Hat', outfit: 'Outfit' }[key] + '</span><div class="toon-hair">' + TOON[key].map(([k, l]) => '<button type="button" data-act="toon" data-k="' + key + '" data-v="' + k + '" class="' + ((key === 'glasses' ? (o.glasses === '1' || o.glasses === true ? 'round' : o.glasses || '') : o[key]) === k ? 'on' : '') + '">' + l + '</button>').join('') + '</div>').join('')
      + (o.hat && o.hat !== 'none' ? '<span>Hat colour</span>' + sw('hatC', TOON.hatC) : '') + '</div>'
      + '<div class="toon-go"><button type="button" class="btn btn-primary btn-sm" data-act="toon-use" data-v="contact">Use for ' + esc(st.title || 'contact') + '</button><button type="button" class="btn btn-sm" data-act="toon-use" data-v="me">Use for me</button>' + (toonActive(st) ? '<button type="button" class="link" data-act="toon-off">Remove</button>' : '') + '</div></div>';
  }
  return h + '</div>';
}
function toonPaint() { const pv = root.querySelector('.toon-pv'); if (!pv) return; const g = pv.getContext('2d'); g.clearRect(0, 0, 160, 160); g.fillStyle = '#E9E5FB'; g.beginPath(); g.arc(80, 80, 80, 0, 7); g.fill(); g.save(); g.beginPath(); g.arc(80, 80, 80, 0, 7); g.clip(); drawToon(g, toonOf(st), 0, 8, 160); g.restore(); }
function toonApply() { if (toonActive(st) || st.toonOn) { const u = toonURL(toonOf(st)); st.avatar = u; st.toonOn = true; st.toonLen = u.length; } if (st.toonMe && st.meAvatar && st.meAvatar.length === st.toonMeLen) { st.meAvatar = toonURL(toonOf(st)); st.toonMeLen = st.meAvatar.length; } }
function tgRow() {
  if (PB(st) !== 'telegram' || st.group) return '';
  return '<div class="chk-row">' + fC('tgChannel', 'Channel (views on posts, Mute bar)', !!st.tgChannel) + '</div>' + (st.tgChannel ? '<div class="row2">' + fT('tgSubs', 'Subscribers', st.tgSubs ?? '12,480', 'e.g. 12,480') + '<div class="chk-row" style="align-self:end">' + fC('tgMuted', 'Muted (shows Unmute)', !!st.tgMuted) + '</div></div><p class="hint">Each post shows a view count; set one per message under “More”, or leave it to pick one.</p>' : '');
}
function tapRow() { return PB(st) === 'imessage' ? '<div class="chk-row">' + fC('tapClassic', 'Classic tapback icons (♥ 👍 HA HA !! ?)', !!st.tapClassic) + '</div>' : ''; }
function xRow() {
  if (st.platform !== 'xdm' || st.group) return '';
  return '<div class="row2">' + fT('joined', 'Joined (intro)', st.joined ?? 'March 2021', 'e.g. March 2021') + fT('followers', 'Followers (intro)', st.followers ?? '1,204', 'e.g. 1,204') + '</div><div class="row2">' + fT('xBell', 'Notifications badge', st.xBell ?? '6', 'blank = none') + fT('xPeople', 'Middle tab badge', st.xPeople ?? '1', 'blank = none') + '</div><div class="chk-row">' + fC('xTabs', 'Bottom tab bar', st.xTabs !== false) + fC('xHomeDot', 'Blue dot on Home', st.xHomeDot !== false) + '</div>';
}
function streakRow() {
  if (st.platform !== 'snapchat' || st.group) return '';
  return '<div class="row2">' + fT('streak', 'Streak 🔥', st.streak || '', 'e.g. 128 (blank = none)') + '<div class="chk-row" style="align-self:end">' + fC('streakEnd', 'About to end ⌛', !!st.streakEnd) + '</div></div>';
}
function statusChips() {
  return '<div class="sub-chips" role="group" aria-label="Quick status">' + statusPresets(st).map((v) => '<button type="button" data-act="sub-preset" data-v="' + esc(v) + '" class="' + (st.subtitle === v ? 'on' : '') + '">' + (v ? esc(v) : 'Hidden') + '</button>').join('') + '</div>';
}
function receiptText(s, m) {
  if (PB(s) === 'imessage') return m.status === 'read' ? `Read ${m.time || ''}`.trim() : m.status === 'delivered' ? 'Delivered' : '';
  return m.status === 'read' ? 'Seen' : '';
}
// The quoted message shown inside a reply.
// Instagram: "You replied to yourself" label, then the quoted photo or message, faded, beside a bar.
function igQuote(ctx, s, it, T, c, grad) {
  const q = it.m.quote, o = it.oq, mine = it.mine, first = (n) => (n || '').split(' ')[0];
  const lab = mine ? (q.mine ? 'You replied to yourself' : 'You replied to ' + first(q.who)) : (q.mine ? 'Replied to you' : 'Replied to themselves');
  const edge = mine ? W - T.side : it.bx, barX = mine ? edge - 3.5 : edge, qx = mine ? barX - 10 - o.w : barX + 3.5 + 10, qy = o.y + 22;
  txt(ctx, fit(`12.5px ${FONT}`, lab, W - 80), mine ? qx + o.w - 10 : qx + 10, o.y + 10, `12.5px ${FONT}`, c.meta || c.sub, mine ? 'right' : 'left');
  ctx.fillStyle = s.dark ? '#3A3B3F' : '#DBDBDB'; rr(ctx, barX, qy, 3.5, o.h, 1.75); ctx.fill();
  ctx.save(); ctx.globalAlpha = q.img ? 0.85 : s.dark ? 0.62 : 0.55;
  if (q.img) pic(ctx, q.img, qx, qy, o.w, o.h, 18, PASTEL[hash(it.m.id) % PASTEL.length]);
  else {
    const fs = T.fs, lh = Math.round(fs * (T.lhK || 1.3));
    ctx.fillStyle = q.mine ? (typeof grad === 'object' && grad ? grad : c.out) : c.in; rr(ctx, qx, qy, o.w, o.h, Math.min(T.radius, o.h / 2)); ctx.fill();
    o.lines.forEach((l, k) => txt(ctx, l, qx + T.px, qy + T.py + (k + 0.5) * lh, `${fs}px ${FONT}`, q.mine ? c.outText : c.inText));
  }
  ctx.restore();
}
// Instagram: photos sent together sit in a small fanned stack, the first one on top
function drawStack(ctx, s, it, m) {
  const w = it.imgW, h = it.imgH, cx = it.bx + it.bw / 2 + (it.mine ? -4 : 4), cy = it.by + it.bh / 2 + 8;
  const back = m.stack.slice(1, 4), pose = [[4.5, 10, -16], [-5, -12, -10], [2, 4, -24]];
  const card = (src, deg, dx, dy, k) => {
    ctx.save(); ctx.translate(cx + dx, cy + dy); ctx.rotate((deg * Math.PI) / 180);
    ctx.shadowColor = s.dark ? 'rgba(0,0,0,.55)' : 'rgba(0,0,0,.18)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 3;
    ctx.fillStyle = s.dark ? '#26262A' : '#FFFFFF'; rr(ctx, -w / 2, -h / 2, w, h, 20); ctx.fill(); ctx.shadowColor = 'transparent';
    pic(ctx, src, -w / 2, -h / 2, w, h, 20, PASTEL[(hash(m.id) + k) % PASTEL.length]);
    ctx.strokeStyle = s.dark ? 'rgba(255,255,255,.10)' : 'rgba(0,0,0,.06)'; ctx.lineWidth = 1; rr(ctx, -w / 2 + 0.5, -h / 2 + 0.5, w - 1, h - 1, 19.5); ctx.stroke();
    ctx.restore();
  };
  for (let k = back.length - 1; k >= 0; k--) { const [d, x, y] = pose[k]; card(back[k], it.mine ? d : -d, it.mine ? x : -x, y, k + 1); }
  card(m.stack[0], it.mine ? -2 : 2, 0, 0, 0);
}
function quoteOf(s, id) {
  const q = s.messages.find((x) => x.id === id); if (!q || q.type === 'date') return null;
  const p = person(s, q), mine = q.from === 'me';
  const snip = q.type === 'text' ? cleanText(q.text) : q.type === 'image' ? (q.viewOnce ? '① Photo' : `📷 ${cleanText(q.text) || 'Photo'}`) : q.type === 'sticker' ? '🙂 Sticker' : q.type === 'voice' ? `🎤 Voice message (${q.dur || '0:12'})` : q.type === 'poll' ? '📊 ' + (q.text || 'Poll') : q.type === 'location' ? '📍 ' + (q.text || 'Location') : q.type === 'file' ? '📄 ' + (q.text || 'Document') : q.type === 'contact' ? '👤 ' + (q.text || 'Contact') : q.type === 'link' ? cleanText(q.text || q.ltitle || 'Link') : `📞 ${CALLS[q.call] || 'Call'}`;
  return { name: mine ? 'You' : p.name, color: mine ? null : p.color, snip: snip.replace(/\s+/g, ' '), mine, type: q.type, img: q.type === 'image' && !q.viewOnce ? q.img : '', text: q.type === 'text' ? cleanText(q.text) : '', who: p.name };
}
function chatLayout(s, n) {
  const T = TH(s);
  const sh = s.show || {};
  const msgs = s.messages.slice(0, n).filter((m) => sh.dates !== false || m.type !== 'date')
    .map((m) => {
      let time = m.type === 'date' ? m.time : (sh.times === false ? '' : dispTime(s, m.time));
      if (m.edited && T.timeInside && m.type !== 'date') time = `${PB(s) === 'telegram' ? 'edited' : 'Edited'}${time ? ' ' + time : ''}`;
      if (tgCh(s) && m.type !== 'date' && m.from !== 'me' && !m.hideTime) time = '👁 ' + (m.views || kNum(800 + (hash(String(m.id || m.text)) % 9000))) + '  ' + time;
      if (m.hideTime) time = '';
      const clean = m.text ? cleanText(m.text) : m.text, fm = m.type === 'text' && s.richText !== false ? parseFmt(clean) : null;
      if (m.deleted) { const nm = m.from === 'me' ? 'You' : (s.group ? person(s, m).name : s.title); const un = ['instagram', 'messenger', 'imessage', 'threadsdm', 'xdm'].includes(PB(s));
        if (un) return { ...m, type: 'date', text: nm + ' unsent a message', fm: null, fx: '', time: '', quote: null, reaction: '' };
        return { ...m, type: 'text', text: '⊘ ' + (m.from === 'me' ? 'You deleted this message' : 'This message was deleted'), fm: null, fx: '', time, quote: null, reaction: '', deleted: true }; }
      if (m.type === 'snap' && !T.snap) return { ...m, type: 'text', text: '📸 ' + snapLabel(m), fm: null, fx: '', time, quote: null };
      return { ...m, text: fm ? fm.plain : clean, fm, fx: m.type === 'text' ? fxOf(m.text) : '', time, quote: m.replyTo ? quoteOf(s, m.replyTo) : null };
    });
  return T.flat ? flatLayout(s, msgs) : bubbleLayout(s, T.photoStack && s.igStack !== false ? stackPhotos(msgs) : msgs, T);
}
const stackable = (m) => m && m.type === 'image' && m.img && !m.viewOnce && !m.text && !m.quote && !m.deleted;
function stackPhotos(msgs) {
  const out = [];
  for (let i = 0; i < msgs.length; i++) {
    const m = msgs[i]; if (!stackable(m)) { out.push(m); continue; }
    let j = i; while (j + 1 < msgs.length && stackable(msgs[j + 1]) && msgs[j + 1].from === m.from && (m.from === 'me' || msgs[j + 1].pid === m.pid)) j++;
    if (j === i) { out.push(m); continue; }
    const run = msgs.slice(i, j + 1), last = run[run.length - 1];
    out.push({ ...last, id: m.id, stack: run.map((x) => x.img), reaction: run.map((x) => x.reaction).filter(Boolean).pop() || '' }); i = j;
  }
  return out;
}
function bubbleLayout(s, msgs, T) {
  const items = [];
  const fs = T.fs, lh = Math.round(fs * (T.lhK || 1.3)), px = T.px, py = T.py;
  const avSpace = T.avatarIn ? 36 : T.avTop ? T.avTop + 8 : 0, avMe = T.avMe ? T.avTop + 8 : 0;
  const maxB = Math.round((W - avSpace - avMe - (T.timeOut ? 52 : 0)) * T.maxW + (T.timeOut ? 30 : 0));
  const same = (a, b) => a && b && a.type !== 'date' && b.type !== 'date' && a.from === b.from && (a.from === 'me' || !s.group || a.pid === b.pid) && !(T.quoteOut && b.quote);
  let lastMe = -1;
  msgs.forEach((m, i) => { if (m.from === 'me' && m.type !== 'date') lastMe = i; });
  let y = 10, intro = null;
  if (T.intro === 'ig' && !s.group && s.profileCard !== false) { intro = { y: 14 }; y += 250; }
  if (T.intro === 'x' && !s.group && s.profileCard !== false) { intro = { y: 4 }; y += 144; }
  msgs.forEach((m, i) => {
    const prev = msgs[i - 1], next = msgs[i + 1];
    const it = { m, mine: m.from === 'me', first: !same(prev, m), last: !same(m, next) };
    if (m.type === 'date' && m.notice) { mctx.font = `12.5px ${FONT}`; it.nl = wrap(m.text || '', W - 96); it.bw = Math.max(...it.nl.map((l) => measure(`12.5px ${FONT}`, l))) + 24; it.bh = it.nl.length * 16.5 + 12; y += i ? 12 : 4; it.by = y; it.bx = (W - it.bw) / 2; y += it.bh + 8; items.push(it); return; }
    if (m.type === 'date') {
      it.bw = measure(`600 12.5px ${FONT}`, m.text || 'Today') + 20; it.bh = T.datePill ? 24 : 16;
      y += i ? 12 : 4; it.by = y; it.bx = (W - it.bw) / 2; y += it.bh + 8;
      items.push(it); return;
    }
    y += it.first ? (i ? T.groupGap : 0) : T.gap;
    it.top = y;
    const grpName = (s.group || T.nameAlways) && !it.mine && it.first;
    if (grpName && !T.nameInside) { it.nameAbove = true; y += 17; }
    if (T.reactTop && m.reaction) y += 12;
    const maxText = maxB - px * 2;
    const metaW = T.timeInside ? measure(`${T.metaFs || 11}px ${FONT}`, m.time) + (it.mine && T.ticks ? 19 : 0) + 10 : 0;
    let nameW = 0, nameH = 0;
    if (grpName && T.nameInside) { it.nameInside = true; nameW = measure(`600 13px ${FONT}`, person(s, m).name) + 4; nameH = 18; }
    if (m.fwd && m.type !== 'sticker') { it.fwdTop = nameH; nameH += 19; nameW = Math.max(nameW, measure(`italic 13px ${FONT}`, FWD(m)) + 20); }
    if (T.quoteOut && m.quote) {
      const q = m.quote, oq = { y };
      if (q.img) { const im = getImg(q.img); let tw = 150, th = im ? (tw * im.naturalHeight) / im.naturalWidth : 112; if (th > 150) { tw = Math.max(80, tw * 150 / th); th = 150; } oq.w = Math.round(tw); oq.h = Math.round(clamp(th, 80, 150)); }
      else { mctx.font = `${fs}px ${FONT}`; oq.lines = wrap(q.text || q.snip || ' ', Math.round(maxB * 0.82) - px * 2).slice(0, 3); if (q.text && wrap(q.text, Math.round(maxB * 0.82) - px * 2).length > 3) oq.lines[2] = fit(`${fs}px ${FONT}`, oq.lines[2] + '…', Math.round(maxB * 0.82) - px * 2); oq.w = Math.ceil(Math.max(...oq.lines.map((l) => mctx.measureText(l).width))) + px * 2; oq.h = oq.lines.length * lh + py * 2; }
      it.oq = oq; y = oq.y + 22 + oq.h + 6;
    } else if (m.quote && m.type !== 'sticker' && !(m.type === 'text' && T.jumbo && isJumbo(m.text))) {
      it.qTop = nameH; it.qh = 52; nameH += it.qh;
      nameW = Math.max(nameW, Math.min(maxB - px * 2, Math.max(measure(`600 13px ${FONT}`, m.quote.name), measure(`13px ${FONT}`, m.quote.snip)) + 26));
    }
    let bw = 0, bh = 0;
    if (m.type === 'text') {
      if (T.jumbo && isJumbo(m.text)) {
        it.jumbo = true; it.bubbleless = true; bw = Math.max(48, measure(`46px ${FONT}`, m.text.trim()) + 4); bh = 56 + (T.timeInside ? 16 : 0);
      } else {
        mctx.font = `${fs}px ${FONT}`;
        it.lines = wrap(m.text || ' ', maxText);
        if (m.fm) it.offs = fmtOffsets(m.text, it.lines);
        const widths = it.lines.map((l, k) => m.fm ? fmtWidth(m.fm, l, it.offs[k], fs) : mctx.measureText(l).width);
        let tw = Math.max(...widths);
        bh = it.lines.length * lh + py * 2;
        if (T.timeInside) {
          const lw = widths[widths.length - 1];
          if (lw + metaW <= maxText && !RTL.test(m.text)) tw = Math.max(tw, lw + metaW); else { bh += 15; tw = Math.max(tw, metaW); }
        }
        bw = Math.ceil(Math.max(tw, nameW)) + px * 2; bh += nameH;
      }
    } else if (m.type === 'image' && m.viewOnce) {
      it.viewOnce = true; bw = Math.max(Math.ceil(nameW) + px * 2, 112 + metaW); bh = 42 + nameH;
    } else if (m.type === 'image' && m.stack) {
      const im = getImg(m.stack[0]); const cw = 196; let chh = im ? (cw * im.naturalHeight) / im.naturalWidth : 262; chh = clamp(chh, 200, 280);
      it.imgW = cw; it.imgH = chh; it.bubbleless = true; it.pad = 0; bw = cw + 44; bh = chh + 40;
    } else if (m.type === 'image') {
      const im = getImg(m.img);
      const pad = T.imgPad, iw = Math.min(T.imgW, maxB);
      let ih = im ? (iw * im.naturalHeight) / im.naturalWidth : iw * 0.75;
      ih = clamp(ih, 120, 340);
      it.imgW = iw; it.imgH = ih; it.pad = Math.max(pad, it.qh ? 4 : 0);
      bw = iw + it.pad * 2; bh = ih + it.pad * 2 + nameH;
      if (m.text) { mctx.font = `${fs}px ${FONT}`; it.capLines = wrap(m.text, iw - px * 2); bh += it.capLines.length * lh + py * 2 - pad + (T.timeInside ? 12 : 0); }
      if (!it.pad && !m.text) it.bubbleless = true;
    } else if (m.type === 'sticker') {
      it.bubbleless = true; bw = 130; bh = 130 + (T.timeInside ? 18 : 0);
    } else if (m.type === 'voice') {
      bw = Math.max(Math.min(250, maxB), Math.ceil(nameW) + px * 2); bh = 46 + nameH + (T.timeInside ? 12 : 0);
    } else if (m.type === 'call') {
      bw = Math.max(Math.min(PB(s) === 'whatsapp' ? 250 : 236, maxB), Math.ceil(nameW) + px * 2); bh = 58 + nameH;
    } else if (CARD_T.has(m.type)) {
      bw = Math.max(Math.min(m.type === 'poll' ? 272 : m.type === 'link' ? 280 : 252, maxB), Math.ceil(nameW) + px * 2); bh = cardH(s, m, bw, fs) + nameH + (T.timeInside ? 14 : 0);
    }
    if (m.story && m.type === 'text') { it.storyY = y; y += 158; }
    if (m.prev && m.showPrev && m.type === 'text') { mctx.font = `${fs}px ${FONT}`; it.prevLines = wrap(m.prev, maxText); it.prevY = y; y += it.prevLines.length * lh + py * 2 + 6; }
    it.bw = bw; it.bh = bh;
    it.bx = it.mine ? W - T.side - avMe - bw : T.side + avSpace;
    if (T.avTop && it.first && (!it.mine || T.avMe)) it.avTop = true;
    it.by = y; y += bh;
    if (m.reaction && !T.reactTop) y += 16;
    if (m.edited && !T.timeInside && m.type !== 'date') { it.editedY = y + 9; y += 17; }
    if (it.mine && T.receipt && i === lastMe && i === msgs.length - 1) { it.receipt = receiptText(s, m); if (it.receipt) y += 18; }
    it.avatar = T.avatarIn && !it.mine && it.last;
    if (it.avTop && y < it.top + T.avTop) y = it.top + T.avTop;
    items.push(it);
  });
  return { items, total: y + 8, intro };
}
function flatLayout(s, msgs) {
  const items = []; let y = 6, intro = null;
  if (TH(s).intro === 'ig' ? !s.group && s.profileCard !== false : TH(s).intro && !s.group) { intro = { y: 18 }; y += TH(s).intro === 'ig' ? 250 : 176; }
  const tx = TH(s).snap ? 20 : 72, maxT = W - tx - 14;
  msgs.forEach((m, i) => {
    const prev = msgs[i - 1];
    const it = { m, mine: m.from === 'me' };
    if (m.type === 'date' && m.notice) { mctx.font = `12.5px ${FONT}`; it.date = true; it.nl = wrap(m.text || '', W - 80); y += 12; it.by = y; y += it.nl.length * 16.5 + 12; items.push(it); return; }
    if (m.type === 'date') { it.date = true; y += 12; it.by = y; y += 26; items.push(it); return; }
    const same = prev && prev.type !== 'date' && prev.from === m.from && (m.from === 'me' || !s.group || prev.pid === m.pid) && !m.quote;
    it.first = !same;
    if (m.quote) { y += 12; it.replyY = y; y += 8; }
    if (it.first) { y += m.quote ? 6 : 14; it.headY = y; y += 22; } else y += 2;
    mctx.font = `15px ${FONT}`;
    if (m.type === 'text') { it.lines = wrap((m.text || ' ') + (m.edited ? ' \u2063(edited)' : ''), maxT); if (m.fm) it.offs = fmtOffsets(m.text, it.lines); it.by = y; y += it.lines.length * 20; }
    else if (m.type === 'image') {
      const im = getImg(m.img); const iw = Math.min(260, maxT);
      let ih = im ? (iw * im.naturalHeight) / im.naturalWidth : iw * 0.75; ih = clamp(ih, 100, 320);
      it.imgW = iw; it.imgH = ih; it.by = y + 4; y += ih + 8;
      if (m.saved && TH(s).snap) { it.savedY = y + 6; y += 26; }
      if (m.text) { it.capLines = wrap(m.text, maxT); it.capY = y; y += it.capLines.length * 20; }
    } else if (m.type === 'sticker') { it.by = y + 2; y += 128; }
    else if (m.type === 'snap') { it.by = y + 4; y += 54; }
    else if (CARD_T.has(m.type)) { it.by = y + 4; it.fh = cardH(s, m, 260, 15); y += it.fh + 8; }
    else { it.by = y + 4; y += 56; }
    if (m.reaction) { it.reactY = y + 4; y += 30; }
    if (m.thread) { it.threadY = y + 4; y += 30; }
    items.push(it);
  });
  return { items, total: y + 10, intro };
}

/* ───────────────────────── chat drawing ───────────────────────── */
function screenH(s, long) {
  if (!long) return H;
  const T = TH(s); const L = chatLayout(s, s.messages.length);
  return Math.max(H, Math.ceil(SB + T.headerH + L.total + T.inputH + HOME + 6));
}
const bareH = (s) => Math.max(120, Math.ceil(chatLayout(s, s.messages.length).total + 10));
const DOODLE = {};
function doodleTile(col) {
  if (DOODLE[col]) return DOODLE[col];
  const k = 2, S = 300, cv = document.createElement('canvas'); cv.width = cv.height = S * k;
  const g = cv.getContext('2d'); g.scale(k, k); g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 1.15; g.lineCap = 'round'; g.lineJoin = 'round';
  const C = (x, y, r) => { g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); };
  const R = (x, y, w, h, r) => { g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
  const L = (...p) => { g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); };
  const shapes = [
    () => { g.moveTo(0, 5); g.bezierCurveTo(-9, -2, -5, -10, 0, -4); g.bezierCurveTo(5, -10, 9, -2, 0, 5); },                      // heart
    () => { for (let i = 0; i < 5; i++) { const q = i * 1.2566 - 1.5708, w = q + 0.6283; g.lineTo(Math.cos(q) * 8, Math.sin(q) * 8); g.lineTo(Math.cos(w) * 3.4, Math.sin(w) * 3.4); } g.closePath(); }, // star
    () => { C(0, 0, 8); C(-3, -2, 0.6); C(3, -2, 0.6); g.moveTo(-4, 2); g.quadraticCurveTo(0, 6, 4, 2); },                          // smiley
    () => { R(-9, -7, 18, 12, 4); L(-3, 5, -6, 9, 0, 5); },                                                                         // chat bubble
    () => { L(-2, 6, -2, -7, 7, -9, 7, 4); C(-4.5, 6, 2.5); C(4.5, 4, 2.5); },                                                       // music note
    () => { g.moveTo(-9, 4); g.quadraticCurveTo(-11, -3, -4, -3); g.quadraticCurveTo(-1, -9, 5, -5); g.quadraticCurveTo(11, -5, 10, 1); g.quadraticCurveTo(11, 4, 6, 4); g.lineTo(-9, 4); }, // cloud
    () => { C(0, 0, 3.5); for (let i = 0; i < 8; i++) { const q = i * 0.785; g.moveTo(Math.cos(q) * 6, Math.sin(q) * 6); g.lineTo(Math.cos(q) * 9, Math.sin(q) * 9); } }, // sun
    () => { R(-9, -6, 18, 12, 2); L(-9, -6, 0, 1, 9, -6); },                                                                        // envelope
    () => { C(0, 2, 6); g.moveTo(0, -4); g.quadraticCurveTo(2, -9, 6, -8); },                                                        // apple / cherry
    () => { L(-7, -3, 7, -3, 5, 8, -5, 8); g.closePath(); g.moveTo(7, -1); g.quadraticCurveTo(11, 0, 9, 4); g.lineTo(6, 4); },        // cup
    () => { g.moveTo(-9, 0); g.quadraticCurveTo(-4.5, -7, 0, 0); g.quadraticCurveTo(4.5, 7, 9, 0); },                                // wave
    () => { R(-10, -7, 20, 14, 3); C(0, 0, 4); R(3, -10, 5, 3, 1); },                                                                 // camera
    () => { C(0, -2, 6); L(-3, 4, -3, 8, 3, 8, 3, 4); L(-2, 10, 2, 10); },                                                            // light bulb
    () => { g.moveTo(-10, 0); g.quadraticCurveTo(0, -12, 10, 0); g.lineTo(-10, 0); L(0, 0, 0, 9); g.moveTo(0, 9); g.quadraticCurveTo(0, 11, -2.5, 10); }, // umbrella
    () => { L(-7, 6, -7, -2, -4, -8, -1, -3, 1, -3, 4, -8, 7, -2, 7, 6); g.closePath(); C(-3, 1, 0.6); C(3, 1, 0.6); L(-1, 3.5, 1, 3.5); }, // cat face
    () => { R(-10, -5, 20, 10, 5); C(-5, 0, 1.5); L(4, -2, 4, 2); L(2, 0, 6, 0); },                                                   // game pad
    () => { L(-8, 8, 6, -6, 8, -4, -6, 10, -9, 10, -8, 8); L(5, -5, 7, -3); },                                                         // pencil
    () => { R(-8, -3, 16, 11, 1); R(-9, -7, 18, 4, 1); L(0, -7, 0, 8); g.moveTo(0, -7); g.quadraticCurveTo(-6, -12, -3, -7); g.moveTo(0, -7); g.quadraticCurveTo(6, -12, 3, -7); }, // gift
    () => { g.moveTo(0, 4); g.bezierCurveTo(-8, 2, -7, -10, 0, -10); g.bezierCurveTo(7, -10, 8, 2, 0, 4); g.moveTo(0, 4); g.quadraticCurveTo(-2, 8, 1, 11); }, // balloon
    () => { g.moveTo(-8, 8); g.quadraticCurveTo(-8, -8, 8, -8); g.quadraticCurveTo(8, 8, -8, 8); L(-8, 8, 4, -4); },                 // leaf
    () => { for (let i = 0; i < 5; i++) { const q = i * 1.2566; C(Math.cos(q) * 4.5, Math.sin(q) * 4.5, 3); } C(0, 0, 1.5); },     // flower
    () => { L(-9, 5, -9, -5, -4, 0, 0, -8, 4, 0, 9, -5, 9, 5); g.closePath(); },                                                      // crown
    () => { R(-3, -9, 6, 18, 3); L(-3, 0, -7, 0, -7, -5); L(3, 2, 7, 2, 7, -3); },                                                     // cactus
    () => { g.moveTo(0, -10); g.quadraticCurveTo(7, -4, 5, 6); L(5, 6, -5, 6); g.quadraticCurveTo(-7, -4, 0, -10); C(0, -2, 2); L(-5, 6, -8, 10, -3, 8); L(5, 6, 8, 10, 3, 8); }, // rocket
    () => { L(-8, -8, 8, -8, 8, 8, -8, 8); g.closePath(); L(-8, -3, 8, -3); L(-3, -8, -3, 8); L(3, -8, 3, 8); },                       // grid / calendar
    () => { C(0, 0, 8); L(0, -5, 0, 0, 4, 2); },                                                                                       // clock
    () => { L(-8, 2, -3, 7, 8, -6); },                                                                                                 // tick
    () => { C(0, 0, 1.6); },                                                                                                           // dot
    () => { L(-5, -9, 2, -1, -3, -1, 4, 9); },                                                                                         // zap
    () => { R(-6, -9, 12, 18, 3); L(-2, 6, 2, 6); },                                                                                    // phone
    () => { C(-4, 0, 4); C(4, 0, 4); L(-8, 0, -11, -1); L(8, 0, 11, -1); },                                                             // glasses
    () => { g.moveTo(-9, 3); g.quadraticCurveTo(-9, -7, 0, -7); g.quadraticCurveTo(9, -7, 9, 3); L(-10, 3, 10, 3); L(-6, 3, -6, 7, 6, 7, 6, 3); }, // burger / bun
  ];
  let seed = 11; const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const N = 25, step = S / N;
  for (let row = 0; row < N; row++) for (let colI = 0; colI < N; colI++) {
    const x = colI * step + step / 2 + (row % 2 ? step / 2 : 0) + (rnd() - 0.5) * step * 0.35, y = row * step + step / 2 + (rnd() - 0.5) * step * 0.35;
    const fn = shapes[Math.floor(rnd() * shapes.length)], sc = 0.36 + rnd() * 0.2, rot = (rnd() - 0.5) * 1.4;
    for (const dx of [0, -S, S]) for (const dy of [0, -S, S]) { g.save(); g.translate(x + dx, y + dy); g.rotate(rot); g.scale(sc, sc); g.lineWidth = 0.85 / sc; g.beginPath(); fn(); g.stroke(); g.restore(); }
  }
  for (let i = 0; i < 110; i++) { const x = rnd() * S, y = rnd() * S, kind = rnd(); for (const dx of [0, -S, S]) for (const dy of [0, -S, S]) { g.beginPath(); if (kind < 0.5) g.arc(x + dx, y + dy, 1.1, 0, 7); else if (kind < 0.8) { g.arc(x + dx, y + dy, 2.4, 0, 7); } else { g.moveTo(x + dx - 2.5, y + dy); g.lineTo(x + dx + 2.5, y + dy); g.moveTo(x + dx, y + dy - 2.5); g.lineTo(x + dx, y + dy + 2.5); } kind < 0.5 ? g.fill() : g.stroke(); } }
  return (DOODLE[col] = cv);
}
let CHAT_MAX = 0;
const SWIPE = { id: '', dx: 0 };
function swipeHint(ctx, it, d, c, s) {
  const a = Math.min(1, d / 46), y = (it.by != null && it.bh != null) ? it.by + it.bh / 2 : (it.top ?? it.y ?? 0) + 16, x = Math.max(18, (it.bx ?? 30) - 22 + d * 0.35);
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = s.dark ? 'rgba(255,255,255,.16)' : 'rgba(0,0,0,.08)'; ctx.beginPath(); ctx.arc(x, y, 14 * (0.7 + 0.3 * a), 0, 7); ctx.fill();
  ctx.strokeStyle = s.dark ? '#FFFFFF' : '#3A3A3C'; ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(x - 1, y - 6); ctx.lineTo(x - 6, y - 1.5); ctx.lineTo(x - 1, y + 3); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - 6, y - 1.5); ctx.lineTo(x + 1, y - 1.5); ctx.quadraticCurveTo(x + 6, y - 1.5, x + 6, y + 5); ctx.stroke(); ctx.restore();
}
const tgCh = (s) => PB(s) === 'telegram' && !!s.tgChannel && !s.group;
const kNum = (n) => n >= 1e6 ? (n / 1e6).toFixed(1).replace(/\.0$/, '') + 'M' : n >= 1e3 ? (n / 1e3).toFixed(1).replace(/\.0$/, '') + 'K' : String(n);
const SCN = { key: null, notif: null, call: null };
function sceneStates(s) {
  if (SCN.key === s && SCN.len === s.messages.length && SCN.title === s.title) return SCN;
  const m = s.messages.find((q) => q.from !== 'me' && q.type !== 'date');
  const L = JSON.parse(JSON.stringify(s)); delete L.x; L.platform = 'lockscreen'; L.dark = false; const Lx = X(L); L.x.lockscreen = { ...Lx, stocks: false, notifs: m ? [notifFor(s, m)] : [] };
  const C = JSON.parse(JSON.stringify(s)); delete C.x; C.platform = 'callscreen'; C.dark = false; X(C); C.x.callscreen = { ...C.x.callscreen, name: s.title || 'Alex', avatar: s.avatar || '', state: 'incoming', label: 'mobile' };
  Object.assign(SCN, { key: s, len: s.messages.length, title: s.title, notif: L, notif0: { ...L, x: { ...L.x, lockscreen: { ...L.x.lockscreen, notifs: [] } } }, call: C });
  return SCN;
}
function drawScene(ctx, s, sc, f) {
  if (sc.kind === 'chatA') return drawChat0(ctx, s, sc.f);
  if (sc.kind === 'chatB') return drawChat0(ctx, sc.f.sceneState, sc.f);
  const S = sceneStates(s), st2 = sc.kind === 'notif' ? (sc.show ? S.notif : S.notif0) : S.call;
  const hb = HIT; HIT = null; drawPost(ctx, st2); HIT = hb;
  if (sc.kind === 'call') drawTapAt(ctx, s, f.tap);
}
function drawChat(ctx, s, f = {}) {
  if (!f.scene && !f.sceneState && !f.slide) { drawChat0(ctx, s, f); if (f.tap) drawTapAt(ctx, s, f.tap); return; }
  const cur = () => { if (f.scene) drawScene(ctx, s, f.scene, f); else drawChat0(ctx, f.sceneState || s, f); if (f.tap) drawTapAt(ctx, f.sceneState || s, f.tap); };
  if (f.slide) { const e = 1 - Math.pow(1 - clamp(f.slide.p, 0, 1), 3); ctx.save(); ctx.translate(-W * e, 0); drawScene(ctx, s, f.slide.prev, {}); ctx.translate(W, 0); cur(); ctx.restore(); return; }
  cur();
}
function drawTapAt(ctx, s, tap) {
  if (!tap) return; const T = TH(s), p = clamp(tap.p, 0, 1);
  const x = tap.kind === 'answer' ? W - 96 : W - 32, y = tap.kind === 'answer' ? H - 150 : H - HOME - (T.inputH || 56) / 2;
  ctx.save(); ctx.globalAlpha = 0.55 * (1 - p); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, 14 + 20 * p, 0, 7); ctx.fill();
  ctx.globalAlpha = 0.9 * (1 - p * 0.7); ctx.fillStyle = 'rgba(120,120,128,.55)'; ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 15, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore();
}
function drawChat0(ctx, s, f = {}) {
  if (tgCh(s) && !s._tg) s = { ...s, _tg: 1, subtitle: (s.tgSubs ?? '12,480') + ' subscribers', status: '' };
  ANIM_T = f.t != null ? f.t : performance.now();
  const T = TH(s), c = PAL(s), bare = !!f.bare;
  const n = f.n == null ? s.messages.length : f.n;
  const SH = bare ? bareH(s) : f.long ? screenH(s, true) : H;
  const pinM = !bare && s.pinned ? s.messages.find((m) => m.id === s.pinned && m.type !== 'date' && !m.deleted) : null;
  const top = bare ? 0 : SB + T.headerH + (pinM ? 46 : 0), inTop = bare ? SH : SH - HOME - T.inputH;
  if (T.bgGrad && !s.dark) { const g = ctx.createLinearGradient(0, top, W * 0.6, inTop); g.addColorStop(0, T.bgGrad[0]); g.addColorStop(1, T.bgGrad[1]); ctx.fillStyle = g; } else ctx.fillStyle = c.bg;
  ctx.fillRect(0, 0, W, SH);
  const wp = getImg(s.wallpaper);
  if (!wp && T.doodle && !bare && s.doodle !== false) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, SH); ctx.clip(); ctx.fillStyle = ctx.createPattern(doodleTile(s.dark ? T.doodle[1] : T.doodle[0]), 'repeat'); ctx.fillRect(0, 0, W, SH); ctx.restore(); }
  if (wp) { ctx.save(); ctx.beginPath(); ctx.rect(0, top, W, inTop - top); ctx.clip(); cover(ctx, wp, 0, top, W, inTop - top); ctx.restore(); }
  const L = chatLayout(s, n);
  const tb = f.typing && T.typing === 'bubble';
  const total = L.total + (tb ? 48 : 0);
  const areaH = inTop - top;
  const maxUp = Math.max(0, total - areaH), still = f.t == null && !f.long && !bare;
  if (still) CHAT_MAX = maxUp;
  const off = total > areaH ? areaH - total + (still ? clamp(+s.chatScroll || 0, 0, maxUp) : 0) : 0;
  ctx.save(); ctx.beginPath(); ctx.rect(0, top, W, areaH); ctx.clip(); ctx.translate(0, top + off);
  if (HIT) {
    const st0 = (it) => Math.min(...[it.replyY, it.headY, it.top, it.by].filter((v) => v != null));
    L.items.forEach((it, idx) => {
      let x, y, w, h;
      if (T.flat) { const nx = L.items[idx + 1]; y = st0(it) - 4; h = (nx ? st0(nx) - 4 : L.total) - y; x = 6; w = W - 12; }
      else { x = it.bx - 4; y = (it.nameAbove ? it.top : it.by) - 4; w = it.bw + 8; h = it.by + it.bh - y + 4 + (it.m.reaction ? 16 : 0); }
      const y0 = Math.max(y, -off), y1 = Math.min(y + h, areaH - off);
      if (y1 > y0) hitAdd(ctx, it.m.type === 'date' ? 'date' : 'msg', it.m.id, x, y0, w, y1 - y0);
    });
  }
  let grad = null;
  if (T.outGrad && !s.colors?.out) { grad = ctx.createLinearGradient(0, -off, 0, -off + areaH); T.outGrad.forEach((col, i) => grad.addColorStop(i / (T.outGrad.length - 1), col)); }
  L.items.forEach((it, idx) => {
    ctx.save();
    if (SWIPE.id && it.m?.id === SWIPE.id && SWIPE.dx > 0) { const d = Math.min(SWIPE.dx, 72); swipeHint(ctx, it, d, c, s); ctx.translate(d, 0); }
    const fx = it.m?.fx;
    if (fx && idx === L.items.length - 1 && f.t != null) {
      const age = f.appear < 1 ? f.appear * 240 : Math.min(2000, (f.t || 0) - (f.shownAt || 0));
      if (fx === 'shake' && age < 900) ctx.translate(Math.sin(age / 22) * 7 * (1 - age / 900), 0);
      if (fx === 'slam' && f.appear < 1) { const p = ease(f.appear); ctx.globalAlpha = p; const sc = 1.8 - 0.8 * p; ctx.translate(W / 2, it.y || 0); ctx.scale(sc, sc); ctx.translate(-W / 2, -(it.by || 0)); }
      if (fx === 'loud' && f.appear < 1) { const sc = 1 + 0.25 * Math.sin(f.appear * Math.PI); ctx.translate(W / 2, it.y || 0); ctx.scale(sc, sc); ctx.translate(-W / 2, -(it.by || 0)); }
      if (fx === 'gentle' && f.appear < 1) ctx.globalAlpha = 0.3 + 0.7 * f.appear;
    } else if (idx === L.items.length - 1 && f.appear != null && f.appear < 1) { const p = ease(f.appear); ctx.globalAlpha = p; ctx.translate(0, (1 - p) * 16); }
    if (T.flat) (T.snap ? drawSnapItem : drawFlatItem)(ctx, s, it, c); else drawItem(ctx, s, it, T, c, grad);
    if (idx === 0 && L.intro) drawIntro(ctx, s, c, L.intro.y);
    ctx.restore();
  });
  if (!L.items.length && L.intro) drawIntro(ctx, s, c, L.intro.y);
  if (tb) drawTypingBubble(ctx, s, T, c, L.total + 2, f.t);
  ctx.restore();
  if (f.typing && s.platform === 'snapchat' && !bare) snapPeek(ctx, s, c, top, inTop, f.t);
  if (pinM) { const py = SB + T.headerH, acc = c.accent || '#0A84FF'; ctx.fillStyle = c.header || c.bg; ctx.fillRect(0, py, W, 46); ctx.fillStyle = c.line || 'rgba(0,0,0,.1)'; ctx.fillRect(0, py + 45.5, W, 0.5);
    ctx.fillStyle = acc; rr(ctx, 12, py + 8, 3, 30, 1.5); ctx.fill();
    ctx.save(); ctx.translate(W - 26, py + 23); ctx.rotate(0.6); ctx.strokeStyle = c.sub || c.meta; ctx.fillStyle = c.sub || c.meta; ctx.lineWidth = 1.8; rr(ctx, -4, -9, 8, 9, 2); ctx.fill(); ctx.fillRect(-6.5, -1, 13, 2); stroke(ctx, [[0, 1], [0, 8]], c.sub || c.meta, 1.8); ctx.restore();
    const pf = `600 13px ${FONT}`, sf = `14px ${FONT}`, what = pinM.type === 'image' ? '📷 Photo' : pinM.type === 'voice' ? '🎤 Voice message' : pinM.type === 'call' ? '📞 Call' : (pinM.text || '');
    txt(ctx, PB(s) === 'telegram' ? 'Pinned Message' : 'Pinned message', 24, py + 15, pf, acc); txt(ctx, fit(sf, String(what).replace(/\n/g, ' '), W - 80), 24, py + 32, sf, c.headerText);
    hitAdd(ctx, 'msg', pinM.id, 0, py, W, 46); }
  if (bare) return;
  drawHeader(ctx, s, T, c, f);
  drawInput(ctx, s, T, c, inTop, SH, f);
  if (f.call) { VCALL = f.call; const hh = HIT; HIT = null; try { drawLiveCall(ctx, s, SH); } finally { VCALL = null; HIT = hh; } }
}
/* Snapchat: the friend's cartoon (or photo) peeks up over the bar while they type */
function snapPeek(ctx, s, c, top, inTop, t) {
  const k = ((t || 0) % 1400) / 1400, bob = Math.sin(k * Math.PI * 2) * 1.5, rise = 46 + bob;
  ctx.save(); ctx.beginPath(); ctx.rect(0, top, W, inTop - top); ctx.clip();
  if (toonActive(s)) drawToon(ctx, toonOf(s), 10, inTop - rise, 64);
  else avatar(ctx, { name: s.title, avatar: s.avatar, color: s.people[0]?.color || '#0FADFF' }, 18, inTop - rise + 4, 44);
  const bx = 78, by = inTop - 34; ctx.fillStyle = s.dark ? '#2B2B2B' : '#F1F1F3'; rr(ctx, bx, by, 52, 26, 13); ctx.fill();
  for (let i = 0; i < 3; i++) { const a = 0.35 + 0.65 * Math.max(0, Math.sin((k * 2 - i * 0.18) * Math.PI)); ctx.fillStyle = 'rgba(' + (s.dark ? '255,255,255,' : '60,60,67,') + a + ')'; ctx.beginPath(); ctx.arc(bx + 15 + i * 11, by + 13, 3.4, 0, 7); ctx.fill(); }
  ctx.restore();
}
function drawTypingBubble(ctx, s, T, c, y, t) {
  const x = T.side + (T.avatarIn ? 36 : 0);
  ctx.fillStyle = c.in; rr(ctx, x, y, 62, 38, 19); ctx.fill();
  if (T.style === 'ios') { ctx.beginPath(); ctx.arc(x + 2, y + 34, 6, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(x - 3, y + 40, 3, 0, 7); ctx.fill(); }
  if (T.avatarIn) avatar(ctx, { name: s.title, avatar: s.avatar, color: s.people[0]?.color }, T.side, y + 10, 28);
  for (let k = 0; k < 3; k++) {
    const a = t == null ? 0.55 : 0.35 + 0.65 * Math.max(0, Math.sin(t / 160 - k * 0.9));
    ctx.globalAlpha = a; ctx.fillStyle = s.dark ? '#AAA' : '#8E8E93';
    ctx.beginPath(); ctx.arc(x + 20 + k * 11, y + 19, 4, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
}
const maxBW = (T) => Math.round(W * (T.maxW || 0.75));
function bubble(ctx, it, T, fill) {
  const { bx: x, by: y, bw: w, bh: h, mine } = it;
  ctx.fillStyle = fill;
  const r = Math.min(T.radius, h / 2);
  if (T.style === 'wa') {
    rr(ctx, x, y, w, h, it.first ? (mine ? [r, 0, r, r] : [0, r, r, r]) : r); ctx.fill();
    if (it.first) {
      const ex = mine ? x + w : x, sg = mine ? 1 : -1;
      ctx.beginPath(); ctx.moveTo(ex - sg * 6, y); ctx.lineTo(ex + sg * 8, y); ctx.quadraticCurveTo(ex + sg * 3, y + 3, ex, y + 11); ctx.lineTo(ex - sg * 6, y + 11); ctx.closePath(); ctx.fill();
    }
  } else if (T.style === 'side') {
    rr(ctx, x, y, w, h, r); ctx.fill();
    if (it.first) {
      const ex = mine ? x + w : x, sg = mine ? 1 : -1, ty = y + (T.tailY || 10);
      ctx.beginPath(); ctx.moveTo(ex - sg * 4, ty - 5); ctx.quadraticCurveTo(ex + sg * 3, ty - 4, ex + sg * 7, ty - 7); ctx.quadraticCurveTo(ex + sg * 4, ty + 2, ex - sg * 2, ty + 6); ctx.closePath(); ctx.fill();
    }
  } else if (T.pill) { rr(ctx, x, y, w, h, r); ctx.fill();
  } else if (T.style === 'tri') {
    rr(ctx, x, y, w, h, r); ctx.fill();
    if (it.first) { const ex = mine ? x + w : x, sg = mine ? 1 : -1, ty = y + Math.min(20, h / 2); ctx.beginPath(); ctx.moveTo(ex - sg, ty - 6); ctx.lineTo(ex + sg * 6, ty); ctx.lineTo(ex - sg, ty + 6); ctx.closePath(); ctx.fill(); }
  } else if (T.style === 'ios') {
    rr(ctx, x, y, w, h, r); ctx.fill();
    if (it.last) {
      const ex = mine ? x + w : x, sg = mine ? 1 : -1;
      ctx.beginPath(); ctx.moveTo(ex - sg * 2, y + h - 16); ctx.quadraticCurveTo(ex, y + h - 3, ex + sg * 6, y + h);
      ctx.quadraticCurveTo(ex - sg * 4, y + h + 1, ex - sg * 13, y + h - 3); ctx.lineTo(ex - sg * 13, y + h - 16); ctx.closePath(); ctx.fill();
    }
  } else {
    const B = r, S = 5;
    rr(ctx, x, y, w, h, mine ? [B, it.first ? B : S, it.last ? B : S, B] : [it.first ? B : S, B, B, it.last ? B : S]); ctx.fill();
  }
}
const isGif = (src) => /^data:image\/gif/i.test(src || '');
const GIFS = {}; let ANIM_T = 0, GIF_TIMER = 0;
function gifFrame(src) {
  if (!isGif(src) || typeof ImageDecoder === 'undefined') return null;
  const g = GIFS[src];
  if (!g) {
    GIFS[src] = 'loading';
    (async () => { try {
      const data = await (await fetch(src)).arrayBuffer(), dec = new ImageDecoder({ data, type: 'image/gif' }); await dec.tracks.ready;
      const n = Math.min(dec.tracks.selectedTrack.frameCount, 150), frames = []; let acc = 0;
      for (let i = 0; i < n; i++) { const { image } = await dec.decode({ frameIndex: i }); const dur = Math.max(20, (image.duration || 100000) / 1000); frames.push({ bmp: await createImageBitmap(image), t0: acc, dur }); image.close(); acc += dur; }
      GIFS[src] = frames.length > 1 ? { frames, total: acc } : 'still'; if (frames.length > 1) gifTick();
    } catch { GIFS[src] = 'still'; } })();
    return null;
  }
  if (typeof g !== 'object') return null;
  const tt = ANIM_T % g.total; return (g.frames.find((f) => tt < f.t0 + f.dur) || g.frames[0]).bmp;
}
/* keep the preview moving while a decoded GIF is on screen */
function gifTick() {
  if (GIF_TIMER) return;
  GIF_TIMER = setInterval(() => {
    const on = typeof st !== 'undefined' && !isPost(st) && st.messages.some((m) => typeof GIFS[m.img] === 'object');
    if (!on) { clearInterval(GIF_TIMER); GIF_TIMER = 0; return; }
    if (!document.hidden && !ui.playing && !ui.exporting) preview();
  }, 90);
}
/* poll options: one per line, "Option = votes"; start a line with * for your own vote */
function pollOpts(m) {
  return String(m.optsText ?? 'Pizza = 3\n*Tacos = 5\nSushi = 2').split('\n').map((l) => l.trim()).filter(Boolean).slice(0, 8).map((l) => {
    const mine = /^[*✓]/.test(l); l = l.replace(/^[*✓]\s*/, ''); const mm = l.match(/^(.*?)(?:\s*[=:|]\s*(\d+))?$/); return { t: (mm[1] || l).trim(), v: +(mm[2] || 0), mine };
  });
}
/* our own simple map drawing: blocks, a park, water and roads from a seed */
function mapTile(ctx, x, y, w, h, dark, seed) {
  let r = seed >>> 0 || 7; const rnd = () => ((r = (Math.imul(r, 1103515245) + 12345) >>> 0) / 4294967296);
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  ctx.fillStyle = dark ? '#2B3036' : '#EEF0E8'; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = dark ? '#28402E' : '#CFE8C6'; ctx.beginPath(); ctx.ellipse(x + w * (0.15 + rnd() * 0.2), y + h * (0.2 + rnd() * 0.5), w * 0.22, h * 0.3, rnd(), 0, 7); ctx.fill();
  ctx.fillStyle = dark ? '#1F3A55' : '#BFDDF6'; ctx.beginPath(); ctx.moveTo(x + w * 0.7, y + h); ctx.quadraticCurveTo(x + w * (0.75 + rnd() * 0.1), y + h * 0.5, x + w, y + h * 0.35); ctx.lineTo(x + w, y + h); ctx.fill();
  const road = (pts, wd) => { ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = dark ? '#1C1F23' : '#D6D8D2'; ctx.lineWidth = wd + 2; ctx.beginPath(); pts.forEach(([a, b], i) => (i ? ctx.lineTo(a, b) : ctx.moveTo(a, b))); ctx.stroke(); ctx.strokeStyle = dark ? '#474D55' : '#FFFFFF'; ctx.lineWidth = wd; ctx.stroke(); };
  for (let i = 0; i < 3; i++) { const yy = y + h * (0.2 + i * 0.3 + rnd() * 0.08); road([[x - 5, yy], [x + w + 5, yy + (rnd() - 0.5) * 30]], 4); }
  for (let i = 0; i < 3; i++) { const xx = x + w * (0.15 + i * 0.32 + rnd() * 0.08); road([[xx, y - 5], [xx + (rnd() - 0.5) * 30, y + h + 5]], 4); }
  road([[x - 5, y + h * 0.85], [x + w * 0.5, y + h * 0.55], [x + w + 5, y + h * 0.15]], 7);
  ctx.restore();
}
function mapPin(ctx, cx, cy, live, s, p) {
  if (live) { ctx.fillStyle = 'rgba(29,155,240,.22)'; ctx.beginPath(); ctx.arc(cx, cy, 26, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, cy, 17, 0, 7); ctx.fill(); avatar(ctx, p, cx - 14.5, cy - 14.5, 29); return; }
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.3)'; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2; ctx.fillStyle = '#EA4335'; ctx.beginPath(); ctx.moveTo(cx, cy + 4); ctx.bezierCurveTo(cx - 13, cy - 10, cx - 11, cy - 30, cx, cy - 30); ctx.bezierCurveTo(cx + 11, cy - 30, cx + 13, cy - 10, cx, cy + 4); ctx.fill(); ctx.restore();
  ctx.fillStyle = '#7A1A12'; ctx.beginPath(); ctx.arc(cx, cy - 18, 4.5, 0, 7); ctx.fill();
}
/* a poll or location card at (x, y) of width w: used by bubble and flat layouts */
const FILE_C = { pdf: '#E5252A', doc: '#2B579A', docx: '#2B579A', xls: '#1D6F42', xlsx: '#1D6F42', csv: '#1D6F42', ppt: '#D24726', pptx: '#D24726', zip: '#6B7280', txt: '#6B7280', mp3: '#7C3AED', mp4: '#7C3AED', apk: '#16A34A' };
const fileExt = (m) => (String(m.text || 'Document.pdf').match(/\.([a-z0-9]{1,5})$/i)?.[1] || 'file').toLowerCase();
function linkLines(m, w, fs) { mctx.font = `${fs}px ${FONT}`; return m.text ? wrap(m.text, w - 24) : []; }
function cardH(s, m, w, fs = 15.5) {
  if (m.type === 'file') return 70;
  if (m.type === 'contact') return 108;
  if (m.type === 'link') { const tl = linkLines(m, w, fs).length; return (m.img ? 150 : 0) + 70 + (tl ? tl * Math.round(fs * 1.3) + 14 : 0); }
  if (m.type === 'location') return 126 + (m.addr || m.live ? 50 : 34);
  mctx.font = `600 ${fs}px ${FONT}`; const q = wrap(m.text || 'Poll', w - 28); return 14 + q.length * Math.round(fs * 1.3) + 24 + pollOpts(m).length * 46 + 40;
}
function drawCard(ctx, s, m, x, y, w, ink, sub, acc, fs = 15.5, r = 12) {
  const shade = (a) => { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = sub; return () => ctx.restore(); };
  if (m.type === 'file') {
    let done = shade(0.14); rr(ctx, x + 6, y + 6, w - 12, 58, 8); ctx.fill(); done();
    const ext = fileExt(m), col = FILE_C[ext] || '#6B7280';
    ctx.fillStyle = col; rr(ctx, x + 14, y + 14, 32, 42, 4); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.moveTo(x + 36, y + 14); ctx.lineTo(x + 46, y + 24); ctx.lineTo(x + 36, y + 24); ctx.closePath(); ctx.fill();
    txt(ctx, ext.toUpperCase().slice(0, 4), x + 30, y + 44, `800 ${ext.length > 3 ? 8 : 9.5}px ${FONT}`, '#fff', 'center');
    txt(ctx, fit(`500 ${fs - 1}px ${FONT}`, m.text || 'Document.pdf', w - 74), x + 56, y + 27, `500 ${fs - 1}px ${FONT}`, ink);
    const meta = [m.fpages, ext.toUpperCase(), m.fsize || '1.2 MB'].filter(Boolean).join(' · ');
    txt(ctx, fit(`12.5px ${FONT}`, meta, w - 74), x + 56, y + 46, `12.5px ${FONT}`, sub);
    return;
  }
  if (m.type === 'contact') {
    avatar(ctx, { name: m.text || 'Contact', avatar: m.img || '', color: COLORS[hash(m.text || 'c') % COLORS.length] }, x + 12, y + 12, 44);
    txt(ctx, fit(`600 ${fs}px ${FONT}`, m.text || 'Contact', w - 76), x + 66, y + 34, `600 ${fs}px ${FONT}`, ink);
    if (m.csub) txt(ctx, fit(`12.5px ${FONT}`, m.csub, w - 76), x + 66, y + 52, `12.5px ${FONT}`, sub);
    let done = shade(0.25); ctx.fillRect(x, y + 68, w, 1); ctx.fillRect(x + w / 2, y + 68, 1, 40); done();
    txt(ctx, 'Message', x + w / 4, y + 88, `600 14px ${FONT}`, acc, 'center'); txt(ctx, m.from === 'me' ? 'View' : 'Add contact', x + (w * 3) / 4, y + 88, `600 14px ${FONT}`, acc, 'center');
    return;
  }
  if (m.type === 'link') {
    let yy = y;
    if (m.img) { const im = getImg(m.img); ctx.save(); rr(ctx, x, y, w, 150, [r, r, 0, 0]); ctx.clip(); if (im) cover(ctx, gifFrame(m.img) || im, x, y, w, 150); else { ctx.fillStyle = PASTEL[0]; ctx.fillRect(x, y, w, 150); } ctx.restore(); yy += 150; }
    let done = shade(0.12); rr(ctx, x + 4, yy + 4, w - 8, 62, m.img ? [0, 0, 8, 8] : 8); ctx.fill(); done();
    txt(ctx, fit(`600 14px ${FONT}`, m.ltitle || 'Link title', w - 28), x + 14, yy + 20, `600 14px ${FONT}`, ink);
    if (m.ldesc) txt(ctx, fit(`12.5px ${FONT}`, m.ldesc, w - 28), x + 14, yy + 38, `12.5px ${FONT}`, sub);
    txt(ctx, fit(`12px ${FONT}`, (m.url || 'example.com').replace(/^https?:\/\//, '').replace(/\/.*$/, ''), w - 28), x + 14, yy + 55, `12px ${FONT}`, sub);
    yy += 74; const lh = Math.round(fs * 1.3);
    linkLines(m, w, fs).forEach((l, k) => { const fm = parseFmt(l); if (fm) drawFmt(ctx, fm, fm.plain, 0, x + 12, yy + k * lh + lh / 2, fs, ink, acc); else txt(ctx, l, x + 12, yy + k * lh + lh / 2, `${fs}px ${FONT}`, ink); });
    return;
  }
  if (m.type === 'location') {
    ctx.save(); rr(ctx, x, y, w, 126, [r, r, 0, 0]); ctx.clip(); mapTile(ctx, x, y, w, 126, s.dark, hash(m.id)); ctx.restore();
    mapPin(ctx, x + w / 2, y + 66, !!m.live, s, m.from === 'me' ? { name: 'Me', avatar: s.meAvatar, color: '#7C3AED' } : { name: s.title, avatar: s.avatar, color: s.people?.[0]?.color });
    const t = m.text || (m.live ? 'Live location' : 'Location'); txt(ctx, fit(`600 15px ${FONT}`, t, w - 24), x + 12, y + 126 + 18, `600 15px ${FONT}`, ink);
    const sb = m.live ? (m.until ? 'Live until ' + m.until : 'Sharing live location') : (m.addr || ''); if (sb) txt(ctx, fit(`13px ${FONT}`, sb, w - 24), x + 12, y + 126 + 37, `13px ${FONT}`, sub);
    return;
  }
  const lh = Math.round(fs * 1.3); mctx.font = `600 ${fs}px ${FONT}`; const q = wrap(m.text || 'Poll', w - 28), op = pollOpts(m), tot = Math.max(1, op.reduce((a, o) => a + o.v, 0));
  let yy = y + 12; q.forEach((l, k) => txt(ctx, l, x + 14, yy + k * lh + lh / 2, `600 ${fs}px ${FONT}`, ink)); yy += q.length * lh + 4;
  txt(ctx, m.multi ? 'Select one or more' : 'Select one', x + 14, yy + 8, `12.5px ${FONT}`, sub); yy += 22;
  op.forEach((o, k) => { const oy = yy + k * 46;
    if (o.mine) { ctx.fillStyle = acc; ctx.beginPath(); ctx.arc(x + 24, oy + 12, 9, 0, 7); ctx.fill(); stroke(ctx, [[x + 20, oy + 12], [x + 23, oy + 15], [x + 28.5, oy + 9]], s.dark || acc === '#FFFFFF' ? '#000' : '#fff', 1.8); }
    else { ctx.strokeStyle = sub; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(x + 24, oy + 12, 8.5, 0, 7); ctx.stroke(); }
    txt(ctx, fit(`${fs - 1}px ${FONT}`, o.t, w - 80), x + 42, oy + 12, `${fs - 1}px ${FONT}`, ink); txt(ctx, String(o.v), x + w - 14, oy + 12, `13px ${FONT}`, sub, 'right');
    ctx.save(); ctx.globalAlpha = 0.22; ctx.fillStyle = sub; rr(ctx, x + 42, oy + 27, w - 56, 5, 2.5); ctx.fill(); ctx.restore();
    ctx.fillStyle = acc; rr(ctx, x + 42, oy + 27, Math.max(5, (w - 56) * o.v / tot), 5, 2.5); ctx.fill(); });
  yy += op.length * 46;
  ctx.save(); ctx.globalAlpha = 0.25; ctx.fillStyle = sub; ctx.fillRect(x, yy + 4, w, 1); ctx.restore();
  txt(ctx, 'View votes', x + w / 2, yy + 22, `600 14px ${FONT}`, acc, 'center');
}
function gifBadge(ctx, x, y) {
  ctx.fillStyle = 'rgba(0,0,0,.55)'; rr(ctx, x, y, 34, 20, 10); ctx.fill();
  txt(ctx, 'GIF', x + 17, y + 10.5, `800 11px ${FONT}`, '#fff', 'center');
}
const lightInk = (col) => { const h = toHex(col); if (!/^#/.test(String(col)) && !/^#/.test(h)) return false; const n = parseInt(h.slice(1), 16); return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 > 160; };
function drawQuote(ctx, s, q, x, y, w, h, textC, c, qbg) {
  const onLight = !lightInk(textC);
  ctx.save(); rr(ctx, x, y, w, h, qbg ? 10 : 7); ctx.clip();
  ctx.fillStyle = qbg || qbg || (onLight ? (s.dark ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.055)') : 'rgba(255,255,255,.2)'); ctx.fillRect(x, y, w, h);
  const bar = qbg || onLight ? (q.color || c.accent || '#06CF9C') : textC;
  ctx.fillStyle = bar; ctx.fillRect(x, y, 4, h); ctx.restore();
  txt(ctx, fit(`600 13px ${FONT}`, q.name, w - 20), x + 12, y + 15, `600 13px ${FONT}`, qbg || onLight ? bar : textC);
  txt(ctx, fit(`13px ${FONT}`, q.snip, w - 20), x + 12, y + 33, `13px ${FONT}`, qbg ? (s.dark ? 'rgba(255,255,255,.72)' : c.meta) : onLight ? (c.meta || '#667781') : textC);
}
function drawItem(ctx, s, it, T, c, grad) {
  const m = it.m;
  if (m.type === 'date' && it.nl) {
    const wa = PB(s) === 'whatsapp'; ctx.fillStyle = wa ? (s.dark ? '#182229' : '#FFEECD') : (c.datePill || (s.dark ? 'rgba(255,255,255,.08)' : 'rgba(0,0,0,.05)')); rr(ctx, it.bx, it.by, it.bw, it.bh, 8); ctx.fill();
    it.nl.forEach((l, k) => txt(ctx, l, W / 2, it.by + 6 + 8.25 + k * 16.5, `12.5px ${FONT}`, wa ? (s.dark ? '#FFD279' : '#54656F') : c.dateText, 'center')); return;
  }
  if (m.type === 'date') {
    if (T.datePill) { ctx.fillStyle = c.datePill; rr(ctx, it.bx, it.by, it.bw, it.bh, 8); ctx.fill(); }
    txt(ctx, m.text || 'Today', W / 2, it.by + it.bh / 2 + 0.5, `${T.datePill ? 500 : 600} 12.5px ${FONT}`, c.dateText, 'center');
    return;
  }
  const p = person(s, m);
  const { bx, by, bw, bh, mine } = it;
  const fs = T.fs, lh = Math.round(fs * (T.lhK || 1.3));
  const textC = mine ? c.outText : c.inText;
  const metaC = mine ? c.metaOut : c.metaIn;
  if (it.nameAbove) txt(ctx, p.name, bx + (T.avTop ? 2 : 12), it.top + 7, `${T.avTop ? '13px' : '12px'} ${FONT}`, c.nameC || c.meta);
  if (it.storyY != null) {
    const lab = mine ? (m.storyKind === 'mention' ? 'You mentioned them in your story' : 'You replied to their story') : (m.storyKind === 'mention' ? 'Mentioned you in their story' : 'Replied to your story');
    const lf = `12.5px ${FONT}`, ex = mine ? W - T.side : bx; txt(ctx, lab, mine ? ex : ex, it.storyY + 8, lf, c.meta || c.sub, mine ? 'right' : 'left');
    const tx = mine ? ex - 82 : ex + 8; ctx.fillStyle = s.dark ? '#3A3A3C' : '#D9D9DE'; ctx.fillRect(mine ? ex - 3 : ex, it.storyY + 20, 3, 132);
    pic(ctx, m.img, mine ? tx - 4 : tx, it.storyY + 20, 78, 132, 10, PASTEL[hash(m.id) % PASTEL.length]);
  }
  if (it.prevY != null) { ctx.save(); ctx.globalAlpha = 0.45; const pw = Math.min(maxBW(T), Math.max(...it.prevLines.map((l) => measure(`${T.fs}px ${FONT}`, l))) + T.px * 2), ph = it.prevLines.length * Math.round(T.fs * (T.lhK || 1.3)) + T.py * 2, px0 = mine ? bx + bw - pw : bx;
    ctx.fillStyle = mine ? (typeof (grad || c.out) === 'string' ? c.out : c.out) : c.in; rr(ctx, px0, it.prevY, pw, ph, Math.min(T.radius, ph / 2)); ctx.fill();
    it.prevLines.forEach((l, k) => txt(ctx, l, px0 + T.px, it.prevY + T.py + (k + 0.5) * Math.round(T.fs * (T.lhK || 1.3)), `${T.fs}px ${FONT}`, textC)); ctx.restore(); }
  if (it.oq) igQuote(ctx, s, it, T, c, grad);
  if (!it.bubbleless) bubble(ctx, it, T, mine ? grad || c.out : c.in);
  let cy = by + (it.nameInside ? 18 : 0) + (it.qh || 0) + (it.fwdTop != null ? 19 : 0);
  if (it.fwdTop != null) { const fy = by + it.fwdTop + T.py + 8, fc = mine && lightInk(textC) ? textC : metaC; ctx.save(); ctx.globalAlpha = mine && lightInk(textC) ? 0.8 : 1; fwdArrow(ctx, bx + T.px, fy, fc); if (m.fwd === 'many') fwdArrow(ctx, bx + T.px + 9, fy, fc); txt(ctx, fit(`italic 13px ${FONT}`, FWD(m), bw - T.px * 2 - 22), bx + T.px + (m.fwd === 'many' ? 26 : 16), fy, `italic 13px ${FONT}`, fc); ctx.restore(); }
  if (it.nameInside) txt(ctx, fit(`600 13px ${FONT}`, p.name, bw - T.px * 2), bx + T.px, by + T.py + 7, `600 13px ${FONT}`, p.color || c.accent);
  if (it.qh) drawQuote(ctx, s, m.quote, bx + 4, by + it.qTop + 4, bw - 8, it.qh - 6, textC, c, mine ? c.quoteOut : c.quoteIn);
  if (it.editedY) txt(ctx, 'Edited', mine ? bx + bw - 4 : bx + 4, it.editedY + (m.reaction && !T.reactTop ? 0 : 0), `${PB(s) === 'imessage' ? 500 : 400} 11.5px ${FONT}`, PB(s) === 'imessage' ? c.accent : c.meta, mine ? 'right' : 'left');
  const meta = (x, y, onImg) => {
    if (!T.timeInside) return;
    let xr = x;
    if (mine && T.ticks) { ticks(ctx, xr, y, m.status, onImg ? '#fff' : c.tick, onImg ? '#fff' : metaC); xr -= 19; }
    txt(ctx, m.time, xr, y, `${T.metaFs || 11}px ${FONT}`, onImg ? '#fff' : metaC, 'right');
  };
  if (m.type === 'text') {
    if (it.jumbo) {
      txt(ctx, m.text.trim(), mine ? bx + bw : bx, by + 28, `46px ${FONT}`, textC, mine ? 'right' : 'left');
      if (T.timeInside) { ctx.fillStyle = 'rgba(0,0,0,.25)'; const mw = measure(`11px ${FONT}`, m.time) + (mine && T.ticks ? 19 : 0) + 12; rr(ctx, bx + bw - mw, by + bh - 17, mw, 16, 8); ctx.fill(); meta(bx + bw - 6, by + bh - 9, true); }
      return;
    }
    const rtl = RTL.test(m.text);
    ctx.direction = rtl ? 'rtl' : 'ltr';
    it.lines.forEach((l, k) => m.fm && !rtl ? drawFmt(ctx, m.fm, l, it.offs[k], bx + T.px, cy + T.py + k * lh + lh / 2, fs, textC, mine ? textC : (c.link || '#1A73E8')) : txt(ctx, l, rtl ? bx + bw - T.px : bx + T.px, cy + T.py + k * lh + lh / 2, `${m.deleted ? 'italic ' : ''}${fs}px ${FONT}`, m.deleted ? metaC : textC, rtl ? 'right' : 'left'));
    ctx.direction = 'ltr';
    meta(bx + bw - 7, by + bh - 10);
  } else if (it.viewOnce) {
    const iy = cy + 21, col = mine ? textC : c.accent || textC;
    if (m.opened) { ctx.strokeStyle = metaC; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(bx + 22, iy, 10, 0, 7); ctx.stroke(); txt(ctx, '1', bx + 22, iy + 0.5, `700 11px ${FONT}`, metaC, 'center'); txt(ctx, 'Opened', bx + 40, iy, `italic ${T.fs - 1}px ${FONT}`, metaC); }
    else { ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.setLineDash([3, 2.4]); ctx.beginPath(); ctx.arc(bx + 22, iy, 10, 0, 7); ctx.stroke(); ctx.setLineDash([]);
    txt(ctx, '1', bx + 22, iy + 0.5, `700 11px ${FONT}`, col, 'center');
    txt(ctx, 'Photo', bx + 40, iy, `500 ${T.fs - 1}px ${FONT}`, textC); }
    meta(bx + bw - 7, by + bh - 10);
  } else if (m.type === 'image' && m.stack) {
    drawStack(ctx, s, it, m);
  } else if (m.type === 'image') {
    const pad = it.pad, ix = bx + pad, iy = cy + pad, r = Math.max(4, T.radius - pad);
    const im = getImg(m.img);
    ctx.save(); rr(ctx, ix, iy, it.imgW, it.imgH, m.text || !pad ? (pad ? [r, r, 4, 4] : r) : r); ctx.clip();
    if (im) cover(ctx, gifFrame(m.img) || im, ix, iy, it.imgW, it.imgH);
    else { ctx.fillStyle = s.dark ? '#333' : '#D4D4D8'; ctx.fillRect(ix, iy, it.imgW, it.imgH); IC.image(ctx, ix + it.imgW / 2, iy + it.imgH / 2, s.dark ? '#777' : '#888'); }
    ctx.restore();
    if (isGif(m.img)) gifBadge(ctx, ix + 8, iy + 8);
    if (it.capLines) {
      it.capLines.forEach((l, k) => txt(ctx, l, bx + T.px, iy + it.imgH + T.py + k * lh + lh / 2, `${fs}px ${FONT}`, textC));
      meta(bx + bw - 7, by + bh - 10);
    } else if (T.timeInside) {
      ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 4; meta(bx + bw - 9, by + bh - 12, true); ctx.restore();
    }
  } else if (m.type === 'sticker') {
    const im = getImg(m.img);
    if (im) contain(ctx, im, bx, by, 130, 130);
    else txt(ctx, m.text || '🙂', bx + 65, by + 68, `92px ${FONT}`, '#000', 'center');
    if (T.timeInside) { const mw = measure(`11px ${FONT}`, m.time) + (mine && T.ticks ? 19 : 0) + 12; ctx.fillStyle = 'rgba(0,0,0,.25)'; rr(ctx, bx + bw - mw, by + bh - 17, mw, 16, 8); ctx.fill(); meta(bx + bw - 6, by + bh - 9, true); }
  } else if (m.type === 'voice') {
    const col = mine && !T.timeInside ? c.outText : (s.dark ? '#AEBAC1' : '#54656F');
    const midY = cy + 23;
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(bx + 14, midY - 8); ctx.lineTo(bx + 27, midY); ctx.lineTo(bx + 14, midY + 8); ctx.closePath(); ctx.fill();
    const x0 = bx + 38, x1 = bx + bw - (T.timeInside ? 14 : 52); let hsh = hash(m.id);
    for (let x = x0, k = 0; x < x1; x += 4, k++) { hsh = (Math.imul(hsh, 1103515245) + 12345) >>> 0; const hh = 3 + (hsh % 17); ctx.fillStyle = col; ctx.globalAlpha = k < 6 ? 1 : 0.55; rr(ctx, x, midY - hh / 2, 2.4, hh, 1.2); ctx.fill(); }
    ctx.globalAlpha = 1;
    if (T.timeInside) { txt(ctx, m.dur || '0:12', x0, by + bh - 10, `11px ${FONT}`, metaC); meta(bx + bw - 7, by + bh - 10); }
    else txt(ctx, m.dur || '0:12', bx + bw - 14, midY, `13px ${FONT}`, col, 'right');
  } else if (CARD_T.has(m.type)) {
    const acc = mine ? textC : (c.accent || '#1D9BF0');
    drawCard(ctx, s, m, bx, cy, bw, textC, metaC, acc, fs, Math.min(T.radius, 16));
    if (T.timeInside) meta(bx + bw - 9, by + bh - 9);
  } else if (m.type === 'call' && PB(s) === 'whatsapp') {
    // WhatsApp: "Voice call" / "No answer" (an unanswered or declined call), "Missed voice call" / "Tap to call back", answered calls show the length
    const vid = /video/.test(m.call), missed = /missed/.test(m.call), noAns = /declined|no-answer/.test(m.call), midY = cy + 29;
    ctx.fillStyle = s.dark ? 'rgba(0,0,0,.28)' : (mine ? 'rgba(0,0,0,.07)' : 'rgba(0,0,0,.05)'); ctx.beginPath(); ctx.arc(bx + 30, midY, 19, 0, 7); ctx.fill();
    const icC = missed ? '#F15C6D' : (s.dark ? '#E9EDEF' : '#3B4A54');
    if (vid) {
      // camera: outlined rounded body with the direction arrow inside, solid lens on the right
      ctx.save(); ctx.strokeStyle = ctx.fillStyle = icC; ctx.lineWidth = 2; ctx.lineCap = ctx.lineJoin = 'round';
      rr(ctx, bx + 17, midY - 8, 18, 16, 4.5); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(bx + 37, midY - 2.6); ctx.lineTo(bx + 42.5, midY - 6.2); ctx.quadraticCurveTo(bx + 43.6, midY - 6.6, bx + 43.6, midY - 5.2); ctx.lineTo(bx + 43.6, midY + 5.2); ctx.quadraticCurveTo(bx + 43.6, midY + 6.6, bx + 42.5, midY + 6.2); ctx.lineTo(bx + 37, midY + 2.6); ctx.closePath(); ctx.fill();
      const ax = bx + 26, d = 3.6; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(ax - d, midY + d); ctx.lineTo(ax + d, midY - d);
      if (mine) { ctx.moveTo(ax - 1, midY - d); ctx.lineTo(ax + d, midY - d); ctx.lineTo(ax + d, midY + 1); } else { ctx.moveTo(ax + 1, midY + d); ctx.lineTo(ax - d, midY + d); ctx.lineTo(ax - d, midY - 1); }
      ctx.stroke(); ctx.restore();
    } else IC.phone(ctx, bx + 21, midY, icC);
    // voice: direction arrow out (top right) for your calls, in (bottom left) for theirs
    if (!vid) { const ax = bx + 36, ay = midY - 7, out = mine, d = 4.2; ctx.save(); ctx.strokeStyle = icC; ctx.lineWidth = 1.6; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
      ctx.moveTo(ax - d, ay + d); ctx.lineTo(ax + d, ay - d);
      if (out) { ctx.moveTo(ax - 0.5, ay - d); ctx.lineTo(ax + d, ay - d); ctx.lineTo(ax + d, ay + 0.5); } else { ctx.moveTo(ax + 0.5, ay + d); ctx.lineTo(ax - d, ay + d); ctx.lineTo(ax - d, ay - 0.5); }
      ctx.stroke(); ctx.restore(); }
    const title = missed ? (vid ? 'Missed video call' : 'Missed voice call') : (vid ? 'Video call' : 'Voice call');
    const sub = m.text || (missed ? 'Tap to call back' : noAns ? 'No answer' : 'Ended');
    txt(ctx, title, bx + 60, midY - 9, `500 15.5px ${FONT}`, textC);
    txt(ctx, sub, bx + 60, midY + 11, `13.5px ${FONT}`, mine ? metaC : c.meta);
    if (T.timeInside) txt(ctx, m.time, bx + bw - 8, midY + 11, `11px ${FONT}`, metaC, 'right');
  } else if (m.type === 'call') {
    const missed = /missed|declined|no-answer/.test(m.call);
    const midY = cy + 29;
    ctx.fillStyle = s.dark ? 'rgba(255,255,255,.1)' : 'rgba(0,0,0,.06)'; ctx.beginPath(); ctx.arc(bx + 30, midY, 18, 0, 7); ctx.fill();
    const icC = missed ? '#F15C6D' : (mine ? textC : c.accent || textC);
    if (/video/.test(m.call)) IC.video(ctx, bx + 19, midY, icC); else IC.phone(ctx, bx + 21, midY, icC);
    txt(ctx, CALLS[m.call] || 'Voice call', bx + 58, midY - 8, `600 15px ${FONT}`, textC);
    txt(ctx, m.text || (missed ? 'Tap to call back' : (m.dur || '12 min')), bx + 58, midY + 11, `12.5px ${FONT}`, mine ? metaC : c.meta);
    if (T.timeInside) txt(ctx, m.time, bx + bw - 8, by + bh - 9, `11px ${FONT}`, metaC, 'right');
  }
  if (m.reaction) {
    const ew = measure(`15px ${FONT}`, m.reaction);
    if (T.reactTop) {
      const em = [...new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(m.reaction)].map((x) => x.segment).filter((x) => x.trim()).slice(0, 3);
      const fillC = mine ? c.reactBg : c.out, sg = mine ? -1 : 1;
      for (let k = em.length - 1; k >= 0; k--) {
        const rx = (mine ? bx - 4 : bx + bw + 4) + sg * k * 16, ry = by - 4;
        ctx.fillStyle = fillC; ctx.strokeStyle = c.bg; ctx.lineWidth = 2.5;
        if (k === 0) { ctx.beginPath(); ctx.arc(rx - sg * 10, ry + 13, 4.5, 0, 7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(rx - sg * 14, ry + 19, 2.2, 0, 7); ctx.fill(); }
        ctx.beginPath(); ctx.arc(rx, ry, 15, 0, 7); ctx.fill(); ctx.stroke();
        const e = em[k], gc = mine ? (s.dark ? '#9A9AA0' : '#8E8E93') : '#FFFFFF';
        if (s.tapClassic && /^(❤️|❤|👍|👎|😂|‼️|❓|\?|!!)$/u.test(e)) {
          if (/❤/.test(e)) IC.heart(ctx, rx, ry - 6.5, 15, gc, gc);
          else if (e === '😂') { txt(ctx, 'HA', rx, ry - 4, `800 8.5px ${FONT}`, gc, 'center'); txt(ctx, 'HA', rx, ry + 5, `800 8.5px ${FONT}`, gc, 'center'); }
          else if (/‼|!!/.test(e)) txt(ctx, '!!', rx, ry + 1, `900 15px ${FONT}`, gc, 'center');
          else if (/❓|\?/.test(e)) txt(ctx, '?', rx, ry + 1, `900 16px ${FONT}`, gc, 'center');
          else { ctx.save(); ctx.filter = mine ? 'grayscale(1) brightness(1.1)' : 'grayscale(1) brightness(3)'; ctx.translate(rx, ry); if (e === '👎') ctx.scale(1, 1); txt(ctx, e, 0, 1, `14px ${FONT}`, '#000', 'center'); ctx.restore(); }
        } else txt(ctx, e, rx, ry + 1, `15px ${FONT}`, '#000', 'center');
      }
    } else {
      const w = ew + 14, rx = mine ? bx + bw - w - 8 : bx + 8, ry = by + bh - 4;
      ctx.fillStyle = c.reactBg; ctx.strokeStyle = s.dark ? c.bg : 'rgba(0,0,0,.06)'; ctx.lineWidth = 2;
      rr(ctx, rx, ry, w, 22, 11); ctx.fill(); ctx.stroke();
      txt(ctx, m.reaction, rx + w / 2, ry + 11.5, `14px ${FONT}`, '#000', 'center');
    }
  }
  if (it.avatar) avatar(ctx, p, T.side, by + bh - 28, 28);
  if (it.avTop) { const me = mine ? { name: s.meName || 'You', avatar: s.meAvatar, color: '#8E8E93' } : p; avatar(ctx, me, mine ? W - T.side - T.avTop : T.side, it.top, T.avTop, T.avSq); }
  if (T.timeOut && m.type !== 'date' && it.last !== false) {
    const tf = `10.5px ${FONT}`, tx = mine ? bx - 6 : bx + bw + 6, al = mine ? 'right' : 'left', ty = by + bh - 6 + (m.reaction && !T.reactTop ? 0 : 0);
    if (m.time && T.timeOut !== 'none') txt(ctx, T.time12 ? fmt12(m.time) : m.time, tx, ty, tf, c.metaOut2 || c.meta, al);
    if (mine && T.readOut && m.status === 'read') txt(ctx, T.readOut, tx, ty - 13, tf, c.metaOut2 || c.meta, al);
    if (mine && T.unreadOne && m.status !== 'read') txt(ctx, '1', tx, ty - 13, `700 11px ${FONT}`, '#E6B400', al);
  }
  if (it.receipt) txt(ctx, it.receipt, bx + bw - 2, by + bh + (m.reaction && !T.reactTop ? 16 : 0) + (it.editedY ? 17 : 0) + 11, `${PB(s) === 'imessage' ? 600 : 400} 11.5px ${FONT}`, c.meta, 'right');
}
function drawFlatItem(ctx, s, it, c) {
  const m = it.m;
  if (it.date) {
    ctx.fillStyle = c.line; ctx.fillRect(16, it.by + 8, W - 32, 1);
    const tw = measure(`600 12px ${FONT}`, m.text || 'Today') + 16;
    ctx.fillStyle = c.bg; ctx.fillRect((W - tw) / 2, it.by, tw, 16);
    txt(ctx, m.text || 'Today', W / 2, it.by + 8.5, `600 12px ${FONT}`, c.dateText, 'center'); return;
  }
  const p = person(s, m);
  if (it.first) {
    avatar(ctx, p, 16, it.headY, 40);
    const nf = `600 15.5px ${FONT}`;
    const nameC = s.group || it.mine ? p.color : c.headerText;
    txt(ctx, p.name, 72, it.headY + 9, nf, nameC);
    txt(ctx, m.time ? `Today at ${s.hour && s.hour !== 'auto' ? m.time : fmt12(m.time)}` : 'Today', 72 + measure(nf, p.name) + 8, it.headY + 10, `12px ${FONT}`, c.meta);
  }
  if (it.replyY != null) {
    ctx.strokeStyle = c.meta; ctx.globalAlpha = 0.6; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(36, it.replyY + 14); ctx.lineTo(36, it.replyY + 6); ctx.quadraticCurveTo(36, it.replyY, 42, it.replyY); ctx.lineTo(66, it.replyY); ctx.stroke(); ctx.globalAlpha = 1;
    avatar(ctx, { name: m.quote.name, color: m.quote.color || c.accent }, 70, it.replyY - 8, 16);
    const nf = `600 13px ${FONT}`; txt(ctx, m.quote.name, 90, it.replyY, nf, m.quote.color || c.headerText);
    txt(ctx, fit(`13px ${FONT}`, m.quote.snip, W - 110 - measure(nf, m.quote.name)), 96 + measure(nf, m.quote.name), it.replyY, `13px ${FONT}`, c.meta);
  }
  if (m.type === 'text') it.lines.forEach((l, k) => {
    const ei = l.indexOf('\u2063(edited)');
    if (ei < 0) { if (m.fm) drawFmt(ctx, m.fm, l, it.offs[k], 72, it.by + k * 20 + 10, 15, c.inText, c.accent || '#00A8FC'); else txt(ctx, l, 72, it.by + k * 20 + 10, `15px ${FONT}`, c.inText); return; }
    const head = l.slice(0, ei); txt(ctx, head, 72, it.by + k * 20 + 10, `15px ${FONT}`, c.inText);
    txt(ctx, '(edited)', 72 + measure(`15px ${FONT}`, head), it.by + k * 20 + 11, `11px ${FONT}`, c.meta);
  });
  else if (m.type === 'image') {
    const im = getImg(m.img);
    ctx.save(); rr(ctx, 72, it.by, it.imgW, it.imgH, 8); ctx.clip();
    if (im && !m.viewOnce) cover(ctx, gifFrame(m.img) || im, 72, it.by, it.imgW, it.imgH); else { ctx.fillStyle = c.field; ctx.fillRect(72, it.by, it.imgW, it.imgH); if (m.viewOnce) txt(ctx, '① View once photo', 72 + it.imgW / 2, it.by + it.imgH / 2, `600 14px ${FONT}`, c.meta, 'center'); }
    ctx.restore();
    if (isGif(m.img) && !m.viewOnce) gifBadge(ctx, 80, it.by + 8);
    if (it.capLines) it.capLines.forEach((l, k) => txt(ctx, l, 72, it.capY + k * 20 + 10, `15px ${FONT}`, c.inText));
  } else if (m.type === 'sticker') {
    const im = getImg(m.img);
    if (im) contain(ctx, im, 72, it.by, 120, 120); else txt(ctx, m.text || '🙂', 132, it.by + 62, `84px ${FONT}`, '#000', 'center');
  } else {
    if (CARD_T.has(m.type)) { ctx.fillStyle = c.field; rr(ctx, 72, it.by, 260, it.fh, 10); ctx.fill(); drawCard(ctx, s, m, 72, it.by, 260, c.inText, c.meta, c.accent || '#5865F2', 15, 10); }
    else {
    ctx.fillStyle = c.field; rr(ctx, 72, it.by, 240, 48, 8); ctx.fill();
    if (m.type === 'voice') {
      ctx.fillStyle = c.accent; ctx.beginPath(); ctx.arc(96, it.by + 24, 13, 0, 7); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(92, it.by + 17); ctx.lineTo(102, it.by + 24); ctx.lineTo(92, it.by + 31); ctx.fill();
      ctx.fillStyle = c.meta; ctx.fillRect(118, it.by + 23, 130, 2);
      txt(ctx, m.dur || '0:12', 300, it.by + 24, `12px ${FONT}`, c.meta, 'right');
    } else {
      const missed = /missed|declined|no-answer/.test(m.call);
      IC.phone(ctx, 84, it.by + 24, missed ? '#F23F43' : '#23A55A');
      txt(ctx, `${p.name} ${missed ? 'missed a call' : 'started a call'}`, 112, it.by + 18, `600 14px ${FONT}`, c.inText);
      txt(ctx, m.text || (m.dur || '12 min'), 112, it.by + 34, `12px ${FONT}`, c.meta);
    }
    }
  }
  if (m.reaction) {
    const w = measure(`14px ${FONT}`, m.reaction) + 30;
    ctx.fillStyle = c.reactBg; ctx.strokeStyle = c.accent; ctx.lineWidth = 1;
    rr(ctx, 72, it.reactY, w, 24, 8); ctx.fill(); ctx.stroke();
    txt(ctx, m.reaction, 80, it.reactY + 12.5, `14px ${FONT}`, '#000');
    txt(ctx, '1', 72 + w - 9, it.reactY + 12.5, `600 12px ${FONT}`, c.inText, 'right');
  }
  if (m.thread) { const ty = it.threadY + 11, who = (s.people || []).slice(0, 3);
    who.forEach((p, k) => avatar(ctx, { name: p.name, avatar: p.avatar, color: p.color }, 72 + k * 16, ty - 10, 20));
    const tx = 72 + Math.max(1, who.length) * 16 + 10, lbl = /^\d+$/.test(String(m.thread).trim()) ? m.thread + (m.thread == 1 ? ' reply' : ' replies') : m.thread;
    txt(ctx, lbl, tx, ty, `600 13.5px ${FONT}`, c.link || c.accent || '#1264A3'); if (m.threadLast) txt(ctx, m.threadLast, tx + measure(`600 13.5px ${FONT}`, lbl) + 8, ty, `13px ${FONT}`, c.meta); }
}
// Network: 'auto' | 'wifi' | '5G' | 'LTE' | '4G' | '3G' | 'none'. Signal 0–100 lights 0–4 bars.
const sigBars = (v) => { const g = clamp(v == null ? 100 : +v, 0, 100); return g <= 0 ? 0 : Math.max(1, Math.ceil(g / 25)); };
function netState(s) {
  const bars = sigBars(s.signal);
  const net = s.network || 'auto';
  return { bars, bars2: s.dualSim ? sigBars(s.signal2 ?? 75) : -1, net, wifi: (net === 'auto' || net === 'wifi') && bars > 0, label: /^(5G|LTE|4G|3G|E)$/.test(net) && bars > 0 ? net : '' };
}
function statusBar(ctx, s, color) {
  if (s.show && s.show.status === false) return;
  if (s.os === 'android') return statusBarAndroid(ctx, s, color);
  const N = netState(s);
  hitAdd(ctx, 'status', 'time', 4, 0, 108, SB); hitAdd(ctx, 'status', 'signal', W - 132, 0, 76, SB); hitAdd(ctx, 'status', 'battery', W - 56, 0, 56, SB);
  txt(ctx, s.clock || '9:41', 56, 25, `600 16px ${FONT}`, color, 'center');
  ctx.fillStyle = color;
  let x = W - 100;
  if (N.net === 'none' || N.bars === 0) { txt(ctx, N.net === 'none' ? 'No Service' : 'SOS', W - 62, 25, `600 13px ${FONT}`, color, 'right'); x = null; }
  else if (N.bars2 >= 0) [[N.bars, 23.6], [N.bars2, 31]].forEach(([n, base]) => [2.4, 3.6, 4.8, 6].forEach((h, i) => { ctx.globalAlpha = i < n ? 1 : 0.3; rr(ctx, x + 1 + i * 3.9 - (N.label ? 18 : 0), base - h, 2.6, h, 0.8); ctx.fill(); }));
  else [4, 6.5, 9, 11.5].forEach((h, i) => { ctx.globalAlpha = i < N.bars ? 1 : 0.3; rr(ctx, x + i * 4.6 - (N.label ? 18 : 0), 30 - h, 3, h, 1); ctx.fill(); });
  ctx.globalAlpha = 1;
  if (N.label) txt(ctx, N.label, W - 76, 25.5, `600 13px ${FONT}`, color, 'center');
  else if (N.wifi) {
    const lit = Math.min(3, Math.ceil(N.bars * 3 / 4));
    ctx.strokeStyle = color; ctx.lineWidth = 1.9; ctx.lineCap = 'round';
    [9, 5.6].forEach((r, i) => { ctx.globalAlpha = 2 - i < lit ? 1 : 0.3; ctx.beginPath(); ctx.arc(W - 70, 30.5, r, -Math.PI * 0.75, -Math.PI * 0.25); ctx.stroke(); });
    ctx.globalAlpha = 1; ctx.beginPath(); ctx.arc(W - 70, 29.5, 1.8, 0, 7); ctx.fill();
  }
  const b = clamp(+s.battery || 0, 0, 100);
  ctx.strokeStyle = color; ctx.globalAlpha = 0.4; ctx.lineWidth = 1; rr(ctx, W - 54.5, 19.5, 25, 12, 3.5); ctx.stroke(); rr(ctx, W - 28.5, 23.5, 2, 4, 1); ctx.fill(); ctx.globalAlpha = 1;
  ctx.fillStyle = b <= 20 ? '#FF3B30' : color; rr(ctx, W - 52.5, 21.5, Math.max(1.5, 21 * b / 100), 8, 2); ctx.fill();
}
function statusBarAndroid(ctx, s, color) {
  const N = netState(s), y = 24;
  const clk = String(s.clock || '9:41').replace(/\s*[AP]M$/i, '');
  txt(ctx, clk, 22, y, `500 15px ${FONT}`, color);
  const b = clamp(+s.battery || 0, 0, 100);
  // battery (vertical) + percentage
  const bx = W - 26;
  ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 1.4;
  rr(ctx, bx, y - 8, 9, 15, 2); ctx.stroke(); ctx.fillRect(bx + 3, y - 10, 3, 2);
  ctx.fillStyle = b <= 15 ? '#F44336' : color; const fh = 12 * b / 100; ctx.fillRect(bx + 1.5, y + 5.5 - fh, 6, fh);
  txt(ctx, `${Math.round(b)}%`, bx - 5, y, `500 13px ${FONT}`, color, 'right');
  let x = bx - 5 - measure(`500 13px ${FONT}`, `${Math.round(b)}%`) - 10;
  // signal triangle
  ctx.fillStyle = color; ctx.globalAlpha = 0.3; ctx.beginPath(); ctx.moveTo(x, y - 7); ctx.lineTo(x, y + 7); ctx.lineTo(x - 14, y + 7); ctx.closePath(); ctx.fill();
  ctx.globalAlpha = 1;
  if (N.net !== 'none' && N.bars) { const k = N.bars / 4; ctx.save(); ctx.beginPath(); ctx.rect(x - 14, y - 7, 14 * k, 14); ctx.clip(); ctx.beginPath(); ctx.moveTo(x, y - 7); ctx.lineTo(x, y + 7); ctx.lineTo(x - 14, y + 7); ctx.closePath(); ctx.fill(); ctx.restore(); }
  else stroke(ctx, [[x - 6, y - 1], [x - 1, y + 4]], color, 1.5);
  if (N.bars2 >= 0) { x -= 18; ctx.fillStyle = color; ctx.globalAlpha = 0.3; ctx.beginPath(); ctx.moveTo(x, y - 7); ctx.lineTo(x, y + 7); ctx.lineTo(x - 14, y + 7); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
    if (N.net !== 'none' && N.bars2) { ctx.save(); ctx.beginPath(); ctx.rect(x - 14, y - 7, 14 * N.bars2 / 4, 14); ctx.clip(); ctx.beginPath(); ctx.moveTo(x, y - 7); ctx.lineTo(x, y + 7); ctx.lineTo(x - 14, y + 7); ctx.closePath(); ctx.fill(); ctx.restore(); } }
  hitAdd(ctx, 'status', 'time', 4, 0, 84, SB); { const pct = bx - 5 - measure(`500 13px ${FONT}`, `${Math.round(b)}%`) - 4; hitAdd(ctx, 'status', 'battery', pct, 0, W - pct, SB); hitAdd(ctx, 'status', 'signal', x - 44, 0, pct - (x - 44), SB); }
  x -= 22;
  if (N.label) { txt(ctx, N.label, x + 6, y, `600 11px ${FONT}`, color, 'right'); }
  else if (N.wifi) {
    ctx.save(); ctx.beginPath(); ctx.moveTo(x - 1, y + 7); ctx.arc(x - 1, y + 7, 13, -Math.PI * 0.75, -Math.PI * 0.25); ctx.closePath();
    ctx.globalAlpha = 0.3; ctx.fill(); ctx.clip();
    ctx.globalAlpha = 1; ctx.beginPath(); ctx.moveTo(x - 1, y + 7); ctx.arc(x - 1, y + 7, 13 * Math.min(1, 0.35 + N.bars * 0.17), -Math.PI * 0.75, -Math.PI * 0.25); ctx.closePath(); ctx.fill(); ctx.restore();
  }
}
/* per-app chrome: each app describes its own header and typing bar (current app layouts) */
const pickSpec = (s, a, andr) => s.os === 'android' ? (andr || (a && !a.glass ? a : null)) : (a || null);
const chatBgAt = (s, T, c, end) => (T.bgGrad && !s.dark ? T.bgGrad[end ? 1 : 0] : c.bg);
function glass(ctx, s, x, y, w, h, r) {
  ctx.save(); ctx.shadowColor = s.dark ? 'rgba(0,0,0,.5)' : 'rgba(0,0,0,.13)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 3;
  ctx.fillStyle = s.dark ? 'rgba(26,26,28,.9)' : 'rgba(255,255,255,.86)'; rr(ctx, x, y, w, h, r); ctx.fill(); ctx.restore();
  ctx.strokeStyle = s.dark ? 'rgba(255,255,255,.12)' : 'rgba(255,255,255,1)'; ctx.lineWidth = 1; rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, Math.max(0, r - 0.5)); ctx.stroke();
}
const GL = {
  arrowL(ctx, x, y, c) { stroke(ctx, [[x + 9, y], [x - 8, y]], c, 2.2); stroke(ctx, [[x - 1, y - 7], [x - 8, y], [x - 1, y + 7]], c, 2.2); },
  search(ctx, x, y, c) { ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x - 2, y - 2, 7, 0, 7); ctx.stroke(); stroke(ctx, [[x + 3, y + 3], [x + 8, y + 8]], c, 2.2); },
  menu(ctx, x, y, c) { [-6, 0, 6].forEach((d) => stroke(ctx, [[x - 9, y + d], [x + 9, y + d]], c, 2)); },
  dotsV(ctx, x, y, c) { ctx.fillStyle = c; [-6, 0, 6].forEach((d) => { ctx.beginPath(); ctx.arc(x, y + d, 2, 0, 7); ctx.fill(); }); },
  info(ctx, x, y, c) { ctx.strokeStyle = c; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(x, y, 10, 0, 7); ctx.stroke(); stroke(ctx, [[x, y - 1], [x, y + 5]], c, 2); ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y - 5, 1.4, 0, 7); ctx.fill(); },
  shield(ctx, x, y, c) { ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x, y - 10); ctx.lineTo(x + 8, y - 7); ctx.lineTo(x + 8, y); ctx.quadraticCurveTo(x + 7, y + 7, x, y + 10); ctx.quadraticCurveTo(x - 7, y + 7, x - 8, y); ctx.lineTo(x - 8, y - 7); ctx.closePath(); ctx.stroke(); },
  sticker(ctx, x, y, c) { ctx.strokeStyle = c; ctx.lineWidth = 1.8; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x - 9, y - 6); ctx.quadraticCurveTo(x - 9, y - 9, x - 6, y - 9); ctx.lineTo(x + 6, y - 9); ctx.quadraticCurveTo(x + 9, y - 9, x + 9, y - 6); ctx.lineTo(x + 9, y + 1); ctx.lineTo(x + 1, y + 9); ctx.lineTo(x - 6, y + 9); ctx.quadraticCurveTo(x - 9, y + 9, x - 9, y + 6); ctx.closePath(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x + 9, y + 1); ctx.lineTo(x + 4, y + 1); ctx.quadraticCurveTo(x + 1, y + 1, x + 1, y + 4); ctx.lineTo(x + 1, y + 9); ctx.stroke(); },
  gif(ctx, x, y, c) { ctx.strokeStyle = c; ctx.lineWidth = 1.8; rr(ctx, x - 12, y - 8, 24, 16, 4); ctx.stroke(); txt(ctx, 'GIF', x, y + 0.5, `800 8.5px ${FONT}`, c, 'center'); },
  hash(ctx, x, y, c) { txt(ctx, '#', x, y + 1, `500 21px ${FONT}`, c, 'center'); },
  at(ctx, x, y, c) { txt(ctx, '@', x, y + 1, `500 19px ${FONT}`, c, 'center'); },
  aa(ctx, x, y, c) { txt(ctx, 'Aa', x, y + 1, `600 15px ${FONT}`, c, 'center'); },
  gift(ctx, x, y, c) { ctx.strokeStyle = c; ctx.lineWidth = 1.8; rr(ctx, x - 8, y - 3, 16, 11, 2); ctx.stroke(); rr(ctx, x - 9, y - 7, 18, 4, 1.5); ctx.stroke(); stroke(ctx, [[x, y - 7], [x, y + 8]], c, 1.8); },
  apps(ctx, x, y, c) { ctx.fillStyle = c; [[-5, -5], [3, -5], [-5, 3], [3, 3]].forEach(([a, b]) => { rr(ctx, x + a - 1, y + b - 1, 6, 6, 2); ctx.fill(); }); },
  flag(ctx, x, y, c) { stroke(ctx, [[x - 7, y + 10], [x - 7, y - 9]], c, 2); ctx.strokeStyle = c; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(x - 7, y - 9); ctx.lineTo(x + 8, y - 9); ctx.lineTo(x + 4, y - 4); ctx.lineTo(x + 8, y + 1); ctx.lineTo(x - 7, y + 1); ctx.stroke(); },
  thumb(ctx, x, y) { txt(ctx, '👍', x, y + 1, `22px ${FONT}`, '#000', 'center'); },
  huddle(ctx, x, y, c) { ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y + 1, 8, Math.PI, 0); ctx.stroke(); ctx.fillStyle = c; rr(ctx, x - 10, y + 1, 5, 8, 2); ctx.fill(); rr(ctx, x + 5, y + 1, 5, 8, 2); ctx.fill(); },
  pay(ctx, x, y, c) { ctx.strokeStyle = c; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(x, y, 11, 0, 7); ctx.stroke(); txt(ctx, '\u20B9', x, y + 1, `600 13px ${FONT}`, c, 'center'); },
  micG(ctx, x, y) { ctx.fillStyle = '#31B861'; ctx.beginPath(); ctx.arc(x, y, 16, 0, 7); ctx.fill(); ctx.save(); ctx.translate(x, y + 1); ctx.scale(0.8, 0.8); IC.mic(ctx, 0, 0, '#06140C'); ctx.restore(); },
  voice(ctx, x, y, c) { ctx.strokeStyle = c; ctx.lineWidth = 1.8; [3, 7].forEach((r) => { ctx.beginPath(); ctx.arc(x - 4, y, r, -0.9, 0.9); ctx.stroke(); }); ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x - 4, y, 1.4, 0, 7); ctx.fill(); },
};
function icon(ctx, s, c, name, x, y, col) {
  let mode = '', n = name; const last = name.slice(-1);
  if (/[FAO]/.test(last) && name.length > 1 && name !== 'aa') { mode = last; n = name.slice(0, -1); }
  if (mode === 'F') { ctx.fillStyle = c.field; ctx.beginPath(); ctx.arc(x, y, 18, 0, 7); ctx.fill(); }
  if (mode === 'A') { ctx.fillStyle = c.send || c.accent; ctx.beginPath(); ctx.arc(x, y, 19, 0, 7); ctx.fill(); col = '#FFFFFF'; }
  if (mode === 'O') { ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(x, y, 14, 0, 7); ctx.stroke(); }
  const sc = mode === 'O' ? 0.72 : 1;
  if (sc !== 1) { ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.translate(-x, -y); }
  if (n === 'plus') IC.plus(ctx, x, y, col, 8);
  else if (n === 'back') IC.back(ctx, x - 3, y, col);
  else if (n === 'video') IC.video(ctx, x - 10, y, col);
  else if (n === 'phone') IC.phone(ctx, x - 9, y, col);
  else if (n === 'send') IC.send(ctx, x, y, col);
  else if (IC[n] && ['camera', 'mic', 'smile', 'image', 'clip', 'dots'].includes(n)) IC[n](ctx, x, y, col);
  else if (GL[n]) GL[n](ctx, x, y, col);
  if (sc !== 1) ctx.restore();
}
/* Instagram DM on iOS 26: round glass buttons, photo + name > + handle */
function igCircle(ctx, s, cx, cy) {
  ctx.save(); if (!s.dark) { ctx.shadowColor = 'rgba(0,0,0,.12)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 2; }
  ctx.fillStyle = s.dark ? 'rgba(255,255,255,.1)' : 'rgba(255,255,255,.94)'; ctx.beginPath(); ctx.arc(cx, cy, 21.9, 0, 7); ctx.fill(); ctx.restore();
  const g = ctx.createLinearGradient(cx, cy - 22, cx, cy + 22); g.addColorStop(0, s.dark ? 'rgba(255,255,255,.2)' : 'rgba(255,255,255,1)'); g.addColorStop(0.5, s.dark ? 'rgba(255,255,255,.04)' : 'rgba(0,0,0,.04)'); g.addColorStop(1, s.dark ? 'rgba(255,255,255,.12)' : 'rgba(0,0,0,.08)');
  ctx.strokeStyle = g; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(cx, cy, 21.4, 0, 7); ctx.stroke();
}
const IGI = {
  effects(ctx, x, y, c) {
    ctx.save(); ctx.strokeStyle = c; ctx.fillStyle = c; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
    const bx = x + 4.7, by = y - 4.4, fx = x - 3.8, fy = y + 4.6;
    // the plus bubble sits in front; the face is cut where they overlap
    ctx.beginPath(); ctx.arc(bx, by, 7.9, 0, 7); ctx.stroke();
    stroke(ctx, [[bx - 3.6, by], [bx + 3.6, by]], c, 2.5); stroke(ctx, [[bx, by - 3.6], [bx, by + 3.6]], c, 2.5);
    ctx.save(); ctx.beginPath(); ctx.rect(x - 22, y - 22, 44, 44); ctx.moveTo(bx + 10.6, by); ctx.arc(bx, by, 10.6, 0, Math.PI * 2, true); ctx.clip('evenodd');
    ctx.beginPath(); ctx.arc(fx, fy, 8.5, 0, 7); ctx.stroke(); ctx.restore();
    ctx.beginPath(); ctx.arc(fx - 3, fy - 1.6, 1.25, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(fx + 2.6, fy - 1.6, 1.25, 0, 7); ctx.fill();
    ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(fx - 0.2, fy + 0.4, 3.9, 0.22 * Math.PI, 0.78 * Math.PI); ctx.stroke(); ctx.restore();
  },
  phone(ctx, x, y, c) {
    ctx.save(); ctx.translate(x + 0.4, y); ctx.scale(1.1, 1.1); ctx.strokeStyle = c; ctx.lineWidth = 2.3; ctx.lineJoin = 'round';
    const p = new Path2D('M-7.6 -9.6 L-4.2 -9.9 Q-3.2 -9.9 -2.8 -9 L-1 -4.8 Q-0.6 -3.9 -1.4 -3.2 L-3.4 -1.6 Q-1.4 2.6 2.4 4.6 L4 2.6 Q4.7 1.8 5.6 2.2 L9.6 4 Q10.4 4.4 10.4 5.4 L10.2 8.4 Q10 10 8.4 10.1 Q-2 10 -8.6 3 Q-10.4 -0.8 -10.1 -7.6 Q-9.9 -9.4 -7.6 -9.6 Z');
    ctx.stroke(p); ctx.restore();
  },
  tag(ctx, x, y, c) {
    ctx.save(); ctx.translate(x - 0.4, y - 0.4); ctx.rotate(Math.PI * 1.25); ctx.scale(1.12, 1.12); ctx.strokeStyle = c; ctx.fillStyle = c; ctx.lineWidth = 2.2; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(-10.5, -4.6); ctx.quadraticCurveTo(-10.5, -7, -8.1, -7); ctx.lineTo(3.4, -7); ctx.quadraticCurveTo(4.6, -7, 5.4, -6.1); ctx.lineTo(10.4, -1.1); ctx.quadraticCurveTo(11.4, 0, 10.4, 1.1); ctx.lineTo(5.4, 6.1); ctx.quadraticCurveTo(4.6, 7, 3.4, 7); ctx.lineTo(-8.1, 7); ctx.quadraticCurveTo(-10.5, 7, -10.5, 4.6); ctx.closePath(); ctx.stroke();
    ctx.beginPath(); ctx.arc(3.2, 0, 1.8, 0, 7); ctx.fill(); ctx.restore();
  },
  camera(ctx, x, y, bg) {
    ctx.fillStyle = '#FFFFFF'; rr(ctx, x - 9.25, y - 9.25, 18.5, 18.5, 5.4); ctx.fill();
    ctx.strokeStyle = bg; ctx.lineWidth = 2.1; ctx.beginPath(); ctx.arc(x, y, 3.45, 0, 7); ctx.stroke();
  },
  mic(ctx, x, y, c) {
    ctx.save(); ctx.strokeStyle = c; ctx.lineWidth = 2.1; ctx.lineCap = 'round';
    rr(ctx, x - 5, y - 10.6, 10, 15.4, 5); ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y - 1.2, 7.8, 0, Math.PI); ctx.stroke();
    stroke(ctx, [[x, y + 6.6], [x, y + 9.8]], c, 2.1); stroke(ctx, [[x - 3.8, y + 9.9], [x + 3.8, y + 9.9]], c, 2.1); ctx.restore();
  },
  gallery(ctx, x, y, c) {
    ctx.save(); ctx.strokeStyle = c; ctx.lineWidth = 2.1; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    rr(ctx, x - 9.8, y - 9.8, 19.6, 19.6, 5); ctx.stroke();
    ctx.beginPath(); ctx.arc(x - 3.6, y - 3.8, 2, 0, 7); ctx.fillStyle = c; ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - 9.6, y + 2.6); ctx.bezierCurveTo(x - 5.6, y - 0.2, x - 2.6, y + 1.2, x + 0.2, y + 4.4); ctx.bezierCurveTo(x + 2.6, y + 7.2, x + 5.4, y + 1.2, x + 9.6, y + 1.6); ctx.stroke(); ctx.restore();
  },
  bubble(ctx, x, y, c) {
    ctx.save(); ctx.strokeStyle = c; ctx.fillStyle = c; ctx.lineWidth = 2.1; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(x - 5.2, y - 10); ctx.lineTo(x + 5.2, y - 10); ctx.quadraticCurveTo(x + 9.8, y - 10, x + 9.8, y - 5.4); ctx.lineTo(x + 9.8, y + 1.6); ctx.quadraticCurveTo(x + 9.8, y + 6.2, x + 5.2, y + 6.2);
    ctx.lineTo(x + 3, y + 6.2); ctx.lineTo(x, y + 10.4); ctx.lineTo(x - 3, y + 6.2); ctx.lineTo(x - 5.2, y + 6.2); ctx.quadraticCurveTo(x - 9.8, y + 6.2, x - 9.8, y + 1.6); ctx.lineTo(x - 9.8, y - 5.4); ctx.quadraticCurveTo(x - 9.8, y - 10, x - 5.2, y - 10); ctx.closePath(); ctx.stroke();
    for (const dx of [-5, 0, 5]) { ctx.beginPath(); ctx.arc(x + dx, y - 1.6, 1.35, 0, 7); ctx.fill(); } ctx.restore();
  },
  video(ctx, x, y, c) {
    ctx.save(); ctx.strokeStyle = c; ctx.lineWidth = 2.3; ctx.lineJoin = 'round';
    rr(ctx, x - 11.6, y - 7.6, 15.6, 15.2, 4.2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 4, y - 2.2); ctx.lineTo(x + 9.6, y - 5.8); ctx.quadraticCurveTo(x + 11.6, y - 6.8, x + 11.6, y - 4.6); ctx.lineTo(x + 11.6, y + 4.6); ctx.quadraticCurveTo(x + 11.6, y + 6.8, x + 9.6, y + 5.8); ctx.lineTo(x + 4, y + 2.2); ctx.stroke(); ctx.restore();
  },
  info(ctx, x, y, c) {
    ctx.save(); ctx.strokeStyle = c; ctx.fillStyle = c; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(x, y, 10.4, 0, 7); ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y - 4.6, 1.5, 0, 7); ctx.fill(); stroke(ctx, [[x, y - 0.8], [x, y + 5.2]], c, 2.3); ctx.restore();
  },
  sticker(ctx, x, y, c) {
    ctx.save(); ctx.strokeStyle = c; ctx.fillStyle = c; ctx.lineWidth = 2.1; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - 4.8, y - 9.8); ctx.lineTo(x + 4.8, y - 9.8); ctx.quadraticCurveTo(x + 9.8, y - 9.8, x + 9.8, y - 4.8); ctx.lineTo(x + 9.8, y + 0.6); ctx.lineTo(x + 0.6, y + 9.8); ctx.lineTo(x - 4.8, y + 9.8); ctx.quadraticCurveTo(x - 9.8, y + 9.8, x - 9.8, y + 4.8); ctx.lineTo(x - 9.8, y - 4.8); ctx.quadraticCurveTo(x - 9.8, y - 9.8, x - 4.8, y - 9.8); ctx.closePath(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 9.8, y + 0.6); ctx.lineTo(x + 4.4, y + 0.6); ctx.quadraticCurveTo(x + 0.6, y + 0.6, x + 0.6, y + 4.4); ctx.lineTo(x + 0.6, y + 9.8); ctx.stroke();
    ctx.beginPath(); ctx.arc(x - 3.6, y - 3.2, 1.3, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(x + 2.6, y - 3.2, 1.3, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - 5, y + 1.6); ctx.quadraticCurveTo(x - 3, y + 4.4, x - 0.6, y + 4.4); ctx.stroke(); ctx.restore();
  },
  gif(ctx, x, y, c) {
    ctx.save(); ctx.strokeStyle = c; ctx.lineWidth = 2.1; rr(ctx, x - 10.6, y - 8.4, 21.2, 16.8, 4.6); ctx.stroke(); ctx.restore();
    txt(ctx, 'GIF', x, y + 0.4, `700 8.6px ${FONT}`, c, 'center');
  },
  heart(ctx, x, y, c) {
    ctx.save(); ctx.strokeStyle = c; ctx.lineWidth = 2.1; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(x, y + 9); ctx.bezierCurveTo(x - 4, y + 5.6, x - 10.4, y + 1.2, x - 10.4, y - 3.6); ctx.bezierCurveTo(x - 10.4, y - 7.4, x - 7.6, y - 9.6, x - 5, y - 9.6); ctx.bezierCurveTo(x - 2.8, y - 9.6, x - 1, y - 8.4, x, y - 6.4); ctx.bezierCurveTo(x + 1, y - 8.4, x + 2.8, y - 9.6, x + 5, y - 9.6); ctx.bezierCurveTo(x + 7.6, y - 9.6, x + 10.4, y - 7.4, x + 10.4, y - 3.6); ctx.bezierCurveTo(x + 10.4, y + 1.2, x + 4, y + 5.6, x, y + 9); ctx.closePath(); ctx.stroke(); ctx.restore();
  },
  plusO(ctx, x, y, c) {
    ctx.save(); ctx.strokeStyle = c; ctx.lineWidth = 2.1; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(x, y, 10.3, 0, 7); ctx.stroke();
    stroke(ctx, [[x - 5.6, y], [x + 5.6, y]], c, 2.1); stroke(ctx, [[x, y - 5.6], [x, y + 5.6]], c, 2.1); ctx.restore();
  },
};
/* optional button looks for the three right-hand header buttons */
const IGB = {
  effects: { g: ['#3B6CF6', '#8A2BE2'], soft: '#E4D9FB', ink: '#5B2BE0' },
  phone: { g: ['#3DC45E', '#0A8A3A'], soft: '#DDEFD9', ink: '#178A22' },
  tag: { g: ['#FFB300', '#FF5A1F'], soft: '#FBE6CF', ink: '#E08A00', ringG: ['#FFA000', '#FF2D6F'] },
};
function igBtnBg(ctx, s, style, k, x, y) {
  const b = IGB[k], r = 21.9;
  if (style === 'solid') {
    const g = ctx.createLinearGradient(x - r, y - r, x + r, y + r); g.addColorStop(0, b.g[0]); g.addColorStop(1, b.g[1]);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); return '#FFFFFF';
  }
  if (style === 'soft') {
    ctx.save(); ctx.globalAlpha = s.dark ? 0.24 : 1; ctx.fillStyle = s.dark ? b.ink : b.soft; rr(ctx, x - r, y - r, r * 2, r * 2, 13); ctx.fill(); ctx.restore();
    ctx.strokeStyle = s.dark ? 'rgba(255,255,255,.14)' : 'rgba(0,0,0,.07)'; ctx.lineWidth = 1; rr(ctx, x - r + 0.5, y - r + 0.5, r * 2 - 1, r * 2 - 1, 12.5); ctx.stroke();
    return s.dark ? '#FFFFFF' : b.ink;
  }
  // ring
  ctx.fillStyle = s.dark ? '#0B1014' : '#FFFFFF'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  const rg = b.ringG || b.g, g = ctx.createLinearGradient(x - r, y - r, x + r, y + r); g.addColorStop(0, rg[0]); g.addColorStop(1, rg[1]);
  ctx.strokeStyle = g; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(x, y, r - 1.3, 0, 7); ctx.stroke();
  return k === 'phone' ? '#178A22' : (s.dark ? '#FFFFFF' : '#2A2A2A');
}
const IG_HDR = [['effects', 'Effects'], ['phone', 'Voice call'], ['tag', 'Tag'], ['video', 'Video call'], ['info', 'Info']];
const IG_BAR = [['mic', 'Voice'], ['gallery', 'Photo'], ['bubble', 'Chat'], ['sticker', 'Sticker'], ['gif', 'GIF'], ['heart', 'Heart'], ['plusO', 'Plus']];
const igHdrKeys = (s) => (Array.isArray(s.igHdr) ? s.igHdr : ['effects', 'phone', 'tag']).filter((k) => IGI[k]).slice(0, 3);
const igBarKeys = (s) => (Array.isArray(s.igBar) ? s.igBar : ['mic', 'gallery', 'bubble', 'plusO']).filter((k) => IGI[k]).slice(0, 4);
function igUpIcon(ctx, im, x, y, box = 26, clip = true) {
  const sc = Math.min(box / im.naturalWidth, box / im.naturalHeight), w = im.naturalWidth * sc, h = im.naturalHeight * sc;
  ctx.save(); if (clip) { ctx.beginPath(); ctx.arc(x, y, 21.4, 0, 7); ctx.clip(); } ctx.drawImage(im, x - w / 2, y - h / 2, w, h); ctx.restore();
}
function igHead(ctx, s, c, hp, sub, hy) {
  const ink = s.dark ? '#FFFFFF' : '#000000';
  if (s.igBtn !== 'plain') igCircle(ctx, s, 37.8, hy);
  { const up = getImg(s.igIcons?.back); if (up) igUpIcon(ctx, up, 37.8, hy); else { ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; stroke(ctx, [[42.7, hy - 10.3], [32.1, hy], [42.7, hy + 10.3]], ink, 2.8); ctx.restore(); } }
  hitAdd(ctx, 'unread', '', 16, hy - 22, 44, 44);
  avatar(ctx, hp, 71.4, hy - 16.1, 32.2);
  if (isOnlineSub(s.subtitle) && !s.group) { ctx.fillStyle = '#1CD14F'; ctx.strokeStyle = c.header || (s.dark ? '#0B1014' : '#fff'); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(100.4, hy + 11.5, 5.2, 0, 7); ctx.fill(); ctx.stroke(); }
  const keys = igHdrKeys(s), slots = [356.2, 300.7, 245.2].slice(0, keys.length).reverse();
  const nf = `700 15.4px ${FONT}`, sf = `13.2px ${FONT}`, nx = 114.4, maxW = (keys.length ? slots[0] - 30 : W - 16) - nx;
  const nm = fit(nf, s.title, maxW - (s.verified ? 18 : 0) - 14), nw = measure(nf, nm), ny = sub ? hy - 7.4 : hy;
  txt(ctx, nm, nx, ny, nf, c.headerText);
  let ex = nx + nw;
  if (s.verified) { IC.badge(ctx, ex + 9, ny, 6.5, '#0095F6'); ex += 17; }
  stroke(ctx, [[ex + 8, ny - 5.2], [ex + 13.2, ny], [ex + 8, ny + 5.2]], c.headerText, 1.7);
  if (sub) txt(ctx, fit(sf, sub, maxW), nx, hy + 10.6, sf, s.dark ? 'rgba(255,255,255,.72)' : '#6B6F75');
  const style = s.igBtn || 'glass';
  keys.forEach((k, i) => {
    const x = slots[i]; callHit(ctx, k, x, hy);
    const col = style === 'plain' ? ink : style === 'glass' ? (igCircle(ctx, s, x, hy), ink) : igBtnBg(ctx, s, style, k, x, hy);
    const up = getImg(s.igIcons?.[k]);
    if (up) igUpIcon(ctx, up, x, hy); else IGI[k](ctx, x, hy, col);
  });
}
function igBar(ctx, s, c, y, SH, f) {
  const cy = SH - 62, text = f.input || '', ink = s.dark ? '#FFFFFF' : '#000000';
  ctx.fillStyle = c.input; ctx.fillRect(0, y, W, SH - y);
  ctx.fillStyle = c.field; rr(ctx, 8.5, cy - 21.65, 373, 43.3, 21.65); ctx.fill();
  const cam = ctx.createLinearGradient(13, cy - 17, 47, cy + 17); cam.addColorStop(0, '#4D50F4'); cam.addColorStop(1, '#5856FA');
  ctx.fillStyle = cam; ctx.beginPath(); ctx.arc(29.9, cy, 16.8, 0, 7); ctx.fill(); IGI.camera(ctx, 29.9, cy - 0.3, '#5153F7');
  const tf = `16px ${FONT}`, tx = 57.2;
  if (text) {
    let shown = text; while (measure(tf, shown) > 262 - tx && shown.length > 1) shown = shown.slice(1);
    txt(ctx, shown, tx, cy, tf, c.headerText);
    if (caretOn(f)) { ctx.fillStyle = '#5153F7'; ctx.fillRect(tx + measure(tf, shown) + 1, cy - 10, 2, 20); }
    ctx.fillStyle = '#5153F7'; rr(ctx, 326, cy - 16, 50, 32, 16); ctx.fill(); IC.send(ctx, 351, cy, '#FFFFFF');
  } else {
    txt(ctx, 'Message...', tx + (f.caret ? 3 : 0), cy, tf, c.placeholder); if (f.caret === true) { ctx.fillStyle = '#5153F7'; ctx.fillRect(tx - 1, cy - 10, 2, 20); }
    const bk = igBarKeys(s), bx = [350.1, 310.5, 270.8, 233.2].slice(0, bk.length).reverse();
    bk.forEach((k, i) => { const up = getImg(s.igIcons?.[k]); if (up) igUpIcon(ctx, up, bx[i], cy, 24, false); else IGI[k](ctx, bx[i], cy, ink); });
  }
}
function hdrSpec(ctx, s, T, c, H, hp, sub, hy, left, f) {
  const G = !!H.glass, ink = G ? c.headerText : c[H.ic || 'icon'], bk = G ? c.headerText : c[H.backC || H.ic || 'icon'];
  const unN = parseInt(s.unread, 10), un = unN > 0 ? (unN > 99 ? '99+' : String(unN)) : '';
  const stack = H.center === 'stack', rowY = G && stack ? SB + 28 : hy;
  let x = G ? 10 : 10;
  if (H.back !== 'none') {
    if (G) { const uf = `600 15px ${FONT}`, bw = 44 + (un ? measure(uf, un) + 4 : 0); glass(ctx, s, x, rowY - 22, bw, 44, 22); IC.back(ctx, x + 15, rowY, bk); if (un) txt(ctx, un, x + 30, rowY, uf, bk); hitAdd(ctx, 'unread', '', x, rowY - 22, bw, 44); x += bw + 8; }
    else { if (H.back === 'arrow') GL.arrowL(ctx, x + 12, rowY, bk); else IC.back(ctx, x + 4, rowY, bk); x += 30; if (H.backText) { txt(ctx, H.backText, x - 6, rowY, `17px ${FONT}`, bk); x += measure(`17px ${FONT}`, H.backText) + 4; } }
  }
  let rx = W - 10; const R = H.right || [];
  if (H.avRight) { avatar(ctx, hp, W - 10 - H.avRight, rowY - H.avRight / 2, H.avRight); rx -= H.avRight + 8; }
  else if (G && R.length) {
    if (stack) { for (let i = R.length - 1; i >= 0; i--) { glass(ctx, s, rx - 44, rowY - 22, 44, 44, 22); icon(ctx, s, c, R[i], rx - 22, rowY, ink); callHit(ctx, R[i], rx - 22, rowY); rx -= 52; } }
    else { const gp = H.gap || 42, gw = R.length * gp + 6; glass(ctx, s, rx - gw, rowY - 22, gw, 44, 22); R.forEach((n, i) => { icon(ctx, s, c, n, rx - gw + 3 + gp / 2 + i * gp, rowY, ink); callHit(ctx, n, rx - gw + 3 + gp / 2 + i * gp, rowY); }); rx -= gw + 8; }
  } else for (let i = R.length - 1; i >= 0; i--) { icon(ctx, s, c, R[i], rx - 14, rowY, ink); callHit(ctx, R[i], rx - 14, rowY); rx -= 40; }
  const nf = H.nameF || `600 16px ${FONT}`;
  if (stack) {
    const av = H.av || 40; avatar(ctx, hp, W / 2 - av / 2, SB + (G ? 2 : 3), av);
    const sf = `${G ? 600 : 600} 13px ${FONT}`, nm = fit(sf, s.title, 200), nw = measure(sf, nm), ny = SB + av + (G ? 18 : 13);
    if (G) { glass(ctx, s, W / 2 - nw / 2 - 14, ny - 13, nw + 34, 26, 13); stroke(ctx, [[W / 2 + nw / 2 + 5, ny - 3.5], [W / 2 + nw / 2 + 8.5, ny], [W / 2 + nw / 2 + 5, ny + 3.5]], c.sub, 1.6); }
    txt(ctx, nm, W / 2 - (G ? 3 : 0), ny, sf, c.headerText, 'center');
    if (s.verified) IC.badge(ctx, W / 2 + nw / 2 + (G ? 18 : 10), ny, 6, '#1D9BF0');
  } else if (H.center === 'capsule') {
    const nm = fit(nf, s.title, 190), sw = sub ? measure(`12.5px ${FONT}`, fit(`12.5px ${FONT}`, sub, 190)) : 0, cw = Math.min(rx - x - 8, Math.max(measure(nf, nm), sw) + 40);
    if (G) glass(ctx, s, W / 2 - cw / 2, hy - 22, cw, 44, 22);
    txt(ctx, nm, W / 2, sub ? hy - 8 : hy, nf, c.headerText, 'center');
    if (sub) txt(ctx, fit(`12.5px ${FONT}`, sub, 190), W / 2, hy + 10, `12.5px ${FONT}`, f.typing && T.typing === 'header' ? c.accent : c.sub, 'center');
  } else if (H.center === 'name') {
    const mw = Math.min(W - 2 * Math.max(x, W - rx) - 8, 240);
    txt(ctx, fit(nf, s.title, mw), W / 2, sub && H.sub !== false ? hy - 8 : hy, nf, c.headerText, 'center');
    if (sub && H.sub !== false) txt(ctx, fit(`12px ${FONT}`, sub, mw), W / 2, hy + 10, `12px ${FONT}`, c.sub, 'center');
  } else {
    if (G && H.pill) {
      const nf2 = H.nameF || `600 16px ${FONT}`, sf2 = H.subF || `12px ${FONT}`, mw = rx - x - H.av - 40;
      const nm = fit(nf2, s.title, mw), sb = sub ? fit(sf2, sub, mw) : '', tw = Math.max(measure(nf2, nm) + (s.verified ? 18 : 0), sb ? measure(sf2, sb) : 0);
      glass(ctx, s, x, hy - 22, H.av + tw + 26, 44, 22); avatar(ctx, hp, x + 4, hy - H.av / 2, H.av);
      const nx = x + H.av + 12; txt(ctx, nm, nx, sb ? hy - 7 : hy, nf2, c.headerText);
      if (s.verified) IC.badge(ctx, nx + measure(nf2, nm) + 10, sb ? hy - 7 : hy, 6.5, PB(s) === 'whatsapp' ? '#25D366' : '#0095F6');
      if (sb) txt(ctx, sb, nx, hy + 10, sf2, f.typing && T.typing === 'header' ? c.accent : c.sub);
      return;
    }
    if (H.av) {
      avatar(ctx, hp, x + 2, hy - H.av / 2, H.av);
      if (H.dot && /active|online/i.test(sub || '')) { ctx.fillStyle = '#31A24C'; ctx.strokeStyle = G ? c.bg : c.header; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x + 2 + H.av - 4, hy + H.av / 2 - 4, 5.5, 0, 7); ctx.fill(); ctx.stroke(); }
      x += H.av + 12;
    }
    left(x, rx - x - (H.chev ? 24 : 6), nf);
    if (H.chev) { const nw = measure(nf, fit(nf, s.title, rx - x - 30)); stroke(ctx, [[x + nw + 7, (sub ? hy - 8 : hy) - 4], [x + nw + 11, sub ? hy - 8 : hy], [x + nw + 7, (sub ? hy - 8 : hy) + 4]], c.sub, 1.8); }
  }
}
/* WhatsApp only shows its payments (₹) button in India: show it when the browser's time zone is India */
const IN_INDIA = (() => { try { return /^Asia\/(Kolkata|Calcutta)$/.test(Intl.DateTimeFormat().resolvedOptions().timeZone); } catch { return false; } })();
function drawInputSpec(ctx, s, T, c, y, SH, f, I) {
  if (I.payIN && (s.show?.pay ?? IN_INDIA)) I = { ...I, right: ['pay', ...(I.right || [])] };
  const G = !!I.glass, text = f.input || '', bar = !!I.toolbar;
  const cy = bar ? y + 28 : y + T.inputH / 2;
  ctx.fillStyle = G ? chatBgAt(s, T, c, 1) : c.input; ctx.fillRect(0, y, W, SH - y);
  if (!G && I.line !== false) { ctx.fillStyle = c.line; ctx.fillRect(0, y, W, 0.5); }
  const fh = I.fh || (G ? 42 : 38), fr = I.fr ?? fh / 2, ink = c[I.ic || 'icon'], accent = c.send || c.accent;
  let lx = 10;
  (I.left || []).forEach((n) => { if (G) { glass(ctx, s, lx, cy - 21, 42, 42, 21); icon(ctx, s, c, n, lx + 21, cy, c.headerText); lx += 48; } else { icon(ctx, s, c, n, lx + 16, cy, ink); lx += /[FA]$/.test(n) ? 42 : 34; } });
  if (!(I.left || []).length) lx = 12; else if (!G) lx += 4;
  let rx = W - 10;
  const sendNow = !bar && I.send !== 'in' && (text || I.sendAlways);
  const label = I.label || 'Send';
  if (sendNow) {
    const on = !!text, col = on ? accent : c.placeholder;
    if (I.send === 'text') { const lf = `700 15px ${FONT}`; txt(ctx, label, rx - 4, cy, lf, col, 'right'); rx -= measure(lf, label) + 16; }
    else if (I.send === 'rect') { const lf = `600 14px ${FONT}`, bw = measure(lf, label) + 24; ctx.fillStyle = accent; rr(ctx, rx - bw, cy - 17, bw, 34, 6); ctx.fill(); txt(ctx, label, rx - bw / 2, cy, lf, c.sendText || (accent === '#FEE500' ? '#191919' : '#FFFFFF'), 'center'); rx -= bw + 8; }
    else if (I.send === 'plane') { IC.send(ctx, rx - 16, cy, col); rx -= 38; }
    else { const r = G ? 21 : 19; ctx.fillStyle = on ? accent : c.field; ctx.beginPath(); ctx.arc(rx - r, cy, r, 0, 7); ctx.fill(); const ac = on ? '#FFFFFF' : c.placeholder; if (I.plane) IC.send(ctx, rx - r + 1, cy + 1, ac); else { stroke(ctx, [[rx - r, cy + 7], [rx - r, cy - 7]], ac, 2.4); stroke(ctx, [[rx - r - 6, cy - 1], [rx - r, cy - 7], [rx - r + 6, cy - 1]], ac, 2.4); } rx -= 2 * r + 8; }
  } else if (!bar) for (const n of [...(I.right || [])].reverse()) {
    if (G) { glass(ctx, s, rx - 42, cy - 21, 42, 42, 21); icon(ctx, s, c, n, rx - 21, cy, c.headerText); rx -= 48; }
    else { const w = /[FAG]$/.test(n) ? 42 : 34; icon(ctx, s, c, n, rx - w / 2, cy, ink); rx -= w + 2; }
  }
  const fx = lx, fw = rx - fx - (G ? 0 : 2);
  if (G) glass(ctx, s, fx, cy - fh / 2, fw, fh, fr);
  else if (I.field !== false) { ctx.fillStyle = c.field; rr(ctx, fx, cy - fh / 2, fw, fh, fr); ctx.fill(); if (I.stroke || c.fieldStroke) { ctx.strokeStyle = c.fieldStroke || c.line; ctx.lineWidth = 1; ctx.stroke(); } }
  let ix = fx + fw - 18;
  if (I.send === 'in' && text) { ctx.fillStyle = accent; ctx.beginPath(); ctx.arc(fx + fw - 19, cy, 14, 0, 7); ctx.fill(); stroke(ctx, [[fx + fw - 19, cy + 7], [fx + fw - 19, cy - 7]], '#fff', 2.4); stroke(ctx, [[fx + fw - 25, cy - 1], [fx + fw - 19, cy - 7], [fx + fw - 13, cy - 1]], '#fff', 2.4); ix -= 34; }
  else if (!text || I.keepInside) for (const n of [...(I.inside || [])].reverse()) { icon(ctx, s, c, n, ix, cy, G ? c.sub : c[I.inIc || 'placeholder']); ix -= 30; }
  let tx = fx + 14;
  (I.insideL || []).forEach((n) => { icon(ctx, s, c, n, tx + 8, cy, c[I.inIc || 'placeholder']); tx += 30; });
  ctx.save(); rr(ctx, fx, cy - fh / 2, fw, fh, fr); ctx.clip();
  const avail = ix + 8 - tx;
  const ph = (I.ph ?? T.ph ?? '').replace('{name}', s.title);
  if (text) {
    let shown = text; while (measure(`16px ${FONT}`, shown) > avail && shown.length > 1) shown = shown.slice(1);
    txt(ctx, shown, tx, cy, `16px ${FONT}`, c.inText || c.headerText);
    const cw = measure(`16px ${FONT}`, shown);
    if (caretOn(f)) { ctx.fillStyle = caretC(s, c); ctx.fillRect(tx + cw + 1, cy - 9, 2, 18); }
  } else { if (ph) txt(ctx, fit(`16px ${FONT}`, ph, avail), tx + (f.caret != null ? 3 : 0), cy, `16px ${FONT}`, c.placeholder); if (f.caret === true) { ctx.fillStyle = caretC(s, c); ctx.fillRect(tx - 1, cy - 9, 2, 18); } }
  ctx.restore();
  if (bar) {
    const ty = y + 70; let bx = 22;
    I.toolbar.forEach((n) => { icon(ctx, s, c, n, bx, ty, c.sub); bx += 40; });
    const on = !!text;
    if (I.send === 'pill') { const lf = `600 14px ${FONT}`, bw = measure(lf, label) + 26; ctx.fillStyle = on ? accent : c.field; rr(ctx, W - 12 - bw, ty - 15, bw, 30, 15); ctx.fill(); txt(ctx, label, W - 12 - bw / 2, ty, lf, on ? '#FFFFFF' : c.placeholder, 'center'); }
    else { if (on) { ctx.fillStyle = accent; rr(ctx, W - 50, ty - 15, 38, 30, 8); ctx.fill(); } IC.send(ctx, W - 31, ty + 1, on ? '#FFFFFF' : c.placeholder); }
  }
  ctx.fillStyle = c.headerText; ctx.globalAlpha = s.os === 'android' ? 0.6 : 0.9;
  if (s.os === 'android') rr(ctx, W / 2 - 54, SH - 11, 108, 4, 2); else rr(ctx, W / 2 - 67, SH - 13, 134, 5, 3);
  ctx.fill(); ctx.globalAlpha = 1;
}
const igHandle = (s) => (s.handle || (/^[a-z0-9._]{2,30}$/i.test(s.subtitle || '') && !/^online$/i.test(s.subtitle) ? s.subtitle : s.title) || '').toLowerCase().replace(/[^a-z0-9._]+/g, '.').replace(/^\.+|\.+$/g, '') || 'user';
function drawIntro(ctx, s, c, y) {
  const p = { name: s.title, avatar: s.avatar, color: s.people[0]?.color };
  if (TH(s).intro === 'x') {
    const lf = `16px ${FONT}`, jn = s.joined ?? 'March 2021', fl = s.followers ?? '1,204', ls = [jn ? 'Joined ' + jn : '', fl ? fl + ' Followers' : ''].filter(Boolean); let yy = y + 44;
    ls.forEach((l) => { txt(ctx, fit(lf, l, W - 40), W / 2, yy, lf, c.sub, 'center'); yy += 21.5; });
    const bf = `600 16px ${FONT}`, bw = 127; ctx.fillStyle = s.dark ? '#202327' : '#F0F0F0'; rr(ctx, W / 2 - bw / 2, yy + 4, bw, 38, 19); ctx.fill();
    txt(ctx, 'View profile', W / 2, yy + 23, bf, c.headerText, 'center'); return;
  }
  if (TH(s).intro === 'ig') {
    const handle = igHandle(s);
    avatar(ctx, p, W / 2 - 48, y + 6, 96);
    const nf = `700 20px ${FONT}`, nm = fit(nf, s.title, W - 60);
    txt(ctx, nm, W / 2 - (s.verified ? 10 : 0), y + 124, nf, c.headerText, 'center');
    if (s.verified) IC.badge(ctx, W / 2 + measure(nf, nm) / 2 + 2, y + 124, 7, '#0095F6');
    const lf = `14px ${FONT}`, l1 = s.pcLine ? s.pcLine.trim() : handle + ' · Instagram', l2 = s.pcLine2 || ''; let ly = y + 148;
    if (l1) { txt(ctx, fit(lf, l1, W - 60), W / 2, ly, lf, c.sub, 'center'); ly += 20; }
    if (l2) { txt(ctx, fit(lf, l2, W - 60), W / 2, ly, lf, c.sub, 'center'); ly += 20; }
    if (s.pcBtn !== false) {
      const bt = s.pcBtnText || 'View profile', bf = `600 14px ${FONT}`, bw = measure(bf, bt) + 32, by = Math.max(y + 170, ly + 2);
      ctx.fillStyle = s.dark ? '#363636' : '#EFEFEF'; rr(ctx, W / 2 - bw / 2, by, bw, 32, 8); ctx.fill();
      txt(ctx, bt, W / 2, by + 16, bf, c.headerText, 'center');
    }
    return;
  }
  avatar(ctx, p, 16, y, 76);
  txt(ctx, fit(`800 24px ${FONT}`, s.title, W - 32), 16, y + 98, `800 24px ${FONT}`, c.headerText);
  const handle = (s.handle || s.title).toLowerCase().replace(/\s+/g, '.');
  txt(ctx, handle, 16, y + 124, `500 15px ${FONT}`, c.sub);
  txt(ctx, fit(`14px ${FONT}`, `This is the beginning of your direct message history with ${s.title}.`, W - 32), 16, y + 148, `14px ${FONT}`, c.meta);
}
const TOON = {
  skin: ['#FFDDB8', '#F2C190', '#DCA26A', '#BA7B4B', '#8E5A36', '#5F3B23'],
  hairC: ['#1F1B18', '#5A3A22', '#C9962F', '#B4462B', '#A9A9AE', '#4C6EF5'],
  top: ['#6D28D9', '#E11D48', '#16A34A', '#F59E0B', '#1F2937', '#0EA5E9'],
  hair: [['short', 'Short'], ['long', 'Long'], ['bun', 'Bun'], ['curly', 'Curly'], ['buzz', 'Buzz'], ['none', 'None']],
  mood: [['grin', '😁 Grin'], ['smile', '🙂 Smile'], ['happy', '😊 Happy'], ['wink', '😉 Wink'], ['neutral', '😐 Neutral'], ['surprised', '😮 Surprised']],
  beard: [['none', 'No beard'], ['stubble', 'Stubble'], ['moustache', 'Moustache'], ['full', 'Full beard']],
  hat: [['none', 'No hat'], ['beanie', 'Beanie'], ['cap', 'Cap'], ['band', 'Headband']],
  glasses: [['', 'No glasses'], ['round', 'Round'], ['square', 'Square'], ['shades', 'Sunglasses']],
  outfit: [['tee', 'T-shirt'], ['hoodie', 'Hoodie'], ['shirt', 'Shirt']],
  hatC: ['#E11D48', '#2563EB', '#F59E0B', '#16A34A', '#1F2937', '#F8FAFC'],
};
const toonOf = (s) => ({ skin: TOON.skin[1], hairC: TOON.hairC[0], top: TOON.top[0], hair: 'short', glasses: '', mood: 'grin', beard: 'none', hat: 'none', outfit: 'tee', hatC: '', ...(s.toon || {}) });
function drawToon(g, o, x, y, size) {
  g.save(); g.translate(x, y); g.scale(size / 100, size / 100); g.lineCap = 'round'; g.lineJoin = 'round';
  const hc = o.hairC, sk = o.skin, dk = (hex, k) => { const n = parseInt(hex.slice(1), 16); const f = (v) => Math.max(0, Math.round(v * k)); return 'rgb(' + f(n >> 16) + ',' + f((n >> 8) & 255) + ',' + f(n & 255) + ')'; };
  // hair behind the head
  g.fillStyle = hc;
  if (o.hair === 'long') { g.beginPath(); g.moveTo(26, 40); g.quadraticCurveTo(24, 78, 30, 92); g.lineTo(70, 92); g.quadraticCurveTo(76, 78, 74, 40); g.closePath(); g.fill(); }
  if (o.hair === 'bun') { g.beginPath(); g.arc(50, 12, 10, 0, 7); g.fill(); }
  if (o.hair === 'curly') for (let a = 0; a < 11; a++) { const q = Math.PI * (0.95 + a * 0.11); g.beginPath(); g.arc(50 + Math.cos(q) * 24, 42 + Math.sin(q) * 25, 8, 0, 7); g.fill(); }
  // body and neck
  g.fillStyle = o.top; g.beginPath(); g.ellipse(50, 112, 40, 32, 0, 0, 7); g.fill();
  if (o.outfit === 'hoodie') { g.strokeStyle = dk(o.top, 0.7); g.lineWidth = 2; g.beginPath(); g.moveTo(36, 84); g.quadraticCurveTo(50, 96, 64, 84); g.stroke(); stroke(g, [[45, 92], [44, 102]], dk(o.top, 0.6), 1.6); stroke(g, [[55, 92], [56, 102]], dk(o.top, 0.6), 1.6); }
  if (o.outfit === 'shirt') { g.fillStyle = '#FFFFFF'; g.beginPath(); g.moveTo(42, 81); g.lineTo(50, 92); g.lineTo(46, 96); g.lineTo(38, 84); g.closePath(); g.fill(); g.beginPath(); g.moveTo(58, 81); g.lineTo(50, 92); g.lineTo(54, 96); g.lineTo(62, 84); g.closePath(); g.fill(); [96, 104].forEach((by) => { g.fillStyle = dk(o.top, 0.6); g.beginPath(); g.arc(50, by, 1.4, 0, 7); g.fill(); }); }
  g.fillStyle = dk(sk, 0.88); g.fillRect(43, 64, 14, 18); g.beginPath(); g.ellipse(50, 82, 7, 4, 0, 0, 7); g.fill();
  // ears + head
  g.fillStyle = sk; [[28.5, 48], [71.5, 48]].forEach(([ex, ey]) => { g.beginPath(); g.ellipse(ex, ey, 4.5, 6, 0, 0, 7); g.fill(); });
  g.beginPath(); g.ellipse(50, 45, 21.5, 25, 0, 0, 7); g.fill();
  // face
  g.fillStyle = 'rgba(244,114,128,.22)'; [[38, 56], [62, 56]].forEach(([cx, cy]) => { g.beginPath(); g.ellipse(cx, cy, 4.5, 2.8, 0, 0, 7); g.fill(); });
  [[41.5, 47], [58.5, 47]].forEach(([ex, ey], k) => {
    if ((o.mood === 'wink' && k === 1) || o.mood === 'happy') { g.strokeStyle = '#2B2118'; g.lineWidth = 2; g.beginPath(); g.arc(ex, ey + 1.5, 3.6, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); return; }
    const big = o.mood === 'surprised' ? 1.15 : 1; g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(ex, ey, 4.4 * big, 5 * big, 0, 0, 7); g.fill(); g.fillStyle = '#2B2118'; g.beginPath(); g.arc(ex + 0.4, ey + 0.6, 2.6, 0, 7); g.fill(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(ex + 1.3, ey - 0.6, 0.9, 0, 7); g.fill(); });
  g.strokeStyle = dk(hc === '#A9A9AE' ? '#8A8A90' : hc, 1); g.lineWidth = 1.8; [[36.5, 39.5, 46], [53.5, 39.5, 63.5]].forEach(([a, by, b]) => { g.beginPath(); g.moveTo(a, by + 0.6); g.quadraticCurveTo((a + b) / 2, by - 1.8, b, by + 0.6); g.stroke(); });
  g.strokeStyle = dk(sk, 0.72); g.lineWidth = 1.5; g.beginPath(); g.moveTo(50, 50); g.quadraticCurveTo(48, 54.5, 51, 55); g.stroke();
  if (o.mood === 'neutral') stroke(g, [[45, 61], [55, 61]], '#8F2F2A', 2);
  else if (o.mood === 'surprised') { g.fillStyle = '#8F2F2A'; g.beginPath(); g.ellipse(50, 61.5, 3.4, 4.2, 0, 0, 7); g.fill(); }
  else if (o.mood === 'smile' || o.mood === 'wink') { g.strokeStyle = '#8F2F2A'; g.lineWidth = 2; g.beginPath(); g.arc(50, 56.5, 6.5, Math.PI * 0.2, Math.PI * 0.8); g.stroke(); }
  else { g.fillStyle = '#8F2F2A'; g.beginPath(); g.moveTo(43.5, 59.5); g.quadraticCurveTo(50, 67, 56.5, 59.5); g.quadraticCurveTo(50, 61.5, 43.5, 59.5); g.fill();
    g.fillStyle = '#FFFFFF'; g.beginPath(); g.moveTo(45, 60); g.quadraticCurveTo(50, 62, 55, 60); g.quadraticCurveTo(50, 63, 45, 60); g.fill(); }
  // facial hair
  if (o.beard && o.beard !== 'none') { const bc = o.hairC === '#A9A9AE' ? '#9A9AA0' : o.hairC; g.fillStyle = bc;
    if (o.beard === 'stubble') { g.globalAlpha = 0.28; g.beginPath(); g.moveTo(29, 50); g.quadraticCurveTo(31, 72, 50, 71); g.quadraticCurveTo(69, 72, 71, 50); g.quadraticCurveTo(66, 62, 50, 64); g.quadraticCurveTo(34, 62, 29, 50); g.fill(); g.globalAlpha = 1; }
    if (o.beard === 'full') { g.beginPath(); g.moveTo(28.5, 48); g.quadraticCurveTo(29, 76, 50, 76); g.quadraticCurveTo(71, 76, 71.5, 48); g.quadraticCurveTo(68, 60, 58, 58); g.quadraticCurveTo(50, 57, 42, 58); g.quadraticCurveTo(32, 60, 28.5, 48); g.fill();
      g.fillStyle = '#8F2F2A'; g.beginPath(); g.ellipse(50, 62, 4.5, 2, 0, 0, 7); g.fill(); g.fillStyle = bc; }
    if (o.beard === 'full' || o.beard === 'moustache') { g.beginPath(); g.moveTo(41, 58.5); g.quadraticCurveTo(46, 54, 50, 56.5); g.quadraticCurveTo(54, 54, 59, 58.5); g.quadraticCurveTo(50, 58, 41, 58.5); g.fill(); } }
  // hair in front
  g.fillStyle = hc;
  if (o.hair === 'buzz') { g.globalAlpha = 0.8; g.beginPath(); g.ellipse(50, 33, 21, 14, 0, Math.PI, 0); g.lineTo(71, 36); g.quadraticCurveTo(50, 27, 29, 36); g.closePath(); g.fill(); g.globalAlpha = 1; }
  else if (o.hair !== 'none') {
    g.beginPath(); g.moveTo(27.5, 47); g.quadraticCurveTo(24, 18, 50, 17.5); g.quadraticCurveTo(77, 18, 72.5, 47);
    g.quadraticCurveTo(70, 33, 62, 30); g.quadraticCurveTo(52, 37, 36, 33); g.quadraticCurveTo(30, 37, 27.5, 47); g.closePath(); g.fill();
    if (o.hair === 'long') { g.beginPath(); g.moveTo(27, 44); g.quadraticCurveTo(25, 62, 31, 70); g.lineTo(31, 46); g.closePath(); g.fill(); g.beginPath(); g.moveTo(73, 44); g.quadraticCurveTo(75, 62, 69, 70); g.lineTo(69, 46); g.closePath(); g.fill(); }
  }
  const gs = o.glasses === '1' || o.glasses === true ? 'round' : o.glasses;
  if (gs) { g.strokeStyle = '#1F2937'; g.lineWidth = 1.8; const sq = gs === 'square', sh = gs === 'shades';
    [34.5, 51.5].forEach((gx) => { rr(g, gx, 41, 14, sq ? 10 : 11, sq ? 1.5 : 5); if (sh) { g.fillStyle = 'rgba(20,20,28,.88)'; g.fill(); } g.stroke(); });
    g.beginPath(); g.moveTo(48.5, 46); g.lineTo(51.5, 46); g.stroke(); if (sh) { g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(37, 43, 4, 2); g.fillRect(54, 43, 4, 2); } }
  if (o.hat === 'beanie') { const hc2 = o.hatC || '#E11D48'; g.fillStyle = hc2; g.beginPath(); g.moveTo(26.5, 34); g.quadraticCurveTo(27, 8, 50, 8); g.quadraticCurveTo(73, 8, 73.5, 34); g.closePath(); g.fill(); g.fillStyle = dk(hc2, 0.8); rr(g, 25, 29, 50, 9, 4); g.fill(); g.fillStyle = '#F8FAFC'; g.beginPath(); g.arc(50, 7, 5, 0, 7); g.fill(); }
  if (o.hat === 'cap') { const hc2 = o.hatC || '#2563EB'; g.fillStyle = hc2; g.beginPath(); g.moveTo(27, 33); g.quadraticCurveTo(28, 11, 50, 11); g.quadraticCurveTo(72, 11, 73, 33); g.closePath(); g.fill(); g.fillStyle = dk(hc2, 0.78); g.beginPath(); g.moveTo(26, 33); g.quadraticCurveTo(50, 28, 86, 35); g.quadraticCurveTo(60, 38, 26, 36); g.closePath(); g.fill(); g.fillStyle = dk(hc2, 0.7); g.beginPath(); g.arc(50, 12, 2, 0, 7); g.fill(); }
  if (o.hat === 'band') { g.fillStyle = o.hatC || '#F59E0B'; g.beginPath(); g.moveTo(28, 30); g.quadraticCurveTo(50, 18, 72, 30); g.lineTo(71, 35); g.quadraticCurveTo(50, 24, 29, 35); g.closePath(); g.fill(); }
  g.restore();
}
function toonURL(o) { const cv = document.createElement('canvas'); cv.width = cv.height = 256; const g = cv.getContext('2d'); g.fillStyle = '#E9E5FB'; g.fillRect(0, 0, 256, 256); drawToon(g, o, 0, 12, 256); return cv.toDataURL('image/png'); }
const toonActive = (s) => !!(s.toonOn && s.avatar && s.toonLen === s.avatar.length);
/* X DM: chevron, small photo, bold name + badge, grey video and phone (our own line icons) */
function xHead(ctx, s, c, hp, sub, hy0, T) {
  const hy = SB + 37;
  const ink = c.headerText, grey = s.dark ? '#71767B' : '#8B98A5';
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; stroke(ctx, [[26, hy - 9.5], [17, hy], [26, hy + 9.5]], ink, 2.2); ctx.restore();
  hitAdd(ctx, 'unread', '', 6, hy - 22, 34, 44);
  avatar(ctx, hp, 70, hy - 15.5, 31);
  const nf = `700 16.5px ${FONT}`, sf = `12.5px ${FONT}`, nx = 113, ny = sub ? hy - 8 : hy, nm = fit(nf, s.title, 280 - nx - (s.verified ? 20 : 0));
  txt(ctx, nm, nx, ny, nf, ink); if (s.verified) IC.badge(ctx, nx + measure(nf, nm) + 11, ny, 6.6, '#1D9BF0');
  if (sub) txt(ctx, fit(sf, sub, 280 - nx), nx, hy + 10, sf, c.sub);
  ctx.save(); ctx.strokeStyle = grey; ctx.lineWidth = 1.9; ctx.lineJoin = 'round';
  rr(ctx, 292, hy - 8.5, 15, 17, 3.5); ctx.stroke(); ctx.beginPath(); ctx.moveTo(307, hy - 2); ctx.lineTo(313, hy - 6); ctx.lineTo(313, hy + 6); ctx.lineTo(307, hy + 2); ctx.stroke(); ctx.restore();
  callHit(ctx, 'video', 302, hy);
  phoneIc(ctx, 356, hy, grey, 22, 0, true); callHit(ctx, 'phone', 356, hy);
}
function xBar(ctx, s, c, y, SH, f, T) {
  const cy = y + 26, ink = c.headerText, text = f.input || '', grey = s.dark ? '#71767B' : '#8B98A5';
  ctx.fillStyle = c.input; ctx.fillRect(0, y, W, SH - y);
  ctx.fillStyle = c.field; ctx.beginPath(); ctx.arc(29, cy, 21, 0, 7); ctx.fill(); stroke(ctx, [[29, cy - 8], [29, cy + 8]], ink, 2); stroke(ctx, [[21, cy], [37, cy]], ink, 2);
  const fx = 59, fw = W - fx - 15; ctx.fillStyle = c.field; rr(ctx, fx, cy - 21.5, fw, 43, 21.5); ctx.fill();
  const tf = `16.5px ${FONT}`, tx = fx + 16;
  ctx.save(); rr(ctx, fx, cy - 21.5, fw, 43, 21.5); ctx.clip();
  if (text) { let shown = text; while (measure(tf, shown) > fw - 70 && shown.length > 1) shown = shown.slice(1); txt(ctx, shown, tx, cy, tf, ink); if (caretOn(f)) { ctx.fillStyle = '#1D9BF0'; ctx.fillRect(tx + measure(tf, shown) + 1, cy - 10, 2, 20); } }
  else { txt(ctx, s.dark ? 'Message' : 'Message', tx + (f.caret != null ? 3 : 0), cy, tf, c.placeholder); if (f.caret === true) { ctx.fillStyle = '#1D9BF0'; ctx.fillRect(tx - 1, cy - 10, 2, 20); } }
  ctx.restore();
  if (text) { ctx.fillStyle = '#1D9BF0'; ctx.beginPath(); ctx.arc(fx + fw - 22, cy, 16, 0, 7); ctx.fill(); stroke(ctx, [[fx + fw - 22, cy + 7], [fx + fw - 22, cy - 7]], '#fff', 2.4); stroke(ctx, [[fx + fw - 28, cy - 1], [fx + fw - 22, cy - 7], [fx + fw - 16, cy - 1]], '#fff', 2.4); }
  else { ctx.save(); ctx.strokeStyle = ink; ctx.lineWidth = 2; ctx.lineCap = 'round'; rr(ctx, fx + fw - 30, cy - 11, 9, 15, 4.5); ctx.stroke(); ctx.beginPath(); ctx.arc(fx + fw - 25.5, cy - 1, 8, 0.1, Math.PI - 0.1); ctx.stroke(); stroke(ctx, [[fx + fw - 25.5, cy + 7], [fx + fw - 25.5, cy + 11]], ink, 2); ctx.restore(); }
  if (s.xTabs === false) return;
  // bottom tabs: home, search, people, bell, messages (active)
  const ty = y + 81, xs = [39, 116, 195, 274, 351];
  ctx.save(); ctx.strokeStyle = ink; ctx.fillStyle = ink; ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  let x = xs[0]; ctx.beginPath(); ctx.moveTo(x - 10, ty - 1); ctx.lineTo(x, ty - 10); ctx.lineTo(x + 10, ty - 1); ctx.lineTo(x + 10, ty + 10); ctx.lineTo(x + 3, ty + 10); ctx.lineTo(x + 3, ty + 3); ctx.lineTo(x - 3, ty + 3); ctx.lineTo(x - 3, ty + 10); ctx.lineTo(x - 10, ty + 10); ctx.closePath(); ctx.stroke();
  if (s.xHomeDot !== false) { ctx.fillStyle = '#1D9BF0'; ctx.beginPath(); ctx.arc(x + 9, ty - 11, 3.2, 0, 7); ctx.fill(); ctx.fillStyle = ink; }
  x = xs[1]; ctx.beginPath(); ctx.arc(x - 2, ty - 2, 8.5, 0, 7); ctx.stroke(); stroke(ctx, [[x + 4.5, ty + 4.5], [x + 10, ty + 10]], ink, 2.2);
  x = xs[2]; ctx.beginPath(); ctx.arc(x - 4, ty - 4, 4.5, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(x - 4, ty + 10, 8, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); ctx.beginPath(); ctx.arc(x + 6, ty - 3, 3.5, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(x + 7, ty + 9, 6, Math.PI * 1.25, Math.PI * 1.8); ctx.stroke();
  x = xs[3]; ctx.beginPath(); ctx.moveTo(x - 8, ty + 5); ctx.quadraticCurveTo(x - 7, ty - 11, x, ty - 11); ctx.quadraticCurveTo(x + 7, ty - 11, x + 8, ty + 5); ctx.lineTo(x + 10, ty + 7); ctx.lineTo(x - 10, ty + 7); ctx.closePath(); ctx.stroke(); ctx.beginPath(); ctx.arc(x, ty + 10, 3, 0, Math.PI); ctx.stroke();
  x = xs[4]; ctx.beginPath(); ctx.ellipse(x, ty - 1, 11, 9.5, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(x - 9, ty + 4); ctx.lineTo(x - 11, ty + 11); ctx.lineTo(x - 3, ty + 7.5); ctx.fill();
  ctx.restore();
  const badge = (bx, v) => { v = String(v ?? '').trim(); if (!v || v === '0') return; const bf = `500 12px ${FONT}`, w = Math.max(18, measure(bf, v) + 9); ctx.fillStyle = '#1D9BF0'; rr(ctx, bx, ty - 22, w, 18, 9); ctx.fill(); ctx.strokeStyle = c.input; ctx.lineWidth = 2; ctx.stroke(); txt(ctx, v, bx + w / 2, ty - 12.5, bf, '#fff', 'center'); };
  badge(xs[2] + 3, s.xPeople ?? '1'); badge(xs[3] + 3, s.xBell ?? '6');
}
function snapHead(ctx, s, c, hp, sub, hy, T) {
  const ink = s.dark ? '#FFFFFF' : '#2B2B2B';
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; stroke(ctx, [[29.5, hy - 9.5], [20.5, hy], [29.5, hy + 9.5]], s.dark ? '#FFFFFF' : '#3A3A3C', 1.9); ctx.restore();
  hitAdd(ctx, 'unread', '', 8, hy - 22, 36, 44);
  if (toonActive(s)) { ctx.save(); ctx.beginPath(); ctx.rect(40, SB, 70, T.headerH - 0.5); ctx.clip(); drawToon(ctx, toonOf(s), 47, hy - 31, 58); ctx.restore(); } else avatar(ctx, hp, 52, hy - 23, 46);
  const nf = `600 16.5px ${FONT}`, sf = `13.5px ${FONT}`, nx = 109, maxW = 290 - nx;
  const ny = sub ? hy - 9 : hy;
  const stk = String(s.streak || '').trim(), stW = stk ? measure(`600 15px ${FONT}`, stk) + 26 + (s.streakEnd ? 20 : 0) : 0;
  const shownNm = fit(nf, s.title, maxW - (s.verified ? 18 : 0) - stW); txt(ctx, shownNm, nx, ny, nf, c.headerText);
  let ex = nx + measure(nf, shownNm);
  if (s.verified) { IC.badge(ctx, ex + 10, ny, 6.5, '#0FADFF'); ex += 18; }
  if (stk) { const sf2 = `600 15px ${FONT}`; txt(ctx, stk, ex + 7, ny + 0.5, sf2, c.headerText); ex += 7 + measure(sf2, stk); txt(ctx, '🔥', ex + 1, ny, `15px ${FONT}`, '#000'); ex += 20; if (s.streakEnd) txt(ctx, '⌛', ex, ny, `14px ${FONT}`, '#000'); }
  if (sub) txt(ctx, fit(sf, sub, maxW), nx, hy + 10, sf, '#0FADFF');
  // filled phone + video
  phoneIc(ctx, 314, hy, ink, 29, 0); callHit(ctx, 'phone', 314, hy);
  ctx.fillStyle = ink; rr(ctx, 349.5, hy - 9, 18, 18, 4.5); ctx.fill(); rr(ctx, 369, hy - 6.5, 6, 13, 2.6); ctx.fill(); callHit(ctx, 'video', 362, hy);
}
function snapBar(ctx, s, c, y, SH, f, T) {
  const cy = y + T.inputH / 2, ink = s.dark ? '#FFFFFF' : '#3B3B3B', text = f.input || '';
  ctx.fillStyle = c.input; ctx.fillRect(0, y, W, SH - y); ctx.fillStyle = c.line; ctx.fillRect(0, y, W, 0.5);
  // camera button
  ctx.fillStyle = s.dark ? '#FFFFFF' : '#000000'; ctx.beginPath(); ctx.arc(26, cy, 19, 0, 7); ctx.fill();
  const cf = s.dark ? '#000000' : '#FFFFFF', cb = s.dark ? '#FFFFFF' : '#000000';
  ctx.fillStyle = cf; rr(ctx, 16, cy - 6, 20, 14.5, 3.6); ctx.fill(); rr(ctx, 21.5, cy - 9, 9, 4.5, 1.6); ctx.fill();
  ctx.fillStyle = cb; ctx.beginPath(); ctx.arc(26, cy + 1.2, 4.6, 0, 7); ctx.fill(); ctx.fillStyle = cf; ctx.beginPath(); ctx.arc(26, cy + 1.2, 2.4, 0, 7); ctx.fill();
  // pill
  const px = 52, pw = text ? 268 : 211;
  ctx.fillStyle = s.dark ? '#1E1E1E' : '#FFFFFF'; rr(ctx, px, cy - 18, pw, 36, 18); ctx.fill(); ctx.strokeStyle = s.dark ? '#5A5A5E' : '#3B3B3B'; ctx.lineWidth = 1.3; ctx.stroke();
  const tf = `16.5px ${FONT}`, tx = 67;
  ctx.save(); rr(ctx, px, cy - 18, pw, 36, 18); ctx.clip();
  if (text) {
    let shown = text; while (measure(tf, shown) > pw - 30 && shown.length > 1) shown = shown.slice(1);
    txt(ctx, shown, tx, cy, tf, c.headerText);
    if (caretOn(f)) { ctx.fillStyle = '#0FADFF'; ctx.fillRect(tx + measure(tf, shown) + 1, cy - 10, 2, 20); }
  } else {
    txt(ctx, 'Send chat', tx + (f.caret != null ? 3 : 0), cy, tf, c.placeholder);
    if (f.caret === true) { ctx.fillStyle = '#0FADFF'; ctx.fillRect(tx - 1, cy - 10, 2, 20); }
    ctx.fillStyle = ink; [[-8.6, 7], [-4.3, 15], [0, 21], [4.3, 15], [8.6, 7]].forEach(([dx, h]) => { rr(ctx, 242 + dx - 1, cy - h / 2, 2, h, 1); ctx.fill(); });
  }
  ctx.restore();
  if (text) { ctx.fillStyle = '#0FADFF'; ctx.beginPath(); ctx.arc(357, cy, 19, 0, 7); ctx.fill(); IC.send(ctx, 358, cy, '#FFFFFF'); return; }
  ctx.save(); ctx.strokeStyle = ink; ctx.fillStyle = ink; ctx.lineWidth = 1.9; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  // smile
  ctx.beginPath(); ctx.arc(284, cy, 10.5, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.arc(280.4, cy - 2.6, 1.4, 0, 7); ctx.arc(287.6, cy - 2.6, 1.4, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(284, cy + 0.5, 5.4, 0.25 * Math.PI, 0.75 * Math.PI); ctx.stroke();
  // sticker cards
  ctx.save(); ctx.translate(324, cy); ctx.rotate(-0.22); rr(ctx, -10, -9.5, 15, 19, 3.5); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.translate(326.5, cy + 0.5); ctx.rotate(0.12); ctx.fillStyle = s.dark ? '#000' : '#FFFFFF'; rr(ctx, -6.5, -9.5, 15, 19, 3.5); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(1, 0.5, 4, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke(); ctx.beginPath(); ctx.moveTo(8.5, -3); ctx.lineTo(3, -9.5); ctx.stroke(); ctx.restore();
  // controller
  ctx.beginPath(); ctx.moveTo(357, cy - 7.5); ctx.lineTo(373, cy - 7.5); ctx.quadraticCurveTo(378.5, cy - 7.5, 379, cy - 1); ctx.lineTo(379.6, cy + 5); ctx.quadraticCurveTo(380, cy + 9.5, 375.5, cy + 9.5); ctx.quadraticCurveTo(372.5, cy + 9.5, 370.5, cy + 5.5); ctx.lineTo(359.5, cy + 5.5);
  ctx.quadraticCurveTo(357.5, cy + 9.5, 354.5, cy + 9.5); ctx.quadraticCurveTo(350, cy + 9.5, 350.4, cy + 5); ctx.lineTo(351, cy - 1); ctx.quadraticCurveTo(351.5, cy - 7.5, 357, cy - 7.5); ctx.closePath(); ctx.stroke();
  stroke(ctx, [[356.5, cy - 2.8], [356.5, cy + 2.6]], ink, 1.8); stroke(ctx, [[353.8, cy - 0.1], [359.2, cy - 0.1]], ink, 1.8);
  ctx.beginPath(); ctx.arc(371.5, cy - 2, 1.4, 0, 7); ctx.arc(374.5, cy + 1.3, 1.4, 0, 7); ctx.fill();
  ctx.restore();
}
function drawSnapItem(ctx, s, it, c) {
  if (it.nl) { it.nl.forEach((l, k) => txt(ctx, l, W / 2, it.by + 8 + k * 16.5, `12.5px ${FONT}`, c.dateText, 'center')); return; }
  if (it.date && /^new$/i.test(String(it.m.text).trim())) { ctx.fillStyle = c.line; ctx.fillRect(20, it.by + 9, W / 2 - 50, 1); ctx.fillRect(W / 2 + 30, it.by + 9, W / 2 - 50, 1); }
  if (it.date) { ctx.save(); ctx.letterSpacing = '1.5px'; txt(ctx, String(it.m.text || 'Today').toUpperCase(), W / 2 + 0.75, it.by + 9, `500 12px ${FONT}`, c.dateText, 'center'); ctx.restore(); return; }
  const m = it.m, col = it.mine ? '#F23C57' : (s.group ? (person(s, m).color || '#0FADFF') : '#0FADFF');
  ctx.save(); ctx.translate(-52, 0);
  if (it.nl) { it.nl.forEach((l, k) => txt(ctx, l, W / 2, it.by + 8 + k * 16.5, `12.5px ${FONT}`, c.dateText || c.meta, 'center')); return; }
  if (it.date && /^new$/i.test(String(it.m.text).trim())) { /* handled below */ }
  const bot = it.reactY != null ? it.reactY - 4 : it.by + (m.type === 'snap' ? 50 : it.lines ? it.lines.length * 20 : it.imgH ? it.imgH + 4 + (it.capLines ? it.capLines.length * 20 : 0) : it.fh || 56);
  if (it.imgH && m.saved) { ctx.fillStyle = s.dark ? '#2A2A2C' : '#ECEEF1'; rr(ctx, 64, it.by - 4, W + 52 - 64 - 16, it.imgH + 8, 0); ctx.fill(); }
  ctx.fillStyle = col; ctx.fillRect(62, it.by - 1, 2, bot - it.by + 2);
  if (m.type === 'snap') {
    const [, kc] = SNAPK[m.snapKind || 'photo'] || SNAPK.photo, st8 = m.snapState || 'opened', x = 72, y = it.by, w = W + 52 - x - 18;
    ctx.fillStyle = c.bg; rr(ctx, x, y, w, 48, 6); ctx.fill(); ctx.strokeStyle = s.dark ? '#3A3A3C' : '#E3E3E6'; ctx.lineWidth = 1; ctx.stroke();
    const ix = x + 20, iy = y + 24, fill = st8 === 'delivered' || st8 === 'new';
    ctx.save(); ctx.strokeStyle = kc; ctx.fillStyle = kc; ctx.lineWidth = 2.2; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    if (st8 === 'screenshot') { stroke(ctx, [[ix - 7, iy - 3], [ix - 7, iy - 7], [ix - 3, iy - 7]], kc, 2.2); stroke(ctx, [[ix + 7, iy + 3], [ix + 7, iy + 7], [ix + 3, iy + 7]], kc, 2.2); stroke(ctx, [[ix + 3, iy - 7], [ix + 7, iy - 7], [ix + 7, iy - 3]], kc, 2.2); stroke(ctx, [[ix - 7, iy + 3], [ix - 7, iy + 7], [ix - 3, iy + 7]], kc, 2.2); }
    else if (st8 === 'replayed') { ctx.beginPath(); ctx.arc(ix, iy, 7.5, -0.4 * Math.PI, 1.55 * Math.PI); ctx.stroke(); ctx.beginPath(); ctx.moveTo(ix + 1, iy - 11); ctx.lineTo(ix + 5, iy - 7.5); ctx.lineTo(ix + 0.5, iy - 4.5); ctx.stroke(); }
    else if (it.mine) { ctx.beginPath(); ctx.moveTo(ix - 7, iy - 8); ctx.lineTo(ix + 8, iy); ctx.lineTo(ix - 7, iy + 8); ctx.lineTo(ix - 3.5, iy); ctx.closePath(); fill ? ctx.fill() : ctx.stroke(); }
    else { rr(ctx, ix - 8, iy - 8, 16, 16, 3); fill ? ctx.fill() : ctx.stroke(); }
    ctx.restore();
    txt(ctx, snapLabel(m), ix + 19, iy, `600 17px ${FONT}`, c.inText);
    if (m.text) txt(ctx, fit(`13px ${FONT}`, m.text, w - 160), x + w - 14, iy, `13px ${FONT}`, c.meta, 'right');
  } else drawFlatItem(ctx, s, { ...it, first: false }, c);
  if (it.savedY != null) { ctx.save(); ctx.letterSpacing = '1.5px'; txt(ctx, ((it.mine ? 'You' : String(person(s, m).name || s.title).split(' ')[0]) + ' saved a Snap in chat!').toUpperCase(), (W + 52 + 52) / 2, it.savedY + 8, `500 12px ${FONT}`, c.dateText, 'center'); ctx.restore(); }
  if (it.first) txt(ctx, it.mine ? 'ME' : String(person(s, m).name || s.title), 62, it.headY + 11, `600 14px ${FONT}`, col);
  ctx.restore();
}
function drawHeader(ctx, s, T, c, f) {
  const Hs = pickSpec(s, T.hdr, T.hdrA);
  if (Hs?.bar) { const b = Hs.bar[s.dark ? 1 : 0]; if (b) c = { ...c, header: b, headerText: Hs.fg || '#FFFFFF', sub: Hs.fgSub || 'rgba(255,255,255,.78)', icon: Hs.fg || '#FFFFFF', accent: Hs.fg || '#FFFFFF' }; }
  const top = SB + T.headerH;
  if (Hs?.glass) { ctx.fillStyle = chatBgAt(s, T, c, 0); ctx.fillRect(0, 0, W, top); }
  else { ctx.fillStyle = c.header; ctx.fillRect(0, 0, W, top); if (!Hs?.noLine) { ctx.fillStyle = c.line; ctx.fillRect(0, top - 0.5, W, 0.5); } }
  statusBar(ctx, s, c.headerText);
  const hy = SB + T.headerH / 2;
  hitAdd(ctx, 'contact', '', 44, SB, W - 150, T.headerH);
  const hp = { name: s.title, avatar: s.avatar, color: s.people[0]?.color };
  const sub = f.typing && T.typing === 'header' ? (uiLang === 'es' ? 'escribiendo…' : 'typing…') : (s.subtitle || (s.group ? s.people.map((p) => p.name).concat('You').join(', ') : ''));
  const nameF = `600 16px ${FONT}`, subF = `12.5px ${FONT}`;
  const left = (x, maxW, nf = nameF) => {
    const nm = fit(nf, s.title, maxW - (s.verified ? 20 : 0)), ny = sub ? hy - 8 : hy;
    txt(ctx, nm, x, ny, nf, c.headerText);
    if (s.verified) IC.badge(ctx, x + measure(nf, nm) + 10, ny, 7, PB(s) === 'whatsapp' ? '#25D366' : '#1D9BF0');
    if (sub) txt(ctx, fit(subF, sub, maxW), x, hy + 11, subF, f.typing && T.typing === 'header' ? c.accent : c.sub);
  };
  if (s.platform === 'instagram' && s.os !== 'android') { igHead(ctx, s, c, hp, sub, hy); return; }
  if (s.platform === 'snapchat') { snapHead(ctx, s, c, hp, sub, hy, T); return; }
  if (s.platform === 'xdm') { xHead(ctx, s, c, hp, sub, hy, T); return; }
  if (Hs) hdrSpec(ctx, s, T, c, Hs, hp, sub, hy, left, f);
  else switch (PB(s)) {
    case 'whatsapp':
      IC.back(ctx, 12, hy, c.icon); avatar(ctx, hp, 30, hy - 18, 36); left(76, W - 76 - 100);
      IC.video(ctx, W - 92, hy, c.icon); IC.phone(ctx, W - 42, hy, c.icon); callHit(ctx, 'video', W - 82, hy); callHit(ctx, 'phone', W - 33, hy); break;
    case 'imessage': {
      IC.back(ctx, 14, SB + 28, c.accent, 1.1);
      avatar(ctx, hp, W / 2 - 26, SB + 4, 52);
      const nm = fit(`12px ${FONT}`, s.title, 220);
      const nw = measure(`12px ${FONT}`, nm);
      txt(ctx, nm, W / 2 - 4, SB + 72, `12px ${FONT}`, c.headerText, 'center');
      stroke(ctx, [[W / 2 + nw / 2 + 1, SB + 68], [W / 2 + nw / 2 + 4, SB + 72], [W / 2 + nw / 2 + 1, SB + 76]], c.sub, 1.5);
      IC.video(ctx, W - 44, SB + 28, c.accent); callHit(ctx, 'video', W - 34, SB + 28); break;
    }
    case 'instagram':
      IC.back(ctx, 14, hy, c.icon); avatar(ctx, hp, 36, hy - 17, 34); if (isOnlineSub(s.subtitle) && !s.group) { ctx.fillStyle = '#1CD14F'; ctx.strokeStyle = c.header || (s.dark ? '#0B1014' : '#fff'); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(66, hy + 12, 5.5, 0, 7); ctx.fill(); ctx.stroke(); } left(80, W - 80 - 100, `700 15.5px ${FONT}`);
      IC.phone(ctx, W - 92, hy, c.icon); IC.video(ctx, W - 48, hy, c.icon); callHit(ctx, 'phone', W - 83, hy); callHit(ctx, 'video', W - 38, hy); break;
    case 'messenger':
      IC.back(ctx, 14, hy, c.accent); avatar(ctx, hp, 34, hy - 18, 36);
      if (isOnlineSub(s.subtitle)) { ctx.fillStyle = '#31A24C'; ctx.strokeStyle = c.header; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(64, hy + 13, 6, 0, 7); ctx.fill(); ctx.stroke(); }
      left(80, W - 80 - 100); IC.phone(ctx, W - 92, hy, c.accent); IC.video(ctx, W - 48, hy, c.accent); callHit(ctx, 'phone', W - 83, hy); callHit(ctx, 'video', W - 38, hy); break;
    case 'telegram': {
      IC.back(ctx, 10, hy, c.accent); txt(ctx, 'Chats', 24, hy, `17px ${FONT}`, c.accent);
      txt(ctx, fit(nameF, s.title, 200), W / 2, sub ? hy - 8 : hy, nameF, c.headerText, 'center');
      if (sub) txt(ctx, fit(subF, sub, 200), W / 2, hy + 11, subF, f.typing ? c.accent : c.sub, 'center');
      avatar(ctx, hp, W - 50, hy - 19, 38); break;
    }
    case 'discord':
      IC.back(ctx, 14, hy, c.icon); avatar(ctx, hp, 34, hy - 13, 26);
      txt(ctx, fit(`700 16px ${FONT}`, s.title, 200), 68, hy, `700 16px ${FONT}`, c.headerText);
      IC.phone(ctx, W - 92, hy, c.icon); IC.video(ctx, W - 50, hy, c.icon); callHit(ctx, 'phone', W - 83, hy); callHit(ctx, 'video', W - 40, hy); break;
  }
  const un = parseInt(s.unread, 10);
  if (un > 0 && !Hs?.glass) {
    const by = PB(s) === 'imessage' ? SB + 28 : hy, t = un > 99 ? '99+' : String(un), bf = `700 11px ${FONT}`, bw = Math.max(18, measure(bf, t) + 10);
    ctx.fillStyle = PB(s) === 'whatsapp' ? '#25D366' : PB(s) === 'imessage' ? c.accent : '#FF3B30'; rr(ctx, 18, by - 21, bw, 18, 9); ctx.fill();
    hitAdd(ctx, 'unread', '', 10, by - 27, bw + 16, 30);
    txt(ctx, t, 18 + bw / 2, by - 11.5, bf, PB(s) === 'imessage' && c.accent === '#FFFFFF' ? '#2E8CF7' : '#FFFFFF', 'center');
  }
}
function drawInput(ctx, s, T, c, y, SH, f) {
  hitAdd(ctx, 'compose', '', 0, y, W, T.inputH);
  if (s.platform === 'instagram' && s.os !== 'android') { igBar(ctx, s, c, y, SH, f); return; }
  if (s.platform === 'snapchat') { snapBar(ctx, s, c, y, SH, f, T); return; }
  if (s.platform === 'xdm') { xBar(ctx, s, c, y, SH, f, T); return; }
  if (tgCh(s)) { ctx.fillStyle = c.input; ctx.fillRect(0, y, W, SH - y); ctx.fillStyle = s.dark ? '#000' : '#C8C7CC'; ctx.fillRect(0, y, W, 0.6); txt(ctx, s.tgMuted ? 'Unmute' : 'Mute', W / 2, y + 25, `500 17px ${FONT}`, c.accent || '#2AABEE', 'center'); IX.bell ? IX.bell(ctx, W - 30, y + 25, c.sub || '#8E8E93') : 0; return; }
  { const Is = pickSpec(s, T.inp, T.inpA); if (Is) { drawInputSpec(ctx, s, T, c, y, SH, f, Is); return; } }
  ctx.fillStyle = c.input; ctx.fillRect(0, y, W, SH - y);
  const cy = y + T.inputH / 2, text = f.input || '';
  let fx, fw, fh = 36, ph = '', fr = 18;
  switch (PB(s)) {
    case 'whatsapp': IC.plus(ctx, 20, cy, c.icon); fx = 42; fw = W - 42 - (text ? 56 : 86); ph = ''; break;
    case 'imessage': ctx.fillStyle = s.dark ? '#2C2C2E' : '#E9E9EB'; ctx.beginPath(); ctx.arc(26, cy, 16, 0, 7); ctx.fill(); IC.plus(ctx, 26, cy, c.sub, 7); fx = 50; fw = W - 50 - 14; ph = 'iMessage'; break;
    case 'instagram': fx = 12; fw = W - 24; fh = 44; fr = 22; ph = 'Message…'; break;
    case 'messenger': IC.plus(ctx, 20, cy, c.accent); IC.camera(ctx, 54, cy, c.accent); IC.image(ctx, 88, cy, c.accent); fx = 110; fw = W - 110 - 46; ph = 'Aa'; break;
    case 'telegram': IC.clip(ctx, 20, cy, c.sub); fx = 40; fw = W - 40 - 46; fh = 34; ph = 'Message'; break;
    case 'discord': ctx.fillStyle = c.field; ctx.beginPath(); ctx.arc(28, cy, 18, 0, 7); ctx.fill(); IC.plus(ctx, 28, cy, c.icon, 7); fx = 54; fw = W - 54 - 12; fh = 40; fr = 20; ph = `Message @${s.title}`; break;
  }
  if (T.ph != null) ph = T.ph.replace('{name}', s.title);
  ctx.fillStyle = c.field; rr(ctx, fx, cy - fh / 2, fw, fh, fr); ctx.fill();
  if (c.fieldStroke) { ctx.strokeStyle = c.fieldStroke; ctx.lineWidth = 1; ctx.stroke(); }
  let tx = fx + 14;
  if (PB(s) === 'instagram') { ctx.fillStyle = s.platform === 'instagram' ? '#3797F0' : c.accent; ctx.beginPath(); ctx.arc(fx + 22, cy, 16, 0, 7); ctx.fill(); IC.camera(ctx, fx + 22, cy - 1, '#fff'); tx = fx + 46; }
  ctx.save(); rr(ctx, fx, cy - fh / 2, fw, fh, fr); ctx.clip();
  const avail = fx + fw - tx - 40;
  if (text) {
    let shown = text; while (measure(`16px ${FONT}`, shown) > avail && shown.length > 1) shown = shown.slice(1);
    txt(ctx, shown, tx, cy, `16px ${FONT}`, PB(s) === 'discord' ? c.inText : (c.inText || c.headerText));
    const cw = measure(`16px ${FONT}`, shown);
    if (caretOn(f)) { ctx.fillStyle = caretC(s, c); ctx.fillRect(tx + cw + 1, cy - 9, 2, 18); }
  } else { if (ph) txt(ctx, ph, tx + (f.caret != null ? 3 : 0), cy, `16px ${FONT}`, c.placeholder); if (f.caret === true) { ctx.fillStyle = caretC(s, c); ctx.fillRect(tx - 1, cy - 9, 2, 18); } }
  ctx.restore();
  // right-side icons
  switch (PB(s)) {
    case 'whatsapp':
      if (text) { ctx.fillStyle = c.send; ctx.beginPath(); ctx.arc(W - 28, cy, 20, 0, 7); ctx.fill(); IC.send(ctx, W - 27, cy + 1, '#fff'); }
      else { IC.camera(ctx, W - 68, cy, c.icon); IC.mic(ctx, W - 26, cy, c.icon); }
      if (!text) IC.smile(ctx, fx + fw - 20, cy, c.placeholder); break;
    case 'imessage':
      if (text) { ctx.fillStyle = c.send; ctx.beginPath(); ctx.arc(fx + fw - 18, cy, 14, 0, 7); ctx.fill(); stroke(ctx, [[fx + fw - 18, cy + 7], [fx + fw - 18, cy - 7]], '#fff', 2.4); stroke(ctx, [[fx + fw - 24, cy - 1], [fx + fw - 18, cy - 7], [fx + fw - 12, cy - 1]], '#fff', 2.4); }
      else IC.mic(ctx, fx + fw - 18, cy, c.sub); break;
    case 'instagram':
      if (text) { ctx.fillStyle = s.platform === 'instagram' ? '#3797F0' : c.accent; rr(ctx, fx + fw - 52, cy - 16, 46, 32, 16); ctx.fill(); IC.send(ctx, fx + fw - 29, cy, '#FFFFFF'); }
      else { IC.mic(ctx, fx + fw - 96, cy, c.icon); IC.image(ctx, fx + fw - 60, cy, c.icon); (s.platform === 'instagram' ? GL.sticker : IC.smile)(ctx, fx + fw - 24, cy, c.icon); } break;
    case 'messenger':
      if (text) IC.send(ctx, W - 24, cy, c.accent); else txt(ctx, '👍', W - 24, cy + 1, `24px ${FONT}`, c.accent, 'center');
      IC.smile(ctx, fx + fw - 18, cy, c.accent); break;
    case 'telegram':
      if (text) { ctx.fillStyle = c.send; ctx.beginPath(); ctx.arc(W - 23, cy, 16, 0, 7); ctx.fill(); stroke(ctx, [[W - 23, cy + 7], [W - 23, cy - 7]], '#fff', 2.4); stroke(ctx, [[W - 29, cy - 1], [W - 23, cy - 7], [W - 17, cy - 1]], '#fff', 2.4); }
      else IC.mic(ctx, W - 23, cy, c.sub); break;
    case 'discord':
      IC.smile(ctx, fx + fw - 22, cy, c.icon);
      if (f.typing) txt(ctx, `${s.group ? (s.people[0]?.name || '') : s.title} is typing…`, 16, y - 10, `600 12px ${FONT}`, c.headerText); break;
  }
  ctx.fillStyle = c.headerText; ctx.globalAlpha = s.os === 'android' ? 0.6 : 0.9;
  if (s.os === 'android') rr(ctx, W / 2 - 54, SH - 11, 108, 4, 2); else rr(ctx, W / 2 - 67, SH - 13, 134, 5, 3);
  ctx.fill(); ctx.globalAlpha = 1;
}

/* ───────────────────────── post drawing ───────────────────────── */
const PW = { igpost: 390, xpost: 560 };
function postSize(s) { if (XR[s.platform]) return XR[s.platform].size(s); if (COMMENTS.includes(s.platform)) return { w: 390, h: drawComments(null, s) }; return { w: PW[s.platform], h: s.platform === 'igpost' ? igLayout(s).h : xLayout(s).h }; }
function drawIGTabBar(ctx, d, fg, field, navTop, sel, me, handle) {
    const g = ctx.createLinearGradient(0, navTop - 40, 0, navTop + 10); g.addColorStop(0, d ? 'rgba(0,0,0,0)' : 'rgba(255,255,255,0)'); g.addColorStop(1, d ? 'rgba(0,0,0,.85)' : 'rgba(255,255,255,.9)'); ctx.fillStyle = g; ctx.fillRect(0, navTop - 40, W, H - navTop + 40);
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.14)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 3; ctx.fillStyle = d ? '#1C1C1E' : '#fff'; rr(ctx, 21, navTop, W - 42, 58, 29); ctx.fill(); ctx.restore();
    ctx.strokeStyle = d ? '#2C2C2E' : '#ECECEC'; ctx.lineWidth = 1; rr(ctx, 21.5, navTop + 0.5, W - 43, 57, 28.5); ctx.stroke();
    const xs = [64, 129, 195, 259, 325], ny2 = navTop + 29;
    ctx.fillStyle = field; rr(ctx, xs[sel] - 38, navTop + 5, 76, 48, 24); ctx.fill();
    // icons traced from the current Instagram tab bar
    const rpath = (pts, r) => { const n = pts.length; ctx.beginPath(); ctx.moveTo((pts[0][0] + pts[n - 1][0]) / 2, (pts[0][1] + pts[n - 1][1]) / 2); for (let i = 0; i < n; i++) { const p = pts[i], q = pts[(i + 1) % n]; ctx.arcTo(p[0], p[1], q[0], q[1], r); } ctx.closePath(); };
    ctx.save(); ctx.strokeStyle = fg; ctx.fillStyle = fg; ctx.lineWidth = 1.9; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    { // home: rounded house with an arched door
      const x = xs[0], y = ny2; ctx.beginPath(); ctx.moveTo(x - 4.2, y + 10.8); ctx.lineTo(x - 4.2, y + 3.2); ctx.arc(x, y + 3.2, 4.2, Math.PI, 0); ctx.lineTo(x + 4.2, y + 10.8);
      ctx.arcTo(x + 10.8, y + 10.8, x + 10.8, y - 3.2, 2.6); ctx.arcTo(x + 10.8, y - 3.2, x, y - 11.2, 2.6); ctx.arcTo(x, y - 10.6, x - 10.8, y - 3.2, 2.6); ctx.arcTo(x - 10.8, y - 3.2, x - 10.8, y + 10.8, 2.6); ctx.arcTo(x - 10.8, y + 10.8, x - 4.2, y + 10.8, 2.6); ctx.closePath(); if (sel === 0) { ctx.fill(); ctx.fillStyle = field; ctx.beginPath(); ctx.moveTo(x - 4.2, y + 10.8); ctx.lineTo(x - 4.2, y + 3.2); ctx.arc(x, y + 3.2, 4.2, Math.PI, 0); ctx.lineTo(x + 4.2, y + 10.8); ctx.closePath(); ctx.fill(); ctx.fillStyle = fg; } ctx.stroke(); }
    { // reels: tall rounded square with an outlined play button
      const x = xs[1], y = ny2; rr(ctx, x - 9, y - 10.8, 18, 21.6, 5.6); ctx.stroke(); rpath([[x - 2.8, y - 4.6], [x + 4.6, y], [x - 2.8, y + 4.6]], 1.2); ctx.stroke(); }
    { // messages (selected): filled paper plane with a cut, red dot
      const x = xs[2], y = ny2; rpath([[x - 12.6, y - 9.4], [x + 12.4, y - 10.2], [x + 2.8, y + 10.6]], 3); if (sel === 2) { ctx.fill(); ctx.strokeStyle = field; } else ctx.stroke(); ctx.lineWidth = 1.9; ctx.beginPath(); ctx.moveTo(x - 4.8, y - 1.2); ctx.lineTo(x + 5.6, y - 5.6); ctx.stroke(); ctx.strokeStyle = fg;
      ctx.fillStyle = '#FF3040'; ctx.beginPath(); ctx.arc(x + 11.8, y + 8.8, 3.2, 0, 7); ctx.fill(); }
    { // search
      const x = xs[3] - 1.6, y = ny2 - 1.6; ctx.strokeStyle = fg; ctx.lineWidth = 1.9; ctx.beginPath(); ctx.arc(x, y, 8.6, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x + 6.6, y + 6.6); ctx.lineTo(x + 11.6, y + 11.4); ctx.stroke(); }
    ctx.restore();
    avatar(ctx, { name: handle || 'Me', avatar: me, color: '#A1A1AA' }, xs[4] - 12, ny2 - 12, 24);
}
const IGP_FONT = (w, z) => `${w} ${z}px ${FONT}`;
function igLayout(s) {
  const P = s.post, w = 390, phone = P.phone !== false, top = phone ? SB : 0;
  const imgH = P.ratio === '4:5' ? 488 : P.ratio === '9:16' ? 520 : 390;
  const imgTop = top + 50, cta = (P.cta || '').trim() ? 43 : 0, base = imgTop + imgH + cta;
  const capW = w - 26, hb = measure(IGP_FONT(600, 14), P.handle) + 5;
  mctx.font = IGP_FONT(400, 14);
  const paras = String(P.caption || '').split(/\n+/).filter(p => p.trim());
  let lines = paras.length ? wrap(paras[0], capW, hb) : [];
  const more = lines.length > 2 || paras.length > 1; if (more) { lines = lines.slice(0, 2); const k = lines.length - 1; lines[k] = fit(IGP_FONT(400, 14), lines[k], capW - (k ? 0 : hb) - measure(IGP_FONT(400, 14), '… more')).replace(/…$/, ''); }
  const social = P.social || (P.likedBy ? 'liked' : 'none');
  let y = base + 56.5; const socialY = social !== 'none' ? y : null; if (social !== 'none') y += social === 'followed' ? 21.5 : 18.5;
  const capY = y; y += Math.max(0, lines.length - 1) * 18 + (lines.length ? 19.5 : 0);
  const dateY = y; y += 26;
  const h = Math.ceil(phone ? Math.max(y + 96, 844) : y);
  return { w, h, imgH, imgTop, cta, base, lines, hb, more, social, socialY, capY, dateY, phone, top };
}
function igMenu(ctx, x, y, c) { ctx.save(); ctx.strokeStyle = c; ctx.lineWidth = 2.4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - 9.5, y - 5.3); ctx.lineTo(x + 9.5, y - 5.3); ctx.moveTo(x - 6.5, y + 2.1); ctx.lineTo(x + 4.6, y + 2.1); ctx.stroke(); ctx.restore(); }
function igNote(ctx, x, y, c) { ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(x - 3.6, y + 4.4, 2.8, 2.3, -0.3, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(x + 4.2, y + 3.2, 2.8, 2.3, -0.3, 0, 7); ctx.fill(); ctx.fillRect(x - 1.2, y - 5.5, 1.7, 10); ctx.fillRect(x + 6.6, y - 6.7, 1.7, 10); ctx.beginPath(); ctx.moveTo(x - 1.2, y - 5.5); ctx.lineTo(x + 8.3, y - 7.6); ctx.lineTo(x + 8.3, y - 4.6); ctx.lineTo(x - 1.2, y - 2.5); ctx.closePath(); ctx.fill(); }
function igHeart(ctx, x, y, c, fill) { ctx.save(); ctx.translate(x, y); ctx.beginPath(); ctx.moveTo(0, 8.6); ctx.bezierCurveTo(-3, 6.2, -11, 1.4, -11, -3.8); ctx.bezierCurveTo(-11, -7.4, -8.4, -9.6, -5.6, -9.6); ctx.bezierCurveTo(-3.2, -9.6, -1.3, -8.2, 0, -6); ctx.bezierCurveTo(1.3, -8.2, 3.2, -9.6, 5.6, -9.6); ctx.bezierCurveTo(8.4, -9.6, 11, -7.4, 11, -3.8); ctx.bezierCurveTo(11, 1.4, 3, 6.2, 0, 8.6); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } else { ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.stroke(); } ctx.restore(); }
function igComment(ctx, x, y, c) { ctx.save(); ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.arc(x, y, 9.6, Math.PI * 0.42, Math.PI * 0.27 + Math.PI * 2 - 0.01 - Math.PI * 0.12); ctx.lineTo(x + 10.2, y + 9.8); ctx.closePath(); ctx.stroke(); ctx.restore(); }
function igRepost(ctx, x, y, c) { ctx.save(); ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(x - 6.6, y + 3.4); ctx.lineTo(x - 6.6, y - 2.4); ctx.arcTo(x - 6.6, y - 6.8, x - 2.2, y - 6.8, 4.4); ctx.lineTo(x + 6.4, y - 6.8); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x + 3, y - 10.2); ctx.lineTo(x + 6.6, y - 6.8); ctx.lineTo(x + 3, y - 3.4); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 6.6, y - 3.4); ctx.lineTo(x + 6.6, y + 2.4); ctx.arcTo(x + 6.6, y + 6.8, x + 2.2, y + 6.8, 4.4); ctx.lineTo(x - 6.4, y + 6.8); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - 3, y + 10.2); ctx.lineTo(x - 6.6, y + 6.8); ctx.lineTo(x - 3, y + 3.4); ctx.stroke(); ctx.restore(); }
function igShare(ctx, x, y, c) { ctx.save(); ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - 10.4, y - 8.6); ctx.lineTo(x + 10.4, y - 8.8); ctx.lineTo(x - 0.6, y + 9.6); ctx.closePath(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - 3, y - 1.4); ctx.lineTo(x + 10.4, y - 8.8); ctx.stroke(); ctx.restore(); }
function igSave(ctx, x, y, c, fill) { ctx.save(); ctx.strokeStyle = c; ctx.fillStyle = c; ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x - 7.6, y + 9.4); ctx.lineTo(x - 7.6, y - 6.6); ctx.arcTo(x - 7.6, y - 9.4, x - 4.8, y - 9.4, 2.8); ctx.lineTo(x + 4.8, y - 9.4); ctx.arcTo(x + 7.6, y - 9.4, x + 7.6, y - 6.6, 2.8); ctx.lineTo(x + 7.6, y + 9.4); ctx.lineTo(x, y + 2.6); ctx.closePath(); fill ? ctx.fill() : ctx.stroke(); ctx.restore(); }
function igMute(ctx, x, y) { ctx.fillStyle = 'rgba(38,38,38,.75)'; ctx.beginPath(); ctx.arc(x, y, 13, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(x - 6.5, y - 2.6); ctx.lineTo(x - 3.8, y - 2.6); ctx.lineTo(x + 0.6, y - 6.4); ctx.lineTo(x + 0.6, y + 6.4); ctx.lineTo(x - 3.8, y + 2.6); ctx.lineTo(x - 6.5, y + 2.6); ctx.closePath(); ctx.fill(); stroke(ctx, [[x + 3, y - 3], [x + 7.6, y + 3]], '#fff', 1.6); stroke(ctx, [[x + 7.6, y - 3], [x + 3, y + 3]], '#fff', 1.6); stroke(ctx, [[x - 7.5, y - 7.5], [x + 7.5, y + 7.5]], '#fff', 1.6); }
function richLine(ctx, parts, x, y) { for (const [t, wgt, col] of parts) { const f = IGP_FONT(wgt, 14); txt(ctx, t, x, y, f, col); x += measure(f, t); } return x; }
function drawIG(ctx, s) {
  const P = s.post, L = igLayout(s), d = s.dark, w = L.w;
  const fg = d ? '#F5F5F5' : '#000', grey = d ? '#A8A8A8' : '#737373', bg = d ? '#0C1014' : '#fff', field = d ? '#262A2E' : '#EFEFF1';
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, L.h);
  if (L.phone) statusBar(ctx, s, fg);
  // header
  const hy = L.top + 25, collab = (P.collab || '').trim();
  if (collab) { avatar(ctx, { name: collab, avatar: P.collabAvatar, color: '#30A46C' }, 20, hy - 17, 22); ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(19, hy + 3, 14.5, 0, 7); ctx.fill(); avatar(ctx, { name: P.name || P.handle, avatar: P.avatar, color: '#8E4EC6' }, 6, hy - 10, 26); }
  else { if (P.ring !== false) { const g = ctx.createLinearGradient(10, hy + 16, 42, hy - 16); g.addColorStop(0, '#FEDA75'); g.addColorStop(0.4, '#FA7E1E'); g.addColorStop(0.7, '#D62976'); g.addColorStop(1, '#962FBF'); ctx.strokeStyle = g; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(26, hy, 17.4, 0, 7); ctx.stroke(); }
    avatar(ctx, { name: P.name || P.handle, avatar: P.avatar, color: '#8E4EC6' }, 26 - 14.6, hy - 14.6, 29.2); }
  const sub = (P.partner || '').trim() ? `Paid partnership with ${P.partner}` : P.ad ? 'Ad' : (P.igMusic || '').trim() ? P.igMusic : (P.location || '').trim();
  const uy = sub ? hy - 8.5 : hy, hf = IGP_FONT(600, 14), hn = fit(hf, P.handle, 230); txt(ctx, hn, 52, uy, hf, fg); let ux = 52 + measure(hf, hn);
  if (P.verified) { IC.badge(ctx, ux + 9, uy, 7, '#0095F6'); ux += 18; }
  if (collab) { const af = IGP_FONT(400, 14); txt(ctx, ' and ', ux, uy, af, fg); ux += measure(af, ' and '); txt(ctx, fit(hf, collab, w - 60 - ux), ux, uy, hf, fg); }
  if (sub) { let sx = 52; if (!(P.partner || '').trim() && !P.ad && (P.igMusic || '').trim()) { igNote(ctx, 57, hy + 9, fg); sx = 70; } txt(ctx, fit(IGP_FONT(400, 13.5), sub, w - sx - 50), sx, hy + 9.5, IGP_FONT(400, 13.5), fg); }
  igMenu(ctx, w - 23, hy + 1.6, fg);
  // media
  const imgs = P.images || [], idx = clamp(P.slide | 0, 0, Math.max(0, imgs.length - 1)), im = getImg(imgs[idx]);
  if (im) { ctx.save(); ctx.beginPath(); ctx.rect(0, L.imgTop, w, L.imgH); ctx.clip(); cover(ctx, im, 0, L.imgTop, w, L.imgH); ctx.restore(); }
  else { const gg = ctx.createLinearGradient(0, L.imgTop, w, L.imgTop + L.imgH); gg.addColorStop(0, '#F9CE34'); gg.addColorStop(0.5, '#EE2A7B'); gg.addColorStop(1, '#6228D7'); ctx.fillStyle = gg; ctx.fillRect(0, L.imgTop, w, L.imgH); txt(ctx, 'Upload an image', w / 2, L.imgTop + L.imgH / 2, `600 18px ${FONT}`, 'rgba(255,255,255,.9)', 'center'); }
  if (imgs.length > 1) { ctx.fillStyle = 'rgba(0,0,0,.6)'; rr(ctx, w - 52, L.imgTop + 12, 40, 24, 12); ctx.fill(); txt(ctx, `${idx + 1}/${imgs.length}`, w - 32, L.imgTop + 24.5, `600 12px ${FONT}`, '#fff', 'center'); }
  if (P.video) igMute(ctx, w - 26, L.imgTop + L.imgH - 26);
  if (L.cta) { const cy = L.imgTop + L.imgH; ctx.fillStyle = P.ctaColor || '#E0483E'; ctx.fillRect(0, cy, w, L.cta); txt(ctx, P.cta, 16, cy + L.cta / 2, IGP_FONT(600, 15), '#fff'); stroke(ctx, [[w - 23, cy + L.cta / 2 - 6.5], [w - 16.5, cy + L.cta / 2], [w - 23, cy + L.cta / 2 + 6.5]], '#fff', 2.2); }
  // actions with counts
  const ay = L.base + 24.6, cf = IGP_FONT(600, 14); let x = 13;
  const item = (draw, iw, n) => { draw(x + iw / 2); x += iw; if (String(n ?? '').trim() && String(n).trim() !== '0') { x += 6; txt(ctx, String(n).trim(), x, ay + 0.5, cf, fg); x += measure(cf, String(n).trim()); } x += 18; };
  item((cx) => igHeart(ctx, cx, ay, fg, P.liked ? '#FF3040' : null), 22, P.likes);
  item((cx) => igComment(ctx, cx, ay, fg), 21, P.comments);
  item((cx) => igRepost(ctx, cx, ay, fg), 16, P.igReposts);
  item((cx) => igShare(ctx, cx, ay, fg), 21, P.igShares);
  if (imgs.length > 1) imgs.forEach((_, i) => { ctx.fillStyle = i === idx ? '#0095F6' : (d ? '#555' : '#C7C7C7'); ctx.beginPath(); ctx.arc(w / 2 + (i - (imgs.length - 1) / 2) * 8, ay + 26, 3, 0, 7); ctx.fill(); });
  igSave(ctx, w - 24.5, ay, fg, P.saved);
  // liked by / followed by
  if (L.social === 'liked') richLine(ctx, [['Liked by ', 400, fg], [P.likedBy || 'someone', 600, fg], [' and ', 400, fg], ['others', 600, fg]], 13, L.socialY);
  else if (L.social === 'followed') { const avs = (P.followedAvatars || []).slice(0, 3); for (let i = 2; i >= 0; i--) { ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(22 + i * 12, L.socialY, 10.2, 0, 7); ctx.fill(); avatar(ctx, { name: ['A', 'K', 'M'][i], avatar: avs[i], color: COLORS[(i * 3 + 1) % COLORS.length] }, 13 + i * 12, L.socialY - 9, 18); }
    richLine(ctx, [['Followed by ', 400, fg], [P.likedBy || 'someone', 600, fg], [' and ', 400, fg], [`${P.followers || ''} others`.trim(), 600, fg]], 65, L.socialY); }
  // caption
  L.lines.forEach((l, k) => { const yy = L.capY + k * 18; let lx = 13; if (k === 0) { txt(ctx, P.handle, 13, yy, IGP_FONT(600, 14), fg); lx = 13 + L.hb; }
    txt(ctx, l, lx, yy, IGP_FONT(400, 14), fg); if (L.more && k === L.lines.length - 1) txt(ctx, '… more', lx + measure(IGP_FONT(400, 14), l), yy, IGP_FONT(400, 14), grey); });
  const df = IGP_FONT(400, 13); let dx = 13; if ((P.time || '').trim()) { txt(ctx, P.time, dx, L.dateY, df, grey); dx += measure(df, P.time); }
  if (P.translate !== false) { if (dx > 13) { txt(ctx, ' · ', dx, L.dateY, df, grey); dx += measure(df, ' · '); } txt(ctx, 'See Translation', dx, L.dateY, IGP_FONT(600, 13), fg); }
  if (L.phone) { const navTop = L.h - HOME - 60; const g = ctx.createLinearGradient(0, navTop - 30, 0, navTop + 20); g.addColorStop(0, d ? 'rgba(12,16,20,0)' : 'rgba(255,255,255,0)'); g.addColorStop(1, d ? 'rgba(12,16,20,.9)' : 'rgba(255,255,255,.92)'); ctx.fillStyle = g; ctx.fillRect(0, navTop - 30, w, L.h - navTop + 30);
    drawIGTabBar(ctx, d, fg, d ? '#3A3D42' : '#EFEFF1', navTop, 0, P.me || P.avatar, P.handle); homeInd(ctx, s, fg, L.h); }
}
function xLayout(s) {
  const P = s.post, w = 560;
  mctx.font = `17px ${FONT}`;
  const lines = wrap(P.text || ' ', w - 32);
  let y = 76 + lines.length * 24;
  let ih = 0; const im = getImg(P.images?.[0]);
  if (P.images?.length) { ih = im ? clamp(((w - 32) * im.naturalHeight) / im.naturalWidth, 160, 520) : 300; y += 12 + ih; }
  y += 14 + 22 + 14;
  const stats = [['reposts', 'Reposts'], ['quotes', 'Quotes'], ['xlikes', 'Likes'], ['bookmarks', 'Bookmarks']].filter(([k]) => P[k]);
  if (stats.length) y += 1 + 48;
  y += 1 + 50;
  return { w, h: Math.ceil(y), lines, ih, stats };
}
function drawX(ctx, s) {
  const P = s.post, L = xLayout(s), d = s.dark;
  const fg = d ? '#E7E9EA' : '#0F1419', grey = d ? '#71767B' : '#536471', line = d ? '#2F3336' : '#EFF3F4';
  ctx.fillStyle = d ? '#000' : '#fff'; ctx.fillRect(0, 0, L.w, L.h);
  avatar(ctx, { name: P.name, avatar: P.avatar, color: '#1D9BF0' }, 16, 14, 46);
  const nf = `700 16px ${FONT}`; const name = fit(nf, P.name, 380);
  txt(ctx, name, 72, 28, nf, fg);
  if (P.verified) IC.badge(ctx, 72 + measure(nf, name) + 11, 28, 8.5, { gold: '#E2B719', grey: '#829AAB' }[P.badge] || '#1D9BF0');
  txt(ctx, `@${String(P.handle).replace(/^@/, '')}`, 72, 50, `15px ${FONT}`, grey);
  IC.dots(ctx, L.w - 26, 28, grey);
  let y = 76;
  const rtl = RTL.test(P.text);
  ctx.direction = rtl ? 'rtl' : 'ltr';
  L.lines.forEach((l) => { txt(ctx, l, rtl ? L.w - 16 : 16, y + 12, `17px ${FONT}`, fg, rtl ? 'right' : 'left'); y += 24; });
  ctx.direction = 'ltr';
  if (P.images?.length) {
    y += 12; const im = getImg(P.images[0]);
    ctx.save(); rr(ctx, 16, y, L.w - 32, L.ih, 16); ctx.clip();
    if (im) cover(ctx, im, 16, y, L.w - 32, L.ih); else { ctx.fillStyle = line; ctx.fillRect(16, y, L.w - 32, L.ih); }
    ctx.restore(); ctx.strokeStyle = line; ctx.lineWidth = 1; rr(ctx, 16, y, L.w - 32, L.ih, 16); ctx.stroke();
    y += L.ih;
  }
  y += 14;
  const parts = [[P.date, grey, 400]];
  if (P.views) parts.push([' · ', grey, 400], [P.views, fg, 700], [' Views', grey, 400]);
  let x = 16; parts.forEach(([t, col, wgt]) => { const ft = `${wgt} 15px ${FONT}`; txt(ctx, t, x, y + 11, ft, col); x += measure(ft, t); });
  y += 22 + 14;
  ctx.fillStyle = line; ctx.fillRect(16, y, L.w - 32, 1); y += 1;
  if (L.stats.length) {
    x = 16;
    L.stats.forEach(([k, label]) => { const bf = `700 15px ${FONT}`; txt(ctx, P[k], x, y + 24, bf, fg); x += measure(bf, P[k]) + 4; txt(ctx, label, x, y + 24, `15px ${FONT}`, grey); x += measure(`15px ${FONT}`, label) + 20; });
    y += 48; ctx.fillStyle = line; ctx.fillRect(16, y, L.w - 32, 1); y += 1;
  }
  const iy = y + 25, step = (L.w - 32) / 5;
  IC.comment(ctx, 16 + step * 0.5, iy, grey); IC.repost(ctx, 16 + step * 1.5, iy, grey); IC.heart(ctx, 16 + step * 2.5, iy - 10, 21, grey); IC.bookmark(ctx, 16 + step * 3.5, iy, grey); IC.share(ctx, 16 + step * 4.5, iy, grey);
}
/* ───────────────────────── comments ───────────────────────── */
const mkComment = (o = {}) => ({ id: uid(), name: 'new.user', handle: '', avatar: '', text: 'Write a comment…', time: '1m', likes: '0', liked: false, verified: false, creator: false, pinned: false, hearted: false, more: '', replies: [], ...o });
function defaultComments() {
  return {
    owner: 'novastudio', total: '1,284',
    list: [
      mkComment({ name: 'mia.designs', handle: 'miadesigns', text: 'This is the best thing I have seen all week 😭🔥', time: '2h', likes: '4,210', liked: true, pinned: true, hearted: true, more: '12',
        replies: [mkComment({ name: 'novastudio', handle: 'novastudio', text: 'Thank you Mia!! 💜 more coming soon', time: '1h', likes: '302', creator: true, verified: true })] }),
      mkComment({ name: 'jordan_k', handle: 'jordank', text: 'Okay but who else watched it 5 times', time: '3h', likes: '1,055' }),
      mkComment({ name: 'sam.cooks', handle: 'samcooks', text: 'Tutorial when?? I need this for my channel', time: '5h', likes: '88', more: '3' }),
    ],
  };
}
function thumb(ctx, x, y, c, down) {
  ctx.save(); ctx.translate(x, y); if (down) ctx.rotate(Math.PI);
  ctx.strokeStyle = c; ctx.lineWidth = 1.7; ctx.lineJoin = 'round';
  ctx.strokeRect(-8, -1, 3.5, 9);
  ctx.beginPath(); ctx.moveTo(-3, 8); ctx.lineTo(-3, -1); ctx.lineTo(0.5, -8); ctx.quadraticCurveTo(3.5, -8, 3, -4); ctx.lineTo(2, -1); ctx.lineTo(7, -1); ctx.quadraticCurveTo(9, -1, 8.4, 1.4); ctx.lineTo(7, 7); ctx.quadraticCurveTo(6.5, 8, 5, 8); ctx.closePath(); ctx.stroke();
  ctx.restore();
}
// Draws (ctx) or only measures (ctx = null) the comment sheet; returns its height.
function drawComments(ctx, s) {
  const C = s.comments || defaultComments(), P = s.platform, d = s.dark, w = 390;
  const fg = d ? '#F1F1F1' : '#0F0F0F', grey = d ? '#A3A3A3' : '#737373';
  const bg = d ? ({ ytcomments: '#0F0F0F', ttcomments: '#121212' }[P] || '#000000') : '#FFFFFF';
  const line = d ? '#2F2F2F' : '#EAEAEA';
  const D = !!ctx;
  const T = (t, x, y, font, color, align) => { if (D) txt(ctx, t, x, y, font, color, align); };
  const lines = (t, font, max) => { mctx.font = font; return wrap(t || ' ', max); };
  const av = (c, x, y, size) => { if (D) avatar(ctx, { name: c.name, avatar: c.avatar, color: COLORS[hash(c.name) % COLORS.length] }, x, y, size); };
  const handleOf = (c) => String(c.handle || c.name).replace(/^@/, '').replace(/\s+/g, '').toLowerCase();
  if (P === 'ttreply') {
    if (!D) return H;
    const c = C.list[0] || mkComment();
    pic(ctx, C.image, 0, 0, w, H, 0, ['#0F172A', '#4C1D95', '#BE185D']);
    let g = ctx.createLinearGradient(0, H - 300, 0, H); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.6)'); ctx.fillStyle = g; ctx.fillRect(0, H - 300, w, 300);
    statusBar(ctx, s, '#fff');
    const cf = `600 16px ${FONT}`, cl = lns(cf, c.text, w - 120, 4), cw = Math.min(w - 64, Math.max(...cl.map((l) => measure(cf, l)), 180) + 40), ch = 52 + cl.length * 22, cx = (w - cw) / 2, cy = Math.round(H * 0.26);
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.25)'; ctx.shadowBlur = 16; ctx.fillStyle = '#fff'; rr(ctx, cx, cy, cw, ch, 14); ctx.fill(); ctx.restore();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(cx + 26, cy + ch - 1); ctx.lineTo(cx + 40, cy + ch - 1); ctx.lineTo(cx + 26, cy + ch + 12); ctx.closePath(); ctx.fill();
    avatar(ctx, { name: c.name, avatar: c.avatar, color: COLORS[hash(c.name) % COLORS.length] }, cx + 14, cy + 12, 24);
    txt(ctx, fit(`13px ${FONT}`, `Reply to ${String(c.name).replace(/^@/, '')}'s comment`, cw - 60), cx + 46, cy + 24, `13px ${FONT}`, '#8A8B91');
    para(ctx, cl, cx + 16, cy + 56, 22, cf, '#161823');
    const rx = w - 34; let ry = H - 420;
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.3)'; ctx.shadowBlur = 5;
    avatar(ctx, { name: C.owner, color: '#8E4EC6' }, rx - 23, ry - 23, 46);
    ry += 76; IC.heart(ctx, rx, ry - 15, 34, '#fff', '#fff'); txt(ctx, c.likes || '0', rx, ry + 30, `600 13px ${FONT}`, '#fff', 'center');
    ry += 72; IX.bubbleFill(ctx, rx, ry, '#fff', '#555'); txt(ctx, C.total || '0', rx, ry + 30, `600 13px ${FONT}`, '#fff', 'center');
    ry += 72; ctx.save(); ctx.translate(rx, ry); ctx.scale(1.3, 1.3); IX.shareArrow(ctx, 0, 0, '#fff', true); ctx.restore(); txt(ctx, 'Share', rx, ry + 30, `600 13px ${FONT}`, '#fff', 'center');
    ctx.restore();
    txt(ctx, '@' + String(C.owner || '').replace(/^@/, ''), 14, H - HOME - 82, `700 16px ${FONT}`, '#fff');
    txt(ctx, fit(`15px ${FONT}`, C.caption || `Replying to @${handleOf(c)} 💬`, w - 90), 14, H - HOME - 58, `15px ${FONT}`, '#fff');
    ctx.fillStyle = 'rgba(255,255,255,.18)'; rr(ctx, 12, H - HOME - 40, w - 24, 34, 17); ctx.fill(); txt(ctx, 'Add comment…', 28, H - HOME - 23, `14px ${FONT}`, 'rgba(255,255,255,.8)');
    homeInd(ctx, s, '#fff');
    return H;
  }
  if (D) { ctx.fillStyle = bg; ctx.fillRect(0, 0, w, 20000); }
  let y = 0;
  const all = [];
  C.list.forEach((c) => { all.push({ c, reply: false }); (c.replies || []).forEach((r) => all.push({ c: r, reply: true, parent: c })); if (+String(c.more).replace(/\D/g, '') > 0) all.push({ more: c.more, parent: c }); });
  const nlikes = (c) => +String(c.likes).replace(/\D/g, '') > 0;
  if (P === 'fbcomments' || P === 'licomments') {
    const li = P === 'licomments', acc = li ? (d ? '#71B7FB' : '#0A66C2') : (d ? '#4599FF' : '#0866FF'), bub = d ? '#3A3B3C' : li ? '#F2F2F2' : '#F0F2F5';
    T(li ? 'Comments' : 'Most relevant', 16, 28, `700 16px ${FONT}`, fg); if (D && !li) IX.chevD(ctx, 16 + measure(`700 16px ${FONT}`, 'Most relevant') + 10, 29, fg, 0.8);
    if (D) { ctx.fillStyle = line; ctx.fillRect(0, 52, w, 1); }
    y = 64;
    for (const e of all) {
      if (e.more) { T(`View ${e.more} more replies`, 66, y + 8, `600 13px ${FONT}`, grey); y += 28; continue; }
      const c = e.c, ax = e.reply ? 58 : 12, as = e.reply ? 28 : 38, bx = ax + as + 8, max = w - bx - 40, tf = `14.5px ${FONT}`, nf = `600 13.5px ${FONT}`;
      av(c, ax, y, as);
      const L = lines(c.text, tf, max), head = li ? 2 : 1;
      const bw = Math.min(w - bx - 12, Math.max(measure(nf, c.name) + (c.verified ? 18 : 0) + (li ? 60 : 0), ...L.map((l) => measure(tf, l))) + 24), bh = 12 + 18 * head + L.length * 19 + 6;
      if (D) { ctx.fillStyle = bub; rr(ctx, bx, y, bw, bh, li ? [2, 12, 12, 12] : 16); ctx.fill(); }
      T(c.name, bx + 12, y + 16, nf, fg);
      let nx = bx + 12 + measure(nf, c.name) + 4;
      if (c.verified) { if (D) IC.badge(ctx, nx + 6, y + 16, 6, acc); nx += 15; }
      if (c.creator) T(li ? '· Author' : 'Author', nx + 2, y + 16, `600 12px ${FONT}`, acc);
      if (li) { T(c.time, bx + bw - 12, y + 16, `12px ${FONT}`, grey, 'right'); T(fit(`12px ${FONT}`, c.handle ? '@' + handleOf(c) : 'Member', bw - 24), bx + 12, y + 33, `12px ${FONT}`, grey); }
      L.forEach((l, k) => T(l, bx + 12, y + 18 * head + 18 + k * 19, tf, fg));
      if (nlikes(c) && D) {
        const lf = `12px ${FONT}`, lw = measure(lf, c.likes) + 30, rx = Math.min(w - lw - 8, bx + bw - lw + 14), ry = y + bh - 9;
        ctx.fillStyle = d ? '#242526' : '#FFFFFF'; rr(ctx, rx, ry, lw, 20, 10); ctx.fill(); ctx.strokeStyle = line; ctx.lineWidth = 1; rr(ctx, rx, ry, lw, 20, 10); ctx.stroke();
        ctx.fillStyle = c.hearted ? '#F33E58' : acc; ctx.beginPath(); ctx.arc(rx + 11, ry + 10, 7, 0, 7); ctx.fill(); txt(ctx, c.hearted ? '♥' : '👍', rx + 11, ry + 10.5, `9px ${FONT}`, '#fff', 'center');
        txt(ctx, c.likes, rx + 22, ry + 10.5, lf, grey);
      }
      let ax2 = bx + 12; const ay = y + bh + 14;
      (li ? ['Like', 'Reply'] : [c.time, 'Like', 'Reply']).forEach((t, i) => { const f = `${!li && i === 0 ? 400 : 600} 12.5px ${FONT}`; T(t, ax2, ay, f, t === 'Like' && c.liked ? acc : grey); ax2 += measure(f, t) + 16; });
      y = ay + 18;
    }
    if (D) { ctx.fillStyle = line; ctx.fillRect(0, y, w, 1); }
    av({ name: 'You', avatar: s.meAvatar }, 12, y + 12, 34);
    if (D) { ctx.fillStyle = bub; rr(ctx, 54, y + 10, w - 66, 38, 19); ctx.fill(); }
    T(li ? 'Add a comment…' : 'Write a comment…', 70, y + 29.5, `14px ${FONT}`, grey);
    return Math.ceil(y + 62);
  }
  if (P === 'redditcomments') {
    const blue = d ? '#6CA0FF' : '#0079D3', up = '#FF4500';
    const arrow = (x, yy, upw, c) => { if (!D) return; ctx.strokeStyle = c; ctx.lineWidth = 1.6; ctx.lineJoin = 'round'; ctx.beginPath(); const k = upw ? 1 : -1; ctx.moveTo(x, yy - 7 * k); ctx.lineTo(x + 7, yy); ctx.lineTo(x + 3, yy); ctx.lineTo(x + 3, yy + 6 * k); ctx.lineTo(x - 3, yy + 6 * k); ctx.lineTo(x - 3, yy); ctx.lineTo(x - 7, yy); ctx.closePath(); ctx.stroke(); };
    T(`${C.total} Comments`, 16, 28, `700 16px ${FONT}`, fg); T('Sort by: Best', w - 16, 28, `13px ${FONT}`, grey, 'right');
    if (D) { ctx.fillStyle = line; ctx.fillRect(0, 52, w, 1); }
    y = 64;
    for (const e of all) {
      if (e.more) { T(`${e.more} more replies`, 62, y + 8, `600 13px ${FONT}`, blue); y += 28; continue; }
      const c = e.c, ax = e.reply ? 40 : 14, as = 26, tx = ax + as + 8, max = w - tx - 14, y0 = y;
      av(c, ax, y, as);
      const nf = `600 12.5px ${FONT}`, nm = handleOf(c);
      T(nm, tx, y + 13, nf, fg); let nx = tx + measure(nf, nm) + 6;
      if (c.creator) { T('OP', nx, y + 13, `700 12px ${FONT}`, blue); nx += 22; }
      T(`· ${c.time}`, nx, y + 13, `12.5px ${FONT}`, grey);
      const L = lines(c.text, `14px ${FONT}`, max);
      L.forEach((l, k) => T(l, tx, y + 38 + k * 19, `14px ${FONT}`, fg));
      const ay = y + 38 + L.length * 19 + 10;
      if (D) { IC.dots(ctx, tx + 6, ay, grey); IC.comment(ctx, w - 150, ay, grey); }
      T('Reply', w - 134, ay, `600 12.5px ${FONT}`, grey);
      arrow(w - 84, ay, true, c.liked ? up : grey); T(c.likes, w - 58, ay, `600 12.5px ${FONT}`, c.liked ? up : fg, 'center'); arrow(w - 30, ay, false, grey);
      if (e.reply && D) { ctx.fillStyle = line; ctx.fillRect(26, y0 - 10, 2, ay + 10 - y0 + 10); }
      y = ay + 22;
    }
    if (D) { ctx.fillStyle = line; ctx.fillRect(0, y, w, 1); ctx.fillStyle = d ? '#1A282D' : '#F6F7F8'; rr(ctx, 12, y + 10, w - 24, 38, 19); ctx.fill(); }
    T('Join the conversation', 28, y + 29.5, `14px ${FONT}`, grey);
    return Math.ceil(y + 60);
  }

  if (P === 'igcomments') {
    if (D) { ctx.fillStyle = d ? '#555' : '#D4D4D4'; rr(ctx, w / 2 - 18, 8, 36, 4, 2); ctx.fill(); }
    T('Comments', w / 2, 34, `700 16px ${FONT}`, fg, 'center');
    if (D) { ctx.fillStyle = line; ctx.fillRect(0, 55, w, 1); }
    y = 66;
    for (const e of all) {
      if (e.more) { if (D) { ctx.fillStyle = grey; ctx.fillRect(64, y + 8, 24, 1); } T(`View ${e.more} more replies`, 96, y + 8, `600 12px ${FONT}`, grey); y += 26; continue; }
      const c = e.c, ax = e.reply ? 64 : 16, as = e.reply ? 26 : 34, tx = ax + as + 12, max = w - tx - 46;
      if (c.pinned && !e.reply) { T('📌 Pinned', tx, y + 6, `12px ${FONT}`, grey); y += 18; }
      av(c, ax, y + 2, as);
      const nf = `600 13px ${FONT}`, nm = String(c.name).replace(/^@/, '');
      T(nm, tx, y + 8, nf, fg); let nx = tx + measure(nf, nm) + 4;
      if (c.verified) { if (D) IC.badge(ctx, nx + 6, y + 8, 6, '#0095F6'); nx += 15; }
      T(`${c.time}${c.creator ? ' · Author' : ''}`, nx + 2, y + 8, `13px ${FONT}`, grey);
      const L = lines(c.text, `14px ${FONT}`, max);
      L.forEach((l, k) => T(l, tx, y + 27 + k * 18, `14px ${FONT}`, fg));
      const ry = y + 27 + L.length * 18 + 4;
      T('Reply', tx, ry, `600 12px ${FONT}`, grey);
      if (D) IC.heart(ctx, w - 24, y + 4, 14, grey, c.liked ? '#FF3040' : null);
      if (+String(c.likes).replace(/\D/g, '') > 0) T(c.likes, w - 24, y + 30, `11px ${FONT}`, grey, 'center');
      y = Math.max(y + as + 8, ry + 14) + 8;
    }
    if (D) { ctx.fillStyle = line; ctx.fillRect(0, y, w, 1); }
    ['❤️', '🙌', '🔥', '👏', '😢', '😍', '😮', '😂'].forEach((em, i) => T(em, 28 + i * 47, y + 26, `24px ${FONT}`, fg, 'center'));
    y += 50;
    av({ name: 'You', avatar: s.meAvatar }, 16, y + 6, 34);
    if (D) { ctx.strokeStyle = line; ctx.lineWidth = 1; rr(ctx, 60, y + 4, w - 76, 38, 19); ctx.stroke(); }
    T(fit(`14px ${FONT}`, `Add a comment for ${C.owner}…`, w - 110), 76, y + 23, `14px ${FONT}`, grey);
    return Math.ceil(y + 58);
  }
  if (P === 'ttcomments') {
    T(`${C.total} comments`, w / 2, 26, `600 14px ${FONT}`, fg, 'center');
    if (D) { stroke(ctx, [[w - 26, 20], [w - 16, 30]], fg, 1.8); stroke(ctx, [[w - 16, 20], [w - 26, 30]], fg, 1.8); }
    y = 52;
    for (const e of all) {
      if (e.more) { T(`View ${e.more} replies ⌄`, 64, y + 8, `600 13px ${FONT}`, grey); y += 28; continue; }
      const c = e.c, ax = e.reply ? 64 : 12, as = e.reply ? 24 : 40, tx = ax + as + 10, max = w - tx - 50;
      av(c, ax, y, as);
      const nf = `600 13px ${FONT}`; const nc = d ? 'rgba(255,255,255,.6)' : '#8A8B91';
      T(c.name, tx, y + 8, nf, nc); let nx = tx + measure(nf, c.name) + 4;
      if (c.verified) { if (D) IC.badge(ctx, nx + 6, y + 8, 6, '#20D5EC'); nx += 15; }
      if (c.creator) T('· Creator', nx, y + 8, `600 12px ${FONT}`, '#FE2C55');
      const L = lines(c.text, `15px ${FONT}`, max);
      L.forEach((l, k) => T(l, tx, y + 28 + k * 20, `15px ${FONT}`, fg));
      const ry = y + 28 + L.length * 20 + 4;
      T(c.time, tx, ry, `13px ${FONT}`, grey);
      T('Reply', tx + measure(`13px ${FONT}`, c.time) + 18, ry, `600 13px ${FONT}`, grey);
      if (c.pinned && !e.reply) T('Pinned', tx + measure(`13px ${FONT}`, c.time) + 70, ry, `13px ${FONT}`, grey);
      if (D) IC.heart(ctx, w - 28, y + 14, 17, grey, c.liked ? '#FE2C55' : null);
      T(c.likes, w - 28, y + 44, `12px ${FONT}`, grey, 'center');
      let ey = ry;
      if (c.hearted) { ey += 22; if (D) IC.heart(ctx, tx, ey - 6, 11, null, '#FE2C55'); T('Liked by creator', tx + 16, ey, `12px ${FONT}`, grey); }
      y = Math.max(y + as + 10, ey + 16) + 6;
    }
    if (D) { ctx.fillStyle = line; ctx.fillRect(0, y, w, 1); }
    if (D) { ctx.fillStyle = d ? '#2F2F2F' : '#F1F1F2'; rr(ctx, 12, y + 12, w - 24, 40, 20); ctx.fill(); }
    T('Add comment…', 30, y + 32, `14px ${FONT}`, grey);
    T('@', w - 62, y + 32, `600 18px ${FONT}`, fg, 'center');
    if (D) IC.smile(ctx, w - 34, y + 32, fg);
    return Math.ceil(y + 64);
  }
  if (P === 'ytcomments') {
    const blue = d ? '#3EA6FF' : '#065FD4';
    T('Comments', 16, 28, `700 18px ${FONT}`, fg);
    T(C.total, 16 + measure(`700 18px ${FONT}`, 'Comments') + 8, 29, `15px ${FONT}`, grey);
    if (D) { stroke(ctx, [[w - 26, 22], [w - 16, 32]], fg, 1.8); stroke(ctx, [[w - 16, 22], [w - 26, 32]], fg, 1.8); [0, 5, 10].forEach((dy, i) => stroke(ctx, [[w - 66, 21 + dy], [w - 66 + 16 - i * 5, 21 + dy]], fg, 1.8)); }
    if (D) { ctx.fillStyle = line; ctx.fillRect(0, 54, w, 1); }
    y = 66;
    for (const e of all) {
      if (e.more) { T(`⌄  ${e.more} replies`, 64, y + 8, `600 14px ${FONT}`, blue); y += 30; continue; }
      const c = e.c, ax = e.reply ? 64 : 12, as = e.reply ? 24 : 40, tx = ax + as + 12, max = w - tx - 30;
      if (c.pinned && !e.reply) { T(`📌 Pinned by @${C.owner}`, tx, y + 6, `12px ${FONT}`, grey); y += 20; }
      av(c, ax, y, as);
      const h = `@${handleOf(c)}`, hf = `${c.creator ? 500 : 400} 12px ${FONT}`;
      let hx = tx;
      if (c.creator && D) { ctx.fillStyle = d ? '#3F3F3F' : '#E5E5E5'; rr(ctx, tx - 2, y, measure(hf, h) + 12, 18, 9); ctx.fill(); hx = tx + 4; }
      T(h, hx, y + 9, hf, c.creator ? fg : grey);
      let mx = hx + measure(hf, h) + (c.creator ? 10 : 4);
      if (c.verified) { T('✓', mx + 2, y + 9, `700 11px ${FONT}`, grey); mx += 12; }
      T(`· ${c.time}`, mx + 2, y + 9, `12px ${FONT}`, grey);
      const L = lines(c.text, `14px ${FONT}`, max);
      L.forEach((l, k) => T(l, tx, y + 28 + k * 20, `14px ${FONT}`, fg));
      const ay = y + 28 + L.length * 20 + 8;
      if (D) { thumb(ctx, tx + 8, ay, c.liked ? fg : fg); thumb(ctx, tx + 82, ay + 1, fg, true); IC.comment(ctx, tx + 126, ay, fg); }
      if (+String(c.likes).replace(/\D/g, '') > 0) T(c.likes, tx + 24, ay + 1, `12px ${FONT}`, grey);
      if (c.hearted && D) { avatar(ctx, { name: C.owner, color: '#E5484D' }, tx + 156, ay - 9, 18); ctx.fillStyle = '#FF0033'; IC.heart(ctx, tx + 172, ay + 1, 9, null, '#FF0033'); }
      y = Math.max(y + as + 10, ay + 18) + 8;
    }
    if (D) { ctx.fillStyle = line; ctx.fillRect(0, y, w, 1); }
    av({ name: 'You', avatar: s.meAvatar }, 16, y + 14, 26);
    T('Add a comment…', 54, y + 27, `14px ${FONT}`, grey);
    if (D) { ctx.fillStyle = line; ctx.fillRect(54, y + 40, w - 70, 1); }
    return Math.ceil(y + 56);
  }
  // xreplies / threadsreplies
  const th = P === 'threadsreplies', xb = th ? (d ? '#F1F1F1' : '#000000') : '#1D9BF0', ty0 = th ? 30 : 52;
  if (D) IC.back(ctx, 16, 26, fg);
  T(th ? 'Thread' : 'Post', 52, 26, `700 18px ${FONT}`, fg);
  if (D) { ctx.fillStyle = line; ctx.fillRect(0, 51, w, 1); }
  y = 52;
  let prevAv = null;
  for (const e of all) {
    if (e.more) { T(`Show ${e.more} more replies`, 68, y + 20, `15px ${FONT}`, xb); y += 40; if (D) { ctx.fillStyle = line; ctx.fillRect(0, y, w, 1); } prevAv = null; continue; }
    const c = e.c, top = y + 12, tx = 66, max = w - tx - 16;
    if (e.reply && prevAv != null && D) { ctx.fillStyle = d ? '#333639' : '#CFD9DE'; ctx.fillRect(35, prevAv, 2, top - prevAv); }
    av(c, 16, top, 40);
    const nf = `700 15px ${FONT}`; const nm = fit(nf, c.name, 150);
    T(nm, tx, top + 9, nf, fg); let nx = tx + measure(nf, nm) + 4;
    if (c.verified) { if (D) IC.badge(ctx, nx + 8, top + 9, 8, th ? '#0095F6' : '#1D9BF0'); nx += 20; }
    T(fit(`15px ${FONT}`, th ? c.time : `@${handleOf(c)} · ${c.time}`, w - nx - 16), nx, top + 9, `15px ${FONT}`, grey);
    if (!th) { T('Replying to ', tx, top + 30, `14px ${FONT}`, grey);
    T(`@${e.reply ? handleOf(e.parent) : C.owner}`, tx + measure(`14px ${FONT}`, 'Replying to '), top + 30, `14px ${FONT}`, xb); }
    const L = lines(c.text, `15px ${FONT}`, max);
    L.forEach((l, k) => T(l, tx, top + ty0 + k * 20, `15px ${FONT}`, fg));
    const ay = top + ty0 + L.length * 20 + 10, step = (w - tx - 10) / 5;
    if (D && th) { IC.heart(ctx, tx + 8, ay - 9, 18, fg, c.liked ? '#FF3040' : null); IC.comment(ctx, tx + 58, ay, fg); IC.repost(ctx, tx + 108, ay, fg); IC.send(ctx, tx + 158, ay, fg); }
    else if (D) {
      IC.comment(ctx, tx + 8, ay, grey); IC.repost(ctx, tx + step + 8, ay, grey);
      IC.heart(ctx, tx + step * 2 + 8, ay - 9, 18, grey, c.liked ? '#F91880' : null);
      [6, 10, 14].forEach((hh, i) => { ctx.fillStyle = grey; ctx.fillRect(tx + step * 3 + 2 + i * 5, ay + 7 - hh, 2, hh); });
      IC.share(ctx, tx + step * 4 + 8, ay, grey);
    }
    if (th) { if (nlikes(c)) T(c.likes, tx + 22, ay + 1, `13px ${FONT}`, grey); if (c.replies?.length) T(String(c.replies.length), tx + 72, ay + 1, `13px ${FONT}`, grey); }
    else { T(c.replies?.length ? String(c.replies.length) : '', tx + 22, ay + 1, `13px ${FONT}`, grey);
    T(c.likes, tx + step * 2 + 22, ay + 1, `13px ${FONT}`, c.liked ? '#F91880' : grey); }
    y = ay + 20;
    prevAv = top + 44;
    const nextIsReply = all[all.indexOf(e) + 1]?.reply;
    if (!nextIsReply && D) { ctx.fillStyle = line; ctx.fillRect(0, y, w, 1); }
  }
  if (D) { ctx.fillStyle = line; ctx.fillRect(0, y, w, 1); }
  av({ name: 'You', avatar: s.meAvatar }, 16, y + 12, 32);
  T(th ? `Reply to ${C.owner}…` : 'Post your reply', 60, y + 28, `16px ${FONT}`, grey);
  if (D) { ctx.fillStyle = th ? (d ? '#3A3A3A' : '#D9D9D9') : d ? '#787A7A' : '#8ECDF8'; rr(ctx, w - 82, y + 12, 66, 32, 16); ctx.fill(); }
  T(th ? 'Post' : 'Reply', w - 49, y + 28.5, `700 14px ${FONT}`, '#fff', 'center');
  return Math.ceil(y + 58);
}
function drawPost(ctx, s) { if (XR[s.platform]) return XR[s.platform].draw(ctx, s); if (COMMENTS.includes(s.platform)) drawComments(ctx, s); else if (s.platform === 'igpost') drawIG(ctx, s); else drawX(ctx, s); }

/* ───────────────────────── extra formats (AI chat, email, screens, story, inbox, activity, feed, profile, more posts) ───────────────────────── */
const KINDS = [
  ['chat', 'Chat', CHAT], ['aichat', 'AI Chat', ['aichat', 'aiclaude', 'aigemini', 'aigrok', 'aiperplexity']], ['email', 'Email', ['email', 'gmail', 'redactedmail', 'outlook']], ['screens', 'Screens', ['lockscreen', 'homescreen', 'callscreen', 'recents', 'androidshade', 'datematch']],
  ['comments', 'Comments', COMMENTS], ['story', 'Story', ['igstory', 'wastatus', 'ttstory', 'snapstory']], ['post', 'Post', POST], ['inbox', 'Inbox', ['iginbox', 'wainbox', 'imsginbox', 'snapinbox', 'ttinbox', 'msgrinbox']],
  ['activity', 'Activity', ['igactivity', 'ttactivity', 'xactivity', 'fbactivity', 'threadsactivity']], ['feed', 'Feed', ['ttfeed', 'igfeed', 'fbfeed']], ['profile', 'Profile', ['igprofile', 'waprofile', 'ttprofile', 'xprofile', 'fbprofile', 'snapprofile', 'discordprofile']],
];
const CHIP = { igpost: 'Instagram', ttpost: 'TikTok', ytpost: 'YouTube', xpost: 'X', fbpost: 'Facebook', threadspost: 'Threads', redditpost: 'Reddit', lipost: 'LinkedIn', iginbox: 'Instagram', wainbox: 'WhatsApp', igcomments: 'Instagram', ttcomments: 'TikTok', ytcomments: 'YouTube', xreplies: 'X' };
Object.assign(CHIP, { aichat: 'ChatGPT', aiclaude: 'Claude', aigemini: 'Gemini', aigrok: 'Grok', aiperplexity: 'Perplexity', email: 'Apple Mail', gmail: 'Gmail', redactedmail: 'Redacted Email', outlook: 'Outlook', lockscreen: 'Lock screen', homescreen: 'Home screen', callscreen: 'Call screen', igstory: 'Instagram', wastatus: 'WhatsApp', ttstory: 'TikTok', snapstory: 'Snapchat', imsginbox: 'iMessage', snapinbox: 'Snapchat', ttinbox: 'TikTok', msgrinbox: 'Messenger', igactivity: 'Instagram', ttactivity: 'TikTok', xactivity: 'X', fbactivity: 'Facebook', threadsactivity: 'Threads', ttfeed: 'TikTok', igfeed: 'Instagram', fbfeed: 'Facebook', igprofile: 'Instagram', waprofile: 'WhatsApp', ttprofile: 'TikTok', xprofile: 'X', fbprofile: 'Facebook', snapprofile: 'Snapchat', discordprofile: 'Discord', fbcomments: 'Facebook', threadsreplies: 'Threads', redditcomments: 'Reddit', licomments: 'LinkedIn', ttreply: 'TikTok reply' });
Object.assign(LABELS, { recents: 'Missed calls', androidshade: 'Android notifications', datematch: 'Dating match' });
Object.assign(LABELS, { aiclaude: 'Claude-style AI chat', aigemini: 'Gemini-style AI chat', aigrok: 'Grok-style AI chat', aiperplexity: 'Perplexity-style AI chat', gmail: 'Gmail email', redactedmail: 'Redacted email', outlook: 'Outlook email', homescreen: 'Home screen', wastatus: 'WhatsApp status', ttstory: 'TikTok story', snapstory: 'Snapchat story', imsginbox: 'iMessage list', snapinbox: 'Snapchat chat list', ttinbox: 'TikTok inbox', msgrinbox: 'Messenger chats', ttactivity: 'TikTok activity', xactivity: 'X notifications', fbactivity: 'Facebook notifications', threadsactivity: 'Threads activity', igfeed: 'Instagram Reels', fbfeed: 'Facebook Reels', waprofile: 'WhatsApp contact info', ttprofile: 'TikTok profile', xprofile: 'X profile', fbprofile: 'Facebook profile', snapprofile: 'Snapchat profile', discordprofile: 'Discord profile', fbcomments: 'Facebook comments', threadsreplies: 'Threads replies', redditcomments: 'Reddit comments', licomments: 'LinkedIn comments', ttreply: 'TikTok comment reply' });
const PASTEL = [['#C4B5FD', '#F9A8D4'], ['#93C5FD', '#A7F3D0'], ['#FDE68A', '#FCA5A5'], ['#A5B4FC', '#67E8F9'], ['#FBCFE8', '#FDBA74'], ['#86EFAC', '#93C5FD']];
const XDEF = {
  aichat: () => ({ title: 'Assistant', model: 'Fast model', input: 'Ask anything', msgs: [
    { role: 'user', text: 'Write a 3-line caption for a sunset beach photo', img: '' },
    { role: 'ai', text: 'Here are three options:\n- Chasing the last light of the day 🌅\n- Salt in the air, gold on the water\n- Proof that endings can be beautiful', img: '' },
    { role: 'user', text: 'Make the second one funnier', img: '' },
    { role: 'ai', text: '"Salt in the air, sand in places I will never talk about." 😂\n\nWant a few more in this style?', img: '' }] }),
  email: () => ({ box: 'Inbox', subject: 'Your interview is confirmed for Thursday', name: 'Priya Shah', addr: 'priya@northwind.example', avatar: '', to: 'me', time: '9:41 AM', starred: false,
    body: 'Hi Alex,\n\nThanks for taking the time to chat last week. We would love to meet you in person on Thursday at 10:00.\n\nThe address and a short brief are attached. Let me know if the time works for you.\n\nBest,\nPriya', image: '', attach: 'Interview-brief.pdf', attachSize: '248 KB' }),
  lockscreen: () => ({ wallpaper: '', date: 'Tue 9 Dec', time: '9:41', carrier: 'Carrier', silent: true, lowPower: true, style: 'glass', glassClock: true, island: true,
    weather: true, wIcon: 'moon', temp: '24°', cond: 'Clear', range: 'H:30° L:17°', stocks: true, tickers: 'AAPL | 241.84 | up\nBTC | 94,310.55 | down\nGOLD | 2,654.10 | up', notifs: [
    { app: 'Telegram', icon: '', color: '#1C1C1E', sender: 'Design Crew', avatar: '', avatarColor: '#2EC4D6', title: 'Design Crew → mira', text: 'Sam: 🔥😳', time: 'now' },
    { app: 'Messages', icon: '', color: '#34C759', sender: 'Alex', avatar: '', avatarColor: '#8E8E93', title: 'Alex', text: 'are you awake?? check the group chat 👀', time: '3m ago' }
  ] }),
  recents: () => ({ style: 'ios', filter: 'all', rows: [
    { name: 'Mom', label: 'mobile', time: '9:38', kind: 'missed', count: '3', day: 'Today' },
    { name: 'Jordan', label: 'mobile', time: '9:12', kind: 'out', count: '', day: 'Today' },
    { name: 'Book club', label: 'FaceTime Audio', time: '8:05', kind: 'in', count: '', day: 'Today' },
    { name: 'Unknown', label: 'unknown', time: 'Yesterday', kind: 'missed', count: '', day: 'Yesterday' },
    { name: 'Alex', label: 'mobile', time: 'Yesterday', kind: 'in', count: '2', day: 'Yesterday' },
    { name: 'Dentist', label: 'work', time: 'Monday', kind: 'out', count: '', day: 'Monday' }] }),
  androidshade: () => ({ clock: '9:41', date: 'Tue, 9 Dec', dark: true, tiles: 'Internet*, Bluetooth*, Do Not Disturb, Flashlight, Auto-rotate*, Battery Saver', brightness: 60, notifs: [
    { app: 'Messages', color: '#1A73E8', title: 'Alex', text: 'are you awake? check the group chat 👀', time: 'now', avatar: '' },
    { app: 'Messages', color: '#1A73E8', title: 'Mom', text: 'Call me when you can', time: '5m', avatar: '' },
    { app: 'Calendar', color: '#0F9D58', title: 'Book club', text: 'Today at 19:00 · Riverside Café', time: '1h', avatar: '' },
    { app: 'Weather', color: '#F4B400', title: 'Rain expected', text: 'Light rain from 15:00, take an umbrella', time: '2h', avatar: '' }] }),
  datematch: () => ({ view: 'match', name: 'Riley', photo: '', mePhoto: '', title: 'You matched!', sub: 'You and Riley liked each other.', c1: '#FF5F6D', c2: '#FFC371', field: 'Say something nice…', newMatches: 'Sam, Jordan, Casey, Morgan, Robin', rows: [
    { name: 'Riley', avatar: '', text: 'haha that hike looks amazing', time: '2m', unread: true },
    { name: 'Sam', avatar: '', text: 'You: what are you up to this weekend?', time: '1h', unread: false },
    { name: 'Casey', avatar: '', text: 'Sent a GIF', time: 'Yesterday', unread: false }] }),
  callscreen: () => ({ name: 'Mom ❤️', label: 'mobile', avatar: '', wallpaper: '', state: 'incoming', duration: '02:14' }),
  homescreen: () => ({ wallpaper: '', widget: true, city: 'San Francisco', temp: '21°', cond: 'Mostly sunny', range: 'H:24°  L:15°', apps: 'FaceTime, Calendar, Photos, Camera, Mail, Clock, Maps, Weather, Notes, Reminders, Stocks, Books, App Store, Podcasts, TV, Health', dock: 'Phone, Safari, Messages, Music', badges: 'Messages:3, Mail:12, App Store:2' }),
  igstory: () => ({ name: 'novastudio', avatar: '', time: '2h', image: '', text: 'new drop this friday 👀', textStyle: 'pill', segs: 4, seg: 2, music: '', link: '', reply: 'Send message', liked: false }),
  iginbox: () => ({ handle: 'novastudio', me: '', myNote: 'Your note', primary: '5', navBar: true, rows: [
    { name: 'Mia Torres', avatar: '', text: '3 new messages', time: '2m', unread: true, online: false, ring: 'story' },
    { name: 'Nova Studio Team', avatar: '', text: 'Jordan sent a reel', time: '2h', unread: true, online: false, ring: 'none' },
    { name: 'Sam Lee', avatar: '', text: 'Sent 5h ago', time: '', unread: false, online: false, ring: 'none' },
    { name: 'Design Club', avatar: '', text: 'Sent 5h ago', time: '', unread: false, online: false, ring: 'seen' },
    { name: 'Taylor Brooks', avatar: '', text: '3 new messages', time: '5h', unread: true, online: false, ring: 'none' },
    { name: 'Chris', avatar: '', text: 'Seen yesterday', time: '', unread: false, online: true, ring: 'none' },
    { name: 'Alex Kim', avatar: '', text: 'Liked a message', time: '1d', unread: false, online: false, ring: 'none' }],
    notes: [
      { name: 'Jordan', avatar: '', note: 'Starlight', sub: 'Lo-fi Beats', song: true },
      { name: 'Sam Lee', avatar: '', note: 'Ocean Eyes', sub: 'Indie Mix', song: true },
      { name: 'Taylor', avatar: '', note: 'beach this weekend? 🌊', sub: '', song: false }] }),
  wainbox: () => ({ view: 'chats', channels: [
    { name: 'Daily Plant Tips', avatar: '', text: '🌿 Water succulents less in winter. Once every 2–3 weeks is plenty.', time: '9:30', unread: '3', verified: false },
    { name: 'City Running Club', avatar: '', text: 'Sunday 7am route is up — 10K along the river 🏃', time: 'Yesterday', unread: '', verified: false },
    { name: 'Weekend Recipes', avatar: '', text: 'Photo', time: 'Friday', unread: '12', verified: true }],
    suggest: 'Book Nook, Indie Games Daily, Sky Watchers', comms: [
    { name: 'Maple Street Neighbours', avatar: '', groups: 'Announcements | Street party: who is bringing chairs? | 2m\nGarden swap | Ana: I have spare tomato seedlings | 1h\nLost & found | Found a blue bike helmet near no. 14 | Yesterday' },
    { name: 'Class of 2016', avatar: '', groups: 'Announcements | Reunion date confirmed: 14 June 🎉 | Monday' }], rows: [
    { name: 'Alex', avatar: '', text: 'are you coming tonight?', time: '9:41', unread: '2', status: '' },
    { name: 'Family 🏡', avatar: '', text: 'Mom: dinner at 7', time: '9:12', unread: '5', status: '' },
    { name: 'Jordan', avatar: '', text: 'Ok see you there', time: 'Yesterday', unread: '', status: 'read' },
    { name: 'Work team', avatar: '', text: 'Sam: the deck is ready', time: 'Yesterday', unread: '', status: '' },
    { name: 'Taylor', avatar: '', text: 'Photo', time: 'Monday', unread: '', status: 'delivered' },
    { name: 'Chris', avatar: '', text: 'Voice call', time: 'Sunday', unread: '', status: '' }] }),
  igactivity: () => ({ rows: [
    { sec: 'New', name: 'mia.designs', avatar: '', text: 'liked your photo.', time: '2m', right: 'post', thumb: '' },
    { sec: 'Today', name: 'jordan_k', avatar: '', text: 'started following you.', time: '1h', right: 'follow', thumb: '' },
    { sec: 'Today', name: 'sam.cooks', avatar: '', text: 'commented: need the tutorial 🔥', time: '3h', right: 'post', thumb: '' },
    { sec: 'This week', name: 'taylor', avatar: '', text: 'mentioned you in a comment: @novastudio this is so good', time: '2d', right: 'post', thumb: '' },
    { sec: 'This week', name: 'chris.r', avatar: '', text: 'started following you.', time: '3d', right: 'following', thumb: '' },
    { sec: 'This week', name: 'design.club', avatar: '', text: 'and 214 others liked your reel.', time: '5d', right: 'post', thumb: '' }] }),
  ttfeed: () => ({ image: '', name: 'novastudio', avatar: '', caption: 'POV: you finally ship the side project 🚀 #buildinpublic #fyp', music: 'original sound - novastudio', likes: '248.1K', comments: '1,920', saves: '31.4K', shares: '8,204', tab: 'foryou', liked: false }),
  igprofile: () => ({ handle: 'novastudio', name: 'Nova Studio', avatar: '', verified: true, posts: '248', followers: '128K', following: '312', category: 'Design studio',
    bio: 'We build free tools for creators ✨\nLisbon · Remote', link: 'dummydetail.app', own: false, followed: false, grid: [],
    highlights: [{ title: 'Studio', img: '' }, { title: 'Team', img: '' }, { title: 'Launch', img: '' }, { title: 'Q&A', img: '' }] }),
  msgrinbox: () => ({ me: '', myNote: 'Post a note', notes: [
      { name: 'Leo', avatar: '', online: true }, { name: 'Priya', avatar: '', online: true }, { name: 'Marcus', avatar: '', online: true }, { name: 'Ana', avatar: '', online: false }],
    rows: [
      { name: 'Leo, Priya, Marcus, Ana, Sam', avatar: '', avatar2: '', group: true, text: 'Leo: Hello', time: '2 Nov', unread: false, online: false, seen: false },
      { name: 'Priya Shah', avatar: '', text: 'You sent an attachment.', time: '27 Sep', unread: false, online: false, seen: true },
      { name: 'Marcus Lee', avatar: '', text: 'Ok bro', time: '7 Nov 2025', unread: false, online: false, seen: false },
      { name: 'Ana Costa', avatar: '', text: 'Thanks for visiting my page!', time: '27 Aug 2025', unread: false, online: false, seen: false },
      { name: 'Green Leaf Café', avatar: '', text: 'Hi, thank you for showing interest in our menu', time: '14 Aug 2025', unread: false, online: false, seen: false },
      { name: 'Sam Patel', avatar: '', text: 'See you tomorrow', time: '12 Aug 2025', unread: false, online: false, seen: false },
      { name: 'Nina Roy', avatar: '', text: 'Haha yes', time: '3 Aug 2025', unread: false, online: false, seen: false }] }),
  imsginbox: () => ({ searchBar: true, rows: [
      { name: 'NOVABK-S', avatar: '', kind: 'business', text: 'Dear customer, your November statement is ready to view in the Nova Bank app.', time: '4:58 PM', unread: true },
      { name: 'QUIKPAY-T', avatar: '', kind: 'business', text: 'Your order #4821 has been packed and will be shipped today. Track it in the app.', time: '1:28 PM', unread: true },
      { name: 'CITYGYM-P', avatar: '', kind: 'business', text: 'New year offer: 20% off annual plans this week only.', time: '12:16 PM', unread: true },
      { name: 'Alex', avatar: '', kind: 'person', text: 'Are we still on for dinner tonight?', time: 'Yesterday', unread: true },
      { name: 'SHOPX-S', avatar: '', kind: 'business', text: 'Extra 5% off your next order. Use code WINTER5 at checkout before Sunday.', time: 'Yesterday', unread: false },
      { name: 'Mom', avatar: '', kind: 'person', text: 'Call me when you are free ❤️', time: 'Yesterday', unread: false },
      { name: 'Jordan', avatar: '', kind: 'person', text: 'Sent a photo', time: 'Monday', unread: false }] }),
};
XDEF.snapinbox = () => ({ chips: true, me: '', rows: [
  { name: 'Jordan', avatar: '', state: 'new', kind: 'photo', time: '2m', streak: '128', streakEnd: false, story: 'new' },
  { name: 'Priya', avatar: '', state: 'new', kind: 'chat', time: '14m', streak: '54', streakEnd: false, story: 'none' },
  { name: 'Sam', avatar: '', state: 'received', kind: 'video', time: '1h', streak: '7', streakEnd: false, story: 'seen' },
  { name: 'Mia', avatar: '', state: 'opened', kind: 'photo', time: '3h', streak: '212', streakEnd: true, story: 'none' },
  { name: 'Leo', avatar: '', state: 'delivered', kind: 'photo', time: '5h', streak: '', streakEnd: false, story: 'none' },
  { name: 'Noor', avatar: '', state: 'opened', kind: 'chat', time: '1d', streak: '31', streakEnd: false, story: 'new' },
  { name: 'Ethan', avatar: '', state: 'screenshot', kind: 'photo', time: '2d', streak: '', streakEnd: false, story: 'none' },
  { name: 'Ava', avatar: '', state: 'chat', kind: 'chat', time: '', streak: '', streakEnd: false, story: 'none' }] });
const XNEW = {
  'snapinbox.rows': () => ({ name: 'New friend', avatar: '', state: 'new', kind: 'photo', time: 'now', streak: '', streakEnd: false, story: 'none' }),
  'aichat.msgs': () => ({ role: 'user', text: 'New message', img: '' }),
  'recents.rows': () => ({ name: 'New contact', label: 'mobile', time: 'now', kind: 'missed', count: '', day: 'Today' }),
  'androidshade.notifs': () => ({ app: 'Messages', color: '#1A73E8', title: 'New message', text: 'Tap to edit', time: 'now', avatar: '' }),
  'datematch.rows': () => ({ name: 'New match', avatar: '', text: 'Say hi 👋', time: 'now', unread: true }),
  'lockscreen.notifs': () => ({ app: 'Messages', icon: '', color: '#34C759', sender: '', avatar: '', avatarColor: '#2EC4D6', title: 'New notification', text: 'Tap to edit', time: 'now' }),
  'iginbox.rows': () => ({ name: 'New chat', avatar: '', text: 'Sent a message', time: 'now', unread: true, online: false, ring: 'none' }),
  'msgrinbox.notes': () => ({ name: 'Friend', avatar: '', online: true }),
  'msgrinbox.rows': () => ({ name: 'New chat', avatar: '', avatar2: '', group: false, text: 'Sent a message', time: 'now', unread: true, online: false, seen: false }),
  'imsginbox.rows': () => ({ name: 'New contact', avatar: '', kind: 'person', text: 'New message', time: 'now', unread: true }),
  'iginbox.notes': () => ({ name: 'Friend', avatar: '', note: 'Song title', sub: 'Artist', song: true }),
  'wainbox.channels': () => ({ name: 'New channel', avatar: '', text: 'Welcome to the channel!', time: 'now', unread: '1', verified: false }),
  'wainbox.comms': () => ({ name: 'New community', avatar: '', groups: 'Announcements | Welcome everyone 👋 | now' }),
  'wainbox.rows': () => ({ name: 'New chat', avatar: '', text: 'Hello!', time: 'now', unread: '1', status: '' }),
  'igactivity.rows': () => ({ sec: 'New', name: 'new.user', avatar: '', text: 'liked your photo.', time: 'now', right: 'post', thumb: '' }),
  'igprofile.highlights': () => ({ title: 'New', img: '' }),
};
// Variant platforms share their source format's data and editor; only the look changes.
const XALIAS = { aiclaude: 'aichat', aigemini: 'aichat', aigrok: 'aichat', aiperplexity: 'aichat', gmail: 'email', outlook: 'email', redactedmail: 'email',
  wastatus: 'igstory', ttstory: 'igstory', snapstory: 'igstory', ttinbox: 'iginbox',
  ttactivity: 'igactivity', xactivity: 'igactivity', fbactivity: 'igactivity', threadsactivity: 'igactivity', igfeed: 'ttfeed', fbfeed: 'ttfeed',
  waprofile: 'igprofile', ttprofile: 'igprofile', xprofile: 'igprofile', fbprofile: 'igprofile', snapprofile: 'igprofile', discordprofile: 'igprofile' };
const XPLAT = [...Object.keys(XDEF), ...Object.keys(XALIAS)];
function X(s, p = s.platform) {
  p = XALIAS[p] || p;
  s.x ||= {};
  if (!s.x[p] && XDEF[p]) s.x[p] = XDEF[p]();
  return s.x[p] || {};
}
function deepSrcs(o, out = []) {
  if (typeof o === 'string') { if (/^(data:image|https?:|blob:|\/)/.test(o) && o.length > 4) out.push(o); }
  else if (o && typeof o === 'object') Object.values(o).forEach((v) => deepSrcs(v, out));
  return out;
}

/* drawing helpers */
function lns(font, text, maxW, max = 99) {
  mctx.font = font; const l = wrap(String(text ?? ''), maxW);
  if (l.length > max) { l.length = max; l[max - 1] = fit(font, l[max - 1].replace(/\s*$/, '') + '…', maxW); }
  return l;
}
function para(ctx, ls, x, y, lh, font, color, align = 'left') { ls.forEach((l, i) => txt(ctx, l, x, y + i * lh, font, color, align)); return y + ls.length * lh; }
function pic(ctx, src, x, y, w, h, r = 0, ph = PASTEL[0]) {
  const im = getImg(src);
  ctx.save(); rr(ctx, x, y, w, h, r); ctx.clip();
  if (im) cover(ctx, im, x, y, w, h);
  else { const g = ctx.createLinearGradient(x, y, x + w, y + h); ph.forEach((c, i) => g.addColorStop(i / Math.max(1, ph.length - 1), c)); ctx.fillStyle = g; ctx.fillRect(x, y, w, h); }
  ctx.restore(); return im;
}
function imgH(src, w, lo, hi, def) { const im = getImg(src); return im ? clamp((w * im.naturalHeight) / im.naturalWidth, lo, hi) : def; }
function homeInd(ctx, s, c, y = H) {
  ctx.fillStyle = c; ctx.globalAlpha = s.os === 'android' ? 0.6 : 0.9;
  if (s.os === 'android') rr(ctx, W / 2 - 54, y - 11, 108, 4, 2); else rr(ctx, W / 2 - 67, y - 13, 134, 5, 3);
  ctx.fill(); ctx.globalAlpha = 1;
}
function phoneIc(ctx, cx, cy, c, size = 26, rot = 0, line = false) {
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot); ctx.scale(size / 24, size / 24); ctx.translate(-12, -12); if (line) { ctx.strokeStyle = c; ctx.lineWidth = 1.9 * 24 / size; ctx.lineJoin = 'round'; ctx.stroke(PHONE_PATH); } else { ctx.fillStyle = c; ctx.fill(PHONE_PATH); } ctx.restore();
}
// Mixed-font word wrap: segs = [{t, font, color}] → lines of [{t, font, color, x}]
function richWrap(segs, maxW) {
  const out = [[]]; let x = 0;
  segs.forEach((sg) => String(sg.t).split(/(\s+)/).forEach((w) => {
    if (!w) return;
    const ww = measure(sg.font, w);
    if (x + ww > maxW && x > 0 && w.trim()) { out.push([]); x = 0; }
    if (x === 0 && !w.trim()) return;
    out[out.length - 1].push({ t: w, font: sg.font, color: sg.color, x }); x += ww;
  }));
  return out;
}
function drawRich(ctx, ls, x, y, lh) { ls.forEach((l, i) => l.forEach((p) => txt(ctx, p.t, x + p.x, y + i * lh, p.font, p.color))); }
const IX = {
  search(ctx, x, y, c, k = 1) { ctx.strokeStyle = c; ctx.lineWidth = 2 * k; ctx.beginPath(); ctx.arc(x - 2 * k, y - 2 * k, 6.5 * k, 0, 7); ctx.stroke(); stroke(ctx, [[x + 3 * k, y + 3 * k], [x + 8 * k, y + 8 * k]], c, 2 * k); },
  chevD(ctx, x, y, c, k = 1) { stroke(ctx, [[x - 5 * k, y - 2.5 * k], [x, y + 2.5 * k], [x + 5 * k, y - 2.5 * k]], c, 2); },
  chevU(ctx, x, y, c) { stroke(ctx, [[x - 7, y + 3.5], [x, y - 3.5], [x + 7, y + 3.5]], c, 2.2); },
  menu(ctx, x, y, c) { stroke(ctx, [[x - 9, y - 4], [x + 9, y - 4]], c, 2.2); stroke(ctx, [[x - 9, y + 4], [x + 3, y + 4]], c, 2.2); },
  compose(ctx, x, y, c) { ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x + 1, y - 9); ctx.lineTo(x - 8, y - 9); ctx.lineTo(x - 8, y + 9); ctx.lineTo(x + 9, y + 9); ctx.lineTo(x + 9, y); ctx.stroke(); stroke(ctx, [[x - 2, y + 3], [x + 8, y - 8]], c, 2); },
  home(ctx, x, y, c, fill) { ctx.beginPath(); ctx.moveTo(x - 10, y - 1); ctx.lineTo(x, y - 10); ctx.lineTo(x + 10, y - 1); ctx.lineTo(x + 10, y + 10); ctx.lineTo(x - 10, y + 10); ctx.closePath(); if (fill) { ctx.fillStyle = c; ctx.fill(); } else { ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.stroke(); } },
  plusSq(ctx, x, y, c) { ctx.strokeStyle = c; ctx.lineWidth = 2; rr(ctx, x - 10, y - 10, 20, 20, 5); ctx.stroke(); IC.plus(ctx, x, y, c, 5); },
  reels(ctx, x, y, c) { ctx.strokeStyle = c; ctx.lineWidth = 2; rr(ctx, x - 10, y - 10, 20, 20, 5); ctx.stroke(); ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x - 3, y - 4); ctx.lineTo(x + 5, y + 1); ctx.lineTo(x - 3, y + 6); ctx.closePath(); ctx.fill(); stroke(ctx, [[x - 10, y - 4], [x + 10, y - 4]], c, 1.6); },
  grid(ctx, x, y, c) { ctx.strokeStyle = c; ctx.lineWidth = 1.8; rr(ctx, x - 10, y - 10, 20, 20, 3); ctx.stroke(); [-3.4, 3.4].forEach((d) => { stroke(ctx, [[x + d, y - 10], [x + d, y + 10]], c, 1.6); stroke(ctx, [[x - 10, y + d], [x + 10, y + d]], c, 1.6); }); },
  tag(ctx, x, y, c) { ctx.strokeStyle = c; ctx.lineWidth = 1.8; rr(ctx, x - 10, y - 10, 20, 20, 4); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y - 2, 3.5, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y + 9, 6, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); },
  user(ctx, x, y, c) { ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y - 4, 4.5, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y + 11, 9, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); },
  people(ctx, x, y, c) { IX.user(ctx, x - 4, y, c); ctx.beginPath(); ctx.arc(x + 6, y - 5, 3.5, -1.2, 1.9); ctx.stroke(); },
  music(ctx, x, y, c) { ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(x - 3, y + 4, 3.2, 2.6, -0.4, 0, 7); ctx.fill(); ctx.fillRect(x - 0.2, y - 7, 1.8, 11); ctx.beginPath(); ctx.moveTo(x + 1.6, y - 7); ctx.quadraticCurveTo(x + 6, y - 5, x + 5, y - 1); ctx.quadraticCurveTo(x + 4, y - 4, x + 1.6, y - 4); ctx.fill(); },
  lock(ctx, x, y, c) { ctx.fillStyle = c; rr(ctx, x - 8, y - 2, 16, 12, 3); ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(x, y - 4, 5, Math.PI, 0); ctx.lineTo(x + 5, y - 1); ctx.moveTo(x - 5, y - 4); ctx.lineTo(x - 5, y - 1); ctx.stroke(); },
  globe(ctx, x, y, c, r = 6) { ctx.strokeStyle = c; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.ellipse(x, y, r * 0.45, r, 0, 0, 7); ctx.stroke(); stroke(ctx, [[x - r, y], [x + r, y]], c, 1.2); },
  star(ctx, x, y, r, c, fill) { ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rad = i % 2 ? r * 0.45 : r; ctx.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad); } ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } else { ctx.strokeStyle = c; ctx.lineWidth = 1.8; ctx.lineJoin = 'round'; ctx.stroke(); } },
  sparkle(ctx, x, y, r, c) { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x, y - r); ctx.quadraticCurveTo(x + r * 0.15, y - r * 0.15, x + r, y); ctx.quadraticCurveTo(x + r * 0.15, y + r * 0.15, x, y + r); ctx.quadraticCurveTo(x - r * 0.15, y + r * 0.15, x - r, y); ctx.quadraticCurveTo(x - r * 0.15, y - r * 0.15, x, y - r); ctx.fill(); },
  copy(ctx, x, y, c) { ctx.strokeStyle = c; ctx.lineWidth = 1.6; rr(ctx, x - 4, y - 4, 11, 12, 2.5); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - 7, y + 4); ctx.lineTo(x - 7, y - 7); ctx.quadraticCurveTo(x - 7, y - 8, x - 6, y - 8); ctx.lineTo(x + 3, y - 8); ctx.stroke(); },
  refresh(ctx, x, y, c) { ctx.strokeStyle = c; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(x, y, 6.5, -0.3, Math.PI * 1.55); ctx.stroke(); stroke(ctx, [[x + 7, y - 7], [x + 6.5, y - 2], [x + 2, y - 3]], c, 1.6); },
  arrowUp(ctx, x, y, c, lw = 2.2) { stroke(ctx, [[x, y + 7], [x, y - 7]], c, lw); stroke(ctx, [[x - 6, y - 1], [x, y - 7], [x + 6, y - 1]], c, lw); },
  vote(ctx, x, y, c, down) { ctx.save(); ctx.translate(x, y); if (down) ctx.rotate(Math.PI); ctx.strokeStyle = c; ctx.lineWidth = 1.7; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(8, 1); ctx.lineTo(3.5, 1); ctx.lineTo(3.5, 8); ctx.lineTo(-3.5, 8); ctx.lineTo(-3.5, 1); ctx.lineTo(-8, 1); ctx.closePath(); ctx.stroke(); ctx.restore(); },
  trash(ctx, x, y, c) { ctx.strokeStyle = c; ctx.lineWidth = 1.8; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x - 7, y - 5); ctx.lineTo(x - 6, y + 9); ctx.lineTo(x + 6, y + 9); ctx.lineTo(x + 7, y - 5); ctx.stroke(); stroke(ctx, [[x - 9, y - 6], [x + 9, y - 6]], c, 1.8); stroke(ctx, [[x - 3, y - 6], [x - 3, y - 9], [x + 3, y - 9], [x + 3, y - 6]], c, 1.8); },
  folder(ctx, x, y, c) { ctx.strokeStyle = c; ctx.lineWidth = 1.8; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x - 10, y + 8); ctx.lineTo(x - 10, y - 7); ctx.lineTo(x - 3, y - 7); ctx.lineTo(x - 1, y - 4); ctx.lineTo(x + 10, y - 4); ctx.lineTo(x + 10, y + 8); ctx.closePath(); ctx.stroke(); },
  reply(ctx, x, y, c) { stroke(ctx, [[x - 4, y - 7], [x - 10, y - 1], [x - 4, y + 5]], c, 1.8); ctx.strokeStyle = c; ctx.beginPath(); ctx.moveTo(x - 10, y - 1); ctx.lineTo(x + 2, y - 1); ctx.quadraticCurveTo(x + 10, y - 1, x + 10, y + 8); ctx.stroke(); },
  award(ctx, x, y, c) { ctx.strokeStyle = c; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(x, y - 2, 6, 0, 7); ctx.stroke(); stroke(ctx, [[x - 4, y + 3], [x - 5, y + 9], [x, y + 6.5], [x + 5, y + 9], [x + 4, y + 3]], c, 1.6); },
  shareArrow(ctx, x, y, c, fill) { ctx.beginPath(); ctx.moveTo(x + 11, y - 1); ctx.lineTo(x + 1, y - 10); ctx.lineTo(x + 1, y - 5); ctx.quadraticCurveTo(x - 11, y - 4, x - 11, y + 10); ctx.quadraticCurveTo(x - 6, y + 2, x + 1, y + 3); ctx.lineTo(x + 1, y + 8); ctx.closePath(); if (fill) { ctx.fillStyle = c; ctx.fill(); } else { ctx.strokeStyle = c; ctx.lineWidth = 1.8; ctx.lineJoin = 'round'; ctx.stroke(); } },
  bubbleFill(ctx, x, y, c, dot) { ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(x, y - 1, 14, 12.5, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(x + 5, y + 9); ctx.lineTo(x + 12, y + 14); ctx.lineTo(x + 10, y + 5); ctx.fill(); ctx.fillStyle = dot; [-6, 0, 6].forEach((d) => { ctx.beginPath(); ctx.arc(x + d, y - 1, 1.8, 0, 7); ctx.fill(); }); },
  gear(ctx, x, y, c) { ctx.strokeStyle = c; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(x, y, 3.5, 0, 7); ctx.stroke(); ctx.beginPath(); for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2, r = i % 2 ? 8 : 10; ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } ctx.closePath(); ctx.stroke(); },
  ring(ctx, x, y, c) { ctx.strokeStyle = c; ctx.lineWidth = 1.8; ctx.setLineDash([3, 2.5]); ctx.beginPath(); ctx.arc(x, y, 9, 0, 7); ctx.stroke(); ctx.setLineDash([]); ctx.beginPath(); ctx.arc(x, y, 4.5, 0, 7); ctx.stroke(); },
  bell(ctx, x, y, c) { ctx.strokeStyle = c; ctx.lineWidth = 1.9; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x - 8, y + 6); ctx.quadraticCurveTo(x - 6, y + 3, x - 6, y - 2); ctx.arc(x, y - 2, 6, Math.PI, 0); ctx.quadraticCurveTo(x + 6, y + 3, x + 8, y + 6); ctx.closePath(); ctx.stroke(); stroke(ctx, [[x - 2, y + 9], [x + 2, y + 9]], c, 1.9); },
};
// thumbs-up badge used in reaction pills
function reactDot(ctx, x, y, r, kind, ring) {
  const col = { like: '#0866FF', love: '#F33E58', clap: '#44712E', li: '#378FE9', heart: '#DF704D' }[kind];
  ctx.fillStyle = ring; ctx.beginPath(); ctx.arc(x, y, r + 1.5, 0, 7); ctx.fill();
  ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  if (kind === 'love' || kind === 'heart') IC.heart(ctx, x, y - r * 0.5, r * 1.1, '#fff', '#fff');
  else if (kind === 'clap') IX.sparkle(ctx, x, y, r * 0.6, '#fff');
  else { ctx.save(); ctx.translate(x, y); ctx.scale(r / 13, r / 13); ctx.fillStyle = '#fff'; ctx.fillRect(-7, -1, 3.5, 9); ctx.beginPath(); ctx.moveTo(-2.5, 8); ctx.lineTo(-2.5, -1); ctx.lineTo(1, -8); ctx.quadraticCurveTo(4, -8, 3.5, -4); ctx.lineTo(2.5, -1); ctx.lineTo(7, -1); ctx.quadraticCurveTo(9, -1, 8.4, 1.4); ctx.lineTo(7, 7); ctx.quadraticCurveTo(6.5, 8, 5, 8); ctx.closePath(); ctx.fill(); ctx.restore(); }
}

/* AI chat */
function aiLines(text, maxW) {
  const out = [];
  String(text || '').replace(/\*\*/g, '').split('\n').forEach((p) => {
    const b = /^\s*[-•*]\s+/.test(p);
    const ls = lns(`16px ${FONT}`, b ? p.replace(/^\s*[-•*]\s+/, '') : p, maxW - (b ? 20 : 0));
    if (!p.trim()) { out.push({ t: '', x: 0, gap: true }); return; }
    ls.forEach((l, i) => out.push({ t: l, x: b ? 20 : 0, bullet: b && i === 0 }));
  });
  return out;
}
const AISTY = {
  aiclaude: [['#FAF9F5', '#F0EEE6', '#141413', '#87867F', '#D97757', '#FFFFFF'], ['#262624', '#141413', '#F5F4EE', '#9C9A92', '#D97757', '#30302E']],
  aigemini: [['#FFFFFF', '#E9EEF6', '#1F1F1F', '#5F6368', '#0B57D0', '#F0F4F9'], ['#131314', '#333537', '#E3E3E3', '#9AA0A6', '#A8C7FA', '#1E1F20', '#062E6F']],
  aigrok: [['#FFFFFF', '#F0F0F0', '#0A0A0A', '#7A7A7A', '#0A0A0A', '#F5F5F5'], ['#000000', '#1F1F1F', '#FAFAFA', '#8A8A8A', '#FAFAFA', '#141414', '#000000']],
  aiperplexity: [['#FCFCF9', '#F3F3EE', '#13343B', '#64645F', '#20808D', '#FFFFFF'], ['#191A1A', '#202222', '#E8E8E6', '#8D9191', '#20808D', '#202222']],
};
function drawAIChat(ctx, s) {
  let A = X(s), d = s.dark, fg = d ? '#ECECEC' : '#0D0D0D', grey = d ? '#A3A3A3' : '#8F8F8F', bg = d ? '#212121' : '#FFFFFF', bub = d ? '#303030' : '#F1F1F1', line = d ? '#3A3A3A' : '#E5E5E5';
  const AV = AISTY[s.platform]?.[d ? 1 : 0]; let send = fg, sendIc = bg, inBg = d ? '#303030' : '#FFFFFF';
  if (AV) { [bg, bub, fg, grey, send, inBg] = AV; sendIc = AV[6] || '#FFFFFF'; }
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  const top = SB, f = `16px ${FONT}`, lh = 23;
  // messages
  const blocks = (A.msgs || []).map((m) => {
    if (m.role === 'user') {
      const ls = lns(f, m.text, W * 0.72 - 32), bw = Math.max(...ls.map((l) => measure(f, l)), 10) + 32;
      const ih = m.img ? 170 : 0;
      return { m, ls, bw, ih, h: (ih ? ih + 8 : 0) + (m.text ? ls.length * lh + 20 : 0) };
    }
    const ls = aiLines(m.text, W - 40);
    const ih = m.img ? imgH(m.img, W - 40, 140, 320, 220) : 0;
    return { m, ls, ih, h: ls.length * lh + (ih ? ih + 10 : 0) + 34 };
  });
  const areaT = top + 56, inputY = H - HOME - 66, areaB = inputY - 8;
  const total = blocks.reduce((a, b) => a + b.h + 18, 0);
  let y = total > areaB - areaT - 12 ? areaB - total : areaT + 12;
  ctx.save(); ctx.beginPath(); ctx.rect(0, areaT, W, areaB - areaT); ctx.clip();
  blocks.forEach((b) => {
    if (b.m.role === 'user') {
      let yy = y;
      if (b.ih) { pic(ctx, b.m.img, W - 16 - 170, yy, 170, 170, 18); yy += b.ih + 8; }
      if (b.m.text) {
        ctx.fillStyle = bub; rr(ctx, W - 16 - b.bw, yy, b.bw, b.ls.length * lh + 20, 20); ctx.fill();
        para(ctx, b.ls, W - 16 - b.bw + 16, yy + 10 + lh / 2, lh, f, fg);
      }
    } else {
      let yy = y + lh / 2;
      b.ls.forEach((l) => {
        if (l.bullet) { ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(26, yy, 2.4, 0, 7); ctx.fill(); }
        if (l.t) txt(ctx, l.t, 20 + l.x, yy, f, fg);
        yy += lh;
      });
      if (b.ih) { pic(ctx, b.m.img, 20, yy - lh / 2 + 4, W - 40, b.ih, 16); yy += b.ih + 10; }
      const ay = yy + 4;
      IX.copy(ctx, 26, ay, grey); thumb(ctx, 56, ay, grey); thumb(ctx, 86, ay + 1, grey, true); IX.refresh(ctx, 116, ay, grey);
    }
    y += b.h + 18;
  });
  ctx.restore();
  // header
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, areaT);
  statusBar(ctx, s, fg);
  IX.menu(ctx, 28, top + 26, fg);
  const tf = `600 18px ${FONT}`, title = fit(tf, A.title || 'Assistant', 200), tw = measure(tf, title);
  txt(ctx, title, W / 2 - 7, top + (A.model ? 19 : 26), tf, fg, 'center');
  IX.chevD(ctx, W / 2 + tw / 2 + 2, top + (A.model ? 20 : 27), grey, 0.8);
  if (A.model) txt(ctx, fit(`13px ${FONT}`, A.model, 200), W / 2, top + 38, `13px ${FONT}`, grey, 'center');
  IX.compose(ctx, W - 30, top + 26, fg);
  // input
  ctx.fillStyle = inBg; rr(ctx, 12, inputY, W - 24, 54, 27); ctx.fill();
  if (!d) { ctx.strokeStyle = line; ctx.lineWidth = 1; rr(ctx, 12.5, inputY + 0.5, W - 25, 53, 27); ctx.stroke(); ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.06)'; ctx.shadowBlur = 14; ctx.restore(); }
  IC.plus(ctx, 38, inputY + 27, fg, 8);
  txt(ctx, fit(`16px ${FONT}`, A.input || 'Ask anything', W - 170), 60, inputY + 27, `16px ${FONT}`, grey);
  IC.mic(ctx, W - 86, inputY + 28, fg);
  ctx.fillStyle = send; ctx.beginPath(); ctx.arc(W - 42, inputY + 27, 18, 0, 7); ctx.fill();
  [-6, -2, 2, 6].forEach((dx, i) => stroke(ctx, [[W - 42 + dx, inputY + 27 - [3, 7, 5, 2][i]], [W - 42 + dx, inputY + 27 + [3, 7, 5, 2][i]]], sendIc, 2));
  homeInd(ctx, s, fg);
}

/* Email */
function drawEmail(ctx, s) {
  let E = X(s), d = s.dark, fg = d ? '#FFFFFF' : '#000000', grey = d ? '#8E8E93' : '#8A8A8E', bg = d ? '#000000' : '#FFFFFF', blue = s.platform === 'gmail' ? (d ? '#A8C7FA' : '#0B57D0') : s.platform === 'outlook' ? (d ? '#479EF5' : '#0F6CBD') : d ? '#0A84FF' : '#007AFF', line = d ? '#38383A' : '#E5E5EA', card = d ? '#1C1C1E' : '#F2F2F7';
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  const barY = H - HOME - 48;
  let y = SB + 70;
  ctx.save(); ctx.beginPath(); ctx.rect(0, SB + 44, W, barY - SB - 44); ctx.clip();
  const sl = lns(`700 22px ${FONT}`, E.subject, W - 40, 4);
  y = para(ctx, sl, 20, y, 28, `700 22px ${FONT}`, fg);
  if (E.box) { const bf = `500 12px ${FONT}`, bw = measure(bf, E.box) + 16; ctx.fillStyle = card; rr(ctx, 20, y, bw, 22, 6); ctx.fill(); txt(ctx, E.box, 28, y + 11.5, bf, grey); y += 36; } else y += 10;
  ctx.fillStyle = line; ctx.fillRect(20, y, W - 40, 0.8); y += 14;
  avatar(ctx, { name: E.name, avatar: E.avatar, color: '#8E4EC6' }, 20, y, 42);
  const nf = `600 16px ${FONT}`;
  const red = s.platform === 'redactedmail';
  if (red) { ctx.fillStyle = fg; rr(ctx, 74, y + 3, Math.min(W - 190, measure(nf, E.name)), 18, 3); ctx.fill(); } else txt(ctx, fit(nf, E.name, W - 190), 74, y + 12, nf, fg);
  txt(ctx, E.time, W - 20, y + 12, `14px ${FONT}`, grey, 'right');
  const tl = `To: ${E.to || 'me'}`; txt(ctx, tl, 74, y + 32, `14px ${FONT}`, grey);
  IX.chevD(ctx, 74 + measure(`14px ${FONT}`, tl) + 9, y + 32, grey, 0.6);
  if (E.starred) IX.star(ctx, W - 28, y + 33, 8, '#FFCC00', '#FFCC00'); else IX.star(ctx, W - 28, y + 33, 8, grey);
  y += 62;
  const bf = `16px ${FONT}`; const bl = lns(bf, E.body, W - 40);
  y = red ? redactLines(ctx, bl, 20, y + 10, 23, bf, fg) : para(ctx, bl, 20, y + 10, 23, bf, fg);
  if (E.image) { const ih = imgH(E.image, W - 40, 120, 300, 200); pic(ctx, E.image, 20, y + 6, W - 40, ih, 12); y += ih + 18; }
  if (E.attach) {
    y += 8; ctx.fillStyle = card; rr(ctx, 20, y, W - 40, 62, 12); ctx.fill();
    ctx.fillStyle = '#E5484D'; rr(ctx, 32, y + 12, 32, 38, 6); ctx.fill();
    const ext = (String(E.attach).split('.').pop() || 'FILE').slice(0, 4).toUpperCase();
    txt(ctx, ext, 48, y + 31, `700 10px ${FONT}`, '#fff', 'center');
    txt(ctx, fit(`600 15px ${FONT}`, E.attach, W - 140), 76, y + 23, `600 15px ${FONT}`, fg);
    txt(ctx, E.attachSize || '', 76, y + 42, `13px ${FONT}`, grey);
  }
  ctx.restore();
  // nav
  const ol = s.platform === 'outlook', nc = ol ? '#FFFFFF' : blue;
  if (ol) { ctx.fillStyle = blue; ctx.fillRect(0, 0, W, SB + 44); }
  statusBar(ctx, s, ol ? '#FFFFFF' : fg);
  IC.back(ctx, 14, SB + 22, nc, 1);
  txt(ctx, fit(`17px ${FONT}`, E.box || 'Inbox', 160), 30, SB + 22, `${ol ? 600 : 400} 17px ${FONT}`, nc);
  IX.chevU(ctx, W - 66, SB + 22, nc); IX.chevD(ctx, W - 26, SB + 22, nc, 1.4);
  // toolbar
  ctx.fillStyle = d ? 'rgba(28,28,30,.94)' : 'rgba(249,249,249,.94)'; ctx.fillRect(0, barY, W, H - barY);
  ctx.fillStyle = line; ctx.fillRect(0, barY, W, 0.8);
  const ty = barY + 24;
  if (s.platform === 'gmail') [['Reply', 16], ['Forward', W / 2 + 6]].forEach(([t, x]) => { ctx.strokeStyle = d ? '#5F6368' : '#C4C7C5'; ctx.lineWidth = 1; rr(ctx, x, ty - 17, W / 2 - 22, 34, 17); ctx.stroke(); txt(ctx, t, x + (W / 2 - 22) / 2, ty, `600 14px ${FONT}`, fg, 'center'); });
  else { IX.trash(ctx, 34, ty, blue); IX.folder(ctx, 126, ty, blue); IX.reply(ctx, W - 126, ty, blue); IX.compose(ctx, W - 34, ty, blue); }
  homeInd(ctx, s, fg);
}

/* Lock screen & call screen */
function scrBg(ctx, src, grad, dim = 0) {
  pic(ctx, src, 0, 0, W, H, 0, grad);
  if (dim) { ctx.fillStyle = `rgba(0,0,0,${dim})`; ctx.fillRect(0, 0, W, H); }
}
function glassBox(ctx, x, y, w, h, r, tint, blur = 14, rim = 0.55) {
  ctx.save(); rr(ctx, x, y, w, h, r); ctx.clip();
  if (ctx.canvas && 'filter' in ctx) { const m = ctx.getTransform(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = 'blur(' + (blur * m.a) + 'px)'; ctx.drawImage(ctx.canvas, 0, 0); ctx.filter = 'none'; ctx.setTransform(m); }
  ctx.fillStyle = tint; ctx.fillRect(x, y, w, h); ctx.restore();
  ctx.save(); const g = ctx.createLinearGradient(x, y, x + w * 0.35, y + h); g.addColorStop(0, 'rgba(255,255,255,' + rim + ')'); g.addColorStop(0.45, 'rgba(255,255,255,' + rim * 0.15 + ')'); g.addColorStop(1, 'rgba(255,255,255,' + rim * 0.6 + ')');
  ctx.strokeStyle = g; ctx.lineWidth = 1.2; rr(ctx, x + 0.6, y + 0.6, w - 1.2, h - 1.2, r - 0.6); ctx.stroke(); ctx.restore();
}
function glassText(ctx, t, cx, base, font, sx = 1) {
  const c = ctx.canvas, m = ctx.getTransform();
  if (!c || typeof document === 'undefined') { ctx.font = font; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fillText(t, cx, base); return; }
  const off = document.createElement('canvas'); off.width = c.width; off.height = c.height; const o = off.getContext('2d');
  o.setTransform(m); o.translate(cx, 0); o.scale(sx, 1); o.font = font; o.textAlign = 'center'; o.textBaseline = 'alphabetic'; o.fillStyle = '#fff'; o.fillText(t, 0, base);
  o.globalCompositeOperation = 'source-in'; o.setTransform(1, 0, 0, 1, 0, 0); if ('filter' in o) o.filter = 'blur(' + (5 * m.a) + 'px) brightness(1.3) saturate(1.15)'; o.drawImage(c, 0, 0); o.filter = 'none';
  o.globalCompositeOperation = 'source-atop'; o.setTransform(m); const g = o.createLinearGradient(0, base - 92, 0, base); g.addColorStop(0, 'rgba(255,255,255,.46)'); g.addColorStop(0.55, 'rgba(255,255,255,.2)'); g.addColorStop(1, 'rgba(255,255,255,.32)'); o.fillStyle = g; o.fillRect(0, 0, W, H);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.shadowColor = 'rgba(0,0,0,.28)'; ctx.shadowBlur = 12 * m.a; ctx.shadowOffsetY = 2 * m.a; ctx.drawImage(off, 0, 0); ctx.restore();
  ctx.save(); ctx.font = font; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineWidth = 1.5; ctx.lineJoin = 'round';
  const rg = ctx.createLinearGradient(0, base - 92, 0, base); rg.addColorStop(0, 'rgba(255,255,255,.95)'); rg.addColorStop(0.5, 'rgba(255,255,255,.3)'); rg.addColorStop(1, 'rgba(255,255,255,.8)'); ctx.strokeStyle = rg; ctx.translate(cx, 0); ctx.scale(sx, 1); ctx.lineWidth = 1.5 / sx; ctx.strokeText(t, 0, base); ctx.restore();
}
function lockShadow(ctx, on) { if (on) { ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 5; ctx.shadowOffsetY = 0.5; } else { ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0; } }
function glyph(ctx, x, y, w, h, fn, shadow) { // draw an icon on its own layer so cut-outs never erase the wallpaper
  const k = Math.max(1, ctx.getTransform().a || 1);
  if (typeof document === 'undefined') { fn(ctx); return; }
  const off = document.createElement('canvas'); off.width = Math.ceil(w * k); off.height = Math.ceil(h * k);
  const o = off.getContext('2d'); o.scale(k, k); o.translate(-x, -y); o.fillStyle = '#fff'; o.strokeStyle = '#fff'; o.lineCap = 'round'; o.lineJoin = 'round'; fn(o);
  ctx.save(); if (shadow) lockShadow(ctx, true); ctx.drawImage(off, x, y, off.width / k, off.height / k); ctx.restore();
}
function lockStatus(ctx, s, L) {
  if (s.show && s.show.status === false) return;
  if (s.os === 'android') return statusBarAndroid(ctx, s, '#fff');
  const N = netState(s), cy = 28.6, base = 34.7;
  ctx.save(); lockShadow(ctx, true);
  const cf = '600 15.5px ' + FONT, car = L.carrier == null ? 'Carrier' : L.carrier;
  txt(ctx, car, 23.6, cy, cf, '#fff'); ctx.restore();
  const tend = 23.6 + (car ? measure(cf, car) : -13);
  if (L.silent) glyph(ctx, tend + 3, 18, 22, 22, (o) => { // bell.slash.fill
    const x = tend + 13.4, y = 29.2;
    o.beginPath(); o.moveTo(x - 5.1, y + 3.8); o.quadraticCurveTo(x - 3.7, y + 2.2, x - 3.7, y - 0.6); o.lineTo(x - 3.7, y - 1.8); o.bezierCurveTo(x - 3.7, y - 5.2, x - 2, y - 6.9, x, y - 6.9); o.bezierCurveTo(x + 2, y - 6.9, x + 3.7, y - 5.2, x + 3.7, y - 1.8); o.lineTo(x + 3.7, y - 0.6); o.quadraticCurveTo(x + 3.7, y + 2.2, x + 5.1, y + 3.8); o.arcTo(x + 5.6, y + 4.4, x + 4.6, y + 4.4, 0.6); o.lineTo(x - 4.6, y + 4.4); o.arcTo(x - 5.6, y + 4.4, x - 5.1, y + 3.8, 0.6); o.closePath(); o.fill();
    o.beginPath(); o.arc(x, y + 5.6, 1.6, 0, Math.PI); o.fill();
    o.globalCompositeOperation = 'destination-out'; o.lineWidth = 2.9; o.beginPath(); o.moveTo(x - 7.4, y - 7.6); o.lineTo(x + 6.4, y + 6.6); o.stroke();
    o.globalCompositeOperation = 'source-over'; o.lineWidth = 1.4; o.beginPath(); o.moveTo(x - 6.2, y - 6.3); o.lineTo(x + 6.8, y + 5.5); o.stroke();
  }, true);
  const sx = 279.3;
  ctx.save(); lockShadow(ctx, true); ctx.fillStyle = '#fff';
  if (N.net === 'none' || N.bars === 0) txt(ctx, N.net === 'none' ? 'No Service' : 'SOS', 300, cy, '600 13px ' + FONT, '#fff', 'right');
  else [5.5, 7.5, 9.9, 12.1].forEach((h, i) => { ctx.globalAlpha = i < N.bars ? 1 : 0.32; rr(ctx, sx + i * 5.5, base - h, 3, h, 1); ctx.fill(); });
  ctx.globalAlpha = 1;
  if (N.label) txt(ctx, N.label, 313.9, cy, '600 13px ' + FONT, '#fff', 'center');
  else if (N.wifi) { const wx = 313.9, wy = base - 0.6; const lit = Math.min(3, Math.ceil(N.bars * 3 / 4));
    ctx.lineCap = 'round'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5;
    [[10.4, 2], [6.3, 1]].forEach(([r, n]) => { ctx.globalAlpha = n < lit ? 1 : 0.32; ctx.beginPath(); ctx.arc(wx, wy, r, -Math.PI * 0.73, -Math.PI * 0.27); ctx.stroke(); });
    ctx.globalAlpha = 1; ctx.beginPath(); ctx.moveTo(wx, wy + 0.4); ctx.arc(wx, wy, 4.3, -Math.PI * 0.75, -Math.PI * 0.25); ctx.closePath(); ctx.lineWidth = 1.3; ctx.lineJoin = 'round'; ctx.fill(); ctx.stroke(); }
  ctx.restore();
  const b = clamp(+s.battery || 0, 0, 100), bx = 330.5, by = 22, low = !!L.lowPower, bc = low ? '#FFD60A' : b <= 20 ? '#FF3B30' : '#fff';
  ctx.save(); ctx.fillStyle = 'rgba(255,255,255,.42)'; rr(ctx, bx, by, 25.4, 13.2, 4.2); ctx.fill(); rr(ctx, bx + 26.1, cy - 2.3, 1.9, 4.6, 0.9); ctx.fill();
  rr(ctx, bx, by, 25.4, 13.2, 4.2); ctx.clip(); ctx.fillStyle = bc; ctx.fillRect(bx, by, 25.4 * b / 100, 13.2); ctx.restore();
  txt(ctx, String(b), bx + 12.7, cy + 0.4, '700 11px ' + FONT, low ? '#000' : b > 20 ? '#000' : '#fff', 'center');
  ctx.fillStyle = 'rgba(255,255,255,.5)'; rr(ctx, 290, 44, 54.5, 2.2, 1.1); ctx.fill(); // Control Centre grabber
}
function lockAppGlyph(ctx, app, x, y, sz) { // small white glyph for common apps
  const k = String(app || '').toLowerCase(); ctx.save(); ctx.fillStyle = '#fff'; ctx.strokeStyle = '#fff'; ctx.lineJoin = 'round'; const u = sz / 20;
  if (k.includes('telegram')) { ctx.lineJoin = 'round'; ctx.lineWidth = 0.6 * u; ctx.beginPath(); ctx.moveTo(x - 7.6 * u, y - 0.2 * u); ctx.lineTo(x + 7.4 * u, y - 6.4 * u); ctx.lineTo(x + 4.8 * u, y + 7 * u); ctx.lineTo(x + 0.2 * u, y + 3.4 * u); ctx.lineTo(x - 2 * u, y + 6 * u); ctx.lineTo(x - 2.6 * u, y + 2.2 * u); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.moveTo(x - 2.6 * u, y + 2.2 * u); ctx.lineTo(x + 5.2 * u, y - 3.6 * u); ctx.lineTo(x + 0.2 * u, y + 3.4 * u); ctx.closePath(); ctx.fill(); }
  else if (/messages|imessage|sms|whatsapp|signal/.test(k)) { ctx.beginPath(); ctx.ellipse(x, y - 0.6 * u, 7.4 * u, 6.2 * u, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(x - 5 * u, y + 3 * u); ctx.lineTo(x - 6.6 * u, y + 6.8 * u); ctx.lineTo(x - 1.6 * u, y + 5 * u); ctx.fill(); }
  else txt(ctx, [...String(app || '?')][0].toUpperCase(), x, y + 0.5, '700 ' + (11 * u) + 'px ' + FONT, '#fff', 'center');
  ctx.restore();
}
function lockIcon(ctx, n, x, y, sz) { if (n.icon) { pic(ctx, n.icon, x, y, sz, sz, sz * 0.25); return; } const g = ctx.createLinearGradient(x, y, x, y + sz); g.addColorStop(0, n.color || '#34C759'); g.addColorStop(1, n.color || '#34C759'); ctx.fillStyle = g; rr(ctx, x, y, sz, sz, sz * 0.24); ctx.fill(); lockAppGlyph(ctx, n.app, x + sz / 2, y + sz / 2, sz); }
function drawLock(ctx, s) {
  const L = X(s), style = L.style || (s.dark ? 'dark' : 'glass');
  scrBg(ctx, L.wallpaper, ['#2A1B5E', '#7C3AED', '#E0679B', '#F6A962'], L.wallpaper ? 0.04 : 0);
  if (L.island !== false) { ctx.fillStyle = '#000'; rr(ctx, 132, 11, 126, 37, 18.5); ctx.fill(); }
  lockStatus(ctx, s, L);
  ctx.save(); lockShadow(ctx, true); txt(ctx, L.date || '', W / 2, 91, '600 21px ' + FONT, 'rgba(255,255,255,.96)', 'center'); ctx.restore();
  const cfam = 'ui-rounded, "SF Pro Rounded", ' + FONT; mctx.font = '600 100px ' + cfam; const asc = mctx.measureText('0').actualBoundingBoxAscent || 72; const clockFont = '600 ' + Math.round(100 * 86 / asc) + 'px ' + cfam; mctx.font = clockFont; const zw = mctx.measureText('0').width, sx = clamp(0.735 * 86 / (zw || 60), 1, 1.22);
  if (L.glassClock === false) { ctx.save(); lockShadow(ctx, true); ctx.font = clockFont; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = 'rgba(255,255,255,.96)'; ctx.translate(W / 2, 0); ctx.scale(sx, 1); ctx.fillText(L.time || '9:41', 0, 198); ctx.restore(); }
  else glassText(ctx, L.time || '9:41', W / 2, 198, clockFont, sx);
  // widgets
  const wgt = L.weather !== false || L.stocks !== false, wy = H - 174;
  if (wgt) { ctx.save(); lockShadow(ctx, true); const f = '500 15.5px ' + FONT;
    if (L.weather !== false) { const ix = 41, iy = wy;
      ctx.fillStyle = '#fff'; const ic = L.wIcon || 'moon';
      if (ic === 'moon') glyph(ctx, ix - 9, iy - 11, 20, 20, (o) => { // moon.stars.fill
        o.beginPath(); o.arc(ix, iy + 1, 6, 0, 7); o.fill(); o.globalCompositeOperation = 'destination-out'; o.beginPath(); o.arc(ix + 3.9, iy - 2.6, 5, 0, 7); o.fill(); o.globalCompositeOperation = 'source-over';
        const star = (x2, y2, r2) => { o.beginPath(); o.moveTo(x2, y2 - r2); o.quadraticCurveTo(x2 + r2 * 0.12, y2 - r2 * 0.12, x2 + r2, y2); o.quadraticCurveTo(x2 + r2 * 0.12, y2 + r2 * 0.12, x2, y2 + r2); o.quadraticCurveTo(x2 - r2 * 0.12, y2 + r2 * 0.12, x2 - r2, y2); o.quadraticCurveTo(x2 - r2 * 0.12, y2 - r2 * 0.12, x2, y2 - r2); o.fill(); };
        star(ix + 5.6, iy - 3.6, 2.7); star(ix + 2.6, iy - 7.4, 1.4); }, true);
      else if (ic === 'sun') { ctx.beginPath(); ctx.arc(ix, iy, 4.6, 0, 7); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.7; ctx.lineCap = 'round'; for (let i = 0; i < 8; i++) { const an = i * Math.PI / 4; ctx.beginPath(); ctx.moveTo(ix + Math.cos(an) * 6.8, iy + Math.sin(an) * 6.8); ctx.lineTo(ix + Math.cos(an) * 8.8, iy + Math.sin(an) * 8.8); ctx.stroke(); } }
      else { ctx.beginPath(); ctx.arc(ix - 3.4, iy + 1.4, 4.4, 0, 7); ctx.arc(ix + 1.2, iy - 1.6, 5.6, 0, 7); ctx.arc(ix + 5.6, iy + 2, 3.8, 0, 7); ctx.fill(); rr(ctx, ix - 7.8, iy + 1.6, 17.2, 4.2, 2); ctx.fill(); if (ic === 'rain') { ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.6; ctx.lineCap = 'round'; [-4, 0.5, 5].forEach((dx) => { ctx.beginPath(); ctx.moveTo(ix + dx, iy + 8.6); ctx.lineTo(ix + dx - 1.4, iy + 11.6); ctx.stroke(); }); } }
      txt(ctx, L.temp || '', 53, wy + 0.5, '700 17px ' + FONT, '#fff');
      txt(ctx, L.cond || '', 33, wy + 20.5, f, '#fff');
      txt(ctx, L.range || '', 33, wy + 40.5, f, 'rgba(255,255,255,.62)'); }
    if (L.stocks !== false) { String(L.tickers || '').split('\n').filter((r) => r.trim()).slice(0, 3).forEach((row, i) => {
      const [sym, val, dir] = row.split('|').map((v) => (v || '').trim()); const ry = wy + 0.5 + i * 20, tx = 227;
      if (/^(down|up)$/i.test(dir || '')) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.lineJoin = 'round'; ctx.lineWidth = 0.8; ctx.strokeStyle = '#fff'; if (/down/i.test(dir)) { ctx.moveTo(211.4, ry - 3); ctx.lineTo(222.6, ry - 3); ctx.lineTo(217, ry + 3.4); } else { ctx.moveTo(211.4, ry + 3.4); ctx.lineTo(222.6, ry + 3.4); ctx.lineTo(217, ry - 3); } ctx.closePath(); ctx.fill(); lockShadow(ctx, false); ctx.stroke(); lockShadow(ctx, true); }
      txt(ctx, sym || '', tx, ry, f, '#fff'); txt(ctx, val || '', 357, ry, f, '#fff', 'right'); }); }
    ctx.restore(); }
  // notifications, stacked from the bottom up
  const cw = 361, cx = 14.5, tf = '400 15px ' + FONT, ttf = '600 15.5px ' + FONT;
  const ink = style === 'light' ? '#000' : '#fff', sub = style === 'light' ? 'rgba(60,60,67,.6)' : 'rgba(255,255,255,.62)';
  const tint = style === 'light' ? 'rgba(246,246,248,.78)' : style === 'dark' ? 'rgba(28,28,30,.6)' : 'rgba(255,255,255,.12)';
  const cards = (L.notifs || []).map((n) => { const ls = lns(tf, n.text, cw - 78 - 18, 3); return { n, ls, h: 46 + ls.length * 19 }; });
  const tot = cards.reduce((t, c) => t + c.h + 8, -8);
  let y = Math.max(214, (wgt ? H - 207 : H - 132) - tot);
  cards.forEach(({ n, ls, h }) => {
    if (y + h > (wgt ? H - 199 : H - 110)) return;
    glassBox(ctx, cx, y, cw, h, 24, tint, style === 'glass' ? 10 : 22, style === 'glass' ? 0.6 : 0.25);
    const ay = y + h / 2 - 18.5, person = (n.sender || '').trim() || n.avatar;
    if (person) { avatar(ctx, { name: n.sender || '?', avatar: n.avatar, color: n.avatarColor || '#2EC4D6' }, 28, ay, 37); if (!n.avatar) { ctx.save(); ctx.beginPath(); ctx.arc(46.5, ay + 18.5, 18.5, 0, 7); ctx.clip(); const lg = ctx.createLinearGradient(0, ay, 0, ay + 37); lg.addColorStop(0, 'rgba(255,255,255,.2)'); lg.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = lg; ctx.fillRect(28, ay, 37, 37); ctx.restore(); } lockIcon(ctx, n, 53.2, ay + 25, 12.8); }
    else lockIcon(ctx, n, 28, ay, 37);
    txt(ctx, fit(ttf, n.title, cw - 78 - 52), 78, y + 21, ttf, ink);
    txt(ctx, n.time || '', cx + cw - 17, y + 21, '400 14px ' + FONT, sub, 'right');
    para(ctx, ls, 78, y + 41.5, 19, tf, ink);
    y += h + 8;
  });
  // torch and camera buttons
  [[74, 'flash'], [W - 74, 'cam']].forEach(([x, k]) => {
    ctx.save(); ctx.beginPath(); ctx.arc(x, (H - 77), 28.5, 0, 7); ctx.clip();
    if (ctx.canvas && 'filter' in ctx) { const m = ctx.getTransform(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = 'blur(' + 8 * m.a + 'px)'; ctx.drawImage(ctx.canvas, 0, 0); ctx.filter = 'none'; ctx.setTransform(m); }
    const rg = ctx.createRadialGradient(x, (H - 77), 10, x, (H - 77), 29); rg.addColorStop(0, 'rgba(255,255,255,.06)'); rg.addColorStop(1, 'rgba(255,255,255,.2)'); ctx.fillStyle = L.wallpaper ? rg : 'rgba(255,255,255,.14)'; ctx.fillRect(x - 30, (H - 107), 60, 60); ctx.restore();
    ctx.save(); const sg = ctx.createLinearGradient(x - 28, (H - 105), x + 28, (H - 49)); sg.addColorStop(0, 'rgba(255,255,255,.7)'); sg.addColorStop(0.5, 'rgba(255,255,255,.12)'); sg.addColorStop(1, 'rgba(255,255,255,.5)'); ctx.strokeStyle = sg; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(x, (H - 77), 27.9, 0, 7); ctx.stroke(); ctx.restore();
    const cy2 = H - 76.2;
    glyph(ctx, x - 20, cy2 - 20, 40, 40, (o) => {
      if (k === 'cam') { // camera.fill
        rr(o, x - 14.35, cy2 - 9, 28.7, 19.2, 4.2); o.fill(); o.beginPath(); o.moveTo(x - 6.2, cy2 - 8.6); o.lineTo(x - 4.6, cy2 - 11.2); o.arcTo(x - 4.1, cy2 - 11.9, x - 3.2, cy2 - 11.9, 1); o.lineTo(x + 3.2, cy2 - 11.9); o.arcTo(x + 4.1, cy2 - 11.9, x + 4.6, cy2 - 11.2, 1); o.lineTo(x + 6.2, cy2 - 8.6); o.closePath(); o.fill();
        o.globalCompositeOperation = 'destination-out'; o.beginPath(); o.arc(x, cy2 + 1, 6.1, 0, 7); o.fill(); o.beginPath(); o.arc(x + 9, cy2 - 4, 1.3, 0, 7); o.fill();
        o.globalCompositeOperation = 'source-over'; o.beginPath(); o.arc(x, cy2 + 1, 3.9, 0, 7); o.fill(); }
      else { // flashlight.off.fill
        rr(o, x - 6.6, cy2 - 16.3, 13.2, 4.2, 1.6); o.fill();
        o.beginPath(); o.moveTo(x - 6.6, cy2 - 10.8); o.lineTo(x + 6.6, cy2 - 10.8); o.lineTo(x + 6.6, cy2 - 10.2); o.quadraticCurveTo(x + 6.6, cy2 - 8.6, x + 5.2, cy2 - 7.2); o.lineTo(x + 4.1, cy2 - 5.9); o.lineTo(x + 4.1, cy2 + 13.6); o.arcTo(x + 4.1, cy2 + 15.2, x + 2.5, cy2 + 15.2, 1.6); o.lineTo(x - 2.5, cy2 + 15.2); o.arcTo(x - 4.1, cy2 + 15.2, x - 4.1, cy2 + 13.6, 1.6); o.lineTo(x - 4.1, cy2 - 5.9); o.lineTo(x - 5.2, cy2 - 7.2); o.quadraticCurveTo(x - 6.6, cy2 - 8.6, x - 6.6, cy2 - 10.2); o.closePath(); o.fill();
        o.globalCompositeOperation = 'destination-out'; rr(o, x - 2.2, cy2 - 3.2, 4.4, 9.4, 2.2); o.fill(); o.globalCompositeOperation = 'source-over';
        o.beginPath(); o.arc(x, cy2 + 3.2, 1.4, 0, 7); o.fill(); }
    }, true);
    ctx.restore(); });
  homeInd(ctx, s, '#fff');
}
/* Missed calls / Recents list, drawn by us in an iPhone or Android style */
function callGlyph(ctx, x, y, kind, c) { ctx.save(); ctx.strokeStyle = c; ctx.lineWidth = 1.7; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; const out = kind === 'out';
  ctx.beginPath(); if (out) { ctx.moveTo(x - 4, y + 4); ctx.lineTo(x + 4, y - 4); ctx.moveTo(x - 1, y - 4); ctx.lineTo(x + 4, y - 4); ctx.lineTo(x + 4, y + 1); } else { ctx.moveTo(x + 4, y - 4); ctx.lineTo(x - 4, y + 4); ctx.moveTo(x - 4, y - 1); ctx.lineTo(x - 4, y + 4); ctx.lineTo(x + 1, y + 4); } ctx.stroke(); ctx.restore(); }
function drawRecents(ctx, s) {
  const Rc = X(s), d = s.dark, rows = (Rc.rows || []).filter((r) => Rc.filter !== 'missed' || r.kind === 'missed');
  if (Rc.style === 'android') {
    const bg = d ? '#111318' : '#F8F9FF', fg = d ? '#E2E2E9' : '#191C20', grey = d ? '#C4C6D0' : '#44474F', card = d ? '#1D2024' : '#FFFFFF', acc = d ? '#A8C7FA' : '#0B57D0';
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H); statusBarAndroid ? statusBarAndroid(ctx, s, fg) : statusBar(ctx, s, fg);
    ctx.fillStyle = d ? '#282A2F' : '#E9EEF6'; rr(ctx, 16, SB + 10, W - 32, 52, 26); ctx.fill(); IX.search(ctx, 42, SB + 36, grey, 1); txt(ctx, 'Search contacts', 64, SB + 36, `16px ${FONT}`, grey);
    let y = SB + 84, day = null; const tabY = H - 84;
    rows.forEach((r, i) => { if (y > tabY - 70) return;
      if (r.day && r.day !== day) { day = r.day; txt(ctx, day, 20, y + 12, `600 14px ${FONT}`, grey); y += 28; }
      ctx.fillStyle = card; rr(ctx, 12, y, W - 24, 68, 18); ctx.fill();
      avatar(ctx, { name: r.name, avatar: r.avatar || '', color: COLORS[(r.name || '').length % COLORS.length] }, 26, y + 12, 44);
      const miss = r.kind === 'missed', nm = (r.name || 'Unknown') + (r.count ? ' (' + r.count + ')' : '');
      txt(ctx, fit(`500 16px ${FONT}`, nm, W - 170), 84, y + 25, `500 16px ${FONT}`, miss ? (d ? '#FFB4AB' : '#B3261E') : fg);
      callGlyph(ctx, 90, y + 47, r.kind, miss ? (d ? '#FFB4AB' : '#B3261E') : r.kind === 'out' ? acc : (d ? '#6DD58C' : '#146C2E'));
      txt(ctx, fit(`14px ${FONT}`, [r.label ? r.label[0].toUpperCase() + r.label.slice(1) : '', r.time].filter(Boolean).join(' • '), W - 180), 102, y + 47, `14px ${FONT}`, grey);
      phoneIc(ctx, W - 44, y + 34, fg, 20); y += 76; });
    ctx.fillStyle = d ? '#1D2024' : '#F0F4F9'; ctx.fillRect(0, tabY, W, H - tabY);
    [['Favourites', 'star'], ['Recents', 'clock'], ['Contacts', 'people'], ['Keypad', 'grid']].forEach(([t, k], i) => { const cx = W / 8 + (i * W) / 4, on = k === 'clock', c = on ? fg : grey;
      if (on) { ctx.fillStyle = d ? '#004A77' : '#C2E7FF'; rr(ctx, cx - 30, tabY + 8, 60, 30, 15); ctx.fill(); }
      if (k === 'people') IX.people(ctx, cx, tabY + 23, c); else if (k === 'grid') { ctx.fillStyle = c; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) { ctx.beginPath(); ctx.arc(cx - 6 + a * 6, tabY + 17 + b * 6, 1.6, 0, 7); ctx.fill(); } }
      else if (k === 'clock') { ctx.strokeStyle = c; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(cx, tabY + 23, 8, 0, 7); ctx.stroke(); stroke(ctx, [[cx, tabY + 18], [cx, tabY + 23], [cx + 4, tabY + 25]], c, 1.8); }
      else { ctx.strokeStyle = c; ctx.lineWidth = 1.7; ctx.beginPath(); for (let p = 0; p < 10; p++) { const a = -Math.PI / 2 + p * Math.PI / 5, rr2 = p % 2 ? 3.6 : 8.5; ctx.lineTo(cx + Math.cos(a) * rr2, tabY + 24 + Math.sin(a) * rr2); } ctx.closePath(); ctx.stroke(); }
      txt(ctx, t, cx, tabY + 54, `${on ? 600 : 500} 12px ${FONT}`, c, 'center'); });
    homeInd(ctx, s, fg); return;
  }
  const bg = d ? '#000' : '#fff', fg = d ? '#fff' : '#000', grey = d ? '#8E8E93' : '#8A8A8E', line = d ? '#38383A' : '#E5E5EA', blue = d ? '#0A84FF' : '#007AFF', red = d ? '#FF453A' : '#FF3B30';
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H); statusBar(ctx, s, fg);
  txt(ctx, 'Edit', 16, SB + 22, `17px ${FONT}`, blue);
  const segW = 180, sx = (W - segW) / 2; ctx.fillStyle = d ? '#1C1C1E' : '#EEEEF0'; rr(ctx, sx, SB + 8, segW, 30, 9); ctx.fill();
  const allOn = Rc.filter !== 'missed'; ctx.fillStyle = d ? '#636366' : '#FFFFFF'; rr(ctx, sx + (allOn ? 2 : segW / 2), SB + 10, segW / 2 - 2, 26, 7); ctx.fill();
  txt(ctx, 'All', sx + segW / 4, SB + 23, `${allOn ? 600 : 400} 14px ${FONT}`, fg, 'center'); txt(ctx, 'Missed', sx + (segW * 3) / 4, SB + 23, `${allOn ? 400 : 600} 14px ${FONT}`, fg, 'center');
  txt(ctx, 'Recents', 16, SB + 76, `700 34px ${FONT}`, fg);
  let y = SB + 104; const tabY = H - 83;
  rows.forEach((r) => { if (y > tabY - 60) return; const miss = r.kind === 'missed';
    if (r.kind === 'out') { ctx.save(); ctx.translate(20, y + 39); phoneIc(ctx, 0, 0, grey, 12); ctx.restore(); }
    const nm = (r.name || 'Unknown') + (r.count ? ' (' + r.count + ')' : '');
    txt(ctx, fit(`600 17px ${FONT}`, nm, W - 170), 38, y + 20, `600 17px ${FONT}`, miss ? red : fg);
    txt(ctx, fit(`15px ${FONT}`, r.label || 'mobile', W - 170), 38, y + 41, `15px ${FONT}`, grey);
    txt(ctx, r.time || '', W - 50, y + 30, `15px ${FONT}`, grey, 'right');
    ctx.strokeStyle = blue; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(W - 26, y + 30, 10, 0, 7); ctx.stroke(); txt(ctx, 'i', W - 26, y + 31, `600 italic 13px Georgia, serif`, blue, 'center');
    ctx.fillStyle = line; ctx.fillRect(38, y + 60, W - 38, 0.7); y += 60; });
  ctx.fillStyle = d ? 'rgba(22,22,24,.94)' : 'rgba(249,249,249,.94)'; ctx.fillRect(0, tabY, W, H - tabY); ctx.fillStyle = line; ctx.fillRect(0, tabY, W, 0.6);
  ['Favourites', 'Recents', 'Contacts', 'Keypad', 'Voicemail'].forEach((t, i) => { const cx = W / 10 + (i * W) / 5, on = i === 1, c = on ? blue : grey;
    if (i === 1) { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(cx, tabY + 18, 10, 0, 7); ctx.fill(); stroke(ctx, [[cx, tabY + 12], [cx, tabY + 18], [cx + 4, tabY + 21]], bg, 1.8); }
    else if (i === 2) IX.user(ctx, cx, tabY + 18, c); else if (i === 3) { ctx.fillStyle = c; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) { ctx.beginPath(); ctx.arc(cx - 7 + a * 7, tabY + 11 + b * 7, 2.2, 0, 7); ctx.fill(); } }
    else if (i === 4) { ctx.strokeStyle = c; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(cx - 7, tabY + 18, 5, 0, 7); ctx.arc(cx + 7, tabY + 18, 5, 0, 7); ctx.stroke(); ctx.fillStyle = c; ctx.fillRect(cx - 7, tabY + 22, 14, 1.8); }
    else { ctx.fillStyle = c; ctx.beginPath(); for (let p = 0; p < 10; p++) { const a = -Math.PI / 2 + p * Math.PI / 5, r2 = p % 2 ? 4 : 10; ctx.lineTo(cx + Math.cos(a) * r2, tabY + 19 + Math.sin(a) * r2); } ctx.closePath(); ctx.fill(); }
    txt(ctx, t, cx, tabY + 40, `500 10px ${FONT}`, c, 'center'); });
  homeInd(ctx, s, fg);
}
/* Android notification shade (our own Material-style drawing) */
function drawShade(ctx, s) {
  const A = X(s), d = A.dark !== false, bg = d ? '#121316' : '#F1F3F8', fg = d ? '#E3E2E6' : '#1B1B1F', grey = d ? '#C5C6D0' : '#44464F', card = d ? '#24262B' : '#FFFFFF', onT = d ? '#D3E3FD' : '#0B57D0', offT = d ? '#33353A' : '#E1E3EA';
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  txt(ctx, A.clock || '9:41', 22, SB + 24, `400 44px ${FONT}`, fg); txt(ctx, A.date || '', 24, SB + 60, `500 15px ${FONT}`, grey);
  txt(ctx, (s.battery ?? 82) + '%', W - 22, SB - 14, `500 13px ${FONT}`, fg, 'right');
  const tiles = String(A.tiles || '').split(',').map((t) => t.trim()).filter(Boolean).slice(0, 6); let y = SB + 86;
  tiles.forEach((t, i) => { const on = t.endsWith('*'), name = t.replace(/\*$/, ''), col = i % 2, row = Math.floor(i / 2), x = 16 + col * ((W - 40) / 2 + 8), ty = y + row * 58, w = (W - 40) / 2;
    ctx.fillStyle = on ? onT : offT; rr(ctx, x, ty, w, 52, 20); ctx.fill(); const tc = on ? (d ? '#062E6F' : '#FFFFFF') : fg;
    ctx.fillStyle = on ? (d ? 'rgba(6,46,111,.18)' : 'rgba(255,255,255,.2)') : (d ? 'rgba(255,255,255,.08)' : 'rgba(0,0,0,.06)'); ctx.beginPath(); ctx.arc(x + 27, ty + 26, 16, 0, 7); ctx.fill();
    const k = name.toLowerCase(); ctx.save(); ctx.strokeStyle = tc; ctx.fillStyle = tc; ctx.lineWidth = 1.8; ctx.lineCap = 'round'; const cx = x + 27, cy = ty + 26;
    if (/wi-?fi|internet/.test(k)) { [9, 5.5].forEach((r) => { ctx.beginPath(); ctx.arc(cx, cy + 5, r, -Math.PI * 0.78, -Math.PI * 0.22); ctx.stroke(); }); ctx.beginPath(); ctx.arc(cx, cy + 5, 1.6, 0, 7); ctx.fill(); }
    else if (/bluetooth/.test(k)) stroke(ctx, [[cx - 4, cy - 4], [cx + 4, cy + 4], [cx, cy + 8], [cx, cy - 8], [cx + 4, cy - 4], [cx - 4, cy + 4]], tc, 1.8);
    else if (/disturb/.test(k)) { ctx.beginPath(); ctx.arc(cx, cy, 8, 0, 7); ctx.stroke(); ctx.fillRect(cx - 4.5, cy - 0.9, 9, 1.8); }
    else if (/flash/.test(k)) stroke(ctx, [[cx - 4, cy - 8], [cx + 4, cy - 8], [cx + 2, cy - 1], [cx + 2, cy + 8], [cx - 2, cy + 8], [cx - 2, cy - 1], [cx - 4, cy - 8]], tc, 1.6);
    else if (/rotate/.test(k)) { ctx.beginPath(); ctx.arc(cx, cy, 7.5, 0.3, Math.PI * 1.7); ctx.stroke(); stroke(ctx, [[cx + 7, cy - 6], [cx + 7.5, cy - 1.5], [cx + 3, cy - 2]], tc, 1.6); }
    else { rr(ctx, cx - 5, cy - 8, 10, 16, 2.5); ctx.stroke(); ctx.fillRect(cx - 2, cy - 10, 4, 2); }
    ctx.restore(); txt(ctx, fit(`600 14px ${FONT}`, name, w - 64), x + 52, ty + 19, `600 14px ${FONT}`, tc); txt(ctx, on ? 'On' : 'Off', x + 52, ty + 36, `13px ${FONT}`, on ? tc : grey); });
  y += Math.ceil(tiles.length / 2) * 58 + 4;
  const bwid = W - 32, bv = clamp(+(A.brightness ?? 60), 0, 100) / 100; ctx.fillStyle = offT; rr(ctx, 16, y, bwid, 34, 17); ctx.fill(); ctx.fillStyle = onT; rr(ctx, 16, y, Math.max(34, bwid * bv), 34, 17); ctx.fill(); y -= 3;
  ctx.save(); ctx.strokeStyle = d ? '#062E6F' : '#fff'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(36, y + 20, 4, 0, 7); ctx.stroke(); for (let a = 0; a < 8; a++) { const q = a * Math.PI / 4; ctx.beginPath(); ctx.moveTo(36 + Math.cos(q) * 6.5, y + 20 + Math.sin(q) * 6.5); ctx.lineTo(36 + Math.cos(q) * 8.5, y + 20 + Math.sin(q) * 8.5); ctx.stroke(); } ctx.restore();
  y += 56;
  (A.notifs || []).forEach((n, i, arr) => { mctx.font = `14px ${FONT}`; const ls = wrap(n.text || '', W - 104 - (n.avatar ? 50 : 0)).slice(0, 2), h = 58 + ls.length * 18; if (y + h > H - 64) return;
    const firstOfApp = !i || arr[i - 1].app !== n.app, lastOfApp = i === arr.length - 1 || arr[i + 1].app !== n.app, r1 = firstOfApp ? 24 : 6, r2 = lastOfApp ? 24 : 6;
    ctx.fillStyle = card; rr(ctx, 12, y, W - 24, h, [r1, r1, r2, r2]); ctx.fill();
    ctx.fillStyle = n.color || '#1A73E8'; ctx.beginPath(); ctx.arc(40, y + 26, 14, 0, 7); ctx.fill(); txt(ctx, (n.app || 'A')[0].toUpperCase(), 40, y + 26.5, `700 13px ${FONT}`, '#fff', 'center');
    txt(ctx, fit(`500 12.5px ${FONT}`, (n.app || '') + ' • ' + (n.time || ''), W - 140), 64, y + 20, `500 12.5px ${FONT}`, grey);
    txt(ctx, fit(`600 15px ${FONT}`, n.title || '', W - 120 - (n.avatar ? 50 : 0)), 64, y + 40, `600 15px ${FONT}`, fg);
    ls.forEach((l, k) => txt(ctx, l, 64, y + 58 + k * 18, `14px ${FONT}`, grey));
    if (n.avatar) avatar(ctx, { name: n.title, avatar: n.avatar, color: '#8E8E93' }, W - 66, y + 18, 38);
    y += h + (lastOfApp ? 10 : 3); });
  const cw = measure(`600 14px ${FONT}`, 'Clear all') + 32; ctx.fillStyle = offT; rr(ctx, W - 16 - cw, Math.min(y + 4, H - 74), cw, 36, 18); ctx.fill(); txt(ctx, 'Clear all', W - 16 - cw / 2, Math.min(y + 4, H - 74) + 18, `600 14px ${FONT}`, fg, 'center');
  ctx.fillStyle = grey; rr(ctx, W / 2 - 18, H - 22, 36, 4, 2); ctx.fill();
}
/* dating match screen and matches list (our own design, not any app's) */
function drawMatch(ctx, s) {
  const D = X(s), me = { name: 'You', avatar: D.mePhoto || s.meAvatar || '', color: '#7C3AED' }, them = { name: D.name || 'Riley', avatar: D.photo || '', color: '#F97316' };
  if (D.view === 'list') {
    const d = s.dark, bg = d ? '#0F0F12' : '#FFFFFF', fg = d ? '#F5F5F7' : '#111114', grey = d ? '#9A9AA3' : '#6B6B76', acc = D.c1 || '#FF5F6D';
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H); statusBar(ctx, s, fg);
    txt(ctx, 'Matches', 18, SB + 34, `800 28px ${FONT}`, fg); IX.search(ctx, W - 30, SB + 34, fg, 1.1);
    txt(ctx, 'New matches', 18, SB + 78, `700 16px ${FONT}`, fg);
    String(D.newMatches || '').split(',').map((t) => t.trim()).filter(Boolean).slice(0, 5).forEach((n, i) => { const x = 18 + i * 76; if (x > W - 60) return;
      const g = ctx.createLinearGradient(x, SB + 96, x + 66, SB + 162); g.addColorStop(0, D.c1 || '#FF5F6D'); g.addColorStop(1, D.c2 || '#FFC371'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x + 33, SB + 129, 33, 0, 7); ctx.fill();
      ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(x + 33, SB + 129, 30, 0, 7); ctx.fill(); avatar(ctx, { name: n, avatar: '', color: COLORS[n.length % COLORS.length] }, x + 5, SB + 101, 56);
      txt(ctx, fit(`500 13px ${FONT}`, n, 70), x + 33, SB + 178, `500 13px ${FONT}`, fg, 'center'); });
    txt(ctx, 'Messages', 18, SB + 218, `700 16px ${FONT}`, fg);
    let y = SB + 236; const tabY = H - 80;
    (D.rows || []).forEach((r, ri) => { if (y > tabY - 70) return; if (HIT) rowMark(ctx, ri, y);
      avatar(ctx, { name: r.name, avatar: r.avatar, color: COLORS[(r.name || '').length % COLORS.length] }, 18, y + 8, 60);
      txt(ctx, fit(`700 17px ${FONT}`, r.name, W - 170), 92, y + 28, `700 17px ${FONT}`, fg); txt(ctx, r.time || '', W - 18, y + 28, `13px ${FONT}`, grey, 'right');
      txt(ctx, fit(`${r.unread ? 600 : 400} 15px ${FONT}`, r.text, W - 140), 92, y + 52, `${r.unread ? 600 : 400} 15px ${FONT}`, r.unread ? fg : grey);
      if (r.unread) { ctx.fillStyle = acc; ctx.beginPath(); ctx.arc(W - 26, y + 52, 5.5, 0, 7); ctx.fill(); }
      y += 78; });
    ctx.fillStyle = bg; ctx.fillRect(0, tabY, W, H - tabY); ctx.fillStyle = d ? '#26262B' : '#ECECF0'; ctx.fillRect(0, tabY, W, 0.8);
    ['home', 'people', 'chat', 'user'].forEach((k, i) => { const cx = W / 8 + (i * W) / 4, c = k === 'chat' ? acc : grey; if (k === 'home') IX.home(ctx, cx, tabY + 26, c); else if (k === 'people') IX.people(ctx, cx, tabY + 26, c); else if (k === 'chat') IC.comment(ctx, cx, tabY + 26, c); else IX.user(ctx, cx, tabY + 26, c); });
    homeInd(ctx, s, fg); return;
  }
  const g = ctx.createLinearGradient(0, 0, W * 0.4, H); g.addColorStop(0, D.c1 || '#FF5F6D'); g.addColorStop(1, D.c2 || '#FFC371'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.fillRect(0, 0, W, H); statusBar(ctx, s, '#fff');
  txt(ctx, fit(`800 40px ${FONT}`, D.title || 'You matched!', W - 40), W / 2, SB + 112, `800 40px ${FONT}`, '#fff', 'center');
  if (D.sub) txt(ctx, fit(`16px ${FONT}`, D.sub, W - 50), W / 2, SB + 152, `16px ${FONT}`, 'rgba(255,255,255,.92)', 'center');
  const cy = SB + 300, ph = (p, x, a) => { ctx.save(); ctx.translate(x, cy); ctx.rotate(a); ctx.shadowColor = 'rgba(0,0,0,.25)'; ctx.shadowBlur = 24; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, 82, 0, 7); ctx.fill(); ctx.shadowColor = 'transparent'; avatar(ctx, p, -76, -76, 152); ctx.restore(); };
  ph(me, W / 2 - 62, -0.12); ph(them, W / 2 + 62, 0.12);
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(W / 2, cy + 70, 24, 0, 7); ctx.fill(); ctx.fillStyle = D.c1 || '#FF5F6D'; ctx.save(); ctx.translate(W / 2, cy + 72); ctx.beginPath(); ctx.moveTo(0, 9); ctx.bezierCurveTo(-16, -2, -9, -15, 0, -7); ctx.bezierCurveTo(9, -15, 16, -2, 0, 9); ctx.fill(); ctx.restore();
  const fy = H - 196; ctx.fillStyle = 'rgba(255,255,255,.95)'; rr(ctx, 24, fy, W - 48, 52, 26); ctx.fill(); txt(ctx, fit(`16px ${FONT}`, D.field || 'Say something nice…', W - 130), 46, fy + 26, `16px ${FONT}`, '#8A8A93');
  ctx.fillStyle = D.c1 || '#FF5F6D'; ctx.beginPath(); ctx.arc(W - 50, fy + 26, 18, 0, 7); ctx.fill(); stroke(ctx, [[W - 57, fy + 26], [W - 43, fy + 26]], '#fff', 2.2); stroke(ctx, [[W - 49, fy + 20], [W - 43, fy + 26], [W - 49, fy + 32]], '#fff', 2.2);
  ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineWidth = 2; rr(ctx, 24, fy + 70, W - 48, 50, 25); ctx.stroke(); txt(ctx, 'Keep browsing', W / 2, fy + 95, `700 16px ${FONT}`, '#fff', 'center');
  homeInd(ctx, s, '#fff');
}
function drawCall(ctx, s) {
  const C = X(s), inc = C.state !== 'ongoing';
  scrBg(ctx, C.wallpaper, ['#3B3F52', '#1C1D26'], C.wallpaper ? 0.45 : 0);
  statusBar(ctx, s, '#fff');
  avatar(ctx, { name: C.name, avatar: C.avatar, color: '#8E8E93' }, W / 2 - 48, SB + 70, 96);
  txt(ctx, fit(`500 32px ${FONT}`, C.name, W - 40), W / 2, SB + 212, `500 32px ${FONT}`, '#fff', 'center');
  txt(ctx, inc ? (C.label || 'mobile') : (C.duration || '00:00'), W / 2, SB + 248, `17px ${FONT}`, 'rgba(255,255,255,.72)', 'center');
  const lab = (t, x, y) => txt(ctx, t, x, y, `14px ${FONT}`, '#fff', 'center');
  if (inc) {
    const by = H - 150;
    [[86, 'Remind Me'], [W - 86, 'Message']].forEach(([x, t], i) => {
      if (i === 0) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(x, by - 118, 10, 0, 7); ctx.stroke(); stroke(ctx, [[x, by - 124], [x, by - 118], [x + 5, by - 115]], '#fff', 1.8); }
      else IC.comment(ctx, x, by - 118, '#fff');
      lab(t, x, by - 92);
    });
    ctx.fillStyle = '#EB4E3D'; ctx.beginPath(); ctx.arc(86, by, 38, 0, 7); ctx.fill(); phoneIc(ctx, 86, by, '#fff', 34, Math.PI * 0.75);
    ctx.fillStyle = '#65C466'; ctx.beginPath(); ctx.arc(W - 86, by, 38, 0, 7); ctx.fill(); phoneIc(ctx, W - 86, by, '#fff', 34, 0);
    lab('Decline', 86, by + 56); lab('Accept', W - 86, by + 56);
  } else {
    const keys = [['speaker', 'speaker'], ['FaceTime', 'video'], ['mute', 'mute'], ['add', 'add'], ['End', 'end'], ['keypad', 'keypad']];
    keys.forEach(([t, k], i) => {
      const x = W / 2 + ((i % 3) - 1) * 112, y = H - 330 + Math.floor(i / 3) * 128;
      ctx.fillStyle = k === 'end' ? '#EB4E3D' : 'rgba(255,255,255,.18)'; ctx.beginPath(); ctx.arc(x, y, 38, 0, 7); ctx.fill();
      if (k === 'end') phoneIc(ctx, x, y, '#fff', 34, Math.PI * 0.75);
      else if (k === 'video') IC.video(ctx, x - 12, y, '#fff');
      else if (k === 'mute') { IC.mic(ctx, x, y, '#fff'); stroke(ctx, [[x - 10, y - 10], [x + 10, y + 10]], '#fff', 2); }
      else if (k === 'add') IX.user(ctx, x, y, '#fff');
      else if (k === 'keypad') { ctx.fillStyle = '#fff'; for (let a = 0; a < 9; a++) { ctx.beginPath(); ctx.arc(x + ((a % 3) - 1) * 8, y + (Math.floor(a / 3) - 1) * 8, 2.4, 0, 7); ctx.fill(); } }
      else { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(x - 10, y - 4); ctx.lineTo(x - 5, y - 4); ctx.lineTo(x + 2, y - 10); ctx.lineTo(x + 2, y + 10); ctx.lineTo(x - 5, y + 4); ctx.lineTo(x - 10, y + 4); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(x + 4, y, 7, -0.8, 0.8); ctx.stroke(); }
      lab(t, x, y + 56);
    });
  }
  homeInd(ctx, s, '#fff');
}

/* Story */
function drawSnapStory(ctx, s, S) {
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  pic(ctx, S.image, 0, 0, W, H, 0, ['#FFE45C', '#FF9A3D', '#FF4F7B']);
  let g = ctx.createLinearGradient(0, 0, 0, 150); g.addColorStop(0, 'rgba(0,0,0,.42)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 150);
  g = ctx.createLinearGradient(0, H - 170, 0, H); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.45)'); ctx.fillStyle = g; ctx.fillRect(0, H - 170, W, 170);
  statusBar(ctx, s, '#fff');
  const top = SB, n = clamp(+S.segs || 1, 1, 12), cur = clamp((+S.seg || 1) - 1, 0, n - 1), sw = (W - 12 - (n - 1) * 3) / n;
  for (let i = 0; i < n; i++) { ctx.fillStyle = 'rgba(255,255,255,.38)'; rr(ctx, 6 + i * (sw + 3), top + 4, sw, 2.6, 1.3); ctx.fill(); const k = i < cur ? 1 : i === cur ? 0.45 : 0; if (k) { ctx.fillStyle = '#fff'; rr(ctx, 6 + i * (sw + 3), top + 4, sw * k, 2.6, 1.3); ctx.fill(); } }
  if (S.toon) { ctx.save(); ctx.fillStyle = '#E9E5FB'; ctx.beginPath(); ctx.arc(31, top + 35, 19, 0, 7); ctx.fill(); ctx.clip(); drawToon(ctx, toonOf(s), 12, top + 18, 38); ctx.restore(); } else avatar(ctx, { name: S.name, avatar: S.avatar, color: '#FFB800' }, 12, top + 16, 38);
  const nf = `700 15.5px ${FONT}`, sf = `13px ${FONT}`, nm = fit(nf, S.name, 240), sub = [S.sub, S.time].filter((v) => String(v || '').trim()).join(' · ');
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 4;
  txt(ctx, nm, 58, top + (sub ? 28 : 35), nf, '#fff'); if (sub) txt(ctx, fit(sf, sub, 250), 58, top + 46, sf, 'rgba(255,255,255,.85)');
  ctx.restore();
  IC.dots(ctx, W - 26, top + 35, '#fff');
  // stickers: time, location, music (our own simple designs)
  let sy = H * 0.24;
  const shadowed = (fn) => { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.25)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 3; fn(); ctx.restore(); };
  if (S.stTime) { const tf = `800 44px ${FONT}`, tv = String(S.stTimeText || s.clock || '9:41').trim(); shadowed(() => txt(ctx, tv, W / 2, sy, tf, '#fff', 'center')); sy += 58; }
  if (String(S.stLoc || '').trim()) { const lf = `700 16px ${FONT}`, lt = fit(lf, String(S.stLoc).toUpperCase(), W - 120), w = measure(lf, lt) + 50; shadowed(() => { ctx.fillStyle = '#fff'; rr(ctx, W / 2 - w / 2, sy - 20, w, 40, 12); ctx.fill(); });
    const px = W / 2 - w / 2 + 20, py = sy; ctx.fillStyle = '#FF3B5C'; ctx.beginPath(); ctx.moveTo(px, py + 9); ctx.bezierCurveTo(px - 8, py, px - 8, py - 9, px, py - 9); ctx.bezierCurveTo(px + 8, py - 9, px + 8, py, px, py + 9); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(px, py - 2.5, 2.6, 0, 7); ctx.fill();
    txt(ctx, lt, px + 14, py + 0.5, lf, '#16191C'); sy += 56; }
  if (String(S.stMusic || '').trim()) { const [song, artist] = String(S.stMusic).split(/\s*[·|-]\s*/); const w = 250, x = W / 2 - w / 2; shadowed(() => { ctx.fillStyle = 'rgba(255,255,255,.96)'; rr(ctx, x, sy - 30, w, 60, 14); ctx.fill(); });
    const g2 = ctx.createLinearGradient(x + 10, sy - 20, x + 50, sy + 20); g2.addColorStop(0, '#A05DCD'); g2.addColorStop(1, '#0FADFF'); ctx.fillStyle = g2; rr(ctx, x + 10, sy - 20, 40, 40, 8); ctx.fill(); IX.music(ctx, x + 30, sy, '#fff');
    txt(ctx, fit(`700 15px ${FONT}`, song || '', w - 76), x + 60, sy - 8, `700 15px ${FONT}`, '#16191C'); if (artist) txt(ctx, fit(`13px ${FONT}`, artist, w - 76), x + 60, sy + 11, `13px ${FONT}`, '#6B6F76'); }
  // caption: the classic full-width band, or big text
  if (S.text && S.textStyle !== 'none') {
    const cy = H * clamp(+(S.capY ?? 62), 10, 88) / 100;
    if (S.textStyle === 'plain') { const tf = `700 26px ${FONT}`, ls = lns(tf, S.text, W - 70, 6), lh = 34; let y = cy - ((ls.length - 1) * lh) / 2; ls.forEach((l) => { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 8; txt(ctx, l, W / 2, y, tf, '#fff', 'center'); ctx.restore(); y += lh; }); }
    else { const tf = `500 17.5px ${FONT}`, ls = lns(tf, S.text, W - 36, 4), lh = 23, bh = ls.length * lh + 14; ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(0, cy - bh / 2, W, bh); ls.forEach((l, i) => txt(ctx, l, W / 2, cy - bh / 2 + 7 + lh / 2 + i * lh, tf, '#fff', 'center')); }
  }
  if (S.link) { const lf = `600 15px ${FONT}`, lt = fit(lf, S.link.replace(/^https?:\/\//, ''), W - 150), w = measure(lf, lt) + 50, ly = H - 190;
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.25)'; ctx.shadowBlur = 10; ctx.fillStyle = '#fff'; rr(ctx, W / 2 - w / 2, ly, w, 42, 21); ctx.fill(); ctx.restore();
    ctx.save(); ctx.translate(W / 2 - w / 2 + 22, ly + 21); ctx.rotate(-0.8); ctx.strokeStyle = '#16191C'; ctx.lineWidth = 2; rr(ctx, -7, -3.5, 9, 7, 3.5); ctx.stroke(); rr(ctx, -2, -3.5, 9, 7, 3.5); ctx.stroke(); ctx.restore();
    txt(ctx, lt, W / 2 - w / 2 + 38, ly + 21.5, lf, '#16191C'); }
  const by = H - HOME - 30;
  if (S.own) {
    ctx.save(); ctx.strokeStyle = '#fff'; ctx.fillStyle = '#fff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(30, by, 11, 7, 0, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(30, by, 3.2, 0, 7); ctx.fill(); ctx.restore();
    const vf = `700 16px ${FONT}`; txt(ctx, String(S.views || '0'), 48, by + 0.5, vf, '#fff'); let x = 48 + measure(vf, String(S.views || '0')) + 20;
    if (String(S.shots || '').trim() && +S.shots !== 0) { [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b]) => stroke(ctx, [[x + 8 + a * 7, by + b * 2.5], [x + 8 + a * 7, by + b * 7], [x + 8 + a * 2.5, by + b * 7]], '#fff', 2)); txt(ctx, String(S.shots), x + 22, by + 0.5, vf, '#fff'); }
    ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.beginPath(); ctx.arc(W - 30, by, 20, 0, 7); ctx.fill(); IC.dots(ctx, W - 30, by, '#fff');
  } else {
    const rp = S.reply && S.reply !== 'Send message' ? S.reply : 'Send a chat';
    ctx.fillStyle = 'rgba(255,255,255,.18)'; rr(ctx, 12, by - 22, W - 112, 44, 22); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.save(); ctx.fillStyle = '#fff'; rr(ctx, 24, by - 6, 18, 13, 3.4); ctx.fill(); rr(ctx, 29, by - 8.8, 8, 4, 1.4); ctx.fill(); ctx.fillStyle = 'rgba(40,40,40,.9)'; ctx.beginPath(); ctx.arc(33, by + 0.6, 3.6, 0, 7); ctx.fill(); ctx.restore();
    txt(ctx, fit(`500 16px ${FONT}`, rp, W - 180), 52, by + 0.5, `500 16px ${FONT}`, 'rgba(255,255,255,.92)');
    ctx.save(); ctx.strokeStyle = '#fff'; ctx.fillStyle = '#fff'; ctx.lineWidth = 2; ctx.lineCap = 'round';
    const ex = W - 76; ctx.beginPath(); ctx.arc(ex, by, 12, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(ex - 4, by - 3, 1.5, 0, 7); ctx.arc(ex + 4, by - 3, 1.5, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(ex, by + 1, 6, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
    const sx = W - 32; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(sx + 11, by - 3); ctx.lineTo(sx + 2, by - 12); ctx.lineTo(sx + 2, by - 7); ctx.quadraticCurveTo(sx - 12, by - 6, sx - 12, by + 11); ctx.quadraticCurveTo(sx - 6, by + 1, sx + 2, by + 1); ctx.lineTo(sx + 2, by + 6); ctx.closePath(); ctx.stroke();
    ctx.restore();
  }
  homeInd(ctx, s, '#fff');
}
function drawStory(ctx, s) {
  const S = X(s);
  if (s.platform === 'snapstory') { drawSnapStory(ctx, s, S); return; }
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  const top = SB, bot = H - 92;
  const sv = s.platform;
  pic(ctx, S.image, 0, top, W, bot - top, 10, { wastatus: ['#075E54', '#128C7E', '#25D366'], ttstory: ['#25F4EE', '#111111', '#FE2C55'], snapstory: ['#FFFC00', '#FF8A00', '#FF2D55'] }[sv] || ['#F58529', '#DD2A7B', '#8134AF', '#515BD4']);
  ctx.save(); rr(ctx, 0, top, W, bot - top, 10); ctx.clip();
  const g = ctx.createLinearGradient(0, top, 0, top + 110); g.addColorStop(0, 'rgba(0,0,0,.4)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, top, W, 110);
  ctx.restore();
  statusBar(ctx, s, '#fff');
  const n = clamp(+S.segs || 1, 1, 12), cur = clamp((+S.seg || 1) - 1, 0, n - 1), sw = (W - 16 - (n - 1) * 4) / n;
  for (let i = 0; i < n; i++) {
    ctx.fillStyle = 'rgba(255,255,255,.35)'; rr(ctx, 8 + i * (sw + 4), top + 8, sw, 2.5, 1.25); ctx.fill();
    const k = i < cur ? 1 : i === cur ? 0.55 : 0;
    if (k) { ctx.fillStyle = '#fff'; rr(ctx, 8 + i * (sw + 4), top + 8, sw * k, 2.5, 1.25); ctx.fill(); }
  }
  avatar(ctx, { name: S.name, avatar: S.avatar, color: '#8E4EC6' }, 12, top + 20, 32);
  const nf = `600 14px ${FONT}`, nm = fit(nf, S.name, 200);
  txt(ctx, nm, 52, top + (S.music ? 29 : 36), nf, '#fff');
  txt(ctx, S.time || '', 52 + measure(nf, nm) + 8, top + (S.music ? 29 : 36), `14px ${FONT}`, 'rgba(255,255,255,.75)');
  if (S.music) { IX.music(ctx, 56, top + 45, '#fff'); txt(ctx, fit(`12px ${FONT}`, S.music, 220), 66, top + 45, `12px ${FONT}`, '#fff'); }
  IC.dots(ctx, W - 58, top + 36, '#fff');
  stroke(ctx, [[W - 30, top + 29], [W - 16, top + 43]], '#fff', 2.2); stroke(ctx, [[W - 16, top + 29], [W - 30, top + 43]], '#fff', 2.2);
  if (S.text && S.textStyle !== 'none') {
    const tf = `700 24px ${FONT}`, ls = lns(tf, S.text, W - 80, 6), lh = 38;
    let y = (top + bot) / 2 - ((ls.length - 1) * lh) / 2;
    ls.forEach((l) => {
      if (S.textStyle === 'pill') { const w = measure(tf, l) + 22; ctx.fillStyle = '#fff'; rr(ctx, W / 2 - w / 2, y - 17, w, 34, 8); ctx.fill(); txt(ctx, l, W / 2, y + 1, tf, '#000', 'center'); }
      else { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = 8; txt(ctx, l, W / 2, y, tf, '#fff', 'center'); ctx.restore(); }
      y += lh;
    });
  }
  if (S.link) {
    const lf = `600 15px ${FONT}`, lt = fit(lf, S.link.replace(/^https?:\/\//, '').toUpperCase(), W - 140), w = measure(lf, lt) + 52, ly = bot - 140;
    ctx.fillStyle = '#fff'; rr(ctx, W / 2 - w / 2, ly, w, 40, 10); ctx.fill();
    ctx.save(); ctx.translate(W / 2 - w / 2 + 22, ly + 20); ctx.rotate(-0.8); ctx.strokeStyle = '#3897F0'; ctx.lineWidth = 2; rr(ctx, -7, -3.5, 9, 7, 3.5); ctx.stroke(); rr(ctx, -2, -3.5, 9, 7, 3.5); ctx.stroke(); ctx.restore();
    txt(ctx, lt, W / 2 - w / 2 + 38, ly + 20.5, lf, '#3897F0');
  }
  const rp = S.reply && S.reply !== 'Send message' ? S.reply : { wastatus: 'Reply', snapstory: 'Send a chat', ttstory: 'Send message…' }[sv] || 'Send message';
  if (sv === 'wastatus') { IX.chevU(ctx, W / 2, H - 82, '#fff'); txt(ctx, rp, W / 2, H - 58, `600 15px ${FONT}`, '#fff', 'center'); }
  else if (sv === 'snapstory') { ctx.fillStyle = 'rgba(255,255,255,.22)'; rr(ctx, 56, H - 80, W - 112, 44, 22); ctx.fill(); IC.camera(ctx, 32, H - 58, '#fff'); txt(ctx, fit(`600 15px ${FONT}`, rp, W - 150), 74, H - 58, `600 15px ${FONT}`, '#fff'); IC.heart(ctx, W - 32, H - 69, 22, '#fff', S.liked ? '#FF3040' : null); }
  else {
    ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 1; rr(ctx, 12.5, H - 80.5, W - 113, 44, 22); ctx.stroke();
    txt(ctx, fit(`15px ${FONT}`, rp, W - 150), 30, H - 58, `15px ${FONT}`, '#fff');
    IC.heart(ctx, W - 76, H - 69, 23, '#fff', S.liked ? (sv === 'ttstory' ? '#FE2C55' : '#FF3040') : null);
    IC.send(ctx, W - 32, H - 58, '#fff');
  }
  homeInd(ctx, s, '#fff');
}

/* Inbox */
function drawIGInbox2(ctx, s) {
  const I = X(s), d = s.dark, fg = d ? '#F5F5F5' : '#000', grey = d ? '#A8A8A8' : '#737373', bg = d ? '#000' : '#fff', field = d ? '#262626' : '#EFEFF1', line = d ? '#363636' : '#DBDBDB';
  const gradRing = (cx, cy, r) => { const g = ctx.createLinearGradient(cx - r, cy + r, cx + r, cy - r); g.addColorStop(0, '#FEDA75'); g.addColorStop(0.35, '#FA7E1E'); g.addColorStop(0.65, '#D62976'); g.addColorStop(1, '#962FBF'); return g; };
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  statusBar(ctx, s, fg);
  const top = SB;
  // header: centred username, more and compose
  const hf = `700 22px ${FONT}`, hn = fit(hf, I.handle || '', 200), hw = measure(hf, hn) + 18;
  txt(ctx, hn, W / 2 - hw / 2, top + 36, hf, fg); IX.chevD(ctx, W / 2 + hw / 2 - 5, top + 37, fg, 0.85);
  IC.dots(ctx, W - 92, top + 36, fg);
  ctx.save(); ctx.translate(W - 38, top + 36); ctx.scale(1.15, 1.15); IX.compose(ctx, 0, 0, fg); ctx.restore();
  // search pill
  const sy = top + 70; ctx.fillStyle = field; rr(ctx, 14, sy, W - 28, 42, 21); ctx.fill();
  ctx.strokeStyle = grey; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(37, sy + 20, 7.5, 0.5, Math.PI * 1.9); ctx.stroke(); stroke(ctx, [[42.5, sy + 25.5], [47, sy + 30]], grey, 1.8);
  IX.sparkle(ctx, 41, sy + 15, 3, grey);
  txt(ctx, 'Search or ask Meta AI', 56, sy + 21, `17px ${FONT}`, grey);
  // notes row
  const ny = sy + 128, ar = 38;
  const people = [{ me: true, name: I.myNote ?? 'Your note', avatar: I.me }, ...(I.notes || [])];
  people.forEach((n, i) => {
    const cx = 55 + i * 107; if (cx - ar > W) return;
    avatar(ctx, { name: n.me ? (I.handle || 'Me') : n.name, avatar: n.avatar, color: n.me ? '#A1A1AA' : COLORS[(n.name || '').length % COLORS.length] }, cx - ar, ny - ar, ar * 2);
    if (n.me) { ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(cx + 27, ny + 27, 13, 0, 7); ctx.fill(); ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(cx + 27, ny + 27, 10.5, 0, 7); ctx.fill(); stroke(ctx, [[cx + 22, ny + 27], [cx + 32, ny + 27]], bg, 2); stroke(ctx, [[cx + 27, ny + 22], [cx + 27, ny + 32]], bg, 2); }
    txt(ctx, fit(`${n.me ? 400 : 500} 13px ${FONT}`, n.name || '', 96), cx, ny + 52, `${n.me ? 400 : 500} 13px ${FONT}`, n.me ? grey : fg, 'center');
    if (n.me || !(n.note || '').trim()) return;
    // note bubble above the photo
    const bf = `600 13.5px ${FONT}`, sf = `13.5px ${FONT}`, bw = 102, bx = cx - bw / 2 + 2, by = ny - 70, two = !!(n.song && n.sub);
    const bh = two ? 50 : 38;
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.12)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 1; ctx.fillStyle = d ? '#262626' : '#fff';
    rr(ctx, bx, by + (two ? 0 : 6), bw, bh, 16); ctx.fill(); ctx.beginPath(); ctx.arc(bx + 18, by + (two ? 0 : 6) + bh + 3, 5, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(bx + 12, by + (two ? 0 : 6) + bh + 11, 2.5, 0, 7); ctx.fill(); ctx.restore();
    const ty = by + (two ? 16 : 25);
    if (n.song) { ctx.fillStyle = fg; [[0, 8], [3.5, 11], [7, 6]].forEach(([dx, h]) => ctx.fillRect(bx + 11 + dx, ty - h / 2, 2, h)); }
    txt(ctx, fit(bf, n.note, bw - (n.song ? 32 : 20)), bx + (n.song ? 24 : 10), ty, bf, fg);
    if (two) txt(ctx, fit(sf, n.sub, bw - 20), bx + 10, ty + 18, sf, grey);
  });
  // filter chips
  const cy = ny + 88, ch = 32;
  ctx.strokeStyle = line; ctx.lineWidth = 1; rr(ctx, 13.5, cy - ch / 2 + 0.5, 56, ch - 1, 16); ctx.stroke();
  [-4, 4].forEach((dy, k) => { stroke(ctx, [[25, cy + dy], [41, cy + dy]], fg, 1.6); ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(k ? 36 : 30, cy + dy, 2.8, 0, 7); ctx.fill(); ctx.strokeStyle = fg; ctx.lineWidth = 1.6; ctx.stroke(); });
  IX.chevD(ctx, 55, cy + 0.5, fg, 0.8);
  let cx = 78; const cf = `600 15px ${FONT}`;
  ['Primary', 'Requests', 'General'].forEach((t, i) => { const w = measure(cf, t) + 32;
    if (i === 0) { ctx.fillStyle = field; rr(ctx, cx, cy - ch / 2, w, ch, 16); ctx.fill(); } else { ctx.strokeStyle = line; ctx.lineWidth = 1; rr(ctx, cx + 0.5, cy - ch / 2 + 0.5, w - 1, ch - 1, 16); ctx.stroke(); }
    txt(ctx, t, cx + w / 2, cy + 0.5, cf, fg, 'center');
    if (i === 0 && String(I.primary ?? '').trim()) { const b = String(I.primary).trim(), bwid = Math.max(20, measure(`600 12px ${FONT}`, b) + 10); ctx.fillStyle = bg; rr(ctx, cx + w - bwid / 2 - 6, cy - ch / 2 - 12, bwid + 4, 24, 12); ctx.fill(); ctx.fillStyle = '#FF3040'; rr(ctx, cx + w - bwid / 2 - 4, cy - ch / 2 - 10, bwid, 20, 10); ctx.fill(); txt(ctx, b, cx + w - 4, cy - ch / 2, `600 12px ${FONT}`, '#fff', 'center'); }
    cx += w + 9; });
  // chat rows
  const nav = I.navBar !== false, navTop = H - HOME - 60;
  let y = cy + 32;
  (I.rows || []).forEach((r, ri) => { if (HIT) rowMark(ctx, ri, y);
    if (y > H - 20) return;
    const ac = 44, ay = y + 34, ring = r.ring || 'none';
    if (ring !== 'none') { ctx.strokeStyle = ring === 'story' ? gradRing(ac, ay, 32) : line; ctx.lineWidth = ring === 'story' ? 2.6 : 1.6; ctx.beginPath(); ctx.arc(ac, ay, 31.5, 0, 7); ctx.stroke(); }
    avatar(ctx, { name: r.name, avatar: r.avatar, color: COLORS[(r.name || '').length % COLORS.length] }, ac - 27, ay - 27, 54);
    if (r.online) { ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(ac + 20, ay + 20, 9, 0, 7); ctx.fill(); ctx.fillStyle = '#1CD14F'; ctx.beginPath(); ctx.arc(ac + 20, ay + 20, 6.5, 0, 7); ctx.fill(); }
    const u = !!r.unread, nf = `${u ? 600 : 400} 17px ${FONT}`, tf = `${u ? 600 : 400} 16px ${FONT}`;
    txt(ctx, fit(nf, r.name, W - 140), 88, ay - 11, nf, fg);
    const tt = fit(tf, r.text, W - 170), tw = measure(tf, tt);
    txt(ctx, tt, 88, ay + 12, tf, u ? fg : grey);
    if ((r.time || '').trim()) txt(ctx, ` · ${r.time}`, 88 + tw, ay + 12, `16px ${FONT}`, grey);
    if (u) { ctx.fillStyle = '#3B5BFF'; ctx.beginPath(); ctx.arc(W - 20, ay, 5, 0, 7); ctx.fill(); }
    y += 71;
  });
  if (nav) drawIGTabBar(ctx, d, fg, field, navTop, 2, I.me, I.handle);
  homeInd(ctx, s, fg);
}
function drawMsgrInbox(ctx, s) {
  const I = X(s), d = s.dark, fg = d ? '#E4E6EB' : '#050505', grey = d ? '#B0B3B8' : '#65676B', bg = d ? '#000' : '#fff', field = d ? '#242526' : '#F0F2F5', blue = '#0866FF';
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H); statusBar(ctx, s, fg);
  const top = SB, hy = top + 37;
  stroke(ctx, [[29, hy - 10], [19, hy], [29, hy + 10]], fg, 2.4);
  txt(ctx, 'Chats', 45, hy + 1, `700 31px ${FONT}`, fg);
  ctx.save(); ctx.translate(322, hy); ctx.strokeStyle = fg; ctx.lineWidth = 2.1; ctx.lineJoin = 'round'; ctx.beginPath();
  for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2 - Math.PI / 16, r = i % 2 ? 8.6 : 11.4; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, 3.6, 0, 7); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.strokeStyle = fg; ctx.lineWidth = 2.1; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; const cx0 = 366, cy0 = hy;
  ctx.beginPath(); ctx.moveTo(cx0 - 1, cy0 - 10); ctx.lineTo(cx0 - 6, cy0 - 10); ctx.arcTo(cx0 - 11, cy0 - 10, cx0 - 11, cy0 + 10, 4.5); ctx.arcTo(cx0 - 11, cy0 + 10, cx0 + 10, cy0 + 10, 4.5); ctx.arcTo(cx0 + 10, cy0 + 10, cx0 + 10, cy0 - 10, 4.5); ctx.lineTo(cx0 + 10, cy0 + 1); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx0 - 4, cy0 + 4); ctx.lineTo(cx0 - 3, cy0 - 0.5); ctx.lineTo(cx0 + 8, cy0 - 11.5); ctx.lineTo(cx0 + 12, cy0 - 7.5); ctx.lineTo(cx0 + 1, cy0 + 3.5); ctx.closePath(); ctx.stroke(); ctx.restore();
  // search + Meta AI mark
  const sy = top + 63; ctx.fillStyle = field; rr(ctx, 16, sy, 326, 34, 17); ctx.fill();
  ctx.strokeStyle = grey; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(37, sy + 16, 7.5, 0, 7); ctx.stroke(); stroke(ctx, [[42.5, sy + 21.5], [47, sy + 26]], grey, 2);
  txt(ctx, 'Search', 55, sy + 17, `17px ${FONT}`, grey);
  for (let i = 0; i < 7; i++) { const a = (i / 7) * Math.PI * 2 - Math.PI / 2, px = 362 + Math.cos(a) * 7.2, py = sy + 17 + Math.sin(a) * 7.2; const g = ctx.createLinearGradient(354, sy + 9, 370, sy + 25); g.addColorStop(0, '#2F7CFF'); g.addColorStop(0.5, '#9B3BF2'); g.addColorStop(1, '#E83BCB'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(px, py, 3.6, 4.6, a + Math.PI / 2, 0, 7); ctx.fill(); }
  // notes row
  const ny = top + 182, ar = 36;
  const ppl = [{ me: true, name: 'Your note', avatar: I.me }, ...(I.notes || [])];
  ppl.forEach((n, i) => { const cx = 45 + i * 88; if (cx - ar > W) return;
    avatar(ctx, { name: n.me ? 'Me' : n.name, avatar: n.avatar, color: n.me ? '#A1A1AA' : COLORS[(n.name || '').length % COLORS.length] }, cx - ar, ny - ar, ar * 2);
    if (n.online) { ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(cx + 25.5, ny + 25.5, 8.6, 0, 7); ctx.fill(); ctx.fillStyle = '#31A24C'; ctx.beginPath(); ctx.arc(cx + 25.5, ny + 25.5, 6.2, 0, 7); ctx.fill(); }
    txt(ctx, fit(`15px ${FONT}`, n.name || '', 84), cx, ny + 50, `15px ${FONT}`, n.me ? grey : fg, 'center'); });
  if ((I.myNote || '').trim()) { const nf = `14px ${FONT}`, t = fit(nf, I.myNote, 120), w = measure(nf, t) + 26, bx = 8, by = ny - 67;
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.14)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 1; ctx.fillStyle = d ? '#3A3B3C' : '#fff'; rr(ctx, bx, by, w, 28, 14); ctx.fill(); ctx.beginPath(); ctx.arc(bx + 28, by + 31, 3.5, 0, 7); ctx.fill(); ctx.restore();
    txt(ctx, t, bx + w / 2, by + 14.5, nf, grey, 'center'); }
  // tabs
  const ty = top + 277, tf = `600 17px ${FONT}`; ctx.fillStyle = d ? '#1D3A5E' : '#EBF5FF'; rr(ctx, 16, ty - 17, 60, 34, 17); ctx.fill();
  txt(ctx, 'Inbox', 46, ty + 0.5, tf, d ? '#4599FF' : '#0064D1', 'center');
  let tx = 97; ['Unread', 'Communities', 'General', 'Requests'].forEach((t) => { if (tx < W) txt(ctx, t, tx, ty + 0.5, tf, fg); tx += measure(tf, t) + 25; });
  // rows
  let y = top + 336;
  (I.rows || []).forEach((r, ri) => { if (HIT) rowMark(ctx, ri, y - 37); if (y > H + 30) return;
    const c = COLORS[(r.name || '').length % COLORS.length];
    if (r.group) { avatar(ctx, { name: r.name.split(',')[1] || r.name, avatar: r.avatar2, color: COLORS[(r.name.length + 3) % COLORS.length] }, 58 + 9.6 - 18, y - 6 - 18, 36);
      ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(47.5, y + 12.5, 20.5, 0, 7); ctx.fill(); avatar(ctx, { name: r.name, avatar: r.avatar, color: c }, 47.5 - 18, y + 12.5 - 18, 36); }
    else avatar(ctx, { name: r.name, avatar: r.avatar, color: c }, 58 - 29.5, y - 29.5, 59);
    if (r.online && !r.group) { ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(79, y + 21, 8.6, 0, 7); ctx.fill(); ctx.fillStyle = '#31A24C'; ctx.beginPath(); ctx.arc(79, y + 21, 6.2, 0, 7); ctx.fill(); }
    const u = !!r.unread, nf = `${u ? 600 : 400} 18px ${FONT}`, mf = `${u ? 600 : 400} 16px ${FONT}`, rightPad = (u || r.seen) ? 44 : 20;
    txt(ctx, fit(nf, r.name, W - 100 - rightPad), 100, y - 9, nf, fg);
    const tm = (r.time || '').trim() ? ` · ${r.time}` : '', tmw = measure(`16px ${FONT}`, tm), msg = fit(mf, r.text, Math.max(40, W - 100 - rightPad - tmw)), mw = measure(mf, msg);
    txt(ctx, msg, 100, y + 13, mf, u ? fg : grey); txt(ctx, tm, 100 + mw, y + 13, `16px ${FONT}`, grey);
    if (u) { ctx.fillStyle = blue; ctx.beginPath(); ctx.arc(W - 25, y, 6, 0, 7); ctx.fill(); }
    else if (r.seen) avatar(ctx, { name: r.name, avatar: r.avatar, color: c }, W - 32, y - 7, 14);
    y += 75.5; });
  homeInd(ctx, s, fg);
}
function drawIMsgInbox(ctx, s) {
  const I = X(s), d = s.dark, fg = d ? '#fff' : '#000', grey = d ? '#98989F' : '#8A8A8E', bg = d ? '#000' : '#fff', pill = d ? '#262628' : '#F2F2F7', sep = d ? '#38383A' : '#C6C6C8', blue = d ? '#0A84FF' : '#007AFF';
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H); statusBar(ctx, s, fg);
  const top = SB;
  const glass = (fn) => { ctx.save(); ctx.shadowColor = d ? 'rgba(0,0,0,.5)' : 'rgba(0,0,0,.12)'; ctx.shadowBlur = 10; ctx.fillStyle = pill; fn(); ctx.fill(); ctx.restore(); ctx.strokeStyle = d ? 'rgba(255,255,255,.08)' : 'rgba(0,0,0,.06)'; ctx.lineWidth = 1; fn(); ctx.stroke(); };
  glass(() => rr(ctx, 16, top + 12, 61, 42, 21)); txt(ctx, 'Edit', 46.5, top + 33.5, `17px ${FONT}`, fg, 'center');
  glass(() => { ctx.beginPath(); ctx.arc(352, top + 33, 22, 0, 7); });
  [[10, -5.3], [7.5, 0], [4.2, 5.3]].forEach(([hw, dy]) => stroke(ctx, [[352 - hw, top + 33 + dy], [352 + hw, top + 33 + dy]], fg, 2));
  txt(ctx, 'Messages', 17, top + 89, `700 34px ${FONT}`, fg);
  let y = top + 162; const pf = `16px ${FONT}`;
  (I.rows || []).forEach((r, ri) => { if (HIT) rowMark(ctx, ri, y - 45.5); if (y > H + 40) return;
    if (r.unread) { ctx.fillStyle = blue; ctx.beginPath(); ctx.arc(13, y, 5.8, 0, 7); ctx.fill(); }
    const im = getImg(r.avatar);
    if (im) avatar(ctx, r, 26, y - 22, 44);
    else if (r.kind === 'business') {
      const g = ctx.createLinearGradient(0, y - 22, 0, y + 22); g.addColorStop(0, d ? '#4B4A61' : '#A9ABB8'); g.addColorStop(1, d ? '#33324A' : '#868898'); ctx.fillStyle = g; rr(ctx, 26, y - 22, 44, 44, 12); ctx.fill();
      ctx.fillStyle = '#fff'; rr(ctx, 37, y - 11, 13, 23, 1.5); ctx.fill(); rr(ctx, 51.5, y - 4, 8.5, 16, 1.5); ctx.fill();
      ctx.fillStyle = d ? '#3B3A52' : '#9799A8'; for (let cI = 0; cI < 3; cI++) for (let rI = 0; rI < 5; rI++) ctx.fillRect(39 + cI * 3.7, y - 8.5 + rI * 4, 2, 2.4); for (let cI = 0; cI < 2; cI++) for (let rI = 0; rI < 3; rI++) ctx.fillRect(53 + cI * 3.4, y - 1.5 + rI * 4, 1.9, 2.4);
    } else {
      const g = ctx.createLinearGradient(0, y - 22, 0, y + 22); g.addColorStop(0, d ? '#5E5D73' : '#A5A8B5'); g.addColorStop(1, d ? '#3B3A4E' : '#858897'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(48, y, 22, 0, 7); ctx.fill();
      const ini = [...String(r.name || '?').trim()][0] || '?'; txt(ctx, ini.toUpperCase(), 48, y + 1, `600 20px ${FONT}`, '#fff', 'center'); }
    const tw = measure(pf, r.time || '');
    txt(ctx, fit(`600 17px ${FONT}`, r.name || '', W - 83 - tw - 46), 83, y - 23, `600 17px ${FONT}`, fg);
    txt(ctx, r.time || '', W - 37, y - 23, pf, grey, 'right');
    stroke(ctx, [[W - 22, y - 29], [W - 17, y - 23], [W - 22, y - 17]], d ? '#5A5A5E' : '#C4C4C7', 2);
    lns(pf, r.text, W - 83 - 16, 2).forEach((l, i) => txt(ctx, l, 83, y + i * 21.6, pf, grey));
    ctx.fillStyle = sep; ctx.fillRect(83, y + 46, W - 83 - 16, d ? 1 : 0.6);
    y += 91.5; });
  if (I.searchBar !== false) {
    const by = H - 75, g = ctx.createLinearGradient(0, by - 50, 0, H); g.addColorStop(0, d ? 'rgba(0,0,0,0)' : 'rgba(255,255,255,0)'); g.addColorStop(0.5, d ? 'rgba(0,0,0,.75)' : 'rgba(255,255,255,.8)'); g.addColorStop(1, d ? 'rgba(0,0,0,.9)' : 'rgba(255,255,255,.95)'); ctx.fillStyle = g; ctx.fillRect(0, by - 50, W, H - by + 50);
    glass(() => rr(ctx, 28, by, 274, 48, 24));
    ctx.strokeStyle = fg; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(48, by + 23, 7.5, 0, 7); ctx.stroke(); stroke(ctx, [[53.5, by + 28.5], [58, by + 33]], fg, 2.2);
    txt(ctx, 'Search', 69, by + 24, `17px ${FONT}`, grey);
    const mx = 279, my = by + 24; ctx.strokeStyle = fg; ctx.lineWidth = 1.8; rr(ctx, mx - 3.5, my - 10, 7, 13, 3.5); ctx.stroke(); ctx.beginPath(); ctx.arc(mx, my - 1, 7, 0.15, Math.PI - 0.15); ctx.stroke(); stroke(ctx, [[mx, my + 6], [mx, my + 10]], fg, 1.8);
    glass(() => { ctx.beginPath(); ctx.arc(338, by + 24, 24, 0, 7); });
    ctx.save(); ctx.strokeStyle = fg; ctx.lineWidth = 2; ctx.lineJoin = 'round'; const cx0 = 338, cy0 = by + 24;
    ctx.beginPath(); ctx.moveTo(cx0 - 1, cy0 - 9); ctx.lineTo(cx0 - 5, cy0 - 9); ctx.arcTo(cx0 - 9.5, cy0 - 9, cx0 - 9.5, cy0 + 9, 4); ctx.arcTo(cx0 - 9.5, cy0 + 9, cx0 + 9, cy0 + 9, 4); ctx.arcTo(cx0 + 9, cy0 + 9, cx0 + 9, cy0 - 9, 4); ctx.lineTo(cx0 + 9, cy0 + 1); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx0 - 3.5, cy0 + 3.5); ctx.lineTo(cx0 - 2.5, cy0 - 0.5); ctx.lineTo(cx0 + 7.5, cy0 - 10.5); ctx.lineTo(cx0 + 11, cy0 - 7); ctx.lineTo(cx0 + 1, cy0 + 3); ctx.closePath(); ctx.stroke(); ctx.restore();
  }
  homeInd(ctx, s, fg);
}
function snapGlyph(ctx, x, y, kind, state, size = 1) {
  const col = (SNAPK[kind] || SNAPK.photo)[1], mine = state === 'delivered' || state === 'opened', fill = state === 'new' || state === 'delivered';
  ctx.save(); ctx.translate(x, y); ctx.scale(size, size); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (state === 'screenshot') { [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b]) => stroke(ctx, [[a * 6.5, b * 2.5], [a * 6.5, b * 6.5], [a * 2.5, b * 6.5]], col, 2)); }
  else if (state === 'replayed') { ctx.beginPath(); ctx.arc(0, 0, 6.5, -0.4 * Math.PI, 1.55 * Math.PI); ctx.stroke(); }
  else if (state === 'chat') { ctx.strokeStyle = '#9A9AA0'; rr(ctx, -7, -6, 14, 11, 3.5); ctx.stroke(); }
  else if (mine) { ctx.beginPath(); ctx.moveTo(-6.5, -7); ctx.lineTo(7, 0); ctx.lineTo(-6.5, 7); ctx.lineTo(-3.5, 0); ctx.closePath(); fill ? ctx.fill() : ctx.stroke(); }
  else { rr(ctx, -6.5, -6.5, 13, 13, 2.5); fill ? ctx.fill() : ctx.stroke(); }
  ctx.restore();
}
function drawSnapInbox(ctx, s) {
  const I = X(s), d = s.dark, fg = d ? '#FFFFFF' : '#16191C', grey = d ? '#9A9AA0' : '#7B7E84', bg = d ? '#121212' : '#FFFFFF', soft = d ? '#2A2A2D' : '#F0F1F3', sep = d ? '#262628' : '#EDEDEF';
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H); statusBar(ctx, s, fg);
  const top = SB, hy = top + 28;
  // top bar: you, search, title, add friend, new chat
  avatar(ctx, { name: 'Me', avatar: I.me || (toonActive(s) ? '' : s.meAvatar), color: '#FFD400' }, 14, hy - 19, 38);
  ctx.fillStyle = soft; ctx.beginPath(); ctx.arc(76, hy, 19, 0, 7); ctx.fill();
  ctx.strokeStyle = fg; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(74.5, hy - 1.5, 6.5, 0, 7); ctx.stroke(); stroke(ctx, [[79.3, hy + 3.3], [83.5, hy + 7.5]], fg, 2.2);
  txt(ctx, 'Chat', W / 2, hy + 1, `700 21px ${FONT}`, fg, 'center');
  ctx.fillStyle = soft; ctx.beginPath(); ctx.arc(W - 70, hy, 19, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(W - 28, hy, 19, 0, 7); ctx.fill();
  IX.user(ctx, W - 73, hy + 1, fg); stroke(ctx, [[W - 62, hy - 6], [W - 62, hy + 2]], fg, 2); stroke(ctx, [[W - 66, hy - 2], [W - 58, hy - 2]], fg, 2);
  ctx.save(); ctx.strokeStyle = fg; ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(W - 27, hy - 9); ctx.lineTo(W - 35, hy - 9); ctx.quadraticCurveTo(W - 37, hy - 9, W - 37, hy - 7); ctx.lineTo(W - 37, hy + 7); ctx.quadraticCurveTo(W - 37, hy + 9, W - 35, hy + 9); ctx.lineTo(W - 21, hy + 9); ctx.quadraticCurveTo(W - 19, hy + 9, W - 19, hy + 7); ctx.lineTo(W - 19, hy + 0); ctx.stroke();
  stroke(ctx, [[W - 30, hy + 2], [W - 18.5, hy - 9.5]], fg, 2); ctx.restore();
  let y = top + 62;
  if (I.chips !== false) {
    let x = 14; ['All', 'Unread', 'Stories', 'Groups'].forEach((t, i) => { const f = `600 14px ${FONT}`, w = measure(f, t) + 26; ctx.fillStyle = i === 0 ? fg : soft; rr(ctx, x, y, w, 32, 16); ctx.fill(); txt(ctx, t, x + w / 2, y + 16.5, f, i === 0 ? bg : fg, 'center'); x += w + 8; });
    y += 44;
  }
  const navTop = H - HOME - 52;
  ctx.save(); ctx.beginPath(); ctx.rect(0, y, W, navTop - y); ctx.clip();
  (I.rows || []).forEach((r, ri) => { if (HIT) rowMark(ctx, ri, y); if (y > navTop + 10) return;
    const cy = y + 36, ring = r.story === 'new' ? ['#A05DCD', '#0FADFF'] : r.story === 'seen' ? [d ? '#4A4A4E' : '#D3D4D8'] : null;
    if (ring) { const g = ctx.createLinearGradient(14, cy - 28, 70, cy + 28); g.addColorStop(0, ring[0]); g.addColorStop(1, ring[1] || ring[0]); ctx.strokeStyle = g; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(42, cy, 27, 0, 7); ctx.stroke(); }
    avatar(ctx, { name: r.name, avatar: r.avatar, color: ['#F59E0B', '#0EA5E9', '#A855F7', '#EF4444', '#10B981', '#6366F1'][[...String(r.name || '?')].reduce((a, ch) => a + ch.charCodeAt(0), 0) % 6] }, 20, cy - 22, 44);
    const nf = `600 16.5px ${FONT}`; txt(ctx, fit(nf, r.name || '', W - 140), 78, cy - 10, nf, fg);
    const st8 = r.state || 'opened', kind = r.kind || 'photo', isNew = st8 === 'new', col = (SNAPK[kind] || SNAPK.photo)[1];
    const label = st8 === 'new' ? (kind === 'chat' ? 'New Chat' : 'New Snap') : st8 === 'chat' ? 'Tap to chat' : (SNAPS[st8] || 'Opened');
    let x = 78; snapGlyph(ctx, x + 7, cy + 11, kind, st8, 0.92); x += 20;
    const lf = isNew ? `700 13.5px ${FONT}` : `13.5px ${FONT}`; txt(ctx, label, x, cy + 11.5, lf, isNew ? col : grey); x += measure(lf, label);
    const tail = [r.time].filter(Boolean).join(''); if (tail) { const tf = `13.5px ${FONT}`; txt(ctx, ' · ' + tail, x, cy + 11.5, tf, grey); x += measure(tf, ' · ' + tail); }
    const sk = String(r.streak || '').trim(); if (sk) { const sf = `600 13.5px ${FONT}`; txt(ctx, ' · ', x, cy + 11.5, `13.5px ${FONT}`, grey); x += measure(`13.5px ${FONT}`, ' · '); txt(ctx, sk, x, cy + 11.5, sf, fg); x += measure(sf, sk) + 1; txt(ctx, '🔥', x, cy + 10.5, `13px ${FONT}`, '#000'); x += 17; if (r.streakEnd) txt(ctx, '⌛', x, cy + 10.5, `12px ${FONT}`, '#000'); }
    // camera / reply at the right
    const ix = W - 32; ctx.strokeStyle = grey; ctx.lineWidth = 1.8; rr(ctx, ix - 10, cy - 7, 20, 15, 4); ctx.stroke(); ctx.beginPath(); ctx.arc(ix, cy + 0.5, 3.8, 0, 7); ctx.stroke(); rr(ctx, ix - 4, cy - 10, 8, 3.5, 1.2); ctx.stroke();
    ctx.fillStyle = sep; ctx.fillRect(78, y + 71.5, W - 78, 0.8);
    y += 72; });
  ctx.restore();
  // bottom navigation (our own glyphs)
  ctx.fillStyle = bg; ctx.fillRect(0, navTop, W, H - navTop); ctx.fillStyle = sep; ctx.fillRect(0, navTop, W, 0.8);
  const ny = navTop + 26, xs = [39, 117, 195, 273, 351], ink = d ? '#C9C9CE' : '#3C3F44';
  ctx.save(); ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.strokeStyle = ink;
  ctx.beginPath(); ctx.moveTo(xs[0], ny + 10); ctx.bezierCurveTo(xs[0] - 9, ny, xs[0] - 9, ny - 10, xs[0], ny - 10); ctx.bezierCurveTo(xs[0] + 9, ny - 10, xs[0] + 9, ny, xs[0], ny + 10); ctx.stroke(); ctx.beginPath(); ctx.arc(xs[0], ny - 3, 3, 0, 7); ctx.stroke();
  ctx.fillStyle = fg; ctx.beginPath(); ctx.moveTo(xs[1] - 10, ny - 9); ctx.lineTo(xs[1] + 10, ny - 9); ctx.quadraticCurveTo(xs[1] + 12, ny - 9, xs[1] + 12, ny - 7); ctx.lineTo(xs[1] + 12, ny + 4); ctx.quadraticCurveTo(xs[1] + 12, ny + 6, xs[1] + 10, ny + 6); ctx.lineTo(xs[1] - 3, ny + 6); ctx.lineTo(xs[1] - 9, ny + 11); ctx.lineTo(xs[1] - 9, ny + 6); ctx.quadraticCurveTo(xs[1] - 12, ny + 6, xs[1] - 12, ny + 4); ctx.lineTo(xs[1] - 12, ny - 7); ctx.quadraticCurveTo(xs[1] - 12, ny - 9, xs[1] - 10, ny - 9); ctx.fill();
  const unread = (I.rows || []).filter((r) => r.state === 'new').length; if (unread) { ctx.fillStyle = '#F23C57'; ctx.beginPath(); ctx.arc(xs[1] + 13, ny - 10, 8, 0, 7); ctx.fill(); txt(ctx, String(unread), xs[1] + 13, ny - 9.5, `700 10.5px ${FONT}`, '#fff', 'center'); }
  rr(ctx, xs[2] - 11, ny - 7, 22, 16, 4.5); ctx.stroke(); ctx.beginPath(); ctx.arc(xs[2], ny + 1, 4.2, 0, 7); ctx.stroke(); rr(ctx, xs[2] - 4.5, ny - 10.5, 9, 4, 1.5); ctx.stroke();
  ctx.beginPath(); ctx.arc(xs[3] - 3, ny - 4, 4.5, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(xs[3] - 3, ny + 12, 9, 1.2 * Math.PI, 1.8 * Math.PI); ctx.stroke(); ctx.beginPath(); ctx.arc(xs[3] + 6, ny - 6, 3.5, -1.2, 1.9); ctx.stroke();
  rr(ctx, xs[4] - 10, ny - 10, 20, 20, 5); ctx.stroke(); ctx.fillStyle = ink; ctx.beginPath(); ctx.moveTo(xs[4] - 3, ny - 5); ctx.lineTo(xs[4] + 5, ny); ctx.lineTo(xs[4] - 3, ny + 5); ctx.closePath(); ctx.fill();
  ctx.restore();
  homeInd(ctx, s, fg);
}
function drawIGInbox(ctx, s) {
  const I = X(s), d = s.dark, fg = d ? '#F5F5F5' : '#000', grey = d ? '#A8A8A8' : '#737373', bg = d ? '#000' : '#fff', field = d ? '#262626' : '#EFEFEF';
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  statusBar(ctx, s, fg);
  const top = SB;
  const iv = { imsginbox: ['Messages', d ? '#0A84FF' : '#007AFF'], ttinbox: ['Inbox', '#FE2C55'], msgrinbox: ['Chats', '#0866FF'] }[s.platform], acc = iv ? iv[1] : '#0095F6';
  if (iv) txt(ctx, iv[0], 16, top + 26, `800 28px ${FONT}`, fg);
  else { IC.back(ctx, 16, top + 24, fg, 1);
  const hf = `700 22px ${FONT}`, hn = fit(hf, I.handle, 220);
  txt(ctx, hn, 40, top + 24, hf, fg); IX.chevD(ctx, 40 + measure(hf, hn) + 12, top + 25, fg, 0.9); }
  IX.compose(ctx, W - 24, top + 24, fg);
  ctx.fillStyle = field; rr(ctx, 16, top + 50, W - 32, 38, 12); ctx.fill();
  IX.search(ctx, 36, top + 69, grey, 0.85); txt(ctx, 'Search', 52, top + 69, `16px ${FONT}`, grey);
  txt(ctx, iv ? (s.platform === 'imsginbox' ? 'All messages' : 'Recent') : 'Messages', 16, top + 114, `700 16px ${FONT}`, fg);
  txt(ctx, s.platform === 'imsginbox' ? 'Filters' : 'Requests', W - 16, top + 114, `600 15px ${FONT}`, acc, 'right');
  let y = top + 134;
  (I.rows || []).forEach((r, ri) => { if (HIT) rowMark(ctx, ri, y);
    if (y > H - 40) return;
    avatar(ctx, { name: r.name, avatar: r.avatar, color: COLORS[(r.name || '').length % COLORS.length] }, 16, y + 4, 56);
    if (r.online) { ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(64, y + 52, 9, 0, 7); ctx.fill(); ctx.fillStyle = '#1CD14F'; ctx.beginPath(); ctx.arc(64, y + 52, 6.5, 0, 7); ctx.fill(); }
    const u = !!r.unread;
    txt(ctx, fit(`${u ? 600 : 400} 15px ${FONT}`, r.name, W - 160), 84, y + 22, `${u ? 600 : 400} 15px ${FONT}`, fg);
    const tf = `${u ? 600 : 400} 14px ${FONT}`, tt = fit(tf, r.text, W - 200), tw = measure(tf, tt);
    txt(ctx, tt, 84, y + 42, tf, u ? fg : grey);
    if (iv) txt(ctx, r.time || '', W - 16, y + 22, `14px ${FONT}`, grey, 'right'); else txt(ctx, ` · ${r.time || ''}`, 84 + tw, y + 42, `14px ${FONT}`, grey);
    if (u) { ctx.fillStyle = acc; ctx.beginPath(); ctx.arc(iv ? W - 24 : W - 56, iv ? y + 44 : y + 32, 4.5, 0, 7); ctx.fill(); }
    if (!iv) IC.camera(ctx, W - 28, y + 32, grey);
    y += 72;
  });
  homeInd(ctx, s, fg);
}
function drawWAInbox(ctx, s) {
  if (X(s).view === 'updates' || X(s).view === 'communities') return drawWAUpdates(ctx, s);
  const I = X(s), d = s.dark, fg = d ? '#E9EDEF' : '#111B21', grey = d ? '#8696A0' : '#667781', bg = d ? '#0B141A' : '#FFFFFF', green = d ? '#21C063' : '#1DAA61', field = d ? '#1F2C34' : '#F0F2F5', line = d ? '#222D34' : '#E9EDEF';
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  statusBar(ctx, s, fg);
  const top = SB;
  ctx.fillStyle = field; ctx.beginPath(); ctx.arc(30, top + 22, 15, 0, 7); ctx.fill(); IC.dots(ctx, 30, top + 22, fg);
  IC.camera(ctx, W - 74, top + 22, fg);
  ctx.fillStyle = green; ctx.beginPath(); ctx.arc(W - 30, top + 22, 15, 0, 7); ctx.fill(); IC.plus(ctx, W - 30, top + 22, '#fff', 6);
  txt(ctx, 'Chats', 16, top + 70, `700 32px ${FONT}`, fg);
  ctx.fillStyle = field; rr(ctx, 16, top + 96, W - 32, 38, 12); ctx.fill();
  IX.search(ctx, 36, top + 115, grey, 0.85); txt(ctx, 'Search', 52, top + 115, `16px ${FONT}`, grey);
  let x = 16;
  ['All', 'Unread', 'Favourites', 'Groups'].forEach((t, i) => {
    const f = `${i ? 500 : 600} 14px ${FONT}`, w = measure(f, t) + 26;
    ctx.fillStyle = i ? field : (d ? '#103529' : '#D9FDD3'); rr(ctx, x, top + 146, w, 32, 16); ctx.fill();
    txt(ctx, t, x + 13, top + 162, f, i ? grey : (d ? '#D9FDD3' : '#005C4B')); x += w + 8;
  });
  let y = top + 190;
  const tabY = H - 84;
  (I.rows || []).forEach((r, ri) => { if (HIT) rowMark(ctx, ri, y);
    if (y > tabY - 20) return;
    avatar(ctx, { name: r.name, avatar: r.avatar, color: COLORS[(r.name || '').length % COLORS.length] }, 16, y + 12, 52);
    const u = String(r.unread || '').trim();
    txt(ctx, fit(`600 17px ${FONT}`, r.name, W - 190), 82, y + 28, `600 17px ${FONT}`, fg);
    txt(ctx, r.time || '', W - 16, y + 28, `${u ? 600 : 400} 14px ${FONT}`, u ? green : grey, 'right');
    let tx = 82;
    if (r.status) { ticks(ctx, tx + 17, y + 52, r.status, '#53BDEB', grey); tx += 22; }
    txt(ctx, fit(`15px ${FONT}`, r.text, W - tx - 60), tx, y + 52, `15px ${FONT}`, grey);
    if (u) { const bw = Math.max(22, measure(`600 12px ${FONT}`, u) + 12); ctx.fillStyle = green; rr(ctx, W - 16 - bw, y + 41, bw, 22, 11); ctx.fill(); txt(ctx, u, W - 16 - bw / 2, y + 52.5, `600 12px ${FONT}`, d ? '#0B141A' : '#fff', 'center'); }
    ctx.fillStyle = line; ctx.fillRect(82, y + 76, W - 82, 0.8);
    y += 76;
  });
  ctx.fillStyle = d ? '#0B141A' : '#FFFFFF'; ctx.fillRect(0, tabY, W, H - tabY); ctx.fillStyle = line; ctx.fillRect(0, tabY, W, 0.8);
  [['Updates', 'ring'], ['Calls', 'phone'], ['Communities', 'people'], ['Chats', 'chat'], ['Settings', 'gear']].forEach(([t, k], i) => {
    const cx = W / 10 + (i * W) / 5, cy = tabY + 20, on = k === 'chat', c = on ? fg : grey;
    if (on) { ctx.fillStyle = d ? '#103529' : '#D9FDD3'; rr(ctx, cx - 26, cy - 14, 52, 28, 14); ctx.fill(); IC.comment(ctx, cx, cy, fg); }
    else if (k === 'phone') phoneIc(ctx, cx, cy, c, 20); else if (k === 'ring') IX.ring(ctx, cx, cy, c); else if (k === 'gear') IX.gear(ctx, cx, cy, c); else IX.people(ctx, cx, cy, c);
    txt(ctx, t, cx, tabY + 46, `${on ? 600 : 500} 10.5px ${FONT}`, c, 'center');
  });
  homeInd(ctx, s, fg);
}

/* WhatsApp Updates (status + channels) and Communities tabs: our own drawing of the layout */
function waTabs(ctx, s, on, fg, grey, line) {
  const d = s.dark, tabY = H - 84;
  ctx.fillStyle = d ? '#0B141A' : '#FFFFFF'; ctx.fillRect(0, tabY, W, H - tabY); ctx.fillStyle = line; ctx.fillRect(0, tabY, W, 0.8);
  [['Updates', 'ring'], ['Calls', 'phone'], ['Communities', 'people'], ['Chats', 'chat'], ['Settings', 'gear']].forEach(([t, k], i) => {
    const cx = W / 10 + (i * W) / 5, cy = tabY + 20, act = k === on, c = act ? fg : grey;
    if (act) { ctx.fillStyle = d ? '#103529' : '#D9FDD3'; rr(ctx, cx - 26, cy - 14, 52, 28, 14); ctx.fill(); }
    if (k === 'phone') phoneIc(ctx, cx, cy, c, 20); else if (k === 'ring') IX.ring(ctx, cx, cy, c); else if (k === 'gear') IX.gear(ctx, cx, cy, c); else if (k === 'chat') IC.comment(ctx, cx, cy, c); else IX.people(ctx, cx, cy, c);
    txt(ctx, t, cx, tabY + 46, `${act ? 600 : 500} 10.5px ${FONT}`, c, 'center');
  });
  homeInd(ctx, s, fg);
  return tabY;
}
function drawWAUpdates(ctx, s) {
  const I = X(s), d = s.dark, fg = d ? '#E9EDEF' : '#111B21', grey = d ? '#8696A0' : '#667781', green = d ? '#21C063' : '#1DAA61', field = d ? '#1F2C34' : '#F0F2F5', line = d ? '#222D34' : '#E9EDEF', top = SB;
  const col = (n) => COLORS[(n || '').length % COLORS.length];
  ctx.fillStyle = d ? '#0B141A' : '#FFFFFF'; ctx.fillRect(0, 0, W, H); statusBar(ctx, s, fg);
  const comm = I.view === 'communities';
  ctx.fillStyle = field; ctx.beginPath(); ctx.arc(30, top + 22, 15, 0, 7); ctx.fill(); IC.dots(ctx, 30, top + 22, fg);
  if (!comm) { IX.search(ctx, W - 74, top + 22, fg, 1); IC.camera(ctx, W - 30, top + 22, fg); }
  txt(ctx, comm ? 'Communities' : 'Updates', 16, top + 70, `700 32px ${FONT}`, fg);
  let y = top + 100;
  const tabY = H - 84, badge = (u, x, yy) => { const bw = Math.max(22, measure(`600 12px ${FONT}`, u) + 12); ctx.fillStyle = green; rr(ctx, x - bw, yy - 11, bw, 22, 11); ctx.fill(); txt(ctx, u, x - bw / 2, yy + 0.5, `600 12px ${FONT}`, d ? '#0B141A' : '#fff', 'center'); };
  if (!comm) {
    txt(ctx, 'Status', 16, y + 10, `700 20px ${FONT}`, fg); y += 30;
    const ppl = [{ name: 'Add status', me: true }, ...((X(s, 'wainbox').rows || []).slice(0, 4))];
    ppl.forEach((p, i) => { const x = 16 + i * 92; if (x > W - 60) return;
      pic(ctx, '', x, y, 84, 120, 14, PASTEL[(i + 2) % PASTEL.length]);
      if (p.me) { avatar(ctx, { name: 'Me', avatar: s.meAvatar || '', color: '#8696A0' }, x + 8, y + 8, 34); ctx.fillStyle = green; ctx.beginPath(); ctx.arc(x + 38, y + 38, 9, 0, 7); ctx.fill(); IC.plus(ctx, x + 38, y + 38, '#fff', 4.5); }
      else { ctx.strokeStyle = green; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x + 25, y + 25, 19, 0, 7); ctx.stroke(); avatar(ctx, { name: p.name, avatar: p.avatar, color: col(p.name) }, x + 9, y + 9, 32); }
      txt(ctx, fit(`600 13px ${FONT}`, p.me ? 'Add status' : p.name, 74), x + 8, y + 104, `600 13px ${FONT}`, '#fff');
    });
    y += 140;
    txt(ctx, 'Channels', 16, y + 10, `700 20px ${FONT}`, fg);
    const ex = 'Explore', ew = measure(`600 14px ${FONT}`, ex) + 26; ctx.fillStyle = field; rr(ctx, W - 16 - ew, y - 6, ew, 32, 16); ctx.fill(); txt(ctx, ex, W - 16 - ew / 2, y + 10, `600 14px ${FONT}`, fg, 'center');
    y += 32;
    (I.channels || []).forEach((r, ri) => { if (y > tabY - 80) return;
      avatar(ctx, { name: r.name, avatar: r.avatar, color: col(r.name) }, 16, y + 10, 52);
      const nf = `600 17px ${FONT}`, nm = fit(nf, r.name, W - 200); txt(ctx, nm, 82, y + 26, nf, fg);
      if (r.verified) { const vx = 82 + measure(nf, nm) + 11; ctx.fillStyle = green; ctx.beginPath(); ctx.arc(vx, y + 26, 8, 0, 7); ctx.fill(); stroke(ctx, [[vx - 3.5, y + 26], [vx - 1, y + 28.5], [vx + 3.8, y + 23.5]], '#fff', 1.8); }
      const u = String(r.unread || '').trim(); txt(ctx, r.time || '', W - 16, y + 26, `${u ? 600 : 400} 14px ${FONT}`, u ? green : grey, 'right');
      txt(ctx, fit(`15px ${FONT}`, r.text, W - 82 - 60), 82, y + 50, `15px ${FONT}`, grey); if (u) badge(u, W - 16, y + 50);
      y += 74;
    });
    const sug = String(I.suggest || '').split(',').map((t) => t.trim()).filter(Boolean);
    if (sug.length && y < tabY - 90) { txt(ctx, 'Find channels to follow', 16, y + 14, `600 15px ${FONT}`, grey); y += 34;
      sug.slice(0, 3).forEach((n, i) => { if (y > tabY - 60) return; avatar(ctx, { name: n, avatar: '', color: col(n) }, 16, y, 44); txt(ctx, fit(`600 16px ${FONT}`, n, W - 200), 72, y + 22, `600 16px ${FONT}`, fg); const fw = measure(`600 14px ${FONT}`, 'Follow') + 30; ctx.fillStyle = d ? '#103529' : '#D9FDD3'; rr(ctx, W - 16 - fw, y + 6, fw, 32, 16); ctx.fill(); txt(ctx, 'Follow', W - 16 - fw / 2, y + 22, `600 14px ${FONT}`, d ? '#D9FDD3' : '#005C4B', 'center'); y += 58; }); }
  } else {
    ctx.fillStyle = field; rr(ctx, 16, y + 4, 52, 52, 12); ctx.fill(); IX.people(ctx, 42, y + 30, grey); ctx.fillStyle = green; ctx.beginPath(); ctx.arc(64, y + 52, 10, 0, 7); ctx.fill(); IC.plus(ctx, 64, y + 52, '#fff', 5);
    txt(ctx, 'New community', 84, y + 30, `600 17px ${FONT}`, fg); y += 70;
    (I.comms || []).forEach((cm) => { if (y > tabY - 120) return;
      ctx.fillStyle = d ? '#0B141A' : '#F7F8FA'; ctx.fillRect(0, y, W, 8); y += 16;
      if (cm.avatar) pic(ctx, cm.avatar, 16, y, 52, 52, 12); else { ctx.fillStyle = col(cm.name); rr(ctx, 16, y, 52, 52, 12); ctx.fill(); txt(ctx, (cm.name || '?')[0].toUpperCase(), 42, y + 27, `700 22px ${FONT}`, '#fff', 'center'); }
      txt(ctx, fit(`700 18px ${FONT}`, cm.name, W - 110), 84, y + 27, `700 18px ${FONT}`, fg); y += 64;
      String(cm.groups || '').split('\n').filter(Boolean).forEach((ln, gi) => { if (y > tabY - 64) return; const [gn, msg, tm] = ln.split('|').map((t) => (t || '').trim());
        const ann = gi === 0 && /announce/i.test(gn);
        ctx.fillStyle = ann ? (d ? '#103529' : '#D9FDD3') : field; rr(ctx, 26, y + 6, 40, 40, 10); ctx.fill(); if (ann) IX.bell(ctx, 46, y + 26, d ? '#21C063' : '#1DAA61'); else IX.people(ctx, 46, y + 26, grey);
        txt(ctx, fit(`600 16px ${FONT}`, gn, W - 190), 82, y + 18, `600 16px ${FONT}`, fg); txt(ctx, tm || '', W - 16, y + 18, `13px ${FONT}`, grey, 'right');
        txt(ctx, fit(`14px ${FONT}`, msg || '', W - 82 - 20), 82, y + 39, `14px ${FONT}`, grey); y += 58; });
      txt(ctx, '›  View all', 82, y + 12, `500 15px ${FONT}`, grey); y += 34;
    });
  }
  waTabs(ctx, s, comm ? 'people' : 'ring', fg, grey, line);
}
/* Activity */
function drawActivity(ctx, s) {
  const A = X(s), d = s.dark, fg = d ? '#F5F5F5' : '#000', grey = d ? '#A8A8A8' : '#737373', bg = d ? '#000' : '#fff';
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  statusBar(ctx, s, fg);
  IC.back(ctx, 16, SB + 24, fg, 1);
  const avv = { ttactivity: ['All activity', '#FE2C55'], xactivity: ['Notifications', '#1D9BF0'], fbactivity: ['Notifications', '#0866FF'], threadsactivity: ['Activity', d ? '#F5F5F5' : '#000'] }[s.platform], acc = avv ? avv[1] : '#0095F6';
  txt(ctx, avv ? avv[0] : 'Notifications', 40, SB + 24, `700 21px ${FONT}`, fg);
  let y = SB + 52, sec = null;
  (A.rows || []).forEach((r, i) => {
    if (y > H - 60) return;
    if (r.sec && r.sec !== sec) { sec = r.sec; y += i ? 10 : 4; txt(ctx, sec, 16, y + 12, `700 16px ${FONT}`, fg); y += 30; }
    const right = r.right || 'none', rw = right === 'none' ? 0 : right === 'post' ? 54 : 108;
    const segs = [{ t: r.name + ' ', font: `600 14px ${FONT}`, color: fg }, { t: (r.text || '') + ' ', font: `14px ${FONT}`, color: fg }, { t: r.time || '', font: `14px ${FONT}`, color: grey }];
    const ls = richWrap(segs, W - 72 - 16 - rw).slice(0, 4), h = Math.max(60, ls.length * 18 + 22);
    avatar(ctx, { name: r.name, avatar: r.avatar, color: COLORS[(r.name || '').length % COLORS.length] }, 16, y + h / 2 - 22, 44);
    drawRich(ctx, ls, 72, y + h / 2 - ((ls.length - 1) * 18) / 2, 18);
    if (right === 'post') pic(ctx, r.thumb, W - 60, y + h / 2 - 22, 44, 44, 4, PASTEL[i % PASTEL.length]);
    else if (right === 'follow' || right === 'following') {
      const on = right === 'follow';
      ctx.fillStyle = on ? acc : (d ? '#363636' : '#EFEFEF'); rr(ctx, W - 116, y + h / 2 - 16, 100, 32, s.platform === 'xactivity' || s.platform === 'threadsactivity' ? 16 : 8); ctx.fill();
      txt(ctx, on ? (s.platform === 'ttactivity' ? 'Follow back' : 'Follow') : 'Following', W - 66, y + h / 2 + 0.5, `600 14px ${FONT}`, on ? (s.platform === 'threadsactivity' ? (d ? '#000' : '#fff') : '#fff') : fg, 'center');
    }
    y += h;
  });
  homeInd(ctx, s, fg);
}

/* Feed (TikTok style) — also used for the TikTok post */
function drawTT(ctx, s, F) {
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  const navY = H - 84;
  pic(ctx, F.image, 0, 0, W, navY, 0, ['#0F172A', '#4C1D95', '#BE185D']);
  let g = ctx.createLinearGradient(0, 0, 0, 150); g.addColorStop(0, 'rgba(0,0,0,.4)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 150);
  g = ctx.createLinearGradient(0, navY - 300, 0, navY); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.55)'); ctx.fillStyle = g; ctx.fillRect(0, navY - 300, W, 300);
  statusBar(ctx, s, '#fff');
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 6;
  const ty = SB + 24, fy = F.tab === 'following', fv = s.platform === 'igfeed' ? 'ig' : s.platform === 'fbfeed' ? 'fb' : 'tt';
  if (fv !== 'tt') { txt(ctx, 'Reels', 16, ty, `700 22px ${FONT}`, '#fff'); IC.camera(ctx, W - 26, ty, '#fff'); if (fv === 'fb') IX.search(ctx, W - 66, ty, '#fff'); ctx.restore(); drawReels(ctx, s, F, fv, navY); return; }
  txt(ctx, 'Following', W / 2 - 46, ty, `${fy ? 700 : 600} 17px ${FONT}`, fy ? '#fff' : 'rgba(255,255,255,.7)', 'center');
  txt(ctx, 'For You', W / 2 + 46, ty, `${fy ? 600 : 700} 17px ${FONT}`, fy ? 'rgba(255,255,255,.7)' : '#fff', 'center');
  ctx.fillStyle = '#fff'; rr(ctx, (fy ? W / 2 - 46 : W / 2 + 46) - 14, ty + 15, 28, 3, 1.5); ctx.fill();
  txt(ctx, 'LIVE', 22, ty, `800 13px ${FONT}`, '#fff');
  IX.search(ctx, W - 26, ty, '#fff');
  // right rail
  const rx = W - 34; let ry = navY - 360;
  ctx.restore();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(rx, ry, 25, 0, 7); ctx.fill();
  avatar(ctx, { name: F.name, avatar: F.avatar, color: '#8E4EC6' }, rx - 23, ry - 23, 46);
  ctx.fillStyle = '#FE2C55'; ctx.beginPath(); ctx.arc(rx, ry + 24, 10, 0, 7); ctx.fill(); IC.plus(ctx, rx, ry + 24, '#fff', 4.5);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.3)'; ctx.shadowBlur = 5;
  const cnt = (t, y) => txt(ctx, t || '', rx, y, `600 13px ${FONT}`, '#fff', 'center');
  ry += 76; IC.heart(ctx, rx, ry - 15, 34, '#fff', F.liked ? '#FE2C55' : '#fff'); cnt(F.likes, ry + 30);
  ry += 72; IX.bubbleFill(ctx, rx, ry, '#fff', '#555'); cnt(F.comments, ry + 30);
  ry += 72; ctx.save(); ctx.translate(rx, ry); ctx.scale(1.35, 1.35); IC.bookmark(ctx, 0, 0, '#fff', true); ctx.restore(); cnt(F.saves, ry + 30);
  ry += 72; ctx.save(); ctx.translate(rx, ry); ctx.scale(1.3, 1.3); IX.shareArrow(ctx, 0, 0, '#fff', true); ctx.restore(); cnt(F.shares, ry + 30);
  ctx.restore();
  ry += 66; ctx.fillStyle = '#222'; ctx.beginPath(); ctx.arc(rx, ry, 22, 0, 7); ctx.fill(); avatar(ctx, { name: F.name, avatar: F.avatar, color: '#8E4EC6' }, rx - 12, ry - 12, 24);
  // caption
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.4)'; ctx.shadowBlur = 5;
  const cl = lns(`15px ${FONT}`, F.caption, W - 100, 3);
  let cy = navY - 28 - cl.length * 20 - 26;
  txt(ctx, fit(`700 16px ${FONT}`, F.name, W - 120), 14, cy, `700 16px ${FONT}`, '#fff'); cy += 26;
  para(ctx, cl, 14, cy, 20, `15px ${FONT}`, '#fff');
  IX.music(ctx, 20, navY - 20, '#fff'); txt(ctx, fit(`14px ${FONT}`, F.music, W - 130), 32, navY - 20, `14px ${FONT}`, '#fff');
  ctx.restore();
  // bottom nav
  ctx.fillStyle = '#000'; ctx.fillRect(0, navY, W, H - navY);
  const ny = navY + 22;
  [['Home', 'home'], ['Friends', 'people'], ['', 'plus'], ['Inbox', 'inbox'], ['Profile', 'user']].forEach(([t, k], i) => {
    const cx = W / 10 + (i * W) / 5;
    if (k === 'plus') {
      ctx.fillStyle = '#25F4EE'; rr(ctx, cx - 23, ny - 14, 40, 28, 8); ctx.fill(); ctx.fillStyle = '#FE2C55'; rr(ctx, cx - 17, ny - 14, 40, 28, 8); ctx.fill();
      ctx.fillStyle = '#fff'; rr(ctx, cx - 20, ny - 14, 40, 28, 8); ctx.fill(); IC.plus(ctx, cx, ny, '#000', 7); return;
    }
    const c = i === 0 ? '#fff' : 'rgba(255,255,255,.75)';
    if (k === 'home') IX.home(ctx, cx, ny - 2, c, true); else if (k === 'people') IX.people(ctx, cx, ny - 2, c); else if (k === 'inbox') IC.comment(ctx, cx, ny - 2, c); else IX.user(ctx, cx, ny - 2, c);
    txt(ctx, t, cx, ny + 22, `${i === 0 ? 600 : 500} 10.5px ${FONT}`, c, 'center');
  });
  homeInd(ctx, s, '#fff');
}
const drawFeed = (ctx, s) => drawTT(ctx, s, X(s));
function drawReels(ctx, s, F, fv, navY) {
  const rx = W - 30; let ry = navY - 290;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 5;
  const cnt = (t, y) => txt(ctx, t || '', rx, y, `600 13px ${FONT}`, '#fff', 'center');
  IC.heart(ctx, rx, ry - 14, 28, '#fff', F.liked ? '#FF3040' : null); cnt(F.likes, ry + 26);
  ry += 64; IC.comment(ctx, rx, ry, '#fff'); cnt(F.comments, ry + 26);
  ry += 64; if (fv === 'ig') IC.repost(ctx, rx, ry, '#fff'); else IX.shareArrow(ctx, rx, ry, '#fff');
  cnt(F.shares, ry + 26);
  ry += 64; if (fv === 'ig') { IC.send(ctx, rx, ry, '#fff'); ry += 50; } IC.dots(ctx, rx, ry, '#fff');
  ctx.restore();
  if (fv === 'ig') { ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; rr(ctx, rx - 13, ry + 30, 26, 26, 6); ctx.stroke(); pic(ctx, F.avatar, rx - 11, ry + 32, 22, 22, 5, PASTEL[2]); }
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.4)'; ctx.shadowBlur = 5;
  const cl = lns(`14px ${FONT}`, F.caption, W - 90, 2);
  let cy = navY - 24 - cl.length * 19 - 44;
  avatar(ctx, { name: F.name, avatar: F.avatar, color: '#8E4EC6' }, 14, cy - 16, 32);
  const nf = `600 14px ${FONT}`, nm = fit(nf, F.name, W - 200); txt(ctx, nm, 54, cy, nf, '#fff');
  const fx = 54 + measure(nf, nm) + 10; ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 1; rr(ctx, fx, cy - 13, 62, 26, 8); ctx.stroke(); txt(ctx, 'Follow', fx + 31, cy + 0.5, `600 13px ${FONT}`, '#fff', 'center');
  cy += 28; para(ctx, cl, 14, cy, 19, `14px ${FONT}`, '#fff');
  IX.music(ctx, 20, navY - 20, '#fff'); txt(ctx, fit(`13px ${FONT}`, F.music, W - 130), 32, navY - 20, `13px ${FONT}`, '#fff');
  ctx.restore();
  ctx.fillStyle = '#000'; ctx.fillRect(0, navY, W, H - navY);
  const ny = navY + 24, c0 = '#fff', c1 = 'rgba(255,255,255,.75)';
  const items = fv === 'ig' ? ['home', 'search', 'plus', 'reels', 'user'] : ['home', 'reels', 'people', 'bell', 'menu'];
  items.forEach((k, i) => {
    const cx = W / 10 + (i * W) / 5, c = (fv === 'ig' ? i === 3 : i === 1) ? c0 : c1;
    if (k === 'home') IX.home(ctx, cx, ny, c); else if (k === 'search') IX.search(ctx, cx, ny, c); else if (k === 'plus') IX.plusSq(ctx, cx, ny, c); else if (k === 'reels') IX.reels(ctx, cx, ny, c); else if (k === 'people') IX.people(ctx, cx, ny, c); else if (k === 'bell') IX.bell(ctx, cx, ny, c); else if (k === 'menu') IX.menu(ctx, cx, ny, c); else if (k === 'user') avatar(ctx, { name: F.name, avatar: F.avatar, color: '#8E4EC6' }, cx - 12, ny - 12, 24);
  });
  homeInd(ctx, s, '#fff');
}
const drawTTPost = (ctx, s) => { const P = s.post; drawTT(ctx, s, { image: P.images?.[clamp(P.slide | 0, 0, Math.max(0, (P.images?.length || 1) - 1))], name: P.handle, avatar: P.avatar, caption: P.caption, music: P.music, likes: P.likes, comments: P.comments, saves: P.saves, shares: P.shares, liked: P.liked, tab: 'foryou' }); };

/* Profile */
function drawProfile(ctx, s) {
  const P = X(s), d = s.dark, fg = d ? '#F5F5F5' : '#000', grey = d ? '#A8A8A8' : '#737373', bg = d ? '#000' : '#fff', btn = d ? '#363636' : '#EFEFEF', line = d ? '#262626' : '#DBDBDB';
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  const top = SB, navY = H - HOME - 50;
  let x = 16;
  if (!P.own) { IC.back(ctx, 16, top + 24, fg, 1); x = 42; } else { IX.lock(ctx, 22, top + 24, fg); x = 38; }
  const hf = `700 21px ${FONT}`, hn = fit(hf, P.handle, 220);
  txt(ctx, hn, x, top + 24, hf, fg);
  if (P.verified) IC.badge(ctx, x + measure(hf, hn) + 12, top + 24, 8, '#0095F6');
  if (P.own) { IX.plusSq(ctx, W - 64, top + 24, fg); IX.menu(ctx, W - 24, top + 24, fg); } else { IX.bell(ctx, W - 64, top + 24, fg); IC.dots(ctx, W - 24, top + 24, fg); }
  let y = top + 52;
  avatar(ctx, { name: P.name || P.handle, avatar: P.avatar, color: '#8E4EC6' }, 16, y, 86);
  [[P.posts, 'posts'], [P.followers, 'followers'], [P.following, 'following']].forEach(([n, l], i) => {
    const cx = 128 + 40 + i * ((W - 144) / 3);
    txt(ctx, n || '0', cx, y + 34, `700 17px ${FONT}`, fg, 'center'); txt(ctx, l, cx, y + 55, `14px ${FONT}`, fg, 'center');
  });
  y += 100;
  txt(ctx, fit(`600 14px ${FONT}`, P.name, W - 32), 16, y, `600 14px ${FONT}`, fg); y += 19;
  if (P.category) { txt(ctx, fit(`14px ${FONT}`, P.category, W - 32), 16, y, `14px ${FONT}`, grey); y += 19; }
  y = para(ctx, lns(`14px ${FONT}`, P.bio, W - 32, 4), 16, y, 19, `14px ${FONT}`, fg);
  if (P.link) {
    const lc = d ? '#E0F1FF' : '#00376B';
    ctx.save(); ctx.translate(22, y); ctx.rotate(-0.8); ctx.strokeStyle = lc; ctx.lineWidth = 1.6; rr(ctx, -6, -3, 7.5, 6, 3); ctx.stroke(); rr(ctx, -1.5, -3, 7.5, 6, 3); ctx.stroke(); ctx.restore();
    txt(ctx, fit(`600 14px ${FONT}`, P.link, W - 60), 34, y, `600 14px ${FONT}`, lc); y += 19;
  }
  y += 10;
  const bw = (W - 32 - 40 - 12) / 2;
  const b1 = P.own ? ['Edit profile', btn, fg] : P.followed ? ['Following', btn, fg] : ['Follow', '#0095F6', '#fff'];
  const b2 = P.own ? 'Share profile' : 'Message';
  ctx.fillStyle = b1[1]; rr(ctx, 16, y, bw, 34, 8); ctx.fill(); txt(ctx, b1[0], 16 + bw / 2, y + 17.5, `600 14px ${FONT}`, b1[2], 'center');
  ctx.fillStyle = btn; rr(ctx, 22 + bw, y, bw, 34, 8); ctx.fill(); txt(ctx, b2, 22 + bw * 1.5, y + 17.5, `600 14px ${FONT}`, fg, 'center');
  ctx.fillStyle = btn; rr(ctx, W - 56, y, 40, 34, 8); ctx.fill(); IX.user(ctx, W - 38, y + 17, fg); IC.plus(ctx, W - 27, y + 12, fg, 3);
  y += 50;
  const hl = P.highlights || [];
  [...hl, ...(P.own ? [{ title: 'New', add: true }] : [])].slice(0, 5).forEach((h, i) => {
    const cx = 16 + 32 + i * 80;
    ctx.strokeStyle = line; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(cx, y + 32, 32, 0, 7); ctx.stroke();
    if (h.add) IC.plus(ctx, cx, y + 32, fg, 9);
    else { ctx.save(); ctx.beginPath(); ctx.arc(cx, y + 32, 28, 0, 7); ctx.clip(); pic(ctx, h.img, cx - 28, y + 4, 56, 56, 0, PASTEL[(i + 2) % PASTEL.length]); ctx.restore(); }
    txt(ctx, fit(`12px ${FONT}`, h.title, 72), cx, y + 78, `12px ${FONT}`, fg, 'center');
  });
  if (hl.length || P.own) y += 96;
  [[IX.grid, 0], [IX.reels, 1], [IX.tag, 2]].forEach(([fn, i]) => fn(ctx, W / 6 + (i * W) / 3, y + 22, i ? grey : fg));
  ctx.fillStyle = fg; ctx.fillRect(0, y + 43, W / 3, 1.2); ctx.fillStyle = line; ctx.fillRect(W / 3, y + 43.5, (W * 2) / 3, 0.6);
  y += 45;
  const cw = (W - 2) / 3, ch = cw * 4 / 3, grid = P.grid || [];
  ctx.save(); ctx.beginPath(); ctx.rect(0, y, W, navY - y); ctx.clip();
  for (let i = 0; y + Math.floor(i / 3) * (ch + 1) < navY; i++) {
    pic(ctx, grid.length ? grid[i % grid.length] : '', (i % 3) * (cw + 1), y + Math.floor(i / 3) * (ch + 1), cw, ch, 0, PASTEL[i % PASTEL.length]);
    if (i > 60) break;
  }
  ctx.restore();
  ctx.fillStyle = bg; ctx.fillRect(0, navY, W, H - navY); ctx.fillStyle = line; ctx.fillRect(0, navY, W, 0.6);
  const ny = navY + 25;
  IX.home(ctx, W / 10, ny, fg); IX.search(ctx, W * 3 / 10 + 2, ny, fg, 1.1); IX.plusSq(ctx, W / 2, ny, fg); IX.reels(ctx, W * 7 / 10, ny, fg);
  ctx.strokeStyle = fg; ctx.lineWidth = P.own ? 2 : 0; avatar(ctx, { name: P.name, avatar: P.own ? P.avatar : '', color: '#A1A1AA' }, W * 9 / 10 - 13, ny - 13, 26);
  if (P.own) { ctx.beginPath(); ctx.arc(W * 9 / 10, ny, 14.5, 0, 7); ctx.stroke(); }
  homeInd(ctx, s, fg);
}

/* Posts: YouTube, Facebook, Threads, Reddit, LinkedIn. Each returns its height; draw with ctx = mctx to measure. */
const postImg = (P) => (P.images || [])[clamp(P.slide | 0, 0, Math.max(0, (P.images || []).length - 1))];
function drawYT(ctx, s, H2) {
  const P = s.post, d = s.dark, w = 390, fg = d ? '#F1F1F1' : '#0F0F0F', grey = d ? '#AAAAAA' : '#606060', bg = d ? '#0F0F0F' : '#FFFFFF', field = d ? '#272727' : '#F2F2F2';
  if (H2) { ctx.fillStyle = bg; ctx.fillRect(0, 0, w, H2); }
  const th = 219;
  pic(ctx, postImg(P), 0, 0, w, th, 0, ['#1F2937', '#991B1B']);
  if (!getImg(postImg(P))) { ctx.fillStyle = '#FF0033'; rr(ctx, w / 2 - 34, th / 2 - 24, 68, 48, 14); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(w / 2 - 9, th / 2 - 12); ctx.lineTo(w / 2 + 13, th / 2); ctx.lineTo(w / 2 - 9, th / 2 + 12); ctx.closePath(); ctx.fill(); }
  if (P.duration) { const df = `600 12px ${FONT}`, dw = measure(df, P.duration) + 10; ctx.fillStyle = 'rgba(0,0,0,.8)'; rr(ctx, w - 8 - dw, th - 26, dw, 19, 4); ctx.fill(); txt(ctx, P.duration, w - 8 - dw / 2, th - 16, df, '#fff', 'center'); }
  ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(0, th - 3, w, 3); ctx.fillStyle = '#FF0033'; ctx.fillRect(0, th - 3, w * 0.36, 3);
  let y = th + 14;
  const tl = lns(`600 18px ${FONT}`, P.title, w - 32, 3);
  y = para(ctx, tl, 16, y + 12, 24, `600 18px ${FONT}`, fg) - 4;
  const meta = `${P.views || '0'} views  ${P.time || ''}`, mf = `12.5px ${FONT}`;
  txt(ctx, meta, 16, y + 10, mf, grey); txt(ctx, '...more', 16 + measure(mf, meta) + 8, y + 10, `600 12.5px ${FONT}`, fg);
  y += 30;
  avatar(ctx, { name: P.name, avatar: P.avatar, color: '#8E4EC6' }, 16, y, 36);
  const nf = `600 15px ${FONT}`, nm = fit(nf, P.name, 150); txt(ctx, nm, 60, y + 18, nf, fg);
  let nx = 60 + measure(nf, nm) + 6;
  if (P.verified) { ctx.fillStyle = grey; ctx.beginPath(); ctx.arc(nx + 6, y + 18, 6, 0, 7); ctx.fill(); stroke(ctx, [[nx + 3.3, y + 18], [nx + 5.3, y + 20], [nx + 8.8, y + 16]], bg, 1.4); nx += 16; }
  txt(ctx, fit(`13px ${FONT}`, P.subs || '', w - nx - 120), nx + 2, y + 18.5, `13px ${FONT}`, grey);
  ctx.fillStyle = P.saved ? field : fg; rr(ctx, w - 112, y, 96, 36, 18); ctx.fill(); txt(ctx, P.saved ? 'Subscribed' : 'Subscribe', w - 64, y + 18.5, `600 14px ${FONT}`, P.saved ? fg : bg, 'center');
  y += 52;
  let x = 16; const pf = `600 14px ${FONT}`;
  const pill = (wd, fn) => { ctx.fillStyle = field; rr(ctx, x, y, wd, 36, 18); ctx.fill(); fn(x); x += wd + 8; };
  const lw = measure(pf, P.likes || '0') + 82;
  pill(lw, (px) => { thumb(ctx, px + 22, y + 18, fg); txt(ctx, P.likes || '0', px + 38, y + 18.5, pf, fg); ctx.fillStyle = d ? '#4D4D4D' : '#D9D9D9'; ctx.fillRect(px + lw - 44, y + 9, 1, 18); thumb(ctx, px + lw - 22, y + 19, fg, true); });
  [['Share', (px) => IX.shareArrow(ctx, px + 22, y + 18, fg)], ['Remix', (px) => { ctx.strokeStyle = fg; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(px + 22, y + 18, 7, 0, 7); ctx.stroke(); }], ['Download', (px) => { stroke(ctx, [[px + 22, y + 10], [px + 22, y + 22]], fg, 1.8); stroke(ctx, [[px + 17, y + 18], [px + 22, y + 23], [px + 27, y + 18]], fg, 1.8); stroke(ctx, [[px + 15, y + 27], [px + 29, y + 27]], fg, 1.8); }]].forEach(([t, ic]) => {
    if (x > w) return; const pw = measure(pf, t) + 52; pill(pw, (px) => { ic(px); txt(ctx, t, px + 38, y + 18.5, pf, fg); });
  });
  y += 50;
  ctx.fillStyle = field; rr(ctx, 16, y, w - 32, 84, 12); ctx.fill();
  txt(ctx, 'Comments', 28, y + 22, `600 15px ${FONT}`, fg); txt(ctx, P.comments || '', 28 + measure(`600 15px ${FONT}`, 'Comments') + 8, y + 22, `13px ${FONT}`, grey);
  avatar(ctx, { name: 'Viewer', avatar: '', color: '#12A594' }, 28, y + 42, 26);
  para(ctx, lns(`13.5px ${FONT}`, P.topComment, w - 110, 2), 64, y + 55 - (lns(`13.5px ${FONT}`, P.topComment, w - 110, 2).length - 1) * 9, 18, `13.5px ${FONT}`, fg);
  y += 84 + 16;
  return y;
}
function drawFB(ctx, s, H2) {
  const P = s.post, d = s.dark, w = 500, fg = d ? '#E4E6EB' : '#050505', grey = d ? '#B0B3B8' : '#65676B', bg = d ? '#242526' : '#FFFFFF', line = d ? '#3E4042' : '#CED0D4';
  if (H2) { ctx.fillStyle = bg; ctx.fillRect(0, 0, w, H2); }
  avatar(ctx, { name: P.name, avatar: P.avatar, color: '#0866FF' }, 12, 12, 40);
  const nf = `600 15px ${FONT}`, nm = fit(nf, P.name, w - 180); txt(ctx, nm, 62, 24, nf, fg);
  if (P.verified) IC.badge(ctx, 62 + measure(nf, nm) + 10, 24, 7, '#0866FF');
  const tm = `${P.time || ''} · `; txt(ctx, tm, 62, 43, `13px ${FONT}`, grey); IX.globe(ctx, 62 + measure(`13px ${FONT}`, tm) + 6, 43, grey, 5.5);
  IC.dots(ctx, w - 56, 26, grey); stroke(ctx, [[w - 28, 20], [w - 16, 32]], grey, 2); stroke(ctx, [[w - 16, 20], [w - 28, 32]], grey, 2);
  let y = 62;
  const tl = lns(`15px ${FONT}`, P.text, w - 24);
  y = para(ctx, tl, 12, y + 10, 20, `15px ${FONT}`, fg) + 2;
  const src = postImg(P);
  if ((P.images || []).length) { const ih = imgH(src, w, 240, 600, 360); y += 4; pic(ctx, src, 0, y, w, ih, 0); y += ih; }
  y += 6;
  reactDot(ctx, 22, y + 16, 9, 'like', bg); reactDot(ctx, 39, y + 16, 9, 'love', bg);
  txt(ctx, P.reactions || '', 56, y + 16, `15px ${FONT}`, grey);
  txt(ctx, [P.comments && `${P.comments} comments`, P.shares && `${P.shares} shares`].filter(Boolean).join('   '), w - 12, y + 16, `15px ${FONT}`, grey, 'right');
  y += 34; ctx.fillStyle = line; ctx.fillRect(12, y, w - 24, 1); y += 1;
  const ay = y + 22, cols = [w / 6, w / 2, (w * 5) / 6], lc = P.liked ? '#0866FF' : grey;
  thumb(ctx, cols[0] - 30, ay, lc); txt(ctx, 'Like', cols[0] - 14, ay, `600 15px ${FONT}`, lc);
  IC.comment(ctx, cols[1] - 40, ay, grey); txt(ctx, 'Comment', cols[1] - 22, ay, `600 15px ${FONT}`, grey);
  IX.shareArrow(ctx, cols[2] - 32, ay, grey); txt(ctx, 'Share', cols[2] - 14, ay, `600 15px ${FONT}`, grey);
  return y + 44;
}
function drawThreads(ctx, s, H2) {
  const P = s.post, d = s.dark, w = 500, fg = d ? '#F3F5F7' : '#000000', grey = d ? '#777777' : '#999999', bg = d ? '#101010' : '#FFFFFF', line = d ? '#333638' : '#E5E5E5';
  if (H2) { ctx.fillStyle = bg; ctx.fillRect(0, 0, w, H2); }
  avatar(ctx, { name: P.name, avatar: P.avatar, color: '#8E4EC6' }, 16, 16, 36);
  const nf = `600 15px ${FONT}`, hn = fit(nf, P.handle, w - 200); txt(ctx, hn, 64, 26, nf, fg);
  let nx = 64 + measure(nf, hn) + 6;
  if (P.verified) { IC.badge(ctx, nx + 7, 26, 7, '#0095F6'); nx += 18; }
  txt(ctx, P.ttime || '2h', nx + 2, 26, `15px ${FONT}`, grey);
  IC.dots(ctx, w - 24, 26, fg);
  let y = 38;
  y = para(ctx, lns(`15px ${FONT}`, P.text, w - 80), 64, y + 10, 21, `15px ${FONT}`, fg);
  if ((P.images || []).length) { const src = postImg(P), ih = imgH(src, w - 80, 200, 520, 320); y += 6; pic(ctx, src, 64, y, w - 80, ih, 8); ctx.strokeStyle = line; ctx.lineWidth = 1; rr(ctx, 64.5, y + 0.5, w - 81, ih - 1, 8); ctx.stroke(); y += ih; }
  y += 22;
  let x = 64; const cf = `14px ${FONT}`;
  [[(xx) => IC.heart(ctx, xx + 9, y - 9, 19, fg, P.liked ? '#FF3040' : null), P.likes], [(xx) => IC.comment(ctx, xx + 10, y, fg), P.comments], [(xx) => IC.repost(ctx, xx + 10, y, fg), P.reposts], [(xx) => IC.send(ctx, xx + 10, y, fg), P.shares]].forEach(([ic, n]) => {
    ic(x);
    const t = String(n || '').trim(); if (t) txt(ctx, t, x + 24, y + 1, cf, fg);
    x += 24 + (t ? measure(cf, t) + 18 : 14);
  });
  return y + 26;
}
function drawReddit(ctx, s, H2) {
  const P = s.post, d = s.dark, w = 500, fg = d ? '#F2F4F5' : '#0F1A1C', grey = d ? '#B7CACD' : '#576F76', bg = d ? '#0B1416' : '#FFFFFF', field = d ? '#2A3236' : '#E5EBEE';
  if (H2) { ctx.fillStyle = bg; ctx.fillRect(0, 0, w, H2); }
  if (P.avatar) avatar(ctx, { name: P.subreddit, avatar: P.avatar }, 16, 14, 26); else { ctx.fillStyle = '#FF4500'; ctx.beginPath(); ctx.arc(29, 27, 13, 0, 7); ctx.fill(); txt(ctx, 'r/', 29, 27.5, `700 11px ${FONT}`, '#fff', 'center'); }
  const sf = `600 13px ${FONT}`, sub = fit(sf, `r/${String(P.subreddit || 'subreddit').replace(/^r\//, '')}`, w - 220);
  txt(ctx, sub, 50, 21, sf, fg); txt(ctx, ` • ${P.rtime || '5h'}`, 50 + measure(sf, sub), 21, `13px ${FONT}`, grey);
  txt(ctx, fit(`12px ${FONT}`, `u/${String(P.handle || '').replace(/^u\//, '')}`, w - 220), 50, 37, `12px ${FONT}`, grey);
  ctx.fillStyle = d ? '#115BCA' : '#0A449B'; rr(ctx, w - 82, 14, 52, 28, 14); ctx.fill(); txt(ctx, 'Join', w - 56, 28.5, `600 13px ${FONT}`, '#fff', 'center');
  IC.dots(ctx, w - 14, 28, grey);
  let y = 50;
  y = para(ctx, lns(`700 18px ${FONT}`, P.title, w - 32, 4), 16, y + 12, 24, `700 18px ${FONT}`, fg) - 4;
  if (P.text && !(P.images || []).length) y = para(ctx, lns(`14px ${FONT}`, P.text, w - 32, 6), 16, y + 12, 20, `14px ${FONT}`, grey) - 2;
  if ((P.images || []).length) { const src = postImg(P), ih = imgH(src, w - 32, 200, 560, 320); y += 8; pic(ctx, src, 16, y, w - 32, ih, 16); y += ih; }
  y += 12;
  let x = 16; const pf = `600 13px ${FONT}`;
  const pill = (wd, fn, fill = field) => { ctx.fillStyle = fill; rr(ctx, x, y, wd, 32, 16); ctx.fill(); fn(x); x += wd + 8; };
  const up = P.upvotes || 'Vote', uw = measure(pf, up) + 66, on = P.liked;
  pill(uw, (px) => { IX.vote(ctx, px + 17, y + 16, on ? '#fff' : fg); txt(ctx, up, px + uw / 2, y + 16.5, pf, on ? '#fff' : fg, 'center'); IX.vote(ctx, px + uw - 17, y + 16, on ? '#fff' : fg, true); }, on ? '#D93900' : field);
  const cw = measure(pf, P.comments || '0') + 44; pill(cw, (px) => { IC.comment(ctx, px + 17, y + 16, fg); txt(ctx, P.comments || '0', px + 31, y + 16.5, pf, fg); });
  pill(36, (px) => IX.award(ctx, px + 18, y + 16, fg));
  pill(measure(pf, 'Share') + 46, (px) => { IX.shareArrow(ctx, px + 17, y + 16, fg); txt(ctx, 'Share', px + 31, y + 16.5, pf, fg); });
  return y + 48;
}
function drawLI(ctx, s, H2) {
  const P = s.post, d = s.dark, w = 500, fg = d ? 'rgba(255,255,255,.9)' : 'rgba(0,0,0,.9)', grey = d ? 'rgba(255,255,255,.6)' : 'rgba(0,0,0,.6)', bg = d ? '#1B1F23' : '#FFFFFF', line = d ? '#38434F' : '#E8E8E8', blue = d ? '#71B7FB' : '#0A66C2';
  if (H2) { ctx.fillStyle = bg; ctx.fillRect(0, 0, w, H2); }
  avatar(ctx, { name: P.name, avatar: P.avatar, color: '#0A66C2' }, 12, 12, 48);
  const nf = `600 14px ${FONT}`, nm = fit(nf, P.name, w - 220); txt(ctx, nm, 70, 21, nf, fg);
  txt(ctx, ` • ${P.degree || '1st'}`, 70 + measure(nf, nm), 21, `14px ${FONT}`, grey);
  txt(ctx, fit(`12px ${FONT}`, P.headline, w - 200), 70, 38, `12px ${FONT}`, grey);
  const tm = `${P.time || ''} • `; txt(ctx, tm, 70, 54, `12px ${FONT}`, grey); IX.globe(ctx, 70 + measure(`12px ${FONT}`, tm) + 6, 54, grey, 5.5);
  IC.plus(ctx, w - 88, 22, blue, 6); txt(ctx, 'Follow', w - 76, 22, `600 15px ${FONT}`, blue);
  let y = 70;
  y = para(ctx, lns(`14px ${FONT}`, P.text, w - 24), 12, y + 10, 20, `14px ${FONT}`, fg);
  if ((P.images || []).length) { const src = postImg(P), ih = imgH(src, w, 240, 600, 360); y += 6; pic(ctx, src, 0, y, w, ih, 0); y += ih; }
  y += 6;
  reactDot(ctx, 20, y + 14, 8, 'li', bg); reactDot(ctx, 34, y + 14, 8, 'clap', bg); reactDot(ctx, 48, y + 14, 8, 'heart', bg);
  txt(ctx, P.reactions || '', 62, y + 14, `12px ${FONT}`, grey);
  txt(ctx, [P.comments && `${P.comments} comments`, P.reposts && `${P.reposts} reposts`].filter(Boolean).join(' • '), w - 12, y + 14, `12px ${FONT}`, grey, 'right');
  y += 28; ctx.fillStyle = line; ctx.fillRect(12, y, w - 24, 1); y += 1;
  const ay = y + 24, q = w / 4, lc = P.liked ? blue : grey;
  [['Like', (x) => thumb(ctx, x, ay, lc), lc], ['Comment', (x) => IC.comment(ctx, x, ay, grey), grey], ['Repost', (x) => IC.repost(ctx, x, ay, grey), grey], ['Send', (x) => IC.send(ctx, x, ay, grey), grey]].forEach(([t, ic, c], i) => {
    const tw = measure(`600 13px ${FONT}`, t) + 28, x0 = q * i + q / 2 - tw / 2;
    ic(x0 + 9); txt(ctx, t, x0 + 26, ay, `600 13px ${FONT}`, c);
  });
  return y + 48;
}
let RM = null;
function rowMark(ctx, i, y) { if (RM && RM.ctx === ctx && y > RM.y) { RM.h = y - RM.y; hitAdd(ctx, 'row', String(RM.i), 0, RM.y, W, RM.h); } RM = { ctx, i, y, h: RM?.h || 72 }; }
function rowEnd() { if (RM) hitAdd(RM.ctx, 'row', String(RM.i), 0, RM.y, W, Math.min(RM.h, H - RM.y)); RM = null; }
const fixedScreen = (fn) => ({ fixed: true, size: () => ({ w: W, h: H }), draw: (ctx, s) => { RM = null; fn(ctx, s); rowEnd(); } });
const flowPost = (w, fn) => ({ size: (s) => ({ w, h: Math.ceil(fn(mctx, s, 0)) }), draw: (ctx, s) => fn(ctx, s, Math.ceil(fn(mctx, s, 0))) });
/* ───────── extra platform variants for the non-chat formats ───────── */
function redactLines(ctx, ls, x, y, lh, font, fg) {
  ls.forEach((l, k) => {
    let xx = x;
    l.split(/(\s+)/).forEach((w, j) => {
      const ww = measure(font, w);
      if (w.trim() && w.length > 2 && hash(w + k + j) % 3 === 0) { ctx.fillStyle = fg; rr(ctx, xx, y + k * lh - 9, ww, 18, 3); ctx.fill(); }
      else if (w.trim()) txt(ctx, w, xx, y + k * lh, font, fg);
      xx += ww;
    });
  });
  return y + ls.length * lh;
}
/* Home screen */
function drawHome(ctx, s) {
  const Hs = X(s), list = (t) => String(t || '').split(',').map((x) => x.trim()).filter(Boolean);
  scrBg(ctx, Hs.wallpaper, ['#0EA5E9', '#6366F1', '#A855F7'], Hs.wallpaper ? 0.05 : 0);
  statusBar(ctx, s, '#fff');
  const badges = Object.fromEntries(list(Hs.badges).map((b) => { const [n, v] = b.split(':'); return [n.trim().toLowerCase(), (v || '').trim()]; }));
  const icon = (name, cx, y, label = true) => {
    const c = COLORS[hash(name) % COLORS.length], sz = 62;
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.18)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 2;
    const g = ctx.createLinearGradient(0, y, 0, y + sz); g.addColorStop(0, c); g.addColorStop(1, c + 'CC'); ctx.fillStyle = g; rr(ctx, cx - sz / 2, y, sz, sz, 15); ctx.fill(); ctx.restore();
    txt(ctx, [...name][0]?.toUpperCase() || '?', cx, y + sz / 2 + 1, `600 26px ${FONT}`, '#fff', 'center');
    const b = badges[name.toLowerCase()];
    if (b) { const bf = `600 13px ${FONT}`, bw = Math.max(22, measure(bf, b) + 12); ctx.fillStyle = '#FF3B30'; rr(ctx, cx + sz / 2 - bw + 8, y - 6, bw, 22, 11); ctx.fill(); txt(ctx, b, cx + sz / 2 - bw / 2 + 8, y + 5, bf, '#fff', 'center'); }
    if (label) { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 3; txt(ctx, fit(`12px ${FONT}`, name, 80), cx, y + sz + 13, `12px ${FONT}`, '#fff', 'center'); ctx.restore(); }
  };
  const col = (i) => 24 + 31 + (i % 4) * ((W - 48 - 62) / 3);
  let y = SB + 18;
  if (Hs.widget) {
    const wh = 154, ww = W - 48;
    ctx.fillStyle = 'rgba(255,255,255,.22)'; rr(ctx, 24, y, ww, wh, 22); ctx.fill();
    txt(ctx, fit(`600 15px ${FONT}`, Hs.city || 'My location', ww - 40), 42, y + 26, `600 15px ${FONT}`, '#fff');
    txt(ctx, Hs.temp || '21°', 42, y + 72, `300 46px ${FONT}`, '#fff');
    txt(ctx, fit(`600 13px ${FONT}`, Hs.cond || 'Mostly sunny', ww - 40), 42, y + 116, `600 13px ${FONT}`, '#fff');
    txt(ctx, Hs.range || 'H:24°  L:15°', 42, y + 135, `13px ${FONT}`, 'rgba(255,255,255,.85)');
    ctx.fillStyle = '#FFD60A'; ctx.beginPath(); ctx.arc(24 + ww - 46, y + 40, 16, 0, 7); ctx.fill();
    y += wh + 22;
  }
  const apps = list(Hs.apps), dockApps = list(Hs.dock).slice(0, 4), dockY = H - HOME - 96;
  apps.forEach((a, i) => { const yy = y + Math.floor(i / 4) * 96; if (yy + 80 < dockY - 40) icon(a, col(i), yy); });
  ctx.fillStyle = 'rgba(255,255,255,.28)'; const sw = 86; rr(ctx, W / 2 - sw / 2, dockY - 40, sw, 28, 14); ctx.fill();
  IX.search(ctx, W / 2 - 24, dockY - 26, '#fff', 0.7); txt(ctx, 'Search', W / 2 - 12, dockY - 26, `600 13px ${FONT}`, '#fff');
  ctx.fillStyle = 'rgba(255,255,255,.3)'; rr(ctx, 12, dockY, W - 24, 92, 32); ctx.fill();
  dockApps.forEach((a, i) => icon(a, 12 + 20 + 31 + i * ((W - 24 - 40 - 62) / 3), dockY + 15, false));
  homeInd(ctx, s, '#fff');
}
/* Profiles for WhatsApp, TikTok, X, Facebook, Snapchat and Discord (share the Instagram profile's fields) */
function drawProfile2(ctx, s) {
  const P = X(s), v = s.platform, d = s.dark;
  const fg = d ? '#F5F5F5' : '#0F1419', grey = d ? '#A0A0A0' : '#6B6F76', bg = v === 'discordprofile' ? (d ? '#111214' : '#FFFFFF') : d ? '#000' : '#fff', soft = d ? '#1F1F1F' : '#F2F3F5', line = d ? '#2A2A2A' : '#E6E6E6';
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  const av = (x, y, sz, ring) => { if (ring) { ctx.fillStyle = ring; ctx.beginPath(); ctx.arc(x + sz / 2, y + sz / 2, sz / 2 + 4, 0, 7); ctx.fill(); } avatar(ctx, { name: P.name || P.handle, avatar: P.avatar, color: '#8E4EC6' }, x, y, sz); };
  const btn = (t, x, y, w, h, fill, col, r = h / 2, outline) => { ctx.fillStyle = fill; rr(ctx, x, y, w, h, r); ctx.fill(); if (outline) { ctx.strokeStyle = outline; ctx.lineWidth = 1; rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, r); ctx.stroke(); } txt(ctx, t, x + w / 2, y + h / 2 + 0.5, `600 14px ${FONT}`, col, 'center'); };
  const grid = (y, cols, ratio, gap, r = 0, x0 = 0, w0 = W) => {
    const g = P.grid || [], cw = (w0 - gap * (cols - 1)) / cols, ch = cw * ratio;
    ctx.save(); ctx.beginPath(); ctx.rect(0, y, W, H - y); ctx.clip();
    for (let i = 0; y + Math.floor(i / cols) * (ch + gap) < H; i++) pic(ctx, g.length ? g[i % g.length] : '', x0 + (i % cols) * (cw + gap), y + Math.floor(i / cols) * (ch + gap), cw, ch, r, PASTEL[i % PASTEL.length]);
    ctx.restore();
  };
  const handle = '@' + String(P.handle || '').replace(/^@/, '');
  const name = P.name || P.handle, cover = (P.grid || [])[0] || '';
  if (v === 'waprofile') {
    const g = d ? '#0B141A' : '#F7F8FA', card = d ? '#1F2C34' : '#FFFFFF', green = d ? '#21C063' : '#1DAA61';
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); statusBar(ctx, s, fg);
    IC.back(ctx, 14, SB + 22, fg, 1); txt(ctx, 'Contact info', W / 2, SB + 22, `600 17px ${FONT}`, fg, 'center'); txt(ctx, 'Edit', W - 16, SB + 22, `17px ${FONT}`, green, 'right');
    let y = SB + 50; av(W / 2 - 60, y, 120); y += 140;
    txt(ctx, fit(`600 24px ${FONT}`, name, W - 40), W / 2, y, `600 24px ${FONT}`, fg, 'center');
    if (P.verified) IC.badge(ctx, W / 2 + measure(`600 24px ${FONT}`, fit(`600 24px ${FONT}`, name, W - 40)) / 2 + 14, y, 8, '#25D366');
    txt(ctx, P.link || '+1 555 0142', W / 2, y + 26, `16px ${FONT}`, grey, 'center'); y += 52;
    const tw = (W - 32 - 24) / 3;
    [['Audio', 'phone'], ['Video', 'video'], ['Search', 'search']].forEach(([t, k], i) => {
      const x = 16 + i * (tw + 12); ctx.fillStyle = card; rr(ctx, x, y, tw, 66, 12); ctx.fill();
      if (k === 'phone') phoneIc(ctx, x + tw / 2, y + 24, green, 20); else if (k === 'video') IC.video(ctx, x + tw / 2, y + 24, green); else IX.search(ctx, x + tw / 2, y + 24, green);
      txt(ctx, t, x + tw / 2, y + 50, `14px ${FONT}`, fg, 'center');
    });
    y += 82;
    const bl = lns(`16px ${FONT}`, P.bio, W - 64, 3); ctx.fillStyle = card; rr(ctx, 16, y, W - 32, bl.length * 22 + 38, 12); ctx.fill();
    txt(ctx, 'About', 32, y + 18, `13px ${FONT}`, grey); para(ctx, bl, 32, y + 42, 22, `16px ${FONT}`, fg); y += bl.length * 22 + 52;
    ctx.fillStyle = card; rr(ctx, 16, y, W - 32, 122, 12); ctx.fill();
    txt(ctx, 'Media, links and docs', 32, y + 22, `16px ${FONT}`, fg); txt(ctx, `${P.posts || 0} ›`, W - 32, y + 22, `16px ${FONT}`, grey, 'right');
    for (let i = 0; i < 4; i++) pic(ctx, (P.grid || [])[i] || '', 32 + i * ((W - 64 - 24) / 4 + 8), y + 42, (W - 64 - 24) / 4, 66, 8, PASTEL[i % PASTEL.length]);
    y += 136;
    ctx.fillStyle = card; rr(ctx, 16, y, W - 32, 100, 12); ctx.fill();
    [['Mute', 'Off'], ['Disappearing messages', 'Off']].forEach(([t, r], i) => { txt(ctx, t, 32, y + 25 + i * 50, `16px ${FONT}`, fg); txt(ctx, r + ' ›', W - 32, y + 25 + i * 50, `16px ${FONT}`, grey, 'right'); if (!i) { ctx.fillStyle = line; ctx.fillRect(32, y + 50, W - 64, 0.8); } });
    homeInd(ctx, s, fg); return;
  }
  if (v === 'ttprofile') {
    statusBar(ctx, s, fg);
    IC.back(ctx, 16, SB + 22, fg, 1); txt(ctx, fit(`600 17px ${FONT}`, name, 240), W / 2, SB + 22, `600 17px ${FONT}`, fg, 'center'); IX.bell(ctx, W - 58, SB + 22, fg); IX.shareArrow(ctx, W - 22, SB + 22, fg);
    let y = SB + 52; av(W / 2 - 48, y, 96); y += 114;
    const hn = fit(`600 16px ${FONT}`, handle, W - 80); txt(ctx, hn, W / 2, y, `600 16px ${FONT}`, fg, 'center'); if (P.verified) IC.badge(ctx, W / 2 + measure(`600 16px ${FONT}`, hn) / 2 + 12, y, 7, '#20D5EC'); y += 34;
    [[P.following, 'Following'], [P.followers, 'Followers'], [P.posts, 'Likes']].forEach(([n, l], i) => { const cx = W / 2 + (i - 1) * 110; txt(ctx, n || '0', cx, y, `700 17px ${FONT}`, fg, 'center'); txt(ctx, l, cx, y + 22, `13px ${FONT}`, grey, 'center'); });
    y += 46;
    const f1 = P.own ? ['Edit profile', soft, fg] : P.followed ? ['Message', soft, fg] : ['Follow', '#FE2C55', '#fff'];
    btn(f1[0], W / 2 - 128, y, 150, 42, f1[1], f1[2], 6); btn(P.own ? 'Share' : 'Message', W / 2 + 28, y, P.own ? 100 : 100, 42, soft, fg, 6); y += 58;
    y = para(ctx, lns(`14px ${FONT}`, P.bio, W - 60, 3), W / 2, y, 19, `14px ${FONT}`, fg, 'center') + 8;
    IX.grid(ctx, W / 4, y + 16, fg); IX.lock(ctx, W / 2, y + 16, grey); IX.reels(ctx, (W * 3) / 4, y + 16, grey);
    ctx.fillStyle = fg; ctx.fillRect(W / 8, y + 36, W / 4, 2); ctx.fillStyle = line; ctx.fillRect(0, y + 37, W, 0.8);
    grid(y + 40, 3, 4 / 3, 1.5); homeInd(ctx, s, fg); return;
  }
  if (v === 'xprofile') {
    pic(ctx, cover, 0, 0, W, SB + 90, 0, ['#1D9BF0', '#7C3AED']); statusBar(ctx, s, '#fff');
    ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.beginPath(); ctx.arc(26, SB + 22, 16, 0, 7); ctx.fill(); IC.back(ctx, 20, SB + 22, '#fff', 0.8);
    let y = SB + 90; av(16, y - 38, 78, bg);
    if (P.own) btn('Edit profile', W - 128, y + 10, 112, 36, bg, fg, 18, d ? '#536471' : '#CFD9DE'); else if (P.followed) btn('Following', W - 120, y + 10, 104, 36, bg, fg, 18, d ? '#536471' : '#CFD9DE'); else btn('Follow', W - 96, y + 10, 80, 36, fg, bg, 18);
    y += 64;
    const nf = `800 21px ${FONT}`, nn = fit(nf, name, W - 70); txt(ctx, nn, 16, y, nf, fg); if (P.verified) IC.badge(ctx, 16 + measure(nf, nn) + 13, y, 9, '#1D9BF0');
    txt(ctx, handle, 16, y + 24, `15px ${FONT}`, grey); y += 52;
    y = para(ctx, lns(`15px ${FONT}`, P.bio, W - 32, 3), 16, y, 20, `15px ${FONT}`, fg) + 6;
    if (P.link) { txt(ctx, fit(`15px ${FONT}`, P.link, W - 60), 16, y, `15px ${FONT}`, '#1D9BF0'); y += 24; }
    let x = 16; [[P.following, ' Following  '], [P.followers, ' Followers']].forEach(([n, l]) => { txt(ctx, n || '0', x, y, `700 15px ${FONT}`, fg); x += measure(`700 15px ${FONT}`, n || '0'); txt(ctx, l, x, y, `15px ${FONT}`, grey); x += measure(`15px ${FONT}`, l); });
    y += 30;
    ['Posts', 'Replies', 'Media', 'Likes'].forEach((t, i) => { const cx = W / 8 + (i * W) / 4; txt(ctx, t, cx, y + 14, `${i ? 500 : 700} 15px ${FONT}`, i ? grey : fg, 'center'); if (!i) { ctx.fillStyle = '#1D9BF0'; rr(ctx, cx - 26, y + 34, 52, 4, 2); ctx.fill(); } });
    ctx.fillStyle = line; ctx.fillRect(0, y + 38, W, 1); y += 50;
    avatar(ctx, { name, avatar: P.avatar, color: '#8E4EC6' }, 16, y, 40);
    txt(ctx, fit(`700 15px ${FONT}`, name, 160), 66, y + 10, `700 15px ${FONT}`, fg); txt(ctx, `${handle} · 2h`, 66 + Math.min(160, measure(`700 15px ${FONT}`, name)) + 6, y + 10, `15px ${FONT}`, grey);
    const pl = lns(`15px ${FONT}`, P.bio.split('\n')[0], W - 82, 2); para(ctx, pl, 66, y + 32, 20, `15px ${FONT}`, fg);
    pic(ctx, cover, 66, y + 32 + pl.length * 20, W - 82, H - (y + 32 + pl.length * 20) + 20, 16, PASTEL[1]);
    homeInd(ctx, s, fg); return;
  }
  if (v === 'fbprofile') {
    const blue = '#0866FF';
    statusBar(ctx, s, fg);
    IC.back(ctx, 14, SB + 22, fg, 1); txt(ctx, fit(`600 17px ${FONT}`, name, 220), 40, SB + 22, `600 17px ${FONT}`, fg); IX.search(ctx, W - 24, SB + 22, fg);
    let y = SB + 46; pic(ctx, cover, 12, y, W - 24, 160, 10, ['#93C5FD', '#C4B5FD']); y += 108;
    av(24, y, 140, bg); y += 160;
    const nf = `700 24px ${FONT}`, nn = fit(nf, name, W - 70); txt(ctx, nn, 16, y, nf, fg); if (P.verified) IC.badge(ctx, 16 + measure(nf, nn) + 14, y, 9, blue); y += 28;
    let x = 16; [[P.followers, ' followers · '], [P.following, ' following']].forEach(([n, l]) => { txt(ctx, n || '0', x, y, `700 15px ${FONT}`, fg); x += measure(`700 15px ${FONT}`, n || '0'); txt(ctx, l, x, y, `15px ${FONT}`, grey); x += measure(`15px ${FONT}`, l); });
    y += 24; y = para(ctx, lns(`15px ${FONT}`, P.bio, W - 32, 2), 16, y, 20, `15px ${FONT}`, fg) + 6;
    const bw = (W - 32 - 8 - 48) / 2;
    btn(P.own ? '+ Add to story' : P.followed ? 'Following' : 'Follow', 16, y, bw, 38, P.followed ? soft : blue, P.followed ? fg : '#fff', 8);
    btn(P.own ? 'Edit profile' : 'Message', 20 + bw, y, bw, 38, soft, fg, 8); btn('···', W - 60, y, 44, 38, soft, fg, 8); y += 52;
    ['Posts', 'About', 'Photos', 'Reels'].forEach((t, i) => { const tw = measure(`600 15px ${FONT}`, t) + 28, xx = 16 + i * 84; if (!i) { ctx.fillStyle = d ? '#263951' : '#EBF5FF'; rr(ctx, xx, y, tw, 34, 17); ctx.fill(); } txt(ctx, t, xx + tw / 2, y + 17.5, `600 15px ${FONT}`, i ? grey : blue, 'center'); });
    y += 46; ctx.fillStyle = line; ctx.fillRect(0, y, W, 6); grid(y + 12, 3, 1, 4, 6, 12, W - 24); homeInd(ctx, s, fg); return;
  }
  if (v === 'snapprofile') {
    const hb = P.bgColor || '#BFE3FF', hh = 292;
    ctx.fillStyle = hb; ctx.fillRect(0, 0, W, hh); const sh = ctx.createLinearGradient(0, hh - 80, 0, hh); sh.addColorStop(0, 'rgba(255,255,255,0)'); sh.addColorStop(1, 'rgba(255,255,255,.35)'); ctx.fillStyle = sh; ctx.fillRect(0, hh - 80, W, 80);
    statusBar(ctx, s, '#000');
    const cb = (x, fn) => { ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.arc(x, SB + 24, 18, 0, 7); ctx.fill(); fn(x, SB + 24); };
    cb(30, (x, y) => IX.chevD(ctx, x, y, '#111', 1.1)); cb(W - 74, (x, y) => { ctx.save(); ctx.strokeStyle = '#111'; ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x + 8, y - 2); ctx.lineTo(x + 1, y - 9); ctx.lineTo(x + 1, y - 5); ctx.quadraticCurveTo(x - 9, y - 4, x - 9, y + 8); ctx.quadraticCurveTo(x - 4, y + 1, x + 1, y + 1); ctx.lineTo(x + 1, y + 5); ctx.closePath(); ctx.stroke(); ctx.restore(); }); cb(W - 30, (x, y) => IC.dots(ctx, x, y, '#111'));
    if (P.toon) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, hh); ctx.clip(); drawToon(ctx, toonOf(s), W / 2 - 95, hh - 196, 190); ctx.restore(); }
    else av(W / 2 - 60, hh - 150, 120, '#fff');
    ctx.fillStyle = bg; rr(ctx, 0, hh - 14, W, H - hh + 14, 16); ctx.fill();
    let y = hh + 22;
    txt(ctx, fit(`800 25px ${FONT}`, name, W - 40), W / 2, y, `800 25px ${FONT}`, fg, 'center'); y += 27;
    const meta = [String(P.handle || '').replace(/^@/, ''), P.zodiac].filter((x) => String(x || '').trim()).join(' · ');
    const sc = String(P.score || '').trim(), mf = `14px ${FONT}`, pf = `700 13px ${FONT}`, pw = sc ? measure(pf, sc) + 30 : 0, mw = measure(mf, meta) + (sc ? pw + 10 : 0);
    let mx = W / 2 - mw / 2; txt(ctx, meta, mx, y, mf, grey); mx += measure(mf, meta) + 10;
    if (sc) { ctx.fillStyle = soft; rr(ctx, mx, y - 12, pw, 24, 12); ctx.fill(); ctx.fillStyle = '#FFC400'; ctx.beginPath(); ctx.arc(mx + 12, y, 5.5, 0, 7); ctx.fill(); txt(ctx, sc, mx + 22, y + 0.5, pf, fg); }
    y += 30;
    const bw = (W - 32 - 10) / 2;
    if (P.own) { btn('Edit Profile', 16, y, bw, 44, soft, fg, 22); btn('Share Profile', 26 + bw, y, bw, 44, soft, fg, 22); }
    else { btn('Chat', 16, y, bw, 44, '#0FADFF', '#fff', 22); btn('Call', 26 + bw, y, bw, 44, soft, fg, 22); }
    y += 62;
    if (!P.own) {
      const rows = [[String(P.streak || P.posts || '').trim() ? '🔥  Snapstreak' : '', String(P.streak || P.posts || '').trim() ? (P.streak || P.posts) + ' days' : ''], [String(P.since || '').trim() ? '🤝  Friends since' : '', P.since || '']].filter((r) => r[0]);
      if (rows.length) { ctx.fillStyle = soft; rr(ctx, 16, y, W - 32, rows.length * 46 + 8, 16); ctx.fill(); rows.forEach(([l, r], i) => { txt(ctx, l, 32, y + 27 + i * 46, `600 15px ${FONT}`, fg); txt(ctx, r, W - 32, y + 27 + i * 46, `15px ${FONT}`, grey, 'right'); if (i) { ctx.fillStyle = line; ctx.fillRect(32, y + 4 + i * 46, W - 64, 1); } }); y += rows.length * 46 + 24; }
    }
    if (String(P.bio || '').trim()) y = para(ctx, lns(`15px ${FONT}`, P.bio, W - 40, 2), W / 2, y + 4, 20, `15px ${FONT}`, fg, 'center') + 12;
    txt(ctx, 'Public Stories', 16, y, `700 18px ${FONT}`, fg); y += 18;
    grid(y, 3, 1.6, 8, 12, 16, W - 32); homeInd(ctx, s, fg); return;
  }
  // discordprofile
  const blurple = '#5865F2';
  pic(ctx, cover, 0, 0, W, SB + 96, 0, [blurple, '#EB459E']); statusBar(ctx, s, '#fff');
  ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.arc(W - 30, SB + 22, 16, 0, 7); ctx.fill(); IC.dots(ctx, W - 30, SB + 22, '#fff');
  let y = SB + 96; av(16, y - 46, 92, bg);
  ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(16 + 80, y + 34, 13, 0, 7); ctx.fill(); ctx.fillStyle = '#23A55A'; ctx.beginPath(); ctx.arc(16 + 80, y + 34, 9, 0, 7); ctx.fill();
  y += 64;
  const nf = `800 22px ${FONT}`, nn = fit(nf, name, W - 60); txt(ctx, nn, 16, y, nf, fg); if (P.verified) IC.badge(ctx, 16 + measure(nf, nn) + 13, y, 8, blurple);
  txt(ctx, String(P.handle || '').replace(/^@/, '').toLowerCase(), 16, y + 24, `15px ${FONT}`, grey); y += 50;
  const bw = (W - 32 - 10) / 2;
  btn(P.own ? 'Edit Profile' : 'Message', 16, y, bw, 40, blurple, '#fff', 20); btn(P.own ? 'Share' : P.followed ? 'Friends' : 'Add Friend', 26 + bw, y, bw, 40, soft, fg, 20); y += 56;
  const bl = lns(`15px ${FONT}`, P.bio, W - 64, 4); ctx.fillStyle = soft; rr(ctx, 16, y, W - 32, bl.length * 20 + 108, 12); ctx.fill();
  txt(ctx, 'About Me', 32, y + 22, `700 13px ${FONT}`, grey); para(ctx, bl, 32, y + 46, 20, `15px ${FONT}`, fg);
  const my = y + 46 + bl.length * 20 + 8; txt(ctx, 'Member Since', 32, my, `700 13px ${FONT}`, grey); txt(ctx, P.category || 'Mar 12, 2021', 32, my + 22, `15px ${FONT}`, fg);
  y += bl.length * 20 + 124;
  ctx.fillStyle = soft; rr(ctx, 16, y, W - 32, 58, 12); ctx.fill(); txt(ctx, 'Mutual Friends', 32, y + 29, `600 15px ${FONT}`, fg); txt(ctx, `${P.following || 0} ›`, W - 32, y + 29, `15px ${FONT}`, grey, 'right');
  homeInd(ctx, s, fg);
}

const XR = {
  aichat: fixedScreen(drawAIChat), email: fixedScreen(drawEmail), lockscreen: fixedScreen(drawLock), callscreen: fixedScreen(drawCall), igstory: fixedScreen(drawStory),
  iginbox: fixedScreen((ctx, s) => ({ iginbox: drawIGInbox2, msgrinbox: drawMsgrInbox, imsginbox: drawIMsgInbox }[s.platform] || drawIGInbox)(ctx, s)), wainbox: fixedScreen(drawWAInbox), igactivity: fixedScreen(drawActivity), ttfeed: fixedScreen(drawFeed), igprofile: fixedScreen(drawProfile),
  homescreen: fixedScreen(drawHome), recents: fixedScreen(drawRecents), androidshade: fixedScreen(drawShade), datematch: fixedScreen(drawMatch), waprofile: fixedScreen(drawProfile2), ttprofile: fixedScreen(drawProfile2), xprofile: fixedScreen(drawProfile2), fbprofile: fixedScreen(drawProfile2), snapprofile: fixedScreen(drawProfile2), discordprofile: fixedScreen(drawProfile2),
  ttpost: fixedScreen(drawTTPost), ytpost: flowPost(390, drawYT), fbpost: flowPost(500, drawFB), threadspost: flowPost(500, drawThreads), redditpost: flowPost(500, drawReddit), lipost: flowPost(500, drawLI),
};

for (const [k, v] of Object.entries(XALIAS)) XR[k] ||= XR[v];
XR.msgrinbox = XR.imsginbox = XR.iginbox;
XR.snapinbox = fixedScreen(drawSnapInbox);

/* ───────────────────────── render to canvas / blob ───────────────────────── */
const isPost = (s) => !CHAT.includes(s.platform);
const isComments = (s) => COMMENTS.includes(s.platform);
const modeOf = (s) => (KINDS.find((k) => k[2].includes(s.platform)) || KINDS[0])[0];
const SOCIAL = { '9:16': [9, 16], '4:5': [4, 5], '1:1': [1, 1], '16:9': [16, 9] };
function contentDims(s, f) { if (isPost(s)) return postSize(s); if (f.bare) return { w: W, h: bareH(s) }; return { w: W, h: screenH(s, f.long) }; }
function drawContent(ctx, s, f) { if (isPost(s)) drawPost(ctx, s); else drawChat(ctx, s, f); }
function socialDims(s) {
  const [a, b] = SOCIAL[s.out?.size] || SOCIAL['9:16'], short = 540;
  return a <= b ? { w: short, h: Math.round((short * b) / a) } : { w: Math.round((short * a) / b), h: short };
}
// Social output: the mockup centred on a coloured canvas in a social-media aspect ratio, scaled by zoom.
function socialFrame(ctx, cw, ch, s, f) {
  ctx.fillStyle = s.out.bg || '#E9E4F5'; ctx.fillRect(0, 0, cw, ch);
  const { w, h } = contentDims(s, f);
  const z = clamp(+s.out.zoom || 100, 40, 200) / 100;
  const k = Math.min((cw * 0.86) / w, (ch * 0.86) / h) * z;
  const ox = (cw - w * k) / 2, oy = (ch - h * k) / 2, r = isPost(s) || f.bare ? 16 : 44;
  ctx.save(); ctx.translate(ox, oy); ctx.scale(k, k);
  if (s.out.frame && !isPost(s) && !f.bare) { ctx.save(); ctx.shadowColor = 'rgba(20,18,40,.3)'; ctx.shadowBlur = 44; ctx.shadowOffsetY = 16; ctx.fillStyle = '#1C1C1E'; rr(ctx, -14, -14, w + 28, h + 28, r + 14); ctx.fill(); ctx.restore();
    ctx.strokeStyle = '#3A3A3C'; ctx.lineWidth = 2; rr(ctx, -13, -13, w + 26, h + 26, r + 13); ctx.stroke(); ctx.fillStyle = '#2C2C2E'; rr(ctx, -17, 150, 4, 60, 2); ctx.fill(); rr(ctx, -17, 225, 4, 60, 2); ctx.fill(); rr(ctx, w + 13, 190, 4, 90, 2); ctx.fill(); }
  ctx.save(); ctx.shadowColor = 'rgba(20,18,40,.28)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 14;
  ctx.fillStyle = '#000'; rr(ctx, 0, 0, w, h, r); ctx.fill(); ctx.restore();
  rr(ctx, 0, 0, w, h, r); ctx.clip();
  drawContent(ctx, s, f);
  ctx.restore();
}
function fictionLabel(ctx, w, h, s, k = 1) {
  const t = s.out.labelText === 'Fictional example' ? 'Fictional example' : 'Fictional mockup', f = `600 ${12 * k}px ${FONT}`, tw = measure(f, t) + 20 * k, th = 24 * k, x = w - tw - 12 * k, y = h - th - (isPost(s) || s.show?.messagesOnly ? 12 : 104) * k;
  ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.55)'; rr(ctx, x, y, tw, th, th / 2); ctx.fill(); txt(ctx, t, x + tw / 2, y + th / 2 + 0.5, f, '#fff', 'center'); ctx.restore();
}
function renderTo(canvas, s, scale, f = {}) {
  useScreen(s);
  f = { ...f, bare: !isPost(s) && !!s.show?.messagesOnly };
  const social = s.out?.mode === 'social' && !f.device;
  if (social) f.long = false;
  const { w, h } = social ? socialDims(s) : contentDims(s, f);
  // iPhone Safari reallocates the whole pixel buffer whenever width/height is set, even to the same value,
  // and frees old buffers slowly: redrawing 20+ times a second then runs into its canvas memory limit and the page stalls
  const cw = Math.round(w * scale), ch = Math.round(h * scale), ctx = canvas.getContext('2d');
  if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
  else if (ctx.reset) ctx.reset();
  else { ctx.setTransform(1, 0, 0, 1, 0, 0); Object.assign(ctx, { globalAlpha: 1, globalCompositeOperation: 'source-over', filter: 'none', shadowColor: 'rgba(0,0,0,0)', shadowBlur: 0, shadowOffsetX: 0, shadowOffsetY: 0, lineWidth: 1, lineCap: 'butt', lineJoin: 'miter', textAlign: 'start', textBaseline: 'alphabetic', imageSmoothingEnabled: true }); ctx.setLineDash([]); ctx.clearRect(0, 0, cw, ch); }
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  if (social) socialFrame(ctx, w, h, s, f); else drawContent(ctx, s, f);
  if (s.out?.label) { ctx.setTransform(scale, 0, 0, scale, 0, 0); fictionLabel(ctx, w, h, s, social ? 1.2 : 1); }
  return { w, h, social };
}
const CANVAS_MAX = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) ? 16e6 : 100e6; // iPhone Safari draws nothing past ~16.7 million pixels
async function toBlob(s, scale, extra = {}) {
  await preload(s);
  const cv = document.createElement('canvas');
  renderTo(cv, s, scale, { long: s.longShot, ...extra });
  const area = cv.width * cv.height;
  if (area > CANVAS_MAX) { const k = Math.sqrt(CANVAS_MAX / area) * 0.98; renderTo(cv, s, scale * k, { long: s.longShot, ...extra }); }
  const blob = await new Promise((res) => cv.toBlob(res, 'image/png'));
  cv.width = cv.height = 0; // iPhones run out of canvas memory if old ones are kept
  if (!blob) throw new Error('image');
  return blob;
}
/* saving files. iPhone/iPad Safari only starts a download within about a second of the tap,
   and drawing the picture or video takes longer, so there we use the share sheet (Save Image puts it
   in Photos) and, once that second has passed, ask for one more tap on a "Save" button */
const IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
function saveAnchor(blob, name) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}
async function saveShare(file) { try { await navigator.share({ files: [file] }); return 'ok'; } catch (e) { return e && e.name === 'AbortError' ? 'cancel' : 'fail'; } }
function saveSheet(blob, name, go) {
  document.querySelector('.cs-pop.dd-save')?.remove();
  const vid = /^video/.test(blob.type), img = /^image/.test(blob.type), url = URL.createObjectURL(blob);
  const pop = document.createElement('div'); pop.className = 'cs-pop dd-save'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-modal', 'true'); pop.setAttribute('aria-labelledby', 'dd-save-t');
  pop.innerHTML = '<div class="cs-pop-card"><span class="cs-pop-ic">' + ICONS.export + '</span><b id="dd-save-t">' + esc(tr(vid ? 'Your video is ready' : img ? 'Your image is ready' : 'Your file is ready')) + '</b>'
    + (img ? '<img class="dd-save-pic" src="' + url + '" alt="">' : vid ? '<video class="dd-save-pic" src="' + url + '" controls playsinline muted></video>' : '')
    + '<p>' + esc(tr(vid ? 'Tap Save, then choose “Save Video” to put it in Photos.' : img ? 'Tap Save, then choose “Save Image”. Or press and hold the picture and choose “Save to Photos”.' : 'Tap Save to download it.')) + '</p>'
    + '<button type="button" class="btn btn-primary cs-pop-go">' + esc(tr('Save')) + '</button><button type="button" class="cs-pop-x">' + esc(tr('Close')) + '</button></div>';
  const close = () => { pop.remove(); document.removeEventListener('keydown', k); setTimeout(() => URL.revokeObjectURL(url), 1000); };
  const k = (e) => { if (e.key === 'Escape') close(); };
  pop.addEventListener('click', async (e) => { if (e.target.closest('.cs-pop-go')) { if (await go()) close(); } else if (e.target === pop || e.target.closest('.cs-pop-x')) close(); });
  document.addEventListener('keydown', k); document.body.appendChild(pop); pop.querySelector('.cs-pop-go').focus();
}
/* the single Download button opens this: pick what to save, one tap starts it */
function dlPick() {
  document.querySelector('.cs-pop.dd-pick')?.remove();
  const post = isPost(st), slides = post && (st.post?.images || []).length > 1, canVid = !post && !!pickMime();
  const opts = post ? [['png-one', ICONS.image, 'Picture', 'The post as a PNG image']].concat(slides ? [['slides-zip', ICONS.gallery, 'All slides', 'Every slide as a PNG, in one ZIP file']] : [])
    : [['png-one', ICONS.image, 'Picture', 'What you see on the phone screen'], ['png-long', ICONS.chat, 'Whole chat', 'One tall picture of the full conversation'], ['video', ICONS.film, 'Video', canVid ? 'Messages appear one by one, with sound' : 'Not supported in this browser', !canVid]];
  const pop = document.createElement('div'); pop.className = 'cs-pop dd-pick'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-modal', 'true'); pop.setAttribute('aria-labelledby', 'dd-pick-t');
  pop.innerHTML = '<div class="cs-pop-card"><b id="dd-pick-t">' + esc(tr('What do you want to download?')) + '</b>'
    + opts.map(([k, ic, t, d, off]) => '<button type="button" class="dd-opt" data-k="' + k + '"' + (off ? ' disabled' : '') + '><i>' + ic + '</i><span><b>' + esc(tr(t)) + '</b><small>' + esc(tr(d)) + '</small></span></button>').join('')
    + (APP && isMobile() ? '<button type="button" class="dd-set">' + ICONS.sliders + '<span>' + esc(tr('Size, shape and more options')) + '</span></button>' : '')
    + '<button type="button" class="cs-pop-x">' + esc(tr('Cancel')) + '</button></div>';
  const close = () => { pop.remove(); document.removeEventListener('keydown', k); };
  const k = (e) => { if (e.key === 'Escape') close(); };
  pop.addEventListener('click', (e) => {
    const o = e.target.closest('.dd-opt');
    if (o && !o.disabled) { close(); if (o.dataset.k === 'video') { ui.xdl = true; root.querySelectorAll('details.dd-more').forEach((d) => { d.open = true; }); setTimeout(() => root.querySelector('.progress:not([hidden])')?.scrollIntoView({ block: 'center', behavior: 'smooth' }), 150); toast('Making your video… keep this page open.'); } const b = document.createElement('button'); b.type = 'button'; b.dataset.act = o.dataset.k; b.hidden = true; root.appendChild(b); b.click(); b.remove(); return; }
    if (e.target.closest('.dd-set')) { close(); const b = document.createElement('button'); b.type = 'button'; b.dataset.view = 'export'; b.hidden = true; root.appendChild(b); b.click(); b.remove(); return; }
    if (e.target === pop || e.target.closest('.cs-pop-x')) close();
  });
  document.addEventListener('keydown', k); document.body.appendChild(pop); pop.querySelector('.dd-opt:not([disabled])')?.focus();
}
function download(blob, name) {
  if (!IOS) { saveAnchor(blob, name); return; }
  const file = new File([blob], name, { type: blob.type || 'application/octet-stream' });
  const share = !!navigator.canShare?.({ files: [file] });
  // true = done (saved or the person closed the share sheet); false = keep the card open so press-and-hold still works
  const go = async () => { if (share) { const r = await saveShare(file); if (r !== 'fail') return r === 'ok'; } if (/^image/.test(blob.type)) { toast('Press and hold the picture, then choose “Save to Photos”.'); return false; } saveAnchor(blob, name); return true; };
  if (share && navigator.userActivation?.isActive) { saveShare(file).then((r) => { if (r === 'fail') saveSheet(blob, name, go); }); return; }
  saveSheet(blob, name, go);
}
const stamp = () => new Date().toISOString().slice(0, 16).replace(/[-:T]/g, '');
const fileBase = (s) => `dummydetail-${s.platform}-${stamp()}`;

/* ZIP (store) */
const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function crc32(u8) { let c = 0xFFFFFFFF; for (let i = 0; i < u8.length; i++) c = CRC[(c ^ u8[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
async function zipScreens() {
  if (isPost(st)) return; await preload(st);
  const s = JSON.parse(JSON.stringify(st)); s.longShot = false; const T = TH(s), step = Math.max(200, H - SB - T.headerH - T.inputH - HOME - 60);
  const cv = document.createElement('canvas'); renderTo(cv, { ...s, chatScroll: 0 }, 1, {}); const max = CHAT_MAX || 0;
  const offs = []; for (let o = max; o > 0; o -= step) offs.push(o); offs.push(0);
  const files = [];
  for (let i = 0; i < offs.length; i++) { const c2 = document.createElement('canvas'); renderTo(c2, { ...s, chatScroll: offs[i] }, +ui.scale || 3, {}); const b = await new Promise((r) => c2.toBlob(r, 'image/png')); files.push({ name: `screen-${String(i + 1).padStart(2, '0')}.png`, data: await blobBytes(b) }); }
  download(makeZip(files), `${fileBase(s)}-screens.zip`); toast(files.length === 1 ? 'The chat fits on one screen' : `${files.length} screens in the ZIP`);
}
const ALL_APPS = ['whatsapp', 'imessage', 'instagram', 'messenger', 'telegram', 'snapchat', 'xdm', 'discord'];
async function allAppsZip() {
  if (isPost(st)) return; toast('Drawing the chat in ' + ALL_APPS.length + ' apps…'); await preload(st);
  const files = [];
  for (const p of ALL_APPS) { const s2 = merge({ ...JSON.parse(JSON.stringify(st)), platform: p, chatScroll: 0 }, p); s2.platform = p; await preload(s2); const cv = document.createElement('canvas'); renderTo(cv, s2, +ui.scale || 2, { long: st.longShot }); const bl = await new Promise((r) => cv.toBlob(r, 'image/png')); files.push({ name: (LABELS[p] || p).replace(/[^a-z0-9]+/gi, '-').toLowerCase() + '.png', data: await blobBytes(bl) }); }
  download(makeZip(files), `${fileBase(st)}-all-apps.zip`); toast(files.length + ' PNGs in the ZIP');
}
function parseCSV(text) {
  const rows = []; let row = [], cur = '', q = false;
  for (let i = 0; i < text.length; i++) { const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; continue; }
    if (c === '"') q = true; else if (c === ',' || c === ';' || c === '\t') { row.push(cur); cur = ''; } else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cur); cur = ''; if (row.some((v) => v.trim())) rows.push(row); row = []; } else cur += c; }
  row.push(cur); if (row.some((v) => v.trim())) rows.push(row); return rows;
}
async function csvBatch(file) {
  const rows = parseCSV(await file.text()); if (rows.length < 2) { toast('The CSV needs a header row and at least one data row'); return; }
  const head = rows[0].map((h) => h.trim()), data = rows.slice(1, 201), used = head.filter((h) => JSON.stringify(st).includes('{' + h + '}'));
  if (!used.length) { toast('None of the columns (' + head.slice(0, 4).join(', ') + '…) appear as {placeholders} in the chat'); return; }
  await preload(st); const files = [], seen = {};
  for (let r = 0; r < data.length; r++) {
    const val = Object.fromEntries(head.map((h, k) => [h, (data[r][k] || '').trim()]));
    const sub = (v) => typeof v === 'string' && !v.startsWith('data:') ? v.replace(/\{([^{}]+)\}/g, (m, k) => (k.trim() in val ? val[k.trim()] : m)) : v;
    const s2 = JSON.parse(JSON.stringify(st), (k, v) => sub(v)); s2.chatScroll = 0;
    const cv = document.createElement('canvas'); renderTo(cv, s2, +ui.scale || 2, { long: st.longShot }); const bl = await new Promise((res) => cv.toBlob(res, 'image/png'));
    let nm = String(val[used[0]] || 'row').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').slice(0, 40).toLowerCase() || 'row'; seen[nm] = (seen[nm] || 0) + 1; if (seen[nm] > 1) nm += '-' + seen[nm];
    files.push({ name: String(r + 1).padStart(3, '0') + '-' + nm + '.png', data: await blobBytes(bl) });
    if (r % 10 === 9) await new Promise((res) => setTimeout(res));
  }
  download(makeZip(files), `${fileBase(st)}-batch.zip`); toast(files.length + ' PNGs made' + (rows.length - 1 > 200 ? ' (first 200 rows)' : ''));
}
function makeZip(files) {
  const enc = new TextEncoder(), parts = [], central = []; let off = 0;
  for (const f of files) {
    const name = enc.encode(f.name), crc = crc32(f.data), size = f.data.length;
    const lh = new DataView(new ArrayBuffer(30));
    lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x0800, true); lh.setUint16(12, 0x21, true);
    lh.setUint32(14, crc, true); lh.setUint32(18, size, true); lh.setUint32(22, size, true); lh.setUint16(26, name.length, true);
    parts.push(new Uint8Array(lh.buffer), name, f.data);
    const ch = new DataView(new ArrayBuffer(46));
    ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint16(8, 0x0800, true); ch.setUint16(14, 0x21, true);
    ch.setUint32(16, crc, true); ch.setUint32(20, size, true); ch.setUint32(24, size, true); ch.setUint16(28, name.length, true); ch.setUint32(42, off, true);
    central.push(new Uint8Array(ch.buffer), name);
    off += 30 + name.length + size;
  }
  const cd = central.reduce((a, b) => a + b.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true); end.setUint32(12, cd, true); end.setUint32(16, off, true);
  return new Blob([...parts, ...central, new Uint8Array(end.buffer)], { type: 'application/zip' });
}
const blobBytes = async (b) => new Uint8Array(await b.arrayBuffer());

/* ───────────────────────── video ───────────────────────── */
/* video scenes: optional lock-screen intro, a second chat from a share link, and an incoming-call ending */
const SC_SLIDE = 380;
function timeline(s) {
  const V = s.video || {}, base = chatTimeline(s);
  const firstIn = s.messages.find((m) => m.from !== 'me' && m.type !== 'date');
  const intro = V.intro === 'notif' && firstIn ? 2800 : 0;
  const nx = V.nextState && !isPost(V.nextState) ? V.nextState : null, ntl = nx ? chatTimeline(nx) : null;
  const outro = V.outro === 'call' ? 4200 : 0;
  const seg = base.seg.map((g) => ({ ...g, start: g.start + intro, show: g.show + intro }));
  const aEnd = intro + base.total, nEnd = aEnd + (ntl ? ntl.total : 0);
  return { seg, total: nEnd + outro, intro, aEnd, nEnd, outro, nx, ntl, firstIn };
}
function chatTimeline(s) {
  const sp = +s.video.speed || 1, seg = []; let t = 700 / sp;
  const gap = { instant: 0, quick: 300, natural: 800, deliberate: 1600 }[s.video.pause] ?? (s.video.pause === 'custom' ? Math.max(0, +s.video.pauseMs || 0) : 0);
  s.messages.forEach((m, i) => {
    const clean = cleanText(m.text);
    const len = [...clean].length;
    const custom = parseFloat(m.delay);
    const wait = isNaN(custom) ? 0 : Math.max(0, custom * 1000);
    if (m.type === 'date') { t += wait; seg.push({ i, start: t, show: t }); t += 500 / sp; return; }
    let pre, kind = null, script = null;
    if (seg.length) t += gap / sp;
    if (m.type === 'call' && s.video.calls !== false && !/declined/.test(m.call)) { const ans = !/missed|no-answer/.test(m.call), d = (ans ? 5600 : 3600) / sp; seg.push({ i, start: t, show: t + d, kind: 'call', call: /video/.test(m.call) ? 'video' : 'voice', ans, inc: m.from !== 'me' }); t += d + 1400 / sp; return; }
    if (m.from === 'me' && s.video.typeMine && m.type === 'text' && !isJumbo(clean)) {
      script = typingScript(m.text, sp); pre = Math.max(400 / sp, script.dur + 250 / sp); kind = 'input';
      if (!isNaN(custom)) t += wait;
    } else if (m.from !== 'me' && s.video.typing) {
      pre = clamp(350 + len * 35, 700, 2600) / sp + pauseTotal(m.text); kind = 'typing';
      if (!isNaN(custom)) pre = wait;
    } else pre = isNaN(custom) ? 300 / sp : wait;
    seg.push({ i, start: t, show: t + pre, kind, script });
    t += pre + clamp(500 + len * 22, 600, 2200) / sp;
  });
  return { seg, total: t + 1500 };
}
function frameAt(s, tl, t) {
  if (tl.intro != null) {
    const slide = (prev, at) => (t - at < SC_SLIDE && at > 0 ? { prev, p: (t - at) / SC_SLIDE } : null);
    if (t < tl.intro) return { n: 0, t, scene: { kind: 'notif', show: t > 700, m: tl.firstIn } };
    if (tl.nx && t >= tl.aEnd && t < tl.nEnd) { const f = chatFrame(tl.nx, tl.ntl, t - tl.aEnd); f.t = t; f.sceneState = tl.nx; f.slide = slide({ kind: 'chatA', f: chatFrame(s, tl, tl.aEnd - 1) }, tl.aEnd); return withTap(tl.nx, tl.ntl, t - tl.aEnd, f); }
    if (tl.outro && t >= tl.nEnd) return { n: 0, t, scene: { kind: 'call', el: (t - tl.nEnd) / 1000 }, slide: slide(tl.nx ? { kind: 'chatB', f: { ...chatFrame(tl.nx, tl.ntl, tl.ntl.total - 1), sceneState: tl.nx } } : { kind: 'chatA', f: chatFrame(s, tl, tl.aEnd - 1) }, tl.nEnd) };
    const f = chatFrame(s, tl, t); f.slide = tl.intro ? slide({ kind: 'notif', show: true, m: tl.firstIn }, tl.intro) : null; return withTap(s, tl, t, f);
  }
  return chatFrame(s, tl, t);
}
function withTap(s, tl, t, f) {
  if (!s.video?.taps) return f;
  for (const g of tl.seg) { if (g.kind === 'input' && t >= g.show - 160 && t <= g.show + 320) { f.tap = { kind: 'send', p: (t - g.show + 160) / 480 }; break; }
    if (g.kind === 'call' && g.inc && g.ans) { const at = g.start + 2200 / (+s.video.speed || 1); if (t >= at - 160 && t <= at + 320) { f.tap = { kind: 'answer', p: (t - at + 160) / 480 }; break; } } }
  return f;
}
function chatFrame(s, tl, t) {
  const f = { n: 0, typing: false, input: '', appear: 1, t };
  for (const sg of tl.seg) {
    if (t >= sg.show) { f.n = sg.i + 1; f.appear = Math.min(1, (t - sg.show) / 240); f.shownAt = sg.show; continue; }
    if (t >= sg.start) {
      if (sg.kind === 'typing') f.typing = true;
      if (sg.kind === 'call') f.call = { kind: sg.call, inc: sg.inc, el: Math.min((t - sg.start) / 1000 * (+s.video.speed || 1), sg.ans ? 9 : 3.5) };
      if (sg.kind === 'input') { const el = t - sg.start; let txt = ''; for (const fr of sg.script.frames) { if (fr.t <= el) txt = fr.text; else break; } f.input = txt; }
    }
    break;
  }
  return f;
}
const FORMATS = { '9:16': [9, 16], '1:1': [1, 1], '4:5': [4, 5], '16:9': [16, 9], phone: [W, H] };
function videoDims(s) {
  useScreen(s);
  const [a, b] = s.video.format === 'phone' ? [W, H] : FORMATS[s.video.format] || FORMATS['9:16'];
  const short = +s.video.res || 1080;
  let w, h;
  if (a <= b) { w = short; h = Math.round((short * b) / a); } else { h = short; w = Math.round((short * a) / b); }
  return [w + (w % 2), h + (h % 2)];
}
function videoFrame(ctx, cw, ch, s, f) {
  useScreen(s);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = s.video.bg; ctx.fillRect(0, 0, cw, ch);
  if (s.video.format === 'phone') { const k = cw / W; ctx.setTransform(k, 0, 0, k, 0, 0); drawChat(ctx, s, f); ctx.setTransform(1, 0, 0, 1, 0, 0); drawOverlays(ctx, cw, ch, s, f); return; }
  const top = s.video.title ? ch * 0.14 : 0, k = Math.min((cw * 0.9) / W, ((ch - top) * 0.92) / H);
  const ox = (cw - W * k) / 2, oy = top + (ch - top - H * k) / 2;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 40 * k; ctx.shadowOffsetY = 12 * k;
  ctx.fillStyle = '#000'; rr(ctx, ox, oy, W * k, H * k, 46 * k); ctx.fill(); ctx.restore();
  ctx.save(); rr(ctx, ox, oy, W * k, H * k, 46 * k); ctx.clip();
  ctx.setTransform(k, 0, 0, k, ox, oy); drawChat(ctx, s, f); ctx.restore();
  ctx.setTransform(1, 0, 0, 1, 0, 0); drawOverlays(ctx, cw, ch, s, f);
}
/* small GIF89a encoder: one shared 256-colour palette built from the frames, LZW-compressed */
function gifPalette(frames) {
  const cnt = new Map();
  for (const f of frames) { const d = f.data; for (let i = 0; i < d.length; i += 4 * 7) { const k = ((d[i] >> 3) << 10) | ((d[i + 1] >> 3) << 5) | (d[i + 2] >> 3); cnt.set(k, (cnt.get(k) || 0) + 1); } }
  const top = [...cnt.entries()].sort((a, b) => b[1] - a[1]).slice(0, 256).map(([k]) => [((k >> 10) & 31) * 8 + 4, ((k >> 5) & 31) * 8 + 4, (k & 31) * 8 + 4]);
  while (top.length < 256) top.push([0, 0, 0]);
  const lut = new Uint8Array(32768);
  for (let k = 0; k < 32768; k++) { const r = ((k >> 10) & 31) * 8 + 4, g = ((k >> 5) & 31) * 8 + 4, b = (k & 31) * 8 + 4; let bi = 0, bd = 1e9; for (let p = 0; p < 256; p++) { const q = top[p], dd = (q[0] - r) ** 2 * 3 + (q[1] - g) ** 2 * 4 + (q[2] - b) ** 2 * 2; if (dd < bd) { bd = dd; bi = p; if (!dd) break; } } lut[k] = bi; }
  return { pal: top, lut };
}
function gifLZW(idx) {
  const out = [], minCode = 8, clear = 256, eoi = 257; let size = 9, next = 258, dict = new Map(), cur = 0, bits = 0;
  const emit = (code) => { cur |= code << bits; bits += size; while (bits >= 8) { out.push(cur & 255); cur >>>= 8; bits -= 8; } };
  emit(clear); let w = idx[0];
  for (let i = 1; i < idx.length; i++) { const k = idx[i], key = w * 4096 + k, hit = dict.get(key);
    if (hit !== undefined) { w = hit; continue; }
    emit(w); if (next < 4096) { dict.set(key, next++); if (next > (1 << size) && size < 12) size++; } else { emit(clear); dict = new Map(); size = 9; next = 258; }
    w = k; }
  emit(w); emit(eoi); if (bits > 0) out.push(cur & 255);
  return { minCode, bytes: out };
}
function encodeGIF(frames, w, h, delays) {
  const { pal, lut } = gifPalette(frames), parts = [];
  const u8 = (...a) => parts.push(new Uint8Array(a)), u16 = (v) => [v & 255, (v >> 8) & 255];
  parts.push(new TextEncoder().encode('GIF89a')); u8(...u16(w), ...u16(h), 0xF7, 0, 0);
  parts.push(new Uint8Array(pal.flat()));
  u8(0x21, 0xFF, 11, ...new TextEncoder().encode('NETSCAPE2.0'), 3, 1, 0, 0, 0);
  frames.forEach((f, n) => {
    const d = f.data, idx = new Uint8Array(w * h);
    for (let i = 0, p = 0; p < idx.length; i += 4, p++) idx[p] = lut[((d[i] >> 3) << 10) | ((d[i + 1] >> 3) << 5) | (d[i + 2] >> 3)];
    u8(0x21, 0xF9, 4, 0, ...u16(delays[n]), 0, 0, 0x2C, 0, 0, 0, 0, ...u16(w), ...u16(h), 0);
    const { minCode, bytes } = gifLZW(idx); u8(minCode);
    for (let i = 0; i < bytes.length; i += 255) { const ch = bytes.slice(i, i + 255); parts.push(new Uint8Array([ch.length, ...ch])); }
    u8(0);
  });
  u8(0x3B); return new Blob(parts, { type: 'image/gif' });
}
async function exportGif() {
  if (ui.exporting) return; stopPlay(); ui.exporting = true;
  const status = body.querySelector('.vstatus');
  try {
    await preload(st); const s = JSON.parse(JSON.stringify(st)); const tl = timeline(s);
    const [vw, vh] = videoDims(s), k = 360 / Math.min(vw, vh), cw = Math.round(vw * k / 2) * 2, ch = Math.round(vh * k / 2) * 2;
    const cv = document.createElement('canvas'); cv.width = cw; cv.height = ch; const ctx = cv.getContext('2d', { willReadFrequently: true });
    const fps = 12, len = Math.min(tl.total, 30000), n = Math.ceil(len / (1000 / fps)), frames = [], delays = []; let last = '';
    for (let i = 0; i <= n; i++) {
      if (MEDIA.face) { const fv = MEDIA.face; fv.currentTime = ((i / fps) % (fv.duration || 1)); await new Promise((r) => { const to = setTimeout(r, 300); fv.addEventListener('seeked', () => { clearTimeout(to); r(); }, { once: true }); }); }
      videoFrame(ctx, cw, ch, s, frameAt(s, tl, Math.min(i * 1000 / fps, len)));
      const img = ctx.getImageData(0, 0, cw, ch), sig = img.data.length + ':' + crc32(img.data.subarray(0, img.data.length));
      if (sig === last && frames.length) delays[delays.length - 1] += Math.round(100 / fps); else { frames.push(img); delays.push(Math.round(100 / fps)); last = sig; }
      if (status) status.textContent = `Making GIF… ${Math.round((i / n) * 100)}%`;
      if (i % 6 === 0) await new Promise((r) => setTimeout(r));
    }
    delays[delays.length - 1] += 150;
    if (status) status.textContent = 'Compressing GIF…'; await new Promise((r) => setTimeout(r));
    download(encodeGIF(frames, cw, ch, delays), `${fileBase(s)}.gif`);
    if (status) status.textContent = len < tl.total ? 'GIF saved (first 30 seconds).' : 'GIF saved.'; toast('GIF downloaded');
  } catch (e) { toast('Could not make the GIF'); if (status) status.textContent = ''; }
  ui.exporting = false;
}
function pickMime() {
  if (!window.MediaRecorder) return null;
  return ['video/mp4;codecs=avc1.640028', 'video/mp4;codecs=avc1.42E01E', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'].find((t) => MediaRecorder.isTypeSupported(t)) || null;
}

/* ───────────────────────── script assistant ───────────────────────── */
const SCRIPTS = {
  funny: [
    [['A', 'Why is there a goat in your backyard'], ['B', 'Define "goat"'], ['A', '4 legs. Beard. Currently eating your hammock'], ['B', 'Oh that\'s Gerald'], ['A', 'WHO IS GERALD'], ['B', 'He came with the house 🤷'], ['A', 'You never mentioned a goat'], ['B', 'You never asked'], ['A', 'He just looked at me through the window'], ['B', 'Don\'t make eye contact. He sees it as a challenge'], ['A', 'TOO LATE'], ['B', 'Run. 🏃']],
    [['A', 'Did you just text my mom "love you too babe"'], ['B', 'I thought it was you'], ['A', 'She replied'], ['B', 'Oh no'], ['A', '"Who is this??"'], ['B', 'Tell her it was autocorrect'], ['A', 'Autocorrect to BABE?'], ['B', 'Say my phone is possessed'], ['A', 'She wants to meet you now'], ['B', 'I\'m moving to another country 😭']],
  ],
  drama: [
    [['A', 'We need to talk.'], ['B', 'That\'s never good. What happened?'], ['A', 'I know what you did.'], ['B', '…what are you talking about'], ['A', 'Don\'t play dumb. I saw the fridge.'], ['B', 'Okay listen'], ['A', 'That was MY birthday cake'], ['B', 'It said "Happy Birthday" I thought it was for everyone'], ['A', 'It had MY NAME on it'], ['B', 'I ate around your name 🥲']],
    [['A', 'Are you awake?'], ['B', 'Yeah, why?'], ['A', 'I wasn\'t going to say anything but I can\'t keep it in'], ['B', 'You\'re scaring me'], ['A', 'I got the job. In Tokyo.'], ['B', 'WAIT WHAT'], ['B', 'That\'s amazing!!'], ['A', 'I leave in 3 weeks'], ['B', '…3 weeks?'], ['A', 'Come with me.']],
  ],
  romance: [
    [['A', 'So… I had a really good time tonight'], ['B', 'Me too 😊'], ['A', 'Sorry I spilled the soup on you'], ['B', 'Honestly it was the highlight'], ['A', 'Can I make it up to you?'], ['B', 'Depends. Is there soup involved'], ['A', 'Zero soup. I promise.'], ['B', 'Then yes ❤️']],
    [['A', 'I miss you'], ['B', 'Miss you more. 5,000 miles is too far'], ['A', 'What are you doing right now?'], ['B', 'Lying in bed, why?'], ['A', 'Look out your window'], ['B', '…'], ['B', 'NO WAY'], ['B', 'ARE YOU HERE?!'], ['A', 'Open the door 🌹']],
  ],
  horror: [
    [['A', 'Why did you text me from your room? I can hear you downstairs'], ['B', 'I\'m not home. I\'m at work'], ['A', 'Stop joking'], ['A', 'Someone is walking around the kitchen'], ['B', 'I\'m serious. I\'m at work. Call me'], ['A', 'The steps stopped'], ['A', 'Someone is at my door'], ['B', 'Lock it. Calling the police now'], ['A', 'They just whispered my name'], ['A', 'In your voice.']],
    [['A', 'Hey who\'s that standing behind you in your profile pic?'], ['B', 'What? There\'s nobody behind me'], ['A', 'Look again. Near the door'], ['B', 'I took that photo alone. In my apartment.'], ['A', 'Then who is that'], ['B', 'I just checked the photo'], ['B', 'There\'s nobody there'], ['A', 'Not anymore.']],
  ],
  mystery: [
    [['A', 'Did you order a package? There\'s a box with your name on the porch'], ['B', 'No…'], ['A', 'It\'s ticking'], ['B', 'DON\'T TOUCH IT'], ['A', 'Too late I opened it'], ['B', 'AND???'], ['A', 'It\'s a clock. And a note'], ['B', 'What does it say'], ['A', '"You have 24 hours to remember what you did."']],
  ],
  prank: [
    [['A', 'I think I just accidentally sent our meme chat to my boss'], ['B', 'Which one'], ['A', 'The one with his face photoshopped on a potato'], ['B', '💀💀💀'], ['A', 'He\'s typing'], ['B', 'Pack your desk'], ['A', 'He replied'], ['B', 'WHAT DID HE SAY'], ['A', '"Make my potato more handsome. Promotion pending."'], ['B', 'Legend 😂']],
  ],
};

/* ───────────────────────── UI ───────────────────────── */
await IMG.ready;
const APP = root.dataset.layout === 'app';
const QS = new URLSearchParams(location.search);
const ALLP = [...CHAT, ...POST, ...COMMENTS, ...XPLAT];
const PLATFORM = APP && ALLP.includes(QS.get('platform')) ? QS.get('platform') : (root.dataset.platform || 'whatsapp');
let st, docs = [], active = 0;
const docName = (s) => `${LABELS[s.platform]} ${isPost(s) || s.platform === 'aichat' ? '' : 'Chat'}`.trim();
if (APP) {
  docs = LS.get('cs_docs', []) || [];
  if (!docs.length) docs = [{ id: uid(), name: '', state: LS.get('cs_state_v1') || defaultState(PLATFORM) }];
  active = clamp(LS.get('cs_docs_active', 0) | 0, 0, docs.length - 1);
  { const imp = QS.get('from') === 'embed' && LS.get('cs_import', null); if (imp && imp.platform) { docs.push({ id: uid(), name: '', state: imp }); active = docs.length - 1; LS.set('cs_import', null); } }
  st = merge(docs[active].state, docs[active].state?.platform || PLATFORM);
  if (ALLP.includes(QS.get('platform'))) st.platform = QS.get('platform');
  { const qm = QS.get('mode'); const qk = KINDS.find((k) => k[0] === qm); if (qk && modeOf(st) !== qm) st.platform = qk[2][0]; }
} else {
  const saved0 = LS.get('cs_state_v1');
  st = merge(saved0, PLATFORM);
  st.platform = PLATFORM;
  if (!saved0 && root.dataset.lang === 'es') { st.subtitle = 'en línea'; st.meName = 'Tú'; st.messages = [{ type: 'date', text: 'Hoy' }, { from: 'them', text: '¿Al final vienes esta noche? 👀', time: '9:32' }, { from: 'me', text: '¡¡Sí!! Salgo en 10 min', time: '9:33' }, { from: 'me', text: '¿Llevo algo?', time: '9:33' }, { from: 'them', text: 'Solo algo de picar. Y ese juego de mesa del que tanto presumes 😂', time: '9:35' }, { from: 'me', text: 'Dalo por hecho. Prepárate para perder 😎', time: '9:36', reaction: '😂' }, { from: 'them', type: 'voice', dur: '0:14', time: '9:38' }, { from: 'me', text: 'Voy de camino 🚗', time: '9:41', status: 'delivered' }].map(mkMsg); }
  if (root.dataset.group === '1' && !st.group) { st.group = true; st.title = 'Roommates 🏠'; st.subtitle = ''; st.messages = groupSample(); }
}
st.colors = st.colors || { out: '', outText: '', in: '', inText: '' };
const KEEP_TABS = ['Video', 'Script'];
const QTAB = new URLSearchParams(location.search).get('tab');
const ui = { tab: root.dataset.startTab || (KEEP_TABS.includes(QTAB) && !isPost(st) ? QTAB : '') || (isPost(st) ? 'Post' : 'Chat'), playing: false, exporting: false, scale: 3,
  view: 'editor', step: 'chat', open: { format: true, contact: false, messages: true, display: false, settings: false, post: true }, compose: 'write', ctype: 'text', sendAs: 'me', openMsg: null, pop: null };
const OLD_TAB = { Video: 'Download', Script: 'Chat', Style: 'Layout' };
if (!isPost(st) && OLD_TAB[ui.tab]) { if (ui.tab === 'Script') ui.xscript = true; ui.tab = OLD_TAB[ui.tab]; }
if (ui.tab === 'Download') st.video.format = st.video.format || '9:16';
if (isPost(st)) { if (ui.tab === 'Library') ui.xlib = true; if (!['Layout', 'Post', 'Download'].includes(ui.tab)) ui.tab = ui.tab === 'Video' ? 'Download' : 'Post'; }

/* ───────── app language (UI labels) ───────── */
const LANGS = [['en', 'English'], ['es', 'Español'], ['fr', 'Français'], ['ar', 'العربية'], ['pt-BR', 'Português (BR)'], ['de', 'Deutsch'], ['ja', '日本語'], ['id', 'Bahasa Indonesia'], ['tr', 'Türkçe'], ['zh-CN', '简体中文'], ['vi', 'Tiếng Việt']];
const I18N_KEYS = ['Editor', 'Projects', 'Gallery', 'Library', 'Export', 'Theme', 'Site', 'Format', 'Type', 'Platform', 'Chat', 'AI Chat', 'Email', 'Screens', 'Comments', 'Story', 'Post', 'Inbox', 'Activity', 'Feed', 'Profile', 'Contact info', 'Messages', 'Display', 'Settings', 'Private', 'Group', 'Text', 'Photo', 'Sticker', 'More', 'Play', 'Show end result', 'Restart from beginning', 'Full screen', 'Timing', 'Audio settings', 'Preview', 'Video', 'More platforms', 'Show less', 'Language', 'Start fresh', 'Verified badge', 'Save as character', 'Your photo', 'Unread messages', 'Typing speed', 'Pause before typing', 'Sound', 'Typing clicks', 'Sent sound', 'Received sound', 'Screen shape', 'Output size', 'Appearance', 'Edit', 'Done'];
const I18N = {
  es: ['Editor', 'Proyectos', 'Galería', 'Biblioteca', 'Exportar', 'Tema', 'Sitio', 'Formato', 'Tipo', 'Plataforma', 'Chat', 'Chat IA', 'Correo', 'Pantallas', 'Comentarios', 'Historia', 'Publicación', 'Bandeja', 'Actividad', 'Feed', 'Perfil', 'Contacto', 'Mensajes', 'Pantalla', 'Ajustes', 'Privado', 'Grupo', 'Texto', 'Foto', 'Sticker', 'Más', 'Reproducir', 'Ver resultado final', 'Reiniciar desde el principio', 'Pantalla completa', 'Tiempos', 'Audio', 'Vista previa', 'Vídeo', 'Más plataformas', 'Mostrar menos', 'Idioma', 'Empezar de cero', 'Insignia verificada', 'Guardar como personaje', 'Tu foto', 'Mensajes sin leer', 'Velocidad de escritura', 'Pausa antes de escribir', 'Sonido', 'Clics de teclado', 'Sonido de envío', 'Sonido de recepción', 'Forma de pantalla', 'Tamaño de salida', 'Apariencia', 'Editar', 'Listo'],
  fr: ['Éditeur', 'Projets', 'Galerie', 'Bibliothèque', 'Exporter', 'Thème', 'Site', 'Format', 'Type', 'Plateforme', 'Chat', 'Chat IA', 'E-mail', 'Écrans', 'Commentaires', 'Story', 'Publication', 'Boîte', 'Activité', 'Fil', 'Profil', 'Contact', 'Messages', 'Affichage', 'Réglages', 'Privé', 'Groupe', 'Texte', 'Photo', 'Sticker', 'Plus', 'Lire', 'Voir le résultat final', 'Recommencer depuis le début', 'Plein écran', 'Rythme', 'Audio', 'Aperçu', 'Vidéo', 'Plus de plateformes', 'Afficher moins', 'Langue', 'Repartir de zéro', 'Badge vérifié', 'Enregistrer comme personnage', 'Votre photo', 'Messages non lus', 'Vitesse de frappe', 'Pause avant de taper', 'Son', 'Clics de frappe', "Son d'envoi", 'Son de réception', "Forme d'écran", 'Taille de sortie', 'Apparence', 'Modifier', 'Terminé'],
  ar: ['المحرر', 'المشاريع', 'المعرض', 'المكتبة', 'تصدير', 'المظهر', 'الموقع', 'التنسيق', 'النوع', 'المنصة', 'دردشة', 'دردشة ذكاء', 'بريد', 'شاشات', 'تعليقات', 'قصة', 'منشور', 'الوارد', 'النشاط', 'الموجز', 'الملف', 'جهة الاتصال', 'الرسائل', 'العرض', 'الإعدادات', 'خاص', 'مجموعة', 'نص', 'صورة', 'ملصق', 'المزيد', 'تشغيل', 'عرض النتيجة', 'إعادة من البداية', 'ملء الشاشة', 'التوقيت', 'الصوت', 'معاينة', 'فيديو', 'منصات أكثر', 'عرض أقل', 'اللغة', 'ابدأ من جديد', 'شارة التوثيق', 'حفظ كشخصية', 'صورتك', 'رسائل غير مقروءة', 'سرعة الكتابة', 'توقف قبل الكتابة', 'الصوت', 'نقرات الكتابة', 'صوت الإرسال', 'صوت الاستلام', 'شكل الشاشة', 'حجم الإخراج', 'المظهر', 'تعديل', 'تم'],
  'pt-BR': ['Editor', 'Projetos', 'Galeria', 'Biblioteca', 'Exportar', 'Tema', 'Site', 'Formato', 'Tipo', 'Plataforma', 'Chat', 'Chat IA', 'E-mail', 'Telas', 'Comentários', 'Story', 'Post', 'Caixa', 'Atividade', 'Feed', 'Perfil', 'Contato', 'Mensagens', 'Exibição', 'Configurações', 'Privado', 'Grupo', 'Texto', 'Foto', 'Figurinha', 'Mais', 'Reproduzir', 'Ver resultado final', 'Reiniciar do começo', 'Tela cheia', 'Tempo', 'Áudio', 'Prévia', 'Vídeo', 'Mais plataformas', 'Mostrar menos', 'Idioma', 'Começar do zero', 'Selo verificado', 'Salvar como personagem', 'Sua foto', 'Mensagens não lidas', 'Velocidade de digitação', 'Pausa antes de digitar', 'Som', 'Cliques de digitação', 'Som de envio', 'Som de recebimento', 'Formato da tela', 'Tamanho de saída', 'Aparência', 'Editar', 'Pronto'],
  de: ['Editor', 'Projekte', 'Galerie', 'Bibliothek', 'Export', 'Design', 'Website', 'Format', 'Typ', 'Plattform', 'Chat', 'KI-Chat', 'E-Mail', 'Bildschirme', 'Kommentare', 'Story', 'Beitrag', 'Posteingang', 'Aktivität', 'Feed', 'Profil', 'Kontakt', 'Nachrichten', 'Anzeige', 'Einstellungen', 'Privat', 'Gruppe', 'Text', 'Foto', 'Sticker', 'Mehr', 'Abspielen', 'Endergebnis zeigen', 'Von vorn starten', 'Vollbild', 'Timing', 'Audio', 'Vorschau', 'Video', 'Weitere Plattformen', 'Weniger anzeigen', 'Sprache', 'Neu beginnen', 'Verifiziert-Abzeichen', 'Als Figur speichern', 'Dein Foto', 'Ungelesene Nachrichten', 'Tippgeschwindigkeit', 'Pause vor dem Tippen', 'Ton', 'Tippgeräusche', 'Sendeton', 'Empfangston', 'Bildschirmform', 'Ausgabegröße', 'Darstellung', 'Bearbeiten', 'Fertig'],
  ja: ['エディター', 'プロジェクト', 'ギャラリー', 'ライブラリ', '書き出し', 'テーマ', 'サイト', '形式', 'タイプ', 'プラットフォーム', 'チャット', 'AIチャット', 'メール', '画面', 'コメント', 'ストーリー', '投稿', '受信箱', 'アクティビティ', 'フィード', 'プロフィール', '連絡先', 'メッセージ', '表示', '設定', '個人', 'グループ', 'テキスト', '写真', 'スタンプ', 'その他', '再生', '完成形を表示', '最初から再生', '全画面', 'タイミング', 'オーディオ', 'プレビュー', '動画', 'さらに表示', '表示を減らす', '言語', '新しく始める', '認証バッジ', 'キャラクターとして保存', 'あなたの写真', '未読メッセージ', '入力速度', '入力前の間', 'サウンド', 'タイピング音', '送信音', '受信音', '画面の形', '出力サイズ', '外観', '編集', '完了'],
  id: ['Editor', 'Proyek', 'Galeri', 'Pustaka', 'Ekspor', 'Tema', 'Situs', 'Format', 'Jenis', 'Platform', 'Chat', 'Chat AI', 'Email', 'Layar', 'Komentar', 'Story', 'Postingan', 'Kotak masuk', 'Aktivitas', 'Feed', 'Profil', 'Kontak', 'Pesan', 'Tampilan', 'Pengaturan', 'Pribadi', 'Grup', 'Teks', 'Foto', 'Stiker', 'Lainnya', 'Putar', 'Lihat hasil akhir', 'Mulai ulang dari awal', 'Layar penuh', 'Waktu', 'Audio', 'Pratinjau', 'Video', 'Platform lain', 'Tampilkan lebih sedikit', 'Bahasa', 'Mulai baru', 'Lencana terverifikasi', 'Simpan sebagai karakter', 'Foto kamu', 'Pesan belum dibaca', 'Kecepatan mengetik', 'Jeda sebelum mengetik', 'Suara', 'Klik ketikan', 'Suara kirim', 'Suara terima', 'Bentuk layar', 'Ukuran keluaran', 'Tampilan', 'Ubah', 'Selesai'],
  tr: ['Düzenleyici', 'Projeler', 'Galeri', 'Kitaplık', 'Dışa aktar', 'Tema', 'Site', 'Biçim', 'Tür', 'Platform', 'Sohbet', 'YZ sohbet', 'E-posta', 'Ekranlar', 'Yorumlar', 'Hikâye', 'Gönderi', 'Gelen kutusu', 'Etkinlik', 'Akış', 'Profil', 'Kişi', 'Mesajlar', 'Görünüm', 'Ayarlar', 'Özel', 'Grup', 'Metin', 'Fotoğraf', 'Çıkartma', 'Daha fazla', 'Oynat', 'Sonucu göster', 'Baştan başlat', 'Tam ekran', 'Zamanlama', 'Ses', 'Önizleme', 'Video', 'Diğer platformlar', 'Daha az göster', 'Dil', 'Sıfırdan başla', 'Doğrulanmış rozet', 'Karakter olarak kaydet', 'Fotoğrafın', 'Okunmamış mesajlar', 'Yazma hızı', 'Yazmadan önce bekleme', 'Ses', 'Tuş sesleri', 'Gönderme sesi', 'Alma sesi', 'Ekran şekli', 'Çıktı boyutu', 'Görünüm', 'Düzenle', 'Bitti'],
  'zh-CN': ['编辑器', '项目', '图库', '素材库', '导出', '主题', '网站', '格式', '类型', '平台', '聊天', 'AI 聊天', '邮件', '屏幕', '评论', '快拍', '帖子', '收件箱', '动态', '信息流', '个人主页', '联系人', '消息', '显示', '设置', '私聊', '群聊', '文字', '照片', '贴纸', '更多', '播放', '显示最终效果', '从头开始', '全屏', '节奏', '音频', '预览', '视频', '更多平台', '收起', '语言', '重新开始', '认证徽章', '保存为角色', '你的头像', '未读消息', '打字速度', '打字前停顿', '声音', '打字声', '发送音效', '接收音效', '屏幕形状', '输出尺寸', '外观', '编辑', '完成'],
  vi: ['Trình sửa', 'Dự án', 'Thư viện ảnh', 'Thư viện', 'Xuất', 'Giao diện', 'Trang', 'Định dạng', 'Loại', 'Nền tảng', 'Trò chuyện', 'Chat AI', 'Email', 'Màn hình', 'Bình luận', 'Tin', 'Bài đăng', 'Hộp thư', 'Hoạt động', 'Bảng tin', 'Hồ sơ', 'Liên hệ', 'Tin nhắn', 'Hiển thị', 'Cài đặt', 'Riêng tư', 'Nhóm', 'Văn bản', 'Ảnh', 'Nhãn dán', 'Thêm', 'Phát', 'Xem kết quả', 'Phát lại từ đầu', 'Toàn màn hình', 'Thời gian', 'Âm thanh', 'Xem trước', 'Video', 'Thêm nền tảng', 'Thu gọn', 'Ngôn ngữ', 'Bắt đầu lại', 'Huy hiệu xác minh', 'Lưu thành nhân vật', 'Ảnh của bạn', 'Tin chưa đọc', 'Tốc độ gõ', 'Dừng trước khi gõ', 'Âm thanh', 'Tiếng gõ phím', 'Âm gửi', 'Âm nhận', 'Hình dạng màn hình', 'Kích thước xuất', 'Giao diện', 'Sửa', 'Xong'],
};
/* longer Spanish list, used on Spanish pages (data-lang="es") and by the studio's Español menu; drafted for review by a fluent speaker */
const I18N_MORE = { es: {"Size, shape and more options":"Tamaño, forma y más opciones","Tap Download below when you are ready.":"Toca Descargar abajo cuando quieras.","Making your video… keep this page open.":"Creando tu vídeo… mantén esta página abierta.","What do you want to download?":"¿Qué quieres descargar?","Picture":"Imagen","What you see on the phone screen":"Lo que ves en la pantalla del móvil","Whole chat":"Chat completo","One tall picture of the full conversation":"Una imagen larga con toda la conversación","Messages appear one by one, with sound":"Los mensajes aparecen uno a uno, con sonido","Not supported in this browser":"No compatible con este navegador","The post as a PNG image":"La publicación como imagen PNG","All slides":"Todas las diapositivas","Every slide as a PNG, in one ZIP file":"Cada diapositiva en PNG, en un archivo ZIP","Cancel":"Cancelar","More download options":"Más opciones de descarga","Choose a picture, the whole chat or a video next.":"Después eliges imagen, chat completo o vídeo.","Saves the post as a picture.":"Guarda la publicación como imagen.","Download":"Descargar","Want a different shape or size? Change it below first.":"¿Quieres otra forma o tamaño? Cámbialo abajo primero.","Download PNG":"Descargar PNG","Making your picture…":"Creando tu imagen…","Still making your picture…":"Todavía creando tu imagen…","Tap Save, then choose “Save Image”. Or press and hold the picture and choose “Save to Photos”.":"Toca Guardar y elige «Guardar imagen». O mantén pulsada la imagen y elige «Guardar en Fotos».","Press and hold the picture, then choose “Save to Photos”.":"Mantén pulsada la imagen y elige «Guardar en Fotos».","Couldn’t make the picture on this device. Try a smaller size or turn off the long screenshot.":"No se pudo crear la imagen en este dispositivo. Prueba un tamaño menor o desactiva la captura larga.","Close":"Cerrar","Your video is ready":"Tu vídeo está listo","Your image is ready":"Tu imagen está lista","Your file is ready":"Tu archivo está listo","Tap Save, then choose “Save Video” to put it in Photos.":"Toca Guardar y elige «Guardar vídeo» para tenerlo en Fotos.","Tap Save, then choose “Save Image” to put it in Photos.":"Toca Guardar y elige «Guardar imagen» para tenerla en Fotos.","Tap Save to download it.":"Toca Guardar para descargarlo.","Save":"Guardar","Couldn’t save on this device: browser storage is full. Downloads still work. Delete old projects to free space.":"No se pudo guardar en este dispositivo: el almacenamiento del navegador está lleno. Las descargas siguen funcionando. Borra proyectos antiguos para liberar espacio.","Dual SIM (two signal bars)":"Doble SIM (dos barras de señal)","SIM 2 network power":"Cobertura de la SIM 2","Characters, stickers and projects":"Personajes, stickers y proyectos","The phone frame, names and photos are in the next step with the rest of the content.":"El marco del teléfono, los nombres y las fotos están en el siguiente paso, con el resto del contenido.","Appearance":"Apariencia","Layout":"Diseño","Download":"Descargar","Next":"Siguiente","Status bar and appearance":"Barra de estado y aspecto","Output":"Salida","Image (PNG)":"Imagen (PNG)","Copy image":"Copiar imagen","Share":"Compartir","Templates, scenes and projects":"Plantillas, escenas y proyectos","Write a script or import text":"Escribir un guion o importar texto","Pick the size, then save it as an image or a video.":"Elige el tamaño y guárdalo como imagen o vídeo.","Image size is in the More menu under the preview.":"El tamaño de imagen está en el menú Más, debajo de la vista previa.","Type here ↓":"Escribe aquí ↓","Name":"Nombre","online":"en línea","Hidden":"Oculto","Cartoon avatar":"Avatar de dibujo","Make a simple illustrated face":"Crea una cara ilustrada sencilla","Duration":"Duración","Roommates 🏠":"Compis de piso 🏠","Keyboard: focus the preview, use the up and down arrow keys to pick a message, Enter to open its menu, Page Up and Page Down to scroll.":"Teclado: selecciona la vista previa, usa las flechas arriba y abajo para elegir un mensaje, Intro para abrir su menú, y Re Pág y Av Pág para desplazarte.","For entertainment purposes only · rendered on your device, nothing is uploaded · not affiliated with any app shown.":"Solo para entretenimiento · se crea en tu dispositivo, no se sube nada · sin relación con ninguna de las apps que aparecen.","Upload Your avatar (Discord & groups)":"Subir tu avatar (Discord y grupos)","Your avatar (Discord & groups) image URL":"URL de tu avatar (Discord y grupos)","Upload Upload sticker":"Subir sticker","Upload sticker image URL":"URL del sticker","Make the second chat, press “Share link”, then paste the link here. Scenes slide from one to the next.":"Crea el segundo chat, pulsa «Enlace para compartir» y pega el enlace aquí. Las escenas se deslizan de una a otra.","For captions under the phone, write one in a message’s “Caption” field (Video section of each message). It stays until the next caption.":"Para poner subtítulos, escribe uno en el campo «Subtítulo del vídeo» de un mensaje. Se mantiene hasta el siguiente subtítulo.","Music and your video stay in this tab only; nothing is uploaded or saved. Use music you have the rights to. Your clip plays muted and loops.":"La música y tu vídeo solo se quedan en esta pestaña: no se suben ni se guardan. Usa música sobre la que tengas derechos. Tu clip se reproduce sin sonido y en bucle.","Download this chat drawn in other chat apps, one PNG per app, in a ZIP.":"Descarga este chat dibujado en otras apps de mensajería, un PNG por app, en un ZIP.","in the contact name and messages, then choose a CSV file whose first row has the same column names. You get one PNG per row (up to 200) in a ZIP.":"en el nombre del contacto y en los mensajes, y elige un archivo CSV cuya primera fila tenga esos mismos nombres de columna. Obtendrás un PNG por fila (hasta 200) en un ZIP.","Everyday example chats to start from. Picking one replaces the current messages; your contact name and photo stay.":"Chats cotidianos de ejemplo para empezar (en inglés). Al elegir uno se sustituyen los mensajes; el nombre y la foto del contacto se mantienen.","Save the current person (name, photo, cartoon, streak, badge) and reuse them on any screen: chats, profiles, stories, posts and chat lists.":"Guarda la persona actual (nombre, foto, dibujo, racha, insignia) y reutilízala en cualquier pantalla: chats, perfiles, historias, publicaciones y listas de chats.","Script assistant":"Asistente de guion","Generates a starter story using your contact name. Replaces the current messages.":"Genera una historia de inicio (en inglés) con el nombre de tu contacto. Sustituye los mensajes actuales.","Genre":"Género","Import from text":"Importar desde texto","(or your name) for your side,":"(o tu nombre) para tu lado,","for a date line. Several names → group chat.":"para una línea de fecha. Varios nombres → chat de grupo.","Convert to chat":"Convertir en chat","Calls":"Llamadas","Time":"Hora","Replace the current chat with “":"Sustituir el chat actual por «","Style":"Estilo","Script":"Guion","Group name":"Nombre del grupo","Status line":"Línea de estado","Profile photo":"Foto de perfil","Upload":"Subir","JPG, PNG, GIF or WebP · drop or paste an image here":"JPG, PNG, GIF o WebP · suelta o pega una imagen aquí","Your name":"Tu nombre","Members":"Miembros","+ Add member":"+ Añadir miembro","Date line":"Línea de fecha","Story reply · earlier version":"Respuesta a historia · versión anterior","Reply to a story":"Responder a una historia","Show the earlier version above it (iMessage style)":"Mostrar la versión anterior encima (estilo iMessage)","Edited":"Editado","Hide time":"Ocultar hora","+ Them":"+ Contacto","+ Me":"+ Yo","+ Date line":"+ Línea de fecha","Clear all":"Borrar todo","Sending as":"Enviando como","You":"Tú","Release to add the voice note · move away to cancel":"Suelta para añadir la nota de voz · aléjate para cancelar","Send as":"Enviar como","Photos":"Fotos","Camera":"Cámara","Voice note":"Nota de voz","Voice call":"Llamada de voz","Video call":"Videollamada","Missed call":"Llamada perdida","Document":"Documento","Contact":"Contacto","Link":"Enlace","Snap status":"Estado de Snap","Saved line":"Línea de guardado","Encryption note":"Aviso de cifrado","Disappearing":"Mensajes temporales","Poll":"Encuesta","Location":"Ubicación","Size":"Tamaño","Download PNG":"Descargar PNG","Copy":"Copiar","Screens ZIP":"Pantallas en ZIP","👁 View-only link":"👁 Enlace de solo lectura","🔗 Share link":"🔗 Enlace para compartir","▶ Play":"▶ Reproducir","Look":"Aspecto","Dark mode":"Modo oscuro","Long screenshot (whole conversation in one image)":"Captura larga (toda la conversación en una imagen)","Chat wallpaper":"Fondo del chat","Your avatar (Discord & groups)":"Tu avatar (Discord y grupos)","Preview & output":"Vista previa y salida","OS":"Sistema","Fills video":"Llena el vídeo","Tall":"Alta","Device":"Dispositivo","Social":"Redes","“Fictional mockup” label":"Etiqueta «Maqueta ficticia»","Status bar":"Barra de estado","Messages only":"Solo mensajes","Conversation date":"Fecha de la conversación","Message times":"Horas de los mensajes","Payments button (₹)":"Botón de pagos (₹)","Date, clock & phone status":"Fecha, reloj y estado del teléfono","Date":"Fecha","Start time":"Hora de inicio","Today":"Hoy","Yesterday":"Ayer","Now":"Ahora","Clock format":"Formato de hora","Auto":"Automático","12-hour":"12 horas","24-hour":"24 horas","Timestamp separator":"Separador de la hora","Changes message timestamps. The phone clock stays the same.":"Cambia la hora de los mensajes. El reloj del teléfono no cambia.","Auto-step message times (new messages +1 min)":"Avanzar la hora automáticamente (mensajes nuevos +1 min)","↻ Rebuild the message timeline":"↻ Rehacer las horas de los mensajes","Rewrites every message time from the start time, one minute apart.":"Reescribe la hora de cada mensaje desde la hora de inicio, con un minuto de diferencia.","Status-bar clock":"Reloj de la barra de estado","Battery":"Batería","Full":"Llena","Low":"Baja","Critical":"Crítica","Network type":"Tipo de red","Network power":"Cobertura","Weak":"Débil","No signal":"Sin señal","Tips":"Consejos","Messages made only of 1–3 emoji render large, without a bubble.":"Los mensajes de solo 1 a 3 emojis se ven grandes, sin burbuja.","Arabic, Hebrew and Persian text renders right-to-left automatically.":"El texto en árabe, hebreo y persa se escribe de derecha a izquierda automáticamente.","Switch app style at the top — your conversation is kept.":"Cambia el estilo de app arriba: la conversación se conserva.","Chat video":"Vídeo de chat","Resolution":"Resolución","Frame rate":"Fotogramas por segundo","Speed":"Velocidad","Show typing indicator before their messages":"Mostrar «escribiendo…» antes de sus mensajes","Play the call screen before call messages":"Mostrar la pantalla de llamada antes de las llamadas","Type out my messages in the input bar":"Escribir mis mensajes en la barra de texto","Background":"Fondo","Scenes, captions & extras":"Escenas, subtítulos y extras","Start with":"Empezar con","End with":"Terminar con","Then show another chat":"Después, mostrar otro chat","Add chat":"Añadir chat","Show finger taps (send button, answering calls)":"Mostrar toques del dedo (enviar, contestar llamadas)","Title at the top":"Título arriba","Background music":"Música de fondo","Choose audio file":"Elegir archivo de audio","Your face in a corner":"Tu cara en una esquina","Choose a video of you":"Elegir un vídeo tuyo","▶ Preview":"▶ Vista previa","Export video":"Exportar vídeo","GIF":"GIF","Exports as MP4 — free, no watermark.":"Se exporta en MP4: gratis y sin marca de agua.","Templates":"Plantillas","Starter chat":"Chat de inicio","Starter":"Inicio","Group chat":"Chat de grupo","Typo & pause demo":"Errata y pausa","New chat":"Chat nuevo","Everyday scene":"Escena cotidiana","Missed call, then call back":"Llamada perdida y devolución","Voice notes":"Notas de voz","Oops, deleted":"Uy, eliminado","Pinned plan":"Plan fijado","Funny 1":"Humor 1","Funny 2":"Humor 2","Story script":"Guion de historia","Drama 1":"Drama 1","Drama 2":"Drama 2","Romance 1":"Romance 1","Romance 2":"Romance 2","Horror 1":"Terror 1","Horror 2":"Terror 2","Mystery":"Misterio","Prank":"Broma","No templates match.":"Ninguna plantilla coincide.","Batch & copies":"Lotes y copias","This chat in 8 apps (ZIP)":"Este chat en 8 apps (ZIP)","Many versions from a spreadsheet: write placeholders like":"Muchas versiones desde una hoja de cálculo: escribe marcadores como","or":"o","Choose CSV file":"Elegir archivo CSV","Starting scenes":"Escenas iniciales","Encryption note and a first hello":"Aviso de cifrado y un primer saludo","Plays the call screen in videos":"Muestra la pantalla de llamada en los vídeos","Back-and-forth voice messages":"Notas de voz de ida y vuelta","A message deleted for everyone":"Un mensaje eliminado para todos","Trip details pinned at the top":"Detalles del viaje fijados arriba","Characters":"Personajes","No characters yet.":"Aún no hay personajes.","+ Save current person":"+ Guardar persona actual","Stickers":"Stickers","Upload PNG stickers to reuse them.":"Sube stickers PNG para reutilizarlos.","Upload sticker":"Subir sticker","Project name":"Nombre del proyecto","Save project":"Guardar proyecto","No saved projects.":"No hay proyectos guardados.","Import JSON":"Importar JSON","Export current JSON":"Exportar JSON actual","App style":"Estilo de app","Chat type":"Tipo de chat","Auto: member names":"Automático: nombres de los miembros","Upload Profile photo":"Subir foto de perfil","Paste URL":"Pegar URL","Profile photo image URL":"URL de la foto de perfil","Colour":"Color","Member name":"Nombre del miembro","Upload avatar (or drop an image)":"Subir avatar (o soltar una imagen)","Message type":"Tipo de mensaje","Move up":"Subir","Move down":"Bajar","Duplicate":"Duplicar","Delete":"Eliminar","Date text":"Texto de la fecha","Group event":"Evento del grupo","Side":"Lado","Sender":"Remitente","Message":"Mensaje","Message text":"Texto del mensaje","Story label":"Etiqueta de la historia","Earlier version of this message (optional)":"Versión anterior de este mensaje (opcional)","Earlier version":"Versión anterior","Video caption (optional)":"Subtítulo del vídeo (opcional)","Video caption":"Subtítulo del vídeo","Time":"Hora","Reaction emoji":"Emoji de reacción","Reaction":"Reacción","Delay s":"Retraso (s)","Video: seconds before this message appears":"Vídeo: segundos antes de que aparezca este mensaje","Video delay":"Retraso en el vídeo","Forwarded":"Reenviado","Reply to":"Responder a","Receipt":"Confirmación","Live mockup preview":"Vista previa de la maqueta","Switch who is sending":"Cambiar quién envía","Type here, press Enter":"Escribe aquí y pulsa Intro","Type a message in the phone":"Escribe un mensaje en el teléfono","Photo, voice note, call…":"Foto, nota de voz, llamada…","Add a photo or more":"Añadir una foto u otra cosa","Add message (hold for a voice note)":"Añadir mensaje (mantén pulsado para una nota de voz)","Cancel reply":"Cancelar respuesta","Long chat? Save it as a series of phone screenshots in a ZIP":"¿Chat largo? Guárdalo como varias capturas de pantalla en un ZIP","Undo (Ctrl+Z)":"Deshacer (Ctrl+Z)","Undo":"Deshacer","Redo (Ctrl+Y)":"Rehacer (Ctrl+Y)","Redo":"Rehacer","Copy a link that shows this mockup without the editor":"Copia un enlace que muestra esta maqueta sin el editor","Copy a link that opens this mockup in the studio. It lives in the link itself; nothing is uploaded.":"Copia un enlace que abre esta maqueta en el estudio. Todo va dentro del enlace; no se sube nada.","Upload Chat wallpaper":"Subir fondo del chat","Chat wallpaper image URL":"URL del fondo del chat","Paste a DummyDetail share link":"Pega un enlace para compartir de DummyDetail","Share link of the next chat":"Enlace del siguiente chat","e.g. When your group chat finds out…":"p. ej., Cuando tu grupo se entera…","Short looping GIF, up to 30 seconds":"GIF corto en bucle, hasta 30 segundos","Search templates, e.g. party, landlord, group":"Buscar plantillas (en inglés), p. ej., party, group","Search templates":"Buscar plantillas","Episode 1":"Episodio 1","Copied":"Copiado","Link copied":"Enlace copiado","Saved":"Guardado"} };
const I18N_TABLE = {};
const i18nTable = (l) => I18N_TABLE[l] || (I18N_TABLE[l] = Object.assign(Object.fromEntries(I18N[l] ? I18N_KEYS.map((k, i) => [k, I18N[l][i]]) : []), I18N_MORE[l] || {}));
const tr = (t) => (uiLang === 'en' ? t : i18nTable(uiLang)[t] ?? t);
let uiLang = (() => { if (root.dataset.layout !== 'app') return root.dataset.lang || 'en'; try { const q = new URLSearchParams(location.search).get('lang'); if (q && LANGS.some((x) => x[0] === q)) { localStorage.setItem('cs_lang', q); return q; } return localStorage.getItem('cs_lang') || 'en'; } catch { return 'en'; } })();
const i18nOrig = new WeakMap();
function i18n(el) {
  if (!el) return;
  const tab = i18nTable(uiLang), map = uiLang !== 'en';
  el.querySelectorAll('[placeholder],[title],[aria-label]').forEach((e) => { for (const a of ['placeholder', 'title', 'aria-label']) { const v = e.getAttribute(a); if (v == null) continue; const o = e.dataset['i18n' + a.replace('-', '')] ?? v; const out = map && Object.hasOwn(tab, o.trim()) ? tab[o.trim()] : o; if (out !== v) { e.dataset['i18n' + a.replace('-', '')] = o; e.setAttribute(a, out); } } });
  const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  for (let n = w.nextNode(); n; n = w.nextNode()) {
    if (n.parentElement?.closest('canvas,textarea,script,style,.ap-docs')) continue;
    const en = i18nOrig.has(n) ? i18nOrig.get(n) : n.nodeValue;
    const k = en.trim(); if (!k) continue;
    if (!Object.hasOwn(tab, k) && !i18nOrig.has(n)) continue;
    i18nOrig.set(n, en);
    const out = map && Object.hasOwn(tab, k) ? en.replace(k, tab[k]) : en;
    if (n.nodeValue !== out) n.nodeValue = out;
  }
}
function setLang(l) {
  uiLang = l; try { localStorage.setItem('cs_lang', l); } catch {}
  document.documentElement.lang = l === 'en' ? 'en' : l;
  i18n(root);
}

// Embedded editor: chat, post and comment pages share one chip row; other types show only their own styles.
const KIND_OF = (p) => (KINDS.find((k) => k[2].includes(p)) || ['chat'])[0];
const embedChips = () => { const k = KIND_OF(PLATFORM); if (root.dataset.startTab || root.dataset.group === '1' || root.dataset.lang) return CHAT.includes(PLATFORM) ? CHAT : [PLATFORM, ...CHAT]; if (['chat', 'post', 'comments'].includes(k)) { const base = k === 'chat' ? CORE_CHAT : k === 'post' ? POST : COMMENTS; return base.includes(PLATFORM) ? base : [PLATFORM, ...base]; } return KINDS.find((x) => x[0] === k)[2]; };
// Each style has its own page: on content pages the chips are links, so the URL changes and the edits carry over (saved state).
// Pages that open a specific tab or group mode (video, story, group chat) switch in place instead.
let LINKS = {}; try { LINKS = JSON.parse(root.dataset.links || '{}'); } catch {}
const chipLink = (p) => (!APP && LINKS[p] && LINKS[p] !== location.pathname ? LINKS[p] + (KEEP_TABS.includes(root.dataset.startTab) ? `?tab=${root.dataset.startTab}` : '') : '');
const DPR = Math.min(2, window.devicePixelRatio || 1) * 1.25;
if (root.dataset.layout === 'examples') { renderExamples(); return; }
/* examples gallery: our own sample scenes drawn live, each clearly labelled as fictional */
function exampleStates() {
  const ex = [], add = (title, plat, o = {}, mut) => { const b = merge({ ...defaultState(plat), ...o, platform: plat }, plat); b.platform = plat; b.out = { ...(b.out || {}), label: true, labelText: 'Fictional example' }; if (mut) mut(b); ex.push({ title, plat, s: b }); };
  const sc = (plat, i) => SCENES(plat)[i].make();
  add('Snaps and a 42-day streak', 'snapchat', sc('snapchat', 0));
  add('A first hello, encrypted', 'whatsapp', sc('whatsapp', 0));
  add('Missed call, then call back', 'imessage', sc('imessage', 1));
  add('Voice notes back and forth', 'telegram', sc('telegram', 2));
  add('Oops, deleted', 'instagram', sc('instagram', 3));
  add('Pinned trip plan', 'messenger', sc('messenger', 4));
  add('Book club poll', 'whatsapp', { group: true, title: 'Book club 📚', subtitle: '' }, (b) => { b.messages = [mkMsg({ type: 'date', text: 'Today' }), mkMsg({ from: 'them', pid: b.people[0]?.id, type: 'poll', text: 'Next month’s book?', optsText: 'The mystery one = 4\n*The space one = 6\nThe cookbook = 1', time: '18:02' }), mkMsg({ from: 'me', text: 'space one or nothing 🚀', time: '18:05' })]; });
  add('Discord thread with @mentions', 'discord', {}, (b) => { b.messages = [mkMsg({ from: 'them', text: 'who is free for game night @Sam?', time: '7:58 PM', thread: '4', threadLast: 'Last reply 2m ago' }), mkMsg({ from: 'me', text: 'me! bringing snacks', time: '8:01 PM' })]; });
  add('Lock screen notifications', 'lockscreen');
  add('Missed calls from Mom', 'recents');
  add('Android notification shade', 'androidshade');
  add('Dating match screen', 'datematch');
  return ex;
}
function renderExamples() {
  const links = (() => { try { return JSON.parse(root.dataset.links || '{}'); } catch { return {}; } })(), ex = exampleStates();
  root.innerHTML = '<div class="ex-grid">' + ex.map((e, i) => '<figure class="ex-card"><canvas data-ex="' + i + '" role="img" aria-label="' + esc(e.title) + ', ' + esc(LABELS[e.plat] || e.plat) + ' style, fictional example"></canvas><figcaption><b>' + esc(e.title) + '</b><small>' + esc(LABELS[e.plat] || e.plat) + '</small><button type="button" class="btn btn-sm" data-ex-open="' + i + '">Open in the editor</button></figcaption></figure>').join('') + '</div>';
  const draw = async (cv) => { const e = ex[+cv.dataset.ex]; await preload(e.s); renderTo(cv, e.s, 1.2, {}); };
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { io.unobserve(x.target); draw(x.target); } }), { rootMargin: '300px' }) : null;
  root.querySelectorAll('canvas[data-ex]').forEach((cv) => (io ? io.observe(cv) : draw(cv)));
  root.addEventListener('click', (e) => { const b = e.target.closest('[data-ex-open]'); if (!b) return; const x = ex[+b.dataset.exOpen], st2 = JSON.parse(JSON.stringify(x.s)); st2.out.label = false; LS.set('cs_state_v1', st2); location.href = links[x.plat] || ('/app/?platform=' + x.plat); });
}
root.addEventListener('toggle', (e) => { const d = e.target; if (d.matches?.('details.dd-more')) { ui.xdl = d.open; return; } if (APP || !d.matches || !d.matches('details.st-xtra')) return; if (d.dataset.x === 'lib') { const was = ui.xlib; ui.xlib = d.open; if (d.open && !was) renderBody(); } else ui.xscript = d.open; }, true);
root.innerHTML = APP ? appShell() : `
<div class="st"><h2 class="sr-only">Editor</h2>
  <div class="st-side">
    <div class="st-plat" role="group" aria-label="App style">${embedChips().map((p) => { const lb = KIND_OF(p) === 'chat' || POST.includes(p) || COMMENTS.includes(p) ? LABELS[p] : CHIP[p] || LABELS[p]; const href = chipLink(p); return href ? `<a href="${href}" data-plat="${p}">${lb}</a>` : `<button type="button" data-plat="${p}">${lb}</button>`; }).join('')}${root.dataset.lang ? '' : `<a class="st-plat-all" href="${({ chat: '/chat-generators/', post: '/post-generator/', comments: '/comment-generator/' })[KIND_OF(PLATFORM)] || '/generators/'}">All apps →</a>`}</div>
    <div class="st-tabs" role="tablist"></div>
    <div class="st-body"></div>
  </div>
  <div class="st-main">
    <div class="st-stage"><canvas class="st-canvas" role="img" tabindex="0" aria-label="Live mockup preview" aria-describedby="st-sr"></canvas><p id="st-sr" class="sr-only" aria-live="off"></p><p class="sr-only">Keyboard: focus the preview, use the up and down arrow keys to pick a message, Enter to open its menu, Page Up and Page Down to scroll.</p></div>
    <div class="st-bar">
      <button type="button" class="btn btn-primary st-dl" data-act="dl-pick">${tr('Download')}</button>
      <button type="button" class="btn st-chat-only" data-act="play" title="Play the chat as an animation">▶ Play</button>
      <button type="button" class="btn st-ic" data-act="undo" title="Undo (Ctrl+Z)" aria-label="Undo" disabled>↶</button><button type="button" class="btn st-ic" data-act="redo" title="Redo (Ctrl+Y)" aria-label="Redo" disabled>↷</button>
      <details class="st-more"><summary class="btn">More ▾</summary><div class="st-more-menu">
        <label class="st-scale">Image size <select data-ui="scale"><option value="2">2× HD</option><option value="3" selected>3× Full HD</option><option value="4">4× Ultra</option><option value="1">1×</option></select></label>
        <button type="button" class="btn" data-act="copy">Copy image</button>
        <button type="button" class="btn st-chat-only" data-act="zip-screens" title="Long chat? Save it as a series of phone screenshots in a ZIP">Screens ZIP</button>
        <button type="button" class="btn" data-act="share-link" title="Copy a link that opens this mockup in the studio. It lives in the link itself; nothing is uploaded.">🔗 Share link</button>
        <button type="button" class="btn" data-act="share-view" title="Copy a link that shows this mockup without the editor">👁 View-only link</button>
        <a class="btn" data-ui="full" href="/app/">Open studio</a>
      </div></details>
    </div>
    <p class="st-note">For entertainment purposes only · rendered on your device, nothing is uploaded · not affiliated with any app shown.</p>
  </div>
</div><div class="st-toast" role="status" aria-live="polite"></div>`;
const $ = (q) => root.querySelector(q);
const canvas = $('.st-canvas'), body = $('.st-body'), tabsEl = $('.st-tabs');
let toastT;
function toast(msg) { const t = root.querySelector('.st-toast'); if (!t) return; t.textContent = tr(msg); t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600); }

let pending = false, saveT;
function schedule() {
  if (pending) return; pending = true;
  requestAnimationFrame(() => { pending = false; if (!ui.playing) { preview(); if (APP) appAfterRender(); } });
  clearTimeout(saveT); saveT = setTimeout(persist, 450);
  if (APP && !restoring && hist.length) { const u = root.querySelector('[data-act="undo"]'); if (u) u.disabled = false; }
}
function persist() {
  if (!APP) { LS.set('cs_state_v1', st); commitHistory(); updateUndo(); return; }
  try { const q = new URLSearchParams(location.search); if (q.get('platform') !== st.platform) { q.set('platform', st.platform); q.set('mode', KIND_OF(st.platform)); q.delete('start'); history.replaceState(history.state, '', location.pathname + '?' + q); } } catch {}
  docs[active].state = st;
  commitHistory(); updateUndo();
  LS.set('cs_docs', docs); LS.set('cs_docs_active', active);
}
/* type straight into the phone's message bar: Enter adds the message as the chosen sender */
const PI_EMOJI = ['😂', '😭', '❤️', '😍', '🥹', '😊', '😅', '🙏', '👍', '🔥', '✨', '🎉', '😎', '🤔', '🙄', '😴', '😡', '🥲', '😘', '🤣', '👀', '💀', '🤝', '👏', '💯', '🙌', '😬', '🤗', '🥳', '😮', '😢', '🍕', '☕', '🎂', '🚗', '🏖️', '📸', '💪', '🌙', '⭐'];
const INLINE = { text: '', who: 'me', el: null, reply: '', edit: '', pend: 0, raf: 0, focus: 0, blink: 0 };
const inlineTyping = () => INLINE.pend > 0 || (!!INLINE.text.trim() && INLINE.who !== 'me');
function inlinePreviewF() {
  // typing as the other person: show their "typing…" and keep the text and send button in the bar, so you can see what you are writing
  const o = inlineTyping() ? { typing: true, t: performance.now() } : {};
  if (INLINE.text) o.input = INLINE.text;
  if (INLINE.focus) o.caret = Math.floor((performance.now() - INLINE.focus) / 530) % 2 === 0; else if (INLINE.text) o.caret = false;
  return o;
}
function inlineBlink(on) {
  clearInterval(INLINE.blink); INLINE.focus = on ? performance.now() : 0;
  if (on) INLINE.blink = setInterval(() => { if (!INLINE.focus || CALL.on) return; if (!inlineTyping()) preview(); }, 530);
  preview();
}
/* keep the typing dots moving while they are on screen */
function inlineAnim() {
  if (inlineTyping()) { const a = inlineMarkRead(), b = inlineGoOnline(); if (a || b) { renderBody(); schedule(); } }
  if (INLINE.raf) return;
  let last = 0;
  const tick = (now) => { if (!inlineTyping() || ui.playing) { INLINE.raf = 0; preview(); return; } if (now - last >= 48) { last = now; preview(); } INLINE.raf = requestAnimationFrame(tick); };
  INLINE.raf = requestAnimationFrame(tick);
}
function inlineSenders() {
  const list = [{ id: 'me', name: st.meName || 'You', avatar: st.meAvatar, color: '#8E8E93' }];
  if (st.group) (st.people || []).forEach((p) => list.push({ id: p.id, name: p.name, avatar: p.avatar, color: p.color }));
  else list.push({ id: 'them', name: st.title || 'Contact', avatar: st.avatar, color: st.people?.[0]?.color });
  return list;
}
function inlineWhoLabel() {
  const L = inlineSenders(); let p = L.find((x) => x.id === INLINE.who); if (!p) { INLINE.who = 'me'; p = L[0]; }
  return p;
}
function inlineReply(id) {
  const m = st.messages.find((x) => x.id === id); if (!m || !INLINE.el) return;
  INLINE.reply = id;
  INLINE.who = m.from === 'me' ? (st.group ? (st.people[0]?.id || 'them') : 'them') : 'me';
  inlineChip(); inlineReplyBar(); inlineMenu(false);
  INLINE.el.querySelector('input').focus();
}
function inlineReplyBar() {
  const el = INLINE.el; if (!el) return;
  const box = el.querySelector('.pi-reply'), ed = INLINE.edit && st.messages.find((x) => x.id === INLINE.edit), m = ed || (INLINE.reply && st.messages.find((x) => x.id === INLINE.reply));
  if (!m) { INLINE.reply = ''; INLINE.edit = ''; box.hidden = true; el.classList.remove('rep'); return; }
  const who = m.from === 'me' ? 'You' : (st.group ? (person(st, m).name || st.title) : st.title);
  const what = m.type === 'image' ? (m.text ? '📷 ' + m.text : '📷 Photo') : m.type === 'voice' ? '🎤 Voice note' : m.type === 'call' ? '📞 Call' : m.type === 'sticker' ? 'Sticker' : m.type === 'poll' ? '📊 ' + (m.text || 'Poll') : m.type === 'location' ? '📍 ' + (m.text || 'Location') : (m.text || '');
  box.querySelector('b').textContent = ed ? 'Editing message' : 'Replying to ' + who; box.querySelector('span').textContent = what; box.hidden = false; el.classList.add('rep');
}
/* the other side has seen everything you sent */
function inlineGoOnline() {
  if (st.group || PB(st) === 'imessage' || isOnlineSub(st.subtitle)) return false;
  if (st.subtitle && !/^(last seen|active )/i.test(st.subtitle)) return false;
  if (!st.subtitle && !st.subtitleAuto) return false;
  st.subtitle = onlineWord(st); return true;
}
function inlineMarkRead() { let n = 0; st.messages.forEach((m) => { if (m.from === 'me' && m.status !== 'read') { m.status = 'read'; n++; } }); return n; }
function inlinePush(fields) {
  const me = INLINE.who === 'me', from = me ? 'me' : 'them', pid = st.group && !me ? INLINE.who : st.people?.[0]?.id;
  const lastT = [...st.messages].reverse().find((m) => m.type !== 'date')?.time || st.clock || '9:41';
  const rep = INLINE.reply && st.messages.some((x) => x.id === INLINE.reply) ? INLINE.reply : '';
  const msg = mkMsg({ from, pid, time: st.autoStep ? addMin(lastT, 1) : lastT, status: me ? 'sent' : 'read', replyTo: rep, ...fields });
  if (!me) inlineMarkRead();
  st.chatScroll = 0; st.messages.push(msg);
  if (me) setTimeout(() => { if (msg.status === 'sent' && st.messages.includes(msg)) { msg.status = 'delivered'; preview(); schedule(); } }, 900);
  INLINE.reply = ''; inlineReplyBar();
}
function inlineDone(msg) { renderBody(); preview(); schedule(); if (msg) toast(msg); }
async function inlinePhotos(files, sticker = false) {
  const imgs = [...(files || [])].filter((f) => /^image\//.test(f.type)).slice(0, 30);
  if (!imgs.length) return false;
  for (const f of imgs) {
    const img = await readImage(f, sticker ? 400 : 1080, sticker);
    if (sticker) { const lib = LS.get('cs_stickers', []); if (!lib.includes(img)) { lib.push(img); LS.set('cs_stickers', lib.slice(-40)); } inlinePush({ type: 'sticker', img, text: '' }); }
    else inlinePush({ type: 'image', img, text: '' });
  }
  inlineDone(sticker ? 'Sticker added' : imgs.length > 1 ? imgs.length + ' photos added' : 'Photo added'); return true;
}
function inlineMenu(open) {
  const el = INLINE.el; if (!el) return;
  const m = el.querySelector('.pi-menu'); const on = open == null ? m.hidden : open; m.hidden = !on; el.classList.toggle('menu', on);
  if (on) inlineSeg();
}
function inlineSeg() {
  const el = INLINE.el; if (!el) return; const who = inlineWhoLabel(), L = inlineSenders();
  el.querySelector('.pi-seg').innerHTML = L.map((p) => '<button type="button" data-who="' + esc(p.id) + '" aria-pressed="' + (p.id === who.id) + '" class="' + (p.id === who.id ? 'on' : '') + '">' + esc(p.id === 'me' ? 'You' : p.name.split(' ')[0]) + '</button>').join('');
}
function inlineSend() {
  const text = INLINE.text.trim(); if (!text) return;
  if (INLINE.edit) { const q = st.messages.find((x) => x.id === INLINE.edit); INLINE.edit = ''; INLINE.text = ''; if (INLINE.el) INLINE.el.querySelector('input').value = ''; inlineReplyBar(); if (q && q.text !== text) { q.prev = q.text; q.text = text; q.edited = true; toast('Message edited'); } renderBody(); preview(); schedule(); return; }
  INLINE.text = ''; if (INLINE.el) INLINE.el.querySelector('input').value = '';
  if (INLINE.who === 'me') { inlinePush({ type: 'text', text }); renderBody(); preview(); schedule(); return; }
  const who = INLINE.who, rep = INLINE.reply; INLINE.reply = ''; inlineReplyBar();
  INLINE.pend++; inlineAnim();
  setTimeout(() => {
    const keepWho = INLINE.who, keepRep = INLINE.reply; INLINE.who = who; INLINE.reply = rep;
    inlinePush({ type: 'text', text }); INLINE.who = keepWho; INLINE.reply = keepRep; inlineReplyBar();
    INLINE.pend--; renderBody(); preview(); schedule();
  }, Math.min(1400, 550 + text.length * 18));
}
function inlineChip() {
  const p = inlineWhoLabel(), el = INLINE.el; if (!el) return;
  const b = el.querySelector('.pi-who'); b.querySelector('b').textContent = p.id === 'me' ? 'You' : p.name;
  b.classList.toggle('them', p.id !== 'me');
}
function placeInline() {
  const parent = canvas.parentElement; if (!parent) return;
  let el = INLINE.el;
  if (!el) {
    el = INLINE.el = document.createElement('div'); el.className = 'pi-box'; el.hidden = true;
    el.innerHTML = '<button type="button" class="pi-who" title="Switch who is sending"><span>Sending as</span><b>You</b><i aria-hidden="true">⇄</i></button><input type="text" enterkeyhint="send" autocomplete="off" aria-label="Type a message in the phone" placeholder="Type here, press Enter"><button type="button" class="pi-att" aria-label="Add a photo or more" title="Photo, voice note, call…"></button><button type="button" class="pi-send" aria-label="Add message (hold for a voice note)"></button><button type="button" class="pi-emo" aria-label="Emoji" title="Emoji"></button><div class="pi-rec" hidden><i></i><b>0:00</b><span>Release to add the voice note · move away to cancel</span></div><div class="pi-emoji" hidden role="dialog" aria-label="Emoji"><div class="pi-eg">' + PI_EMOJI.map((e) => '<button type="button" data-e="' + e + '">' + e + '</button>').join('') + '</div></div><div class="pi-reply" hidden><div><b></b><span></span></div><button type="button" class="pi-rx" aria-label="Cancel reply">×</button></div>'
      + '<div class="pi-menu" hidden role="menu"><div class="pi-mh"><span>Send as</span><div class="pi-seg" role="group" aria-label="Send as"></div></div><div class="pi-grid">'
      + [['photo', 'Photos', ICONS.image, '#7C3AED'], ['camera', 'Camera', ICONS.camera, '#E11D48'], ['sticker', 'Sticker', ICONS.smile, '#F59E0B'], ['voice', 'Voice note', ICONS.play, '#0EA5E9'],
        ['voice-call', 'Voice call', ICONS.signal, '#16A34A'], ['video', 'Video call', ICONS.film, '#2563EB'], ['missed-voice', 'Missed call', ICONS.x, '#DC2626'], ['file', 'Document', ICONS.post, '#E5252A'], ['contact', 'Contact', ICONS.user || ICONS.smile, '#0EA5E9'], ['link', 'Link', ICONS.link || ICONS.share || ICONS.post, '#64748B'], ['date', 'Date line', ICONS.cal, '#64748B'], ['snap', 'Snap status', ICONS.camera, '#F23C57'], ['snapsaved', 'Saved line', ICONS.image, '#8E8E93'], ['e2e', 'Encryption note', ICONS.eye, '#0F766E'], ['disappear', 'Disappearing', ICONS.clock, '#7C3AED'], ['poll', 'Poll', ICONS.list || ICONS.cal, '#0891B2'], ['location', 'Location', ICONS.pin || ICONS.globe || ICONS.eye, '#DC2626']]
        .map(([k, l, ic, col]) => '<button type="button" role="menuitem" data-pi="' + k + '"><i style="background:' + col + '">' + (ic || '') + '</i><span>' + l + '</span></button>').join('')
      + '</div></div><input type="file" accept="image/*" multiple hidden data-pif="photo"><input type="file" accept="image/*" capture="environment" hidden data-pif="camera"><input type="file" accept="image/*" hidden data-pif="sticker">';
    const inp = el.querySelector('input');
    if (!LS.get('cs_guide_done', false)) { el.classList.add('pi-hint'); el.dataset.hint = tr('Type here ↓'); inp.addEventListener('focus', () => { el.classList.remove('pi-hint'); LS.set('cs_guide_done', true); }, { once: true }); }
    inp.addEventListener('focus', () => inlineBlink(true)); inp.addEventListener('blur', () => inlineBlink(false));
    inp.addEventListener('input', () => { if (INLINE.focus) INLINE.focus = performance.now(); INLINE.text = inp.value; preview(); if (inlineTyping()) inlineAnim(); });
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); if (e.ctrlKey || e.metaKey) { inlineCycle(); } inlineSend(); }
      else if (e.key === 'Escape') { if (!el.querySelector('.pi-menu').hidden) { inlineMenu(false); return; } if (INLINE.reply) { INLINE.reply = ''; inlineReplyBar(); return; } inp.value = ''; INLINE.text = ''; inp.blur(); preview(); }
      else if (e.key === 'Tab' && e.shiftKey === false && INLINE.text === '') { /* let Tab leave the box */ }
    });
    inp.addEventListener('focus', () => el.classList.add('on'));
    inp.addEventListener('blur', () => setTimeout(() => { if (!el.contains(document.activeElement)) el.classList.remove('on'); }, 150));
    el.querySelector('.pi-who').addEventListener('mousedown', (e) => e.preventDefault());
    el.querySelector('.pi-who').addEventListener('click', () => { inlineCycle(); inp.focus(); });
    el.querySelector('.pi-send').addEventListener('mousedown', (e) => e.preventDefault());
    const rec = { on: false, t0: 0, timer: 0, hold: 0, cancel: false, fired: false };
    const recEl = el.querySelector('.pi-rec'), recStop = (add) => { clearTimeout(rec.hold); if (!rec.on) return; rec.on = false; clearInterval(rec.timer); recEl.hidden = true; el.classList.remove('rec');
      const sec = Math.max(1, Math.round((performance.now() - rec.t0) / 1000)); if (add && !rec.cancel) { inlinePush({ type: 'voice', dur: Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0'), text: '' }); inlineDone('Voice note added'); } };
    const send = el.querySelector('.pi-send');
    send.addEventListener('pointerdown', (e) => { if (INLINE.text.trim() || e.button) return; rec.fired = false; rec.cancel = false;
      rec.hold = setTimeout(() => { rec.on = true; rec.fired = true; rec.t0 = performance.now(); inlineMenu(false); recEl.hidden = false; el.classList.add('rec'); if (navigator.vibrate) navigator.vibrate(10);
        const tick = () => { const sc = Math.floor((performance.now() - rec.t0) / 1000); recEl.querySelector('b').textContent = Math.floor(sc / 60) + ':' + String(sc % 60).padStart(2, '0'); }; tick(); rec.timer = setInterval(tick, 250); }, 320); });
    send.addEventListener('pointerleave', () => { if (rec.on) { rec.cancel = true; recStop(false); toast('Voice note cancelled'); } else clearTimeout(rec.hold); });
    window.addEventListener('pointerup', () => recStop(true));
    send.addEventListener('contextmenu', (e) => e.preventDefault());
    send.addEventListener('click', () => { if (rec.fired) { rec.fired = false; return; } if (INLINE.text.trim()) { inlineSend(); inp.focus(); } else inlineMenu(); });
    const emo = el.querySelector('.pi-emoji');
    el.querySelector('.pi-emo').addEventListener('mousedown', (e) => e.preventDefault());
    el.querySelector('.pi-emo').addEventListener('click', () => { inlineMenu(false); emo.hidden = !emo.hidden; el.classList.toggle('emo', !emo.hidden); if (!emo.hidden) inp.focus(); });
    emo.addEventListener('mousedown', (e) => e.preventDefault());
    emo.addEventListener('click', (e) => { const b = e.target.closest('[data-e]'); if (!b) return; const a = inp.selectionStart ?? inp.value.length, z = inp.selectionEnd ?? a;
      inp.value = inp.value.slice(0, a) + b.dataset.e + inp.value.slice(z); const p = a + b.dataset.e.length; inp.setSelectionRange(p, p); inp.focus(); inp.dispatchEvent(new Event('input')); });
    document.addEventListener('pointerdown', (e) => { if (!emo.hidden && !emo.contains(e.target) && !e.target.closest('.pi-emo')) { emo.hidden = true; el.classList.remove('emo'); } });
    el.querySelector('.pi-rx').addEventListener('mousedown', (e) => e.preventDefault());
    el.querySelector('.pi-rx').addEventListener('click', () => { if (INLINE.edit) { INLINE.edit = ''; INLINE.text = ''; inp.value = ''; preview(); } INLINE.reply = ''; inlineReplyBar(); inp.focus(); });
    el.querySelector('.pi-att').addEventListener('mousedown', (e) => e.preventDefault());
    el.querySelector('.pi-att').addEventListener('click', () => inlineMenu());
    el.querySelectorAll('[data-pif]').forEach((fi) => fi.addEventListener('change', async () => { await inlinePhotos(fi.files, fi.dataset.pif === 'sticker'); fi.value = ''; }));
    el.querySelector('.pi-menu').addEventListener('click', (e) => {
      const w = e.target.closest('[data-who]'); if (w) { INLINE.who = w.dataset.who; inlineSeg(); inlineChip(); preview(); return; }
      const b = e.target.closest('[data-pi]'); if (!b) return; const k = b.dataset.pi; inlineMenu(false);
      if (k === 'photo' || k === 'camera' || k === 'sticker') { el.querySelector('[data-pif="' + k + '"]').click(); return; }
      if (k === 'date') { st.chatScroll = 0; st.messages.push(mkMsg({ type: 'date', text: 'Today' })); inlineDone('Date line added'); return; }
      if (k === 'poll') { inlinePush({ type: 'poll', text: 'Where should we eat?', optsText: 'Pizza = 3\n*Tacos = 5\nSushi = 2' }); inlineDone('Poll added — edit it in Messages'); return; }
      if (k === 'file') { inlinePush({ type: 'file', text: 'Trip plan.pdf', fsize: '1.8 MB', fpages: '6 pages' }); inlineDone('Document added — rename it in Messages'); return; }
      if (k === 'contact') { inlinePush({ type: 'contact', text: 'Jamie Rivera', csub: '' }); inlineDone('Contact card added'); return; }
      if (k === 'link') { inlinePush({ type: 'link', text: 'this looks fun https://example.com/events', ltitle: 'Weekend events near you', ldesc: 'Markets, gigs and free things to do', url: 'example.com' }); inlineDone('Link preview added'); return; }
      if (k === 'location') { inlinePush({ type: 'location', text: 'Riverside Park', addr: '12 Garden Lane', live: false }); inlineDone('Location added'); return; }
      if (k === 'e2e' || k === 'disappear') { const wa = PB(st) === 'whatsapp';
        const text = k === 'e2e' ? (wa ? '🔒 Messages are end-to-end encrypted. No one outside of this chat can read or listen to them.' : '🔒 Messages are end-to-end encrypted') : (wa ? '⏱ Disappearing messages are on. New messages will disappear from this chat 24 hours after they are sent.' : '⏱ Disappearing messages turned on');
        st.chatScroll = 0; st.messages.push(mkMsg({ type: 'date', text, notice: k })); inlineDone(k === 'e2e' ? 'Encryption note added' : 'Disappearing note added'); return; }
      if (k === 'snap') { inlinePush({ type: 'snap', snapKind: 'photo', snapState: INLINE.who === 'me' ? 'delivered' : 'opened', text: '' }); inlineDone('Snap status added'); return; }
      if (k === 'snapsaved') { const nm = INLINE.who === 'me' ? 'You' : (st.group ? (st.people.find((p) => p.id === INLINE.who)?.name || st.title) : st.title).split(' ')[0]; st.chatScroll = 0; st.messages.push(mkMsg({ type: 'date', text: nm + ' saved a Snap in chat!' })); inlineDone('Saved line added'); return; }
      if (k === 'voice') { inlinePush({ type: 'voice', dur: '0:12', text: '' }); inlineDone('Voice note added'); return; }
      inlinePush({ type: 'call', call: k === 'voice-call' ? 'voice' : k, text: '' }); inlineDone({ 'voice-call': 'Voice call', video: 'Video call', 'missed-voice': 'Missed call' }[k] + ' added');
    });
    document.addEventListener('pointerdown', (e) => { if (!el.querySelector('.pi-menu').hidden && !el.contains(e.target)) inlineMenu(false); });
    inp.addEventListener('paste', async (e) => { const f = [...(e.clipboardData?.files || [])]; if (f.some((x) => /^image\//.test(x.type))) { e.preventDefault(); await inlinePhotos(f); } });
    el.addEventListener('dragover', (e) => { if ([...(e.dataTransfer?.items || [])].some((i) => i.kind === 'file')) { e.preventDefault(); el.classList.add('drop'); } });
    el.addEventListener('dragleave', () => el.classList.remove('drop'));
    el.addEventListener('drop', async (e) => { el.classList.remove('drop'); if (e.dataTransfer?.files?.length) { e.preventDefault(); await inlinePhotos(e.dataTransfer.files); } });
    if (getComputedStyle(parent).position === 'static') parent.style.position = 'relative';
    parent.appendChild(el);
    // the phone moves when the editor sheet opens or closes, or the window turns: keep the typing box on its message bar
    if (window.ResizeObserver) { let q = 0; const ro = new ResizeObserver(() => { if (q) return; q = requestAnimationFrame(() => { q = 0; placeInline(); }); }); ro.observe(canvas); ro.observe(parent); const stg = root.querySelector('.ap-stage'); if (stg && stg !== parent) ro.observe(stg); }
    window.addEventListener('resize', () => requestAnimationFrame(placeInline));
  }
  const hit = (canvas._hits || []).find((x) => x.kind === 'compose');
  const off = CALL.on || isPost(st) || ui.playing || !hit || !!root.querySelector('.ap.ap-viewonly') || !!st.show?.messagesOnly;
  el.hidden = off; el.classList.toggle('snap', st.platform === 'snapchat'); if (off) { inlineMenu(false); return; }
  inlineReplyBar();
  const r = canvas.getBoundingClientRect(), pr = parent.getBoundingClientRect(), k = r.width / canvas.width;
  Object.assign(el.style, { left: r.left - pr.left + parent.scrollLeft + hit.x * k + 'px', top: r.top - pr.top + parent.scrollTop + hit.y * k + 'px', width: hit.w * k + 'px', height: hit.h * k + 'px' });
  inlineChip();
}
function inlineTap(e, hit, k) {
  placeInline(); const el = INLINE.el; if (!el || el.hidden) return false;
  const att = el.querySelector('.pi-att'), r = att.getBoundingClientRect();
  if (e.clientX >= r.left && e.clientX <= r.right) inlineMenu(); else { inlineMenu(false); el.querySelector('input').focus(); }
  return true;
}
function inlineCycle() { const L = inlineSenders(), i = L.findIndex((x) => x.id === INLINE.who); INLINE.who = L[(i + 1) % L.length].id; inlineChip(); preview(); if (inlineTyping()) inlineAnim(); }
/* tap a call icon in the chat header: a call screen plays in the phone, ending it logs the call in the chat */
const CALL = { on: false, kind: 'voice', t0: 0, mute: false, spk: false, cam: true, tick: 0 };
const fmtDur = (sec) => Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
let VCALL = null;
function callState() { const el = VCALL ? VCALL.el : (performance.now() - CALL.t0) / 1000; if (VCALL?.inc && el < 3.6) return [VCALL.kind === 'video' ? 'Incoming video call…' : 'Incoming call…', -1]; return el < 1.4 ? ['Calling…', -1] : el < 3.6 ? ['Ringing…', -1] : ['', Math.floor(el - 3.6)]; }
function startCall(kind) {
  if (CALL.on || ui.playing || isPost(st)) return;
  Object.assign(CALL, { on: true, kind, t0: performance.now(), mute: false, spk: kind === 'video', cam: true });
  inlineMenu(false); document.activeElement?.blur?.();
  CALL.tick = setInterval(() => { if (!CALL.on) { clearInterval(CALL.tick); return; } preview(); }, 250);
  preview();
}
function endCall() {
  if (!CALL.on) return; const [, sec] = callState(); CALL.on = false; clearInterval(CALL.tick);
  const keep = [INLINE.who, INLINE.reply]; INLINE.who = 'me'; INLINE.reply = '';
  if (sec >= 0) inlinePush({ type: 'call', call: CALL.kind, text: '', dur: sec < 60 ? Math.max(1, sec) + ' sec' : Math.round(sec / 60) + ' min' });
  else inlinePush({ type: 'call', call: 'no-answer', text: '' });
  [INLINE.who, INLINE.reply] = keep; inlineReplyBar();
  renderBody(); preview(); schedule(); toast(sec >= 0 ? 'Call added to the chat' : 'Missed call added to the chat');
}
/* WhatsApp call screens: video (camera fills the screen, controls in one bar) and voice (full-screen phone call) */
function waIcon(ctx, k, x, y, c) {
  ctx.save(); ctx.strokeStyle = c; ctx.fillStyle = c; ctx.lineWidth = 2.2; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (k === 'dots') [-8, 0, 8].forEach((d) => { ctx.beginPath(); ctx.arc(x + d, y, 2.4, 0, 7); ctx.fill(); });
  else if (k === 'spk') { ctx.beginPath(); ctx.moveTo(x - 12, y - 4.5); ctx.lineTo(x - 7, y - 4.5); ctx.lineTo(x, y - 11); ctx.lineTo(x, y + 11); ctx.lineTo(x - 7, y + 4.5); ctx.lineTo(x - 12, y + 4.5); ctx.closePath(); ctx.fill();
    ctx.lineWidth = 2; [6, 11].forEach((r) => { ctx.beginPath(); ctx.arc(x + 2, y, r, -0.75, 0.75); ctx.stroke(); }); }
  else if (k === 'cam') { ctx.lineWidth = 0; rr(ctx, x - 13, y - 8, 18, 16, 4); ctx.fill(); ctx.beginPath(); ctx.moveTo(x + 7, y - 2.5); ctx.lineTo(x + 14, y - 7); ctx.lineTo(x + 14, y + 7); ctx.lineTo(x + 7, y + 2.5); ctx.closePath(); ctx.fill(); }
  else if (k === 'mute' || k === 'mic') { rr(ctx, x - 4.5, y - 12, 9, 15, 4.5); ctx.fill(); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y - 2, 8.5, 0.12 * Math.PI, 0.88 * Math.PI); ctx.stroke(); stroke(ctx, [[x, y + 6.5], [x, y + 11]], c, 2);
    if (k === 'mute') { stroke(ctx, [[x - 11, y - 12], [x + 11, y + 11]], c, 2.2); } }
  else if (k === 'end') phoneIc(ctx, x, y, c, 30, Math.PI * 0.75);
  else if (k === 'keypad') for (let a = 0; a < 10; a++) { const col = a === 9 ? 1 : a % 3, row = Math.floor(a / 3); ctx.beginPath(); ctx.arc(x + (col - 1) * 9.5, y - 13 + row * 8.8, 3, 0, 7); ctx.fill(); }
  else if (k === 'min') { [[-1, 1], [1, -1]].forEach(([a, b]) => { const ex = x + a * 2, ey = y + b * 2; stroke(ctx, [[x + a * 10, y + b * 10], [ex, ey]], c, 2.2); stroke(ctx, [[ex + a * 6, ey], [ex, ey], [ex, ey + b * 6]], c, 2.2); }); }
  else if (k === 'add') { ctx.beginPath(); ctx.arc(x - 2, y - 5, 5.5, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(x - 13, y + 11); ctx.quadraticCurveTo(x - 13, y + 1, x - 2, y + 1); ctx.quadraticCurveTo(x + 5, y + 1, x + 8, y + 5); ctx.lineTo(x + 8, y + 11); ctx.closePath(); ctx.fill();
    ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x + 9, y + 7, 6.5, 0, 7); ctx.fill(); stroke(ctx, [[x + 9, y + 3.5], [x + 9, y + 10.5]], '#3E352D', 2.2); stroke(ctx, [[x + 5.5, y + 7], [x + 12.5, y + 7]], '#3E352D', 2.2); }
  else if (k === 'flip') { rr(ctx, x - 13, y - 7, 26, 17, 4); ctx.fill(); rr(ctx, x - 5, y - 10, 10, 4, 1.5); ctx.fill(); ctx.strokeStyle = ctx.fillStyle = '#3E352D'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x, y + 1.5, 4.8, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y + 1.5, 4.8, Math.PI * 0.1, Math.PI * 0.9); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 5.5, y - 2.5); ctx.lineTo(x + 5.5, y + 1.5); ctx.lineTo(x + 2, y); ctx.fill(); ctx.beginPath(); ctx.moveTo(x - 5.5, y + 5.5); ctx.lineTo(x - 5.5, y + 1.5); ctx.lineTo(x - 2, y + 3); ctx.fill(); }
  ctx.restore();
}
function coverImg(ctx, img, w, h) { const k = Math.max(w / img.width, h / img.height); ctx.drawImage(img, (w - img.width * k) / 2, (h - img.height * k) / 2, img.width * k, img.height * k); }
function drawWaCall(ctx, s, h) {
  const vid = (VCALL ? VCALL.kind : CALL.kind) === 'video', [label, sec] = callState(), live = sec >= 0, nm = s.title || 'Contact';
  const btn = (k, x, y, r, bg, fg, ring) => { ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); if (ring) { ctx.strokeStyle = ring; ctx.lineWidth = 1; ctx.stroke(); } waIcon(ctx, k, x, y, fg); };
  hitAdd(ctx, 'callbg', '', 0, 0, W, h);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, h); ctx.clip();
  if (vid) {
    // ringing: your own camera fills the screen; connected: their video, you in a small tile
    const full = getImg(live ? s.avatar : s.meAvatar), showFull = live || CALL.cam;
    const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#B9B2A8'); g.addColorStop(1, '#5E564C'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, h);
    if (full && showFull) coverImg(ctx, full, W, h);
    else { ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.beginPath(); ctx.arc(W / 2, h * 0.42, 54, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(W / 2, h * 0.42 + 150, 120, 80, 0, Math.PI, 0); ctx.fill(); }
    let sh = ctx.createLinearGradient(0, 0, 0, 170); sh.addColorStop(0, 'rgba(0,0,0,.38)'); sh.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = sh; ctx.fillRect(0, 0, W, 170);
    statusBar(ctx, s, '#fff');
    const top = SB + 28, dk = 'rgba(48,42,36,.62)';
    btn('min', 37, top + 6, 24, dk, '#fff'); btn('add', W - 37, top + 6, 24, dk, '#fff'); btn('flip', W - 37, top + 64, 24, dk, '#fff');
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 6;
    txt(ctx, fit(`600 19px ${FONT}`, nm, W - 140), W / 2, top - 2, `600 19px ${FONT}`, '#fff', 'center');
    txt(ctx, live ? fmtDur(sec) : label.replace('…', '...'), W / 2, top + 21, `15px ${FONT}`, 'rgba(255,255,255,.78)', 'center'); ctx.restore();
    if (live && CALL.cam) { const me = getImg(s.meAvatar), bw = 100, bh = 146, bx = W - bw - 16, by = h - HOME - 108 - bh - 14; ctx.save(); rr(ctx, bx, by, bw, bh, 14); ctx.clip(); ctx.fillStyle = '#4A443D'; ctx.fillRect(bx, by, bw, bh);
      if (me) { const k = Math.max(bw / me.width, bh / me.height); ctx.drawImage(me, bx + (bw - me.width * k) / 2, by + (bh - me.height * k) / 2, me.width * k, me.height * k); } else IX.user(ctx, bx + bw / 2, by + bh / 2, 'rgba(255,255,255,.7)'); ctx.restore(); }
    const y = h - HOME - 46, px = 16, pw = W - 32;
    ctx.fillStyle = 'rgba(92,80,68,.62)'; rr(ctx, px, y - 40, pw, 80, 40); ctx.fill();
    const keys = [['more', false], ['spk', CALL.spk], ['cam', CALL.cam], ['mute', CALL.mute], ['end', false]];
    keys.forEach(([k, on], i) => {
      const x = px + pw / 10 * (2 * i + 1), r = 27;
      if (k === 'end') btn('end', x, y, r, '#E8233F', '#fff');
      else if (k === 'more') btn('dots', x, y, r, 'rgba(52,40,30,.78)', '#fff');
      else if (k === 'spk') btn('spk', x, y, r, on ? '#fff' : 'rgba(52,40,30,.78)', on ? '#111' : '#fff');
      else if (k === 'cam') btn('cam', x, y, r, on ? 'rgba(52,40,30,.78)' : 'rgba(150,140,130,.45)', on ? '#fff' : 'rgba(255,255,255,.55)');
      else btn(on ? 'mute' : 'mic', x, y, r, on ? '#fff' : 'rgba(52,40,30,.78)', on ? '#111' : '#fff');
      if (k !== 'more') hitAdd(ctx, 'callbtn', k, x - r, y - r, r * 2, r * 2);
    });
  } else {
    const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#7CC3FA'); g.addColorStop(0.5, '#2F86DD'); g.addColorStop(1, '#0B4A98'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, h);
    statusBar(ctx, s, '#fff');
    // small app badge (our own green square with a phone glyph)
    ctx.fillStyle = '#1E9E4A'; rr(ctx, 18, SB + 6, 26, 26, 7); ctx.fill(); phoneIc(ctx, 31, SB + 19, '#fff', 15, 0);
    const st0 = live ? 'WhatsApp Audio ' + fmtDur(sec) : /Incoming/.test(label) ? 'Incoming WhatsApp Audio...' : /Ringing/.test(label) ? 'WhatsApp Audio ringing...' : 'WhatsApp Audio connecting...';
    txt(ctx, st0, W / 2, SB + 58, `17px ${FONT}`, 'rgba(214,246,255,.95)', 'center');
    const first = String(nm).split(/\s+/)[0] || nm;
    txt(ctx, fit(`500 62px ${FONT}`, first, W - 40), W / 2, SB + 112, `500 62px ${FONT}`, '#C9F4FF', 'center');
    const y2 = h - HOME - 70, y1 = y2 - 118, r = 37, cy = Math.min(SB + 268, y1 - r - 120), pr = Math.min(96, (y1 - r - 20 - (SB + 150)) / 2);
    if (pr > 40) { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.18)'; ctx.shadowBlur = 24; avatar(ctx, { name: nm, avatar: s.avatar, color: 'rgba(255,255,255,.22)' }, W / 2 - pr, Math.max(SB + 150, cy - pr), pr * 2); ctx.restore(); }
    const keys = [['spk', 'Speaker', CALL.spk], ['cam', 'Video', false], ['mute', 'Mute', CALL.mute], ['more', 'More', false], ['end', 'End', false], ['keypad', 'Keypad', false]];
    keys.forEach(([k, t, on], i) => {
      const x = W / 2 + ((i % 3) - 1) * 110, y = i < 3 ? y1 : y2;
      if (k === 'end') btn('end', x, y, r, '#E01E25', '#fff');
      else if (k === 'cam') btn('cam', x, y, r, 'rgba(225,232,240,.42)', '#fff', 'rgba(255,255,255,.4)');
      else btn(k === 'mute' ? 'mute' : k === 'more' ? 'dots' : k, x, y, r, on ? '#fff' : 'rgba(255,255,255,.16)', on ? '#0B4A98' : '#fff', 'rgba(255,255,255,.35)');
      txt(ctx, t, x, y + r + 18, `16px ${FONT}`, '#fff', 'center');
      if (k === 'spk' || k === 'cam' || k === 'mute' || k === 'end') hitAdd(ctx, 'callbtn', k, x - r, y - r, r * 2, r * 2);
    });
  }
  homeInd(ctx, s, '#fff', h);
  ctx.restore();
}
function drawLiveCall(ctx, s, h) {
  if (PB(s) === 'whatsapp') return drawWaCall(ctx, s, h);
  const vid = (VCALL ? VCALL.kind : CALL.kind) === 'video', [label, sec] = callState(), img = getImg(s.avatar), me = getImg(s.meAvatar);
  const nm = s.group ? s.title : s.title, live = sec >= 0;
  hitAdd(ctx, 'callbg', '', 0, 0, W, h);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, h); ctx.clip();
  const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#2B2F3A'); g.addColorStop(1, '#0E1015'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, h);
  if (img) { const k = Math.max(W / img.width, h / img.height); ctx.save(); if (!(vid && live)) ctx.filter = 'blur(28px)'; ctx.globalAlpha = vid && live ? 1 : 0.55; ctx.drawImage(img, (W - img.width * k) / 2, (h - img.height * k) / 2, img.width * k, img.height * k); ctx.restore(); ctx.fillStyle = vid && live ? 'rgba(0,0,0,.18)' : 'rgba(0,0,0,.35)'; ctx.fillRect(0, 0, W, h); }
  statusBar(ctx, s, '#fff');
  const sub = live ? fmtDur(sec) : label;
  if (vid && live) {
    txt(ctx, fit(`600 20px ${FONT}`, nm, W - 150), 24, SB + 34, `600 20px ${FONT}`, '#fff'); txt(ctx, sub, 24, SB + 58, `15px ${FONT}`, 'rgba(255,255,255,.85)');
  } else {
    const r = 56, cy = SB + 150;
    if (!live) { const p = ((performance.now() - CALL.t0) % 1600) / 1600; ctx.strokeStyle = 'rgba(255,255,255,' + (0.35 * (1 - p)) + ')'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(W / 2, cy, r + 6 + p * 26, 0, 7); ctx.stroke(); }
    avatar(ctx, { name: nm, avatar: s.avatar, color: s.people?.[0]?.color || '#8E8E93' }, W / 2 - r, cy - r, r * 2);
    txt(ctx, fit(`600 28px ${FONT}`, nm, W - 48), W / 2, cy + r + 34, `600 28px ${FONT}`, '#fff', 'center');
    txt(ctx, (vid && !live ? 'Video · ' : '') + sub, W / 2, cy + r + 64, `16px ${FONT}`, 'rgba(255,255,255,.78)', 'center');
  }
  if (vid && CALL.cam) { const bw = 104, bh = 150, bx = W - bw - 16, by = SB + 14; ctx.save(); rr(ctx, bx, by, bw, bh, 14); ctx.clip(); ctx.fillStyle = '#3A3F4B'; ctx.fillRect(bx, by, bw, bh);
    if (me) { const k = Math.max(bw / me.width, bh / me.height); ctx.drawImage(me, bx + (bw - me.width * k) / 2, by + (bh - me.height * k) / 2, me.width * k, me.height * k); } else IX.user(ctx, bx + bw / 2, by + bh / 2, 'rgba(255,255,255,.7)');
    ctx.restore(); ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 1; rr(ctx, bx, by, bw, bh, 14); ctx.stroke(); }
  // controls
  const keys = [['spk', CALL.spk], ['cam', vid ? CALL.cam : false], ['mute', CALL.mute], ['end', false]], gap = 82, y = h - 104, x0 = W / 2 - gap * 1.5;
  ctx.fillStyle = 'rgba(20,22,28,.55)'; rr(ctx, 14, y - 50, W - 28, 100, 34); ctx.fill();
  keys.forEach(([k, on], i) => {
    const x = x0 + i * gap, fg = on ? '#111' : '#fff';
    ctx.fillStyle = k === 'end' ? '#EB4E3D' : on ? '#FFFFFF' : 'rgba(255,255,255,.16)'; ctx.beginPath(); ctx.arc(x, y, 29, 0, 7); ctx.fill();
    if (k === 'end') phoneIc(ctx, x, y, '#fff', 28, Math.PI * 0.75);
    else if (k === 'cam') { IC.video(ctx, x - 12, y, fg); if (!vid) stroke(ctx, [[x - 13, y - 11], [x + 13, y + 11]], fg, 2); }
    else if (k === 'mute') { IC.mic(ctx, x, y, fg); if (on) stroke(ctx, [[x - 11, y - 11], [x + 11, y + 11]], fg, 2.2); }
    else { ctx.fillStyle = fg; ctx.beginPath(); ctx.moveTo(x - 11, y - 4); ctx.lineTo(x - 6, y - 4); ctx.lineTo(x + 1, y - 10); ctx.lineTo(x + 1, y + 10); ctx.lineTo(x - 6, y + 4); ctx.lineTo(x - 11, y + 4); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = fg; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(x + 3, y, 6, -0.8, 0.8); ctx.stroke(); ctx.beginPath(); ctx.arc(x + 3, y, 11, -0.8, 0.8); ctx.stroke(); }
    hitAdd(ctx, 'callbtn', k, x - 32, y - 32, 64, 64);
  });
  homeInd(ctx, s, '#fff', h);
  ctx.restore();
}
/* screen-reader text for the preview and a keyboard focus ring on the chosen message */
let SR_T = '', SR_TO = 0;
function a11yAfter() {
  const k = KFOC.id && document.activeElement === canvas ? (canvas._hits || []).find((h) => h.kind === 'msg' && h.id === KFOC.id) : null;
  if (k) { const g = canvas.getContext('2d'); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.strokeStyle = '#7C3AED'; g.lineWidth = Math.max(2, canvas.width / 260); g.setLineDash([]); rr(g, k.x - 4, k.y - 4, k.w + 8, k.h + 8, 12); g.stroke(); g.restore(); }
  clearTimeout(SR_TO); SR_TO = setTimeout(() => {
    const el = document.getElementById('st-sr'); if (!el) return;
    let t;
    if (isPost(st)) t = (LABELS[st.platform] || st.platform) + ' mockup.';
    else if (uiLang === 'es') { const who = (m) => m.from === 'me' ? 'Tú' : (st.group ? person(st, m).name : st.title);
      const line = (m) => m.type === 'date' ? (m.text || m.time || '') : who(m) + ': ' + (m.deleted ? 'mensaje eliminado' : m.type === 'image' ? 'foto' + (m.text ? ', ' + m.text : '') : m.type === 'voice' ? 'nota de voz' : m.type === 'call' ? 'llamada' : m.type === 'poll' ? 'encuesta, ' + (m.text || '') : m.type === 'location' ? 'ubicación, ' + (m.text || '') : (m.text || m.type)) + (m.reaction ? ' (reacción ' + m.reaction + ')' : '');
      t = 'Chat de ' + (LABELS[st.platform] || st.platform) + ' con ' + (st.title || 'contacto') + '. ' + st.messages.length + ' mensajes. ' + st.messages.slice(-30).map(line).join('. '); }
    else { const who = (m) => m.from === 'me' ? 'You' : (st.group ? person(st, m).name : st.title);
      const line = (m) => m.type === 'date' ? (m.text || m.time || '') : who(m) + ': ' + (m.deleted ? 'deleted message' : m.type === 'image' ? 'photo' + (m.text ? ', ' + m.text : '') : m.type === 'voice' ? 'voice message' : m.type === 'call' ? 'call' : m.type === 'poll' ? 'poll, ' + (m.text || '') : m.type === 'location' ? 'location, ' + (m.text || '') : (m.text || m.type)) + (m.reaction ? ' (reacted ' + m.reaction + ')' : '');
      t = (LABELS[st.platform] || st.platform) + ' chat with ' + (st.title || 'contact') + '. ' + st.messages.length + ' messages. ' + st.messages.slice(-30).map(line).join('. '); }
    if (t !== SR_T) { SR_T = t; el.textContent = t; }
  }, 400);
}
const KFOC = { id: '' };
function preview(f = {}) {
  HIT = [];
  const { w, h, social } = renderTo(canvas, st, DPR, { long: st.longShot && !isPost(st), ...(f.t == null ? inlinePreviewF() : {}), ...f });
  canvas._hits = HIT; HIT = null; a11yAfter();
  if (CALL.on) { if (ui.playing || isPost(st)) CALL.on = false; else { const g = canvas.getContext('2d'), kk = canvas.width / w; g.save(); g.setTransform(kk, 0, 0, kk, 0, 0); HIT = []; drawLiveCall(g, st, h); canvas._hits = HIT; HIT = null; g.restore(); } }
  canvas.classList.toggle('is-post', isPost(st) || !!st.show?.messagesOnly);
  canvas.classList.toggle('is-social', !!social);
  if (APP) {
    const stage = root.querySelector('.ap-stage');
    const cs = getComputedStyle(stage);
    const availH = Math.max(320, stage.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom));
    const availW = Math.max(240, stage.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight));
    const k = Math.min(1.6, availW / w, (f.long || st.longShot) && !social ? 10 : availH / h);
    canvas.style.width = `${Math.round(w * k)}px`; canvas.style.maxWidth = '';
    if (window.mPeek) window.mPeek();
  } else { canvas.style.width = `${w}px`; canvas.style.maxWidth = '100%'; }
  placeInline();
}
/* undo / redo history (app) */
let hist = [], hidx = -1, restoring = false;
const HIMG = new Map();
const histKey = (v) => { let h = 2166136261; const n = v.length, step = Math.max(1, Math.floor(n / 4000)); for (let i = 0; i < n; i += step) { h ^= v.charCodeAt(i); h = Math.imul(h, 16777619); } for (let i = Math.max(0, n - 300); i < n; i++) { h ^= v.charCodeAt(i); h = Math.imul(h, 16777619); } return '\u0001img:' + (h >>> 0).toString(36) + ':' + n.toString(36); };
const histPack = (_, v) => { if (typeof v !== 'string' || v.length < 4096 || !v.startsWith('data:')) return v; const k = histKey(v); if (!HIMG.has(k)) HIMG.set(k, v); return k; };
const histUnpack = (_, v) => (typeof v === 'string' && v.charCodeAt(0) === 1 && HIMG.has(v) ? HIMG.get(v) : v);
function commitHistory() {
  if (restoring) { restoring = false; return; }
  const json = JSON.stringify(st, histPack);
  if (hist[hidx]?.json === json) return;
  hist = hist.slice(0, hidx + 1); hist.push({ json, at: Date.now() });
  if (hist.length > 60) hist.shift();
  hidx = hist.length - 1;
}
function restoreHistory(i) {
  if (i < 0 || i >= hist.length) return;
  hidx = i; restoring = true; st = JSON.parse(hist[i].json, histUnpack); if (APP) docs[active].state = st; else LS.set('cs_state_v1', st); renderAll(); updateUndo();
}

/* field helpers */
const fT = (k, label, v, ph = '', cls = '') => `<label class="f ${cls}"><span>${label}</span><input type="text" data-k="${k}" value="${esc(v)}" placeholder="${esc(ph)}"></label>`;
const fA = (k, label, v, ph = '') => `<label class="f"><span>${label}</span><textarea data-k="${k}" rows="3" placeholder="${esc(ph)}">${esc(v)}</textarea></label>`;
const fC = (k, label, v, rebuild = false) => `<label class="f f-check"><input type="checkbox" data-k="${k}" ${v ? 'checked' : ''} ${rebuild ? 'data-rebuild' : ''}><span>${label}</span></label>`;
const fS = (k, label, v, opts, rebuild = false) => `<label class="f"><span>${label}</span><select data-k="${k}" ${rebuild ? 'data-rebuild' : ''}>${opts.map(([o, l]) => `<option value="${o}" ${String(v) === String(o) ? 'selected' : ''}>${l}</option>`).join('')}</select></label>`;
const fF = (attr, label, src, clearKey) => fImg(clearKey, label, src, { attr, round: /avatar/i.test(attr), clear: clearKey ? clearKey : false });
const getP = (o, k) => k.split('.').reduce((a, b) => a?.[b], o);
function igCardPanel() {
  const on = st.profileCard !== false;
  return `<div class="ig-card-set"><p class="ap-lbl">Profile card</p>${fC('profileCard', 'Show the profile card above the chat', on, true)}${on ? `
    <div class="ig-card-lines">${fT('pcLine', 'Line under the name', st.pcLine || '', igHandle(st) + ' · Instagram')}${fT('pcLine2', 'Second line (optional)', st.pcLine2 || '', 'e.g. 1.2K followers · 48 posts')}</div>
    <p class="hint">Leave the first line empty to use the username. Type a space to hide it.</p>
    ${fC('pcBtn', 'View profile button', st.pcBtn !== false, true)}${st.pcBtn !== false ? fT('pcBtnText', 'Button text', st.pcBtnText || '', 'View profile') : ''}` : ''}</div>`;
}
function igIconsPanel() {
  if (!st.igIcons) st.igIcons = {};
  const I = st.igIcons, hk = igHdrKeys(st), bk = igBarKeys(st);
  const chips = (g, list, on, max) => `<div class="ig-keys" role="group">${list.map(([k, l]) => `<button type="button" data-act="ig-key" data-g="${g}" data-v="${k}" class="${on.includes(k) ? 'on' : ''}" aria-pressed="${on.includes(k)}">${l}</button>`).join('')}</div><p class="hint">Pick up to ${max}. They show in the order you pick them.</p>`;
  const name = (list, k) => (list.find((x) => x[0] === k) || [k, k])[1];
  const ups = (list, keys) => keys.map((k) => fF(`data-file="igIcons.${k}"`, name(list, k) + ' icon', I[k], 'igIcons.' + k)).join('');
  return `<div class="ig-btns"><p class="ap-lbl">Header buttons</p>${chips('hdr', IG_HDR, hk, 3)}
    ${fS('igBtn', 'Button style', st.igBtn || 'glass', [['glass', 'Glass'], ['plain', 'Plain icons'], ['solid', 'Colour circles'], ['soft', 'Soft squares'], ['ring', 'Colour rings']], true)}
    ${fC('igStack', 'Stack photos sent in a row', st.igStack !== false)}
    <p class="ap-lbl">Message bar icons</p>${chips('bar', IG_BAR, bk, 4)}
    <details class="ig-ups"><summary>Use your own icons</summary><p class="hint">PNG with a transparent background works best.</p>${fF('data-file="igIcons.back"', 'Back button icon', I.back, 'igIcons.back')}${ups(IG_HDR, hk)}${ups(IG_BAR, bk)}</details></div>`;
}
function setP(o, k, v) { const ks = k.split('.'); const last = ks.pop(); ks.reduce((a, b) => a[b], o)[last] = v; }

function tabsFor() { return isPost(st) ? ['Layout', 'Post', 'Download'] : ['Layout', 'Chat', 'Download']; }
const tabLbl = (t) => (t === 'Post' ? midLabel() : t);
function renderAll() {
  if (APP) { appRenderAll(); schedule(); return; }
  root.querySelectorAll('[data-plat]').forEach((b) => b.classList.toggle('on', b.dataset.plat === st.platform));
  if (!tabsFor().includes(ui.tab)) ui.tab = { Chat: 'Post', Post: 'Chat' }[ui.tab] && tabsFor().includes({ Chat: 'Post', Post: 'Chat' }[ui.tab]) ? { Chat: 'Post', Post: 'Chat' }[ui.tab] : tabsFor()[0];
  tabsEl.innerHTML = tabsFor().map((t, i) => `<button type="button" role="tab" aria-selected="${t === ui.tab}" data-tab="${t}" class="${t === ui.tab ? 'on' : ''}"><em>${i + 1}</em><span>${tr(tabLbl(t))}</span></button>`).join('');
  root.querySelectorAll('.st-chat-only').forEach((e) => (e.hidden = isPost(st)));
  renderBody(); schedule();
}
function renderBody() { renderBody0(); toonPaint(); }
function renderBody0() {
  const scroll = body.scrollTop;
  if (APP) { body.innerHTML = appPanel(); body.scrollTop = scroll; const ab = root.querySelector('.ap-shadd span'); if (ab) ab.textContent = ['text', 'sticker'].includes(ui.ctype) ? (ui.replyTo ? 'Add reply' : 'Add to chat') : 'Done'; return; }
  body.innerHTML = ({ Layout: isPost(st) ? panelPostSetup : panelSetup, Chat: panelChat, Download: panelDownload, Post: panelPostMid }[ui.tab])();
  body.scrollTop = scroll;
}

function groupEvtSel(m) {
  const P = st.people || [], a = (P[0]?.name || 'Sam').split(' ')[0], b2 = (P[1]?.name || 'Priya').split(' ')[0];
  const ev = [a + ' added ' + b2, a + ' added you', 'You added ' + b2, b2 + ' left', a + ' removed ' + b2, a + ' changed the group name to “' + (st.title || 'Friends') + '”', a + ' changed the group photo', 'You created group “' + (st.title || 'Friends') + '”', b2 + ' joined using this group’s invite link', a + ' is now an admin'];
  return '<select data-mk="text" aria-label="Group event"><option value="' + esc(m.text) + '" selected>Quick group event…</option>' + ev.map((e) => '<option value="' + esc(e) + '">' + esc(e) + '</option>').join('') + '</select>';
}
function msgRow(m, i) {
  const isDate = m.type === 'date';
  const ppl = st.group && m.from !== 'me' && !isDate ? `<select data-mk="pid" aria-label="Sender">${st.people.map((p) => `<option value="${p.id}" ${p.id === m.pid ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}</select>` : '';
  let b = '';
  if (m.type === 'text') b = `<textarea data-mk="text" rows="2" placeholder="Message" aria-label="Message text">${esc(m.text)}</textarea>`;
  else if (m.type === 'image') b = `${fImg(`messages.${i}.img`, 'Photo', m.img, { attr: `data-mfile="${i}"` })}<textarea data-mk="text" rows="1" placeholder="Caption (optional)">${esc(m.text)}</textarea>`;
  else if (m.type === 'sticker') {
    const lib = LS.get('cs_stickers', []);
    b = `${fImg(`messages.${i}.img`, 'Sticker image', m.img, { attr: `data-mfile="${i}" data-sticker="1"`, hint: 'Transparent PNGs look best · drop or paste here' })}<input type="text" data-mk="text" value="${esc(m.text)}" placeholder="…or type an emoji, e.g. 🥹">${lib.length ? `<div class="chips">${lib.map((src, k) => `<button type="button" class="chip-img" data-act="use-sticker" data-k="${k}" title="Use saved sticker"><img src="${src}" alt=""></button>`).join('')}</div>` : ''}`;
  } else if (m.type === 'voice') b = `<label class="f f-inline"><span>Duration</span><input type="text" data-mk="dur" value="${esc(m.dur)}" placeholder="0:12"></label>`;
  else if (m.type === 'snap') b = `<div class="row2"><select data-mk="snapKind" aria-label="Snap kind">${Object.entries(SNAPK).map(([k, [l]]) => `<option value="${k}" ${(m.snapKind || 'photo') === k ? 'selected' : ''}>${l}</option>`).join('')}</select><select data-mk="snapState" aria-label="Snap status">${Object.entries(SNAPS).map(([k, l]) => `<option value="${k}" ${(m.snapState || 'opened') === k ? 'selected' : ''}>${l}</option>`).join('')}</select></div><input type="text" data-mk="text" value="${esc(m.text)}" placeholder="Optional note on the right, e.g. 2h">`;
  else if (m.type === 'poll') b = `<input type="text" data-mk="text" value="${esc(m.text)}" placeholder="Question" aria-label="Poll question"><textarea data-mk="optsText" rows="4" aria-label="Poll options" placeholder="One option per line: Pizza = 3 · start with * for your vote">${esc(m.optsText ?? 'Pizza = 3\n*Tacos = 5\nSushi = 2')}</textarea><label class="chk"><input type="checkbox" data-mk="multi" ${m.multi ? 'checked' : ''}> Allow several answers</label>`;
  else if (m.type === 'location') b = `<div class="row2"><input type="text" data-mk="text" value="${esc(m.text)}" placeholder="Place name" aria-label="Place name"><input type="text" data-mk="addr" value="${esc(m.addr || '')}" placeholder="Address (optional)" aria-label="Address"></div><div class="row2"><label class="chk"><input type="checkbox" data-mk="live" ${m.live ? 'checked' : ''}> Live location</label><input type="text" data-mk="until" value="${esc(m.until || '')}" placeholder="Live until… e.g. 10:45 PM" aria-label="Live until"></div>`;
  else if (m.type === 'file') b = `<div class="row2"><input type="text" data-mk="text" value="${esc(m.text)}" placeholder="File name, e.g. Trip plan.pdf" aria-label="File name"><input type="text" data-mk="fsize" value="${esc(m.fsize || '')}" placeholder="Size, e.g. 2.4 MB" aria-label="File size"></div><input type="text" data-mk="fpages" value="${esc(m.fpages || '')}" placeholder="Pages, e.g. 12 pages (optional)" aria-label="Pages">`;
  else if (m.type === 'contact') b = `<div class="row2"><input type="text" data-mk="text" value="${esc(m.text)}" placeholder="Contact name" aria-label="Contact name"><input type="text" data-mk="csub" value="${esc(m.csub || '')}" placeholder="Second line (optional)" aria-label="Second line"></div>${fImg(`messages.${i}.img`, 'Contact photo', m.img, { attr: `data-mfile="${i}"`, sm: true, round: true })}`;
  else if (m.type === 'link') b = `<textarea data-mk="text" rows="2" placeholder="Message with the link" aria-label="Message">${esc(m.text)}</textarea><div class="row2"><input type="text" data-mk="ltitle" value="${esc(m.ltitle || '')}" placeholder="Preview title" aria-label="Preview title"><input type="text" data-mk="url" value="${esc(m.url || '')}" placeholder="Site, e.g. example.com" aria-label="Site"></div><input type="text" data-mk="ldesc" value="${esc(m.ldesc || '')}" placeholder="Preview description (optional)" aria-label="Preview description">${fImg(`messages.${i}.img`, 'Preview image (optional)', m.img, { attr: `data-mfile="${i}"`, sm: true })}`;
  else if (m.type === 'call') b = `<div class="row2"><select data-mk="call" aria-label="Call type">${Object.entries(CALLS).map(([k, l]) => `<option value="${k}" ${m.call === k ? 'selected' : ''}>${PB(st) === 'whatsapp' ? ({ declined: 'Declined (shows “No answer”)', 'no-answer': 'No answer' }[k] || l) : l}</option>`).join('')}</select><input type="text" data-mk="text" value="${esc(m.text)}" placeholder="Subtitle, e.g. 12 min"></div>`;
  else b = `<input type="text" data-mk="text" value="${esc(m.text)}" placeholder="Today" aria-label="Date text">${st.group ? groupEvtSel(m) : ''}`;
  let storyRep = '';
  if (m.type === 'text') storyRep = `<details class="mr-more"${m.story || m.prev ? ' open' : ''}><summary>Story reply · earlier version</summary><div class="row2"><label class="chk"><input type="checkbox" data-mk="story" ${m.story ? 'checked' : ''}> Reply to a story</label><select data-mk="storyKind" aria-label="Story label"><option value="reply" ${m.storyKind !== 'mention' ? 'selected' : ''}>Replied to story</option><option value="mention" ${m.storyKind === 'mention' ? 'selected' : ''}>Mentioned in story</option></select></div>${m.story ? fImg(`messages.${i}.img`, 'Story photo', m.img, { attr: `data-mfile="${i}"`, sm: true }) : ''}<textarea data-mk="prev" rows="1" placeholder="Earlier version of this message (optional)" aria-label="Earlier version">${esc(m.prev || '')}</textarea><label class="chk"><input type="checkbox" data-mk="showPrev" ${m.showPrev ? 'checked' : ''}> Show the earlier version above it (iMessage style)</label>${tgCh(st) && m.from !== 'me' ? `<input data-mk="views" value="${esc(m.views || '')}" placeholder="Views, e.g. 4.8K (blank = automatic)" aria-label="Views">` : ''}</details>`;
  if (m.type === 'image' && st.platform === 'snapchat') b += `<label class="chk"><input type="checkbox" data-mk="saved" ${m.saved ? 'checked' : ''}> Saved in chat (grey panel + line)</label>`;
  const advOpen = !!(m.caption || m.delay || m.edited || m.hideTime || m.viewOnce || m.thread || m.replyTo || m.story || m.prev || m.fwd);
  const extra = isDate ? '' : `<div class="mr-extra">
    <input type="text" data-mk="time" value="${esc(m.time)}" placeholder="Time" title="Time" aria-label="Time">
    ${m.from === 'me' ? `<select data-mk="status" title="Receipt" aria-label="Receipt">${[['sent', 'Sent'], ['delivered', 'Delivered'], ['read', 'Read / Seen']].map(([k, l]) => `<option value="${k}" ${m.status === k ? 'selected' : ''}>${l}</option>`).join('')}</select>` : ''}
    <input type="text" data-mk="reaction" value="${esc(m.reaction)}" placeholder="React 😂" title="Reaction emoji" aria-label="Reaction">
  </div>
  <details class="mr-adv"${advOpen ? ' open' : ''}><summary>More options</summary>
  <div class="row2"><input type="text" class="mr-cap" data-mk="caption" value="${esc(m.caption || '')}" placeholder="Video caption (optional)" aria-label="Video caption"><input type="text" data-mk="delay" value="${esc(m.delay)}" placeholder="Delay s" title="Video: seconds before this message appears" aria-label="Video delay"></div>
  ${storyRep}
  <div class="mr-extra mr-extra2">
    <label class="mr-chk"><input type="checkbox" data-mk="edited" ${m.edited ? 'checked' : ''}> Edited</label>
    <label class="mr-chk"><input type="checkbox" data-mk="hideTime" ${m.hideTime ? 'checked' : ''}> Hide time</label>
    ${m.type === 'image' ? `<label class="mr-chk"><input type="checkbox" data-mk="viewOnce" ${m.viewOnce ? 'checked' : ''}> View once</label>` : ''}${m.type === 'image' && m.viewOnce ? `<label class="mr-chk"><input type="checkbox" data-mk="opened" ${m.opened ? 'checked' : ''}> Opened</label>` : ''}
    ${TH(st).flat && st.platform !== 'snapchat' ? `<input type="text" data-mk="thread" value="${esc(m.thread || '')}" placeholder="Thread: 3" title="Thread replies under this message (a number or your own text)" aria-label="Thread replies"><input type="text" data-mk="threadLast" value="${esc(m.threadLast || '')}" placeholder="Last reply 2m ago" aria-label="Thread last reply">` : `<select data-mk="fwd" aria-label="Forwarded"><option value="">Not forwarded</option><option value="once" ${m.fwd === 'once' ? 'selected' : ''}>Forwarded</option><option value="many" ${m.fwd === 'many' ? 'selected' : ''}>Forwarded many times</option></select>${PB(st) === 'telegram' && m.fwd ? `<input type="text" data-mk="fwdFrom" value="${esc(m.fwdFrom || '')}" placeholder="From (channel or name)" aria-label="Forwarded from">` : ''}`}
    <select data-mk="replyTo" aria-label="Reply to" title="Show a quoted reply above this message"><option value="">Not a reply</option>${st.messages.filter((x) => x.id !== m.id && x.type !== 'date').map((x) => { const q = quoteOf(st, x.id); return `<option value="${x.id}" ${m.replyTo === x.id ? 'selected' : ''}>↩ ${esc(q.name)}: ${esc(q.snip.slice(0, 28))}</option>`; }).join('')}</select>
  </div></details>`;
  return `<div class="mr ${m.from === 'me' && !isDate ? 'mr-me' : ''} ${isDate ? 'mr-date' : ''}" data-mi="${i}">
    <div class="mr-top">
      ${isDate ? '<span class="mr-tag">Date line</span>' : `<select data-mk="from" data-rebuild aria-label="Side"><option value="them" ${m.from !== 'me' ? 'selected' : ''}>Them</option><option value="me" ${m.from === 'me' ? 'selected' : ''}>Me</option></select>`}
      ${ppl}
      <select data-mk="type" data-rebuild aria-label="Message type">${TYPES.map(([k, l]) => `<option value="${k}" ${m.type === k ? 'selected' : ''}>${l}</option>`).join('')}</select>
      <span class="mr-act"><button type="button" data-act="up" title="Move up" aria-label="Move up">↑</button><button type="button" data-act="down" title="Move down" aria-label="Move down">↓</button><button type="button" data-act="dup" title="Duplicate" aria-label="Duplicate">⧉</button><button type="button" data-act="del" title="Delete" aria-label="Delete">✕</button></span>
    </div>${b}${extra}</div>`;
}
function panelChatAll() {
  const people = st.group ? `<div class="sec"><h3>Members</h3>${st.people.map((p, i) => `<div class="person" data-pi="${i}">
      <input type="color" data-pk="color" value="${esc(p.color)}" aria-label="Colour">
      <input type="text" data-pk="name" value="${esc(p.name)}" aria-label="Member name">
      <label class="mini-file ${p.avatar ? 'has' : ''}" title="Upload avatar (or drop an image)" data-updrop data-upwrap>${p.avatar ? `<img src="${p.avatar}" alt="">` : ICONS.camera}<i class="up-badge">${p.avatar ? ICONS.pencil : ICONS.plus}</i><input type="file" accept="image/*" data-pfile="${i}" hidden></label>
      ${st.people.length > 1 ? `<button type="button" class="link" data-act="del-person">✕</button>` : ''}</div>`).join('')}
      <button type="button" class="btn btn-sm" data-act="add-person">+ Add member</button></div>` : '';
  return `<div class="sec">
    <h3>${st.group ? 'Group' : 'Contact'}</h3>
    <div class="grp-seg" role="group" aria-label="Chat type"><button type="button" data-act="set-group" data-v="0" class="${st.group ? '' : 'on'}" aria-pressed="${!st.group}">${ICONS.profile} Private</button><button type="button" data-act="set-group" data-v="1" class="${st.group ? 'on' : ''}" aria-pressed="${!!st.group}">${ICONS.library} Group</button></div>
    <div class="row2">${fT('title', st.group ? 'Group name' : 'Name', st.title)}${fT('subtitle', 'Status line', st.subtitle, st.group ? 'Auto: member names' : 'online / Active now / last seen…')}</div>${st.group ? '' : statusChips()}
    ${fF('data-file="avatar"', 'Profile photo', st.avatar, 'avatar')}${toonPanel()}${streakRow()}${xRow()}${tgRow()}${tapRow()}
    <div class="row2">${fT('meName', 'Your name', st.meName, 'You')}</div>${st.platform === 'instagram' && !st.group ? igCardPanel() : ''}${st.platform === 'instagram' && st.os !== 'android' ? igIconsPanel() : ''}
  </div>${people}
  <div class="sec"><h3>Messages <small>(${st.messages.length})</small></h3>
    <div class="msgs">${st.messages.map(msgRow).join('')}</div>
    <div class="add-row"><button type="button" class="btn btn-sm" data-act="add" data-from="them">+ Them</button><button type="button" class="btn btn-sm btn-me" data-act="add" data-from="me">+ Me</button><button type="button" class="btn btn-sm" data-act="add-date">+ Date line</button>${ui.cleared && !st.messages.length ? '<button type="button" class="link" data-act="undo-clear">Undo clear</button>' : `<button type="button" class="link danger" data-act="clear-msgs">Clear all</button>`}</div>
  </div>`;
}
const MSG_SPLIT = '<div class="sec"><h3>Messages';
function embedNav() {
  const T = tabsFor(), i = T.indexOf(ui.tab), p = T[i - 1], n = T[i + 1];
  return `<div class="ap-stepnav">${p ? `<button type="button" class="btn btn-sm" data-tab="${p}">← ${tr(tabLbl(p))}</button>` : '<span></span>'}${n ? `<button type="button" class="btn btn-sm btn-primary" data-tab="${n}">${tr('Next')}: ${tr(tabLbl(n))} →</button>` : ''}</div>`;
}
function panelSetup() {
  const h = panelChatAll();
  return h.slice(0, h.indexOf(MSG_SPLIT)) + `<div class="sec"><h3>Look</h3>
    ${fC('dark', 'Dark mode', st.dark)}
    ${fF('data-file="wallpaper"', 'Chat wallpaper', st.wallpaper, 'wallpaper')}
    ${fF('data-file="meAvatar"', 'Your avatar (Discord & groups)', st.meAvatar, 'meAvatar')}
  </div>
  <div class="sec pv-ctl"><h3>Status bar and appearance</h3>${previewControls(false, 'look')}</div>
  <div class="sec"><h3>Date, clock & phone status</h3>${phoneSettings()}</div>` + embedNav();
}
function panelChat() {
  const h = panelChatAll();
  return h.slice(h.indexOf(MSG_SPLIT)) + libDrawer() + `
<details class="st-xtra" data-x="script"${ui.xscript ? ' open' : ''}><summary>${tr('Write a script or import text')}</summary>${panelScript()}</details>` + embedNav();
}
function libDrawer() { return `<details class="st-xtra" data-x="lib"${ui.xlib ? ' open' : ''}><summary>${tr(isPost(st) ? 'Characters, stickers and projects' : 'Templates, scenes and projects')}</summary>${ui.xlib ? panelLibrary() : ''}</details>`; }
function panelPostSetup() {
  return `<div class="sec pv-ctl"><h3>Look</h3>${fC('dark', 'Dark mode', st.dark)}${XR[st.platform]?.fixed ? `<p class="ap-lbl">Screen shape</p>${segBtns('screen', st.screen || '916', [['916', '9:16', 'Fills video'], ['tall', 'Tall', 'iPhone 19.5:9']])}` : ''}<p class="hint">${tr('The phone frame, names and photos are in the next step with the rest of the content.')}</p></div>` + embedNav();
}
function panelPostMid() { return panelPost() + libDrawer() + embedNav(); }
function panelDownload() {
  return `<div class="sec pv-ctl dd-top"><button type="button" class="btn btn-primary dd-one" data-act="dl-pick">${ICONS.export}<span>${tr('Download')}</span></button><p class="hint">${tr(isPost(st) ? 'Saves the post as a picture.' : 'Choose a picture, the whole chat or a video next.')}</p>${previewControls(false, 'out')}</div>
  <details class="st-xtra dd-more" data-x="dl"${ui.xdl ? ' open' : ''}><summary>${tr('More download options')}</summary><div class="sec"><h3>Image (PNG)</h3>${isPost(st) ? '' : fC('longShot', 'Long screenshot (whole conversation in one image)', st.longShot)}<div class="add-row"><button type="button" class="btn" data-act="png">PNG</button><button type="button" class="btn" data-act="copy">Copy image</button>${isPost(st) ? ((st.post?.images || []).length > 1 ? '<button type="button" class="btn" data-act="slides-zip">All slides (ZIP)</button>' : '') : '<button type="button" class="btn" data-act="zip-screens">Screens ZIP</button>'}</div><p class="hint">${tr('Image size is in the More menu under the preview.')}</p></div>
  ${isPost(st) ? '' : panelVideo()}</details>
  <div class="sec"><h3>Share</h3><div class="add-row"><button type="button" class="btn btn-sm" data-act="share-link">🔗 Share link</button><button type="button" class="btn btn-sm" data-act="share-view">👁 View-only link</button></div></div>
  <p class="ent-note" role="note"><strong>For entertainment purposes only.</strong> Your export is a fictional mockup. Don't present it as a real conversation or use it to mislead, impersonate, harass or defraud anyone. <a href="/acceptable-use/" target="_blank" rel="noopener">Acceptable use</a></p>` + embedNav();
}
function videoExtras() {
  const V = st.video, nx = V.nextState;
  return `<div class="sec vx"><h3>Scenes, captions & extras</h3>
    <div class="row2">${fS('video.intro', 'Start with', V.intro || 'none', [['none', 'The chat'], ['notif', 'Lock-screen notification']])}${fS('video.outro', 'End with', V.outro || 'none', [['none', 'The chat'], ['call', 'Incoming call screen']])}</div>
    <p class="ap-sub">Then show another chat</p>
    ${nx ? `<p class="hint">Next: <b>${esc(nx.title || 'Chat')}</b> (${esc(LABELS[nx.platform] || nx.platform)}, ${nx.messages.length} messages) <button type="button" class="link" data-act="next-clear">Remove</button></p>` : `<div class="row2"><input type="url" data-ui="nextlink" placeholder="Paste a DummyDetail share link" aria-label="Share link of the next chat"><button type="button" class="btn btn-sm" data-act="next-add">Add chat</button></div><p class="hint">Make the second chat, press “Share link”, then paste the link here. Scenes slide from one to the next.</p>`}
    ${fC('video.taps', 'Show finger taps (send button, answering calls)', !!V.taps)}
    ${fT('video.title', 'Title at the top', V.title || '', 'e.g. When your group chat finds out…')}
    <p class="hint">For captions under the phone, write one in a message’s “Caption” field (Video section of each message). It stays until the next caption.</p>
    <p class="ap-sub">Background music</p>
    <div class="row2"><label class="btn btn-sm">${MEDIA.music ? '♪ ' + esc(fit(`13px ${FONT}`, MEDIA.musicName, 150)) : 'Choose audio file'}<input type="file" accept="audio/*" data-media="music" hidden></label>${MEDIA.music ? '<button type="button" class="link" data-act="media-clear" data-k="music">Remove</button>' : ''}</div>
    ${MEDIA.music ? `<label class="f f-inline"><span>Music volume</span><input type="range" min="0" max="100" data-k="video.musicVol" data-num value="${V.musicVol ?? 50}"></label>` : ''}
    <p class="ap-sub">Your face in a corner</p>
    <div class="row2"><label class="btn btn-sm">${MEDIA.face ? '🎥 ' + esc(fit(`13px ${FONT}`, MEDIA.faceName, 150)) : 'Choose a video of you'}<input type="file" accept="video/*" data-media="face" hidden></label>${MEDIA.face ? '<button type="button" class="link" data-act="media-clear" data-k="face">Remove</button>' : ''}</div>
    ${MEDIA.face ? segBtns('video.facePos', V.facePos || 'tr', [['tl', '↖ Top left'], ['tr', '↗ Top right'], ['bl', '↙ Bottom left'], ['br', '↘ Bottom right']]) : ''}
    <p class="hint">Music and your video stay in this tab only; nothing is uploaded or saved. Use music you have the rights to. Your clip plays muted and loops.</p>
  </div>`;
}
function panelVideo() {
  const mime = pickMime();
  const [vw, vh] = videoDims(st);
  return `<div class="sec"><h3>Chat video</h3>
    <div class="row2">${fS('video.format', 'Format', st.video.format, [['9:16', '9:16 TikTok / Reels / Shorts'], ['4:5', '4:5 Feed'], ['1:1', '1:1 Square'], ['16:9', '16:9 YouTube'], ['phone', 'Phone screen only']], true)}
    ${fS('video.res', 'Resolution', st.video.res, [['720', '720p'], ['1080', '1080p (Full HD)'], ['1440', '1440p (2K)'], ['2160', '2160p (4K)']], true)}</div>
    <div class="row2">${fS('video.fps', 'Frame rate', st.video.fps, [['30', '30 FPS'], ['60', '60 FPS']])}
    ${fS('video.speed', 'Speed', st.video.speed, [['0.5', '0.5× slow'], ['0.75', '0.75×'], ['1', '1× normal'], ['1.5', '1.5×'], ['2', '2× fast']])}</div>
    ${fC('video.typing', 'Show typing indicator before their messages', st.video.typing)}
    ${fC('video.calls', 'Play the call screen before call messages', st.video.calls !== false)}
    ${fC('video.typeMine', 'Type out my messages in the input bar', st.video.typeMine)}
    <label class="f f-inline"><span>Background</span><input type="color" data-k="video.bg" value="${esc(st.video.bg)}"></label>
  </div>${videoExtras()}<div class="sec">
    <p class="hint">${uiLang === 'es' ? `Salida ${vw}×${vh}. Duración ≈ ${Math.round(timeline(st).total / 1000)} s. Usa «Retraso (s)» en cualquier mensaje para hacer pausas dramáticas.` : `Output ${vw}×${vh}. Length ≈ ${Math.round(timeline(st).total / 1000)} s. Set “Delay s” on any message for dramatic pauses.`}</p>
    <div class="add-row"><button type="button" class="btn" data-act="play">${ui.playing ? '■ Stop' : '▶ Preview'}</button><button type="button" class="btn btn-primary" data-act="video" ${mime ? '' : 'disabled'}>Export video</button><button type="button" class="btn" data-act="gif" title="Short looping GIF, up to 30 seconds">GIF</button></div>
    <div class="progress" hidden><div></div></div><p class="hint vstatus">${mime ? `Exports as ${mime.startsWith('video/mp4') ? 'MP4' : 'WebM'} — free, no watermark.` : 'Your browser can\'t record video. Try Chrome, Edge or Safari.'}</p>
  </div>`;
}
/* saved characters: one person (name, handle, photo, cartoon, streak, badge) reused on any screen */
function charTarget() { if (!isPost(st)) return null; try { const P = XDEF[XALIAS[st.platform] || st.platform] ? X(st) : st.post; return P?.rows ? P.rows[0] : P; } catch { return st.post; } }
function charNow() {
  const P = charTarget();
  if (!P) return { name: st.title, subtitle: st.subtitle, avatar: st.avatar, toon: st.toon || null, toonOn: !!st.toonOn, streak: st.streak || '', verified: !!st.verified };
  return { name: P.name || P.handle || P.sender || 'Friend', handle: P.handle || '', avatar: P.avatar || '', toon: st.toon || null, verified: !!P.verified, streak: P.streak || '' };
}
function charApply(c) {
  const P = charTarget();
  if (c.toon) st.toon = c.toon;
  if (!P) {
    st.title = c.name; if (c.subtitle != null) st.subtitle = c.subtitle; st.avatar = c.avatar || ''; st.verified = !!c.verified;
    if (st.platform === 'snapchat' && c.streak != null) st.streak = c.streak;
    if (c.toonOn && c.avatar) { st.toonOn = true; st.toonLen = c.avatar.length; }
    if (st.people[0]) { st.people[0].name = c.name; st.people[0].avatar = c.avatar || ''; } return;
  }
  const handle = c.handle || String(c.name || '').toLowerCase().replace(/[^a-z0-9._]+/g, '.').replace(/^\.+|\.+$/g, '');
  if ('name' in P) P.name = st.platform === 'igstory' ? handle : c.name;
  if ('handle' in P) P.handle = handle;
  if ('sender' in P) P.sender = c.name;
  if ('avatar' in P) P.avatar = c.avatar || '';
  if ('verified' in P) P.verified = !!c.verified;
  if ('streak' in P && c.streak) P.streak = c.streak;
  if (/story/.test(st.platform) && c.toonOn && c.avatar) P.toon = true;
}
const tplKind = (t, i) => i < 3 ? 'Starter' : SCENES(st.platform).some((x) => x.name === t.name) ? 'Everyday scene' : 'Story script';
function tplSec(useAct) {
  const T = isPost(st) ? [] : TEMPLATES(); if (!T.length) return '';
  return `<div class="sec tpl-sec"><h3>Templates <span class="pill">${T.length}</span></h3><input type="search" data-ui="tplq" placeholder="Search templates, e.g. party, landlord, group" aria-label="Search templates">
    <div class="ap-gal">${T.map((t, i) => `<button type="button" class="ap-tpl" data-act="${useAct}" data-k="${i}" data-q="${esc((t.name + ' ' + tplKind(t, i)).toLowerCase())}"><canvas data-tpl="${i}" aria-hidden="true"></canvas><span>${esc(t.name)}</span><small>${tplKind(t, i)}</small></button>`).join('')}</div><p class="hint tpl-none" hidden>No templates match.</p></div>`;
}
function batchSec() {
  if (isPost(st)) return '';
  return `<div class="sec"><h3>Batch & copies</h3>
    <p class="hint">Download this chat drawn in other chat apps, one PNG per app, in a ZIP.</p>
    <button type="button" class="btn btn-sm" data-act="all-apps">This chat in ${ALL_APPS.length} apps (ZIP)</button>
    <p class="hint" style="margin-top:12px">Many versions from a spreadsheet: write placeholders like <code>{name}</code> or <code>{time}</code> in the contact name and messages, then choose a CSV file whose first row has the same column names. You get one PNG per row (up to 200) in a ZIP.</p>
    <label class="btn btn-sm">Choose CSV file<input type="file" accept=".csv,text/csv" data-csv hidden></label>
  </div>`;
}
function panelLibrary() {
  queueMicrotask(drawThumbs);
  const chars = LS.get('cs_chars', []), stickers = LS.get('cs_stickers', []), projects = LS.get('cs_projects', []);
  return `${tplSec('tpl-use')}${batchSec()}${CHAT.includes(st.platform) ? `<div class="sec"><h3>Starting scenes</h3><p class="hint">Everyday example chats to start from. Picking one replaces the current messages; your contact name and photo stay.</p><div class="scenes">${SCENES(st.platform).map((sc, k) => `<button type="button" data-act="scene" data-k="${k}"><b>${esc(sc.name)}</b><span>${esc(sc.desc)}</span></button>`).join('')}</div></div>` : ''}<div class="sec"><h3>Characters</h3>
    <p class="hint">Save the current person (name, photo, cartoon, streak, badge) and reuse them on any screen: chats, profiles, stories, posts and chat lists.</p>
    <div class="chips">${chars.map((c, k) => `<span class="chip"><button type="button" data-act="char-apply" data-k="${k}">${c.avatar ? `<img src="${c.avatar}" alt="">` : ''}${esc(c.name)}</button><button type="button" class="x" data-act="char-del" data-k="${k}" aria-label="Delete">✕</button></span>`).join('') || '<span class="hint">No characters yet.</span>'}</div>
    <button type="button" class="btn btn-sm" data-act="char-save">+ Save current person</button></div>
  <div class="sec"><h3>Stickers</h3>
    <div class="chips">${stickers.map((src, k) => `<span class="chip chip-st"><button type="button" data-act="sticker-add" data-k="${k}" title="Add as message"><img src="${src}" alt=""></button><button type="button" class="x" data-act="sticker-del" data-k="${k}" aria-label="Delete">✕</button></span>`).join('') || '<span class="hint">Upload PNG stickers to reuse them.</span>'}</div>
    ${fF('data-stickerlib="1"', 'Upload sticker', false)}</div>
  <div class="sec"><h3>Projects</h3>
    <div class="row2"><label class="f"><span>Project name</span><input type="text" data-ui="pname" placeholder="Episode 1"></label><button type="button" class="btn btn-sm self-end" data-act="proj-save">Save project</button></div>
    <ul class="projects">${projects.map((p, k) => `<li><strong>${esc(p.name)}</strong><small>${LABELS[p.state.platform] || ''} · ${new Date(p.saved).toLocaleDateString()}</small><span><button type="button" class="link" data-act="proj-load" data-k="${k}">Open</button><button type="button" class="link" data-act="proj-json" data-k="${k}">JSON</button><button type="button" class="link danger" data-act="proj-del" data-k="${k}">Delete</button></span></li>`).join('') || '<li class="hint">No saved projects.</li>'}</ul>
    <div class="add-row">${projects.length ? '<button type="button" class="btn btn-sm btn-primary" data-act="zip-all">All projects as PNG ZIP</button>' : ''}<label class="btn btn-sm">Import JSON<input type="file" accept="application/json,.json" data-import="1" hidden></label><button type="button" class="btn btn-sm" data-act="cur-json">Export current JSON</button></div>
  </div>`;
}
function panelScript() {
  return `<div class="sec"><h3>Script assistant</h3>
    <p class="hint">Generates a starter story using your contact name. Replaces the current messages.</p>
    <div class="row2">${fS('_genre', 'Genre', ui.genre || 'funny', Object.keys(SCRIPTS).map((g) => [g, g[0].toUpperCase() + g.slice(1)]))}<button type="button" class="btn btn-sm btn-primary self-end" data-act="gen">✨ Generate story</button></div>
  </div>
  <div class="sec"><h3>Import from text</h3>
    <p class="hint">One message per line: <code>Name: message</code>. Use <code>Me:</code> (or your name) for your side, <code>--- Today</code> for a date line. Several names → group chat.</p>
    <textarea data-ui="import" rows="8" placeholder="Alex: did you see that?&#10;Me: see what&#10;Alex: LOOK OUTSIDE"></textarea>
    <button type="button" class="btn btn-sm btn-primary" data-act="import">Convert to chat</button></div>`;
}
function commentCard(c, path, reply) {
  const p = st.platform, x = p === 'xreplies', yt = p === 'ytcomments';
  const acts = `<span class="mr-act"><button type="button" data-act="c-up" title="Move up" aria-label="Move up">↑</button><button type="button" data-act="c-down" title="Move down" aria-label="Move down">↓</button><button type="button" data-act="c-dup" title="Duplicate" aria-label="Duplicate">⧉</button><button type="button" data-act="c-del" title="Delete" aria-label="Delete">✕</button></span>`;
  return `<div class="cm ${reply ? 'cm-reply' : ''}" data-cpath="${path}">
    <div class="cm-head"><b>${reply ? '↳ Reply' : 'Comment'}</b>${acts}</div>
    <div class="row2">${fT(path + '.name', x ? 'Display name' : 'Username', c.name)}${x ? fT(path + '.handle', 'Handle', c.handle) : fT(path + '.time', 'Time', c.time)}</div>
    ${fA(path + '.text', 'Text', c.text)}
    <div class="row2">${fT(path + '.likes', 'Likes', c.likes)}${x ? fT(path + '.time', 'Time', c.time) : fF(`data-file="${path}.avatar"`, 'Photo', c.avatar, path + '.avatar')}</div>
    ${x ? fF(`data-file="${path}.avatar"`, 'Photo', c.avatar, path + '.avatar') : ''}
    <div class="chk-row">${fC(path + '.verified', 'Verified', c.verified)}${fC(path + '.liked', 'Liked', c.liked)}${x ? '' : fC(path + '.creator', 'Creator', c.creator)}${!reply && !x ? fC(path + '.pinned', 'Pinned', c.pinned) : ''}${yt || p === 'ttcomments' ? fC(path + '.hearted', 'Creator ♥', c.hearted) : ''}</div>
    ${reply ? '' : `<div class="row2">${fT(path + '.more', x ? 'Hidden replies' : 'More replies (count)', c.more, '0')}<div class="f"><span>&nbsp;</span><button type="button" class="btn btn-sm" data-act="c-reply">+ Add reply</button></div></div>`}
  </div>${(c.replies || []).map((r, ri) => commentCard(r, `${path}.replies.${ri}`, true)).join('')}`;
}
function panelComments() {
  const C = st.comments, x = st.platform === 'xreplies' || st.platform === 'threadsreplies';
  return `<div class="sec"><h3>${LABELS[st.platform]}</h3>${st.platform === 'ttreply' ? `${fImg('comments.image', 'Video background', C.image, { hint: 'The first comment becomes the reply sticker' })}${fT('comments.caption', 'Caption', C.caption || '', 'Replying to @user 💬')}` : ''}
    <div class="row2">${fT('comments.owner', x ? 'Replying to (handle)' : 'Post owner (creator)', C.owner)}${x ? '' : fT('comments.total', 'Total comments', C.total)}</div>
    ${fC('dark', 'Dark mode', st.dark)}
  </div>
  <div class="sec"><h3>Comments <span class="pill">${C.list.length}</span></h3>
    <div class="cms">${C.list.map((c, ci) => commentCard(c, `comments.list.${ci}`, false)).join('')}</div>
    <button type="button" class="btn btn-sm btn-primary" data-act="c-add">+ Add comment</button>
    <p class="hint">Tick <b>Creator</b> to mark the post owner. Leave likes blank to hide the count. Use the PNG export for a crisp screenshot.</p>
  </div>`;
}
function commentAct(act, b) {
  const path = b.closest('[data-cpath]')?.dataset.cpath;
  const C = st.comments;
  if (act === 'c-add') { C.list.push(mkComment({ name: 'new.user', handle: 'newuser', text: '', time: 'now', likes: '' })); renderBody(); body.querySelector('.cms > .cm:last-of-type textarea')?.focus(); return true; }
  if (!path) return false;
  const ks = path.split('.'), idx = +ks.pop(), arr = getP(st, ks.join('.'));
  switch (act) {
    case 'c-up': if (idx > 0) [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]]; break;
    case 'c-down': if (idx < arr.length - 1) [arr[idx + 1], arr[idx]] = [arr[idx], arr[idx + 1]]; break;
    case 'c-dup': arr.splice(idx + 1, 0, JSON.parse(JSON.stringify({ ...arr[idx], id: uid() }))); break;
    case 'c-del': arr.splice(idx, 1); break;
    case 'c-reply': (arr[idx].replies ||= []).push(mkComment({ name: C.owner, handle: C.owner, text: '', time: 'now', likes: '', creator: st.platform !== 'xreplies' })); break;
    default: return false;
  }
  renderBody(); return true;
}
function panelPost() {
  if (isComments(st)) return panelComments();
  const xe = XED[XALIAS[st.platform] || st.platform]; if (xe) return xe();
  const P = st.post, ig = st.platform === 'igpost';
  const imgs = ig ? postImgs('Images (several = carousel)') : fGal('post.images', P.images, 'Image (optional)', { attr: 'data-postimgs="1"', max: 1 });
  if (ig) return `<div class="sec"><h3>Instagram post</h3>
    <div class="row2">${fT('post.handle', 'Username', P.handle)}${fC('post.verified', 'Verified badge', P.verified)}</div>
    ${fF('data-file="post.avatar"', 'Profile photo', P.avatar, 'post.avatar')}
    <div class="row2">${fT('post.collab', 'Collaborator (… and name)', P.collab, 'optional')}${fC('post.ring', 'Story ring', P.ring !== false)}</div>
    <div class="row2">${fT('post.igMusic', 'Music line', P.igMusic, 'Artist · Song')}${fT('post.location', 'Location', P.location)}</div>
    <div class="row2">${fT('post.partner', 'Paid partnership with', P.partner, 'brand (optional)')}${fC('post.ad', 'Ad label', P.ad)}</div>
    ${imgs}
    <div class="row2">${fS('post.ratio', 'Shape', P.ratio, [['4:5', 'Portrait 4:5'], ['1:1', 'Square 1:1'], ['9:16', 'Tall (reel in feed)']])}${fC('post.video', 'Video (mute icon)', P.video)}</div>
    <div class="row2">${fT('post.cta', 'Ad button', P.cta, 'e.g. Shop Now')}${fT('post.ctaColor', 'Button colour', P.ctaColor, '#E0483E')}</div>
    ${fA('post.caption', 'Caption', P.caption)}
    <div class="row2">${fT('post.likes', 'Likes', P.likes)}${fT('post.comments', 'Comments', P.comments)}</div>
    <div class="row2">${fT('post.igReposts', 'Reposts', P.igReposts)}${fT('post.igShares', 'Shares', P.igShares)}</div>
    <div class="row2">${fS('post.social', 'Line under icons', P.social || (P.likedBy ? 'liked' : 'none'), [['liked', 'Liked by … and others'], ['followed', 'Followed by … and N others'], ['none', 'None']], true)}${fT('post.likedBy', 'Username in that line', P.likedBy)}</div>
    ${P.social === 'followed' ? fT('post.followers', 'Others count', P.followers, '154K') : ''}
    <div class="row2">${fT('post.time', 'Date', P.time)}${fC('post.translate', 'See Translation', P.translate !== false)}</div>
    ${fC('post.phone', 'Phone screen (status bar and tab bar)', P.phone !== false)}
    <div class="row2">${fC('post.liked', 'Liked (red heart)', P.liked)}${fC('post.saved', 'Saved', P.saved)}</div>
    ${fC('dark', 'Dark mode', st.dark)}
    ${(P.images || []).length > 1 ? '<button type="button" class="btn btn-sm btn-primary" data-act="slides-zip">Download all slides (ZIP)</button>' : ''}
  </div>`;
  return `<div class="sec"><h3>X / Twitter post</h3>
    <div class="row2">${fT('post.name', 'Display name', P.name)}${fT('post.handle', 'Handle', P.handle)}</div>
    ${fF('data-file="post.avatar"', 'Profile photo', P.avatar, 'post.avatar')}
    <div class="row2">${fC('post.verified', 'Verified', P.verified)}${fS('post.badge', 'Badge colour', P.badge, [['blue', 'Blue'], ['gold', 'Gold (business)'], ['grey', 'Grey (government)']])}</div>
    ${fA('post.text', 'Post text', P.text)}
    ${imgs}
    <div class="row2">${fT('post.date', 'Time · date', P.date)}${fT('post.views', 'Views', P.views)}</div>
    <div class="row2">${fT('post.reposts', 'Reposts', P.reposts)}${fT('post.quotes', 'Quotes', P.quotes)}</div>
    <div class="row2">${fT('post.xlikes', 'Likes', P.xlikes)}${fT('post.bookmarks', 'Bookmarks', P.bookmarks)}</div>
    ${fC('dark', 'Dark mode', st.dark)}
  </div>`;
}

/* ── image upload component (used for every image field) ── */
function fImg(path, label, src, o = {}) {
  const attr = o.attr || `data-file="${path}"`;
  const inp = `<input type="file" accept="image/*" ${attr} hidden>`;
  return `<div class="up ${o.round ? 'up-round' : ''} ${o.sm ? 'up-sm' : ''} ${src ? 'has' : ''}" data-updrop data-upwrap>
    <label class="up-thumb" title="${src ? 'Replace' : 'Upload'} ${esc(label)}">${src ? `<img src="${src}" alt="">` : `<span class="up-ph">${ICONS.image}</span>`}<i class="up-badge">${src ? ICONS.pencil : ICONS.plus}</i>${inp}</label>
    <div class="up-main"><div class="up-top"><b>${label}</b>${src && o.clear !== false ? `<button type="button" class="up-x" data-act="clear" data-key="${o.clear || path}" title="Remove image" aria-label="Remove ${esc(label)}">${ICONS.trash}</button>` : ''}</div>
      <div class="up-acts"><label class="up-btn">${ICONS.upload}<span>${src ? 'Replace' : 'Upload'}</span>${inp}</label><span class="up-url">${ICONS.link}<input type="url" data-upurl placeholder="Paste URL" aria-label="${esc(label)} image URL"></span></div>
      ${o.sm ? '' : `<small class="up-hint">${o.hint || 'JPG, PNG, GIF or WebP · drop or paste an image here'}</small>`}</div></div>`;
}
// Multi-image picker: thumbnail tiles plus an add tile.
function fGal(path, arr, label, o = {}) {
  arr = arr || [];
  const attr = o.attr || `data-gal="${path}"`, full = o.max && arr.length >= o.max;
  return `<div class="f up-gal" data-upwrap><span class="up-lbl">${label}${arr.length ? ` <em class="up-count">${arr.length}</em>` : ''}</span><div class="up-grid" data-updrop>
    ${arr.map((src, k) => `<div class="up-tile ${o.slide != null && (o.slide | 0) === k ? 'on' : ''}"><button type="button" ${o.slide != null ? `data-act="slide" data-k="${k}" title="Show this image"` : 'tabindex="-1"'}><img src="${src}" alt=""></button><button type="button" class="up-tx" data-act="gal-del" data-path="${path}" data-k="${k}" aria-label="Remove image">${ICONS.x}</button></div>`).join('')}
    <label class="up-add" title="${full ? 'Replace image' : 'Add images'}">${full ? ICONS.pencil : ICONS.plus}<span>${full ? 'Replace' : arr.length ? 'Add more' : 'Upload'}</span><input type="file" accept="image/*" ${o.max === 1 ? '' : 'multiple'} ${attr} hidden></label>
  </div><span class="up-url up-url-wide">${ICONS.link}<input type="url" data-upurl placeholder="…or paste an image URL and press Enter" aria-label="${esc(label)} URL"></span>${o.hint ? `<small class="up-hint">${o.hint}</small>` : ''}</div>`;
}
const fColor = (k, label, v) => `<label class="f"><span>${label}</span><input type="color" data-k="${k}" value="${esc(v || '#000000')}"></label>`;
// Generic list editor (notifications, inbox rows, AI messages…).
function listEd(path, items, title, body, addLabel) {
  const acts = '<span class="mr-act"><button type="button" data-act="l-up" title="Move up" aria-label="Move up">↑</button><button type="button" data-act="l-down" title="Move down" aria-label="Move down">↓</button><button type="button" data-act="l-dup" title="Duplicate" aria-label="Duplicate">⧉</button><button type="button" data-act="l-del" title="Delete" aria-label="Delete">✕</button></span>';
  return `<div class="xl" data-lpath="${path}">${(items || []).map((it, i) => `<div class="cm xl-item" data-li="${i}"><div class="cm-head"><b>${title(it, i)}</b>${acts}</div>${body(it, `${path}.${i}`, i)}</div>`).join('')}
    <button type="button" class="btn btn-sm btn-primary" data-act="l-add">+ ${addLabel}</button></div>`;
}
function listAct(act, b) {
  const box = b.closest('[data-lpath]'); if (!box) return false;
  const path = box.dataset.lpath, arr = getP(st, path); if (!Array.isArray(arr)) return false;
  if (act === 'l-add') {
    const key = path.replace(/^x\./, ''), mk = XNEW[key], it = mk ? mk() : {};
    if (key === 'aichat.msgs') it.role = arr[arr.length - 1]?.role === 'user' ? 'ai' : 'user';
    arr.push(it); renderBody(); return true;
  }
  const i = +b.closest('[data-li]')?.dataset.li; if (!(i >= 0)) return false;
  switch (act) {
    case 'l-up': if (i > 0) [arr[i - 1], arr[i]] = [arr[i], arr[i - 1]]; break;
    case 'l-down': if (i < arr.length - 1) [arr[i + 1], arr[i]] = [arr[i], arr[i + 1]]; break;
    case 'l-dup': arr.splice(i + 1, 0, JSON.parse(JSON.stringify(arr[i]))); break;
    case 'l-del': arr.splice(i, 1); break;
    default: return false;
  }
  renderBody(); return true;
}
const darkRow = () => fC('dark', 'Dark mode', st.dark);
const postImgs = (label, hint) => fGal('post.images', st.post.images, label, { attr: 'data-postimgs="1"', slide: st.post.slide, hint: hint || 'Several images = carousel. Click a tile to show it.' });
const XED = {
  homescreen() {
    const Hs = X(st), p = 'x.homescreen';
    return `<div class="sec"><h3>Home screen</h3>${fImg(p + '.wallpaper', 'Wallpaper', Hs.wallpaper, { hint: 'Tall photos look best · drop or paste an image' })}
      ${fA(p + '.apps', 'Apps (comma separated)', Hs.apps)}${fT(p + '.dock', 'Dock apps (up to 4)', Hs.dock)}${fT(p + '.badges', 'Badges, e.g. Messages:3, Mail:12', Hs.badges)}</div>
    <div class="sec"><h3>Weather widget</h3>${fC(p + '.widget', 'Show the widget', Hs.widget)}<div class="row2">${fT(p + '.city', 'City', Hs.city)}${fT(p + '.temp', 'Temperature', Hs.temp)}</div><div class="row2">${fT(p + '.cond', 'Conditions', Hs.cond)}${fT(p + '.range', 'High / low', Hs.range)}</div></div>`;
  },
  aichat() {
    const A = X(st), p = 'x.aichat';
    return `<div class="sec"><h3>AI chat</h3>
      <div class="row2">${fT(p + '.title', 'Assistant name', A.title)}${fT(p + '.model', 'Model line (optional)', A.model)}</div>
      ${fT(p + '.input', 'Input placeholder', A.input)}${darkRow()}
      <p class="hint">A neutral assistant design with no real brand logo. Lines starting with “- ” become bullet points.</p></div>
    <div class="sec"><h3>Conversation <span class="pill">${A.msgs.length}</span></h3>${listEd(p + '.msgs', A.msgs, (m) => (m.role === 'user' ? '🙋 You' : '✨ Assistant'),
      (m, q) => `${fS(q + '.role', 'From', m.role, [['user', 'You'], ['ai', 'Assistant']], true)}${fA(q + '.text', 'Message', m.text)}${fImg(q + '.img', 'Image (optional)', m.img, { sm: true })}`, 'Add message')}</div>`;
  },
  email() {
    const E = X(st), p = 'x.email';
    return `<div class="sec"><h3>Email</h3>${fT(p + '.subject', 'Subject', E.subject)}
      <div class="row2">${fT(p + '.name', 'Sender name', E.name)}${fT(p + '.time', 'Time', E.time)}</div>
      ${fImg(p + '.avatar', 'Sender photo', E.avatar, { round: true })}
      <div class="row2">${fT(p + '.to', 'To', E.to)}${fT(p + '.box', 'Mailbox', E.box)}</div>
      ${fA(p + '.body', 'Body', E.body)}
      ${fImg(p + '.image', 'Inline image (optional)', E.image)}
      <div class="row2">${fT(p + '.attach', 'Attachment', E.attach, 'Blank hides it')}${fT(p + '.attachSize', 'Size', E.attachSize)}</div>
      <div class="chk-row">${fC(p + '.starred', 'Starred', E.starred)}${darkRow()}</div></div>`;
  },
  lockscreen() {
    const L = X(st), p = 'x.lockscreen';
    return `<div class="sec"><h3>Lock screen</h3>${fImg(p + '.wallpaper', 'Wallpaper', L.wallpaper, { hint: 'Tall photos look best · drop or paste an image' })}
      <div class="row2">${fT(p + '.time', 'Big clock', L.time)}${fT(p + '.date', 'Date line', L.date)}</div>
      <div class="row2">${fC(p + '.glassClock', 'Glass clock (iOS 26)', L.glassClock !== false)}${fS(p + '.style', 'Notification style', L.style || (st.dark ? 'dark' : 'glass'), [['glass', 'Clear glass'], ['light', 'Light'], ['dark', 'Dark']])}</div>
      <div class="row2">${fT(p + '.carrier', 'Carrier name', L.carrier)}${fC(p + '.silent', 'Silent mode bell', L.silent)}</div>
      <div class="row2">${fC(p + '.lowPower', 'Low Power Mode (yellow battery)', L.lowPower)}${fC(p + '.island', 'Dynamic Island', L.island !== false)}</div></div>
    <div class="sec"><h3>Widgets</h3>${fC(p + '.weather', 'Weather widget', L.weather !== false, true)}
      ${L.weather !== false ? `<div class="row2">${fS(p + '.wIcon', 'Icon', L.wIcon || 'moon', [['moon', 'Clear night'], ['sun', 'Sunny'], ['cloud', 'Cloudy'], ['rain', 'Rain']])}${fT(p + '.temp', 'Temperature', L.temp)}</div><div class="row2">${fT(p + '.cond', 'Condition', L.cond)}${fT(p + '.range', 'High / low', L.range)}</div>` : ''}
      ${fC(p + '.stocks', 'Stocks widget', L.stocks !== false, true)}${L.stocks !== false ? fA(p + '.tickers', 'Rows: name | price | up or down (max 3)', L.tickers) : ''}</div>
    <div class="sec"><h3>Notifications <span class="pill">${L.notifs.length}</span></h3>${listEd(p + '.notifs', L.notifs, (n) => esc(n.app || 'App'),
      (n, q) => `<div class="row2">${fT(q + '.app', 'App name', n.app)}${fColor(q + '.color', 'Icon colour', n.color)}</div>${fImg(q + '.icon', 'App icon (optional)', n.icon, { sm: true })}
        <div class="row2">${fT(q + '.sender', 'Contact (shows a photo circle)', n.sender, 'optional')}${fColor(q + '.avatarColor', 'Circle colour', n.avatarColor || '#2EC4D6')}</div>${fImg(q + '.avatar', 'Contact photo (optional)', n.avatar, { sm: true, round: true })}
        <div class="row2">${fT(q + '.title', 'Title', n.title)}${fT(q + '.time', 'Time', n.time)}</div>${fA(q + '.text', 'Text', n.text)}`, 'Add notification')}</div>`;
  },
  recents() {
    const Rc = X(st), p = 'x.recents';
    return `<div class="sec"><h3>Missed calls list</h3>${segBtns(p + '.style', Rc.style || 'ios', [['ios', 'iPhone style'], ['android', 'Android style']])}${segBtns(p + '.filter', Rc.filter || 'all', [['all', 'All calls'], ['missed', 'Missed only']])}${darkRow()}</div>
    <div class="sec"><h3>Calls <span class="pill">${Rc.rows.length}</span></h3>${listEd(p + '.rows', Rc.rows, (r) => esc(r.name || 'Call'), (r, q) => `<div class="row2">${fT(q + '.name', 'Name', r.name)}${fS(q + '.kind', 'Call', r.kind, [['missed', 'Missed (red)'], ['in', 'Incoming'], ['out', 'Outgoing']], true)}</div><div class="row2">${fT(q + '.label', 'Label', r.label, 'mobile')}${fT(q + '.time', 'Time', r.time)}</div><div class="row2">${fT(q + '.count', 'How many times', r.count, 'e.g. 3 (blank = 1)')}${fT(q + '.day', 'Day heading (Android)', r.day, 'Today')}</div>`, 'Add call')}</div>`;
  },
  androidshade() {
    const A = X(st), p = 'x.androidshade';
    return `<div class="sec"><h3>Android notification shade</h3><div class="row2">${fT(p + '.clock', 'Clock', A.clock)}${fT(p + '.date', 'Date', A.date)}</div>${fC(p + '.dark', 'Dark theme', A.dark !== false)}${fT(p + '.tiles', 'Quick settings (comma separated, * = on)', A.tiles)}<label class="f f-inline"><span>Brightness</span><input type="range" min="0" max="100" data-k="${p}.brightness" data-num value="${A.brightness ?? 60}"></label></div>
    <div class="sec"><h3>Notifications <span class="pill">${A.notifs.length}</span></h3><p class="hint">Notifications next to each other from the same app are grouped into one card.</p>${listEd(p + '.notifs', A.notifs, (n) => esc(n.app + ' · ' + (n.title || '')), (n, q) => `<div class="row2">${fT(q + '.app', 'App name', n.app)}<label class="f f-inline"><span>Icon colour</span><input type="color" data-k="${q}.color" value="${esc(n.color || '#1A73E8')}"></label></div><div class="row2">${fT(q + '.title', 'Title', n.title)}${fT(q + '.time', 'Time', n.time)}</div>${fT(q + '.text', 'Text', n.text)}${fImg(q + '.avatar', 'Photo (optional)', n.avatar, { round: true, sm: true })}`, 'Add notification')}</div>`;
  },
  datematch() {
    const D = X(st), p = 'x.datematch';
    const head = `<div class="sec"><h3>Dating screens</h3>${segBtns(p + '.view', D.view || 'match', [['match', 'Match screen'], ['list', 'Matches list']])}<div class="row2"><label class="f f-inline"><span>Colour 1</span><input type="color" data-k="${p}.c1" value="${esc(D.c1 || '#FF5F6D')}"></label><label class="f f-inline"><span>Colour 2</span><input type="color" data-k="${p}.c2" value="${esc(D.c2 || '#FFC371')}"></label></div></div>`;
    if (D.view === 'list') return head + `<div class="sec">${darkRow()}${fT(p + '.newMatches', 'New matches (comma separated)', D.newMatches)}</div><div class="sec"><h3>Messages <span class="pill">${D.rows.length}</span></h3>${listEd(p + '.rows', D.rows, (r) => esc(r.name || 'Match'), (r, q) => `<div class="row2">${fT(q + '.name', 'Name', r.name)}${fT(q + '.time', 'Time', r.time)}</div>${fT(q + '.text', 'Last message', r.text)}${fC(q + '.unread', 'Unread', r.unread)}${fImg(q + '.avatar', 'Photo', r.avatar, { round: true, sm: true })}`, 'Add match')}</div>`;
    return head + `<div class="sec"><div class="row2">${fT(p + '.name', 'Their name', D.name)}${fT(p + '.title', 'Headline', D.title)}</div>${fT(p + '.sub', 'Line under it', D.sub)}${fT(p + '.field', 'Message field text', D.field)}<div class="row2">${fImg(p + '.photo', 'Their photo', D.photo, { round: true, sm: true })}${fImg(p + '.mePhoto', 'Your photo', D.mePhoto, { round: true, sm: true })}</div><p class="hint">Our own match-screen design. Use photos you have permission to use.</p></div>`;
  },
  callscreen() {
    const C = X(st), p = 'x.callscreen';
    return `<div class="sec"><h3>Call screen</h3>
      <div class="row2">${fT(p + '.name', 'Caller name', C.name)}${fS(p + '.state', 'State', C.state, [['incoming', 'Incoming call'], ['ongoing', 'In a call']], true)}</div>
      <div class="row2">${C.state === 'ongoing' ? fT(p + '.duration', 'Call timer', C.duration) : fT(p + '.label', 'Number label', C.label, 'mobile')}</div>
      ${fImg(p + '.avatar', 'Caller photo', C.avatar, { round: true })}
      ${fImg(p + '.wallpaper', 'Background photo', C.wallpaper, { hint: 'Dimmed behind the buttons' })}</div>`;
  },
  igstory() {
    const S = X(st), p = 'x.igstory', snap = st.platform === 'snapstory';
    return `<div class="sec"><h3>Story</h3>${fImg(p + '.image', 'Story photo', S.image, { hint: 'Vertical 9:16 photos fill the screen' })}
      <div class="row2">${fT(p + '.name', 'Username', S.name)}${fT(p + '.time', 'Posted', S.time)}</div>
      ${fImg(p + '.avatar', 'Profile photo', S.avatar, { round: true, sm: true })}
      ${fA(p + '.text', 'Text on story', S.text)}
      <div class="row2">${fS(p + '.textStyle', 'Text style', S.textStyle, snap ? [['pill', 'Caption bar'], ['plain', 'Big text'], ['none', 'Hidden']] : [['pill', 'White label'], ['plain', 'Plain with shadow'], ['none', 'Hidden']])}${fT(p + '.link', 'Link sticker', S.link, 'example.com')}</div>
      ${snap ? `<label class="f"><span>Caption height (${Math.round(+(S.capY ?? 62))}% down)</span><input type="range" min="10" max="88" step="1" data-k="${p}.capY" value="${+(S.capY ?? 62)}" aria-label="Caption height"></label>
      ${fT(p + '.sub', 'Line under the name', S.sub || '', 'e.g. My Story, Public profile')}<div class="chk-row">${fC(p + '.toon', 'Use my cartoon avatar as the profile photo', !!S.toon)}${fC(p + '.stTime', 'Time sticker', !!S.stTime)}</div><div class="row2">${fT(p + '.stLoc', 'Location sticker', S.stLoc || '', 'e.g. Brighton Pier')}${fT(p + '.stMusic', 'Music sticker', S.stMusic || '', 'Song · Artist')}</div>
      <div class="chk-row">${fC(p + '.own', 'Your own story (views instead of reply bar)', !!S.own, true)}</div>
      ${S.own ? `<div class="row2">${fT(p + '.views', 'Views', S.views || '', 'e.g. 128')}${fT(p + '.shots', 'Screenshots', S.shots || '', 'blank = hide')}</div>` : ''}` : ''}
      <div class="row2">${fT(p + '.segs', 'Stories in row', S.segs)}${fT(p + '.seg', 'Current story', S.seg)}</div>
      <div class="row2">${fT(p + '.music', 'Music line', S.music, 'Artist · Song')}${fT(p + '.reply', 'Reply placeholder', S.reply)}</div>
      ${snap ? '' : fC(p + '.liked', 'Liked (red heart)', S.liked)}</div>`;
  },
  msgrinbox() {
    const I = X(st), p = 'x.msgrinbox';
    return `<div class="sec"><h3>Messenger chats</h3>${fImg(p + '.me', 'Your profile photo', I.me, { round: true, sm: true })}${fT(p + '.myNote', 'Note bubble on your photo', I.myNote, 'blank = none')}${darkRow()}</div>
    <div class="sec"><h3>Notes row <span class="pill">${(I.notes || []).length}</span></h3>${listEd(p + '.notes', I.notes || [], (r) => esc(r.name || 'Friend'), (r, q) => `${fT(q + '.name', 'Name', r.name)}${fImg(q + '.avatar', 'Photo', r.avatar, { round: true, sm: true })}${fC(q + '.online', 'Online now', r.online)}`, 'Add friend')}</div>
    <div class="sec"><h3>Chats <span class="pill">${I.rows.length}</span></h3>${listEd(p + '.rows', I.rows, (r) => esc(r.name || 'Chat'),
      (r, q) => `<div class="row2">${fT(q + '.name', 'Name', r.name)}${fT(q + '.time', 'Time', r.time)}</div>${fT(q + '.text', 'Last message', r.text)}${fImg(q + '.avatar', 'Photo', r.avatar, { round: true, sm: true })}${r.group ? fImg(q + '.avatar2', 'Second photo (group)', r.avatar2, { round: true, sm: true }) : ''}
        <div class="chk-row">${fC(q + '.group', 'Group chat', r.group, true)}${fC(q + '.unread', 'Unread', r.unread)}${fC(q + '.online', 'Online now', r.online)}${fC(q + '.seen', 'Seen (small photo)', r.seen)}</div>`, 'Add chat')}</div>`;
  },
  snapinbox() {
    const I = X(st), p = 'x.snapinbox';
    const states = [['new', 'New (unopened)'], ['received', 'Received (you opened)'], ['delivered', 'Delivered (yours)'], ['opened', 'Opened (they opened yours)'], ['screenshot', 'Screenshot'], ['replayed', 'Replayed'], ['chat', 'Tap to chat']];
    return `<div class="sec"><h3>Snapchat chat list</h3>${darkRow()}${fC(p + '.chips', 'Filter chips (All, Unread…)', I.chips !== false)}${fImg(p + '.me', 'Your photo (top left)', I.me, { round: true, sm: true })}</div>
    <div class="sec"><h3>Friends <span class="pill">${I.rows.length}</span></h3><p class="hint">Status colour: red = photo Snap, purple = video Snap, blue = chat. Filled = new or delivered, outline = opened.</p>${listEd(p + '.rows', I.rows, (r) => esc(r.name || 'Friend') + (r.streak ? ' · ' + esc(r.streak) + '🔥' : ''),
      (r, q) => `<div class="row2">${fT(q + '.name', 'Name', r.name)}${fT(q + '.time', 'Time', r.time, 'e.g. 2m, 3h, 1d')}</div>
        <div class="row2">${fS(q + '.state', 'Status', r.state || 'opened', states)}${fS(q + '.kind', 'Kind', r.kind || 'photo', Object.entries(SNAPK).map(([k, [l]]) => [k, l]))}</div>
        <div class="row2">${fT(q + '.streak', 'Streak 🔥', r.streak || '', 'blank = none')}${fS(q + '.story', 'Story ring', r.story || 'none', [['none', 'None'], ['new', 'New story'], ['seen', 'Seen story']])}</div>
        <div class="chk-row">${fC(q + '.streakEnd', 'Streak about to end ⌛', !!r.streakEnd)}</div>${fImg(q + '.avatar', 'Photo', r.avatar, { round: true, sm: true })}`, 'Add friend')}</div>`;
  },
  imsginbox() {
    const I = X(st), p = 'x.imsginbox';
    return `<div class="sec"><h3>Messages list</h3>${darkRow()}${fC(p + '.searchBar', 'Search bar at the bottom', I.searchBar !== false)}</div>
    <div class="sec"><h3>Conversations <span class="pill">${I.rows.length}</span></h3>${listEd(p + '.rows', I.rows, (r) => esc(r.name || 'Conversation'),
      (r, q) => `<div class="row2">${fT(q + '.name', 'Name or sender ID', r.name)}${fT(q + '.time', 'Time', r.time)}</div>${fA(q + '.text', 'Last message (2 lines shown)', r.text)}
        <div class="row2">${fS(q + '.kind', 'Picture', r.kind, [['person', 'Contact (initial)'], ['business', 'Business (building)']])}${fC(q + '.unread', 'Unread', r.unread)}</div>${fImg(q + '.avatar', 'Photo (optional)', r.avatar, { round: true, sm: true })}`, 'Add conversation')}</div>`;
  },
  iginbox() {
    const I = X(st), p = 'x.iginbox';
    const ig = st.platform === 'iginbox';
    return `<div class="sec"><h3>Instagram inbox</h3>${fT(p + '.handle', 'Your username', I.handle)}${ig ? `${fImg(p + '.me', 'Your profile photo', I.me, { round: true, sm: true })}<div class="row2">${fT(p + '.myNote', 'Text under your photo', I.myNote ?? 'Your note')}${fT(p + '.primary', 'Primary badge', I.primary ?? '', 'blank = none')}</div>${fC(p + '.navBar', 'Bottom tab bar', I.navBar !== false)}` : ''}${darkRow()}</div>
    ${ig ? `<div class="sec"><h3>Notes <span class="pill">${(I.notes || []).length}</span></h3><p class="hint">The bubbles above friends' photos at the top of the inbox.</p>${listEd(p + '.notes', I.notes || [], (r) => esc(r.name || 'Note'), (r, q) => `<div class="row2">${fT(q + '.name', 'Name', r.name)}${fT(q + '.note', r.song ? 'Song' : 'Note', r.note)}</div>${r.song ? fT(q + '.sub', 'Artist', r.sub) : ''}${fImg(q + '.avatar', 'Photo', r.avatar, { round: true, sm: true })}${fC(q + '.song', 'Music note', r.song, true)}`, 'Add note')}</div>` : ''}
    <div class="sec"><h3>Chats <span class="pill">${I.rows.length}</span></h3>${listEd(p + '.rows', I.rows, (r) => esc(r.name || 'Chat'),
      (r, q) => `<div class="row2">${fT(q + '.name', 'Name', r.name)}${fT(q + '.time', 'Time', r.time)}</div>${fT(q + '.text', 'Last message', r.text)}${fImg(q + '.avatar', 'Photo', r.avatar, { round: true, sm: true })}
        <div class="chk-row">${fC(q + '.unread', 'Unread', r.unread)}${fC(q + '.online', 'Online now', r.online)}</div>${st.platform === 'iginbox' ? fS(q + '.ring', 'Story ring', r.ring || 'none', [['none', 'None'], ['story', 'New story (colour ring)'], ['seen', 'Seen story (grey ring)']]) : ''}`, 'Add chat')}</div>`;
  },
  wainbox() {
    const I = X(st), p = 'x.wainbox';
    I.channels ||= XDEF.wainbox().channels; I.comms ||= XDEF.wainbox().comms; if (I.suggest == null) I.suggest = XDEF.wainbox().suggest;
    const v = I.view || 'chats';
    const head = `<div class="sec"><h3>WhatsApp lists</h3>${segBtns('x.wainbox.view', v, [['chats', 'Chats'], ['updates', 'Updates · Channels'], ['communities', 'Communities']])}${darkRow()}</div>`;
    if (v === 'updates') return head + `<div class="sec"><h3>Channels <span class="pill">${I.channels.length}</span></h3>${listEd(p + '.channels', I.channels, (r) => esc(r.name || 'Channel'), (r, q) => `<div class="row2">${fT(q + '.name', 'Channel name', r.name)}${fT(q + '.time', 'Time', r.time)}</div>${fT(q + '.text', 'Latest update', r.text)}<div class="row2">${fT(q + '.unread', 'Unread count', r.unread, 'blank = read')}<div class="chk-row" style="align-self:end">${fC(q + '.verified', 'Verified tick', r.verified)}</div></div>${fImg(q + '.avatar', 'Photo', r.avatar, { round: true, sm: true })}`, 'Add channel')}</div><div class="sec">${fT(p + '.suggest', 'Channels to follow (comma separated)', I.suggest)}<p class="hint">Status circles use the first names from your Chats list.</p></div>`;
    if (v === 'communities') return head + `<div class="sec"><h3>Communities <span class="pill">${I.comms.length}</span></h3>${listEd(p + '.comms', I.comms, (r) => esc(r.name || 'Community'), (r, q) => `${fT(q + '.name', 'Community name', r.name)}${fA(q + '.groups', 'Groups — one per line: Group | last message | time', r.groups)}${fImg(q + '.avatar', 'Photo', r.avatar, { sm: true })}`, 'Add community')}<p class="hint">A first group named “Announcements” gets the bell icon.</p></div>`;
    return head + `<div class="sec"><h3>Chats <span class="pill">${I.rows.length}</span></h3>${listEd(p + '.rows', I.rows, (r) => esc(r.name || 'Chat'),
      (r, q) => `<div class="row2">${fT(q + '.name', 'Name', r.name)}${fT(q + '.time', 'Time', r.time)}</div>${fT(q + '.text', 'Last message', r.text)}${fImg(q + '.avatar', 'Photo', r.avatar, { round: true, sm: true })}
        <div class="row2">${fT(q + '.unread', 'Unread count', r.unread, 'blank = read')}${fS(q + '.status', 'Your ticks', r.status, [['', 'None'], ['sent', 'Sent'], ['delivered', 'Delivered'], ['read', 'Read (blue)']])}</div>`, 'Add chat')}</div>`;
  },
  igactivity() {
    const A = X(st), p = 'x.igactivity';
    return `<div class="sec"><h3>Activity</h3>${darkRow()}<p class="hint">Rows with the same section name are grouped under one heading.</p></div>
    <div class="sec"><h3>Notifications <span class="pill">${A.rows.length}</span></h3>${listEd(p + '.rows', A.rows, (r) => esc(r.name || 'Row'),
      (r, q) => `<div class="row2">${fT(q + '.name', 'Username', r.name)}${fT(q + '.sec', 'Section', r.sec, 'New / Today…')}</div>${fT(q + '.text', 'Text', r.text)}
        <div class="row2">${fT(q + '.time', 'Time', r.time)}${fS(q + '.right', 'Right side', r.right, [['post', 'Post thumbnail'], ['follow', 'Follow button'], ['following', 'Following button'], ['none', 'Nothing']], true)}</div>
        ${fImg(q + '.avatar', 'Photo', r.avatar, { round: true, sm: true })}${r.right === 'post' ? fImg(q + '.thumb', 'Post thumbnail', r.thumb, { sm: true }) : ''}`, 'Add notification')}</div>`;
  },
  ttfeed() {
    const F = X(st), p = 'x.ttfeed';
    return `<div class="sec"><h3>Feed video</h3>${fImg(p + '.image', 'Video frame', F.image, { hint: 'A vertical 9:16 still works best' })}
      <div class="row2">${fT(p + '.name', 'Creator name', F.name)}${fS(p + '.tab', 'Top tab', F.tab, [['foryou', 'For You'], ['following', 'Following']])}</div>
      ${fImg(p + '.avatar', 'Creator photo', F.avatar, { round: true, sm: true })}
      ${fA(p + '.caption', 'Caption', F.caption)}${fT(p + '.music', 'Sound', F.music)}
      <div class="row2">${fT(p + '.likes', 'Likes', F.likes)}${fT(p + '.comments', 'Comments', F.comments)}</div>
      <div class="row2">${fT(p + '.saves', 'Saves', F.saves)}${fT(p + '.shares', 'Shares', F.shares)}</div>
      ${fC(p + '.liked', 'Liked (red heart)', F.liked)}</div>`;
  },
  igprofile() {
    const P = X(st), p = 'x.igprofile';
    return `<div class="sec"><h3>Profile</h3>
      <div class="row2">${fT(p + '.handle', 'Username', P.handle)}${fT(p + '.name', 'Name', P.name)}</div>
      ${fImg(p + '.avatar', 'Profile photo', P.avatar, { round: true })}
      <div class="row2">${fT(p + '.category', 'Category', P.category)}${fT(p + '.link', 'Link', P.link)}</div>
      ${fA(p + '.bio', 'Bio', P.bio)}
      <div class="row3">${fT(p + '.posts', 'Posts', P.posts)}${fT(p + '.followers', 'Followers', P.followers)}${fT(p + '.following', 'Following', P.following)}</div>
      ${st.platform === 'snapprofile' ? `<div class="row2">${fT(p + '.score', 'Snap Score', P.score || '', 'e.g. 48,291')}${fT(p + '.zodiac', 'Zodiac', P.zodiac || '', 'e.g. ♌ Leo')}</div><div class="row2">${fT(p + '.streak', 'Streak (days)', P.streak || '', 'blank = hide')}${fT(p + '.since', 'Friends since', P.since || '', 'e.g. March 2023')}</div><div class="row2"><label class="f"><span>Header colour</span><input type="color" data-k="${p}.bgColor" value="${esc(P.bgColor || '#BFE3FF')}"></label><div class="chk-row" style="align-self:end">${fC(p + '.toon', 'Use my cartoon avatar', !!P.toon)}</div></div>` : ''}
      <div class="chk-row">${fC(p + '.verified', 'Verified', P.verified)}${fC(p + '.own', 'Your own profile', P.own)}${P.own ? '' : fC(p + '.followed', 'Following', P.followed)}${darkRow()}</div></div>
    <div class="sec"><h3>Posts grid</h3>${fGal(p + '.grid', P.grid, 'Grid photos', { hint: 'Photos repeat to fill the grid. Empty = soft colour tiles.' })}</div>
    <div class="sec"><h3>Story highlights <span class="pill">${P.highlights.length}</span></h3>${listEd(p + '.highlights', P.highlights, (h) => esc(h.title || 'Highlight'),
      (h, q) => `${fT(q + '.title', 'Title', h.title)}${fImg(q + '.img', 'Cover', h.img, { round: true, sm: true })}`, 'Add highlight')}</div>`;
  },
  ttpost() {
    const P = st.post;
    return `<div class="sec"><h3>TikTok post</h3>${postImgs('Video cover / photos')}
      <div class="row2">${fT('post.handle', 'Creator name', P.handle)}${fT('post.music', 'Sound', P.music)}</div>
      ${fImg('post.avatar', 'Creator photo', P.avatar, { round: true, sm: true })}
      ${fA('post.caption', 'Caption', P.caption)}
      <div class="row2">${fT('post.likes', 'Likes', P.likes)}${fT('post.comments', 'Comments', P.comments)}</div>
      <div class="row2">${fT('post.saves', 'Saves', P.saves)}${fT('post.shares', 'Shares', P.shares)}</div>
      ${fC('post.liked', 'Liked (red heart)', P.liked)}</div>`;
  },
  ytpost() {
    const P = st.post;
    return `<div class="sec"><h3>YouTube video</h3>${postImgs('Thumbnail', 'A 16:9 image fits best.')}
      ${fA('post.title', 'Video title', P.title)}
      <div class="row3">${fT('post.duration', 'Length', P.duration)}${fT('post.views', 'Views', P.views)}${fT('post.time', 'Posted', P.time)}</div>
      <div class="row2">${fT('post.name', 'Channel name', P.name)}${fT('post.subs', 'Subscribers', P.subs)}</div>
      ${fImg('post.avatar', 'Channel photo', P.avatar, { round: true, sm: true })}
      <div class="row2">${fT('post.likes', 'Likes', P.likes)}${fT('post.comments', 'Comments', P.comments)}</div>
      ${fT('post.topComment', 'Top comment', P.topComment)}
      <div class="chk-row">${fC('post.verified', 'Verified', P.verified)}${fC('post.saved', 'Subscribed', P.saved)}${darkRow()}</div></div>`;
  },
  fbpost() {
    const P = st.post;
    return `<div class="sec"><h3>Facebook post</h3>
      <div class="row2">${fT('post.name', 'Page or name', P.name)}${fT('post.time', 'Time', P.time)}</div>
      ${fImg('post.avatar', 'Profile photo', P.avatar, { round: true })}
      ${fA('post.text', 'Post text', P.text)}${postImgs('Photos')}
      <div class="row3">${fT('post.reactions', 'Reactions', P.reactions)}${fT('post.comments', 'Comments', P.comments)}${fT('post.shares', 'Shares', P.shares)}</div>
      <div class="chk-row">${fC('post.verified', 'Verified', P.verified)}${fC('post.liked', 'Liked', P.liked)}${darkRow()}</div></div>`;
  },
  threadspost() {
    const P = st.post;
    return `<div class="sec"><h3>Threads post</h3>
      <div class="row2">${fT('post.handle', 'Username', P.handle)}${fT('post.ttime', 'Time', P.ttime)}</div>
      ${fImg('post.avatar', 'Profile photo', P.avatar, { round: true })}
      ${fA('post.text', 'Post text', P.text)}${postImgs('Photos')}
      <div class="row2">${fT('post.likes', 'Likes', P.likes)}${fT('post.comments', 'Replies', P.comments)}</div>
      <div class="row2">${fT('post.reposts', 'Reposts', P.reposts)}${fT('post.shares', 'Shares', P.shares)}</div>
      <div class="chk-row">${fC('post.verified', 'Verified', P.verified)}${fC('post.liked', 'Liked', P.liked)}${darkRow()}</div></div>`;
  },
  redditpost() {
    const P = st.post;
    return `<div class="sec"><h3>Reddit post</h3>
      <div class="row2">${fT('post.subreddit', 'Community', P.subreddit, 'webdev')}${fT('post.rtime', 'Time', P.rtime)}</div>
      ${fImg('post.avatar', 'Community icon', P.avatar, { round: true, sm: true })}
      ${fT('post.handle', 'Username', P.handle)}${fA('post.title', 'Title', P.title)}${fA('post.text', 'Body text (shown when there is no image)', P.text)}
      ${postImgs('Image')}
      <div class="row2">${fT('post.upvotes', 'Upvotes', P.upvotes)}${fT('post.comments', 'Comments', P.comments)}</div>
      <div class="chk-row">${fC('post.liked', 'Upvoted', P.liked)}${darkRow()}</div></div>`;
  },
  lipost() {
    const P = st.post;
    return `<div class="sec"><h3>LinkedIn post</h3>
      <div class="row2">${fT('post.name', 'Name', P.name)}${fS('post.degree', 'Connection', P.degree, [['1st', '1st'], ['2nd', '2nd'], ['3rd+', '3rd+']])}</div>
      ${fT('post.headline', 'Headline', P.headline)}
      ${fImg('post.avatar', 'Profile photo', P.avatar, { round: true })}
      ${fT('post.time', 'Time', P.time)}${fA('post.text', 'Post text', P.text)}${postImgs('Photos')}
      <div class="row3">${fT('post.reactions', 'Reactions', P.reactions)}${fT('post.comments', 'Comments', P.comments)}${fT('post.reposts', 'Reposts', P.reposts)}</div>
      <div class="chk-row">${fC('post.liked', 'Liked', P.liked)}${darkRow()}</div></div>`;
  },
};
async function urlToFile(url) {
  url = String(url || '').trim();
  if (!/^https?:\/\//i.test(url) && !/^data:image\//i.test(url)) throw new Error('bad url');
  toast('Loading image…');
  const r = await fetch(url, { mode: 'cors', signal: AbortSignal.timeout ? AbortSignal.timeout(10000) : undefined });
  if (!r.ok) throw new Error('http');
  const b = await r.blob();
  if (!/^image\//.test(b.type)) throw new Error('not image');
  return new File([b], 'image', { type: b.type });
}

/* image reading with downscale */
function readImage(file, max = 1080, png = false) {
  return new Promise((res, rej) => {
    const fr = new FileReader();
    fr.onload = () => {
      if (file.type === 'image/gif' && file.size < 4e6 && !png) { res(fr.result); return; } // keep GIF animation frames
      const im = new Image();
      im.onload = () => {
        const k = Math.min(1, max / Math.max(im.width, im.height));
        const c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
        res(c.toDataURL(png || file.type === 'image/png' || file.type === 'image/gif' ? 'image/png' : 'image/jpeg', 0.85));
      };
      im.onerror = rej; im.src = fr.result;
    };
    fr.onerror = rej; fr.readAsDataURL(file);
  });
}

async function urlToImage(url, max = 1080) { return readImage(await urlToFile(url), max); }
const URL_FAIL = 'Could not load that image. The site may block it — download it and use Upload instead.';

/* events */
const scaleVal = () => +(root.querySelector('[data-ui="scale"]')?.value || ui.scale || 3);
function val(el) { if (el.type === 'checkbox') return el.checked; if (el.hasAttribute('data-num')) return +el.value; return el.value; }
function apply(el) {
  if (el.dataset.k) {
    if (el.dataset.k === '_genre') { ui.genre = el.value; return; }
    setP(st, el.dataset.k, ['video.res', 'video.fps', 'video.speed'].includes(el.dataset.k) ? +el.value : val(el));
    if (el.dataset.k === 'convDate' && el.value) setDateChip(fmtDay(el.value));
    const lbl = { battery: 'batv', signal: 'sigv', signal2: 'sig2v', 'out.zoom': 'zoomv' }[el.dataset.k];
    if (lbl) { const o = root.querySelector(`[data-ui="${lbl}"]`); if (o) o.textContent = el.value + '%'; }
  } else if (el.dataset.mk === '_sender') {
    const m = st.messages[+el.closest('[data-mi]').dataset.mi];
    if (el.value === 'me') m.from = 'me'; else { m.from = 'them'; m.pid = el.value === 'them' ? st.people[0]?.id : el.value; }
  } else if (el.dataset.mk) {
    const i = +el.closest('[data-mi]').dataset.mi, m = st.messages[i];
    m[el.dataset.mk] = val(el);
    if (el.dataset.mk === 'from' && m.from !== 'me' && !st.people.some((p) => p.id === m.pid)) m.pid = st.people[0]?.id;
  } else if (el.dataset.pk) {
    st.people[+el.closest('[data-pi]').dataset.pi][el.dataset.pk] = el.value;
  } else return;
  schedule();
}
root.addEventListener('input', (e) => {
  if (e.target.dataset?.ui === 'tplq') { const q = e.target.value.trim().toLowerCase(), box = e.target.closest('.sec, .ap-pad'); let n = 0; box.querySelectorAll('.ap-tpl').forEach((b) => { const on = !q || q.split(/\s+/).every((w) => b.dataset.q.includes(w)); b.hidden = !on; n += on; }); const no = box.querySelector('.tpl-none'); if (no) no.hidden = !!n; return; }
  if (e.target.type !== 'file') apply(e.target); if (APP) appInput(e.target); });
root.addEventListener('change', async (e) => {
  const t = e.target;
  if (t.dataset?.ui === 'dupas' && t.value && APP) { const p = t.value; t.value = ''; mCloseAll(); if (isPost(st)) { toast('Open a chat first'); return; } docs[active].state = st; const c = merge({ ...JSON.parse(JSON.stringify(st)), platform: p, chatScroll: 0 }, p); c.platform = p; docs.splice(active + 1, 0, { id: uid(), name: (LABELS[p] || p) + ' copy', state: c }); switchDoc(active + 1, false); toast('Copied as ' + (LABELS[p] || p)); return; }
  if (t.type === 'file' && t.dataset.csv != null) { const f = t.files?.[0]; t.value = ''; if (f) await csvBatch(f); return; }
  if (t.type === 'file' && t.dataset.media) { const f = t.files?.[0]; if (!f) return; const k = t.dataset.media;
    if (f.size > 200e6) { toast('That file is too big (over 200 MB)'); return; }
    if (k === 'music') { MEDIA.music = await f.arrayBuffer(); MEDIA.musicName = f.name; }
    else { const v = document.createElement('video'); v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'auto'; v.src = URL.createObjectURL(f); await new Promise((r) => { v.onloadeddata = r; v.onerror = r; setTimeout(r, 4000); }); if (MEDIA.face) URL.revokeObjectURL(MEDIA.face.src); MEDIA.face = v; MEDIA.faceName = f.name; }
    toast(k === 'music' ? 'Music added' : 'Video added'); renderBody(); if (APP) renderAll(); preview(); return; }
  if (t.type === 'file') { await onFile(t); return; }
  if (t.hasAttribute('data-upurl')) {
    if (!t.value.trim()) return;
    const inp = (t.closest('[data-upwrap]') || t.closest('[data-updrop]'))?.querySelector('input[type=file]');
    try { const f = await urlToFile(t.value); if (inp) await onFile(inp, [f]); } catch { toast(URL_FAIL); }
    return;
  }
  if (t.dataset.murl != null) {
    if (!t.value.trim()) return;
    try { st.messages[+t.dataset.murl].img = await urlToImage(t.value); renderBody(); schedule(); } catch { toast(URL_FAIL); }
    return;
  }
  if (t.dataset.ui === 'wpurl') { if (!t.value.trim()) return; try { st.wallpaper = await urlToImage(t.value); renderBody(); schedule(); } catch { toast(URL_FAIL); } return; }
  apply(t);
  if (t.hasAttribute('data-rebuild')) renderBody();
  if (APP && t.closest('.ap-vid') && t.type === 'range') { const sp = t.nextElementSibling; if (sp) sp.textContent = t.value + '%'; } else if (APP && t.closest('.ap-prev')) renderPrev();
  else if (APP && t.closest('.ap-pvin') && t.type !== 'range') renderBody();
  else if (t.closest('.pv-ctl') && t.type !== 'range') renderBody();
});
async function onFile(t, files = [...(t.files || [])]) {
  if (!files.length) return;
  try {
    if (t.dataset.import) {
      const data = JSON.parse(await files[0].text());
      const s = data.state || data; st = merge(s, s.platform || st.platform); toast('Project imported'); renderAll(); return;
    }
    if (t.dataset.file) { const small = /avatar|icon|\.img$/i.test(t.dataset.file) && !/msgs/.test(t.dataset.file); setP(st, t.dataset.file, await readImage(files[0], small ? 360 : /thumb/.test(t.dataset.file) ? 400 : 1080)); }
    else if (t.dataset.gal) { const arr = getP(st, t.dataset.gal); for (const f of files.slice(0, 30)) arr.push(await readImage(f, 1000)); }
    else if (t.dataset.mfile) { const m = st.messages[+t.dataset.mfile]; const sticker = !!t.dataset.sticker; m.img = await readImage(files[0], sticker ? 400 : 1080, sticker); if (sticker) { const lib = LS.get('cs_stickers', []); if (!lib.includes(m.img)) { lib.push(m.img); LS.set('cs_stickers', lib.slice(-40)); } } }
    else if (t.dataset.composefile) { for (const file of files.slice(0, 30)) await composeFile(t, file); if (APP) afterAdd(); }
    else if (t.dataset.pfile) st.people[+t.dataset.pfile].avatar = await readImage(files[0], 320);
    else if (t.dataset.postimgs) { for (const f of files) st.post.images.push(await readImage(f, 1440)); if (st.platform === 'xpost') st.post.images = st.post.images.slice(-1); st.post.slide = st.post.images.length - 1; }
    else if (t.dataset.stickerlib) { const lib = LS.get('cs_stickers', []); for (const f of files) lib.push(await readImage(f, 400, true)); LS.set('cs_stickers', lib.slice(-40)); }
  } catch { toast('Could not read that file.'); }
  renderBody(); schedule();
}

root.addEventListener('dragover', (e) => { const z = e.target.closest?.('[data-updrop]'); if (z && [...(e.dataTransfer?.types || [])].includes('Files')) { e.preventDefault(); z.classList.add('drop-over'); } });
root.addEventListener('dragleave', (e) => { const z = e.target.closest?.('[data-updrop]'); if (z && !z.contains(e.relatedTarget)) z.classList.remove('drop-over'); });
root.addEventListener('drop', async (e) => {
  const z = e.target.closest?.('[data-updrop]'); if (!z || !e.dataTransfer?.files?.length) return;
  e.preventDefault(); e.stopImmediatePropagation(); z.classList.remove('drop-over');
  const inp = (z.closest('[data-upwrap]') || z).querySelector('input[type=file]'), files = [...e.dataTransfer.files].filter((f) => /^image\//.test(f.type));
  if (inp && files.length) await onFile(inp, files); else toast('Drop an image file (JPG, PNG, GIF or WebP).');
});
root.addEventListener('paste', async (e) => {
  const w = e.target.closest?.('[data-upwrap]'); if (!w) return;
  const files = [...(e.clipboardData?.files || [])].filter((f) => /^image\//.test(f.type)); if (!files.length) return;
  e.preventDefault(); await onFile(w.querySelector('input[type=file]'), files);
});
root.addEventListener('click', async (e) => {
  const b = e.target.closest('button,[data-plat]'); if (!b || !root.contains(b)) return;
  if (APP && await appClick(b)) { schedule(); return; }
  if (b.dataset.plat) { if (b.tagName === 'A') { if (e.ctrlKey || e.metaKey || e.shiftKey || e.button) return; e.preventDefault(); stopPlay(); clearTimeout(saveT); LS.set('cs_state_v1', { ...st, platform: b.dataset.plat }); const u = new URL(b.getAttribute('href'), location.href); if (KEEP_TABS.includes(ui.tab)) u.searchParams.set('tab', ui.tab); else u.searchParams.delete('tab'); location.href = u.pathname + u.search; return; } stopPlay(); st.platform = b.dataset.plat; renderAll(); return; }
  if (b.dataset.tab) { ui.tab = b.dataset.tab; renderAll(); return; }
  const act = b.dataset.act; if (!act) return;
  if (act.startsWith('c-') && commentAct(act, b)) { schedule(); return; }
  if (act.startsWith('l-') && listAct(act, b)) { schedule(); return; }
  if (act === 'gal-del') { const arr = getP(st, b.dataset.path); if (Array.isArray(arr)) arr.splice(+b.dataset.k, 1); if (b.dataset.path === 'post.images') st.post.slide = 0; renderBody(); schedule(); return; }
  if (act === 'day') {
    const d = new Date();
    if (b.dataset.v === 'yesterday') d.setDate(d.getDate() - 1);
    st.convDate = isoDay(d); setDateChip(b.dataset.v === 'yesterday' ? 'Yesterday' : 'Today');
    if (b.dataset.v === 'now') {
      const hh = d.getHours(), mm = String(d.getMinutes()).padStart(2, '0');
      st.startTime = `${String(hh).padStart(2, '0')}:${mm}`;
      st.clock = st.hour === '24' ? `${String(hh).padStart(2, '0')}:${mm}` : `${hh % 12 || 12}:${mm}`;
    }
    renderBody(); schedule(); toast(b.dataset.v === 'now' ? 'Date and start time set to now' : `Date set to ${b.dataset.v}`); return;
  }
  if (act === 'retime') {
    const [h, m] = timeVal(st.startTime).split(':'); let t = `${+h}:${m}`;
    st.messages.forEach((x) => { if (x.type !== 'date') { x.time = t; t = addMin(t, 1); } });
    renderBody(); schedule(); toast('Message times rebuilt'); return;
  }
  if (act === 'setv' || act === 'zoom-step') {
    if (act === 'setv') setP(st, b.dataset.k, b.hasAttribute('data-num') ? +b.dataset.v : b.dataset.v);
    else st.out.zoom = clamp((+st.out.zoom || 100) + +b.dataset.d, 40, 200);
    if (b.closest('.ap-prev')) renderPrev(); else renderBody();
    schedule(); return;
  }
  const row = b.closest('[data-mi]'), i = row ? +row.dataset.mi : -1;
  const k = +b.dataset.k;
  const M = st.messages;
  const lastTime = () => [...M].reverse().find((m) => m.type !== 'date')?.time || '9:41';
  switch (act) {
    case 'add': M.push(mkMsg({ from: b.dataset.from, pid: st.people[0]?.id, time: st.autoStep ? addMin(lastTime(), 1) : lastTime(), text: '' })); renderBody(); body.querySelector('.msgs .mr:last-child textarea')?.focus(); break;
    case 'add-date': M.push(mkMsg({ type: 'date', text: 'Today' })); renderBody(); break;
    case 'clear-msgs': if (M.length) { ui.cleared = M.slice(); st.messages = []; renderBody(); } break;
    case 'undo-clear': if (ui.cleared) { st.messages = ui.cleared; ui.cleared = null; renderBody(); } break;
    case 'ig-key': { const g = b.dataset.g, v = b.dataset.v, cur = g === 'hdr' ? igHdrKeys(st) : igBarKeys(st), max = g === 'hdr' ? 3 : 4; let nx = cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v]; if (nx.length > max) { toast('Up to ' + max + ' icons. Turn one off first.'); break; } st[g === 'hdr' ? 'igHdr' : 'igBar'] = nx; renderBody(); break; }
    case 'up': if (i > 0) [M[i - 1], M[i]] = [M[i], M[i - 1]]; renderBody(); break;
    case 'down': if (i < M.length - 1) [M[i + 1], M[i]] = [M[i], M[i + 1]]; renderBody(); break;
    case 'dup': M.splice(i + 1, 0, { ...M[i], id: uid() }); renderBody(); break;
    case 'del': M.splice(i, 1); renderBody(); break;
    case 'clear': setP(st, b.dataset.key, ''); renderBody(); break;
    case 'set-group': st.group = b.dataset.v === '1'; if (st.group && /^(online|Active now)$/i.test(st.subtitle)) st.subtitle = ''; if (!st.group && !st.subtitle) st.subtitle = onlineWord(st); renderBody(); break;
    case 'toon-open': ui.toonOpen = !ui.toonOpen; renderBody(); break;
    case 'toon': st.toon = { ...toonOf(st), [b.dataset.k]: b.dataset.v }; toonApply(); renderBody(); break;
    case 'toon-use': if (b.dataset.v === 'me') { st.toonMe = true; st.meAvatar = toonURL(toonOf(st)); st.toonMeLen = st.meAvatar.length; toast('Cartoon set as your photo'); } else { st.toonOn = true; toonApply(); toast('Cartoon set as the contact photo'); } renderBody(); break;
    case 'toon-off': st.toonOn = false; st.toonMe = false; st.avatar = ''; renderBody(); break;
    case 'sub-preset': st.subtitle = b.dataset.v; renderBody(); break;
    case 'add-person': st.people.push({ id: uid(), name: `Member ${st.people.length + 1}`, avatar: '', color: COLORS[st.people.length % COLORS.length] }); renderBody(); break;
    case 'del-person': { const pi = +b.closest('[data-pi]').dataset.pi; const id = st.people[pi].id; st.people.splice(pi, 1); M.forEach((m) => { if (m.pid === id) m.pid = st.people[0].id; }); renderBody(); break; }
    case 'use-sticker': M[i].img = LS.get('cs_stickers', [])[k]; renderBody(); break;
    case 'sticker-add': M.push(mkMsg({ type: 'sticker', from: 'me', img: LS.get('cs_stickers', [])[k], time: lastTime() })); toast('Sticker added to chat'); break;
    case 'sticker-del': { const lib = LS.get('cs_stickers', []); lib.splice(k, 1); LS.set('cs_stickers', lib); renderBody(); break; }
    case 'char-save': { const chars = LS.get('cs_chars', []), c = charNow(); chars.push(c); if (chars.length > 100) chars.shift(); LS.set('cs_chars', chars); toast(`Saved “${c.name}”`); renderBody(); break; }
    case 'char-apply': { const c = LS.get('cs_chars', [])[k]; if (c) { charApply(c); toast(`Using “${c.name}”`); } break; }
    case 'char-del': { const chars = LS.get('cs_chars', []); chars.splice(k, 1); LS.set('cs_chars', chars); renderBody(); break; }
    case 'proj-save': { const name = root.querySelector('[data-ui="pname"]').value.trim() || `${LABELS[st.platform]} ${new Date().toLocaleString()}`; const pr = LS.get('cs_projects', []); pr.unshift({ id: uid(), name, saved: Date.now(), state: JSON.parse(JSON.stringify(st)) }); if (LS.set('cs_projects', pr)) toast('Project saved'); renderBody(); break; }
    case 'proj-load': { const p = LS.get('cs_projects', [])[k]; if (p) { st = merge(p.state, p.state.platform); ui.tab = isPost(st) ? 'Post' : 'Chat'; renderAll(); toast(`Opened “${p.name}”`); } break; }
    case 'proj-del': { const pr = LS.get('cs_projects', []); if (confirm(`Delete “${pr[k]?.name}”?`)) { pr.splice(k, 1); LS.set('cs_projects', pr); renderBody(); } break; }
    case 'proj-json': { const p = LS.get('cs_projects', [])[k]; download(new Blob([JSON.stringify(p, null, 1)], { type: 'application/json' }), `${p.name.replace(/[^\w-]+/g, '_')}.json`); break; }
    case 'cur-json': download(new Blob([JSON.stringify({ name: 'dummydetail', state: st }, null, 1)], { type: 'application/json' }), `${fileBase(st)}.json`); break;
    case 'zip-all': {
      const pr = LS.get('cs_projects', []); toast(`Rendering ${pr.length} images…`);
      const scale = scaleVal();
      const files = [];
      for (const [n, p] of pr.entries()) { const s = merge(p.state, p.state.platform); files.push({ name: `${String(n + 1).padStart(2, '0')}-${p.name.replace(/[^\w-]+/g, '_')}.png`, data: await blobBytes(await toBlob(s, scale)) }); }
      download(makeZip(files), `dummydetail-projects-${stamp()}.zip`); toast('ZIP ready'); break;
    }
    case 'slides-zip': {
      const scale = scaleVal(); const files = [];
      for (let n = 0; n < st.post.images.length; n++) { const s = { ...st, post: { ...st.post, slide: n } }; files.push({ name: `slide-${n + 1}.png`, data: await blobBytes(await toBlob(s, scale)) }); }
      download(makeZip(files), `${fileBase(st)}-carousel.zip`); toast('Carousel ZIP ready'); break;
    }
    case 'slide': st.post.slide = k; break;
    case 'post-img-del': st.post.images.splice(k, 1); st.post.slide = 0; renderBody(); break;
    case 'scene': {
      const sc = SCENES(st.platform)[+b.dataset.k]; if (!sc) break;
      if (st.messages.length > 2 && !confirm('Replace the current messages with “' + sc.name + '”?')) break;
      const o = sc.make(), pid = st.people[0]?.id; (o.messages || []).forEach((m) => { if (m.from !== 'me') m.pid = pid || m.pid; });
      if (st.group) { st.title = st.people[0]?.name || 'Alex'; st.subtitle = ''; }
      st.pinned = ''; Object.assign(st, o); st.chatScroll = 0; ui.tab = 'Chat'; renderAll(); toast('Scene loaded — edit anything'); break;
    }
    case 'share-link': shareLink(); break;
    case 'zip-screens': zipScreens(); break;
    case 'share-view': shareLink(true); break;
    case 'all-apps': allAppsZip(); break;
    case 'guide-done': { LS.set('cs_guide_done', true); root.querySelector('.st-guide')?.remove(); root.querySelector('.pi-box')?.classList.remove('pi-hint'); return; }
    case 'tpl-use': { const t = TEMPLATES()[+b.dataset.k]; if (!t) break; if (st.messages.length > 2 && !confirm('Replace the current chat with “' + t.name + '”?')) break; const o = t.make(); st.pinned = ''; Object.assign(st, o); if (!o.group) st.group = false; st.chatScroll = 0; ui.tab = 'Chat'; renderAll(); toast('Template loaded — edit anything'); break; }
    case 'next-add': { const v = (body.querySelector('[data-ui="nextlink"]') || root.querySelector('[data-ui="nextlink"]'))?.value || ''; const mm = v.match(/#[sp]=([A-Za-z0-9_-]+)/); if (!mm) { toast('Paste a share link (it contains #s=)'); break; }
      unpackState(mm[1]).then((o) => { const n = o?.state || o; if (!n?.messages || isPost(n)) { toast('That link is not a chat'); return; } if (n.video) delete n.video.nextState; st.video.nextState = n; renderBody(); if (APP) renderAll(); schedule(); toast('Next chat added'); }).catch(() => toast('Could not read that link')); break; }
    case 'next-clear': delete st.video.nextState; renderBody(); if (APP) renderAll(); schedule(); break;
    case 'media-clear': if (b.dataset.k === 'music') { MEDIA.music = null; } else { if (MEDIA.face) URL.revokeObjectURL(MEDIA.face.src); MEDIA.face = null; } renderBody(); if (APP) renderAll(); preview(); break;
    case 'undo': clearTimeout(saveT); persist(); restoreHistory(hidx - 1); break;
    case 'redo': restoreHistory(hidx + 1); break;
    case 'gen': {
      const list = SCRIPTS[ui.genre || 'funny']; const sc = list[Math.floor(Math.random() * list.length)];
      let h = 21, mnt = 12;
      if (st.group) { st.group = false; st.title = st.people[0]?.name || 'Alex'; st.subtitle = 'online'; }
      st.messages = [mkMsg({ type: 'date', text: 'Today' }), ...sc.map(([who, text]) => { mnt += 1 + (Math.random() < 0.4 ? 1 : 0); if (mnt > 59) { mnt -= 60; h++; } return mkMsg({ from: who === 'B' ? 'me' : 'them', pid: st.people[0]?.id, text, time: `${h}:${String(mnt).padStart(2, '0')}` }); })];
      const last = st.messages[st.messages.length - 1]; if (last.from === 'me') last.status = 'read';
      toast('Story generated — edit anything'); ui.tab = 'Chat'; renderAll(); break;
    }
    case 'import': importText(root.querySelector('[data-ui="import"]').value); break;
    case 'dl-pick': stopPlay(); dlPick(); break;
    case 'png-one': case 'png-long':
    case 'png': {
      if (ui.pngBusy) { toast('Still making your picture…'); break; }
      ui.pngBusy = true; toast('Making your picture…');
      try { const blob = await toBlob(act === 'png' ? st : { ...st, longShot: act === 'png-long' }, scaleVal()); download(blob, `${fileBase(st)}${act === 'png-long' ? '-long' : ''}.png`); if (!IOS) toast('PNG downloaded'); }
      catch { toast('Couldn’t make the picture on this device. Try a smaller size or turn off the long screenshot.'); }
      finally { ui.pngBusy = false; }
      break;
    }
    case 'copy': {
      try { const blob = await toBlob(st, scaleVal()); await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]); toast('Image copied to clipboard'); }
      catch { toast('Copy not supported here — use Download.'); }
      break;
    }
    case 'play': if (ui.playing) stopPlay(); else play(); break;
    case 'video': exportVideo(); break;
    case 'gif': exportGif(); break;
  }
  schedule();
});

function importText(raw) {
  const lines = String(raw || '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (!lines.length) { toast('Paste some lines first'); return; }
  const meNames = ['me', 'you', 'i', (st.meName || '').toLowerCase()];
  const people = []; const msgs = []; let h = 9, mn = 30;
  const tick = () => { mn += 1; if (mn > 59) { mn = 0; h++; } return `${h}:${String(mn).padStart(2, '0')}`; };
  for (const l of lines) {
    if (/^(-{2,}|={2,})/.test(l)) { msgs.push(mkMsg({ type: 'date', text: l.replace(/^[-=\s]+|[-=\s]+$/g, '') || 'Today' })); continue; }
    const mm = l.match(/^([^:]{1,30}):\s*(.*)$/);
    if (!mm) { const last = msgs[msgs.length - 1]; if (last && last.type === 'text') last.text += `\n${l}`; else msgs.push(mkMsg({ text: l, time: tick() })); continue; }
    const name = mm[1].trim();
    if (meNames.includes(name.toLowerCase())) { msgs.push(mkMsg({ from: 'me', text: mm[2], time: tick() })); continue; }
    let p = people.find((x) => x.name.toLowerCase() === name.toLowerCase());
    if (!p) { const old = st.people.find((x) => x.name.toLowerCase() === name.toLowerCase()); p = { id: uid(), name, avatar: old?.avatar || '', color: old?.color || COLORS[people.length % COLORS.length] }; people.push(p); }
    msgs.push(mkMsg({ from: 'them', pid: p.id, text: mm[2], time: tick() }));
  }
  if (people.length) st.people = people;
  st.group = people.length > 1;
  if (people.length === 1) st.title = people[0].name; else if (people.length > 1 && !st.group) st.title = 'Group chat';
  if (st.group && /^(Alex|)$/.test(st.title)) st.title = 'Group chat';
  if (st.group && /^(online|Active now|)$/i.test(st.subtitle)) st.subtitle = '';
  msgs.forEach((m) => { if (m.from !== 'me' && !st.people.some((p) => p.id === m.pid)) m.pid = st.people[0]?.id; });
  st.messages = msgs; ui.tab = 'Chat'; toast(`Imported ${msgs.length} messages`); renderAll();
}

/* sound effects — synthesised with Web Audio, so they play in preview and are mixed into exported videos */
const SFX_PROF = { balanced: { g: 1, f: 1, w: 'sine' }, subtle: { g: 0.55, f: 0.85, w: 'sine' }, punchy: { g: 1.35, f: 1.12, w: 'triangle' }, pop: { g: 1, f: 1, w: 'sine', st: 'pop' }, glass: { g: 0.9, f: 1, w: 'triangle', st: 'glass' }, soft: { g: 0.7, f: 0.8, w: 'sine', st: 'soft' }, chime: { g: 0.9, f: 1, w: 'sine', st: 'chime' } };
/* 'Match the app' picks one of our own styles that suits each app's feel */
const SFX_AUTO = { imessage: 'glass', ios6: 'glass', telegram: 'glass', whatsapp: 'pop', signal: 'pop', gmessages: 'pop', instagram: 'soft', messenger: 'soft', tiktokdm: 'soft', xdm: 'soft', threadsdm: 'soft', snapchat: 'chime', discord: 'punchy', slack: 'punchy' };
const sfxProf = (s) => { const p = AU(s).profile; return p === 'auto' ? SFX_AUTO[s.platform] || SFX_AUTO[PB(s)] || 'balanced' : p; };
function sfx(ac, dest, kind, when, vol, prof = 'balanced') {
  const P = SFX_PROF[prof] || SFX_PROF.balanced, g = ac.createGain(); g.connect(dest);
  const v = Math.max(0, vol) * P.g;
  if (kind === 'click') {
    const len = Math.floor(ac.sampleRate * 0.018), buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    const src = ac.createBufferSource(), bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2600 * P.f; bp.Q.value = 1.2;
    src.buffer = buf; src.connect(bp); bp.connect(g); g.gain.value = 0.55 * v; src.start(when); return;
  }
  if (kind === 'ring' || kind === 'ringin') {
    const tones = kind === 'ring' ? [[440, 0, 1.2], [480, 0, 1.2]] : [[659, 0, 0.18], [880, 0.2, 0.18], [1047, 0.4, 0.3], [659, 0.9, 0.18], [880, 1.1, 0.18], [1047, 1.3, 0.3]];
    for (const [fq, at, dur] of tones) { const o = ac.createOscillator(), og = ac.createGain(); o.type = 'sine'; o.frequency.value = fq; og.gain.setValueAtTime(0.0001, when + at); og.gain.exponentialRampToValueAtTime(0.18 * v + 0.0001, when + at + 0.03); og.gain.setValueAtTime(0.18 * v + 0.0001, when + at + dur - 0.05); og.gain.exponentialRampToValueAtTime(0.0001, when + at + dur); o.connect(og); og.connect(g); o.start(when + at); o.stop(when + at + dur + 0.02); }
    return;
  }
  if (P.st === 'glass' && kind === 'sent') { const len = Math.floor(ac.sampleRate * 0.22), buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / len);
    const src = ac.createBufferSource(), bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 2.2; bp.frequency.setValueAtTime(700, when); bp.frequency.exponentialRampToValueAtTime(3200, when + 0.2); src.buffer = buf; src.connect(bp); bp.connect(g); g.gain.value = 0.9 * v; src.start(when); return; }
  const notes = P.st === 'pop' ? (kind === 'sent' ? [[520, 980, 0, 0.07]] : [[700, 760, 0, 0.05], [1050, 1100, 0.07, 0.06]])
    : P.st === 'glass' ? [[1568, 1568, 0, 0.22], [2093, 2093, 0.07, 0.28]]
    : P.st === 'soft' ? (kind === 'sent' ? [[440, 660, 0, 0.12]] : [[660, 880, 0, 0.14]])
    : P.st === 'chime' ? (kind === 'sent' ? [[1319, 1760, 0, 0.1]] : [[988, 988, 0, 0.09], [1319, 1319, 0.08, 0.09], [1568, 1568, 0.16, 0.16]])
    : kind === 'sent' ? [[620, 1240, 0, 0.11]] : [[880, 880, 0, 0.09], [1318, 1318, 0.085, 0.16]];
  for (const [f1, f2, at, dur] of notes) {
    const o = ac.createOscillator(), og = ac.createGain(); o.type = P.w;
    o.frequency.setValueAtTime(f1 * P.f, when + at); o.frequency.exponentialRampToValueAtTime(f2 * P.f, when + at + dur * 0.8);
    og.gain.setValueAtTime(0.0001, when + at); og.gain.exponentialRampToValueAtTime(0.35 * v + 0.0001, when + at + 0.01); og.gain.exponentialRampToValueAtTime(0.0001, when + at + dur);
    o.connect(og); og.connect(g); o.start(when + at); o.stop(when + at + dur + 0.02);
  }
}
// Schedule every sound of the timeline from `from` ms onwards, relative to ac.currentTime.
function scheduleSfx(ac, dest, s, tl, from = 0) {
  const A = AU(s); if (!A.on || !(A.vol > 0)) return;
  const m = A.vol / 100, t0 = ac.currentTime + 0.05;
  const at = (ms) => t0 + (ms - from) / 1000;
  for (const sg of tl.seg) {
    const msg = s.messages[sg.i]; if (!msg || msg.type === 'date') continue;
    if (A.click && sg.kind === 'input') { let prev = ''; for (const fr of sg.script.frames) { if (fr.text.length > prev.length && sg.start + fr.t >= from) sfx(ac, dest, 'click', at(sg.start + fr.t), m * A.clickVol / 100, sfxProf(s)); prev = fr.text; } }
    if (sg.kind === 'call' && A.recv && sg.start >= from) { const n = Math.max(1, Math.floor((sg.show - sg.start - (sg.ans ? 2000 : 0)) / 3000) + 1); for (let r = 0; r < n; r++) { const t = sg.start + 300 + r * 3000; if (t < sg.show) sfx(ac, dest, sg.inc ? 'ringin' : 'ring', at(t), m * A.recvVol / 100, sfxProf(s)); } }
    if (sg.show < from) continue;
    if (msg.from === 'me' && A.sent) sfx(ac, dest, 'sent', at(sg.show), m * A.sentVol / 100, sfxProf(s));
    if (msg.from !== 'me' && A.recv) sfx(ac, dest, 'recv', at(sg.show), m * A.recvVol / 100, sfxProf(s));
  }
  if (tl.intro != null) {
    if (tl.intro && A.recv && from < 700) sfx(ac, dest, 'recv', at(700), m * A.recvVol / 100, sfxProf(s));
    if (tl.nx && tl.ntl) scheduleSfx(ac, dest, tl.nx, { seg: tl.ntl.seg.map((g) => ({ ...g, start: g.start + tl.aEnd, show: g.show + tl.aEnd })) }, from);
    if (tl.outro && A.recv) for (let r = 0; r * 3000 < tl.outro - 400; r++) { const tt = tl.nEnd + 300 + r * 3000; if (tt >= from) sfx(ac, dest, 'ringin', at(tt), m * A.recvVol / 100, sfxProf(s)); }
  }
}
/* background music and face cam live in memory only (too big for browser storage) */
const MEDIA = { music: null, musicName: '', face: null, faceName: '' };
async function scheduleMusic(ac, dest, s, tl, from = 0) {
  if (!MEDIA.music) return;
  try {
    const buf = await ac.decodeAudioData(MEDIA.music.slice(0)), g = ac.createGain(), src = ac.createBufferSource();
    const v = clamp(+(s.video.musicVol ?? 50), 0, 100) / 100, t0 = ac.currentTime + 0.05, end = t0 + (tl.total - from) / 1000;
    src.buffer = buf; src.loop = true; src.connect(g); g.connect(dest);
    g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(v, t0 + 0.6); g.gain.setValueAtTime(v, Math.max(t0 + 0.7, end - 1.6)); g.gain.linearRampToValueAtTime(0.0001, end);
    src.start(t0, (from / 1000) % buf.duration); src.stop(end + 0.05);
  } catch { toast('That audio file could not be played'); }
}
function faceSync(t, play) { const v = MEDIA.face; if (!v) return; if (play) { v.currentTime = (t / 1000) % (v.duration || 1); v.play().catch(() => {}); } else v.pause(); }
function drawOverlays(ctx, cw, ch, s, f) {
  const V = s.video || {}, k = cw / 1080;
  const src = f.sceneState || s;
  let cap = ''; if (!f.scene) for (let i = Math.min(f.n, src.messages.length) - 1; i >= 0; i--) { if (src.messages[i].caption) { cap = src.messages[i].caption; break; } }
  const bigText = (t, y, size) => { ctx.save(); ctx.font = `800 ${size}px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    mctx.font = ctx.font; const ls = wrap(t, cw * 0.84).slice(0, 3); ls.forEach((l, i) => { const yy = y + (i - (ls.length - 1) / 2) * size * 1.18; ctx.lineWidth = size * 0.2; ctx.strokeStyle = 'rgba(0,0,0,.85)'; ctx.strokeText(l, cw / 2, yy); ctx.fillStyle = '#fff'; ctx.fillText(l, cw / 2, yy); }); ctx.restore(); };
  if (V.title) bigText(V.title, ch * 0.07, Math.round(60 * k));
  if (s.out?.label) fictionLabel(ctx, cw, ch, s, 2.5 * k);
  if (cap) bigText(cap, ch * 0.8, Math.round(58 * k));
  const fv = MEDIA.face;
  if (fv && fv.readyState >= 2 && V.faceOn !== false) {
    const fw = cw * 0.3, fh = fw * (fv.videoHeight / (fv.videoWidth || 1) || 1.33), pos = V.facePos || 'tr', m = cw * 0.04;
    const x = pos[1] === 'l' ? m : cw - m - fw, y = pos[0] === 't' ? (V.title ? ch * 0.14 : m) : ch - m - fh;
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.4)'; ctx.shadowBlur = 24 * k; ctx.fillStyle = '#000'; rr(ctx, x, y, fw, fh, 28 * k); ctx.fill(); ctx.restore();
    ctx.save(); rr(ctx, x, y, fw, fh, 28 * k); ctx.clip(); ctx.drawImage(fv, x, y, fw, fh); ctx.restore();
    ctx.save(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 5 * k; rr(ctx, x, y, fw, fh, 28 * k); ctx.stroke(); ctx.restore();
  }
}
let sfxCtx = null;
const stopSfx = () => { try { sfxCtx?.close(); } catch {} sfxCtx = null; };
function testSfx(kind) {
  const A = AU(st), AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  const ac = new AC(); sfx(ac, ac.destination, kind, ac.currentTime + 0.02, (A.vol / 100) * (A[kind === 'recv' ? 'recvVol' : kind === 'sent' ? 'sentVol' : 'clickVol'] / 100), sfxProf(st));
  if (kind === 'click') for (let k = 1; k < 6; k++) sfx(ac, ac.destination, 'click', ac.currentTime + 0.02 + k * 0.07, (A.vol / 100) * (A.clickVol / 100), sfxProf(st));
  setTimeout(() => ac.close(), 900);
}

/* preview playback */
let raf = 0;
async function play(from = 0) {
  if (isPost(st)) return;
  await preload(st);
  ui.playing = true; if (ui.tab === 'Download' && !APP) renderBody();
  if (APP) syncDock();
  root.querySelectorAll('[data-act="play"]').forEach((b) => { if (b.classList.contains('ap-playbtn')) b.innerHTML = ICONS.pause; else b.textContent = '■ Stop'; });
  const tl = timeline(st);
  if (from >= tl.total - 50) from = 0;
  stopSfx(); const AC = window.AudioContext || window.webkitAudioContext; if (AC && (AU(st).on || MEDIA.music)) { sfxCtx = new AC(); scheduleSfx(sfxCtx, sfxCtx.destination, st, tl, from); scheduleMusic(sfxCtx, sfxCtx.destination, st, tl, from); }
  faceSync(from, true);
  const t0 = performance.now() - from;
  const step = () => {
    const t = performance.now() - t0;
    preview(frameAt(st, tl, Math.min(t, tl.total)));
    if (APP) appTick(Math.min(t, tl.total), tl.total);
    if (t < tl.total && ui.playing) raf = requestAnimationFrame(step); else stopPlay(true);
  };
  step();
}
function stopPlay(ended = false) {
  cancelAnimationFrame(raf); stopSfx(); faceSync(0, false);
  if (!ui.playing) return;
  ui.playing = false;
  if (APP) syncDock();
  root.querySelectorAll('[data-act="play"]').forEach((b) => { if (b.classList.contains('ap-playbtn')) b.innerHTML = ICONS.play; else b.textContent = b.closest('.st-bar') ? '▶ Play' : '▶ Preview'; });
  if (APP && !ended) return; // keep the paused frame on screen
  preview();
}
async function exportVideo() {
  if (ui.exporting) return;
  const mime = pickMime(); if (!mime) { toast('Video recording is not supported in this browser.'); return; }
  stopPlay(); ui.exporting = true;
  const prog = body.querySelector('.progress'), bar = prog?.firstElementChild, status = body.querySelector('.vstatus');
  if (prog) prog.hidden = false;
  try {
    await preload(st);
    const s = JSON.parse(JSON.stringify(st));
    const [cw, ch] = videoDims(s);
    const cv = document.createElement('canvas'); cv.width = cw; cv.height = ch;
    const ctx = cv.getContext('2d');
    const fps = +s.video.fps || 30;
    const stream = cv.captureStream(fps);
    const AC = window.AudioContext || window.webkitAudioContext; let ac = null, adest = null;
    if (AC && ((AU(s).on && AU(s).vol > 0) || MEDIA.music)) { ac = new AC(); adest = ac.createMediaStreamDestination(); adest.stream.getAudioTracks().forEach((tr) => stream.addTrack(tr)); }
    const rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: Math.min(40e6, Math.round(cw * ch * fps * 0.12)) });
    const chunks = []; rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
    const done = new Promise((r) => (rec.onstop = r));
    const tl = timeline(s);
    videoFrame(ctx, cw, ch, s, frameAt(s, tl, 0));
    rec.start(250);
    if (ac) { await ac.resume(); scheduleSfx(ac, adest, s, tl, 0); await scheduleMusic(ac, adest, s, tl, 0); }
    faceSync(0, true);
    const t0 = performance.now();
    await new Promise((res) => {
      const step = () => {
        const t = performance.now() - t0;
        const f = frameAt(s, tl, Math.min(t, tl.total));
        videoFrame(ctx, cw, ch, s, f);
        
        if (bar) bar.style.width = `${Math.min(100, (t / tl.total) * 100)}%`;
        if (status) status.textContent = `Recording… ${Math.round(t / 1000)} / ${Math.round(tl.total / 1000)} s (keep this tab visible)`;
        if (t < tl.total) setTimeout(step, 1000 / fps); else res();
      };
      step();
    });
    rec.stop(); await done; faceSync(0, false); try { ac?.close(); } catch {}
    const ext = mime.startsWith('video/mp4') ? 'mp4' : 'webm';
    download(new Blob(chunks, { type: mime.split(';')[0] }), `${fileBase(s)}.${ext}`);
    if (status) status.textContent = `Done — ${ext.toUpperCase()} downloaded.`;
    toast('Video downloaded');
  } catch (err) {
    if (status) status.textContent = 'Export failed: ' + (err?.message || err);
  } finally {
    ui.exporting = false; if (prog) setTimeout(() => (prog.hidden = true), 1200);
  }
}

/* ───────────────────────── full-screen app layout ───────────────────────── */
function appShell() {
  const logo = '<svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><rect width="32" height="32" rx="9" fill="#6D28D9"/><path d="M9.6 7.5H15.6a7.5 7.5 0 0 1 0 15H11.6L7.4 25.3c-.6.4-1.3-.1-1.1-.8L8.2 19.6V8.9a1.4 1.4 0 0 1 1.4-1.4z" fill="#fff"/><circle cx="12.3" cy="15" r="1.45" fill="#6D28D9"/><circle cx="15.8" cy="15" r="1.45" fill="#6D28D9"/><circle cx="19.3" cy="15" r="1.45" fill="#6D28D9"/></svg>';
  return `
<div class="ap"><h2 class="sr-only">Editor</h2>
  <nav class="ap-rail" aria-label="Studio">
    <a class="ap-logo" href="/" title="DummyDetail home">${logo}</a>
    ${[['editor', 'Editor'], ['projects', 'Projects'], ['gallery', 'Gallery'], ['library', 'Library'], ['export', 'Export']].map(([v, l]) => `<button type="button" class="ap-railbtn" data-view="${v}">${ICONS[v]}<span>${l}</span></button>`).join('')}
    <span class="ap-sp"></span>
    <button type="button" class="ap-railbtn" data-install hidden title="Install DummyDetail as an app">${ICONS.export}<span>Install</span></button>
    <button type="button" class="ap-railbtn" data-act="help" title="Help: what can I make, quick tour"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.6"/><path d="M12 17.2h.01"/></svg><span>Help</span></button>
    <button type="button" class="ap-railbtn" data-act="lang-pop" title="App language">${ICONS.globe}<span>Language</span></button>
    <div class="ap-lang" role="menu" aria-label="App language" hidden>${LANGS.map(([k, l]) => `<button type="button" role="menuitemradio" data-act="set-lang" data-k="${k}">${l}</button>`).join('')}</div>
    <button type="button" class="ap-railbtn" data-act="ui-theme" title="Light / dark interface">${ICONS.moon}<span>Theme</span></button>
    <a class="ap-railbtn" href="/" title="Back to DummyDetail">${ICONS.back}<span>Site</span></a>
  </nav>
  <div class="ap-sheet" role="dialog" aria-label="Editor">
    <div class="ap-shhead"><span class="ap-grip" aria-hidden="true"></span>
      <a class="ap-shlogo" href="/" title="DummyDetail home">${logo}</a><b class="ap-shtitle" data-ui="shtitle">Editor</b>
      <button type="button" class="ap-shbtn" data-act="lang-pop" aria-label="App language">${ICONS.globe}</button>
      <button type="button" class="ap-shbtn" data-act="ui-theme" aria-label="Light / dark interface">${ICONS.moon}</button>
      <button type="button" class="ap-shbtn" data-act="m-menu" aria-label="Menu"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
      <button type="button" class="ap-shbtn" data-act="m-close" aria-label="Close editor">${ICONS.x}</button></div>
    <aside class="ap-panel st-body" aria-label="Editor panel"></aside>
    <div class="ap-shfoot">
      ${STEPS.map(([k, l, ic]) => `<button type="button" class="ap-shf ap-shstep" data-act="step" data-k="${k}">${ICONS[ic] || ''}<span>${l}</span></button>`).join('')}
      <button type="button" class="ap-shgo" data-act="m-close">${ICONS.eye}<span>Preview</span></button>
      <button type="button" class="ap-shgo ap-shadd" data-act="m-addsend">${ICONS.send || ICONS.plus}<span>Add to chat</span></button>
    </div>
  </div>
  <section class="ap-main">
    <div class="ap-docs" role="group" aria-label="Open documents"></div>
    <div class="ap-stage"><canvas class="st-canvas" role="img" tabindex="0" aria-label="Live mockup preview" aria-describedby="st-sr"></canvas><p id="st-sr" class="sr-only" aria-live="off"></p><p class="sr-only">Keyboard: focus the preview, use the up and down arrow keys to pick a message, Enter to open its menu, Page Up and Page Down to scroll.</p></div>
    <div class="ap-qetip" hidden><span>👆</span><p>Tap any text, picture or name in the phone to edit it.</p><button type="button" data-act="qe-tipx" aria-label="Close">${ICONS.x}</button></div>
    <div class="ap-tools" role="toolbar" aria-label="Document">
      <button type="button" data-act="doc-new" title="New document">${ICONS.file}</button>
      <button type="button" data-act="doc-save" title="Save to Projects">${ICONS.save}</button>
      <button type="button" data-act="share" title="Copy share link (editable copy)">${ICONS.share}</button>
      <button type="button" data-act="share-preview" title="Share a view-only preview">${ICONS.eye}</button>
      <button type="button" data-act="doc-fresh" title="Start fresh: clear this document">${ICONS.fresh}</button>
      <hr>
      <button type="button" data-act="undo" title="Undo (Ctrl+Z)">${ICONS.undo}</button>
      <button type="button" data-act="redo" title="Redo (Ctrl+Shift+Z)">${ICONS.redo}</button>
      <button type="button" data-act="history" title="Version history">${ICONS.history}</button>
    </div>
    <div class="ap-pop" hidden></div>
    <div class="ap-prev" role="dialog" aria-label="Preview settings" hidden></div>
    <div class="ap-prev ap-vid" role="dialog" aria-label="Video settings" hidden></div>
    <div class="ap-play">
      <button type="button" class="ap-playbtn" data-act="play" title="Play / pause (Space)">${ICONS.play}</button>
      <span class="ap-time" data-ui="tcur">0:00</span>
      <input type="range" min="0" max="1000" value="1000" step="1" data-ui="seek" aria-label="Playback position">
      <span class="ap-time" data-ui="ttot">0:00</span>
      <span class="ap-div"></span>
      <button type="button" class="ap-ico" data-act="vid-pop" title="Video settings: playback, timing, audio">${ICONS.film}</button>
      <button type="button" class="ap-ico" data-act="prev-pop" title="Preview: size, appearance, platform">${ICONS.sliders}</button>
      <button type="button" class="ap-ico" data-act="dl-pick" title="Download">${ICONS.export}</button>
      <button type="button" class="ap-export" data-act="export-main">${ICONS.export}<span></span></button>
    </div>
    <button type="button" class="ap-hint" data-act="m-hint" hidden>Psst. Lights out? 🌙</button>
    <nav class="ap-dock" aria-label="Editor actions">
      <button type="button" class="ap-dk ap-dkstep" data-act="step" data-k="setup">${ICONS.layout}<span>Layout</span></button>
      <button type="button" class="ap-dk ap-dkstep" data-act="step" data-k="chat">${ICONS.chat}<span>Chat</span></button>
      <button type="button" class="ap-dk ap-dkplay" data-act="m-play" aria-label="Play preview">${ICONS.play}</button>
      <button type="button" class="ap-dk" data-act="vid-pop" aria-label="Video settings">${ICONS.film}<span>Video</span></button>
      <button type="button" class="ap-dk ap-dkexp" data-act="step" data-k="export">${ICONS.export}<span>Download</span></button>
    </nav>
  </section>
  <div class="ap-scrim" data-act="m-closeall" hidden></div>
  <div class="ap-qespot" hidden></div>
  <div class="ap-qe" role="dialog" aria-modal="true" aria-labelledby="apqe-title" hidden></div>
  <div class="ap-wl" hidden><div class="ap-wlcard" role="dialog" aria-modal="true" aria-labelledby="apwl-title">
    <span class="ap-grip" aria-hidden="true"></span>
    <div class="wl-head"><div><h2 id="apwl-title">What do you want to make?</h2><p>Pick one to start — you can switch any time.</p></div><button type="button" class="ap-shbtn" data-act="wl-close" aria-label="Close">${ICONS.x}</button></div>
    <div class="wl-grid">${START_INTENTS.map(([k, t, d, ic]) => '<button type="button" data-act="wl-pick" data-k="' + k + '"><span class="wl-ic">' + START_IC[k] + '</span><b>' + t + '</b><small>' + d + '</small><span class="wl-go">Start →</span></button>').join('')}</div>
    <p class="wl-legal">For entertainment purposes only. Everything you make here is a fictional mockup. <a href="/acceptable-use/" target="_blank" rel="noopener">Acceptable use</a></p>
    <div class="wl-foot"><button type="button" class="wl-tour" data-act="tour">${ICONS.eye}<span>Show me around (30 sec)</span></button><button type="button" class="link" data-act="wl-close">Just explore</button></div>
  </div></div>
  <div class="ap-tour" hidden><div class="tour-spot"></div><div class="tour-tip" role="dialog" aria-label="Quick tour" aria-live="polite"></div></div>
  <div class="ap-msheet ap-mmenu" role="dialog" aria-label="Menu" hidden><div class="ap-mhead"><b>Menu</b><button type="button" class="ap-shbtn" data-act="m-closeall" aria-label="Close">${ICONS.x}</button></div>
    <button type="button" data-act="help"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.6"/><path d="M12 17.2h.01"/></svg><span>What can I make?</span></button>
    <button type="button" data-act="tour">${ICONS.eye}<span>Take the quick tour</span></button>
    <button type="button" data-act="doc-save">${ICONS.save}<span>Save to projects</span></button>
    <button type="button" data-act="history">${ICONS.history}<span>Version history</span></button>
    <button type="button" data-view="projects">${ICONS.projects}<span>My projects</span></button>
    <button type="button" data-view="gallery">${ICONS.gallery}<span>Templates &amp; gallery</span></button>
    <button type="button" data-view="library">${ICONS.library}<span>Character library</span></button>
    <button type="button" data-act="share">${ICONS.share}<span>Copy share link</span></button>
    <button type="button" data-act="share-preview">${ICONS.eye}<span>Share view-only preview</span></button>
    <button type="button" data-install hidden>${ICONS.export}<span>Install app</span></button>
    <hr><a href="/">${ICONS.back}<span>DummyDetail home</span></a><a href="mailto:dummydetaills@gmail.com?subject=DummyDetail%20idea">${ICONS.share}<span>Suggest an idea</span></a><a href="/terms/">${ICONS.file}<span>Terms of service</span></a><a href="/privacy/">${ICONS.file}<span>Privacy policy</span></a></div>
  <div class="ap-msheet ap-mdoc" role="dialog" aria-label="View actions" hidden><div class="ap-mhead"><b data-ui="mdoctitle">View</b><button type="button" class="ap-shbtn" data-act="m-closeall" aria-label="Close">${ICONS.x}</button></div>
    <button type="button" data-act="doc-rename">${ICONS.pencil}<span>Rename view</span></button>
    <button type="button" data-act="doc-dup">${ICONS.copy}<span>Duplicate view</span></button>
    <label class="ap-dupas">${ICONS.copy}<span>Duplicate as</span><select data-ui="dupas" aria-label="Duplicate as another app"><option value="">another app…</option>${ALL_APPS.concat(CHAT.filter((p) => !ALL_APPS.includes(p))).map((p) => `<option value="${p}">${esc(LABELS[p] || cap(p))}</option>`).join('')}</select></label>
    <button type="button" data-act="doc-move" data-k="-1">${ICONS.back}<span>Move earlier</span></button>
    <button type="button" data-act="doc-move" data-k="1"><span class="flip">${ICONS.back}</span><span>Move later</span></button>
    <button type="button" class="danger" data-act="doc-del">${ICONS.trash}<span>Delete view</span></button></div>
</div><div class="st-toast" role="status" aria-live="polite"></div>`;
}
const fmtT = (ms) => { const s = Math.round(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const docTitle = (d) => d.name || docName(d.state || {});
const cap = (s) => s[0].toUpperCase() + s.slice(1);
function scriptToMsgs(sc) {
  let h = 21, mnt = 12;
  const msgs = [mkMsg({ type: 'date', text: 'Today' }), ...sc.map(([who, text]) => { mnt += 1 + (hash(text) % 3 === 0 ? 1 : 0); if (mnt > 59) { mnt -= 60; h++; } return mkMsg({ from: who === 'B' ? 'me' : 'them', pid: 'p1', text, time: `${h}:${String(mnt).padStart(2, '0')}` }); })];
  return msgs;
}
/* ready-made starting scenes: everyday, invented conversations that show off each feature */
function SCENES(plat) {
  const M = (from, text, time, o = {}) => mkMsg({ from, text, time, status: 'read', ...o }), wa = plat === 'whatsapp', snap = plat === 'snapchat';
  const e2e = wa ? '🔒 Messages are end-to-end encrypted. No one outside of this chat can read or listen to them.' : '🔒 Messages are end-to-end encrypted';
  const list = [
    { name: 'New chat', desc: 'Encryption note and a first hello', make: () => ({ group: false, messages: [mkMsg({ type: 'date', text: e2e, notice: 'e2e' }), mkMsg({ type: 'date', text: 'Today' }), M('them', 'hey! got your number from Priya 👋', '6:02 PM'), M('me', 'oh hi!! welcome to the book club', '6:03 PM'), M('them', 'thanks! what are we reading this month?', '6:03 PM'), M('me', 'something short, we all failed last month 😅', '6:05 PM')] }) },
    { name: 'Missed call, then call back', desc: 'Plays the call screen in videos', make: () => ({ group: false, messages: [mkMsg({ type: 'date', text: 'Today' }), mkMsg({ from: 'them', type: 'call', call: 'missed-voice', time: '7:14 PM' }), M('them', 'call me when you can, it’s about Saturday', '7:15 PM'), M('me', 'sorry, was driving! calling now', '7:31 PM'), mkMsg({ from: 'me', type: 'call', call: 'voice', dur: '4 min', time: '7:32 PM' }), M('them', 'perfect, see you at 10 then 🙌', '7:37 PM')] }) },
    { name: 'Voice notes', desc: 'Back-and-forth voice messages', make: () => ({ group: false, messages: [mkMsg({ type: 'date', text: 'Today' }), mkMsg({ from: 'them', type: 'voice', dur: '0:24', time: '11:20 AM' }), M('me', '😂😂 I can’t believe the cat did that', '11:21 AM'), mkMsg({ from: 'me', type: 'voice', dur: '0:09', time: '11:21 AM' }), M('them', 'he’s banned from the kitchen now', '11:23 AM')] }) },
    { name: 'Oops, deleted', desc: 'A message deleted for everyone', make: () => ({ group: false, messages: [mkMsg({ type: 'date', text: 'Today' }), M('me', 'is the party still a surprise?', '3:40 PM'), M('me', 'wrong chat', '3:40 PM', { deleted: true }), M('them', 'what did you just delete 👀', '3:41 PM'), M('me', 'nothing!! absolutely nothing', '3:41 PM'), M('them', 'suspicious', '3:42 PM')] }) },
    { name: 'Pinned plan', desc: 'Trip details pinned at the top', make: () => { const p = M('them', 'Train 9:15 from platform 4, meet at the café by the clock', '8:02 PM'); return { group: false, pinned: p.id, messages: [mkMsg({ type: 'date', text: 'Yesterday' }), p, M('me', 'pinning this so I don’t forget', '8:03 PM'), mkMsg({ type: 'date', text: 'Today' }), M('them', 'running 5 min late, grab me a coffee? ☕', '9:02 AM'), M('me', 'already got it', '9:03 AM')] }; } },
  ];
  if (snap) list.unshift({ name: 'Snaps and streak', desc: 'Snap cards, saved photo and a streak', make: () => ({ group: false, streak: '42', streakEnd: false, messages: [mkMsg({ type: 'date', text: 'Today' }), mkMsg({ from: 'them', type: 'snap', snapKind: 'photo', snapState: 'opened', time: '' }), mkMsg({ from: 'me', type: 'snap', snapKind: 'video', snapState: 'opened', time: '' }), M('them', 'the sunset tonight was unreal', ''), M('me', 'saving that one', ''), mkMsg({ from: 'me', type: 'snap', snapKind: 'photo', snapState: 'delivered', time: '' })] }) });
  return list;
}
const TEMPLATES = (plat = st.platform) => [
  { name: 'Starter chat', make: () => ({ messages: sampleMessages() }) },
  { name: 'Group chat', make: () => ({ group: true, title: 'Roommates 🏠', subtitle: '', messages: groupSample() }) },
  { name: 'Typo & pause demo', make: () => ({ messages: [mkMsg({ type: 'date', text: 'Today' }), mkMsg({ text: 'Did it work?', time: '9:40' }), mkMsg({ from: 'me', text: 'Wait [1s] it actualy→actually worked!', time: '9:41' }), mkMsg({ from: 'them', text: '🎉🎉', time: '9:41' })] }) },
  ...(CHAT.includes(plat) ? SCENES(plat).map((sc) => ({ name: sc.name, make: sc.make })) : []),
  ...Object.entries(SCRIPTS).flatMap(([g, list]) => list.map((sc, j) => ({ name: `${cap(g)}${list.length > 1 ? ' ' + (j + 1) : ''}`, make: () => ({ group: false, messages: scriptToMsgs(sc) }) }))),
];

function appRenderAll() {
  root.querySelectorAll('.ap-shstep[data-k="chat"] span,.ap-dkstep[data-k="chat"] span').forEach((x) => (x.textContent = tr(midLabel())));
  root.querySelectorAll('.ap-dkstep[data-k="chat"],.ap-shstep[data-k="chat"]').forEach((b) => { const ic = ICONS[isPost(st) ? modeOf(st) : 'chat'] || ICONS.chat, sv = b.querySelector('svg'); if (sv && b.dataset.ic !== modeOf(st)) { sv.outerHTML = ic; b.dataset.ic = modeOf(st); } });
  root.querySelectorAll('.ap-shstep,.ap-dkstep,.ap-dkexp').forEach((b) => b.classList.toggle('on', b.dataset.k === curStep() && (ui.view === 'editor' || ui.view === 'export')));
  root.querySelectorAll('.ap-railbtn[data-view]').forEach((b) => b.classList.toggle('on', b.dataset.view === ui.view));
  renderDocs();
  root.querySelector('.ap-main').classList.toggle('is-post', isPost(st));
  renderBody(); renderPrev();
  if (ui.view === 'gallery') drawThumbs();
}
function renderDocs() {
  root.querySelector('.ap-docs').innerHTML = docs.map((d, i) => `<div class="ap-doc ${i === active ? 'on' : ''}" aria-current="${i === active ? 'true' : 'false'}"><button type="button" data-act="doc-open" data-k="${i}" title="Double-click to rename">${esc(i === active ? (d.name || docName(st)) : docTitle(d))}</button>${docs.length > 1 ? `<button type="button" class="x" data-act="doc-close" data-k="${i}" aria-label="Close document">${ICONS.x}</button>` : ''}</div>`).join('')
    + `<button type="button" class="ap-docmore" data-act="m-docmenu" aria-label="View actions"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg></button><button type="button" class="ap-docadd" data-act="doc-new" title="New document" aria-label="Add view">${ICONS.plus}</button>`;
}
function appAfterRender() {
  const lbl = root.querySelector('.ap-export span'); if (lbl) lbl.textContent = `Export “${docs[active].name || docName(st)}”`;
  updateUndo();
  if (isPost(st)) return;
  const tl = timeline(st), sk = root.querySelector('[data-ui="seek"]');
  sk.max = Math.round(tl.total); sk.value = sk.max;
  root.querySelector('[data-ui="ttot"]').textContent = fmtT(tl.total);
  root.querySelector('[data-ui="tcur"]').textContent = fmtT(tl.total);
  sk.style.setProperty('--p', '100%');
}
function updateUndo() {
  const u = root.querySelector('[data-act="undo"]'), r = root.querySelector('[data-act="redo"]');
  if (u) u.disabled = hidx <= 0; if (r) r.disabled = hidx >= hist.length - 1;
}
function appTick(t, total) {
  const sk = root.querySelector('[data-ui="seek"]'); sk.value = Math.round(t);
  sk.style.setProperty('--p', `${(t / total) * 100}%`);
  root.querySelector('[data-ui="tcur"]').textContent = fmtT(t);
}
function appInput(el) {
  if (el.dataset.ui === 'seek') {
    if (ui.playing) stopPlay();
    const tl = timeline(st), t = +el.value;
    preview(frameAt(st, tl, t)); appTick(t, tl.total);
  } else if (el.dataset.ui === 'scale') ui.scale = +el.value;
  if (el.dataset.k === 'out.zoom') { const z = root.querySelector('[data-ui="zoomv"]'); if (z) z.textContent = el.value + '%'; }
}

/* panels */
const sec = (id, icon, title, right, inner) => `<section class="ap-sec ${ui.open[id] ? 'open' : ''}"><button type="button" class="ap-sechead" data-act="sec" data-sec="${id}" aria-expanded="${!!ui.open[id]}">${ICONS[icon] || ''}<b>${title}</b><span class="ap-secright">${right || ''}</span><i class="ap-chev">${ICONS.chev}</i></button>${ui.open[id] ? `<div class="ap-secbody">${inner()}</div>` : ''}</section>`;
function platChips(list) {
  const all = list.length > 9 && (ui.morePlat || list.indexOf(st.platform) >= 8);
  const shown = list.length > 9 && !all ? list.slice(0, 8) : list;
  return `<div class="ap-chips">${shown.map((p) => `<button type="button" data-plat="${p}" class="${st.platform === p ? 'on' : ''}"><i class="pdot pd-${p}"></i>${CHIP[p] || LABELS[p]}</button>`).join('')}</div>
    ${list.length > 9 ? `<button type="button" class="ap-more" data-act="more-plat">${all ? 'Show less' : `More platforms <em>+${list.length - 8}</em>`}<i class="${all ? 'up' : ''}">${ICONS.chev}</i></button>` : ''}
    <a class="ap-req" href="mailto:dummydetaills@gmail.com?subject=DummyDetail%20view%20request&amp;body=Please%20add%20this%20view%3A%20">Missing a view? <b>Request it</b> ${ICONS.share}</a>`;
}
function appPanel() {
  switch (ui.view) {
    case 'projects': return panelProjects();
    case 'gallery': return panelGallery();
    case 'library': return panelLib();
    case 'export':
      return stepBar() + `<div class="ap-pad ap-dlset ap-pvin"><h3>${tr('Download')}</h3><p class="hint ap-dlhint">${tr('Tap Download below when you are ready.')}</p><div class="ap-dlnow"><button type="button" class="btn btn-primary dd-one" data-act="dl-pick">${ICONS.export}<span>${tr('Download')}</span></button></div><p class="hint">${tr(isPost(st) ? 'Saves the post as a picture.' : 'Choose a picture, the whole chat or a video next.')}</p>${previewControls(true, 'out')}</div>` + `<details class="st-xtra dd-more" data-x="dl"${ui.xdl ? ' open' : ''}><summary>${tr('More download options')}</summary>` + panelExport().replace('<h3>Export</h3>', '') + '</details>' + stepNext();
  }
  const post = isPost(st), mode = modeOf(st);
  const MODES = KINDS;
  const fmt = () => `<p class="ap-lbl">Type</p><div class="ap-types">
      ${MODES.map(([m, l]) => `<button type="button" data-act="mode" data-k="${m}" class="${mode === m ? 'on' : ''}">${ICONS[m]}<span>${l}</span></button>`).join('')}</div>
    <p class="ap-lbl">Platform</p>${platChips(MODES.find((x) => x[0] === mode)[2])}`;
  let h = sec('format', 'sliders', 'Format', `<span class="pill">${KINDS.find((k) => k[0] === mode)[1]}</span>${LABELS[st.platform]}`, fmt);
  if (post) {
    if (curStep() === 'chat') return stepBar() + `<section class="ap-sec open ap-solo"><div class="ap-secbody">${mode === 'comments' ? panelComments() : panelPost()}</div></section>` + stepNext();
    return stepBar() + h + sec('look', 'device', 'Appearance', '', () => `<div class="ap-pvin">${previewControls(true, 'look')}</div>`) + stepNext();
  }
  if (curStep() === 'chat') return stepBar() + `<section class="ap-sec open ap-solo"><div class="ap-secbody">${messagesBody()}</div></section>` + stepNext();
  h = stepBar() + h;
  h += sec('contact', 'library', st.group ? 'Group info' : 'Contact info', `${esc(st.title)} <u>Edit</u>`, contactBody);
  if (st.platform === 'instagram' && st.os !== 'android') h += sec('igui', 'sliders', 'Header and message bar', '', igIconsPanel);
  if (!TH(st).flat) h += sec('display', 'gallery', 'Display', '', displayBody);
  else h += sec('display', 'gallery', 'Display', '', () => `${fC('dark', 'Dark mode', st.dark)}${fF('data-file="wallpaper"', 'Wallpaper', st.wallpaper, 'wallpaper')}`);
  h += sec('settings', 'sliders', 'Settings', `${esc(st.convDate ? new Date(st.convDate + 'T00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Today')} · ${esc(dispTime({ ...st, sep: ':' }, timeVal(st.startTime)))}`, settingsBody);
  h += sec('look', 'device', 'Status bar and appearance', '', () => `<div class="ap-pvin">${previewControls(false, 'look')}</div>`);
  return h + stepNext();
}
function contactBody() {
  const people = st.group ? `<p class="ap-lbl">Members</p>${st.people.map((p, i) => `<div class="person" data-pi="${i}">
      <input type="color" data-pk="color" value="${esc(p.color)}" aria-label="Colour">
      <input type="text" data-pk="name" value="${esc(p.name)}" aria-label="Member name">
      <label class="mini-file ${p.avatar ? 'has' : ''}" title="Upload avatar (or drop an image)" data-updrop data-upwrap>${p.avatar ? `<img src="${p.avatar}" alt="">` : ICONS.camera}<i class="up-badge">${p.avatar ? ICONS.pencil : ICONS.plus}</i><input type="file" accept="image/*" data-pfile="${i}" hidden></label>
      ${st.people.length > 1 ? `<button type="button" class="link" data-act="del-person" aria-label="Remove member">✕</button>` : ''}</div>`).join('')}
      <button type="button" class="btn btn-sm" data-act="add-person">+ Add member</button>` : '';
  const av = (key, src, attr, cls, title) => `<label class="${cls} ${src ? 'has' : ''}" title="${title}" data-updrop data-upwrap>${src ? `<img src="${src}" alt="">` : ICONS.camera}<i class="up-badge">${src ? ICONS.pencil : ICONS.plus}</i><input type="file" accept="image/*" ${attr} hidden></label>`;
  return `<div class="ap-seg ap-seg-full ci-seg"><button type="button" data-act="set-group" data-v="0" class="${st.group ? '' : 'on'}">${ICONS.profile} Private</button><button type="button" data-act="set-group" data-v="1" class="${st.group ? 'on' : ''}">${ICONS.library} Group</button></div>
    <div class="ci-card">
      ${av('avatar', st.avatar, 'data-file="avatar"', 'ci-av', 'Upload photo (or drop / paste an image)')}
      <div class="ci-fields">
        <div class="ci-row"><input type="text" data-k="title" value="${esc(st.title)}" placeholder="${st.group ? 'Group name' : 'Name'}" aria-label="${st.group ? 'Group name' : 'Name'}">${st.avatar ? '<button type="button" class="ci-btn" data-act="clear" data-key="avatar" title="Remove photo" aria-label="Remove photo">' + ICONS.trash + '</button>' : ''}</div>
        <div class="ci-row"><input type="text" data-k="subtitle" value="${esc(st.subtitle)}" placeholder="${st.group ? 'Auto: member names' : 'online, last seen…'}" aria-label="Status"><button type="button" class="ci-btn" data-view="library" title="Choose a saved contact" aria-label="Choose a saved contact">${ICONS.library}</button></div>
      </div>
    </div>
    ${toonPanel()}${streakRow()}${xRow()}${tgRow()}${tapRow()}
    <div class="ci-line">${fC('verified', 'Verified badge', st.verified)}<button type="button" class="link" data-act="char-save">${ICONS.library}<span>Save as character</span></button></div>
    ${st.platform === 'instagram' && !st.group ? igCardPanel() : ''}
    ${people}
    <div class="ci-me">${av('meAvatar', st.meAvatar, 'data-file="meAvatar"', 'mini-file', 'Upload your photo')}<input type="text" data-k="meName" value="${esc(st.meName)}" placeholder="Your name" aria-label="Your name"><small>Your photo</small></div>
    <div class="ci-unread"><span>Unread messages <small>badge on the back button</small></span><div class="ap-step"><button type="button" data-act="unread" data-d="-1" aria-label="Decrease unread messages">${ICONS.minus}</button><input type="number" min="0" max="999" data-k="unread" data-num value="${+st.unread || 0}" aria-label="Unread messages"><button type="button" data-act="unread" data-d="1" aria-label="Increase unread messages">${ICONS.plus}</button></div></div>`;
}
// Inline preview of typing effects: "[1s]" pause chips and "wrong→right" typo fixes.
function fxHtml(t) {
  return esc(t || ' ').replace(/\[(\d+(?:\.\d+)?)s\]/g, '<span class="mc-pause">⏱ $1s</span>').replace(/(\S+)→(\S+)/g, '<s class="mc-wrong">$1</s><span class="mc-arrow">→</span><b class="mc-right">$2</b>').replace(/\n/g, '<br>');
}
function dayFor(i) { for (let k = i; k >= 0; k--) if (st.messages[k].type === 'date') return st.messages[k].text || 'Today'; return 'Today'; }
function msgCard(m, i) {
  if (m.type === 'date') return `<div class="mc-date" data-mi="${i}"><button type="button" data-act="msg-open" title="Edit date line">${ICONS.cal}<span>${esc(m.text || 'Today')}</span></button><span class="mc-dact"><button type="button" data-act="up" title="Move up" aria-label="Move up">${ICONS.up}</button><button type="button" data-act="down" title="Move down" aria-label="Move down">${ICONS.chev}</button><button type="button" data-act="del" title="Delete" aria-label="Delete">${ICONS.trash}</button></span></div>`;
  const mine = m.from === 'me', p = person(st, m);
  const opts = st.group ? [...st.people.map((x) => [x.id, x.name]), ['me', st.meName || 'Me']] : [['them', st.title || 'Them'], ['me', st.meName || 'Me']];
  const cur = mine ? 'me' : st.group ? m.pid : 'them';
  const sender = `<label class="mc-who"><i style="background:${mine ? 'var(--brand)' : esc(p.color || '#999')}"></i><select data-mk="_sender" data-rebuild aria-label="Sender">${opts.map(([v, l]) => `<option value="${esc(v)}" ${v === cur ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select></label>`;
  const q = m.replyTo ? quoteOf(st, m.replyTo) : null;
  let body = '';
  if (m.type === 'text') body = `<div class="mc-text" data-act="msg-open" title="Click to edit">${fxHtml(m.text)}</div>`;
  else if (m.type === 'image') body = `<div class="mc-img">${m.img ? `<img src="${m.img}" alt="">` : `<span class="mc-noimg">${ICONS.post}No image yet</span>`}${isGif(m.img) ? '<em class="mc-gif">GIF</em>' : ''}${m.viewOnce ? `<em class="mc-once">${ICONS.eye} View once</em>` : ''}</div><input class="mc-cap" type="text" data-mk="text" value="${esc(m.text)}" placeholder="Add caption (optional)" aria-label="Caption">`;
  else if (m.type === 'sticker') body = m.img ? `<img src="${m.img}" alt="" class="mc-st">` : `<div class="mc-emoji">${esc(m.text || '🙂')}</div>`;
  else if (m.type === 'voice') body = `<div class="mc-voice"><b>${ICONS.play}</b><span class="mc-wave">${Array.from({ length: 14 }, (_, k) => `<i style="height:${4 + ((hash(m.id) >> k) % 13)}px"></i>`).join('')}</span><span>Voice note</span><input class="mc-dur" type="text" data-mk="dur" value="${esc(m.dur || '0:12')}" aria-label="Voice note duration" title="Duration"></div>`;
  else body = `<div class="mc-text">${esc(CALLS[m.call] || 'Call')}${m.text ? ` · ${esc(m.text)}` : ''}</div>`;
  const tickTitle = { sent: 'Sent', delivered: 'Delivered', read: 'Read' }[m.status] || 'Read';
  const acts = `${mine ? `<button type="button" data-act="mc-status" class="mc-st-${m.status}" title="Receipt: ${tickTitle} (click to change)">${m.status === 'sent' ? ICONS.tick : ICONS.ticks}</button>` : ''}
    <button type="button" data-act="mc-edited" class="${m.edited ? 'on' : ''}" title="Show the Edited label">${ICONS.pencil}<span>Edited</span></button>
    <button type="button" data-act="mc-react" class="${m.reaction ? 'on' : ''}" title="Reaction">${m.reaction ? `<span class="mc-r">${esc(m.reaction)}</span>` : ICONS.smile}</button>
    <button type="button" data-act="mc-reply" title="Reply to this message">${ICONS.reply}</button>
    <button type="button" data-act="msg-open" title="More settings (time, receipt, delay…)">${ICONS.sliders}</button>
    <button type="button" data-act="dup" title="Duplicate">${ICONS.copy}</button>
    <button type="button" data-act="del" title="Delete">${ICONS.trash}</button>`;
  const react = ui.reactFor === m.id ? `<div class="mc-reacts">${['👍', '❤️', '😂', '😮', '😢', '🙏', '🔥', '🎉'].map((e) => `<button type="button" data-act="set-react" data-v="${e}" class="${m.reaction === e ? 'on' : ''}">${e}</button>`).join('')}<input type="text" data-mk="reaction" value="${esc(m.reaction)}" placeholder="Any" aria-label="Custom reaction" maxlength="8"><button type="button" data-act="set-react" data-v="" title="Remove reaction">✕</button></div>` : '';
  const side = `<div class="mc-side"><button type="button" data-act="up" title="Move up" aria-label="Move up" ${i === 0 ? 'disabled' : ''}>${ICONS.up}</button><span class="mc-drag" draggable="true" title="Drag to reorder">${ICONS.grip}</span><button type="button" data-act="down" title="Move down" aria-label="Move down" ${i === st.messages.length - 1 ? 'disabled' : ''}>${ICONS.chev}</button></div>`;
  return `<div class="mc ${mine ? 'me' : ''}" data-mi="${i}">${mine ? '' : side}<div class="mc-bub">
    <div class="mc-head">${sender}<span class="mc-time ${m.hideTime ? 'off' : ''}">${ICONS.cal}<em>${esc(dayFor(i))}</em><input type="text" data-mk="time" value="${esc(m.time)}" aria-label="Message time" title="Time shown on this message"><button type="button" data-act="mc-hidetime" title="${m.hideTime ? 'Show' : 'Hide'} the time on this message" aria-label="${m.hideTime ? 'Show' : 'Hide'} time">${m.hideTime ? ICONS.eyeoff : ICONS.eye}</button></span></div>
    ${q ? `<div class="mc-quote"><b>${esc(q.name)}</b><span>${esc(q.snip)}</span></div>` : ''}
    ${body}<div class="mc-acts">${acts}</div>${react}</div>${mine ? side : ''}</div>`;
}
function serialize() {
  return st.messages.map((m) => m.type === 'date' ? `--- ${m.text || 'Today'}` : m.type === 'text' ? `${m.from === 'me' ? 'Me' : person(st, m).name}: ${String(m.text).replace(/\n/g, ' ')}` : null).filter(Boolean).join('\n');
}
function composer() {
  const sendOpts = st.group ? [...st.people.map((p) => [p.id, p.name]), ['me', st.meName || 'Me']] : [['them', st.title || 'Them'], ['me', st.meName || 'Me']];
  if (!sendOpts.some(([v]) => v === ui.sendAs)) ui.sendAs = 'me';
  const tabs = `<div class="ap-seg ap-seg-full"><button type="button" data-act="compose" data-k="write" class="${ui.compose === 'write' ? 'on' : ''}">✎ Write</button><button type="button" data-act="compose" data-k="bulk" class="${ui.compose === 'bulk' ? 'on' : ''}">&lt;/&gt; Bulk edit</button></div>`;
  if (ui.compose === 'bulk') return `<div class="ap-compose">${tabs}<p class="hint">One message per line: <code>Name: text</code>, <code>Me: text</code>, <code>--- Today</code> for a date line. Applying replaces the conversation (photos, stickers and calls are not kept).</p><textarea data-ui="bulk" rows="10" spellcheck="false">${esc(serialize())}</textarea><button type="button" class="btn btn-primary btn-sm" data-act="bulk-apply">Apply</button></div>`;
  const ct = ui.ctype;
  let input = '';
  if (ct === 'text') input = `<textarea data-ui="compose" rows="3" placeholder="${ui.replyTo ? 'Type your reply…' : 'Type message…'}" aria-label="New message" enterkeyhint="send"></textarea><div class="ap-fx"><button type="button" class="link" data-act="ins" data-k="[1s]" title="Pause while typing in the video">+ Pause</button><button type="button" class="link" data-act="ins" data-k="→" title="Animated typo fix: select the wrong word, click, then type the right one">+ Typo fix (wrong→right)</button></div><p class="hint">Enter adds the message · Ctrl/⌘ + Enter adds it as the other side · Shift + Enter for a line break</p>`;
  else if (ct === 'image') input = `<textarea data-ui="compose" rows="2" placeholder="Add caption (optional)"></textarea>
    <div class="ap-imgopts"><span>Image</span><button type="button" data-act="toggle-once" class="ap-once ${ui.viewOnce ? 'on' : ''}" aria-pressed="${!!ui.viewOnce}">${ICONS.eye} VIEW ONCE</button></div>
    <div class="ap-drop up-zone" data-drop="1"><span class="upz-ic">${ICONS.upload}</span><b>Drag &amp; drop photos here</b><small>or paste with Ctrl/⌘ + V · up to 30 at once · GIFs keep their badge</small>
    <label class="up-btn up-btn-primary">${ICONS.image}<span>Browse files</span><input type="file" accept="image/*" multiple data-composefile="image" hidden></label>
    <label class="ap-url upz-url">${ICONS.link}<input type="url" data-ui="imgurl" placeholder="Paste image URL" aria-label="Image URL"><button type="button" class="link" data-act="img-url">Add</button></label></div>`;
  else if (ct === 'sticker') { const lib = LS.get('cs_stickers', []); input = `${lib.length ? `<div class="chips">${lib.map((src, k) => `<button type="button" class="chip-img" data-act="compose-sticker" data-k="${k}" title="Add sticker"><img src="${src}" alt=""></button>`).join('')}</div>` : ''}<div class="ap-inline"><input type="text" data-ui="compose" placeholder="Emoji sticker, e.g. 🥹" aria-label="Emoji sticker"><button type="button" class="btn btn-sm" data-act="compose-add">Add</button><label class="up-btn">${ICONS.upload}<span>Upload</span><input type="file" accept="image/*" data-composefile="sticker" hidden></label></div>`; }
  else input = `<div class="ap-more">${[['voice', '🎤 Voice note'], ['voice-call', '📞 Voice call'], ['video', '🎥 Video call'], ['missed-voice', '📵 Missed call'], ['declined', '⛔ Declined call'], ['date', '📅 Date line']].map(([k, l]) => `<button type="button" class="btn btn-sm" data-act="compose-type" data-k="${k}">${l}</button>`).join('')}</div>`;
  const rq = ui.replyTo && st.messages.some((x) => x.id === ui.replyTo) ? quoteOf(st, ui.replyTo) : null;
  if (!rq) ui.replyTo = null;
  const rbar = rq ? `<div class="ap-replybar">${ICONS.reply}<div><b>Replying to ${esc(rq.name)}</b><span>${esc(rq.snip)}</span></div><button type="button" data-act="reply-clear" aria-label="Cancel reply">${ICONS.x}</button></div>` : '';
  return `<div class="ap-compose">${tabs}${rbar}<div class="ap-ctypes">${[['text', 'Text'], ['image', 'Photo'], ['sticker', 'Sticker'], ['more', 'More']].map(([k, l]) => `<button type="button" data-act="ctype" data-k="${k}" class="${ct === k ? 'on' : ''}">${l}</button>`).join('')}</div>${input}
    <div class="ap-sendas"><span>Send as</span><div class="ap-seg">${sendOpts.map(([v, l]) => `<button type="button" data-act="sendas" data-k="${esc(v)}" class="${ui.sendAs === v ? 'on' : ''}">${esc(l)}</button>`).join('')}</div></div>${ct === 'text' ? `<button type="button" class="btn btn-primary btn-sm ap-addbtn" data-act="compose-add">${ui.replyTo ? 'Add reply' : 'Add message'}</button>` : ''}</div>`;
}
function messagesBody() {
  const cards = st.messages.map((m, i) => (ui.openMsg === m.id ? `<div class="ap-msgedit">${msgRow(m, i)}<button type="button" class="btn btn-sm" data-act="msg-close">Done</button></div>` : msgCard(m, i))).join('');
  const head = ui.cleared && !st.messages.length ? `<div class="ap-msghead"><span>Chat cleared</span><button type="button" class="link" data-act="undo-clear">${ICONS.undo}<span>Undo</span></button></div>` : st.messages.length ? `<div class="ap-msghead"><span>${st.messages.length} message${st.messages.length === 1 ? '' : 's'}</span><button type="button" class="link danger" data-act="clear-msgs">${ICONS.trash || ''}<span>Clear chat</span></button></div>` : '';
  return `${composer()}${head}<div class="ap-msgs mcs">${cards || '<p class="hint">No messages yet. Write the first one above.</p>'}</div>`;
}
const toHex = (c) => (/^#[0-9a-f]{6}$/i.test(c || '') ? c : /^#[0-9a-f]{3}$/i.test(c || '') ? '#' + [...c.slice(1)].map((x) => x + x).join('') : '#000000');
const SWATCHES = ['#0B84FE', '#8B5CF6', '#DB2777', '#DC2626', '#F59E0B', '#059669'];
function displayBody() {
  const base = THEMES[st.platform][st.dark ? 'dark' : 'light'], c = st.colors;
  const group = (k, label) => `<div class="ap-cg"><div class="ap-cgh"><span>${label}</span><button type="button" data-act="color-default" data-k="${k}" class="ap-def ${c[k] ? '' : 'on'}">${ICONS.tick} Platform default</button></div>
    <div class="ap-sw">${SWATCHES.map((col) => `<button type="button" data-act="swatch" data-k="${k}" data-v="${col}" style="background:${col}" class="${(c[k] || '').toLowerCase() === col.toLowerCase() ? 'on' : ''}" aria-label="${label} ${col}"></button>`).join('')}
    <label class="ap-pal" title="Custom colour">${ICONS.palette}<input type="color" data-k="colors.${k}" data-rebuild value="${toHex(c[k] || base[k])}" aria-label="Custom ${label.toLowerCase()} colour"></label></div>
    <div class="ap-txtc"><span>Text</span><input type="color" data-k="colors.${k}Text" data-rebuild value="${toHex(c[k + 'Text'] || base[k + 'Text'])}" aria-label="${label} text colour">${c[k + 'Text'] ? `<button type="button" class="link" data-act="color-reset" data-k="${k}Text">Reset text</button>` : ''}</div></div>`;
  const flat = !!TH(st).flat;
  return `${fC('dark', 'Dark mode', st.dark)}${flat ? '<p class="hint">Discord uses a flat layout without bubbles, so bubble colours do not apply.</p>' : group('out', 'Outgoing messages') + group('in', 'Incoming messages')}
    <p class="ap-lbl">Wallpaper</p>${fImg('wallpaper', 'Chat wallpaper', st.wallpaper, { hint: 'Fills the chat background · drop or paste an image' })}`;
}
function settingsBody() {
  return `${phoneSettings()}
    <p class="ap-lbl">More</p>
    ${fC('longShot', 'Long screenshot (whole conversation in one image)', st.longShot)}
    ${fF('data-file="meAvatar"', 'Your avatar (Discord & groups)', st.meAvatar, 'meAvatar')}
    <p class="ap-lbl">Script assistant</p>
    <div class="row2">${fS('_genre', 'Genre', ui.genre || 'funny', Object.keys(SCRIPTS).map((g) => [g, cap(g)]))}<button type="button" class="btn btn-sm btn-primary self-end" data-act="gen">✨ Generate story</button></div>
    <p class="hint">Emoji-only messages render large. Arabic, Hebrew and Persian render right-to-left. In text, <code>[2s]</code> adds a typing pause and <code>wrong→right</code> animates a typo fix in videos.</p>`;
}
/* preview / output controls (shared by the app popover and the embed Style tab) */
const segBtns = (k, v, opts, num = false) => `<div class="ap-seg2 n${opts.length}">${opts.map(([o, l, sub, ic]) => `<button type="button" data-act="setv" data-k="${k}" data-v="${o}" ${num ? 'data-num' : ''} class="${String(v) === String(o) ? 'on' : ''}">${ic ? ICONS[ic] : ''}<b>${l}</b>${sub ? `<small>${sub}</small>` : ''}</button>`).join('')}</div>`;
const tog = (k, label, v, ic) => `<label class="ap-tog">${ic ? ICONS[ic] : ''}<span>${label}</span><input type="checkbox" data-k="${k}" ${v ? 'checked' : ''}><i aria-hidden="true"></i></label>`;
const BGS = ['#E9E4F5', '#F4F4F5', '#FDE68A', '#BBF7D0', '#BFDBFE', '#FBCFE8', '#0F172A', '#111111'];
function previewControls(withDark = true, part = '') {
  const chat = !isPost(st), O = st.out, S = st.show;
  let h = '';
  if (part === 'look') return `${chat ? `<p class="ap-lbl">OS</p>${segBtns('os', st.os, [['ios', 'iOS'], ['android', 'Android']])}` : ''}<p class="ap-lbl">Appearance</p><div class="ap-togs">${withDark ? tog('dark', 'Dark mode', st.dark, 'moon') : ''}${chat ? tog('show.status', 'Status bar', S.status, 'signal') + tog('show.messagesOnly', 'Messages only', S.messagesOnly, 'list') + tog('show.dates', 'Conversation date', S.dates, 'cal') + tog('show.times', 'Message times', S.times, 'clock') + (PB(st) === 'whatsapp' && st.os !== 'android' ? tog('show.pay', 'Payments button (₹)', S.pay ?? IN_INDIA, 'rupee') : '') : ''}</div>`;
  if (chat && part !== 'out') h += `<p class="ap-lbl">OS</p>${segBtns('os', st.os, [['ios', 'iOS'], ['android', 'Android']])}`;
  if (chat || XR[st.platform]?.fixed) h += `<p class="ap-lbl">Screen shape</p>${segBtns('screen', st.screen || '916', [['916', '9:16', 'Fills video'], ['tall', 'Tall', 'iPhone 19.5:9']])}`;
  h += `<p class="ap-lbl">Output size</p>${segBtns('out.mode', O.mode, [['device', 'Device', '', 'device'], ['social', 'Social', '', 'frame']])}`;
  if (O.mode === 'social') {
    if (chat) h += `<div class="ap-togs">${tog('out.frame', 'Phone frame', O.frame)}</div>`;
    h += `<p class="ap-lbl">Social size</p>${segBtns('out.size', O.size, [['9:16', 'Vertical', '9:16'], ['4:5', 'Portrait', '4:5'], ['1:1', 'Square', '1:1'], ['16:9', 'Wide', '16:9']])}
    <div class="ap-zoomh"><span class="ap-lbl">Zoom</span><b data-ui="zoomv">${O.zoom}%</b></div>
    <div class="ap-zoom"><button type="button" data-act="zoom-step" data-d="-5" aria-label="Zoom out">${ICONS.minus}</button><input type="range" min="40" max="200" step="1" data-k="out.zoom" data-num value="${O.zoom}" aria-label="Zoom"><button type="button" data-act="zoom-step" data-d="5" aria-label="Zoom in">${ICONS.plus}</button></div>
    <p class="ap-lbl">Background</p><div class="ap-bgs">${BGS.map((c) => `<button type="button" data-act="setv" data-k="out.bg" data-v="${c}" style="background:${c}" class="${O.bg === c ? 'on' : ''}" aria-label="Background ${c}"></button>`).join('')}<input type="color" data-k="out.bg" value="${toHex(O.bg)}" aria-label="Custom background"></div>`;
  }
  h += `<div class="ap-togs">${tog('out.label', '“Fictional mockup” label', !!O.label)}</div>`;
  if (part === 'out') return h;
  h += `<p class="ap-lbl">Appearance</p><div class="ap-togs">${withDark ? tog('dark', 'Dark mode', st.dark, 'moon') : ''}`;
  if (chat) h += tog('show.status', 'Status bar', S.status, 'signal') + tog('show.messagesOnly', 'Messages only', S.messagesOnly, 'list') + tog('show.dates', 'Conversation date', S.dates, 'cal') + tog('show.times', 'Message times', S.times, 'clock') + (PB(st) === 'whatsapp' && st.os !== 'android' ? tog('show.pay', 'Payments button (₹)', S.pay ?? IN_INDIA, 'rupee') : '');
  return h + '</div>';
}
/* date, clock and phone status settings */
const isoDay = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
function fmtDay(iso) {
  const now = new Date(), y = new Date(now); y.setDate(now.getDate() - 1);
  if (iso === isoDay(now)) return 'Today';
  if (iso === isoDay(y)) return 'Yesterday';
  const d = new Date(iso + 'T00:00');
  if (isNaN(d)) return 'Today';
  return d.toLocaleDateString('en-US', d.getFullYear() === now.getFullYear() ? { weekday: 'short', month: 'short', day: 'numeric' } : { month: 'short', day: 'numeric', year: 'numeric' });
}
function setDateChip(text) {
  const d = st.messages.find((m) => m.type === 'date');
  if (d) d.text = text; else st.messages.unshift(mkMsg({ type: 'date', text }));
  if (st.show) st.show.dates = true;
}
const timeVal = (t) => { const m = String(t || '').match(/^(\d{1,2})[:.h](\d{2})/); return m ? `${m[1].padStart(2, '0')}:${m[2]}` : '09:41'; };
function phoneSettings() {
  const quick = (k, opts) => `<div class="ap-quick">${opts.map(([v, l]) => `<button type="button" data-act="setv" data-k="${k}" data-v="${v}" data-num class="${+st[k] === v ? 'on' : ''}">${l}</button>`).join('')}</div>`;
  return `<div class="row2"><label class="f"><span>Date</span><input type="date" data-k="convDate" data-rebuild value="${esc(st.convDate || isoDay(new Date()))}"></label><label class="f"><span>Start time</span><input type="time" data-k="startTime" value="${timeVal(st.startTime)}"></label></div>
    <div class="ap-quick"><button type="button" data-act="day" data-v="today">Today</button><button type="button" data-act="day" data-v="yesterday">Yesterday</button><button type="button" data-act="day" data-v="now">Now</button></div>
    <p class="ap-lbl">Clock format</p>${segBtns('hour', st.hour || 'auto', [['auto', 'Auto'], ['12', '12-hour'], ['24', '24-hour']])}
    ${fS('sep', 'Timestamp separator', st.sep || ':', [[':', 'Colon: 09:41'], ['.', 'Dot: 09.41'], ['h', 'Letter: 09h41']])}
    <p class="hint">Changes message timestamps. The phone clock stays the same.</p>
    ${fC('autoStep', 'Auto-step message times (new messages +1 min)', st.autoStep)}
    <button type="button" class="btn btn-sm btn-block" data-act="retime">↻ Rebuild the message timeline</button>
    <p class="hint">Rewrites every message time from the start time, one minute apart.</p>
    ${fT('clock', 'Status-bar clock', st.clock, '9:41')}
    <div class="ap-rangeh"><span>Battery</span><b data-ui="batv">${st.battery}%</b></div>
    <input type="range" class="ap-range" min="1" max="100" data-k="battery" data-num value="${st.battery}" aria-label="Battery">
    ${quick('battery', [[100, 'Full'], [18, 'Low'], [5, 'Critical']])}
    ${fS('network', 'Network type', st.network || 'auto', [['auto', 'Auto'], ['wifi', 'Wi-Fi'], ['5G', '5G'], ['LTE', 'LTE'], ['4G', '4G'], ['3G', '3G'], ['E', 'E (EDGE)'], ['none', 'No service']])}
    <div class="ap-rangeh"><span>Network power</span><b data-ui="sigv">${st.signal}%</b></div>
    <input type="range" class="ap-range" min="0" max="100" data-k="signal" data-num value="${st.signal}" aria-label="Network power">
    ${quick('signal', [[100, 'Full'], [40, 'Weak'], [0, 'No signal']])}
    ${fC('dualSim', 'Dual SIM (two signal bars)', !!st.dualSim, true)}
    ${st.dualSim ? `<div class="ap-rangeh"><span>SIM 2 network power</span><b data-ui="sig2v">${st.signal2 ?? 75}%</b></div>
    <input type="range" class="ap-range" min="0" max="100" data-k="signal2" data-num value="${st.signal2 ?? 75}" aria-label="SIM 2 network power">
    ${quick('signal2', [[100, 'Full'], [40, 'Weak'], [0, 'No signal']])}` : ''}`;
}
function vidControls() {
  const V = st.video, A = AU(st);
  const vol = (k, label, on, v, test) => `<div class="vc-snd ${on ? '' : 'off'}"><label class="ap-tog"><span>${label}</span><input type="checkbox" data-k="video.audio.${k}" ${on ? 'checked' : ''}><i aria-hidden="true"></i></label><div class="vc-vol"><input type="range" min="0" max="100" data-k="video.audio.${k}Vol" data-num value="${v}" aria-label="${label} volume"><span>${v}%</span><button type="button" class="ap-ico" data-act="au-test" data-k="${test}" title="Preview sound" aria-label="Preview ${label}">${ICONS.play}</button></div></div>`;
  return `<div class="vc-acts"><button type="button" class="btn btn-primary" data-act="play">${ui.playing ? 'Pause' : 'Play'}</button><button type="button" class="btn" data-act="vid-end">Show end result</button><button type="button" class="btn" data-act="vid-restart">Restart from beginning</button><button type="button" class="btn" data-act="vid-full">Full screen</button></div>
    <p class="ap-lbl">Timing</p>
    ${tog('video.typing', 'Show typing indicator', V.typing)}${tog('video.calls', 'Play call screens', V.calls !== false)}${tog('video.typeMine', 'Type my messages in the input bar', V.typeMine)}
    <p class="ap-sub">Pause before typing</p>${segBtns('video.pause', V.pause || 'natural', [['instant', 'Instant'], ['quick', 'Quick'], ['natural', 'Natural'], ['deliberate', 'Deliberate'], ['custom', 'Custom']])}
    ${V.pause === 'custom' ? `<label class="f f-inline"><span>Pause (ms)</span><input type="number" min="0" max="10000" step="100" data-k="video.pauseMs" data-num value="${+V.pauseMs || 0}"></label>` : ''}
    <p class="ap-sub">Typing speed</p>${segBtns('video.speed', V.speed, [['0.5', '0.5×'], ['0.75', '0.75×'], ['1', '1×'], ['2', '2×']], true)}
    <p class="ap-lbl">Audio settings</p>
    <div class="vc-master"><label class="ap-tog"><span>Sound</span><input type="checkbox" data-k="video.audio.on" ${A.on ? 'checked' : ''}><i aria-hidden="true"></i></label><div class="vc-vol"><input type="range" min="0" max="100" data-k="video.audio.vol" data-num value="${A.vol}" aria-label="Master volume"><span>${A.vol}%</span></div></div>
    ${segBtns('video.audio.profile', A.profile, [['auto', 'Match app'], ['balanced', 'Balanced'], ['pop', 'Pop'], ['glass', 'Glass'], ['soft', 'Soft'], ['chime', 'Chime'], ['subtle', 'Subtle'], ['punchy', 'Punchy']])}<p class="hint">All sounds are made in your browser. “Match app” picks a style that suits this chat app; none are the apps’ own sounds. Call screens get a ringtone.</p>
    ${vol('click', 'Typing clicks', A.click, A.clickVol, 'click')}${vol('sent', 'Sent sound', A.sent, A.sentVol, 'sent')}${vol('recv', 'Received sound', A.recv, A.recvVol, 'recv')}
    ${videoExtras()}
    <p class="hint">Sounds play in the preview and are mixed into the exported video. Length ≈ ${Math.round(timeline(st).total / 1000)} s.</p>
    <button type="button" class="link" data-view="export">More export settings →</button>`;
}
function renderPrev() {
  const v = root.querySelector('.ap-vid');
  if (v && !v.hidden) { const sc = v.querySelector('.ap-prevbody')?.scrollTop || 0; v.innerHTML = `<div class="ap-prevhead"><i>${ICONS.film}</i><div><b>Video</b><small>Playback, timing and sound</small></div><button type="button" data-act="prev-close" aria-label="Close video settings">${ICONS.x}</button></div><div class="ap-prevbody">${vidControls()}</div>`; v.querySelector('.ap-prevbody').scrollTop = sc; }
  const p = root.querySelector('.ap-prev:not(.ap-vid)'); if (!p || p.hidden) return;
  const sc = p.querySelector('.ap-prevbody')?.scrollTop || 0;
  p.innerHTML = `<div class="ap-prevhead"><i>${ICONS.device}</i><div><b>Preview</b><small>Size, appearance, and platform</small></div><button type="button" data-act="prev-close" aria-label="Close preview settings">${ICONS.x}</button></div><div class="ap-prevbody">${previewControls()}</div>`;
  p.querySelector('.ap-prevbody').scrollTop = sc;
}
function panelProjects() {
  const projects = LS.get('cs_projects', []);
  return `<div class="ap-pad"><h3>Projects</h3><p class="hint">Saved in this browser. Open one in a new tab, back up as JSON or export them all as PNGs.</p>
    <div class="row2"><label class="f"><span>Save current as</span><input type="text" data-ui="pname" placeholder="${esc(docs[active].name || docName(st))}"></label><button type="button" class="btn btn-sm btn-primary self-end" data-act="proj-save">Save</button></div>
    <ul class="projects">${projects.map((p, k) => `<li><strong>${esc(p.name)}</strong><small>${LABELS[p.state.platform] || ''} · ${new Date(p.saved).toLocaleDateString()}</small><span><button type="button" class="link" data-act="proj-load" data-k="${k}">Open</button><button type="button" class="link" data-act="proj-json" data-k="${k}">JSON</button><button type="button" class="link danger" data-act="proj-del" data-k="${k}">Delete</button></span></li>`).join('') || '<li class="hint">No saved projects yet.</li>'}</ul>
    <div class="add-row">${projects.length ? '<button type="button" class="btn btn-sm btn-primary" data-act="zip-all">All projects as PNG ZIP</button>' : ''}<label class="btn btn-sm">Import JSON<input type="file" accept="application/json,.json" data-import="1" hidden></label><button type="button" class="btn btn-sm" data-act="cur-json">Export current JSON</button></div></div>`;
}
function panelGallery() {
  const T = TEMPLATES();
  return `<div class="ap-pad"><h3>Gallery</h3><p class="hint">Start from a template — it opens in a new tab in the ${LABELS[isPost(st) ? 'whatsapp' : st.platform]} style.</p><input type="search" data-ui="tplq" placeholder="Search templates" aria-label="Search templates">
    <div class="ap-gal">${T.map((t, i) => `<button type="button" class="ap-tpl" data-act="tpl" data-k="${i}" data-q="${esc((t.name + ' ' + tplKind(t, i)).toLowerCase())}"><canvas data-tpl="${i}" aria-hidden="true"></canvas><span>${esc(t.name)}</span><small>${tplKind(t, i)}</small></button>`).join('')}</div><p class="hint tpl-none" hidden>No templates match.</p></div>`;
}
const TPLC = new Map();
function drawThumbs() {
  const T = TEMPLATES(), plat = isPost(st) ? 'whatsapp' : st.platform;
  root.querySelectorAll('canvas[data-tpl]').forEach((cv) => {
    const i = +cv.dataset.tpl, key = [plat, i, T[i]?.name, st.dark ? 1 : 0, st.title, (st.avatar || '').length, (st.avatar || '').slice(-24)].join('|');
    if (cv.dataset.tk === key) return;
    const c = TPLC.get(key);
    if (c) { cv.width = c.width; cv.height = c.height; cv.getContext('2d').drawImage(c, 0, 0); cv.dataset.tk = key; return; }
    const s = merge({ ...defaultState(plat), ...T[i].make(), dark: st.dark, title: st.title, avatar: st.avatar }, plat);
    renderTo(cv, s, 0.4, { device: true }); cv.dataset.tk = key;
    const k = document.createElement('canvas'); k.width = cv.width; k.height = cv.height; k.getContext('2d').drawImage(cv, 0, 0);
    if (TPLC.size > 120) TPLC.delete(TPLC.keys().next().value); TPLC.set(key, k);
  });
}
function panelLib() {
  const chars = LS.get('cs_chars', []), stickers = LS.get('cs_stickers', []);
  return `<div class="ap-pad"><h3>Library</h3>
    <div class="sec"><h3>Characters <small>(${chars.length}/100)</small></h3><p class="hint">Reusable contacts with name, status and photo.</p>
    <div class="chips">${chars.map((c, k) => `<span class="chip"><button type="button" data-act="char-apply" data-k="${k}">${c.avatar ? `<img src="${c.avatar}" alt="">` : ''}${esc(c.name)}</button><button type="button" class="x" data-act="char-del" data-k="${k}" aria-label="Delete">✕</button></span>`).join('') || '<span class="hint">No characters yet.</span>'}</div>
    <button type="button" class="btn btn-sm" data-act="char-save">+ Save current contact</button></div>
    <div class="sec"><h3>Stickers</h3><div class="chips">${stickers.map((src, k) => `<span class="chip chip-st"><button type="button" data-act="sticker-add" data-k="${k}" title="Add to chat"><img src="${src}" alt=""></button><button type="button" class="x" data-act="sticker-del" data-k="${k}" aria-label="Delete">✕</button></span>`).join('') || '<span class="hint">Upload PNG stickers to reuse them.</span>'}</div>
    ${fF('data-stickerlib="1"', 'Upload sticker', false)}</div></div>`;
}
function panelExport() {
  const post = isPost(st);
  return `<div class="ap-pad"><h3>Export</h3>
    <div class="sec"><h3>Image (PNG)</h3>
      <label class="f"><span>Size</span><select data-ui="scale">${[[1, '1× (390px)'], [2, '2× HD'], [3, '3× Full HD'], [4, '4× Ultra']].map(([v, l]) => `<option value="${v}" ${ui.scale === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
      ${post ? '' : fC('longShot', 'Long screenshot (whole conversation)', st.longShot)}
      <div class="add-row"><button type="button" class="btn btn-sm btn-primary" data-act="png">Download PNG</button><button type="button" class="btn btn-sm" data-act="copy">Copy image</button>${post && (st.post.images || []).length > 1 ? '<button type="button" class="btn btn-sm" data-act="slides-zip">All slides (ZIP)</button>' : ''}</div>
    </div>
    ${post ? '' : panelVideo()}
    ${batchSec()}
    <p class="ent-note" role="note"><strong>For entertainment purposes only.</strong> Your export is a fictional mockup. Don't present it as a real conversation or use it to mislead, impersonate, harass or defraud anyone. <a href="/acceptable-use/" target="_blank" rel="noopener">Acceptable use</a></p>
    <div class="sec"><h3>Share</h3><p class="hint">Creates a link that opens this document in the studio. Large photos are left out to keep links short.</p><button type="button" class="btn btn-sm" data-act="share">Copy share link</button></div></div>`;
}

/* docs */
function switchDoc(i, save = true) {
  stopPlay(); if (save) docs[active].state = st;
  active = i; st = merge(docs[i].state, docs[i].state?.platform || 'whatsapp');
  st.colors = st.colors || { out: '', outText: '', in: '', inText: '' };
  hist = []; hidx = -1; ui.openMsg = null;
  appRenderAll(); schedule();
}
function newDoc(state, name = '') { docs[active].state = st; docs.push({ id: uid(), name, state }); ui.view = 'editor'; switchDoc(docs.length - 1, false); }
function closeDoc(i) {
  if (docs.length < 2) return;
  if (!confirm(`Close “${docTitle(i === active ? { ...docs[i], state: st } : docs[i])}”? Save it to Projects first if you want to keep it.`)) return;
  docs[active].state = st; docs.splice(i, 1);
  if (i < active) active--; else if (i === active) active = Math.min(i, docs.length - 1);
  switchDoc(active, false);
}
/* share links */
async function packState(s) {
  const stream = new Blob([JSON.stringify(s)]).stream().pipeThrough(new CompressionStream('deflate-raw'));
  const u = new Uint8Array(await new Response(stream).arrayBuffer());
  let bin = ''; for (let i = 0; i < u.length; i += 0x8000) bin += String.fromCharCode(...u.subarray(i, i + 0x8000));
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
async function unpackState(str) {
  const bin = atob(str.replace(/-/g, '+').replace(/_/g, '/'));
  const stream = new Blob([Uint8Array.from(bin, (c) => c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
  return JSON.parse(await new Response(stream).text());
}
async function shareLink(preview = false) {
  try {
    let dropped = false;
    const copy = JSON.parse(JSON.stringify(st), (key, v) => { if (typeof v === 'string' && v.startsWith('data:') && v.length > 40000) { dropped = true; return ''; } return v; });
    const link = `${location.origin}${APP ? location.pathname : '/app/'}#${preview ? 'p' : 's'}=${await packState(copy)}`;
    if (preview) window.open(link, '_blank', 'noopener');
    await navigator.clipboard.writeText(link);
    toast(`${preview ? 'Preview link copied and opened' : 'Share link copied'}${dropped ? ' (large photos left out)' : ''}`);
  } catch { toast('Could not copy a link in this browser'); }
}
function togglePop() {
  const p = root.querySelector('.ap-pop');
  if (!p.hidden) { p.hidden = true; return; }
  p.hidden = false;
  p.innerHTML = `<h3>Version history</h3><ol>${hist.map((h, i) => `<li><button type="button" data-act="hist-go" data-k="${i}" class="${i === hidx ? 'on' : ''}">${new Date(h.at).toLocaleTimeString()}${i === hidx ? ' · current' : ''}</button></li>`).reverse().join('') || '<li class="hint">No changes yet.</li>'}</ol><p class="hint">Kept for this session. Save to Projects to keep a version.</p>`;
}
/* composing */
function addFromCompose(type = 'text', extra = {}, other = false) {
  const ta = root.querySelector('[data-ui="compose"]');
  const text = ta ? ta.value : '';
  if ((type === 'text' || (type === 'sticker' && !extra.img)) && !text.trim()) return false;
  let side = ui.sendAs;
  if (other) side = side === 'me' ? (st.group ? st.people[0]?.id : 'them') : 'me';
  const from = side === 'me' ? 'me' : 'them';
  const pid = st.group && from === 'them' ? side : st.people[0]?.id;
  const lastT = [...st.messages].reverse().find((m) => m.type !== 'date')?.time || st.clock || '9:41';
  st.chatScroll = 0;
  st.messages.push(mkMsg({ from, pid, type, text: type === 'sticker' && extra.img ? '' : text, time: st.autoStep ? addMin(lastT, 1) : lastT, status: 'read', replyTo: ui.replyTo || '', viewOnce: type === 'image' && !!ui.viewOnce, ...extra }));
  ui.replyTo = null;
  if (ta) ta.value = '';
  return true;
}
async function composeFile(t, file) {
  const kind = t.dataset.composefile;
  const img = await readImage(file, kind === 'sticker' ? 400 : 1080, kind === 'sticker');
  if (kind === 'sticker') { const lib = LS.get('cs_stickers', []); if (!lib.includes(img)) { lib.push(img); LS.set('cs_stickers', lib.slice(-40)); } addFromCompose('sticker', { img }); }
  else addFromCompose('image', { img });
}
async function addImageUrl() {
  const inp = root.querySelector('[data-ui="imgurl"]'); if (!inp || !inp.value.trim()) return;
  inp.disabled = true;
  try { const img = await urlToImage(inp.value); addFromCompose('image', { img }); afterAdd(); schedule(); }
  catch { toast(URL_FAIL); inp.disabled = false; inp.focus(); }
}
async function addImageFiles(files) {
  const imgs = [...files].filter((f) => /^image\//.test(f.type)).slice(0, 30);
  if (!imgs.length) return false;
  for (const f of imgs) addFromCompose('image', { img: await readImage(f, 1080) });
  afterAdd(); schedule(); toast(imgs.length > 1 ? `${imgs.length} photos added` : 'Photo added'); return true;
}
function afterAdd() {
  const a = root.querySelector('.ap');
  if (APP && isMobile() && a && (a.classList.contains('m-add') || a.classList.contains('m-edit'))) { // phones: close the sheet and show the chat with the new message
    document.activeElement?.blur?.(); st.chatScroll = 0; renderBody(); mSheet(null); preview(); return;
  }
  renderBody(); const l = root.querySelector('.ap-msgs'); if (l) l.scrollTop = l.scrollHeight; root.querySelector('[data-ui="compose"]')?.focus();
}

/* onboarding: welcome picker, guided tour */
const visibleEl = (sel) => [...root.querySelectorAll(sel)].find((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden'; });
function setMode(k) {
  const cur = modeOf(st);
  if (k !== cur && KINDS.some((x) => x[0] === k)) { ui['last_' + cur] = st.platform; st.platform = ui['last_' + k] || KINDS.find((x) => x[0] === k)[2][0]; }
  stopPlay(); ui.view = 'editor'; appRenderAll(); schedule();
}
function startIntent(k, fromWelcome = false) {
  const mode = { video: 'chat', story: 'chat' }[k] || k;
  setMode(mode);
  if (k === 'video') { setTimeout(() => { const b = visibleEl('[data-act="vid-pop"]'); if (b) appClick(b); toast('Press Play to watch your chat as a video'); }, 250); return; }
  if (k === 'story') { ui.view = 'gallery'; appRenderAll(); if (isMobile()) mSheet('edit'); toast('Pick a story to start from'); return; }
  if (fromWelcome && !LS.get('cs_tour_done', 0)) setTimeout(() => tourStart(), 350);
  else toast({ chat: 'Chat ready — edit anything', post: 'Post ready — edit anything', comments: 'Comments ready — edit anything', aichat: 'Pick a style under Format' }[k] || 'Ready');
}
function welcomeOpen() { mCloseAll(); const w = root.querySelector('.ap-wl'); w.hidden = false; LS.set('cs_welcomed', 1); mPush(); setTimeout(() => w.querySelector('[data-act="wl-pick"]')?.focus(), 50); }
function welcomeClose(fromPop = false) { const w = root.querySelector('.ap-wl'); if (w.hidden) return; w.hidden = true; if (!fromPop && history.state?.msheet && !mAnyOpen()) { popGuard = true; history.back(); } }
function tourSteps() {
  const m = isMobile(), post = isPost(st);
  const S = m ? [
    ['.ap-stage .st-canvas', 'Tap anything to edit it', 'Messages, names, the time, the battery — tap it in the preview and change it right there.'],
    ['.ap-dock [data-k="setup"]', 'Layout', 'The app, contact name and photo, status bar, date, colours and wallpaper.'],
    ['.ap-dock [data-k="chat"]', 'Chat', 'Write the messages and choose who sends each one.'],
    ['.ap-dkplay', 'Play it as a video', 'Watch your chat animate with typing and sounds.'],
    ['.ap-dkexp', 'Download', 'Save a PNG screenshot or an MP4 video. Free, no watermark.'],
  ] : [
    ['.ap-panel .ap-steps', 'Three steps', 'Layout for everything around the chat, then Chat for the messages, then Download.'],
    ['.ap-panel [data-sec="format"]', 'Pick the app and type', 'Chat, post, comments, AI chat and more — in 80+ app styles.'],
    [post ? '.ap-panel .ap-sec:nth-child(2) .ap-sechead' : '.ap-panel .ap-solo', post ? 'Fill in the details' : 'Write your messages', post ? 'Author, text, photo, likes — everything is editable.' : 'Type a message, pick who sends it, and press Enter. Add photos, voice notes and reactions.'],
    ['.ap-stage .st-canvas', 'Live preview', 'Every change shows here instantly.'],
    ['.ap-play .ap-playbtn', 'Play it as a video', 'Watch it animate with typing and sounds. Timing lives under the film icon.'],
    ['.ap-export', 'Download', 'Save a PNG screenshot or export an MP4 video. Free, no watermark.'],
  ];
  return S.filter(([sel]) => visibleEl(sel));
}
function tourStart() {
  welcomeClose(); mCloseAll();
  if (isMobile()) { LS.set('cs_qe_tip', 1); const t = root.querySelector('.ap-qetip'); if (t) t.hidden = true; }
  ui.tour = { i: 0, steps: tourSteps() };
  if (!ui.tour.steps.length) { ui.tour = null; return; }
  root.querySelector('.ap-tour').hidden = false; mPush(); tourShow();
}
function tourEnd(fromPop = false) {
  if (!ui.tour) return; ui.tour = null; LS.set('cs_tour_done', 1);
  root.querySelector('.ap-tour').hidden = true;
  if (!fromPop && history.state?.msheet && !mAnyOpen()) { popGuard = true; history.back(); }
}
function tourShow() {
  const T = ui.tour; if (!T) return;
  const [sel, h, p] = T.steps[T.i], el = visibleEl(sel); if (!el) { tourEnd(); return; }
  const r = el.getBoundingClientRect(), pad = 6, vw = window.innerWidth, vh = window.innerHeight;
  const spot = root.querySelector('.tour-spot'), tip = root.querySelector('.tour-tip');
  Object.assign(spot.style, { left: r.left - pad + 'px', top: r.top - pad + 'px', width: r.width + pad * 2 + 'px', height: r.height + pad * 2 + 'px' });
  const last = T.i === T.steps.length - 1;
  tip.innerHTML = '<div class="tt-top"><span class="tt-n">' + (T.i + 1) + ' of ' + T.steps.length + '</span><button type="button" class="link" data-act="tour-end">Skip</button></div><h3>' + h + '</h3><p>' + p + '</p>'
    + '<div class="tt-foot"><span class="tt-dots">' + T.steps.map((_, i) => '<i class="' + (i === T.i ? 'on' : '') + '"></i>').join('') + '</span>' + (T.i ? '<button type="button" class="btn" data-act="tour-prev">Back</button>' : '') + '<button type="button" class="btn btn-primary" data-act="' + (last ? 'tour-end' : 'tour-next') + '">' + (last ? 'Start creating' : 'Next') + '</button></div>';
  tip.style.left = tip.style.top = tip.style.bottom = '';
  const tw = Math.min(340, vw - 24); tip.style.width = tw + 'px';
  const th = tip.offsetHeight, big = r.height > vh * 0.45;
  let top;
  if (big) top = Math.min(vh - th - 16, Math.max(16, r.top + r.height * 0.55));
  else if (r.bottom + 14 + th < vh - 8) top = r.bottom + 14;
  else top = Math.max(8, r.top - 14 - th);
  let left = isMobile() ? (vw - tw) / 2 : Math.min(vw - tw - 12, Math.max(12, r.left + r.width / 2 - tw / 2));
  if (!isMobile() && r.right + 16 + tw < vw && r.height > 200) { left = r.right + 16; top = Math.max(16, Math.min(vh - th - 16, r.top + 20)); }
  tip.style.left = left + 'px'; tip.style.top = top + 'px';
  tip.querySelector('.btn-primary')?.focus({ preventScroll: true });
}
/* phone layout: full-screen preview, bottom dock, bottom sheets */
const isMobile = () => matchMedia('(max-width: 980px)').matches;
let popGuard = false;
function mPush() { if (!history.state?.msheet) history.pushState({ msheet: 1 }, ''); }
function mAnyOpen() { const a = root.querySelector('.ap'); return !!ui.qe || !!ui.tour || !root.querySelector('.ap-wl')?.hidden || a.classList.contains('m-edit') || a.classList.contains('m-add') || [...root.querySelectorAll('.ap-prev,.ap-msheet,.ap-pop')].some((x) => !x.hidden); }
function mScrim() { const sc = root.querySelector('.ap-scrim'); if (sc) sc.hidden = !(isMobile() && mAnyOpen()); document.documentElement.classList.toggle('m-lock', isMobile() && mAnyOpen()); }
function mSheet(mode, keepHistory = false) {
  const a = root.querySelector('.ap');
  a.classList.toggle('m-edit', mode === 'edit'); a.classList.toggle('m-add', mode === 'add');
  const t = root.querySelector('[data-ui="shtitle"]'); if (t) t.textContent = mode === 'add' ? 'New message' : { projects: 'Projects', gallery: 'Gallery', library: 'Library', export: 'Download' }[ui.view] || { setup: 'Layout', chat: midLabel() }[ui.step] || 'Editor';
  if (mode) { root.querySelectorAll('.ap-prev').forEach((x) => (x.hidden = true)); root.querySelectorAll('[data-act="prev-pop"],[data-act="vid-pop"]').forEach((x) => x.classList.remove('on')); mPush(); root.querySelector('.ap-panel').scrollTop = 0; }
  else if (!keepHistory && history.state?.msheet && !mAnyOpen()) { popGuard = true; history.back(); }
  mScrim();
}
function mCloseMenus() { root.querySelectorAll('.ap-msheet').forEach((x) => (x.hidden = true)); }
function mOpen(sel) { mCloseMenus(); root.querySelector(sel).hidden = false; mPush(); mScrim(); }
function mCloseAll(fromPop = false) {
  if (ui.tour) { tourEnd(fromPop); return; }
  if (!root.querySelector('.ap-wl')?.hidden) { welcomeClose(fromPop); return; }
  if (ui.qe) { qeClose('cancel'); return; }
  const a = root.querySelector('.ap'); a.classList.remove('m-edit', 'm-add');
  mCloseMenus(); root.querySelectorAll('.ap-prev,.ap-pop,.ap-lang').forEach((x) => (x.hidden = true));
  root.querySelectorAll('[data-act="prev-pop"],[data-act="vid-pop"]').forEach((x) => x.classList.remove('on'));
  if (!fromPop && history.state?.msheet) { popGuard = true; history.back(); }
  mScrim();
}
function syncDock() {
  const d = root.querySelector('.ap-dkplay'); if (!d) return;
  d.innerHTML = ui.playing ? '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M6 5.5v13l9-6.5zM16.5 5h2.5v14h-2.5z"/></svg>' : ICONS.play; d.setAttribute('aria-label', ui.playing ? 'Jump to end frame' : 'Play preview'); d.classList.toggle('on', !!ui.playing);
}
/* tap-to-edit on the phone preview */
const QE_REACTS = ['❤️', '😂', '👍', '😮', '😢', '🙏', '🔥', '🎉'];
const qeMsg = () => st.messages.find((m) => m.id === ui.qe?.id);
function qeOpen(hit) {
  if (ui.playing) stopPlay();
  ui.qe = { kind: hit.kind, id: hit.id, snap: JSON.stringify(st), confirm: false };
  if (hit.kind === 'compose') Object.assign(ui.qe, { draft: '', side: ui.sendAs === 'me' || !ui.sendAs ? 'me' : ui.sendAs });
  LS.set('cs_qe_tip', 1); const tip = root.querySelector('.ap-qetip'); if (tip) tip.hidden = true;
  qeRender(); mPush(); mScrim(); qePlace(); requestAnimationFrame(qePlace);
}
function qeClose(mode) {
  if (!ui.qe) return;
  if (mode === 'cancel' && ui.qe.kind !== 'compose') { const o = JSON.parse(ui.qe.snap); Object.keys(st).forEach((k) => delete st[k]); Object.assign(st, o); }
  ui.qe = null;
  { const cv = root.querySelector('.st-canvas'); if (cv) cv.style.transform = ''; }
  root.querySelector('.ap-qe').hidden = true; root.querySelector('.ap-qespot').hidden = true;
  renderBody(); schedule(); mScrim();
  if (history.state?.msheet && !mAnyOpen()) { popGuard = true; history.back(); }
}
function qeHitRect() {
  const cv = root.querySelector('.st-canvas'), r = cv.getBoundingClientRect(), k = r.width / cv.width;
  const hit = (cv._hits || []).filter((h) => h.kind === ui.qe.kind && String(h.id) === String(ui.qe.id)).pop();
  return hit ? { left: r.left + hit.x * k, top: r.top + hit.y * k, width: hit.w * k, height: hit.h * k } : null;
}
/* on-screen keyboard: the visual viewport shrinks well below the page height while a text field has focus */
let KB_FULL = window.innerHeight;
function kbState() {
  const vv = window.visualViewport, el = document.activeElement;
  const typing = !!el && /^(INPUT|TEXTAREA)$/.test(el.tagName) && !/^(checkbox|radio|range|color|file|button)$/.test(el.type);
  if (!typing) KB_FULL = Math.max(KB_FULL, window.innerHeight);
  if (!vv) return { open: false, top: 0, h: window.innerHeight };
  return { open: typing && vv.height < KB_FULL * 0.8, top: vv.offsetTop, h: vv.height };
}
/* draw a live crop of the phone, centred on a hit box, into a small canvas */
function peekDraw(pc, cssW, cssH, hit) {
  const d = window.devicePixelRatio || 1; pc.width = Math.round(cssW * d); pc.height = Math.round(cssH * d);
  const g = pc.getContext('2d'), sw = canvas.width, sh = Math.min(canvas.height, cssH * sw / cssW);
  const cy = hit ? hit.y + hit.h / 2 : canvas.height, sy = clamp(cy - sh / 2, 0, canvas.height - sh);
  g.clearRect(0, 0, pc.width, pc.height); g.drawImage(canvas, 0, sy, sw, sh, 0, 0, pc.width, sh * pc.width / sw);
}
function qePlace() {
  if (!ui.qe) return;
  const card = root.querySelector('.ap-qe'), spot = root.querySelector('.ap-qespot'), cv = root.querySelector('.st-canvas');
  if (!isMobile()) {
    /* desktop: a popover beside the item, with the item outlined */
    card.classList.remove('kb'); card.querySelector('.qe-peek')?.remove(); cv.style.transform = ''; ui.qe.shift = 0;
    const r = qeHitRect(), cr = cv.getBoundingClientRect(), w = 380, M = 16, ih = window.innerHeight;
    card.style.setProperty('width', w + 'px', 'important');
    card.style.setProperty('left', clamp(cr.left + cr.width / 2 - w / 2, M, window.innerWidth - w - M) + 'px', 'important');
    card.style.setProperty('right', 'auto', 'important'); card.style.setProperty('bottom', 'auto', 'important');
    const below = r ? ih - (r.top + r.height) - M - 12 : ih, above = r ? r.top - M - 12 : 0, up = !!r && above > below;
    const maxH = Math.max(240, Math.min(560, up ? above : below)); card.style.maxHeight = maxH + 'px';
    const ch = Math.min(card.offsetHeight, maxH), top = !r ? (ih - ch) / 2 : up ? r.top - 12 - ch : r.top + r.height + 12;
    card.style.setProperty('top', clamp(top, M, ih - ch - M) + 'px', 'important');
    if (r) { Object.assign(spot.style, { left: r.left - 4 + 'px', top: r.top - 4 + 'px', width: r.width + 8 + 'px', height: r.height + 8 + 'px' }); spot.hidden = false; } else spot.hidden = true;
    return;
  }
  ['width', 'left', 'right'].forEach((p) => card.style.removeProperty(p));
  const K = kbState();
  if (K.open) {
    /* keyboard up: pin the card to the visible area and show the bubble live inside it */
    card.classList.add('kb'); spot.hidden = true; cv.style.transform = ''; ui.qe.shift = 0;
    const hit = (cv._hits || []).filter((h) => h.kind === ui.qe.kind && String(h.id) === String(ui.qe.id)).pop();
    let pk = card.querySelector('.qe-peek');
    if (hit) {
      if (!pk) { pk = document.createElement('div'); pk.className = 'qe-peek'; pk.setAttribute('aria-hidden', 'true'); pk.innerHTML = '<canvas></canvas>'; card.prepend(pk); }
      const pw = Math.max(200, card.clientWidth - 24), k = pw / cv.width, ph = Math.round(clamp(hit.h * k + 20, 56, Math.min(150, K.h * 0.28)));
      pk.style.height = ph + 'px'; peekDraw(pk.firstChild, pw, ph, hit);
    } else pk?.remove();
    card.style.maxHeight = Math.round(K.h - 10) + 'px';
    card.style.setProperty('bottom', 'auto', 'important');
    card.style.setProperty('top', Math.round(K.top + K.h - Math.min(card.offsetHeight, K.h - 10)) + 'px', 'important');
    return;
  }
  card.querySelector('.qe-peek')?.remove(); card.style.removeProperty('top');
  const vv = window.visualViewport, vh = vv ? vv.height : window.innerHeight;
  const kb = vv ? Math.max(0, window.innerHeight - vv.height - vv.offsetTop) : 0;
  card.style.setProperty('bottom', kb + 'px');
  const r = qeHitRect(), vTop = vv ? vv.offsetTop : 0;
  /* with the keyboard up, the sheet shrinks so the bubble being edited stays in view above it */
  const room = kb && r ? vh - Math.min(r.height, vh * 0.3) - 66 : 0;
  card.classList.toggle('kb', !!kb);
  card.style.maxHeight = Math.round(kb ? Math.max(170, Math.min(room, vh * 0.92)) : Math.max(280, Math.min(vh - 84, vh * 0.72))) + 'px';
  if (!r) { spot.hidden = true; cv.style.transform = ''; ui.qe.shift = 0; return; }
  const cur = (() => { const t = getComputedStyle(cv).transform; return t && t !== 'none' ? new DOMMatrix(t).m42 : 0; })();
  const base = r.top - cur, sheetTop = window.innerHeight - kb - card.offsetHeight;
  let shift = 0;
  const want = sheetTop - 16;
  if (base + r.height > want) shift = want - (base + r.height);
  const minTop = kb ? vTop + 46 : 64;
  if (base + shift < minTop) shift = minTop - base;
  shift = Math.min(0, Math.round(shift));
  ui.qe.shift = shift;
  cv.style.transform = shift ? 'translateY(' + shift + 'px)' : '';
  Object.assign(spot.style, { left: r.left - 4 + 'px', top: base + shift - 4 + 'px', width: r.width + 8 + 'px', height: r.height + 8 + 'px' });
  spot.hidden = false;
}
function qeSeg(field, opts, cur) { return '<div class="ap-seg">' + opts.map(([v, l]) => '<button type="button" data-act="qe-set" data-f="' + field + '" data-v="' + esc(v) + '" class="' + (String(cur) === String(v) ? 'on' : '') + '">' + l + '</button>').join('') + '</div>'; }
function qeField(label, inner) { return '<label class="qe-f"><span>' + label + '</span>' + inner + '</label>'; }
function qeRender() {
  const q = ui.qe, card = root.querySelector('.ap-qe'); if (!q) return;
  let icon = ICONS.chat, title = 'Edit message', body = '', del = '', more = true;
  let saveAct = 'qe-save', saveLabel = 'Save';
  if (q.kind === 'compose') {
    icon = q.replyTo ? ICONS.reply : ICONS.chat; title = q.replyTo ? 'Reply' : 'New message'; more = false; saveAct = 'qe-add'; saveLabel = q.replyTo ? 'Add reply' : 'Add message';
    const opts = st.group ? [...st.people.map((p) => [p.id, p.name]), ['me', st.meName || 'You']] : [['them', st.title || 'Them'], ['me', st.meName || 'You']];
    body = '<div class="qe-f"><span>Sent by</span>' + qeSeg('side', opts, q.side === 'me' ? 'me' : st.group ? q.side : 'them') + '</div>'
      + (q.replyTo && quoteOf(st, q.replyTo) ? (() => { const rq = quoteOf(st, q.replyTo); return '<div class="ap-replybar qe-rbar">' + ICONS.reply + '<div><b>Replying to ' + esc(rq.name) + '</b><span>' + esc(rq.snip) + '</span></div><button type="button" data-act="qe-reply-clear" aria-label="Cancel reply">' + ICONS.x + '</button></div>'; })() : '')
      + qeField('Message', '<textarea data-qe="draft" rows="2" placeholder="' + (q.replyTo ? 'Type your reply…' : 'Type a message…') + '" enterkeyhint="send">' + esc(q.draft || '') + '</textarea>')
      + '<p class="qe-hint">Press Enter to add it. It shows in the typing bar while you write.</p>';
  } else if (q.kind === 'status') {
    const qeBars = (f, cur, lbl) => '<div class="qe-f"><span>' + lbl + '</span><div class="qe-bars">' + [0, 1, 2, 3, 4].map((n) => '<button type="button" data-act="qe-set" data-f="' + f + '" data-v="' + n * 25 + '" class="' + (cur === n ? 'on' : '') + '" aria-label="' + n + ' bars"><i>' + [1, 2, 3, 4].map((k) => '<em class="' + (k <= n ? 'lit' : '') + '" style="height:' + (k * 4 + 2) + 'px"></em>').join('') + '</i><small>' + (n === 0 ? 'None' : n === 4 ? 'Full' : n) + '</small></button>').join('') + '</div></div>';
    const part = q.id, b = clamp(+st.battery || 0, 0, 100), sig = clamp(st.signal == null ? 100 : +st.signal, 0, 100), bars = sig <= 0 ? 0 : Math.max(1, Math.ceil(sig / 25));
    icon = ICONS[part === 'time' ? 'clock' : 'signal'] || ICONS.clock; title = { time: 'Edit time', signal: 'Edit network', battery: 'Edit battery' }[part] || 'Status bar';
    const secTime = '<div class="qe-sec' + (part === 'time' ? ' on' : '') + '">' + qeField('Time', '<input type="text" data-qe="clock" value="' + esc(st.clock || '9:41') + '" placeholder="9:41" inputmode="text">')
      + '<div class="qe-chips"><button type="button" data-act="qe-now">Now</button>' + ['9:41', '12:00', '23:59', '3:14'].map((t) => '<button type="button" data-act="qe-set" data-f="clock" data-v="' + t + '" class="' + (st.clock === t ? 'on' : '') + '">' + t + '</button>').join('') + '</div></div>';
    const secNet = '<div class="qe-sec' + (part === 'signal' ? ' on' : '') + '"><div class="qe-f"><span>Network</span><div class="qe-chips">' + [['auto', 'Wi-Fi'], ['5G', '5G'], ['LTE', 'LTE'], ['4G', '4G'], ['3G', '3G'], ['E', 'E'], ['none', 'No service']].map(([v, l]) => '<button type="button" data-act="qe-set" data-f="network" data-v="' + v + '" class="' + ((st.network || 'auto') === v || (v === 'auto' && st.network === 'wifi') ? 'on' : '') + '">' + l + '</button>').join('') + '</div></div>'
      + '<div class="qe-f"><span>SIM</span><div class="qe-chips">' + [['', 'Single SIM'], ['1', 'Dual SIM']].map(([v, l]) => '<button type="button" data-act="qe-set" data-f="dualSim" data-v="' + v + '" class="' + (!!st.dualSim === !!v ? 'on' : '') + '">' + l + '</button>').join('') + '</div></div>'
      + qeBars('signal', bars, st.dualSim ? 'SIM 1 signal' : 'Signal strength') + (st.dualSim ? qeBars('signal2', sigBars(st.signal2 ?? 75), 'SIM 2 signal') : '') + '</div>';
    const secBat = '<div class="qe-sec' + (part === 'battery' ? ' on' : '') + '"><div class="qe-f"><span>Battery <b class="qe-batv" data-ui="qebat">' + Math.round(b) + '%</b></span><div class="qe-bat"><i class="' + (b <= 20 ? 'low' : '') + '" style="width:' + b + '%"></i></div>'
      + '<input type="range" min="1" max="100" data-qe="battery" value="' + Math.round(b) + '" aria-label="Battery level"></div>'
      + '<div class="qe-chips">' + [[100, 'Full'], [50, 'Half'], [18, 'Low'], [5, 'Critical']].map(([v, l]) => '<button type="button" data-act="qe-set" data-f="battery" data-v="' + v + '" class="' + (Math.round(b) === v ? 'on' : '') + '">' + l + ' · ' + v + '%</button>').join('') + '</div></div>';
    const order = part === 'battery' ? [secBat, secTime, secNet] : part === 'signal' ? [secNet, secTime, secBat] : [secTime, secNet, secBat];
    body = order.join('') + '<button type="button" class="link qe-hide" data-act="qe-hidesb">Hide status bar</button>';
  } else if (q.kind === 'contact') {
    icon = ICONS.library; title = st.group ? 'Edit group' : 'Edit contact'; del = '';
    body = qeField(st.group ? 'Group name' : 'Name', '<input type="text" data-qe="title" value="' + esc(st.title) + '">')
      + qeField('Status', '<input type="text" data-qe="subtitle" value="' + esc(st.subtitle) + '" placeholder="online, last seen…">' + (st.group ? '' : statusChips()))
      + '<div class="qe-row"><span class="qe-av">' + (st.avatar ? '<img src="' + st.avatar + '" alt="">' : esc((st.title || '?')[0])) + '</span><label class="btn btn-sm">' + ICONS.image + ' Replace photo<input type="file" accept="image/*" data-qe="avatar" hidden></label>' + (st.avatar ? '<button type="button" class="link" data-act="qe-set" data-f="avatar" data-v="">Remove</button>' : '') + '</div>';
  } else if (q.kind === 'unread') {
    icon = ICONS.inbox || ICONS.chat; title = 'Unread messages'; more = true;
    body = '<div class="qe-step"><button type="button" class="btn" data-act="qe-unread" data-d="-1">−</button><input type="number" min="0" max="999" data-qe="unread" value="' + (+st.unread || 0) + '"><button type="button" class="btn" data-act="qe-unread" data-d="1">+</button></div>';
  } else if (q.kind === 'date') {
    const m = qeMsg(); if (!m) return qeClose();
    icon = ICONS.cal; title = 'Edit date'; del = 'Delete date';
    body = qeField('Date label', '<input type="text" data-qe="text" value="' + esc(m.text || 'Today') + '">')
      + '<div class="qe-chips">' + ['Today', 'Yesterday', 'Monday', 'Saturday'].map((d) => '<button type="button" data-act="qe-set" data-f="text" data-v="' + d + '" class="' + (m.text === d ? 'on' : '') + '">' + d + '</button>').join('') + '</div>';
  } else {
    const m = qeMsg(); if (!m) return qeClose();
    const kindName = { text: 'message', image: 'photo', sticker: 'sticker', voice: 'voice note' }[m.type] || 'message';
    title = 'Edit ' + kindName; del = 'Delete ' + kindName; icon = m.type === 'image' ? ICONS.image : ICONS.chat;
    const opts = st.group ? [...st.people.map((p) => [p.id, p.name]), ['me', st.meName || 'You']] : [['them', st.title || 'Them'], ['me', st.meName || 'You']];
    const cur = m.from === 'me' ? 'me' : st.group ? m.pid : 'them';
    body = '';
    if (m.type === 'text' || m.type === 'image' || (m.type === 'sticker' && !m.img)) body += qeField(m.type === 'image' ? 'Caption' : m.type === 'sticker' ? 'Sticker emoji' : 'Message', '<textarea data-qe="text" rows="2" placeholder="' + (m.type === 'image' ? 'Add a caption…' : 'Type a message…') + '" enterkeyhint="done">' + esc(m.text || '') + '</textarea>');
    body += '<div class="qe-f"><span>Sent by</span>' + qeSeg('from', opts, cur) + '</div>';
    if (m.type === 'image') body += '<div class="qe-row">' + (m.img ? '<span class="qe-thumb"><img src="' + m.img + '" alt=""></span>' : '') + '<label class="btn btn-sm">' + ICONS.image + ' Replace image<input type="file" accept="image/*" data-qe="img" hidden></label></div>';
    body += '<div class="qe-2">' + qeField('Time', '<input type="text" data-qe="time" value="' + esc(m.time || '') + '" placeholder="9:41">');
    if (m.from === 'me') body += '<div class="qe-f"><span>Status</span>' + qeSeg('status', [['sent', 'Sent'], ['delivered', 'Delivered'], ['read', 'Read']], m.status || 'read') + '</div>';
    body += '</div><div class="qe-f"><span>Reaction</span><div class="qe-reacts"><button type="button" data-act="qe-set" data-f="reaction" data-v="" class="none ' + (!m.reaction ? 'on' : '') + '">None</button>' + QE_REACTS.map((e) => '<button type="button" data-act="qe-set" data-f="reaction" data-v="' + e + '" class="' + (m.reaction === e ? 'on' : '') + '">' + e + '</button>').join('') + '</div></div>';
    { const rq = m.replyTo ? quoteOf(st, m.replyTo) : null;
      const others = st.messages.filter((x) => x.id !== m.id && x.type !== 'date');
      body += '<button type="button" class="qe-reply" data-act="qe-reply">' + ICONS.reply + '<span><b>Reply to this message</b><small>Write a new message that quotes this one</small></span>' + ICONS.chev + '</button>';
      body += qeField('This message replies to', '<select data-qe="replyTo"><option value="">Not a reply</option>' + others.map((x) => { const q2 = quoteOf(st, x.id); return q2 ? '<option value="' + x.id + '"' + (m.replyTo === x.id ? ' selected' : '') + '>' + esc(q2.name + ': ' + q2.snip).slice(0, 60) + '</option>' : ''; }).join('') + '</select>' + (rq ? '<small class="qe-note">Shows a quote of ' + esc(rq.name) + '\u2019s message above this one.</small>' : '')); }
  }
  const acts = q.kind === 'msg' ? '<button type="button" class="qe-ic" data-act="qe-move" data-d="-1" aria-label="Move up">' + ICONS.up + '</button><button type="button" class="qe-ic flip" data-act="qe-move" data-d="1" aria-label="Move down">' + ICONS.up + '</button><button type="button" class="qe-ic" data-act="qe-dup" aria-label="Duplicate">' + ICONS.copy + '</button>' : '';
  const keep = card.querySelector('.qe-body')?.scrollTop || 0;
  card.innerHTML = '<div class="qe-head"><span class="qe-grip" aria-hidden="true"></span><i>' + icon + '</i><b id="apqe-title">' + title + '</b><span class="qe-acts">' + acts + '</span><button type="button" class="qe-ic" data-act="qe-cancel" aria-label="Close">' + ICONS.x + '</button></div>'
    + '<div class="qe-body">' + body + (more ? '<button type="button" class="qe-more" data-act="qe-more">' + ICONS.sliders + '<span>More options</span>' + ICONS.chev + '</button>' : '') + '</div>'
    + (q.confirm ? '<div class="qe-confirm"><b>' + del + '?</b><span>This can’t be undone.</span><div><button type="button" class="btn" data-act="qe-keep">Keep it</button><button type="button" class="btn qe-danger" data-act="qe-delok">' + ICONS.trash + ' Delete</button></div></div>'
      : '<div class="qe-foot">' + (del ? '<button type="button" class="qe-del" data-act="qe-del" aria-label="' + del + '">' + ICONS.trash + '</button>' : '') + '<button type="button" class="qe-btn" data-act="qe-cancel">Cancel</button><button type="button" class="qe-btn qe-save" data-act="' + saveAct + '">' + (saveAct === 'qe-add' ? ICONS.send || ICONS.tick : ICONS.tick) + ' ' + saveLabel + '</button></div>');
  card.hidden = false;
  const nb = card.querySelector('.qe-body'); if (nb) nb.scrollTop = keep;
  card.querySelectorAll('textarea[data-qe]').forEach(qeGrow);
}
function qeGrow(t) { t.style.height = 'auto'; t.style.height = Math.min(150, t.scrollHeight + 2) + 'px'; }
function qeLive() { preview(ui.qe?.kind === 'compose' ? { input: ui.qe.draft || '' } : {}); requestAnimationFrame(qePlace); }
function qeInput(el) {
  const f = el.dataset.qe, v = el.value, q = ui.qe; if (!q || !f) return;
  if (q.kind === 'compose') { q.draft = v; qeLive(); return; }
  if (q.kind === 'status') { st[f] = f === 'battery' ? clamp(+v || 1, 1, 100) : v; if (f === 'battery') { const l = root.querySelector('[data-ui="qebat"]'), bar = root.querySelector('.qe-bat i'); if (l) l.textContent = st.battery + '%'; if (bar) { bar.style.width = st.battery + '%'; bar.classList.toggle('low', st.battery <= 20); } } }
  else if (q.kind === 'contact') st[f] = v;
  else if (q.kind === 'unread') st.unread = clamp(parseInt(v, 10) || 0, 0, 999);
  else { const m = qeMsg(); if (m) m[f] = v; }
  qeLive();
}
async function qeFile(el) {
  const file = el.files?.[0]; if (!file) return;
  const img = await readImage(file, el.dataset.qe === 'avatar' ? 400 : 1080);
  if (el.dataset.qe === 'avatar') st.avatar = img; else { const m = qeMsg(); if (m) m.img = img; }
  await preload(st); qeRender(); qeLive();
}
function qeAction(act, b) {
  const q = ui.qe; if (!q) return false;
  switch (act) {
    case 'qe-cancel': qeClose('cancel'); return true;
    case 'qe-reply': { const m = qeMsg(); if (!m) return true; const side = m.from === 'me' ? (st.group ? st.people[0]?.id : 'them') : 'me';
      ui.qe = { kind: 'compose', id: 'compose', snap: JSON.stringify(st), confirm: false, draft: '', side, replyTo: m.id }; ui.sendAs = side;
      qeRender(); qeLive(); requestAnimationFrame(() => { qePlace(); root.querySelector('.ap-qe [data-qe="draft"]')?.focus(); }); return true; }
    case 'qe-reply-clear': q.replyTo = ''; qeRender(); qeLive(); return true;
    case 'qe-save': qeClose('save'); toast('Saved'); return true;
    case 'qe-add': {
      const text = (q.draft || '').trim();
      if (!text) { toast('Type a message first'); root.querySelector('.ap-qe [data-qe="draft"]')?.focus(); return true; }
      const from = q.side === 'me' ? 'me' : 'them', pid = st.group && from === 'them' ? q.side : st.people[0]?.id;
      const lastT = [...st.messages].reverse().find((m) => m.type !== 'date')?.time || st.clock || '9:41';
      const rep = q.replyTo && st.messages.some((x) => x.id === q.replyTo) ? q.replyTo : '';
      st.chatScroll = 0; st.messages.push(mkMsg({ from, pid, type: 'text', text, time: st.autoStep ? addMin(lastT, 1) : lastT, status: 'read', replyTo: rep }));
      q.draft = ''; q.replyTo = ''; schedule(); toast(rep ? 'Reply added' : 'Message added');
      if (isMobile()) { document.activeElement?.blur?.(); qeClose('save'); preview(); return true; }
      qeRender(); qeLive(); renderBody();
      requestAnimationFrame(() => root.querySelector('.ap-qe [data-qe="draft"]')?.focus());
      return true;
    }
    case 'qe-set': {
      const f = b.dataset.f, v = b.dataset.v;
      if (q.kind === 'compose') { q.side = v; qeRender(); qeLive(); return true; }
      if (q.kind === 'status') st[f] = f === 'battery' || f === 'signal' || f === 'signal2' ? +v : f === 'dualSim' ? !!v : v;
      else if (q.kind === 'contact') st[f] = v;
      else { const m = qeMsg(); if (!m) return true;
        if (f === 'from') { if (v === 'me') m.from = 'me'; else { m.from = 'them'; m.pid = st.group ? v : st.people[0]?.id; } }
        else m[f] = v; }
      qeRender(); qeLive(); return true;
    }
    case 'qe-now': { const d = new Date(), h = d.getHours(), mi = String(d.getMinutes()).padStart(2, '0'); st.clock = (st.hour === '24' ? String(h).padStart(2, '0') : String(h % 12 || 12)) + ':' + mi; qeRender(); qeLive(); return true; }
    case 'qe-hidesb': st.show = { ...(st.show || {}), status: false }; qeClose('save'); toast('Status bar hidden — turn it back on in Preview settings'); return true;
    case 'qe-unread': st.unread = clamp((+st.unread || 0) + +b.dataset.d, 0, 999); qeRender(); qeLive(); return true;
    case 'qe-move': {
      const i = st.messages.findIndex((m) => m.id === q.id), j = i + +b.dataset.d;
      if (i < 0 || j < 0 || j >= st.messages.length) { toast(+b.dataset.d < 0 ? 'Already at the top' : 'Already at the bottom'); return true; }
      [st.messages[i], st.messages[j]] = [st.messages[j], st.messages[i]]; qeLive(); return true;
    }
    case 'qe-dup': {
      const i = st.messages.findIndex((m) => m.id === q.id); if (i < 0) return true;
      const copy = { ...JSON.parse(JSON.stringify(st.messages[i])), id: uid() }; st.messages.splice(i + 1, 0, copy);
      q.id = copy.id; qeRender(); qeLive(); toast('Duplicated'); return true;
    }
    case 'qe-del': q.confirm = true; qeRender(); qePlace(); return true;
    case 'qe-keep': q.confirm = false; qeRender(); qePlace(); return true;
    case 'qe-delok': { st.messages = st.messages.filter((m) => m.id !== q.id); qeClose('save'); toast('Deleted'); return true; }
    case 'qe-more': {
      const kind = q.kind, id = q.id; qeClose('save');
      if (kind === 'status') { ui.view = 'editor'; ui.step = 'setup'; ui.open.settings = true; ui.open.look = true; appRenderAll(); mSheet('edit'); setTimeout(() => root.querySelector('[data-sec="settings"]')?.scrollIntoView({ block: 'start' }), 320); return true; }
      ui.view = 'editor';
      if (kind === 'contact' || kind === 'unread') { ui.open.contact = true; ui.step = 'setup'; }
      else { ui.open.messages = true; ui.openMsg = id; ui.step = 'chat'; }
      appRenderAll(); mSheet('edit');
      setTimeout(() => root.querySelector(kind === 'msg' ? '.ap-msgedit' : kind === 'date' ? '.ap-solo' : '[data-sec="contact"]')?.scrollIntoView({ block: 'center' }), 320);
      return true;
    }
  }
  return false;
}
/* swipe, drag or mouse-wheel on the phone preview scrolls a long chat */
const LIST_CHAT = { iginbox: ['instagram', 'instagram-dm-generator'], wainbox: ['whatsapp', 'whatsapp-chat-generator'], imsginbox: ['imessage', 'imessage-generator'], snapinbox: ['snapchat', 'snapchat-chat-generator'], ttinbox: ['tiktokdm', 'tiktok-dm-generator'], msgrinbox: ['messenger', 'messenger-chat-generator'] };
const NOTIF_APP = { whatsapp: ['WhatsApp', '#25D366'], imessage: ['Messages', '#34C759'], ios6: ['Messages', '#34C759'], instagram: ['Instagram', '#E1306C'], messenger: ['Messenger', '#0A7CFF'], telegram: ['Telegram', '#2AABEE'], snapchat: ['Snapchat', '#FFFC00'], xdm: ['X', '#000000'], discord: ['Discord', '#5865F2'], tiktokdm: ['TikTok', '#000000'], signal: ['Signal', '#3A76F0'], threadsdm: ['Threads', '#000000'], linkedin: ['LinkedIn', '#0A66C2'], gmessages: ['Messages', '#0B57D0'] };
function notifFor(s0, m) { const st = s0;
  const [app, color] = NOTIF_APP[st.platform] || [LABELS[st.platform] || 'Messages', '#34C759'], p = m.from === 'me' ? { name: 'You', avatar: st.meAvatar } : person(st, m);
  const who = m.from === 'me' ? 'You' : (st.group ? st.title : st.title);
  const text = m.type === 'image' ? (m.text ? '📷 ' + m.text : '📷 Photo') : m.type === 'voice' ? '🎤 Voice message (' + (m.dur || '0:12') + ')' : m.type === 'call' ? (CALLS[m.call] || 'Call') : m.type === 'poll' ? '📊 ' + (m.text || 'Poll') : m.type === 'location' ? '📍 ' + (m.text || 'Location') : m.type === 'snap' ? 'from ' + who : (m.text || '');
  return { app, icon: '', color, sender: st.group ? st.title : who, avatar: st.group ? st.avatar : (m.from === 'me' ? st.meAvatar || '' : st.avatar || ''), avatarColor: p.color || '#8E8E93', title: st.group ? st.title + (m.from === 'me' ? '' : ' → ' + (p.name || '')) : who, text: st.group && m.from !== 'me' ? (p.name || '') + ': ' + text : text, time: 'now' };
}
function msgToNotif(id) {
  const m = st.messages.find((q) => q.id === id); if (!m) return; const n = notifFor(st, m);
  const next = JSON.parse(JSON.stringify(st)); next.platform = 'lockscreen'; const L = X(next); L.notifs = [n, ...(L.notifs || []).slice(0, 2)];
  stopPlay();
  if (APP) { Object.assign(st, next); renderAll(); toast('Notification made — it is the first one on the lock screen'); return; }
  clearTimeout(saveT); LS.set('cs_state_v1', next); location.href = '/iphone-notification-generator/';
}
function openRowChat(i) {
  const [plat, slug] = LIST_CHAT[st.platform] || [], r = (X(st).rows || [])[i]; if (!plat || !r) return;
  const nm = String(r.name || '').trim() || 'Friend', next = { ...st, platform: plat, title: nm, avatar: r.avatar || '', group: false, chatScroll: 0 };
  if (plat === 'snapchat') { next.streak = String(r.streak || '').trim(); next.streakEnd = !!r.streakEnd; }
  next.subtitle = r.online ? (plat === 'whatsapp' ? 'online' : 'Active now') : (plat === 'snapchat' ? '' : st.subtitle);
  stopPlay();
  if (APP) { Object.assign(st, next); renderAll(); toast('Opened the chat with ' + nm); return; }
  clearTimeout(saveT); LS.set('cs_state_v1', next); location.href = '/' + slug + '/';
}
function bindChatScroll(cv) {
  if (!cv || cv._scrollBound) return; cv._scrollBound = 1;
  cv.addEventListener('click', (e) => {
    const r = cv.getBoundingClientRect(), k = cv.width / r.width, x = (e.clientX - r.left) * k, y = (e.clientY - r.top) * k;
    const h = (cv._hits || []).slice().reverse().find((q) => x >= q.x && x <= q.x + q.w && y >= q.y && y <= q.y + q.h);
    if (CALL.on) { e.stopImmediatePropagation(); if (h?.kind !== 'callbtn') return;
      if (h.id === 'end') endCall(); else if (h.id === 'mute') CALL.mute = !CALL.mute; else if (h.id === 'spk') CALL.spk = !CALL.spk;
      else if (h.id === 'cam') { if (CALL.kind === 'video') CALL.cam = !CALL.cam; else { CALL.kind = 'video'; CALL.cam = true; } } preview(); return; }
    if (h?.kind === 'call' && !root.querySelector('.ap.ap-viewonly')) { e.stopImmediatePropagation(); startCall(h.id); }
    if (h?.kind === 'row' && LIST_CHAT[st.platform] && !root.querySelector('.ap.ap-viewonly')) { e.stopImmediatePropagation(); openRowChat(+h.id); }
  }, true);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && CALL.on) endCall(); });
  cv.addEventListener('keydown', (e) => {
    if (isPost(st) || ui.playing) return;
    const hs = (cv._hits || []).filter((h) => h.kind === 'msg'), ids = [...new Set(hs.map((h) => h.id))];
    const k = e.key, i = ids.indexOf(KFOC.id);
    if (k === 'ArrowDown' || k === 'ArrowUp') { if (!ids.length) return; e.preventDefault(); KFOC.id = ids[i < 0 ? (k === 'ArrowUp' ? ids.length - 1 : 0) : clamp(i + (k === 'ArrowDown' ? 1 : -1), 0, ids.length - 1)];
      const m = st.messages.find((q) => q.id === KFOC.id); const el = document.getElementById('st-sr'); if (m && el) { el.setAttribute('aria-live', 'polite'); el.textContent = (m.from === 'me' ? 'You' : (st.group ? person(st, m).name : st.title)) + ': ' + (m.type === 'image' ? 'photo' + (m.text ? ', ' + m.text : '') : m.text || m.type); SR_T = ''; } preview(); return; }
    if (k === 'PageDown' || k === 'PageUp') { if (!CHAT_MAX) return; e.preventDefault(); st.chatScroll = clamp((+st.chatScroll || 0) + (k === 'PageUp' ? 300 : -300), 0, CHAT_MAX); preview(); schedule(); return; }
    if ((k === 'Enter' || k === 'ContextMenu' || (k === 'F10' && e.shiftKey)) && KFOC.id && chatOk()) { const h = hs.find((q) => q.id === KFOC.id); if (!h) return; e.preventDefault(); const r = cv.getBoundingClientRect(), kk = r.width / cv.width; msgMenu(KFOC.id, r.left + (h.x + h.w / 2) * kk, r.top + h.y * kk); setTimeout(() => document.querySelector('.pi-ctx:not([hidden]) [role="menuitem"]')?.focus(), 30); return; }
    if (k === 'Escape' && KFOC.id) { KFOC.id = ''; preview(); }
  });
  cv.addEventListener('blur', () => { if (KFOC.id) preview(); });
  let x0 = null, y0 = null, s0 = 0, mode = '', hitId = '', lp = 0;
  const lpCancel = () => { clearTimeout(lp); lp = 0; };
  const can = () => !isPost(st) && !ui.playing && CHAT_MAX > 0;
  const chatOk = () => !CALL.on && !isPost(st) && !ui.playing && !root.querySelector('.ap.ap-viewonly');
  const setScroll = (v) => { const n = clamp(Math.round(v), 0, CHAT_MAX); if (n === (+st.chatScroll || 0)) return; st.chatScroll = n; preview(); schedule(); };
  const unit = () => 390 / cv.getBoundingClientRect().width;
  const msgAt = (cx, cy) => { const r = cv.getBoundingClientRect(), k = cv.width / r.width, x = (cx - r.left) * k, y = (cy - r.top) * k; return (cv._hits || []).slice().reverse().find((h) => h.kind === 'msg' && x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h)?.id || ''; };
  const settle = () => { const step = () => { SWIPE.dx *= 0.62; if (SWIPE.dx < 1) { SWIPE.id = ''; SWIPE.dx = 0; preview(); return; } preview(); requestAnimationFrame(step); }; requestAnimationFrame(step); };
  const start = (cx, cy) => { x0 = cx; y0 = cy; s0 = +st.chatScroll || 0; mode = ''; hitId = chatOk() ? msgAt(cx, cy) : ''; lpCancel();
    if (hitId) lp = setTimeout(() => { lp = 0; if (mode || y0 == null) return; mode = 'hold'; cv._noTap = Date.now(); if (navigator.vibrate) navigator.vibrate(12); msgMenu(hitId, x0, y0); }, 430); };
  const move = (cx, cy, e) => {
    if (y0 == null) return;
    const dx = cx - x0, dy = cy - y0;
    if (mode === 'hold') { e?.preventDefault?.(); return; }
    if (!mode) { if (Math.abs(dx) < 7 && Math.abs(dy) < 7) return; lpCancel(); mode = hitId && dx > 0 && Math.abs(dx) > Math.abs(dy) * 1.2 ? 'swipe' : (can() ? 'scroll' : 'none'); }
    if (mode === 'swipe') { e?.preventDefault?.(); const was = SWIPE.dx >= 52; SWIPE.id = hitId; SWIPE.dx = Math.max(0, dx * unit() * 0.8); if (!was && SWIPE.dx >= 52 && navigator.vibrate) navigator.vibrate(8); preview(); }
    else if (mode === 'scroll') { e?.preventDefault?.(); setScroll(s0 + dy * unit()); }
  };
  const end = () => { lpCancel(); if (y0 == null) return; if (mode) cv._noTap = Date.now(); if (mode === 'swipe') { const id = SWIPE.id, go = SWIPE.dx >= 52; settle(); if (go) inlineReply(id); } x0 = y0 = null; mode = ''; };
  cv.addEventListener('wheel', (e) => { if (!can()) return; const cur = +st.chatScroll || 0, n = cur - e.deltaY * unit(); if ((e.deltaY < 0 && cur >= CHAT_MAX) || (e.deltaY > 0 && cur <= 0)) return; e.preventDefault(); setScroll(n); }, { passive: false });
  cv.addEventListener('touchstart', (e) => { if (e.touches.length > 1) { y0 = null; return; } start(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
  cv.addEventListener('touchmove', (e) => move(e.touches[0].clientX, e.touches[0].clientY, e), { passive: false });
  cv.addEventListener('touchend', end); cv.addEventListener('touchcancel', end);
  cv.addEventListener('mousedown', (e) => { if (e.button) return; start(e.clientX, e.clientY); });
  window.addEventListener('mousemove', (e) => { if (y0 != null && e.buttons === 1) move(e.clientX, e.clientY); });
  window.addEventListener('mouseup', end);
  cv.addEventListener('contextmenu', (e) => { const id = chatOk() ? msgAt(e.clientX, e.clientY) : ''; if (!id) return; e.preventDefault(); if (mode === 'hold') return; lpCancel(); msgMenu(id, e.clientX, e.clientY); });
}
/* small menu on right-click / long press of a message */
function msgMenu(id, x, y) {
  let m = document.querySelector('.pi-ctx');
  if (!m) { m = document.createElement('div'); m.className = 'pi-ctx'; m.setAttribute('role', 'menu'); document.body.appendChild(m);
    document.addEventListener('pointerdown', (e) => { if (!m.hidden && !m.contains(e.target)) m.hidden = true; });
    m.addEventListener('keydown', (e) => { const its = [...m.querySelectorAll('[role="menuitem"], [data-r]')], j = its.indexOf(document.activeElement);
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); its[(j + (e.key === 'ArrowDown' ? 1 : its.length - 1)) % its.length]?.focus(); }
      if (e.key === 'Escape') { e.preventDefault(); m.hidden = true; document.querySelector('.st-canvas')?.focus(); } });
    window.addEventListener('scroll', () => { m.hidden = true; }, { passive: true });
    m.addEventListener('click', (e) => {
      const r = e.target.closest('[data-r]');
      if (r) { const msg = st.messages.find((q) => q.id === m.dataset.id); m.hidden = true; if (!msg) return;
        const v = r.dataset.r === '+' ? (prompt('React with any emoji', '') || '').trim().slice(0, 4) : r.dataset.r; if (!v && r.dataset.r === '+') return;
        msg.reaction = msg.reaction === v ? '' : v; renderBody(); preview(); schedule(); return; }
      const b = e.target.closest('[data-m]'); if (!b) return; m.hidden = true; const mid = m.dataset.id;
      if (b.dataset.m === 'reply') inlineReply(mid);
      else if (b.dataset.m === 'edit2') { const q = st.messages.find((x) => x.id === mid); if (q && INLINE.el) { INLINE.edit = mid; INLINE.reply = ''; const inp = INLINE.el.querySelector('input'); inp.value = q.text; INLINE.text = q.text; inlineReplyBar(); inp.focus(); preview(); } }
      else if (b.dataset.m === 'notif') msgToNotif(mid);
      else if (b.dataset.m === 'pin') { st.pinned = st.pinned === mid ? '' : mid; renderBody(); preview(); schedule(); toast(st.pinned ? 'Message pinned' : 'Message unpinned'); }
      else if (b.dataset.m === 'del') { const q = st.messages.find((x) => x.id === mid); if (q) { q.deleted = !q.deleted; if (st.pinned === mid) st.pinned = ''; renderBody(); preview(); schedule(); toast(q.deleted ? 'Shown as deleted' : 'Message restored'); } }
      else { const h = (canvas._hits || []).find((q) => q.kind === 'msg' && q.id === mid); if (h) qeOpen(h); } }); }
  const cur = st.messages.find((q) => q.id === id)?.reaction || '';
  m.dataset.id = id; m.innerHTML = '<div class="pi-rx-row">' + ['❤️', '😂', '😮', '😢', '🙏', '👍'].map((e) => '<button type="button" data-r="' + e + '" class="' + (cur === e ? 'on' : '') + '" aria-label="React ' + e + '">' + e + '</button>').join('') + '<button type="button" data-r="+" class="pi-more" aria-label="Other emoji">+</button></div>' + (st.messages.find((q) => q.id === id)?.type === 'text' ? '<button type="button" role="menuitem" data-m="edit2">✏️<span>Edit text (adds “Edited”)</span></button>' : '') + '<button type="button" role="menuitem" data-m="pin">📌<span>' + (st.pinned === id ? 'Unpin' : 'Pin') + '</span></button><button type="button" role="menuitem" data-m="del">⊘<span>' + (st.messages.find((q) => q.id === id)?.deleted ? 'Restore message' : ['instagram', 'messenger', 'imessage', 'threadsdm', 'xdm'].includes(PB(st)) ? 'Unsend' : 'Delete for everyone') + '</span></button><button type="button" role="menuitem" data-m="notif">🔔<span>Make a notification</span></button><button type="button" role="menuitem" data-m="reply">' + (ICONS.reply || '') + '<span>Reply</span></button><button type="button" role="menuitem" data-m="edit">' + (ICONS.pencil || '') + '<span>Edit message</span></button>';
  m.hidden = false; const w = m.offsetWidth || 300, h = m.offsetHeight || 150;
  m.style.left = clamp(x - w / 2, 8, window.innerWidth - w - 8) + 'px'; m.style.top = (y - h - 14 > 8 ? y - h - 14 : Math.min(window.innerHeight - h - 8, y + 14)) + 'px';
}
async function appClick(b) {
  if (b.dataset.view) { stopPlay(); ui.view = b.dataset.view; appRenderAll(); if (isMobile()) { mCloseMenus(); mSheet('edit'); } return true; }
  const act = b.dataset.act; if (!act) return false;
  if (act === 'sub-preset') { st.subtitle = b.dataset.v; if (ui.qe) { qeRender(); qeLive(); } renderBody(); preview(); schedule(); return true; }
  if (act.startsWith('qe-') && act !== 'qe-tipx') return qeAction(act, b);
  if (act === 'qe-tipx') { LS.set('cs_qe_tip', 1); root.querySelector('.ap-qetip').hidden = true; return true; }
  const k = b.dataset.k;
  switch (act) {
    case 'sec': ui.open[b.dataset.sec] = !ui.open[b.dataset.sec]; renderBody(); return true;
    case 'mode':
      stopPlay();
      { const cur = modeOf(st), nk = b.dataset.k; if (nk !== cur) { ui['last_' + cur] = st.platform; st.platform = ui['last_' + nk] || (KINDS.find((k) => k[0] === nk) || KINDS[0])[2][0]; } }
      appRenderAll(); return true;
    case 'mc-hidetime': { const m = st.messages[+b.closest('[data-mi]').dataset.mi]; m.hideTime = !m.hideTime; renderBody(); return true; }
    case 'msg-open': ui.openMsg = st.messages[+b.closest('[data-mi]').dataset.mi]?.id; renderBody(); return true;
    case 'msg-close': ui.openMsg = null; renderBody(); return true;
    case 'mc-edited': { const m = st.messages[+b.closest('[data-mi]').dataset.mi]; m.edited = !m.edited; renderBody(); return true; }
    case 'mc-react': { const m = st.messages[+b.closest('[data-mi]').dataset.mi]; ui.reactFor = ui.reactFor === m.id ? null : m.id; renderBody(); return true; }
    case 'set-react': { const m = st.messages[+b.closest('[data-mi]').dataset.mi]; m.reaction = b.dataset.v; ui.reactFor = null; renderBody(); return true; }
    case 'mc-status': { const m = st.messages[+b.closest('[data-mi]').dataset.mi]; m.status = { sent: 'delivered', delivered: 'read', read: 'sent' }[m.status] || 'sent'; renderBody(); toast(`Receipt: ${cap(m.status)}`); return true; }
    case 'mc-reply': { const m = st.messages[+b.closest('[data-mi]').dataset.mi]; ui.replyTo = m.id; if (!['text', 'image'].includes(ui.ctype)) ui.ctype = 'text'; ui.compose = 'write'; renderBody(); root.querySelector('[data-ui="compose"]')?.focus(); return true; }
    case 'reply-clear': ui.replyTo = null; renderBody(); return true;
    case 'toggle-once': ui.viewOnce = !ui.viewOnce; renderBody(); return true;
    case 'img-url': await addImageUrl(); return true;
    case 'compose': ui.compose = k; renderBody(); return true;
    case 'ctype': ui.ctype = k; renderBody(); root.querySelector('[data-ui="compose"]')?.focus(); return true;
    case 'sendas': ui.sendAs = k; renderBody(); root.querySelector('[data-ui="compose"]')?.focus(); return true;
    case 'ins': {
      const ta = root.querySelector('[data-ui="compose"]'); if (!ta) return true;
      const s = ta.selectionStart, e = ta.selectionEnd, sel = ta.value.slice(s, e);
      ta.setRangeText(k === '→' ? `${sel}→` : `${s && ta.value[s - 1] !== ' ' ? ' ' : ''}${k} `, s, e, 'end'); ta.focus(); return true;
    }
    case 'compose-add': if (addFromCompose(ui.ctype === 'sticker' ? 'sticker' : 'text')) { afterAdd(); schedule(); toast('Message added'); } else { toast('Type a message first'); root.querySelector('[data-ui="compose"]')?.focus(); } return true;
    case 'compose-sticker': addFromCompose('sticker', { img: LS.get('cs_stickers', [])[+k] }); afterAdd(); return true;
    case 'compose-type':
      if (k === 'date') { st.chatScroll = 0; st.messages.push(mkMsg({ type: 'date', text: 'Today' })); }
      else if (k === 'voice') addFromCompose('voice', { dur: '0:12', text: '' });
      else addFromCompose('call', { call: k === 'voice-call' ? 'voice' : k, text: '' });
      afterAdd(); schedule(); preview(); toast({ date: 'Date line', voice: 'Voice note', 'voice-call': 'Voice call', video: 'Video call', 'missed-voice': 'Missed call', declined: 'Declined call' }[k] + ' added'); return true;
    case 'bulk-apply': importText(root.querySelector('[data-ui="bulk"]').value); ui.compose = 'write'; renderBody(); return true;
    case 'color-reset': st.colors[k] = ''; renderBody(); return true;
    case 'color-default': st.colors[k] = ''; st.colors[k + 'Text'] = ''; renderBody(); return true;
    case 'swatch': st.colors[k] = b.dataset.v; st.colors[k + 'Text'] = lightInk(b.dataset.v) ? '#111111' : '#FFFFFF'; renderBody(); return true;
    case 'play': if (ui.playing) stopPlay(); else { const sk = root.querySelector('[data-ui="seek"]'); play(sk ? +sk.value : 0); } return true;
    case 'export-main': stopPlay(); ui.view = 'export'; appRenderAll(); return true;
    case 'doc-new': newDoc(defaultState(isPost(st) ? 'whatsapp' : st.platform)); toast('New document'); return true;
    case 'doc-open': if (+k !== active) switchDoc(+k); return true;
    case 'doc-close': closeDoc(+k); return true;
    case 'doc-save': {
      const name = docs[active].name || docName(st), pr = LS.get('cs_projects', []);
      pr.unshift({ id: uid(), name, saved: Date.now(), state: JSON.parse(JSON.stringify(st)) });
      if (LS.set('cs_projects', pr)) toast(`Saved “${name}” to Projects`);
      if (ui.view === 'projects') renderBody(); return true;
    }
    case 'proj-load': { const p = LS.get('cs_projects', [])[+k]; if (p) { newDoc(p.state, p.name); toast(`Opened “${p.name}”`); } return true; }
    case 'share': shareLink(); return true;
    case 'help': mCloseMenus(); welcomeOpen(); return true;
    case 'wl-close': welcomeClose(); return true;
    case 'wl-pick': welcomeClose(); startIntent(k, true); return true;
    case 'tour': mCloseMenus(); tourStart(); return true;
    case 'tour-next': ui.tour.i++; tourShow(); return true;
    case 'tour-prev': ui.tour.i = Math.max(0, ui.tour.i - 1); tourShow(); return true;
    case 'tour-end': tourEnd(); toast('You’re all set — have fun!'); return true;
    case 'm-export': stopPlay(); ui.view = 'export'; appRenderAll(); mSheet('edit'); return true;
    case 'm-add': {
      ui.step = 'chat';
      if (isPost(st)) { ui.view = 'editor'; appRenderAll(); mSheet('edit'); return true; }
      stopPlay(); ui.view = 'editor'; ui.open.messages = true; ui.compose = 'write'; if (ui.ctype === 'more') ui.ctype = 'text'; appRenderAll(); mSheet('add');
      setTimeout(() => root.querySelector('[data-ui="compose"]')?.focus(), 260); return true;
    }
    case 'm-addsend': {
      if (ui.ctype === 'text' || ui.ctype === 'sticker') {
        if (!addFromCompose(ui.ctype)) { toast('Type a message first'); root.querySelector('[data-ui="compose"]')?.focus(); return true; }
        schedule(); toast('Message added'); afterAdd(); return true;
      }
      mSheet(null); return true;
    }
    case 'm-play': if (ui.playing) { stopPlay(); preview(); const tl = timeline(st); appTick(tl.total, tl.total); } else play(0); return true;
    case 'm-close': mSheet(null); return true;
    case 'step': { stopPlay(); const k = b.dataset.k; if (k === 'export' && isMobile()) { dlPick(); return true; } if (k === 'export') ui.view = 'export'; else { ui.view = 'editor'; ui.step = k; } appRenderAll(); if (isMobile()) mSheet('edit'); root.querySelector('.ap-panel').scrollTop = 0; return true; }
    case 'm-closeall': mCloseAll(); return true;
    case 'm-menu': mOpen('.ap-mmenu'); return true;
    case 'm-docmenu': root.querySelector('[data-ui="mdoctitle"]').textContent = docTitle({ ...docs[active], state: st }); mOpen('.ap-mdoc'); return true;
    case 'm-hint': LS.set('cs_hint_dark', 1); b.hidden = true; st.dark = !st.dark; renderBody(); renderPrev(); schedule(); toast(st.dark ? 'Dark mode on' : 'Dark mode off'); return true;
    case 'doc-rename': { mCloseAll(); const name = prompt('Rename view', docTitle({ ...docs[active], state: st })); if (name != null) { docs[active].name = name.trim(); renderDocs(); schedule(); } return true; }
    case 'doc-dup': { mCloseAll(); const name = docTitle({ ...docs[active], state: st }) + ' copy'; docs[active].state = st; docs.splice(active + 1, 0, { id: uid(), name, state: JSON.parse(JSON.stringify(st)) }); switchDoc(active + 1, false); toast('View duplicated'); return true; }
    case 'doc-move': { const j = active + +k; if (j < 0 || j >= docs.length) { toast(+k < 0 ? 'Already first' : 'Already last'); return true; } docs[active].state = st; [docs[active], docs[j]] = [docs[j], docs[active]]; active = j; renderDocs(); schedule(); return true; }
    case 'doc-del': { if (docs.length < 2) { toast('This is the only view'); return true; } mCloseAll(); closeDoc(active); return true; }
    case 'share-preview': shareLink(true); return true;
    case 'doc-fresh': {
      if (!confirm('Start fresh? This clears the current document (you can undo).')) return true;
      const fresh = defaultState(st.platform); if (!isPost(st)) { fresh.messages = []; fresh.title = 'New chat'; }
      Object.keys(st).forEach((key) => delete st[key]); Object.assign(st, fresh); ui.openMsg = null;
      appRenderAll(); schedule(); toast('Started fresh — press Ctrl+Z to undo'); return true;
    }
    case 'lang-pop': { const m = root.querySelector('.ap-lang'); m.hidden = !m.hidden; m.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x.dataset.k === uiLang)); return true; }
    case 'set-lang': setLang(k); root.querySelector('.ap-lang').hidden = true; toast(LANGS.find((x) => x[0] === k)?.[1] || k); return true;
    case 'undo': clearTimeout(saveT); persist(); restoreHistory(hidx - 1); return true;
    case 'redo': restoreHistory(hidx + 1); return true;
    case 'history': clearTimeout(saveT); persist(); togglePop(); return true;
    case 'set-group': st.group = b.dataset.v === '1'; if (st.group && /^(online|Active now)$/i.test(st.subtitle)) st.subtitle = ''; renderBody(); return true;
    case 'unread': { st.unread = clamp((+st.unread || 0) + +b.dataset.d, 0, 999); const i = root.querySelector('[data-k="unread"]'); if (i) i.value = st.unread; return true; }
    case 'more-plat': ui.morePlat = !ui.morePlat; renderBody(); return true;
    case 'prev-pop': case 'vid-pop': {
      const p = root.querySelector(act === 'vid-pop' ? '.ap-vid' : '.ap-prev:not(.ap-vid)'), o = root.querySelector(act === 'vid-pop' ? '.ap-prev:not(.ap-vid)' : '.ap-vid');
      p.hidden = !p.hidden; o.hidden = true; root.querySelectorAll('[data-act="prev-pop"],[data-act="vid-pop"]').forEach((x) => x.classList.toggle('on', x.dataset.act === act && !p.hidden)); renderPrev();
      if (isMobile()) { if (!p.hidden) { mSheet(null, true); mPush(); } mScrim(); } return true;
    }
    case 'prev-close': root.querySelectorAll('.ap-prev').forEach((x) => (x.hidden = true)); root.querySelectorAll('[data-act="prev-pop"],[data-act="vid-pop"]').forEach((x) => x.classList.remove('on')); mScrim(); return true;
    case 'vid-end': stopPlay(); preview(); { const tl = timeline(st); appTick(tl.total, tl.total); } return true;
    case 'vid-restart': stopPlay(); play(0); return true;
    case 'vid-full': { const el = root.querySelector('.ap-stage'); if (document.fullscreenElement) document.exitFullscreen(); else el?.requestFullscreen?.(); return true; }
    case 'au-test': testSfx(k); return true;
    case 'hist-go': restoreHistory(+k); root.querySelector('.ap-pop').hidden = true; return true;
    case 'ui-theme': { const on = !document.documentElement.classList.contains('ap-darkui'); document.documentElement.classList.toggle('ap-darkui', on); LS.set('cs_darkui', on); return true; }
    case 'tpl': { const t = TEMPLATES()[+k]; newDoc({ ...defaultState(isPost(st) ? 'whatsapp' : st.platform), ...t.make() }, t.name); return true; }
  }
  return false;
}

if (APP) {
  document.documentElement.classList.toggle('ap-darkui', !!LS.get('cs_darkui', false));
  let i18nQ = 0; new MutationObserver(() => { if (uiLang === 'en' || i18nQ) return; i18nQ = setTimeout(() => { i18nQ = 0; i18n(root); }, 0); }).observe(root, { childList: true, subtree: true });
  if (uiLang !== 'en') setTimeout(() => setLang(uiLang), 0);
  document.addEventListener('click', (e) => { const m = root.querySelector('.ap-lang'); if (m && !m.hidden && !e.target.closest('.ap-lang,[data-act="lang-pop"]')) m.hidden = true; });
  document.addEventListener('keydown', (e) => {
    const t = e.target;
    if (t.dataset?.ui === 'compose' && t.tagName === 'TEXTAREA' && e.key === 'Enter' && !e.shiftKey && ui.ctype === 'text') {
      e.preventDefault();
      if (addFromCompose('text', {}, e.ctrlKey || e.metaKey)) { afterAdd(); schedule(); }
      return;
    }
    if (t.dataset?.ui === 'imgurl' && e.key === 'Enter') { e.preventDefault(); addImageUrl(); return; }
    const typing = /INPUT|TEXTAREA|SELECT/.test(t.tagName);
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !typing) { e.preventDefault(); clearTimeout(saveT); persist(); restoreHistory(e.shiftKey ? hidx + 1 : hidx - 1); }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y' && !typing) { e.preventDefault(); restoreHistory(hidx + 1); }
    if (e.key === 'Escape') { const p = root.querySelector('.ap-prev'); if (p && !p.hidden) { p.hidden = true; root.querySelector('[data-act="prev-pop"]')?.classList.remove('on'); } }
    if (e.key === ' ' && !typing && t.tagName !== 'BUTTON' && !isPost(st)) { e.preventDefault(); root.querySelector('.ap-playbtn').click(); }
  });
  let dragFrom = -1;
  root.addEventListener('dragstart', (e) => {
    const h = e.target.closest?.('.mc-drag'); if (!h) return;
    dragFrom = +h.closest('[data-mi]').dataset.mi; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', String(dragFrom));
    h.closest('[data-mi]').classList.add('dragging');
  });
  root.addEventListener('dragend', () => { dragFrom = -1; root.querySelectorAll('.dragging,.drop-over').forEach((x) => x.classList.remove('dragging', 'drop-over')); });
  root.addEventListener('dragover', (e) => {
    const files = [...(e.dataTransfer?.types || [])].includes('Files');
    const zone = e.target.closest('[data-drop]'), card = e.target.closest('.mcs [data-mi]');
    if (files && zone) { e.preventDefault(); zone.classList.add('drop-over'); return; }
    if (!files && dragFrom >= 0 && card) { e.preventDefault(); root.querySelectorAll('.drop-over').forEach((x) => x !== card && x.classList.remove('drop-over')); card.classList.add('drop-over'); }
  });
  root.addEventListener('dragleave', (e) => { const z = e.target.closest?.('[data-drop]'); if (z && !z.contains(e.relatedTarget)) z.classList.remove('drop-over'); });
  root.addEventListener('drop', async (e) => {
    const zone = e.target.closest('[data-drop]'), card = e.target.closest('.mcs [data-mi]');
    if (zone && e.dataTransfer.files.length) { e.preventDefault(); zone.classList.remove('drop-over'); await addImageFiles(e.dataTransfer.files); return; }
    if (card && dragFrom >= 0) {
      e.preventDefault(); const to = +card.dataset.mi;
      if (to !== dragFrom) { const [m] = st.messages.splice(dragFrom, 1); st.messages.splice(to, 0, m); }
      dragFrom = -1; renderBody(); schedule();
    }
  });
  root.addEventListener('paste', async (e) => {
    if (!e.target.closest?.('.ap-compose')) return;
    const files = [...(e.clipboardData?.files || [])].filter((f) => /^image\//.test(f.type));
    if (!files.length) return;
    e.preventDefault(); ui.ctype = 'image'; await addImageFiles(files);
  });
  root.addEventListener('dblclick', (e) => {
    const b = e.target.closest('[data-act="doc-open"]'); if (!b) return;
    const i = +b.dataset.k, name = prompt('Rename document', docTitle(i === active ? { ...docs[i], state: st } : docs[i]));
    if (name != null) { docs[i].name = name.trim(); renderDocs(); schedule(); }
  });
  window.addEventListener('resize', () => { schedule(); mScrim(); });
  root.querySelector('.ap-scrim')?.addEventListener('click', () => mCloseAll());
  bindChatScroll(root.querySelector('.st-canvas'));
  root.querySelector('.st-canvas').addEventListener('click', (e) => {
    if (root.querySelector('.ap.ap-viewonly')) return;
    if (e.currentTarget._noTap && Date.now() - e.currentTarget._noTap < 400) return;
    const cv = e.currentTarget, r = cv.getBoundingClientRect(), k = cv.width / r.width;
    const x = (e.clientX - r.left) * k, y = (e.clientY - r.top) * k;
    const hit = (cv._hits || []).slice().reverse().find((h) => x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h);
    if (hit && hit.kind === 'compose' && inlineTap(e, hit, k)) return;
    if (hit) qeOpen(hit);
    else if (isMobile() && (isPost(st) || !(cv._hits || []).length)) { ui.view = 'editor'; appRenderAll(); mSheet('edit'); }
  });
  { const qe = root.querySelector('.ap-qe');
    qe.addEventListener('input', (e) => { const el = e.target.closest('[data-qe]'); if (el && el.type !== 'file') { e.stopPropagation(); if (el.tagName === 'TEXTAREA') qeGrow(el); qeInput(el); } });
    if (window.visualViewport) { const vf = () => { if (ui.qe) qePlace(); }; visualViewport.addEventListener('resize', vf); visualViewport.addEventListener('scroll', vf); }
    /* drag the sheet down by its header to dismiss */
    let dy0 = null, dy = 0;
    qe.addEventListener('touchstart', (e) => { if (!e.target.closest('.qe-head') || e.target.closest('button')) return; dy0 = e.touches[0].clientY; dy = 0; qe.style.transition = 'none'; }, { passive: true });
    qe.addEventListener('touchmove', (e) => { if (dy0 == null) return; dy = Math.max(0, e.touches[0].clientY - dy0); qe.style.transform = 'translateY(' + dy + 'px)'; }, { passive: true });
    qe.addEventListener('touchend', () => { if (dy0 == null) return; dy0 = null; qe.style.transition = ''; qe.style.transform = ''; if (dy > 90) qeClose('cancel'); });
    qe.addEventListener('change', (e) => { const el = e.target.closest('[data-qe]'); if (!el) return; e.stopPropagation(); if (el.type === 'file') qeFile(el); });
    qe.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && e.target.dataset?.qe === 'draft') { e.preventDefault(); qeAction('qe-add'); return; } if (e.key === 'Enter' && !e.shiftKey && e.target.tagName === 'INPUT') { e.preventDefault(); qeAction('qe-save'); } }); }
  window.addEventListener('resize', () => { if (ui.qe) qePlace(); });
  root.addEventListener('scroll', () => { if (ui.qe && !isMobile()) qePlace(); }, true);
  document.addEventListener('mousedown', (e) => { if (ui.qe && !isMobile() && !e.target.closest('.ap-qe,.st-canvas,.ap-toast')) qeClose('save'); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && ui.qe && !isMobile()) qeClose('cancel'); });
  /* mobile editor: while the keyboard is up, keep a live strip of the phone in view above the sheet */
  {
    const pk = document.createElement('div'); pk.className = 'ap-peek'; pk.hidden = true; pk.setAttribute('aria-hidden', 'true'); pk.innerHTML = '<canvas></canvas>';
    root.querySelector('.ap').appendChild(pk);
    const target = () => {
      const a = document.activeElement, hits = canvas._hits || [];
      const mi = a?.closest('[data-mi]')?.dataset.mi;
      if (mi != null) { const m = st.messages[+mi]; const h = m && hits.filter((x) => (x.kind === 'msg' || x.kind === 'date') && String(x.id) === String(m.id)).pop(); if (h) return h; }
      if (a?.closest('.ap-sec')?.querySelector('[data-sec="contact"]')) return hits.find((x) => x.kind === 'contact') || { y: 0, h: 0 };
      return null;
    };
    window.mPeek = () => {
      const a = root.querySelector('.ap'), sheet = root.querySelector('.ap-sheet'), vv = window.visualViewport;
      if (!vv) return;
      const K = kbState(), el = document.activeElement;
      const on = isMobile() && !ui.qe && (a.classList.contains('m-edit') || a.classList.contains('m-add')) && K.open && sheet.contains(el) && !isPost(st);
      a.classList.toggle('m-kb', on);
      if (!on) { if (!pk.hidden) { pk.hidden = true; sheet.style.top = sheet.style.bottom = sheet.style.height = sheet.style.maxHeight = ''; } return; }
      const vh = K.h;
      const ph = Math.round(clamp(vh * 0.38, 120, 240)), pw = Math.min(vv.width - 20, 380);
      const wasHidden = pk.hidden; pk.hidden = false;
      if (wasHidden) requestAnimationFrame(() => el.scrollIntoView({ block: 'center' }));
      Object.assign(pk.style, { top: K.top + 8 + 'px', height: ph + 'px', width: pw + 'px' });
      Object.assign(sheet.style, { top: K.top + ph + 16 + 'px', bottom: 'auto' }); sheet.style.height = sheet.style.maxHeight = Math.max(160, vh - ph - 16) + 'px';
      peekDraw(pk.firstChild, pw, ph, target());
    };
    const later = () => { const go = () => { window.mPeek(); if (ui.qe) qePlace(); }; requestAnimationFrame(go); [120, 350, 700].forEach((t) => setTimeout(go, t)); };
    root.addEventListener('focusin', later); root.addEventListener('focusout', () => setTimeout(later, 60));
    visualViewport?.addEventListener('resize', later); visualViewport?.addEventListener('scroll', later); }
  { const tip = root.querySelector('.ap-qetip'); if (tip && isMobile() && !LS.get('cs_qe_tip', 0)) tip.hidden = false; }
  window.addEventListener('popstate', () => { if (popGuard) { popGuard = false; return; } if (mAnyOpen()) mCloseAll(true); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && (ui.tour || !root.querySelector('.ap-wl').hidden)) { mCloseAll(); return; } if (e.key === 'Escape' && isMobile() && mAnyOpen()) mCloseAll(); });
  root.querySelector('.ap-wl').addEventListener('click', (e) => { if (e.target.classList.contains('ap-wl')) welcomeClose(); });
  root.querySelector('.ap-tour').addEventListener('click', (e) => { if (e.target.classList.contains('ap-tour')) tourEnd(); });
  window.addEventListener('resize', () => { if (ui.tour) tourShow(); });
  /* first visit: welcome picker, or a tour when the visitor came from a link that already chose */
  setTimeout(() => {
    if (root.querySelector('.ap.ap-viewonly') || location.hash.length > 3) return;
    const start = QS.get('start');
    if (start && START_INTENTS.some(([k]) => k === start)) { startIntent(start); if (!['video', 'story'].includes(start) && !LS.get('cs_tour_done', 0)) setTimeout(tourStart, 700); history.replaceState(history.state, '', location.pathname + location.search.replace(/([?&])start=[^&]*&?/, '$1').replace(/[?&]$/, '')); return; }
    if (!LS.get('cs_welcomed', 0) && !QS.get('platform') && !QS.get('mode')) welcomeOpen();
    else if (!LS.get('cs_tour_done', 0)) tourStart();
  }, 500);
  { const h = root.querySelector('.ap-hint'); if (h && !LS.get('cs_hint_dark', 0) && !st.dark && LS.get('cs_qe_tip', 0)) { setTimeout(() => { if (!mAnyOpen()) h.hidden = false; }, 2500); setTimeout(() => { h.hidden = true; }, 14000); } }
  if (location.hash.startsWith('#p=')) {
    unpackState(location.hash.slice(3)).then((sv) => { newDoc(sv, 'Shared preview'); root.querySelector('.ap')?.classList.add('ap-viewonly'); const b = document.createElement('div'); b.className = 'ap-viewbar'; b.innerHTML = '<span>Shared preview · view only</span><button type="button" class="btn btn-sm">Open in editor</button>'; b.querySelector('button').onclick = () => { root.querySelector('.ap').classList.remove('ap-viewonly'); b.remove(); }; root.querySelector('.ap-main')?.prepend(b); }).catch(() => toast('That preview link is broken'));
  }
  if (location.hash.startsWith('#s=')) {
    unpackState(location.hash.slice(3)).then((s) => { newDoc(s, 'Shared chat'); history.replaceState(null, '', location.pathname + location.search); toast('Opened shared document'); }).catch(() => toast('That share link is broken'));
  }
}

if (!APP) {
  { const more = $('.st-more'); if (more) { more.addEventListener('click', (e) => { if (e.target.closest('.st-more-menu .btn')) setTimeout(() => more.open = false, 0); }); document.addEventListener('pointerdown', (e) => { if (more.open && !more.contains(e.target)) more.open = false; }); }
    const full = $('[data-ui="full"]'); if (full) full.addEventListener('click', () => { LS.set('cs_import', JSON.parse(JSON.stringify(st))); full.href = '/app/?platform=' + encodeURIComponent(st.platform) + '&from=embed'; }); }
  if (uiLang !== 'en') { let q = 0; i18n(root); new MutationObserver(() => { if (q) return; q = setTimeout(() => { q = 0; i18n(root); }, 0); }).observe(root, { childList: true, subtree: true }); }
  canvas.style.cursor = 'pointer';
  bindChatScroll(canvas);
  commitHistory(); updateUndo();
  document.addEventListener('keydown', (e) => {
    if (!(e.ctrlKey || e.metaKey) || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.target.isContentEditable) return;
    const k = e.key.toLowerCase();
    if (k === 'z') { e.preventDefault(); clearTimeout(saveT); persist(); restoreHistory(e.shiftKey ? hidx + 1 : hidx - 1); }
    else if (k === 'y') { e.preventDefault(); restoreHistory(hidx + 1); }
  });
  canvas.addEventListener('click', (e) => {
    if (canvas._noTap && Date.now() - canvas._noTap < 400) return;
    if (ui.playing || document.querySelector('.cs-pop')) return;
    { const r = canvas.getBoundingClientRect(), k = canvas.width / r.width, x = (e.clientX - r.left) * k, y = (e.clientY - r.top) * k, h = (canvas._hits || []).find((q) => q.kind === 'compose' && x >= q.x && x <= q.x + q.w && y >= q.y && y <= q.y + q.h); if (h && inlineTap(e, h, k)) return; }
    const pop = document.createElement('div');
    pop.className = 'cs-pop'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-modal', 'true'); pop.setAttribute('aria-labelledby', 'cs-pop-t');
    const href = '/app/?platform=' + encodeURIComponent(st.platform) + '&from=embed';
    pop.innerHTML = '<div class="cs-pop-card"><span class="cs-pop-ic">' + ICONS.pencil + '</span><b id="cs-pop-t">Edit this in the studio</b>'
      + '<p>Tap any message, name, photo or time to change it, add messages and download the picture or video.</p>'
      + '<a class="btn btn-primary cs-pop-go" href="' + href + '">Open studio →</a><button type="button" class="cs-pop-x">Not now</button></div>';
    const close = () => { pop.remove(); document.removeEventListener('keydown', esc1); };
    const esc1 = (e) => { if (e.key === 'Escape') close(); };
    pop.addEventListener('click', (e) => { if (e.target === pop || e.target.closest('.cs-pop-x')) close(); });
    pop.querySelector('.cs-pop-go').addEventListener('click', () => LS.set('cs_import', JSON.parse(JSON.stringify(st))));
    document.addEventListener('keydown', esc1);
    document.body.appendChild(pop); pop.querySelector('.cs-pop-go').focus();
  });
}

renderAll();
})();
