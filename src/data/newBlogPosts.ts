import type { BlogPost } from './blogPosts';

export const NEW_BLOG_POSTS: BlogPost[] = [
  {
    slug: 'youtube-timestamps-seo-chapters',
    title: 'YouTube Timestamps and SEO: How Chapters Help Videos Get Found',
    metaDescription:
      'Learn how YouTube chapter titles give search systems topic context, support key-moments style surfacing, match viewer intent, and avoid keyword stuffing.',
    category: 'Growth & SEO',
    publishedDate: 'December 20, 2026',
    readTime: '6 min read',
    excerpt:
      'Chapters are not a magic ranking lever, yet clear section labels give YouTube and web search systems concrete context about every topic covered inside a video.',
    sections: [
      {
        heading: 'How search systems read your chapter list',
        paragraphs: [
          'A long video rarely covers just one narrow idea. A camera review might unpack autofocus performance, battery life, low-light noise, and menu ergonomics across fifteen minutes. Without chapters, search systems rely primarily on your title, opening description, and automated transcript to understand what sits inside the timeline.',
          'Adding clean, accurate timestamps gives those systems explicit topic boundaries. Each line pairs an exact moment with a human-written summary of what begins at that second. While YouTube does not guarantee higher rankings simply because a video includes chapters, structured timestamps make your content easier to interpret, index, and match with specific viewer queries.',
          'Think about how transcripts behave compared to written labels. Spoken audio often contains casual phrasing, pauses, or pronouns like “this dial right here.” A crisp chapter label translates that spoken moment into clear language that describes the real subject immediately.',
        ],
      },
      {
        heading: 'Key-moments style surfacing and long-tail discovery',
        paragraphs: [
          'When viewers search Google or YouTube for a specific task—such as adjusting microphone gain or exporting vertical video—search results sometimes display key-moments style entry points straight into a relevant section of a longer video. Clear description chapters help supply accurate labels and start times for those moments.',
          'The biggest practical advantage shows up on mid-length and long-form uploads. A viewer who would hesitate to click a twenty-minute guide for one two-minute answer is more likely to jump in when search results or the player preview confirm the exact section exists.',
          'Over time, this helps a single well-organized video stay useful for multiple narrower questions instead of relying solely on one broad headline phrase.',
        ],
      },
      {
        heading: 'Matching search intent one section at a time',
        paragraphs: [
          'Strong chapter SEO starts with thinking about how a real person phrases the problem each section solves. Treat each chapter as a natural sub-heading in an article: specific, honest, and tightly tied to what actually happens on screen.',
          'Before finalizing your timestamp list, skim your outline and ask whether a newcomer could identify the payoff of each section in two seconds. If you want deeper guidance on wording individual lines for discoverability, read our earlier guide on [writing YouTube chapter titles for search](#/blog/write-chapter-titles-for-search).',
        ],
        bullets: [
          'Use plain language viewers actually type, such as “Audio sync fix” instead of “Secret trick #2.”',
          'Keep chapter labels faithful to the footage—misleading titles frustrate viewers who jump in and leave immediately.',
          'Pair chapters with a concise two-line description summary above them so the overall topic stays unmistakable.',
          'Verify that your list complies with YouTube’s rules in the [Marktime Generator](#/) so chapters actually activate on the player bar.',
        ],
      },
      {
        heading: 'Avoiding keyword stuffing in timestamps',
        paragraphs: [
          'It can be tempting to repeat your main target keyword inside every chapter line, such as “00:00 Best budget microphone review” followed by “01:20 Best budget microphone sound test” and “03:10 Best budget microphone setup.” That pattern reads awkwardly on the player scrub bar and wastes precious character space.',
          'You already established the main subject in your video title and description. Let each chapter label carry the unique sub-topic for that slice of the timeline. Natural, concise phrasing serves both human readers and automated understanding far better than repetitive tags.',
        ],
        codeExample:
          '00:00 Overview and who this mic fits\n01:15 Unboxing and desk mount setup\n02:50 Untreated room voice test\n04:40 Noise reduction comparison\n06:30 Pros, limits, and verdict',
      },
      {
        heading: 'Where to place chapters inside your description',
        paragraphs: [
          'Place your formatted timestamp block cleanly on consecutive lines with a blank line separating it from surrounding links, sponsor notes, or hashtags. Putting chapters near the top—right after your short opening summary—makes them easy for viewers and reviewers to spot immediately without digging beneath social links.',
          'Avoid dropping stray timestamps earlier in your intro paragraph, since an out-of-order time above the list can disrupt YouTube’s chapter parsing. If a draft list ever behaves strangely, walk through [how to fix broken YouTube chapters](#/blog/fix-broken-youtube-chapters) before publishing.',
        ],
      },
      {
        heading: 'What chapters cannot guarantee',
        paragraphs: [
          'Chapters support discovery, but they do not override core fundamentals like topic demand, thumbnail clarity, audio quality, or whether viewers stay satisfied after clicking. Treat timestamps as clean metadata that complements strong content rather than a shortcut around it.',
          'Also note that search engines ultimately decide whether to show key-moments style links for any given query or upload. Consistently formatted, accurate description chapters simply give your videos the cleanest foundation possible.',
        ],
      },
      {
        heading: 'Quick SEO chapter checklist before publishing',
        paragraphs: [
          'Run through these five checks whenever you prepare a searchable tutorial, review, or deep-dive upload:',
        ],
        bullets: [
          'Does the first timestamp start at 00:00 so the chapter bar can activate?',
          'Does every label describe the specific sub-topic without repeating the full video title?',
          'Are there at least three distinct sections, each lasting 10 seconds or longer?',
          'Could a viewer arriving from search understand the moment immediately without watching the intro?',
          'Did you validate formatting and chronological order inside the [YouTube chapter generator](#/)?',
        ],
      },
    ],
  },
  {
    slug: 'chapters-for-tutorials-and-podcasts',
    title: 'How to Chapter Long Tutorials and Podcast Episodes Without Overwhelming Viewers',
    metaDescription:
      'Learn how to structure YouTube chapters differently for step-by-step tutorials versus long podcast episodes, with clean examples and grouping advice.',
    category: 'Workflow',
    publishedDate: 'December 19, 2026',
    readTime: '6 min read',
    excerpt:
      'A dense technical tutorial and a ninety-minute conversation need very different chapter pacing. Use these practical structures to keep progress bars readable.',
    sections: [
      {
        heading: 'One pacing rule does not fit every format',
        paragraphs: [
          'A common mistake on long uploads is adding a new timestamp every time the speaker pauses or changes slide. On a forty-minute video, thirty tiny notches turn the scrub bar into visual static and make the chapter drawer harder to scan than having fewer, clearer milestones.',
          'The right chapter density depends on why the viewer is watching. Tutorial viewers typically want to pause, rewind, and locate an exact task. Podcast listeners want to browse major themes, skip to a question they care about, or return later without losing the thread of the conversation.',
          'Matching chapter granularity to viewing behavior keeps your video approachable on both desktop monitors and small phone screens where crowded scrubber segments become difficult to tap accurately.',
        ],
      },
      {
        heading: 'Structuring step-by-step tutorials',
        paragraphs: [
          'Tutorials benefit from task-based grouping. Instead of creating separate chapters for every mouse click or minor adjustment, bundle tiny micro-actions inside the milestone they complete. For example, setting font size, line height, and color contrast inside one card can live under a single “Style the card layout” mark.',
          'Aim for chapters that correspond to repeatable checkpoints a viewer might jump back to when following along. If a step takes only twelve seconds and has no reason to be revisited alone, fold it into the neighboring stage so the timeline stays calm and scannable.',
        ],
        codeExample:
          '00:00 Finished project preview\n00:55 Project setup and folder layout\n03:20 Building the responsive header\n07:45 Creating the card grid\n12:10 Adding hover and focus states\n15:30 Testing on mobile screens\n18:05 Exporting for production',
      },
      {
        heading: 'Structuring long podcast episodes',
        paragraphs: [
          'Podcasts move more organically than scripted lessons, so chapter boundaries should follow genuine topic shifts rather than rigid time intervals. Listen for moments where the host pivots to a new story, introduces a recurring segment, or begins audience questions.',
          'For multi-topic interviews running sixty minutes or longer, chapters spanning four to ten minutes are completely normal and comfortable to browse. Remember to use H:MM:SS timestamps cleanly once you pass the one-hour mark so formatting remains uniform from start to finish.',
          'If a guest tells a short two-minute anecdote inside a broader discussion on hiring, it usually belongs inside the main “Building the team” chapter rather than standing alone as an isolated fragment.',
        ],
        codeExample:
          '00:00 Meet today’s guest and episode overview\n04:15 Early studio mistakes and lessons\n16:40 How the weekly workflow evolved\n29:10 Balancing sponsor reads with trust\n44:25 Building a sustainable publishing pace\n58:50 Listener Q&A: first gear upgrades\n1:11:30 Where to follow the guest',
      },
      {
        heading: 'When fewer chapters are actually better',
        paragraphs: [
          'Fewer, stronger chapters almost always outperform an over-segmented bar. If two adjacent sections share the same core goal, combine them under one clear label. Viewers can still scrub inside a five-minute block effortlessly, whereas hunting through twenty nearly identical notches causes friction.',
          'This restraint also helps if your video undergoes last-minute edits before publishing. Shorter, cleaner chapter lists are quicker to review and adjust using the time-shift approach covered in [how to shift timestamps after re-editing](#/blog/update-timestamps-after-re-editing).',
        ],
        bullets: [
          'Tutorials: group by visible checkpoint or deliverable, typically every 2 to 5 minutes on detailed guides.',
          'Podcasts: group by major topic shift, guest segment, or Q&A question.',
          'Roundtables: include the speaker’s first name only when it adds clarity, such as “Maya on pricing.”',
          'Avoid orphan chapters shorter than 10 seconds—both for readability and YouTube rule compliance.',
        ],
      },
      {
        heading: 'Handling sponsor reads and housekeeping notes',
        paragraphs: [
          'Decide transparently whether a mid-roll sponsor read deserves its own chapter or sits quietly inside a natural transition. If you label a sponsor break directly, keep the wording plain and respectful, and make sure the break clears YouTube’s 10-second minimum length.',
          'For recurring announcements such as live event dates or newsletter plugs, placing them inside the opening context or closing wrap avoids chopping up the main lesson unnecessarily.',
          'After drafting your grouped list, paste it into the [Marktime Generator](#/) to inspect how the proportional timeline bar looks visually. Seeing one tiny sliver beside five balanced blocks immediately reveals where to merge or regroup.',
        ],
      },
      {
        heading: 'Quick format FAQ',
        paragraphs: [
          'Should every question in a podcast Q&A get a separate chapter? Only if each answer stands on its own and runs comfortably past 10–20 seconds. Rapid-fire questions at the end are cleaner grouped under a single “Rapid-fire Q&A” chapter.',
          'Should tutorials put the intro at 00:00? Yes—YouTube requires the opening timestamp to be 00:00, and naming it after the preview or outcome sets expectations quickly.',
          'How do I keep chapter labels short on long lessons? Focus on the result of each section using patterns from [our chapter title formulas guide](#/blog/youtube-chapter-title-formulas).',
        ],
      },
    ],
  },
  {
    slug: 'youtube-chapters-and-audience-retention',
    title: 'Do YouTube Chapters Help Retention? How to Use Them Without Inviting Skips',
    metaDescription:
      'A balanced look at YouTube chapters and audience retention: how helpful navigation compares to skipping, how to pace sections, and how to read retention graphs.',
    category: 'Growth & SEO',
    publishedDate: 'December 18, 2026',
    readTime: '6 min read',
    excerpt:
      'Chapters can help viewers find the exact value they came for—or make it easier to jump past slow stretches. The difference comes down to pacing and honest labels.',
    sections: [
      {
        heading: 'The honest trade-off between clarity and skipping',
        paragraphs: [
          'Creators sometimes worry that listing chapters hands viewers a roadmap straight to the conclusion, hurting average view duration. On the other hand, leaving a long video undivided can frustrate viewers looking for one specific answer, driving them back to search results altogether.',
          'Both dynamics are real. Chapters make navigation effortless, which means impatient viewers will skip segments that feel padded—while goal-driven viewers are better equipped to jump straight to a useful moment instead of abandoning the video completely. Chapters do not automatically boost or harm retention; they amplify how well your structure serves the viewer.',
          'Rather than treating chapters as either guaranteed good or guaranteed bad, think about how your audience actually consumes your videos. Problem-solving viewers value speed and precision; story-driven viewers value momentum and suspense.',
        ],
      },
      {
        heading: 'Front-load value so viewers stay through transitions',
        paragraphs: [
          'When viewers click into a chapter, the first few seconds act like a miniature intro. Deliver the point promptly rather than launching into a lengthy recap of what you already covered earlier in the video.',
          'Keep chapter intros crisp, show the visual change immediately, and state briefly why the next segment builds on the current one. Strong forward momentum makes watching straight through feel easier than scrubbing ahead.',
          'A helpful editing habit is to play your exported video back and listen only to the opening five seconds after each chapter mark. If a section opens with throat-clearing, banter, or apologies for audio noise, tighten the cut right there.',
        ],
        bullets: [
          'Trim rambling transitions between topics before placing a chapter mark.',
          'Avoid dramatic “Wait until the end” titles that encourage viewers to leap straight to the final mark.',
          'Keep the final chapter informative and practical rather than turning it into a slow five-minute sign-off.',
        ],
      },
      {
        heading: 'Write honest labels that earn trust',
        paragraphs: [
          'Nothing triggers a sharp exit faster than clicking a promising chapter title and discovering it takes ninety seconds of tangent to reach the actual topic. Place every timestamp at the exact second the new subject starts—not ten seconds early for padding and not halfway through a sentence.',
          'If you notice a section title sounds vague or over-promised, tighten it using the practical patterns in [our chapter title formulas guide](#/blog/youtube-chapter-title-formulas). Clear expectations align viewer intent with what you deliver.',
          'Honest labels also improve repeat viewership over time: once viewers learn that your chapters land precisely where promised, they return to your channel knowing their time is respected.',
        ],
      },
      {
        heading: 'How to read your retention graph alongside chapters',
        paragraphs: [
          'One overlooked benefit of well-placed chapters is diagnostic clarity inside YouTube Studio. Comparing dips and spikes on your audience retention chart against your chapter boundaries helps pinpoint which sections hold attention and where viewers decide to skip ahead.',
          'Instead of guessing vaguely why watch time softened halfway through a video, clean chapters let you connect curve changes directly to identifiable editorial choices.',
        ],
        bullets: [
          'A sharp drop at a specific chapter start often signals that viewers jumped past a slower or less relevant topic.',
          'Small bumps or flat plateaus inside a technical chapter can indicate a section viewers rewatch or pause to follow.',
          'An immediate exit after jumping to the final chapter suggests the answer worked—consider whether the earlier setup can be tighter next time.',
          'Steady lines across several consecutive chapters usually mean pacing and transitions matched viewer expectations.',
        ],
      },
      {
        heading: 'Test and refine instead of guessing',
        paragraphs: [
          'Audience behavior varies sharply by niche. Viewers watching a repair guide appreciate instant access to step four, whereas viewers watching a documentary story may prefer broader act markers that preserve narrative flow.',
          'If you want to understand how clear labeling also affects search discovery without chasing gimmicks, compare these takeaways with [YouTube timestamps and SEO](#/blog/youtube-timestamps-seo-chapters).',
          'Use the proportional timeline preview inside the [Marktime Generator](#/) to inspect pacing before publishing: if your intro dominates a long bar or your core answer is buried in the final sliver, you can spot the structural issue before a single viewer clicks play.',
        ],
      },
      {
        heading: 'Checklist for retention-friendly chapters',
        paragraphs: [
          'Review these points during your final edit check before copying output to YouTube Studio:',
        ],
        bullets: [
          'Opening 00:00 chapter clearly signals the payoff of watching.',
          'Timestamps land cleanly at the real start of each new topic.',
          'Section labels explain what viewers get without giving away a flat spoiler.',
          'Pacing feels balanced across the timeline bar with no unnecessary filler segments.',
        ],
      },
    ],
  },
  {
    slug: 'pinned-comment-timestamps-vs-chapters',
    title: 'Pinned Comment Timestamps vs. Description Chapters: When to Use Each',
    metaDescription:
      'Understand the key difference between pinned comment timestamps and description chapters on YouTube, plus practical ways to combine both without confusion.',
    category: 'Workflow',
    publishedDate: 'December 17, 2026',
    readTime: '5 min read',
    excerpt:
      'Both turn blue and jump to a specific second when clicked—but only one builds the YouTube chapter bar on your video player.',
    sections: [
      {
        heading: 'The critical difference YouTube expects you to know',
        paragraphs: [
          'When you write a time like 03:45 inside a YouTube comment or inside a video description, YouTube automatically converts it into a clickable jump link. Because both behave similarly on click, many creators assume pasting timestamps into a pinned comment activates video chapters too.',
          'It does not. Pinned comment timestamps act strictly as clickable links inside the comment thread. Only properly formatted timestamps placed in the video description create the segmented player progress bar, hover labels, and expandable chapter strip.',
          'That distinction explains why a video can have a neatly pinned comment full of times yet still display one unbroken red progress bar across desktop and mobile players.',
        ],
      },
      {
        heading: 'When description chapters are the right choice',
        paragraphs: [
          'For almost every standard long-form video, place your full chapter list inside the description. That guarantees viewers see visual dividers along the scrub bar on desktop, mobile, and living-room apps, while also keeping your structure eligible for key-moments style discovery outside the comment section.',
          'Description chapters also work silently for viewers who never scroll down to read comments—especially on TV screens or embedded players where comment threads stay hidden.',
          'If you paste your timestamps into the description and still do not see dividers on the progress bar, verify every formatting rule using [why your YouTube chapters are not showing up](#/blog/why-youtube-chapters-not-showing).',
        ],
      },
      {
        heading: 'When a pinned comment timestamp shines',
        paragraphs: [
          'Pinned comments shine when you want a conversational shortcut rather than a structural table of contents. Because viewers regularly scroll straight to the comments to ask questions, verify details, or grab updates, a brief pinned timestamp note meets them right where they look.',
        ],
        bullets: [
          'Highlighting one standout moment: “Jump to 06:15 for the side-by-side comparison.”',
          'Adding a post-publish correction or addendum tied to an exact second where you misspoke.',
          'Pointing viewers directly to a frequently asked answer that appeared deep inside a livestream.',
          'Sharing a quick viewer prompt connected to a specific moment, such as “Did you agree with the take at 11:40?”',
        ],
      },
      {
        heading: 'Using both together without clutter',
        paragraphs: [
          'You do not have to copy-paste your entire fifteen-line description list into the pinned comment. Keep the full chapter index cleanly inside the description, and reserve the pinned comment for one helpful highlight, question prompt, or quick correction.',
          'Duplicating a huge timestamp list in both spots makes your comment section feel repetitive and creates twice as much maintenance work whenever you revise a video.',
        ],
        codeExample:
          'Description:\n00:00 Intro and test goals\n01:20 Mic setup on desk\n03:45 Outdoor wind test\n06:15 Final audio comparison\n08:00 Recommendation\n\nPinned comment:\nShort on time? Skip straight to 06:15 for the A/B audio comparison. Let me know which track sounded clearer to you.',
      },
      {
        heading: 'Updating both if you trim the video later',
        paragraphs: [
          'One subtle trap occurs when creators trim a segment inside YouTube Studio Editor after publishing. Updating the description chapters alone can leave a forgotten pinned comment pointing to the wrong second, confusing viewers who tap the comment link.',
          'Whenever you shift a timeline after an edit, adjust your master list first in the [Marktime Generator](#/)—where you can shift every timestamp forward or backward cleanly—and then review any pinned comment jump links so both stay synchronized.',
          'Keeping a quick note in your upload checklist about whether a pinned comment references a timestamp saves headaches weeks later when updating older evergreen tutorials.',
        ],
      },
      {
        heading: 'Quick decision guide',
        paragraphs: [
          'Need segmented scrub-bar chapters and expandable chapter browsing? Always use the video description and validate every rule before saving.',
          'Need a quick highlight, correction note, or viewer callout inside the conversation? Use a single pinned comment timestamp alongside your description chapters. Keeping each tool focused on what it does best makes your channel cleaner for both new viewers and regulars.',
        ],
      },
      {
        heading: 'Common questions about pinned timestamps',
        paragraphs: [
          'Does a pinned comment timestamp help if my description already has chapters? Yes, as a secondary spotlight—for example, directing busy viewers straight to a final verdict or correction—without replacing the full chapter list.',
          'Can viewers create timestamp links in regular comments? Yes, any valid MM:SS or H:MM:SS time in a comment turns clickable for that viewer, which is why pinning a helpful fan-made index on an older unchaptered upload can assist navigation even though it still will not activate the scrub-bar chapter strip.',
          'Does editing a pinned comment break notifications? No. You can update a pinned comment timestamp quietly whenever you refine a cut, keeping the link aligned with the live video.',
        ],
      },
    ],
  },
  {
    slug: 'youtube-shorts-chapters-timestamps',
    title: 'Can You Add Chapters to YouTube Shorts? What Works Instead',
    metaDescription:
      'Find out why YouTube Shorts do not use the normal long-form chapter bar and explore practical alternatives for pacing, captions, and linking full videos.',
    category: 'Troubleshooting',
    publishedDate: 'December 16, 2026',
    readTime: '5 min read',
    excerpt:
      'Short vertical videos are built for fast swipe viewing, not segmented scrub bars. Here is what actually works when structuring Shorts and pointing viewers deeper.',
    sections: [
      {
        heading: 'Do normal YouTube chapters work on Shorts?',
        paragraphs: [
          'No—YouTube Shorts do not display the standard segmented long-form chapter bar experience that appears across regular horizontal videos. Shorts are played inside a continuous vertical swipe feed where playback moves quickly and the description sits tucked behind a menu tap.',
          'Even if you paste a compliant 00:00 timestamp list into a Short’s description, viewers scrolling the Shorts feed will not browse chapter cards or hover along a titled progress bar the way they do on a ten-minute video.',
          'Knowing this upfront saves time spent troubleshooting why a perfectly formatted timestamp block produces no visual segments on a vertical upload.',
        ],
      },
      {
        heading: 'Why chapters rarely fit a Short anyway',
        paragraphs: [
          'Because Shorts run briefly—and YouTube requires every chapter to last at least 10 seconds with at least three chapters minimum—most sub-60-second clips have very little room for meaningful segmentation. Trying to split a thirty-five-second tip into three rigid sections usually interrupts pacing rather than helping viewers follow along.',
          'Even on longer vertical clips approaching the maximum Shorts duration, viewers expect one focused payoff delivered cleanly without pausing to study a table of contents.',
          'Instead of relying on hidden description timestamps, build navigation and clarity directly into the frames viewers actually see.',
        ],
      },
      {
        heading: 'Practical alternatives that work inside Shorts',
        paragraphs: [
          'The clearest way to give viewers structure in a vertical clip is visual signposting baked into the edit itself. Clear visual cues perform the exact job chapters handle on long-form video, without requiring a tap:',
        ],
        bullets: [
          'Add crisp on-screen section labels such as “Step 1: Trim ends,” “Step 2: Clamp,” and “Step 3: Sand smooth.”',
          'Open with a one-sentence hook stating what problem the Short solves and how many steps it covers.',
          'Use subtle progress indicators or numbered text headers in the upper safe zone so nothing collides with platform buttons.',
          'Keep cuts tight around distinct ideas so viewers naturally sense where each point begins and ends.',
          'Pair visual text cues with clean captions so viewers watching without audio still catch every transition.',
        ],
      },
      {
        heading: 'When description or comment timestamps still help',
        paragraphs: [
          'When a Short is watched on a standard desktop watch page rather than inside the vertical feed, description or pinned comment timestamps can sometimes serve as simple jump links for re-watching a dense moment—such as the exact ingredient list or final settings screen. Learn how those behave compared to true player chapters in [pinned comment timestamps vs. description chapters](#/blog/pinned-comment-timestamps-vs-chapters).',
          'Just keep expectations realistic: treat comment or description marks on a Short as a small bonus for desktop replay viewers, never as your primary navigation or discovery structure.',
        ],
      },
      {
        heading: 'Turn popular Shorts into chaptered long-form companions',
        paragraphs: [
          'If viewers consistently ask follow-up questions on a Short, that topic is a strong candidate for a full horizontal walkthrough. You can link the Short to the related long-form video using YouTube’s related video control so interested viewers tap straight into the full breakdown.',
          'On that companion long-form upload, full YouTube chapters shine. Build and check your complete description list inside the [Marktime Generator](#/) before publishing so viewers arriving from the Short can jump straight to the detailed explanation they wanted.',
        ],
        codeExample:
          'Long-form companion chapters:\n00:00 Quick summary from the Short\n00:40 Full parts and settings list\n02:15 Step-by-step walkthrough\n05:30 Troubleshooting common issues\n07:45 Final result and checklist',
      },
      {
        heading: 'Quick Shorts checklist',
        paragraphs: [
          'Before exporting your next vertical video, keep the viewer experience effortless:',
        ],
        bullets: [
          'One clear idea per Short instead of cramming five mini-chapters together.',
          'Readable on-screen labels placed away from captions and right-side interface icons.',
          'Optional related long-form video containing validated description chapters for deeper context.',
          'If you also maintain a horizontal version, double-check its list using our [troubleshooting guide for missing chapters](#/blog/why-youtube-chapters-not-showing).',
        ],
      },
      {
        heading: 'Common questions from Shorts creators',
        paragraphs: [
          'Will adding 00:00 timestamps to a Short hurt performance in the feed? No—plain text timestamps in a Short’s description simply sit there harmlessly, though they are rarely tapped inside the swipe feed.',
          'What if I cut a chaptered horizontal video into three Shorts? Give each clip its own strong opening line, on-screen context, and link back to the full horizontal tutorial so viewers who want the full sequence can jump straight into your structured chapters.',
        ],
      },
    ],
  },
  {
    slug: 'fix-broken-youtube-chapters',
    title: 'How to Fix Broken YouTube Chapters: Duplicates, Wrong Order, and Bad Spacing',
    metaDescription:
      'Step-by-step repair guide for messy YouTube timestamp lists: fix duplicate times, out-of-order lines, short gaps, mixed HH:MM:SS formats, and stray timestamps.',
    category: 'Troubleshooting',
    publishedDate: 'December 15, 2026',
    readTime: '6 min read',
    excerpt:
      'Already have a messy list of rough edit markers? Walk through a structured repair process to turn broken timestamps into clean, YouTube-ready chapters.',
    sections: [
      {
        heading: 'Repairing a messy list vs. diagnosing missing chapters',
        paragraphs: [
          'If you are trying to figure out from scratch why a video is not showing chapters at all—including channel or eligibility factors—start with [why your YouTube chapters are not showing up](#/blog/why-youtube-chapters-not-showing). This guide focuses specifically on cleaning up and repairing an existing list copied from editing notes, transcripts, or collaborator messages.',
          'Most broken drafts contain two or three overlapping mistakes stacked together, such as an out-of-order edit mark paired with a six-second transition chapter and mixed formatting styles. Fixing one error at a time without a sequence often hides the next issue until you hit Save.',
        ],
      },
      {
        heading: 'Five common structural flaws to repair first',
        paragraphs: [
          'Work down your list in this exact order so fixing one line does not accidentally break another:',
        ],
        bullets: [
          'Stray timestamps above the list: Remove any accidental time reference (like “skip to 02:15 for proof”) written inside your intro paragraph above the chapter block.',
          'Missing 00:00 anchor: Ensure the first line begins at 00:00, not 00:01 or 00:10.',
          'Duplicate or out-of-order rows: Sort timestamps strictly ascending so no two lines share the exact same second and no row jumps backward.',
          'Segments shorter than 10 seconds: Merge any tiny 4- to 9-second transition into the chapter right before or after it.',
          'Mixed timestamp formats: Normalize lines like “1:02:5” or “01:02.4” into consistent MM:SS or H:MM:SS notation.',
        ],
      },
      {
        heading: 'Before and after repair example',
        paragraphs: [
          'Look closely at a typical rough draft pasted straight out of editing notes. It has an extra starting delay, an out-of-order line, a duplicate mark, a chapter lasting only six seconds, and inconsistent brackets and separators:',
        ],
        codeExample:
          'BEFORE (broken):\n[00:05] Intro\n01:20 - Gear overview\n01:20 Mic check\n03:00 Editing workflow\n02:15 Lighting tip\n03:06 Quick export\n1:02:05 Final wrap\n\nAFTER (clean and valid):\n00:00 Intro\n01:20 Gear overview and mic check\n02:15 Lighting tip\n03:00 Editing workflow and export\n1:02:05 Final wrap',
      },
      {
        heading: 'Cleaning weird spacing and punctuation',
        paragraphs: [
          'Pasting notes from spreadsheets, Slack messages, or Notion exports frequently sneaks in invisible formatting problems: trailing colons, double hyphens, curly brackets, tab characters, or numbered bullet prefixes like “1. 00:00 Intro.” While some separators work fine, stripping clutter keeps every line uniform and predictable.',
          'Also check for lines containing only a timestamp with no title, or a chapter title accidentally wrapped onto a second line below the time. Each chapter must sit on a single line pairing one valid timestamp with one concise label.',
        ],
      },
      {
        heading: 'Merging versus splitting short chapters',
        paragraphs: [
          'Whenever two marks sit less than 10 seconds apart, you have two clean choices: merge them into a single combined title, or adjust the cut point slightly if the second topic genuinely lasts longer and the mark was simply logged late.',
          'Always check the gap at the very bottom too. If your video finishes at 14:22 and your last marker reads 14:15, pulling that closing mark back to 14:10 or dropping it keeps the final segment at or above the 10-second floor. If you trimmed the front of your cut after logging marks, see [how to shift timestamps fast after re-editing](#/blog/update-timestamps-after-re-editing).',
        ],
      },
      {
        heading: 'Using the validator to repair lists in seconds',
        paragraphs: [
          'Rather than scanning timestamps line by line by eye, paste your raw notes directly into the Paste text tab of the [Marktime Generator](#/). The parser automatically strips common brackets, numbered prefixes, and stray dashes while preserving each timestamp and title.',
        ],
        bullets: [
          'Click “Set first chapter to 00:00” if the validator flags your opening line.',
          'Click “Auto-sort chronologically” when rows are pasted out of order.',
          'Check any row highlighted with a duration warning and merge or widen the gap until it clears 10 seconds.',
          'Enter your total video length in the optional field to confirm the final outro chapter passes too.',
          'Copy the normalized output with consistent spacing and zero stray characters before pasting into YouTube Studio.',
        ],
      },
      {
        heading: 'Preventing messy drafts on future uploads',
        paragraphs: [
          'Most broken chapter lists start with rushed copy-pasting from multiple apps. Keeping a single clean scratch note while editing—logging times in whole seconds only when you lock your rough cut—eliminates duplicates and bracket clutter before upload day.',
          'If a video passes sixty minutes, confirm every line follows a consistent H:MM:SS or MM:SS convention before pasting, and give yourself one final hover pass across the visual scrub bar preview to catch typos or misplaced boundaries.',
        ],
      },
    ],
  },
  {
    slug: 'youtube-chapter-title-formulas',
    title: 'Chapter Title Formulas: Short, Clear Labels Viewers Actually Tap',
    metaDescription:
      'Use repeatable YouTube chapter title formulas—verb-first, question, and step-based labels—with before-and-after rewrites built for mobile scannability.',
    category: 'Workflow',
    publishedDate: 'December 14, 2026',
    readTime: '5 min read',
    excerpt:
      'Vague labels like “Part 2” or “More tips” tell viewers nothing. Use short, concrete title formulas that stay readable on mobile scrub bars.',
    sections: [
      {
        heading: 'Why scannability beats cleverness on the scrub bar',
        paragraphs: [
          'While our earlier post on [writing chapter titles for search traffic](#/blog/write-chapter-titles-for-search) focused on topic discoverability, this guide zooms in on how titles read on screen. Viewers hovering a progress bar or scanning a phone screen give each label a fraction of a second.',
          'Long, chatty chapter titles get clipped on narrow mobile displays and hide the real takeaway past the ellipsis. Aim for roughly 3 to 6 concrete words—usually under 35 to 40 characters—so the full promise fits cleanly on one line without forcing anyone to guess what follows the cutoff.',
          'Short labels also look calmer inside the expandable chapter strip below your player, turning a busy list into a clean visual menu.',
        ],
      },
      {
        heading: 'Four dependable chapter title formulas',
        paragraphs: [
          'Keeping a few simple patterns on hand removes guesswork when labeling a timeline right before upload. Pick the formula that matches the job of the video:',
        ],
        bullets: [
          'Verb + Outcome: “Fix echo in small rooms” or “Balance audio tracks.” Strong for tutorials and fixes.',
          'Topic + Context: “Battery test on full brightness” or “Menu layout for beginners.” Ideal for reviews.',
          'Question Formula: “Is the upgrade worth it?” or “Which lens works indoors?” Useful for honest turning points.',
          'Numbered Step Formula: “Step 1: Prep the canvas” or “Step 2: Export presets.” Best for linear build guides.',
        ],
      },
      {
        heading: 'Before-and-after rewrites',
        paragraphs: [
          'Notice how tightening filler phrases and replacing generic placeholders instantly clarifies every moment on a phone screen. Every label in the revised list communicates an unmistakable promise in three to five words:',
        ],
        codeExample:
          'BEFORE (vague or truncated):\n00:00 Hey guys welcome back to the channel\n01:15 Part 1\n03:40 Talking about some extra lighting tips\n06:10 More tips and tricks you should try\n08:45 Final thoughts and conclusion\n\nAFTER (short and clear):\n00:00 Intro and lighting goal\n01:15 Place the key light\n03:40 Soften harsh shadows\n06:10 Match background warmth\n08:45 Final setup verdict',
      },
      {
        heading: 'Handling mobile truncation gracefully',
        paragraphs: [
          'Because phones trim long titles from the right edge, word order matters just as much as total length. Compare “Common mistakes when mixing dialogue” with “Mixing dialogue: common mistakes.” The second version puts the subject immediately inside the visible opening words even on narrow screens.',
          'If a title still feels squeezed, drop filler modifiers like “really,” “actually,” or “quick overview of” before cutting the meaningful noun.',
        ],
      },
      {
        heading: 'Words to trim immediately',
        paragraphs: [
          'Certain filler words show up repeatedly in first-draft chapter lists and add zero clarity. Deleting them almost always improves tap confidence:',
        ],
        bullets: [
          'Drop conversational openers like “Now we look at,” “Let’s talk about,” or “In this part.”',
          'Replace numbered voids like “Tip 1,” “Part 2,” or “Section C” with the actual subject.',
          'Avoid ALL CAPS shouting—normal sentence case reads faster and looks calmer on the player bar.',
          'Skip repeating your full video title inside every chapter row.',
        ],
      },
      {
        heading: 'Test readability before copying to YouTube',
        paragraphs: [
          'After rewriting your chapter labels, paste them into the [Marktime Generator](#/) and hover across each segment of the interactive preview bar. Reading the labels one by one in the header readout mimics the real scrub-bar hover experience, making bloated or repetitive phrases easy to spot and trim before you publish.',
          'Once your titles feel sharp and consistent, check that every line also stays aligned with [how chapters interact with audience retention](#/blog/youtube-chapters-and-audience-retention) so expectations match the footage.',
        ],
      },
      {
        heading: 'Quick editing checklist',
        paragraphs: [
          'Give your labels one thirty-second polish pass before saving in YouTube Studio:',
        ],
        bullets: [
          'Every title stands alone clearly without needing context from the line above.',
          'Key noun or verb sits inside the first three words so mobile truncation never hides the point.',
          'Zero placeholder labels like “Misc,” “Other,” or “Bonus stuff.”',
          'Consistent sentence case and punctuation across the entire list.',
        ],
      },
      {
        heading: 'Adapting formulas across video styles',
        paragraphs: [
          'You do not have to use the exact same tone on every upload. Software tutorials thrive on verb-first labels (“Import raw clips,” “Adjust white balance”), gear comparisons feel clearest with topic-plus-context pairs (“Microphone test indoors,” “Auto-focus in low light”), and essay videos work nicely with crisp questions or thematic phrases.',
          'Save two or three favorite chapter templates in your notes so naming every new upload takes minutes instead of slowing down your publish schedule.',
        ],
      },
    ],
  },
];
