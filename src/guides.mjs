// Guides: long-form, answer-first articles. Body is trusted HTML written by us.
// TODO(author): replace AUTHOR with a real named person + bio page once the owner confirms.
export const AUTHOR = { name: 'DummyDetail team', url: '/about/' };

export const GUIDES = [
  {
    slug: 'guides/how-to-make-a-fake-text-conversation',
    nav: 'Make a fake text conversation',
    title: 'How to Make a Fake Text Conversation | DummyDetail',
    desc: 'Make a realistic fake text conversation in 5 steps: pick the app, set the contact, write both sides, add details and export. Free, no watermark.',
    h1: 'How to make a fake text conversation (step by step)',
    published: '2026-12-14', updated: '2026-12-14', minutes: 6,
    summary: 'To make a fake text conversation, open a chat mockup tool such as DummyDetail, pick the app style (iMessage, WhatsApp and so on), set the contact name and photo, write both sides of the chat, add times, read receipts and reactions, then export a PNG or video. It takes about two minutes and needs no account.',
    related: ['imessage-generator', 'whatsapp-chat-generator', 'chat-video-maker', 'group-chat-generator'],
    body: `
<h2 id="what-you-need">What do you need to make a fake text conversation?</h2>
<p><strong>You only need a browser and the conversation you want to show.</strong> A chat mockup tool draws the messages in the style of a real app, so you do not need a second phone, a photo editor or design skills. DummyDetail is free, runs on your device and adds no watermark.</p>
<p>Before you start, decide two things: which app your audience would expect (iPhone users read iMessage instantly, many other people read WhatsApp), and whether you need a still image or an animated video.</p>

<h2 id="steps">How do you make one, step by step?</h2>
<ol class="steps">
  <li><strong>Pick the app style.</strong> Open the <a href="/imessage-generator/">iMessage generator</a>, the <a href="/whatsapp-chat-generator/">WhatsApp generator</a> or any of the <a href="/generators/">14 generators</a>. Every one opens the same editor, so you can switch style later without retyping.</li>
  <li><strong>Set the contact.</strong> Type the name shown in the header, add a profile photo and a status such as "online" or "last seen today at 9:12". Use a fictional name, or your own.</li>
  <li><strong>Write both sides.</strong> Type a message and choose who sends it: you (right side) or the other person (left side). Press Enter to add it. For a long script, use <em>Import from text</em> and paste lines like <code>Alex: did you see that?</code> and <code>Me: see what</code>.</li>
  <li><strong>Add the details that make it believable as a mockup.</strong> Set message times, delivery or read status, reactions, reply quotes, photos or voice notes. Adjust the phone status bar (time, signal, battery) and choose light or dark mode.</li>
  <li><strong>Export.</strong> Download a PNG at 1× to 4× size, a long screenshot of the whole conversation, or an animated video where messages appear one by one.</li>
</ol>

<h2 id="realism">What makes a chat mockup look realistic?</h2>
<p><strong>Consistency is what reads as real: times that move forward, a status bar time later than the last message, and replies that sound like how people text.</strong> Short messages, a few typos, and two or three messages in a row from the same person all help.</p>
<ul>
  <li>Keep timestamps in order and leave realistic gaps between replies.</li>
  <li>Group messages: people often send three short texts instead of one long one.</li>
  <li>Use the right app details: blue ticks for WhatsApp, "Delivered" and "Read" receipts for iMessage.</li>
  <li>Export at 3× or 4× if the image will be zoomed in a video.</li>
</ul>

<h2 id="video">Can you turn the conversation into a video?</h2>
<p><strong>Yes.</strong> In the <a href="/chat-video-maker/">chat video maker</a>, the same conversation becomes an MP4 with typing indicators, typed-out replies and auto-scroll. Choose 9:16 for TikTok, Reels and Shorts, or 16:9 for YouTube, at up to 2160p (4K) and 60 fps. The guide <a href="/guides/texting-story-video-for-tiktok/">How to make a texting story video for TikTok</a> covers pacing and scripts.</p>

<h2 id="use-responsibly">What can you use a fake text conversation for?</h2>
<p><strong>Use it for entertainment, storytelling, parody, design and teaching, and never to deceive anyone.</strong> Good uses include texting-story videos, app and UX mockups, film and theatre props shown as fiction, ads concepts and online-safety lessons. Do not create "evidence", impersonate a real person or business, or use a mockup to harass, defraud or mislead. When you post a mockup where it could be mistaken for a real chat, label it as fiction. Read the full <a href="/acceptable-use/">acceptable use policy</a>.</p>

<h2 id="faq">Frequently asked questions</h2>
<h3>Is it free to make a fake text conversation?</h3>
<p>Yes. DummyDetail is free with no watermark and no account. PNG and video exports are included.</p>
<h3>Does the tool upload my messages?</h3>
<p>No. The conversation is drawn in your browser with the HTML canvas and saved in your browser's local storage.</p>
<h3>Can I make a group text?</h3>
<p>Yes. Turn on Group chat, add members and pick who sends each message. See the <a href="/group-chat-generator/">group chat generator</a>.</p>
`,
  },
  {
    slug: 'guides/texting-story-video-for-tiktok',
    nav: 'Texting story video for TikTok',
    title: 'How to Make a TikTok Texting Story | DummyDetail',
    desc: 'Write, animate and export a texting story video for TikTok, Reels and Shorts: script tips, pacing, 9:16 settings and a free 4K chat video tool.',
    h1: 'How to make a texting story video for TikTok',
    published: '2026-12-14', updated: '2026-12-14', minutes: 7,
    summary: 'To make a texting story video for TikTok, write a short script with a hook and a twist, build the conversation in a chat video maker, set 9:16 at 1080p or higher, add pauses before key reveals, export the MP4, then add music or a voice-over in your editor before posting.',
    related: ['texting-story-maker', 'chat-video-maker', 'imessage-generator', 'whatsapp-chat-generator'],
    body: `
<h2 id="what-is">What is a texting story video?</h2>
<p><strong>A texting story is a short video that tells a story through a chat conversation appearing message by message, usually in iMessage or WhatsApp style, in vertical 9:16 format.</strong> Viewers read along as the typing bubble appears and each reply lands, which makes plot twists, pranks and drama easy to follow without a voice-over.</p>

<h2 id="script">How do you write a texting story script that people finish?</h2>
<p><strong>Hook in the first two messages, keep every message short, and build to one clear reveal.</strong> Viewers decide in the first second or two whether to keep watching, so open with conflict or a question rather than "hey".</p>
<ul>
  <li><strong>Hook:</strong> start mid-situation, for example "why is your car outside my house".</li>
  <li><strong>Short lines:</strong> one idea per message; split long texts into two or three bubbles.</li>
  <li><strong>One twist:</strong> set it up early and pay it off near the end.</li>
  <li><strong>Length:</strong> roughly 20–40 messages keeps most stories under a minute.</li>
</ul>
<p>The <a href="/texting-story-maker/">texting story maker</a> includes a script assistant with six genres (funny, drama, romance, horror, mystery and prank). Use a script as a starting point and rewrite it in your own voice.</p>

<h2 id="build">How do you build the video step by step?</h2>
<ol class="steps">
  <li><strong>Choose the app style</strong> your audience knows best, usually iMessage or WhatsApp.</li>
  <li><strong>Add the conversation.</strong> Type it, or paste the script with <em>Import from text</em> using one <code>Name: message</code> line per message.</li>
  <li><strong>Set the pacing.</strong> Add a pause before the twist so viewers have a beat to anticipate it. Turn on typing indicators.</li>
  <li><strong>Choose the format.</strong> Open the Video tab, pick 9:16, 1080p (or 4K) and 30 or 60 fps.</li>
  <li><strong>Export the MP4.</strong> It is recorded in your browser; nothing is uploaded.</li>
  <li><strong>Finish in your editor.</strong> Add music, a voice-over or captions in CapCut, Premiere or TikTok's editor.</li>
</ol>

<h2 id="settings">Which export settings work best for TikTok, Reels and Shorts?</h2>
<table class="cmp plain"><thead><tr><th>Platform</th><th>Aspect ratio</th><th>Suggested resolution</th><th>Frame rate</th></tr></thead><tbody>
<tr><td>TikTok</td><td>9:16</td><td>1080×1920 or 4K</td><td>30 or 60 fps</td></tr>
<tr><td>Instagram Reels</td><td>9:16</td><td>1080×1920</td><td>30 fps</td></tr>
<tr><td>YouTube Shorts</td><td>9:16</td><td>1080×1920 or 4K</td><td>30 or 60 fps</td></tr>
<tr><td>YouTube (landscape)</td><td>16:9</td><td>1920×1080 or 4K</td><td>30 or 60 fps</td></tr>
</tbody></table>
<p>Platform recommendations change; check each app's current upload guidance before a big campaign.</p>

<h2 id="pacing">How fast should messages appear?</h2>
<p><strong>Give viewers enough time to read: roughly one second per short line, longer before a reveal.</strong> If comments say "too fast", slow the speed or add pauses rather than cutting messages. Typed-out replies in the input bar add tension for your own messages.</p>

<h2 id="responsible">Do you need to label a texting story as fiction?</h2>
<p><strong>If anyone could mistake it for a real conversation between real people, label it.</strong> Most texting-story accounts are understood as fiction, but a caption such as "fictional story" avoids confusion. Never use real people's names or photos without permission, and never present a made-up chat as evidence. See the <a href="/acceptable-use/">acceptable use policy</a>.</p>

<h2 id="faq">Frequently asked questions</h2>
<h3>Can I make a texting story without downloading an app?</h3>
<p>Yes. DummyDetail runs in the browser on desktop and phone, and exports the video directly.</p>
<h3>Does the video have a watermark?</h3>
<p>No. Videos and images are exported without a watermark.</p>
<h3>Can I add sound?</h3>
<p>Message sounds can be included in the export; add music or voice-over afterwards in your editor.</p>
`,
  },
  {
    slug: 'guides/how-to-spot-a-fake-chat-screenshot',
    nav: 'Spot a fake chat screenshot',
    title: 'How to Spot a Fake Chat Screenshot | DummyDetail',
    desc: 'Visual clues that a chat screenshot may be fake, why they are never proof, and how to verify a conversation properly. A guide from a chat mockup maker.',
    h1: 'How to spot a fake chat screenshot',
    published: '2026-12-14', updated: '2026-12-14', minutes: 6,
    summary: 'You cannot prove a chat screenshot is real by looking at it, because good mockup tools reproduce apps closely. Visual clues such as wrong fonts, impossible times or a cropped header can raise doubt, but the reliable test is verification: ask for the original message to be forwarded, a screen recording of the chat, or confirm with the person directly.',
    related: ['whatsapp-chat-generator', 'imessage-generator', 'group-chat-generator', 'tweet-generator'],
    body: `
<h2 id="why-we-wrote-this">Why is a chat mockup maker writing about fake screenshots?</h2>
<p><strong>Because we build a tool that makes realistic chat mockups, we know exactly how convincing they can be, and we think people should know how to check one.</strong> DummyDetail is for entertainment, storytelling, design and teaching. Using any mockup as fake evidence, to impersonate someone or to mislead is against our <a href="/acceptable-use/">acceptable use policy</a>.</p>

<h2 id="can-you-tell">Can you tell a fake chat screenshot just by looking?</h2>
<p><strong>Not reliably.</strong> Clumsy fakes have visible mistakes, but a careful fake made with a modern mockup tool can be pixel-close to the real app. Treat visual clues as reasons to investigate, never as proof either way. A screenshot without mistakes is not proof that it is real.</p>

<h2 id="clues">What visual clues suggest a screenshot might be fake?</h2>
<ul>
  <li><strong>Times that do not add up:</strong> replies timestamped before the messages they answer, or a status bar clock earlier than the last message.</li>
  <li><strong>Outdated or mixed design:</strong> an old bubble shape combined with a new header, or iPhone and Android elements in the same image.</li>
  <li><strong>Fonts and spacing:</strong> a font that is not the system font, uneven padding, or text that sits too close to the bubble edge.</li>
  <li><strong>A cropped header:</strong> people sharing a genuine chat rarely need to hide who it is with; heavy cropping removes context you would use to check.</li>
  <li><strong>Language that does not fit the person:</strong> phrasing, spelling or emoji habits that do not match how they normally write.</li>
  <li><strong>Image history:</strong> a screenshot that first appeared on an anonymous account or arrives without any original source.</li>
</ul>

<h2 id="verify">How do you verify a chat screenshot properly?</h2>
<ol class="steps">
  <li><strong>Ask for the original.</strong> A forwarded message arrives inside the app, which a screenshot cannot imitate.</li>
  <li><strong>Ask for a screen recording</strong> of opening the chat and scrolling through it, which is much harder to fake than a still image.</li>
  <li><strong>Confirm with the other person</strong> through a channel you already trust, not one given in the screenshot.</li>
  <li><strong>Check the source:</strong> where did the image first appear, and who posted it? A reverse image search can show earlier copies.</li>
  <li><strong>For serious matters</strong> (legal, workplace, school, financial), screenshots are weak evidence on their own; rely on the platform's own export or records and on professional advice.</li>
</ol>

<h2 id="teaching">How can teachers use this in an online-safety lesson?</h2>
<p><strong>Show students two screenshots, one real and one made with a mockup tool, and ask which is fake.</strong> Most groups cannot tell, which makes the point: verify the source instead of trusting the image. Then walk through the verification steps above. A clearly labelled mockup made with the <a href="/whatsapp-chat-generator/">WhatsApp generator</a> or <a href="/imessage-generator/">iMessage generator</a> works well for the exercise.</p>

<h2 id="faq">Frequently asked questions</h2>
<h3>Do mockup tools leave a hidden watermark?</h3>
<p>Not necessarily. DummyDetail exports have no watermark, so the absence of a watermark tells you nothing about whether a screenshot is real.</p>
<h3>Can metadata prove a screenshot is fake?</h3>
<p>Sometimes it adds a clue, but metadata is easy to strip or change, and screenshots are often re-saved by apps. Treat it as one clue among several.</p>
<h3>What should I do if someone shares a fake chat about me?</h3>
<p>Keep a record of where it was posted, report it to the platform, and for threats, harassment or defamation, contact the relevant authorities or a lawyer.</p>
`,
  },
  {
    slug: 'guides/turn-a-chat-mockup-into-a-gif',
    nav: 'Turn a chat mockup into a GIF',
    title: 'How to Turn a Chat Mockup Into a GIF or Video | DummyDetail',
    desc: 'Export a chat mockup as a looping GIF, an MP4 with message sounds, a framed phone image or a set of screenshots. Step by step, free, in your browser.',
    h1: 'How to turn a chat mockup into a GIF, a video or a set of screenshots',
    published: '2026-12-18', updated: '2026-12-18', minutes: 5,
    summary: 'Build the chat in any DummyDetail chat generator, open the Video tab and choose ⬇ GIF for a short looping GIF (up to 30 seconds) or ⬇ Export video for an MP4/WebM with message sounds. For still images, use Social output with Phone frame for a framed phone, or ⬇ Screens ZIP to save a long chat as several phone-sized screenshots.',
    related: ['chat-video-maker', 'texting-story-maker', 'imessage-generator', 'whatsapp-chat-generator'],
    body: `
<h2 id="which-format">Which format should you pick?</h2>
<p><strong>Pick a GIF for short loops in chats, docs and slides, a video for anything with sound or longer than half a minute, and PNGs for posts and print.</strong> The same conversation can be exported in every format, so you can make one chat and save it several ways.</p>
<ul>
  <li><strong>GIF:</strong> plays everywhere without a play button. No sound, a limited colour palette and larger files, so keep it short.</li>
  <li><strong>Video (MP4 or WebM, depending on your browser):</strong> smooth, with message sounds and ringtones, and suited to TikTok, Reels and Shorts.</li>
  <li><strong>PNG:</strong> sharp still images, either the bare phone screen, a phone on a coloured background, or a series of screenshots of a long chat.</li>
</ul>

<h2 id="gif">How do you make a GIF of a chat?</h2>
<ol class="steps">
  <li><strong>Write the chat</strong> in a generator such as the <a href="/imessage-generator/">iMessage generator</a>. Keep it to a few messages: a GIF covers the first 30 seconds of the animation.</li>
  <li><strong>Open the Video tab</strong> and set the pacing (typing speed, pauses) the same way you would for a video.</li>
  <li><strong>Press ⬇ GIF.</strong> The GIF is drawn in your browser at 12 frames per second and downloads when it is ready. Frames that do not change are merged, which keeps the file smaller.</li>
</ol>
<p>Animated GIFs you add as photo messages also play in the preview and in exported videos. In a PNG they show their first frame.</p>

<h2 id="video">How do you add sound to a chat video?</h2>
<p><strong>In the Video tab, turn on sound and choose a style.</strong> “Match app” picks a style that suits the chat app you are using; you can also choose Pop, Glass, Soft, Chime, Balanced, Subtle or Punchy. Every sound is synthesised in your browser; none of them are recordings of the apps’ own sounds. Call messages show a call screen in the video, with a ringtone while it rings.</p>

<h2 id="stills">How do you get a framed phone or several screenshots?</h2>
<ol class="steps">
  <li><strong>Framed phone:</strong> under Preview &amp; output, choose <em>Social</em>, turn on <em>Phone frame</em>, then pick a size (9:16, 4:5, 1:1 or 16:9), a zoom and a background colour.</li>
  <li><strong>Several screenshots:</strong> press <em>⬇ Screens ZIP</em>. A long chat is split into phone-sized screens, oldest first, and saved as numbered PNGs in one ZIP file.</li>
  <li><strong>One long image:</strong> turn on <em>Long screenshot</em> to get the whole conversation in a single tall PNG.</li>
</ol>

<h2 id="undo">Can you undo a change?</h2>
<p><strong>Yes.</strong> Use the ↶ and ↷ buttons beside the download buttons, or Ctrl+Z and Ctrl+Y (⌘Z and ⇧⌘Z on a Mac) while you are not typing in a field.</p>

<h2 id="use-responsibly">How should you use these exports?</h2>
<p><strong>Use them for stories, parody, design, teaching and clearly fictional content.</strong> Do not use a mockup as evidence, to impersonate someone, or to mislead people about what a real person or company said. See the <a href="/acceptable-use/">acceptable use policy</a>.</p>

<h2 id="faq">Frequently asked questions</h2>
<h3>Why is my GIF bigger than the video?</h3>
<p>GIF is an old format with weak compression. Fewer messages, a shorter chat and fewer photos all make the file smaller; for anything long, export a video instead.</p>
<h3>Is anything uploaded when I export?</h3>
<p>No. GIFs, videos and PNGs are all made in your browser and saved straight to your device.</p>
<h3>Can I use the GIF on social media?</h3>
<p>Most platforms accept GIFs, though some convert them to video. For TikTok, Reels and Shorts, export a 9:16 video instead.</p>
`,
  },
  {
    slug: 'guides/polls-locations-and-story-replies-in-chat-mockups',
    nav: 'Polls, locations and story replies',
    title: 'Add Polls, Locations, Story Replies and Edits to a Chat Mockup | DummyDetail',
    desc: 'How to add polls, location cards, story replies, edited messages, stacked reactions, Telegram channel posts and WhatsApp channels to a chat mockup.',
    h1: 'How to add polls, locations, story replies and edits to a chat mockup',
    published: '2026-12-18', updated: '2026-12-18', minutes: 5,
    summary: 'In any DummyDetail chat generator, choose Poll or Location as the message type (or from the + menu in the phone), tick “Reply to a story” under a message’s “Story reply · earlier version” section, and use Edit text in the message menu to add an “Edited” label. Reactions accept several emoji, and Telegram chats have a Channel mode.',
    related: ['whatsapp-chat-generator', 'imessage-generator', 'instagram-dm-generator', 'telegram-chat-generator'],
    body: `
<h2 id="polls">How do you add a poll?</h2>
<ol class="steps">
  <li><strong>Choose Poll</strong> as the message type, or tap + in the phone’s message bar and pick Poll.</li>
  <li><strong>Write the question</strong> and the options, one per line, with the number of votes after an equals sign, for example <code>Tacos = 5</code>.</li>
  <li><strong>Mark your own vote</strong> by starting the line with <code>*</code>. Tick “Allow several answers” if more than one option can be chosen.</li>
</ol>
<p>The card shows a bar for each option, sized by its share of the votes, and works in bubble apps like WhatsApp and iMessage as well as Snapchat-style chats.</p>

<h2 id="location">How do you share a location?</h2>
<p><strong>Choose Location, then type a place name and an address.</strong> Tick “Live location” and set an end time for a live share; the pin becomes the sender’s photo with a halo. The map is a simple drawing made by DummyDetail, not a real map, so it never shows a real street layout.</p>

<h2 id="story">How do you show a reply to a story?</h2>
<p><strong>Open “Story reply · earlier version” under a text message and tick “Reply to a story”.</strong> Choose whether it is a reply or a mention and upload a photo for the story thumbnail. The chat then shows “Replied to your story” (or “You replied to their story”) above the message, the way Instagram and other apps label story replies.</p>

<h2 id="edits">How do you show an edited message?</h2>
<p><strong>Right-click or long-press a message in the phone and choose “Edit text”.</strong> Type the new wording and press Enter: the message gets an “Edited” label, and the old text is kept as the earlier version. Under “Story reply · earlier version” you can show that earlier version above the message, as iMessage does.</p>

<h2 id="reactions">Can a message have several reactions?</h2>
<p><strong>Yes.</strong> Type more than one emoji in the reaction field, for example ❤️😂. In iMessage up to three reactions are stacked; tick “Classic tapback icons” for the older heart, thumbs, HA HA, !! and ? style.</p>

<h2 id="channels">What about channels and communities?</h2>
<ul>
  <li><strong>Telegram channel:</strong> in the <a href="/telegram-chat-generator/">Telegram generator</a>, tick “Channel”. The header shows a subscriber count, each post gets a view count, and the message field becomes a Mute bar.</li>
  <li><strong>WhatsApp Updates and Communities:</strong> in the <a href="/whatsapp-chat-list-mockup/">WhatsApp chat list mockup</a>, switch to Updates for status cards and a channels list, or to Communities for a community with its announcement and group rows.</li>
  <li><strong>Notification from a message:</strong> choose “Make a notification” in a message’s menu to open the <a href="/iphone-notification-generator/">lock screen generator</a> with that message as the newest notification.</li>
</ul>

<h2 id="use-responsibly">How should you use these details?</h2>
<p><strong>Use them to tell a clear, fictional story or to design and teach.</strong> Use made-up names and groups, and do not present a mockup as a real conversation, poll result or location. See the <a href="/acceptable-use/">acceptable use policy</a>.</p>

<h2 id="faq">Frequently asked questions</h2>
<h3>Do the poll numbers update by themselves?</h3>
<p>No. You type the vote counts, and the bars are drawn from those numbers.</p>
<h3>Can I use a real map screenshot instead?</h3>
<p>You can send any image you have the right to use as a photo message. The Location card itself always uses DummyDetail’s own drawn map.</p>
<h3>Will these details show in videos?</h3>
<p>Yes. Polls, locations, story replies, edits and reactions all appear in exported videos and GIFs.</p>
`,
  },
  {
    slug: 'guides/texting-story-series',
    nav: 'Plan a texting-story series',
    title: 'How to Make a Texting-Story Series | DummyDetail',
    desc: 'Plan and make a texting-story series: recurring characters, episode structure, cliffhangers, consistent looks and a repeatable video workflow. Free, in your browser.',
    h1: 'How to make a texting-story series that people follow',
    published: '2026-12-18', updated: '2026-12-18', minutes: 6,
    summary: 'Save your characters once, give every episode the same opening and a cliffhanger ending, keep the app, colours and phone settings the same across episodes, and use scenes (a lock-screen notification, the chat, then a call) so each episode feels like part of one story.',
    related: ['texting-story-maker', 'chat-video-maker', 'whatsapp-chat-generator', 'imessage-generator'],
    body: `
<h2 id="characters">How do you keep characters consistent?</h2>
<p><strong>Create each character once and reuse them.</strong> In the Library tab, choose “Save current person” for each one: their name, photo or cartoon avatar, Snapchat streak and verified badge are kept. In later episodes, apply the saved person instead of retyping them, so nothing changes by accident between parts.</p>
<ul>
  <li>Use invented names and photos you made or have permission to use.</li>
  <li>Give each character a habit people recognise: one always sends voice notes, one replies with a single emoji.</li>
</ul>

<h2 id="structure">What should each episode look like?</h2>
<ol class="steps">
  <li><strong>Open the same way:</strong> in the Video tab, set “Start with” to a lock-screen notification. Viewers learn that this is how a new part begins.</li>
  <li><strong>Keep it short:</strong> 8 to 15 messages is often enough for one beat of the story.</li>
  <li><strong>End on a cliffhanger:</strong> a message that is deleted, a “Forwarded many times” screenshot, or “End with: incoming call screen”.</li>
  <li><strong>Number it:</strong> put “Part 3” in the video title so people can find the earlier parts.</li>
</ol>

<h2 id="workflow">How do you make episodes faster?</h2>
<ul>
  <li><strong>Projects:</strong> save each episode as a project, and duplicate the last one to start the next.</li>
  <li><strong>Two chats in one video:</strong> make the side chat (for example, the group chat gossiping), press “Share link”, and paste it under “Then show another chat” in the main episode.</li>
  <li><strong>Captions:</strong> add a caption to the messages that need context, such as “She still hadn’t replied…”.</li>
  <li><strong>Templates:</strong> search the templates on any chat page for a starting point, then rewrite it in your characters’ voices.</li>
</ul>

<h2 id="look">How do you keep the look the same?</h2>
<p><strong>Pick one app style, one phone shape and one export size, and keep them for the whole series.</strong> Note the settings (for example: iMessage, light mode, 9:16, 1080p, “Match app” sounds) in your first project’s name so you can copy them later.</p>

<h2 id="use-responsibly">How do you keep it clearly fictional?</h2>
<p><strong>Say it is a story.</strong> Use invented characters, add “fictional story” to your captions or description, and turn on the optional “Fictional mockup” label if you like. Never base an episode on a real person’s private messages. See the <a href="/acceptable-use/">acceptable use policy</a>.</p>

<h2 id="faq">Frequently asked questions</h2>
<h3>How long should one episode be?</h3>
<p>Short enough to finish in one sitting on a phone: many creators aim for 30 to 90 seconds. Use the Speed setting (and, in the full studio, the pause setting) to tune it.</p>
<h3>Can I reuse an episode in another app style?</h3>
<p>Yes. Switch the app style on the page, or in the studio use “Duplicate as” and pick another app.</p>
<h3>Do I need to sign up to save episodes?</h3>
<p>No. Projects are saved in your browser on this device. Use the JSON button next to each project in the Library to keep a backup.</p>
`,
  },
  {
    slug: 'guides/accessible-chat-videos',
    nav: 'Accessible chat videos',
    title: 'Accessibility Tips for Chat and Texting-Story Videos | DummyDetail',
    desc: 'Make chat videos more people can follow: readable text size, pacing, captions, contrast, sound that is not essential, and alt text for screenshots.',
    h1: 'Accessibility tips for chat videos and screenshots',
    published: '2026-12-18', updated: '2026-12-18', minutes: 5,
    summary: 'Use a large export size and few messages per screen, slow the pacing so each message can be read, add captions for anything only heard, keep good contrast (light or dark mode, not busy wallpapers), and write alt text or a description when you post a screenshot.',
    related: ['chat-video-maker', 'texting-story-maker', 'imessage-generator', 'whatsapp-chat-generator'],
    body: `
<h2 id="read">How do you make the text easy to read?</h2>
<ul>
  <li><strong>Fill the frame:</strong> export videos in 9:16 at 1080p or higher, and avoid the 16:9 format for chats, where the phone ends up small.</li>
  <li><strong>Fewer, shorter messages:</strong> people read at different speeds. Split long messages into two or three short ones.</li>
  <li><strong>Avoid busy wallpapers</strong> behind the bubbles, and keep the default bubble colours, which have strong contrast.</li>
</ul>

<h2 id="pace">How fast should messages appear?</h2>
<p><strong>Slower than you think.</strong> Set the speed to 0.75×, or in the full studio choose the “Natural” or “Deliberate” pause before typing. Add a “Delay s” to the important messages so viewers have time to react. Pause a test export on each message: if you can’t finish reading it, slow it down.</p>

<h2 id="sound">What about sound?</h2>
<p><strong>Treat sound as extra, never essential.</strong> Many people watch muted, and some can’t hear the audio. If a moment depends on sound, such as a ringtone or a voice note, add a caption that says what happens (“Mom is calling…”). Keep background music low under the message sounds; the Music volume slider helps.</p>

<h2 id="captions">How do you add captions?</h2>
<p><strong>Each message has a “Video caption” field.</strong> The caption appears in large outlined text near the bottom of the video and stays until the next caption. Use it for context, for voice notes and for anything said in a call. The “Title at the top” field names the episode.</p>

<h2 id="alt">What about screenshots you post?</h2>
<p><strong>Describe them.</strong> Most platforms let you add alt text to images: summarise who is talking and what the key messages say. In the DummyDetail editor itself, the preview can be read by screen readers and moved through with the keyboard: focus the preview, then use the up and down arrow keys to go from message to message.</p>

<h2 id="motion">Is there anything to avoid?</h2>
<ul>
  <li>Fast flashing or rapid scene changes. Scene slides in DummyDetail are short and smooth; avoid stacking many of them.</li>
  <li>Text only in emoji. Screen readers read emoji names, which can be long; mix them with words.</li>
</ul>

<h2 id="faq">Frequently asked questions</h2>
<h3>Are the captions burned into the video?</h3>
<p>Yes. They are part of the picture, so they show on every platform, even ones without caption support.</p>
<h3>Can I add a separate subtitle file?</h3>
<p>Not yet. Most platforms can also generate captions from speech, but a chat video has little speech, so the caption field is the better choice.</p>
<h3>Does the optional “Fictional mockup” label affect readability?</h3>
<p>It is small, high-contrast and placed above the message bar, so it does not cover messages.</p>
`,
  },
];
