# Feature audit: reference app vs. DummyDetail studio

Checked one by one against the reference studio (`/app`). ✅ = present in DummyDetail and tested in the browser.

## Layout and space
| Feature | Status |
|---|---|
| 9:16 phone screen that fills the stage (default) | ✅ new: phone is now 390×693; "Tall iPhone" shape still available |
| Screen shape switch (9:16 / Tall) | ✅ new, in Preview settings |
| Wider editor panel, tighter stage padding, bigger preview scale | ✅ new: panel 400px, preview up to 1.6× |
| Format header shows Type · Platform when collapsed | ✅ |
| Platform chips: first 8 then "More platforms (+N)" | ✅ new |
| "Missing a view? Request it" link | ✅ new |

## Chat platforms (28)
WhatsApp, iMessage, Instagram DM, TikTok DM, Messenger, X DM, iOS 6 (Classic), Telegram, Snapchat, Discord, Threads DM, Reddit chat, LinkedIn, Google Messages, Signal, Meta Business Suite, LINE, KakaoTalk, Tinder, Bumble, Grindr, WeChat, Slack, Microsoft Teams, Bluesky, Viber, Hinge, Android Old. ✅ All 22 that were missing have been added.

## Contact info
| Feature | Status |
|---|---|
| Private / Group switch | ✅ new segmented switch |
| Avatar beside name and status inputs | ✅ new compact card |
| Choose a saved contact from the status line | ✅ new (opens Library) |
| Verified badge (drawn next to the name) | ✅ new |
| Your photo and name row | ✅ new |
| Unread messages stepper, shown as a badge on the back button | ✅ new |
| Save as character | ✅ |

## Other formats and platforms
| Type | Platforms | Status |
|---|---|---|
| AI Chat | ChatGPT, Claude, Gemini, Grok, Perplexity styles | ✅ 4 new styles (no logos) |
| Email | Apple Mail, Gmail, Redacted Email, Outlook | ✅ 3 new |
| Screens | Lock screen, Home screen, Call screen | ✅ Home screen new, with its own editor |
| Comments | Instagram, TikTok, YouTube, X, Facebook, Threads, Reddit, LinkedIn, TikTok reply | ✅ 5 new |
| Story | Instagram, WhatsApp status, TikTok, Snapchat | ✅ 3 new |
| Inbox | Instagram, WhatsApp, iMessage, TikTok, Messenger | ✅ 3 new |
| Activity | Instagram, TikTok, X, Facebook, Threads | ✅ 4 new |
| Feed | TikTok, Instagram Reels, Facebook Reels | ✅ 2 new |
| Profile | Instagram, WhatsApp, TikTok, X, Facebook, Snapchat, Discord | ✅ 6 new |
| Post | Instagram, TikTok, YouTube, X, Facebook, Threads, Reddit, LinkedIn | ✅ |

## Video settings popover
| Feature | Status |
|---|---|
| Play, Show end result, Restart from beginning, Full screen | ✅ new |
| Show typing indicator toggle | ✅ |
| Pause before typing: Instant / Quick / Natural / Deliberate / Custom | ✅ new |
| Typing speed 0.5× / 0.75× / 1× / 2× | ✅ |
| Master sound on/off and volume | ✅ new |
| Sound profiles: Balanced / Subtle / Punchy | ✅ new |
| Typing clicks, Sent sound, Received sound: each with on/off, volume and a preview button | ✅ new |
| Sounds mixed into the exported video | ✅ new (Web Audio, no sound files needed) |

## Text formatting in messages
| Syntax | Status |
|---|---|
| `*bold*`, `_italic_`, `+underline+`, `~strike~`, `` `code` `` | ✅ new |
| Links are coloured and underlined | ✅ new |
| `- ` lists and `> ` quotes | ✅ new |
| `{{wrong->right}}` typo fix, `{{pause:3s}}`, `{{wrong->right\|pause:5s}}` | ✅ new (the older `[1s]` and `wrong→right` still work) |
| iMessage effects `[shake]`, `[slam]`, `[loud]`, `[gentle]` | ✅ new (animated in video playback) |

## Message cards
| Feature | Status |
|---|---|
| Sender switch | ✅ |
| Date and editable time chip | ✅ new |
| Hide time on one message | ✅ new |
| Voice-note duration editable on the card | ✅ new |
| Click the text to edit | ✅ new |
| Receipt, Edited, Reaction, Reply, Duplicate, Delete, reorder | ✅ |

## Settings and app
| Feature | Status |
|---|---|
| Network types including E (EDGE) | ✅ new |
| App language: English, Español, Français, العربية, Português (BR), Deutsch, 日本語, Bahasa Indonesia, Türkçe, 简体中文, Tiếng Việt | ✅ new (main UI labels) |
| Start fresh (undoable) | ✅ new |
| Share an editable copy / share a view-only preview | ✅ new preview link |
| Projects, Gallery, Library, Export views, undo/redo, version history | ✅ |
