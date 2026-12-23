// Page content + per-page keyword research for DummyDetail.
// Volume/difficulty are directional estimates (H = high, M = medium, L = low) based on
// the niche's known SERP landscape — validate in Ahrefs / Semrush / GSC before scaling content.

export const BRAND = 'DummyDetail';

const tool = (o) => ({ type: 'tool', ...o });

export const pages = [
  {
    type: 'home', slug: '', platform: 'whatsapp', nav: 'Home',
    kw: {
      primary: 'fake chat generator', intent: 'Transactional (tool)', vol: 'H', kd: 'High',
      secondary: ['fake text message generator', 'fake chat maker', 'fake conversation generator', 'fake message generator', 'chat screenshot generator'],
      longtail: ['fake chat generator free no watermark', 'fake chat generator for videos', 'make fake text conversation online'],
    },
    title: 'Fake Chat Generator: Screenshots & Videos | DummyDetail',
    desc: 'Free fake chat generator for WhatsApp, iMessage, Instagram, Messenger, Telegram & Discord. HD PNGs, chat videos and posts — no watermark, no sign-up.',
    h1: 'Fake Chat Generator for Screenshots, Posts & Chat Videos',
    lead: 'Build realistic chat mockups for WhatsApp, iMessage, Instagram DM, Messenger, Telegram and Discord in your browser. Export HD screenshots, animated chat videos, Instagram and X post mockups — every feature is free, with no watermark and no account.',
    faqs: [
      ['Is DummyDetail really free?', 'Yes. Every feature is free: HD and 4× PNG export, long screenshots, animated chat video export up to 4K/60 FPS, carousel and batch ZIP export, the character and sticker library and the script assistant. There is no watermark and no sign-up.'],
      ['Which apps can I make fake chats for?', 'WhatsApp, iMessage, Instagram DM, Facebook Messenger, Telegram and Discord chats, plus Instagram post and X (Twitter) post mockups. Each has light and dark mode.'],
      ['Are my chats uploaded anywhere?', 'No. Everything is rendered in your browser with the HTML canvas. Images you add never leave your device; projects are saved in your browser\'s local storage.'],
      ['Can I make a fake text message video?', 'Yes. Open the Video tab, choose 9:16, 1:1, 4:5 or 16:9, then export. Typing indicators, message timing and typed-out replies are animated automatically.'],
      ['Is it legal to make fake chats?', 'Making mockups for parody, storytelling, design, education and marketing is generally fine. Using them to deceive, defame, harass or commit fraud is not — see our acceptable use policy.'],
    ],
  },
  {
    type: 'hub', slug: 'generators', nav: 'Generators',
    kw: {
      primary: 'fake screenshot generator', intent: 'Navigational / commercial', vol: 'n/a', kd: 'n/a',
      secondary: ['fake screenshot generator free', 'fake screenshot maker online', 'fake screenshot maker instagram'],
      longtail: ['fake screenshot generator snapchat'],
    },
    title: 'Fake Screenshot Generator: All 94 Free Tools | DummyDetail',
    desc: 'Every DummyDetail fake screenshot generator in one place: chats in 28 apps, posts, comments, stories, profiles, notifications, emails and chat videos. Free.',
    h1: 'Every fake screenshot generator in one place',
    lead: 'Choose what you want to make. Every generator shares the same free editor, so you can switch between app styles in one click and your edits carry over.',
  },
  tool({
    slug: 'whatsapp-chat-generator', platform: 'whatsapp', nav: 'WhatsApp', short: 'WhatsApp chats with ticks, voice notes, calls & groups.',
    kw: {
      primary: 'fake whatsapp chat generator', intent: 'Transactional (tool)', vol: 'H', kd: 'Medium',
      secondary: ['whatsapp chat generator', 'fake whatsapp chat', 'fake whatsapp message generator', 'whatsapp fake chat maker', 'whatsapp conversation generator'],
      longtail: ['fake whatsapp chat with blue ticks', 'fake whatsapp voice note', 'fake whatsapp chat dark mode', 'fake whatsapp screenshot generator'],
    },
    title: 'Fake WhatsApp Chat Generator – No Watermark | DummyDetail',
    desc: 'Make a fake WhatsApp chat screenshot or video: blue ticks, voice notes, photos, call cards, reactions and group chats. Free HD PNG, no watermark, no sign-up.',
    h1: 'Fake WhatsApp Chat Generator',
    lead: 'Recreate a WhatsApp-style conversation in seconds: set the contact, profile photo and “online” status, then add texts, photos, stickers, voice notes, call cards, reactions and blue read ticks.',
    steps: ['Type the contact name, status and upload a profile photo.', 'Add messages for “Me” and “Them” — choose text, photo, sticker, voice note or call.', 'Set times, tick status (sent, delivered, read) and emoji reactions.', 'Download an HD PNG, a full-length screenshot or an animated video.'],
    features: [['Blue ticks & timestamps', 'Single grey, double grey and blue read ticks with per-message times inside the bubble.'], ['Voice notes & calls', 'Voice note bubbles with waveform and duration, plus voice/video, missed and declined call cards.'], ['Group chats', 'Add participants with their own names, colours and avatars; names appear inside the bubbles.'], ['Light & dark mode', 'Switch between the classic beige wallpaper and dark mode, or upload your own wallpaper.'], ['Photos & stickers', 'Add images with captions and transparent stickers — saved stickers are reusable.'], ['Video export', 'Animate the chat with “typing…” in the header and export MP4/WebM up to 4K.']],
    uses: ['Texting stories for TikTok, Reels and Shorts', 'App and UX design mockups', 'Marketing screenshots and testimonials mockups', 'Classroom lessons on online safety'],
    faqs: [
      ['How do I make a fake WhatsApp chat?', 'Pick “WhatsApp” above, enter the contact name, add messages for each side, then click Download PNG. It takes under a minute and needs no account.'],
      ['Can I show blue ticks and “online”?', 'Yes. Set each of your messages to sent, delivered or read (blue ticks) and type any status, such as “online” or “last seen today at 9:12”.'],
      ['Can I make a WhatsApp group chat?', 'Turn on Group chat, add members, then pick who sends each message. Sender names show in their own colour.'],
      ['Does the screenshot have a watermark?', 'No. PNG and video exports are watermark-free.'],
      ['Can I make a WhatsApp chat video?', 'Yes — open the Video tab and export. The header shows “typing…” before each reply.'],
    ],
    related: ['group-chat-generator', 'imessage-generator', 'telegram-chat-generator', 'chat-video-maker'],
  }),
  tool({
    slug: 'imessage-generator', platform: 'imessage', nav: 'iMessage', short: 'iPhone texts with blue bubbles, tapbacks & read receipts.',
    kw: {
      primary: 'fake text message generator', intent: 'Transactional (tool)', vol: 'H', kd: 'High',
      secondary: ['fake imessage generator', 'imessage generator', 'fake iphone text generator', 'fake text generator', 'iphone text message generator'],
      longtail: ['fake text message generator iphone', 'fake imessage screenshot', 'fake text conversation generator', 'fake text message generator with read receipt'],
    },
    title: 'Fake Text Message Generator (iMessage) – Free | DummyDetail',
    desc: 'Free fake text message generator for iPhone. Make iMessage conversations with blue bubbles, tapbacks, Delivered/Read receipts and dark mode. PNG and video.',
    h1: 'Fake Text Message Generator for iPhone (iMessage)',
    lead: 'Make an iPhone-style text conversation with blue and grey bubbles, the centred contact header, tapback reactions and “Delivered” or “Read” receipts — then export it as an HD screenshot or a text message video.',
    steps: ['Enter the contact name and add a photo or initials.', 'Write the conversation, choosing “Me” (blue) or “Them” (grey) for each text.', 'Add tapbacks, a date line like “Today 9:41” and a Read receipt.', 'Download a PNG at up to 4× or export a vertical video.'],
    features: [['Realistic bubbles', 'Grouped bubbles with tails on the last message, just like a real thread.'], ['Read receipts', 'Show “Delivered” or “Read 9:41” under your latest message.'], ['Tapbacks', 'Add a reaction to any bubble — it appears on the corner.'], ['Big emoji', 'Emoji-only messages render large without a bubble.'], ['Status bar control', 'Change the clock and battery level.'], ['Long screenshots', 'Export the whole conversation as one tall image.']],
    uses: ['Funny text screenshots for social posts', 'Texting story videos', 'Product demos and app store visuals', 'Scripts and storyboards for film'],
    faqs: [
      ['What is the best free fake text message generator?', 'DummyDetail gives you every feature free — HD export, video, long screenshots and no watermark — and it runs entirely in your browser.'],
      ['Can I make the texts look like they were read?', 'Yes. Set your last message to “Read” and it shows “Read” plus the time underneath.'],
      ['Can I make green SMS bubbles?', 'The iMessage style uses blue bubbles. For a different look try the WhatsApp or Messenger generators.'],
      ['Can I add pictures to a fake text?', 'Yes. Choose the Photo type and upload an image; it renders with rounded corners like a real thread.'],
      ['Does it work on my phone?', 'Yes, the editor works in mobile browsers and downloads the PNG to your photos or files.'],
    ],
    related: ['whatsapp-chat-generator', 'texting-story-maker', 'chat-video-maker', 'instagram-dm-generator'],
  }),
  tool({
    slug: 'instagram-dm-generator', platform: 'instagram', nav: 'Instagram DM', short: 'Instagram DMs with gradient bubbles, “Seen” & reactions.',
    kw: {
      primary: 'fake instagram dm generator', intent: 'Transactional (tool)', vol: 'M', kd: 'Low',
      secondary: ['instagram dm generator', 'fake instagram chat', 'fake instagram message generator', 'fake ig dm', 'instagram chat generator'],
      longtail: ['fake instagram dm screenshot', 'fake instagram dm dark mode', 'fake instagram message with seen'],
    },
    title: 'Fake Instagram DM Generator – Free | DummyDetail',
    desc: 'Make a fake Instagram DM with the purple-blue gradient bubbles, “Seen”, reactions, photos and dark mode. Free HD PNG and chat video export, no watermark.',
    h1: 'Fake Instagram DM Generator',
    lead: 'Create an Instagram-style direct message thread with the gradient bubbles, profile photo beside their messages, “Active now”, emoji reactions and the “Seen” label.',
    steps: ['Add the username, “Active now” status and profile photo.', 'Write each message and pick who sent it.', 'Add reactions, photos and set the last message to Seen.', 'Download the PNG or export a video.'],
    features: [['Gradient bubbles', 'Your messages use the purple-to-blue gradient that shifts with scroll position.'], ['Seen label', 'Mark your latest message as Seen.'], ['Avatars in thread', 'Their profile photo appears next to the last message in each group.'], ['Reactions', 'Add any emoji reaction under a message.'], ['Dark mode', 'Pure black dark theme.'], ['Video export', 'Animated typing bubbles and replies.']],
    uses: ['Brand and influencer collab mockups', 'Story-time content', 'Social media course examples', 'UX mockups'],
    faqs: [
      ['How do I make a fake Instagram DM?', 'Choose “Instagram DM”, set the username and photo, add messages and click Download PNG.'],
      ['Can I show “Seen”?', 'Yes — set your last message status to Read and “Seen” appears below it.'],
      ['Is there a dark mode?', 'Yes, toggle Dark mode in the Style tab.'],
      ['Can I make a fake Instagram post too?', 'Yes, use the Instagram post generator for feed posts and carousels.'],
      ['Is it free?', 'Completely free, with no watermark.'],
    ],
    related: ['instagram-post-generator', 'messenger-chat-generator', 'imessage-generator', 'chat-video-maker'],
  }),
  tool({
    slug: 'messenger-chat-generator', platform: 'messenger', nav: 'Messenger', short: 'Facebook Messenger chats with “Active now” & reactions.',
    kw: {
      primary: 'fake messenger chat generator', intent: 'Transactional (tool)', vol: 'M', kd: 'Low',
      secondary: ['fake facebook messenger chat', 'fake facebook message generator', 'messenger conversation generator', 'fake messenger conversation'],
      longtail: ['fake facebook messenger screenshot', 'fake messenger chat dark mode'],
    },
    title: 'Fake Messenger Chat Generator – Free | DummyDetail',
    desc: 'Fake Messenger chat generator: blue bubbles, avatars, reactions, “Seen” and dark mode. Free HD screenshot and chat video export, no watermark.',
    h1: 'Fake Messenger Chat Generator',
    lead: 'Build a Messenger-style conversation with rounded grouped bubbles, an “Active now” header, avatars, reactions and photos — free and private in your browser.',
    steps: ['Enter the contact name, status and photo.', 'Add messages and choose the sender.', 'Add photos, reactions and a Seen label.', 'Export PNG or video.'],
    features: [['Grouped bubbles', 'Corners tighten between consecutive messages, like the real app.'], ['Active now header', 'Online dot, name and any status line.'], ['Reactions', 'Emoji reactions under bubbles.'], ['Photos', 'Images with rounded corners.'], ['Dark mode', 'Black background dark theme.'], ['Long screenshots', 'Capture the full conversation.']],
    uses: ['Customer-support mockups', 'Story content', 'Design presentations', 'Training materials'],
    faqs: [
      ['How do I make a fake Facebook Messenger chat?', 'Pick Messenger, add the contact and messages, then Download PNG.'],
      ['Can I add a group conversation?', 'Yes, enable Group chat and add members.'],
      ['Can I export a video?', 'Yes, from the Video tab in 9:16, 1:1, 4:5 or 16:9.'],
      ['Is my data private?', 'Yes, nothing is uploaded — rendering happens on your device.'],
      ['Is there a watermark?', 'No.'],
    ],
    related: ['instagram-dm-generator', 'whatsapp-chat-generator', 'group-chat-generator', 'chat-video-maker'],
  }),
  tool({
    slug: 'telegram-chat-generator', platform: 'telegram', nav: 'Telegram', short: 'Telegram chats with green ticks & classic wallpaper.',
    kw: {
      primary: 'fake telegram chat generator', intent: 'Transactional (tool)', vol: 'L', kd: 'Low',
      secondary: ['telegram chat generator', 'fake telegram message', 'telegram fake chat maker', 'fake telegram screenshot'],
      longtail: ['fake telegram chat dark mode', 'telegram conversation generator online'],
    },
    title: 'Fake Telegram Chat Generator – Free | DummyDetail',
    desc: 'Make a fake Telegram chat with green read ticks, the classic wallpaper, stickers, voice messages and dark mode. Free PNG and video export, no watermark.',
    h1: 'Fake Telegram Chat Generator',
    lead: 'Create Telegram-style chats with the familiar wallpaper, light-green outgoing bubbles, double ticks, stickers and voice messages.',
    steps: ['Set the contact name, “last seen” status and avatar.', 'Write messages for both sides.', 'Add stickers, voice messages and ticks.', 'Export as PNG or video.'],
    features: [['Classic wallpaper', 'Green gradient wallpaper in light mode, deep navy in dark mode.'], ['Channel mode', 'Turn the chat into a channel: subscriber count in the header, a view count on each post and a Mute bar instead of the message field.'], ['Read ticks', 'Single or double ticks inside each bubble.'], ['Stickers', 'Upload transparent stickers or use any emoji as a sticker.'], ['Voice messages', 'Waveform bubbles with duration.'], ['Groups', 'Coloured member names inside bubbles.'], ['Video', 'Animated replies with “typing…” status.']],
    uses: ['Crypto and community mockups', 'Story content', 'Tutorials', 'App design'],
    faqs: [
      ['How do I make a fake Telegram chat?', 'Choose Telegram, add the contact and messages, then download.'],
      ['Can I use dark mode?', 'Yes, toggle it in Style.'],
      ['Can I add stickers?', 'Yes — upload a PNG or type an emoji in a Sticker message.'],
      ['Is it free?', 'Yes, all features are free.'],
      ['Can I save my chat?', 'Yes, save it as a project in the Library tab.'],
    ],
    related: ['whatsapp-chat-generator', 'discord-message-generator', 'group-chat-generator', 'chat-video-maker'],
  }),
  tool({
    slug: 'discord-message-generator', platform: 'discord', nav: 'Discord', short: 'Discord messages with avatars, role colours & reactions.',
    kw: {
      primary: 'fake discord message generator', intent: 'Transactional (tool)', vol: 'M', kd: 'Low',
      secondary: ['discord chat generator', 'fake discord chat', 'discord message maker', 'fake discord dm', 'discord conversation generator'],
      longtail: ['fake discord message screenshot', 'fake discord chat light mode'],
    },
    title: 'Fake Discord Message Generator – Free | DummyDetail',
    desc: 'Create fake Discord messages and DMs with avatars, coloured names, timestamps, images and reactions. Free HD PNG and video export, dark & light themes.',
    h1: 'Fake Discord Message Generator',
    lead: 'Make Discord-style conversations with avatars, coloured usernames, “Today at” timestamps, images and reactions — perfect for memes, community mockups and stories.',
    steps: ['Set the DM name and your own username.', 'Add messages; turn on Group to give each member a colour.', 'Add images and reactions.', 'Download PNG or export video.'],
    features: [['Coloured names', 'Pick a colour per member like server roles.'], ['Grouped messages', 'Consecutive messages stack under one header.'], ['Reactions', 'Reaction chips with counts.'], ['Typing line', '“Alex is typing…” appears in videos.'], ['Themes', 'Dark and light.'], ['Long screenshots', 'Capture entire threads.']],
    uses: ['Gaming community memes', 'Server announcements mockups', 'Story videos', 'Moderation training'],
    faqs: [
      ['How do I make a fake Discord message?', 'Pick Discord, add your messages and click Download PNG.'],
      ['Can I change name colours?', 'Yes — enable Group chat and set a colour for each member.'],
      ['Is light mode available?', 'Yes, switch off Dark mode.'],
      ['Can I add images?', 'Yes, choose Photo as the message type.'],
      ['Is it free?', 'Yes, no watermark.'],
    ],
    related: ['telegram-chat-generator', 'group-chat-generator', 'tweet-generator', 'chat-video-maker'],
  }),
  tool({
    slug: 'group-chat-generator', platform: 'whatsapp', group: true, nav: 'Group chat', short: 'Group chats with many members, names & colours.',
    kw: {
      primary: 'fake group chat generator', intent: 'Transactional (tool)', vol: 'M', kd: 'Low',
      secondary: ['fake group chat maker', 'group chat generator', 'fake whatsapp group chat', 'fake group text generator'],
      longtail: ['fake group chat with multiple people', 'fake imessage group chat generator'],
    },
    title: 'Fake Group Chat Generator – Free, Any App | DummyDetail',
    desc: 'Make a fake group chat with unlimited members for WhatsApp, iMessage, Telegram, Messenger or Discord. Coloured names, avatars, PNG and video — free.',
    h1: 'Fake Group Chat Generator',
    lead: 'Add as many members as you like, give each one a name, colour and avatar, then switch the whole group chat between WhatsApp, iMessage, Telegram, Messenger, Instagram and Discord styles.',
    steps: ['Name the group and add members.', 'Pick the sender for each message.', 'Choose an app style and theme.', 'Download PNG or export a group chat video.'],
    features: [['Unlimited members', 'Each with name, colour and photo.'], ['Any app style', 'One click to restyle the whole group.'], ['Sender names', 'Shown inside or above bubbles depending on app.'], ['Import from text', 'Paste “Name: message” lines to build a group instantly.'], ['Characters library', 'Save recurring characters and reuse them.'], ['Video export', 'Animated group conversations.']],
    uses: ['Friend-group texting stories', 'Sitcom-style skits', 'Team chat mockups', 'Classroom role-play'],
    faqs: [
      ['How many people can be in a fake group chat?', 'There is no limit.'],
      ['Can I paste a script?', 'Yes — in the Script tab paste lines like “Sam: hi” and click Convert.'],
      ['Which apps support group chats?', 'All chat styles: WhatsApp, iMessage, Instagram, Messenger, Telegram and Discord.'],
      ['Can I make a group chat video?', 'Yes, from the Video tab.'],
      ['Is it free?', 'Yes.'],
    ],
    related: ['whatsapp-chat-generator', 'discord-message-generator', 'texting-story-maker', 'imessage-generator'],
  }),
  tool({
    slug: 'instagram-post-generator', platform: 'igpost', nav: 'Instagram post', short: 'Feed posts & carousels with likes, captions & verified badge.',
    kw: {
      primary: 'fake instagram post generator', intent: 'Transactional (tool)', vol: 'M', kd: 'Medium',
      secondary: ['instagram post maker', 'instagram post mockup', 'fake instagram post template', 'instagram post generator'],
      longtail: ['fake instagram post with verified badge', 'instagram carousel mockup generator', 'fake instagram post dark mode'],
    },
    title: 'Fake Instagram Post Generator – Free Mockups | DummyDetail',
    desc: 'Make a fake Instagram post in the current feed layout: likes, comments, shares, collab names, Ad label, music line and dark mode. Free PNG, no sign-up.',
    h1: 'Fake Instagram Post Generator',
    lead: 'Design Instagram feed post mockups in the current app layout: counts beside the like, comment, repost and share icons, “Liked by” or “Followed by” lines, collab headers, sponsored posts with a Shop Now bar, and multi-image carousels exported as a ZIP.',
    steps: ['Enter the handle, avatar and verified badge, plus a collaborator, music line or location.', 'Upload one or more images and choose 4:5, 1:1 or tall.', 'Write the caption and set the like, comment, repost and share counts.', 'Download the post as a phone screen or on its own, or all slides as a ZIP.'],
    features: [['Current feed layout', 'Counts sit beside the heart, comment, repost and share icons, with the floating tab bar below.'], ['Collabs and ads', '“Name and name” collab headers, the Ad label and a coloured Shop Now bar.'], ['Music and location', 'A music line with a note icon, or a location, under the username.'], ['Liked by / Followed by', 'Pick the line under the icons, with stacked avatars for “Followed by”.'], ['Carousels', 'Several images with dots and a “1/3” counter; export every slide.'], ['Light and dark', 'Both themes, with or without the phone frame.']],
    uses: ['Client approvals for social media managers', 'Ad creative previews', 'Portfolio mockups', 'Parody and memes'],
    faqs: [
      ['How do I make a fake Instagram post?', 'Upload your image, set the handle and caption, then Download PNG.'],
      ['Can I make a carousel?', 'Yes — upload several images and use “Download all slides (ZIP)”.'],
      ['Can I add the verified badge?', 'Yes, tick Verified.'],
      ['Is it free?', 'Yes, including carousel export.'],
      ['What size is the export?', 'Up to 4× — 1560px wide.'],
    ],
    related: ['tweet-generator', 'instagram-dm-generator', 'texting-story-maker', 'generators'],
  }),
  tool({
    slug: 'tweet-generator', platform: 'xpost', nav: 'Tweet / X post', short: 'X (Twitter) posts with views, likes & verified badges.',
    kw: {
      primary: 'fake tweet generator', intent: 'Transactional (tool)', vol: 'H', kd: 'Medium',
      secondary: ['tweet generator', 'fake x post generator', 'fake twitter post generator', 'tweet mockup', 'fake tweet maker'],
      longtail: ['fake tweet generator with verified badge', 'fake tweet with image', 'fake tweet dark mode'],
    },
    title: 'Fake Tweet Generator – Free X Post Maker | DummyDetail',
    desc: 'Make a fake tweet / X post with blue, gold or grey check, image, views, reposts, likes and bookmarks. Light or dark. Free HD PNG, no watermark.',
    h1: 'Fake Tweet Generator (X Post Maker)',
    lead: 'Create a realistic X (Twitter) post with display name, handle, verification badge, text, image, timestamp, views and engagement counts.',
    steps: ['Set the name, handle, avatar and badge.', 'Write the post and optionally add an image.', 'Set the time, date, views and counts.', 'Download a crisp PNG.'],
    features: [['Badges', 'Blue, gold (business) or grey (government) check.'], ['Images', 'Attach an image with rounded corners.'], ['Engagement', 'Views, reposts, quotes, likes and bookmarks.'], ['Light & dark', 'Both themes.'], ['Long posts', 'Text wraps naturally, no length limit.'], ['4× export', 'Sharp enough for slides and video.']],
    uses: ['Slides and presentations', 'Video essays and news explainers', 'Marketing mockups', 'Satire'],
    faqs: [
      ['How do I make a fake tweet?', 'Fill in the name, handle and text, then Download PNG.'],
      ['Can I add a verified check?', 'Yes — blue, gold or grey.'],
      ['Can I add an image to the tweet?', 'Yes, upload one in the Post tab.'],
      ['Is there dark mode?', 'Yes.'],
      ['Is it free?', 'Yes, no watermark.'],
    ],
    related: ['instagram-post-generator', 'discord-message-generator', 'imessage-generator', 'generators'],
  }),
  tool({
    slug: 'instagram-comment-generator', platform: 'igcomments', kind: 'comments', nav: 'Instagram comments', short: 'Instagram comment sections with likes, replies & pins.',
    kw: {
      primary: 'fake instagram comment generator', intent: 'Transactional (tool)', vol: 'M', kd: 'Low',
      secondary: ['instagram comment generator', 'fake instagram comments', 'instagram comment maker', 'instagram comment template', 'fake ig comment'],
      longtail: ['fake instagram comment generator with replies', 'instagram comment mockup png', 'fake pinned instagram comment', 'instagram comment generator dark mode'],
    },
    title: 'Fake Instagram Comment Generator – Free Maker | DummyDetail',
    desc: 'Make fake Instagram comments with usernames, photos, likes, replies, verified badges and pinned comments. Light or dark mode, free HD PNG, no watermark.',
    h1: 'Fake Instagram Comment Generator',
    lead: 'Build a realistic Instagram comment sheet: add comments and replies, set likes and time, pin a comment, mark the creator and switch between light and dark.',
    steps: ['Set the post owner and total comment count.', 'Add comments with username, photo, text, time and likes.', 'Add replies, pin a comment or tick “Liked by creator”.', 'Download a crisp PNG.'],
    features: [['Replies', 'Threaded replies with “View more replies”.'], ['Pinned comments', 'The pin label, just like the app.'], ['Verified badges', 'Blue check on any username.'], ['Likes', 'Like counts and red-heart state.'], ['Light & dark', 'Both themes.'], ['4× export', 'Sharp PNG for Reels, slides and thumbnails.']],
    uses: ['Reaction videos and Reels', 'Social proof mockups for ads', 'Presentations about community', 'Parody and memes'],
    faqs: [
      ['How do I make a fake Instagram comment?', 'Type the username and comment, set likes and time, then click Download PNG.'],
      ['Can I add replies?', 'Yes — click “Add reply” under any comment.'],
      ['Can I pin a comment?', 'Yes, tick Pinned on the comment.'],
      ['Can I upload profile photos?', 'Yes, every comment and reply can have its own photo.'],
      ['Is it free?', 'Yes, with no watermark and no sign-up.'],
    ],
    related: ['tiktok-comment-generator', 'youtube-comment-generator', 'instagram-post-generator', 'instagram-dm-generator'],
  }),
  tool({
    slug: 'tiktok-comment-generator', platform: 'ttcomments', kind: 'comments', nav: 'TikTok comments', short: 'TikTok comments with Creator labels, likes & replies.',
    kw: {
      primary: 'fake tiktok comment generator', intent: 'Transactional (tool)', vol: 'M', kd: 'Low',
      secondary: ['tiktok comment generator', 'tiktok comment template', 'fake tiktok comments', 'tiktok comment maker', 'tiktok reply to comment template'],
      longtail: ['tiktok comment template png', 'fake tiktok comment for video reply', 'tiktok comment generator with creator label', 'tiktok comment overlay'],
    },
    title: 'Fake TikTok Comment Generator – Free Maker | DummyDetail',
    desc: 'Create fake TikTok comments with the Creator label, likes, replies and “liked by creator”. Perfect for reply-to-comment videos. Free HD PNG, no watermark.',
    h1: 'Fake TikTok Comment Generator',
    lead: 'Make a TikTok comment section — or a single comment for a “reply to comment” video — with usernames, photos, likes, replies and the pink Creator label.',
    steps: ['Set the total comment count.', 'Add comments with name, photo, text, time and likes.', 'Tick Creator or “Liked by creator” where you need it.', 'Download a PNG and drop it into your edit.'],
    features: [['Creator label', 'The pink Creator tag on the owner’s replies.'], ['Liked by creator', 'Heart marker on comments the creator liked.'], ['Replies', 'Threaded replies and “View replies” rows.'], ['Like counts', 'Any number or text, like 12.4K.'], ['Light & dark', 'Both themes.'], ['4× export', 'Crisp enough for 4K video.']],
    uses: ['Reply-to-comment videos', 'Storytime and reaction content', 'Ad creatives', 'Memes'],
    faqs: [
      ['How do I make a fake TikTok comment?', 'Enter the username, comment, time and likes, then download the PNG.'],
      ['Can I make a single comment for a reply video?', 'Yes — delete the other comments and export just one.'],
      ['Can I show the Creator label?', 'Yes, tick Creator on any comment or reply.'],
      ['Does it support dark mode?', 'Yes.'],
      ['Is it free?', 'Yes, no watermark, no account.'],
    ],
    related: ['instagram-comment-generator', 'youtube-comment-generator', 'texting-story-maker', 'chat-video-maker'],
  }),
  tool({
    slug: 'youtube-comment-generator', platform: 'ytcomments', kind: 'comments', nav: 'YouTube comments', short: 'YouTube comments with pins, hearts & thumbs.',
    kw: {
      primary: 'fake youtube comment generator', intent: 'Transactional (tool)', vol: 'M', kd: 'Low',
      secondary: ['youtube comment generator', 'youtube comment template', 'fake youtube comments', 'youtube comment maker', 'youtube comment mockup'],
      longtail: ['fake youtube comment with heart', 'pinned youtube comment generator', 'youtube comment template png', 'youtube comment generator dark mode'],
    },
    title: 'Fake YouTube Comment Generator – Free Maker | DummyDetail',
    desc: 'Make fake YouTube comments with pinned labels, creator hearts, thumbs up counts, verified names and replies. Light or dark, free HD PNG with no watermark.',
    h1: 'Fake YouTube Comment Generator',
    lead: 'Recreate a YouTube comment section: pinned comment, creator heart, highlighted channel-owner name, like counts and reply threads — in light or dark theme.',
    steps: ['Set the channel owner and total comment count.', 'Add comments with name, photo, text, time and likes.', 'Pin a comment, add a creator heart or replies.', 'Download a crisp PNG.'],
    features: [['Pinned by owner', 'The “Pinned by @channel” line.'], ['Creator heart', 'The small heart with the owner’s avatar.'], ['Owner highlight', 'Channel-owner name shown as a pill.'], ['Thumbs', 'Like counts with thumbs up and down.'], ['Replies', '“N replies” rows and reply threads.'], ['Light & dark', 'Both themes.']],
    uses: ['Video thumbnails and intros', 'Comment-reading videos', 'Presentations', 'Parody'],
    faqs: [
      ['How do I make a fake YouTube comment?', 'Type the name, comment, time and likes, then click Download PNG.'],
      ['Can I add the creator heart?', 'Yes, tick “Creator ♥” on the comment.'],
      ['Can I pin a comment?', 'Yes, tick Pinned.'],
      ['Is there a dark theme?', 'Yes, toggle Dark mode.'],
      ['Is it free?', 'Yes — no watermark and nothing to install.'],
    ],
    related: ['instagram-comment-generator', 'tiktok-comment-generator', 'tweet-generator', 'chat-video-maker'],
  }),
  tool({
    slug: 'chat-video-maker', platform: 'imessage', tab: 'Video', nav: 'Chat video', short: 'Animated text message videos up to 4K/60 FPS.',
    kw: {
      primary: 'fake chat video maker', intent: 'Transactional (tool)', vol: 'M', kd: 'Medium',
      secondary: ['text message video maker', 'chat animation maker', 'fake text conversation video', 'imessage video generator', 'text conversation video maker'],
      longtail: ['fake text message video maker free no watermark', 'animated chat video for tiktok', 'whatsapp chat video maker'],
    },
    title: 'Fake Chat Video Maker – Up to 4K, Free | DummyDetail',
    desc: 'Turn any chat into an animated text message video with typing indicators. Export 9:16, 1:1, 4:5 or 16:9 up to 4K/60 FPS. Free, no watermark.',
    h1: 'Fake Chat Video Maker',
    lead: 'Write the conversation once and DummyDetail animates it: typing bubbles, typed-out replies, message pop-ins and auto-scroll. Export vertical videos for TikTok, Reels and Shorts — free and watermark-free.',
    steps: ['Write or paste your conversation.', 'Open the Video tab and choose format, resolution and speed.', 'Fine-tune delays per message if needed and press Play to preview.', 'Click Export video and wait for the real-time render.'],
    features: [['All formats', '9:16, 1:1, 4:5, 16:9 or phone-only.'], ['Up to 4K / 60 FPS', '720p to 2160p.'], ['Typing indicators', 'Bubbles or “typing…” headers per app.'], ['Typed replies', 'Your messages are typed into the input bar before sending.'], ['Per-message timing', 'Override the delay for dramatic pauses.'], ['Every app', 'WhatsApp, iMessage, Instagram, Messenger, Telegram, Discord.']],
    uses: ['Texting stories for TikTok & Reels', 'YouTube Shorts', 'Ads and promos', 'Explainer videos'],
    faqs: [
      ['How do I make a text message video?', 'Write the chat, open Video, pick 9:16 and click Export video.'],
      ['What file format do I get?', 'MP4 where your browser supports it (Chrome, Edge, Safari), otherwise WebM.'],
      ['Is there a watermark?', 'No, never.'],
      ['How long does export take?', 'Videos render in real time, so a 30-second chat takes about 30 seconds.'],
      ['Can I add background music?', 'Add music in your video editor or the app you post to; the export is silent so audio stays flexible.'],
    ],
    related: ['texting-story-maker', 'imessage-generator', 'whatsapp-chat-generator', 'group-chat-generator'],
  }),
  tool({
    slug: 'texting-story-maker', platform: 'imessage', tab: 'Script', story: true, nav: 'Texting stories', short: 'Script, animate & export viral texting stories.',
    kw: {
      primary: 'texting story maker', intent: 'Transactional (tool)', vol: 'M', kd: 'Low',
      secondary: ['text story video maker', 'texting story generator', 'chat story maker', 'texting story app', 'text story maker'],
      longtail: ['how to make texting stories', 'texting story ideas', 'texting story maker free no watermark'],
    },
    title: 'Texting Story Maker – Free Text Story Videos | DummyDetail',
    desc: 'Texting story maker: generate a script or paste your own, animate it and export a 9:16 video for TikTok, Reels and Shorts. Free, no watermark.',
    h1: 'Texting Story Maker',
    lead: 'Go from idea to finished vertical video: generate a story script (funny, drama, romance, horror, mystery or prank), edit it, then export an animated 9:16 texting story.',
    steps: ['Open the Script tab and generate a story — or paste your own “Name: message” lines.', 'Edit lines, add pauses and reactions.', 'Switch to Video, pick 9:16 and preview.', 'Export and add music in your editing app.'],
    features: [['Script assistant', 'Starter scripts in six genres with your names.'], ['Import from text', 'Paste a script and it becomes a chat.'], ['Dramatic pauses', 'Per-message delay control.'], ['Character library', 'Reuse your recurring characters.'], ['Every chat style', 'iMessage, WhatsApp, Instagram and more.'], ['Batch export', 'Save episodes as projects; export all as a ZIP.']],
    uses: ['TikTok & Reels series', 'YouTube Shorts channels', 'Writing practice', 'Ad hooks'],
    faqs: [
      ['How do you make a texting story?', 'Write a hook in the first message, build tension, end on a twist. Generate or paste the script, then export a 9:16 video.'],
      ['What makes a texting story go viral?', 'A strong first line, short messages, a reveal near the end and pacing — use delays to create suspense.'],
      ['Can I use my own characters?', 'Yes, save names and avatars in the Library tab.'],
      ['Is it free?', 'Yes, including video export.'],
      ['What length works best?', '20–45 seconds, roughly 10–18 messages.'],
    ],
    related: ['chat-video-maker', 'imessage-generator', 'group-chat-generator', 'whatsapp-chat-generator'],
  }),
  {
    type: 'pricing', slug: 'pricing', nav: 'Why it\'s free',
    kw: {
      primary: 'free fake chat generator', intent: 'Commercial investigation', vol: 'M', kd: 'Medium',
      secondary: ['fake chat generator no watermark', 'free chat video maker no watermark', 'fake text generator free'],
      longtail: ['fake chat generator without watermark', 'free alternative to paid fake chat apps'],
    },
    title: 'Free Forever: Why DummyDetail Costs $0 | DummyDetail',
    desc: 'Why DummyDetail is free forever: it renders on your device, so PNG, 4K video, carousels and batch export cost nothing. No watermark, no sign-up.',
    h1: 'Free forever: here’s why',
    lead: 'No trials, no passes, no subscriptions. Features that other fake chat tools lock behind “Pro” are free here.',
  },
  { type: 'page', slug: 'whats-new', nav: 'What’s new',
    kw: { primary: 'dummydetail updates', intent: 'Navigational', vol: 'n/a', kd: 'n/a', secondary: [], longtail: [] },
    title: 'What’s New in DummyDetail | DummyDetail', desc: 'Recent DummyDetail updates: new message types, video scenes, GIF export, new screens and editor improvements, newest first.', h1: 'What’s new',
    body: `<p class="answer"><strong>A list of what changed in DummyDetail, newest first.</strong> Everything listed is free and works in your browser.</p>
<h2 id="2026-12-18">18 December 2026</h2>
<ul>
  <li><strong>New message types:</strong> files and documents, contact cards, link previews, “Forwarded” and “Forwarded many times” labels, group events such as “Sam added Priya”, @mentions, “Opened” view-once photos, and thread replies in Discord and Slack.</li>
  <li><strong>Video scenes:</strong> start on a lock-screen notification, continue with a second chat from a share link, and end on an incoming call, with a slide between scenes. Plus finger taps, a title and captions, your own background music and your own face in a corner.</li>
  <li><strong>New screens:</strong> a missed calls list (iPhone or Android style), an Android notification shade, and a dating match screen with a matches list.</li>
  <li><strong>Faster work:</strong> searchable templates on every chat page, this chat in 8 apps as one ZIP, many versions from a CSV spreadsheet, view-only share links, an optional “Fictional mockup” label, and “Duplicate as” another app in the studio.</li>
  <li><strong>Earlier the same day:</strong> polls, locations, story replies, edited messages, animated GIFs, GIF export, phone frames, screens ZIP, undo on generator pages, sound styles, WhatsApp channels and communities, Telegram channel mode, more cartoon avatar options, keyboard access and an offline note.</li>
  <li><strong>Snapchat:</strong> a redesigned story, Snap status cards, streaks, a chat list with streaks, and the X DM layout updated.</li>
</ul>
<h2 id="2026-12-17">17 December 2026</h2>
<ul>
  <li><strong>Use the phone itself:</strong> type into the phone’s message bar, add photos from its + button, swipe a message to reply, long-press to react.</li>
  <li><strong>Live details:</strong> typing indicator, read receipts, online and “last seen” status, and voice and video calls from the chat header.</li>
  <li><strong>Instagram DM:</strong> the newer iOS look, with header icons you can replace.</li>
</ul>
<h2 id="2026-12-14">14 December 2026</h2>
<ul>
  <li><strong>iPhone lock screen</strong> in the newer iOS layout.</li>
  <li><strong>Editor:</strong> the add sheet stays open, the chat preview scrolls, and replies are easier to make.</li>
</ul>
<p>Have an idea? <a href="mailto:dummydetaills@gmail.com?subject=DummyDetail%20idea">Email us</a>.</p>` },
  { type: 'page', slug: 'examples', nav: 'Examples', examples: true,
    kw: { primary: 'fake chat examples', intent: 'Informational', vol: 'n/a', kd: 'n/a', secondary: [], longtail: [] },
    title: 'Chat Mockup Examples | DummyDetail', desc: 'Example chat mockups made with DummyDetail: WhatsApp, iMessage, Snapchat, Discord, lock screens and more. All fictional; open any of them in the editor.', h1: 'Examples',
    body: `<p class="answer"><strong>These examples are made by us with DummyDetail’s own sample text. Every person, group and message in them is fictional.</strong> Open any example in the editor to change it.</p>
<!--EXAMPLES-->
<p>Use mockups for stories, design, teaching and parody. Don’t present them as real conversations. See the <a href="/acceptable-use/">acceptable use policy</a>.</p>` },
  { type: 'page', slug: 'about', nav: 'About', noindexNot: true,
    kw: { primary: 'dummydetail', intent: 'Navigational', vol: 'L', kd: 'Low', secondary: [], longtail: [] },
    title: 'About: Who Makes DummyDetail and How | DummyDetail', desc: 'What DummyDetail is, who builds it, how it keeps your chats private on your device, and how to use it responsibly.', h1: 'About DummyDetail',
    body: `<p class="answer"><strong>DummyDetail is a free, browser-based fake chat generator for creating chat screenshots and animated chat videos in WhatsApp, iMessage, Instagram, Discord and other styles, with no watermark or sign-up.</strong> It is built for creators, designers, marketers, teachers and writers who need realistic chat visuals for clearly fictional or illustrative work.</p>
<h2>Who is behind DummyDetail?</h2>
<p>DummyDetail is an independent project, designed, built and maintained by an independent developer. It is not a company product and has no investors or advertisers.</p>
<!-- TODO(owner): add the maintainer's name, a short bio and a link to a public profile here, and as the Person author in guide schema. -->
<h2>How does it keep my chats private?</h2>
<p>Everything you make is drawn by your own browser using the HTML canvas. Your conversations, photos, characters and projects are stored in your browser's local storage on your device. They are never uploaded to our servers, and there is no account to log in to. Videos are recorded in the browser too.</p>
<p>Our host keeps standard server logs (such as IP address and pages requested) for security. See the <a href="/privacy/">privacy policy</a> for details and the <a href="/terms/">terms of use</a> for the rules that apply to everyone.</p>
<h2>Why is it free?</h2>
<p>Because rendering happens on your device, each export costs us nothing. There is no paid plan and no watermark. <a href="/pricing/">Read why it's free</a>.</p>
<h2>What is it for, and what isn't it for?</h2>
<p>DummyDetail is for entertainment, storytelling, parody, design mockups and teaching, for example texting-story videos, app and UX mockups, presentations and online-safety lessons. It must not be used to fabricate evidence, impersonate real people or businesses, or to harass, defame or defraud anyone. Read the <a href="/acceptable-use/">acceptable use policy</a> and our guide on <a href="/guides/how-to-spot-a-fake-chat-screenshot/">how to spot a fake chat screenshot</a>.</p>
<h2>Is DummyDetail affiliated with WhatsApp, Apple or Meta?</h2>
<p>No. DummyDetail is independent and is not affiliated with, endorsed by or sponsored by Meta, WhatsApp, Instagram, Apple, Telegram, Discord, TikTok, YouTube or X. Product names are used only to describe the style of each mockup.</p>
<h2 id="contact">How can I contact you?</h2>
<p>Email <a href="mailto:dummydetaills@gmail.com?subject=DummyDetail">dummydetaills@gmail.com</a> to report a bug, request a new app style, suggest a feature or report misuse of a mockup.</p>
<p class="contact-btns"><a class="btn btn-primary" href="mailto:dummydetaills@gmail.com?subject=DummyDetail">Email us</a></p>` },
  { type: 'page', slug: 'acceptable-use', nav: 'Acceptable use',
    kw: { primary: 'is it legal to make fake text messages', intent: 'Informational', vol: 'L', kd: 'Low', secondary: ['fake chat acceptable use'], longtail: [] },
    title: 'Acceptable Use: Making Mockups Responsibly | DummyDetail', desc: 'What you can and can\'t do with DummyDetail mockups: parody, design and storytelling are fine; fraud, impersonation, harassment and fake evidence are not.', h1: 'Acceptable Use Policy',
    body: '<p>DummyDetail mockups are for <strong>creative, educational, design and entertainment</strong> use: texting stories, parody, UI/UX mockups, presentations, marketing concepts and teaching.</p><h2>Not allowed</h2><ul><li>Fabricating evidence for legal, workplace, school, insurance or financial matters.</li><li>Impersonating real people or businesses to deceive, scam or extort.</li><li>Harassment, defamation, bullying or spreading misinformation.</li><li>Phishing, fake payment or fake support conversations used to trick people.</li></ul><p>When posting mockups publicly, label them as fiction or parody where people could be misled. Laws differ by country; you are responsible for how you use what you create.</p>' },
  { type: 'page', slug: 'privacy', nav: 'Privacy',
    kw: { primary: 'dummydetail privacy', intent: 'Navigational', vol: 'L', kd: 'Low', secondary: [], longtail: [] },
    title: 'Privacy Policy | DummyDetail', desc: 'DummyDetail renders everything locally in your browser. We do not upload your chats or images.', h1: 'Privacy Policy',
    body: '<p>DummyDetail runs in your browser. Conversations, images, projects, characters and stickers are stored only in your browser\'s local storage and are never uploaded to our servers.</p><p>Our host may keep standard server logs (IP address, user agent, pages requested) for security and performance. We use Google Tag Manager to load analytics tools that count visits and see which pages are used. These tools are provided by Google, may set cookies and receive standard browser information such as your IP address, device type and the pages you view. They never receive the content of your chats, images or projects, which stay on your device. You can block or delete cookies in your browser settings. Google\u2019s <a href="https://policies.google.com/privacy" rel="noopener">privacy policy</a> applies to that data.</p><p>Clearing your browser data deletes your saved projects. Use “Export JSON” in the Library tab to keep backups.</p>' },
  { type: 'page', slug: 'terms', nav: 'Terms',
    kw: { primary: 'dummydetail terms', intent: 'Navigational', vol: 'L', kd: 'Low', secondary: [], longtail: [] },
    title: 'Terms of Use | DummyDetail', desc: 'Terms for using DummyDetail, the free browser studio for chat, post and video mockups: what you may make, what is not allowed, and your responsibilities.', h1: 'Terms of Use',
    body: '<p><strong>Entertainment purposes only.</strong> DummyDetail is designed for entertainment, parody, storytelling, design and education. Everything created with it is a fictional mockup and does not depict real conversations, people or events. You must not present your mockups as genuine or use them to deceive, defame, harass or impersonate anyone, or for fraud or any other unlawful purpose.</p><p>DummyDetail is provided free and “as is”, without warranties. You own the content you create and are responsible for using it lawfully and in line with our <a href="/acceptable-use/">acceptable use policy</a>.</p><p>All trademarks belong to their owners. DummyDetail is not affiliated with any messaging or social media platform.</p>' },
];

pages.push({ type: 'app', slug: 'app', nav: 'Studio', noindex: true,
  kw: { primary: 'chat mockup studio', intent: 'App (noindex — tool pages own the keywords)', vol: '—', kd: '—', secondary: [], longtail: [] },
  title: 'Studio: Chat, Post & Video Editor | DummyDetail', desc: 'Full-screen DummyDetail editor for chat screenshots, chat videos and social post mockups.', h1: 'DummyDetail Studio' });

export const toolPages = pages.filter((p) => p.type === 'tool');
export const bySlug = Object.fromEntries(pages.map((p) => [p.slug, p]));
