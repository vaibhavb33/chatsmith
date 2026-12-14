// Extra, page-specific landing copy (answer-first intro, question-led sections, more FAQs).
// Every claim here must match what the studio actually does. No invented numbers.

export const ENTITY = 'DummyDetail is a free, browser-based fake chat generator for creating chat screenshots and animated chat videos in WhatsApp, iMessage, Instagram, Discord and other styles, with no watermark or sign-up.';

export const FACTS = [
  '81 mockup styles: 28 chat apps, 8 social post styles, 9 comment styles and 36 others such as AI chats, inboxes, profiles and lock screens.',
  '14 dedicated generators, each opening the studio preset to its platform.',
  'Chat video export up to 2160p (4K) at 30 or 60 fps, in 9:16, 1:1, 4:5 or 16:9.',
  'PNG export at 1×, 2×, 3× or 4× size, plus full-length (long) screenshots.',
  'Renders 100% on your device with the HTML canvas; chats and images are never uploaded.',
  'Every feature is free, with no watermark and no account.',
];

export const EXTRA = {
  'whatsapp-chat-generator': {
    answer: 'A fake WhatsApp chat generator recreates the look of a WhatsApp conversation so you can make a screenshot or video mockup. In DummyDetail you set the contact, photo and status, write both sides, pick tick status and reactions, and export a PNG or video. It is free, has no watermark and runs in your browser.',
    qa: [
      ['Can I make a fake WhatsApp chat without a watermark?', 'Yes. Every PNG, long screenshot and video you export from DummyDetail is watermark-free, and there is no paid tier that removes one. You do not need an account either: the chat is drawn on your device and saved in your browser, so nothing is uploaded.', 'That matters for creators who post texting stories every day, and for designers dropping a chat into a slide or app mockup, because a watermark is the first thing that makes a mockup look unfinished.'],
      ['Does it look like the current WhatsApp on iPhone and Android?', 'It has separate iPhone and Android layouts. The iPhone style uses the newer rounded bubbles with the tail at the bottom, a floating header capsule and a near-black dark mode. The Android style keeps the classic top tails, a solid header and the green mic button.', 'Switch between them under Preview → OS. You can also edit the status bar (time, signal, battery), the unread count on the back button and the doodle wallpaper.'],
    ],
    faqs: [
      ['Can I add a reply quote to a message?', 'Yes. Set any message to reply to an earlier one and the quoted name and text appear inside the bubble, as in WhatsApp.'],
      ['Can I change the WhatsApp wallpaper?', 'Yes. Keep the default doodle pattern, turn it off, or upload your own image as the chat background.'],
    ],
  },
  'imessage-generator': {
    answer: 'A fake text message generator makes an iPhone-style Messages conversation you can save as an image or video. DummyDetail draws blue iMessage or green SMS bubbles, tapback reactions and the Delivered or Read receipt, with the contact photo above the thread. It is free, needs no sign-up and adds no watermark.',
    qa: [
      ['Can I make green bubbles instead of blue?', 'Yes. Blue bubbles show an iMessage conversation and green bubbles show a regular SMS or RCS text. Set the outgoing bubble colour in the colour settings, and set your own colours for both sides if you are matching a brand or a storyboard.', 'The receipt under your last message changes to match, for example "Delivered" or "Read 9:41", and you can hide it if you want a cleaner shot.'],
      ['How do I make a fake iPhone text video for TikTok?', 'Write the conversation, open the Video tab, choose 9:16 and press Export. Each reply appears after a typing bubble, the thread scrolls on its own and you get an MP4 up to 4K at 60 fps, ready for TikTok, Reels or Shorts.', 'For a longer story, add short pauses between messages so viewers have time to read, and use the Texting Story Maker if you want help writing the script.'],
    ],
    faqs: [
      ['Can I add tapback reactions like a heart or "Ha Ha"?', 'Yes. Add a reaction to any message and it appears in the corner of the bubble, as tapbacks do on iPhone.'],
      ['Can I show the iPhone status bar with my own time and battery?', 'Yes. Tap the time, signal or battery at the top of the preview to edit them, or hide the status bar completely.'],
    ],
  },
  'instagram-dm-generator': {
    answer: 'A fake Instagram DM generator recreates an Instagram direct-message thread for screenshots and videos. In DummyDetail you set the username, profile photo and active status, add messages, photos, stickers and heart reactions, and export a PNG or chat video. It is free and private, with no watermark.',
    qa: [
      ['Can I add a verified badge to the Instagram profile?', 'Yes. Turn on Verified in Contact info and the blue badge appears next to the name in the header. Use it for clearly fictional characters or your own account mockups, not to make a real person or brand appear to be messaging someone.', 'The header also shows the profile photo and a status line such as "Active now", which you can rewrite freely.'],
      ['Is it good for Reels-style texting stories?', 'Yes. Export the DM thread as a 9:16 video and messages pop in one at a time with a typing indicator. That vertical format is what Reels, TikTok and Shorts expect, so you can upload it without cropping.', 'If you also need the original post the DMs are reacting to, make it in the Instagram Post Generator and keep both in one project.'],
    ],
    faqs: [
      ['Can I send photos and stickers in the DM?', 'Yes. Add photo messages from your device and stickers from the built-in library or your own uploads.'],
    ],
  },
  'messenger-chat-generator': {
    answer: 'A fake Messenger chat generator makes a Facebook Messenger-style conversation you can export as an image or video. DummyDetail gives you the coloured outgoing bubbles, rounded grouping, profile photo with an active dot, reactions and photos. Everything is free, has no watermark and runs in your browser.',
    qa: [
      ['Can I change the Messenger bubble colour?', 'Yes. Messenger lets people pick a chat theme, so the studio lets you set your own colours for outgoing and incoming bubbles, along with light or dark mode. Start from the default blue-purple and change it in the Style tab.', 'This is handy when you need the conversation to match a brand palette in a presentation or ad concept.'],
      ['Can I show that the other person is active now?', 'Yes. Type "Active now" or any other status in Contact info. The green active dot appears on the profile photo in the header, as in Messenger.', 'You can also set a status such as "Active 5m ago" for a different moment in your story.'],
    ],
    faqs: [
      ['Can I add photos and reactions?', 'Yes. Add photo messages and emoji reactions to any message.'],
    ],
  },
  'telegram-chat-generator': {
    answer: 'A fake Telegram chat generator recreates a Telegram conversation for screenshots or chat videos. DummyDetail draws the Telegram header with the avatar, the doodle wallpaper, tick marks, replies, photos and stickers, in light or dark mode, on iPhone or Android. It is free, needs no account and adds no watermark.',
    qa: [
      ['Does it include the Telegram doodle background?', 'Yes. The chat background uses a doodle pattern in Telegram\'s style, tuned separately for light and dark mode. You can turn it off for a flat colour or upload your own wallpaper image.', 'The pattern is drawn by the studio, so it stays sharp at 2×, 3× and 4× export sizes.'],
      ['Can I make a Telegram channel or group style chat?', 'Yes for groups: turn on Group chat, add members with their own names, colours and photos, and choose who sends each message. Sender names then appear above their messages.', 'There is no fixed limit on the number of members, so large group scenes are possible.'],
    ],
    faqs: [
      ['Is there an Android Telegram layout?', 'Yes. Switch Preview → OS to Android for the coloured top bar and Android input field.'],
    ],
  },
  'discord-message-generator': {
    answer: 'A fake Discord message generator recreates a Discord DM or channel conversation for screenshots and videos. DummyDetail shows avatars and display names beside each message, timestamps, the "beginning of your direct message history" intro, reactions and images, in Discord\'s dark theme. It is free, private and has no watermark.',
    qa: [
      ['Why do Discord messages look different from other chats?', 'Discord does not use bubbles. Each message group starts with the avatar, display name and time, and the text sits on the background. DummyDetail draws that flat layout, which is why Discord mockups read as Discord even at a glance.', 'Messages from the same person in a row are grouped under one name, as in the real app.'],
      ['Can I make a Discord server channel conversation?', 'Yes. Turn on Group chat and add each member with their own name and avatar. Use the header title as the channel name, for example "#general", and pick who sends each message.', 'For Discord-style video content, export the conversation as a 9:16 or 16:9 video with messages appearing one by one.'],
    ],
    faqs: [
      ['Is there a light theme?', 'Yes. Turn off Dark mode in the preview settings for Discord\'s light theme.'],
    ],
  },
  'group-chat-generator': {
    answer: 'A fake group chat generator makes a multi-person conversation in the style of WhatsApp, iMessage, Telegram, Messenger and other apps. In DummyDetail you add members with their own names, colours and photos, then choose who sends each message. There is no fixed member limit, and every export is free and watermark-free.',
    qa: [
      ['How do I make a group chat with many people?', 'Turn on Group chat, press "+ Add member" for each person and give them a name, colour and photo. When you write a message, pick the sender from the list. Names and avatars then appear the way that app shows them, for example coloured names inside WhatsApp bubbles.', 'You can switch the whole group conversation to another app style at any time and keep all the members.'],
      ['Can I turn a group chat into a video?', 'Yes. Open the Video tab to export the group conversation as a 9:16, 1:1, 4:5 or 16:9 video. Typing indicators show before replies, which makes multi-person arguments and plot twists easy to follow.', 'Use pauses between messages to control the pacing of the story.'],
    ],
    faqs: [
      ['Does group chat work in every app style?', 'Yes. Group chat works across the chat styles, so you can switch the same group between WhatsApp, iMessage, Telegram and others.'],
    ],
  },
  'instagram-post-generator': {
    answer: 'A fake Instagram post generator creates an Instagram-style feed post mockup. In DummyDetail you set the account name, profile photo and verified badge, add one or more photos, write the caption, and choose likes, comments and the date. You can export the post as a PNG or a carousel ZIP, free and without a watermark.',
    qa: [
      ['Can I make an Instagram carousel mockup?', 'Yes. Add several images to the post and the dots under the photo show a carousel. Export every slide at once as a ZIP, ready for a pitch deck or a content plan.', 'Each slide is rendered at the size you choose, up to 4×, so it stays sharp in presentations.'],
      ['Who uses Instagram post mockups?', 'Social media managers use them to preview captions and images before publishing, designers put them in brand decks, and teachers use them to discuss how posts are presented online. Clearly fictional mockups are fine for all of these.', 'Do not use a mockup to make it look as if a real person or brand posted something they did not.'],
    ],
    faqs: [
      ['Can I add comments under the post?', 'Yes. Use the Instagram Comment Generator to build the comment thread, with replies and likes.'],
    ],
  },
  'tweet-generator': {
    answer: 'A fake tweet generator makes an X (Twitter) post mockup. In DummyDetail you set the display name, handle, avatar and verified badge, write the post, add an image, and set the date, views, reposts, quotes, likes and bookmarks. You can export a PNG for free with no watermark, and nothing is uploaded.',
    qa: [
      ['Can I show the views, reposts and likes on a tweet?', 'Yes. Every number under the post is editable: views, reposts, quotes, likes and bookmarks, along with the date and time line. Leave a count blank to hide it.', 'For honesty, keep invented engagement numbers to clearly fictional or illustrative posts.'],
      ['Is it the new X design or the old Twitter one?', 'It follows the current X post layout, in light or dark mode. The verified badge, handle and date are styled the way X shows them today.', 'Use the X replies style if you need the conversation under a post.'],
    ],
    faqs: [
      ['Can I add an image to the tweet?', 'Yes. Upload an image and it appears in the post with rounded corners, as on X.'],
    ],
  },
  'instagram-comment-generator': {
    answer: 'A fake Instagram comment generator creates an Instagram-style comment thread. DummyDetail lets you add commenters with names, photos and verified badges, write comments and replies, set like counts and times, pin a comment and add a creator heart. You can export a PNG with no watermark and no sign-up.',
    qa: [
      ['Can I show replies under a comment?', 'Yes. Add a reply to any comment and it appears indented under it, with a "View replies" line, as on Instagram.', 'Replies have their own names, photos and like counts.'],
      ['What are Instagram comment mockups used for?', 'Creators use them to set up "reply to this comment" videos, marketers mock up community responses for a campaign concept, and teachers use them to talk about pile-ons and online kindness.', 'Keep them clearly fictional: do not invent comments and present them as real reactions from real people.'],
    ],
    faqs: [
      ['Can I pin a comment?', 'Yes. Mark any comment as pinned and add a creator heart.'],
    ],
  },
  'tiktok-comment-generator': {
    answer: 'A fake TikTok comment generator makes TikTok-style comments, including the "reply to comment" sticker creators show at the start of a video. In DummyDetail you set names, avatars, comment text, likes and replies, then export a sharp PNG. It is free, private and has no watermark.',
    qa: [
      ['How do I make a TikTok "reply to comment" sticker?', 'Choose the TikTok reply style, type the commenter\'s name and comment, and export the PNG. Place it over your video in your editor, as TikTok does when you reply to a comment with a video.', 'Use a comment you wrote yourself or one that was really left on your own video.'],
      ['Can I make a full TikTok comment section?', 'Yes. The TikTok comments style shows a list of comments with avatars, likes, replies and creator hearts, which works for storytelling videos and community concepts.', 'Export it at 3× or 4× if you plan to zoom into it in a video.'],
    ],
    faqs: [
      ['Does it show the like count and heart?', 'Yes. Each comment has an editable like count, and you can add the creator heart.'],
    ],
  },
  'youtube-comment-generator': {
    answer: 'A fake YouTube comment generator creates YouTube-style comments for thumbnails, videos and presentations. DummyDetail lets you set the channel name, avatar, comment, time, likes and replies, pin a comment and add a creator heart, in light or dark mode. Export a PNG for free, with no watermark or sign-up.',
    qa: [
      ['Can I pin a comment and add a creator heart?', 'Yes. Mark a comment as pinned and it shows the "Pinned by @channel" line, and add the creator heart under any comment, as YouTube does.', 'Replies appear in a thread with their own likes.'],
      ['How do YouTubers use comment mockups?', 'They show comments on screen when reacting to feedback, build intro scenes for story videos and mock up community posts for sponsors. A clean, sharp comment graphic is easier to read than a phone recording.', 'If you show real viewers\' comments, use their real words and consider hiding their names.'],
    ],
    faqs: [
      ['Is there a dark mode?', 'Yes. Toggle dark mode to match YouTube\'s dark theme.'],
    ],
  },
  'chat-video-maker': {
    answer: 'A fake chat video maker turns a written conversation into an animated video. In DummyDetail you write the chat once, then export an MP4 where messages appear one at a time with typing indicators, typed-out replies and auto-scroll, up to 2160p (4K) at 60 fps in 9:16, 1:1, 4:5 or 16:9. It is free with no watermark.',
    qa: [
      ['How do I turn a text conversation into a TikTok video?', 'Write or import the conversation, open the Video tab, choose 9:16 and your resolution, then press Export video. The studio records the animation in your browser and gives you a video file you can upload directly to TikTok, Reels or Shorts.', 'Add pauses for dramatic beats, and turn on "Type out my messages" to show your replies being typed in the input bar first.'],
      ['Does the video include sound?', 'Message sounds can be included in the export. You can then add music or a voice-over in your usual editor, such as CapCut or Premiere.', 'Keep the chat on screen long enough to read: about one second per short line is a good starting point.'],
    ],
    faqs: [
      ['Which apps can I make chat videos for?', 'Every chat style in the studio can be exported as a video, including WhatsApp, iMessage, Instagram, Messenger, Telegram, Discord and more.'],
      ['Is the video rendered on a server?', 'No. It is recorded in your browser, so your conversation and photos never leave your device.'],
    ],
  },
  'texting-story-maker': {
    answer: 'A texting story maker helps you write and animate a text-message story for TikTok, Reels and Shorts. DummyDetail includes a script assistant with six genres (funny, drama, romance, horror, mystery and prank), imports a script from plain text, and exports the story as a vertical chat video up to 4K. It is free with no watermark.',
    qa: [
      ['How do I write a good texting story?', 'Open with a hook in the first two messages, keep each message short, and build to one reveal or twist. Give the reader a pause before the twist. The script assistant gives you starting scripts in six genres that you can rewrite in your own words.', 'Stories that read well on a phone usually stay under 30–40 messages.'],
      ['Can I paste a script instead of typing every message?', 'Yes. Use Import from text: paste one message per line in the form "Me: …" or "Alex: …" and the studio turns them into messages; several names become a group chat. Then fine-tune times, reactions and pauses.', 'This is the fastest way to turn a story you wrote in a notes app into a video.'],
    ],
    faqs: [
      ['Which app style should I use for a texting story?', 'iMessage and WhatsApp are the most familiar to viewers, but any chat style works. Pick the one your audience uses.'],
    ],
  },
};
