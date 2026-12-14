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
];
