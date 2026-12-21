import { NEW_BLOG_POSTS } from './newBlogPosts';

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  codeExample?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  metaDescription: string;
  category: string;
  publishedDate: string;
  readTime: string;
  excerpt: string;
  sections: BlogSection[];
}

const ORIGINAL_BLOG_POSTS: BlogPost[] = [
  {
    slug: 'why-youtube-chapters-not-showing',
    title: "Why Your YouTube Chapters Aren't Showing Up (And How to Fix Every Cause)",
    metaDescription:
      'Troubleshooting checklist for missing YouTube chapters. Fix 00:00 errors, 10-second minimums, duplicate timestamps, and formatting glitches fast.',
    category: 'Troubleshooting',
    publishedDate: 'December 12, 2026',
    readTime: '6 min read',
    excerpt:
      'YouTube hides chapters silently whenever a single rule fails. Walk through the seven real causes behind missing timeline segments and fix them in minutes.',
    sections: [
      {
        heading: 'Why YouTube fails silently',
        paragraphs: [
          'Unlike upload errors or copyright alerts, YouTube Studio never displays a warning banner when your chapter list is malformed. Your video simply publishes with a single solid progress bar, and timestamps appear as plain blue jump links in the description.',
          'Fortunately, YouTube’s parser is deterministic. Almost every broken chapter list comes down to one of a handful of strict formatting or account rules.',
        ],
      },
      {
        heading: '1. Missing or mistyped 00:00 start time',
        paragraphs: [
          'The very first timestamp in your description must be zero seconds. Starting at 00:01, 00:05, or placing a stray timestamp above your chapter list (for example, referencing a highlight at 04:20 inside your opening paragraph) breaks the parser.',
        ],
        codeExample: '00:00 Introduction\n01:12 Lighting setup\n03:45 Camera settings',
      },
      {
        heading: '2. Fewer than three chapters or segments under 10 seconds',
        paragraphs: [
          'YouTube requires at least three timestamps to draw dividers on the player bar. Equally important, every chapter must last at least 10 full seconds—including the very last chapter between your final timestamp and the end of the video.',
          'If your video ends at 08:12 and your final mark is 08:05, that closing chapter is only 7 seconds long. Pull it back to 08:00 or remove it so every segment clears the minimum.',
        ],
      },
      {
        heading: '3. Out-of-order, duplicated, or inconsistent formatting',
        paragraphs: [
          'Check for accidental copy-paste slips where two chapters share the same second or a later section jumps backward in time. Stick to consistent line structure throughout your block:',
        ],
        bullets: [
          'Use MM:SS for videos under one hour and H:MM:SS once you cross 60 minutes.',
          'Avoid writing decimal seconds like 01:15.40 or extra colons.',
          'Keep each timestamp on its own line with no trailing notes interfering with the pattern.',
          'Use a single space or hyphen between the time and title for maximum parser clarity.',
        ],
      },
      {
        heading: '4. Channel eligibility and automatic override quirks',
        paragraphs: [
          'Even perfectly formatted timestamps stay hidden if a channel has an active strike, if a video has fewer than a minimum processing window after upload, or if a very new video is still finishing server-side indexing. After saving your description, wait 2–5 minutes and refresh in a private window.',
        ],
      },
    ],
  },
  {
    slug: 'write-chapter-titles-for-search',
    title: 'How to Write YouTube Chapter Titles That Win Search Traffic',
    metaDescription:
      'Learn how clear, concise YouTube chapter titles boost viewer retention and earn Google Key Moments search visibility without keyword stuffing.',
    category: 'Growth & SEO',
    publishedDate: 'December 4, 2026',
    readTime: '5 min read',
    excerpt:
      'Generic labels like “Part 1” and “Tips” waste valuable real estate. Here is how to name chapters so both viewers and Google Search know what happens inside.',
    sections: [
      {
        heading: 'Chapters are more than navigation markers',
        paragraphs: [
          'Most creators write chapter labels as an afterthought right before hitting Publish. Yet chapter titles appear directly inside three high-attention places: the hover tooltip on the YouTube scrub bar, the expandable chapter drawer beneath your video, and Google Search Key Moments.',
          'When someone searches for a narrow question your 14-minute video answers at 06:40, a descriptive chapter title helps Google drop that viewer directly onto the exact second.',
        ],
      },
      {
        heading: 'Front-load the concrete noun or action',
        paragraphs: [
          'On mobile screens and narrow search snippets, long chapter names get truncated after roughly 35–45 characters. Put the meaningful phrase at the very beginning and skip filler words.',
        ],
        bullets: [
          'Weak: “Now let’s talk about microphone placement”',
          'Better: “Microphone placement for small rooms”',
          'Weak: “Tip number 3”',
          'Better: “Fix echo with basic curtains”',
        ],
      },
      {
        heading: 'Keep pacing honest and balanced',
        paragraphs: [
          'Avoid slicing a video into dozens of 12-second micro-chapters just to cram in keywords. Viewers quickly ignore cluttered progress bars, and overly fragmented chapters dilute watch flow. For most tutorials and reviews, one clear chapter every 60 to 150 seconds strikes the right balance.',
          'Use natural spoken phrasing that mirrors the actual moment in the video. Clarity earns clicks and keeps viewers watching once they jump in.',
        ],
      },
      {
        heading: 'Formatting example you can adapt',
        paragraphs: [
          'Compare how immediately scannable a tight, descriptive list looks in a video description:',
        ],
        codeExample:
          '00:00 What this guide covers\n00:50 Choosing the right tripod head\n02:35 Balancing heavy lenses safely\n05:10 Smooth pan technique\n07:40 Common wobble mistakes\n09:15 Quick field checklist',
      },
    ],
  },
  {
    slug: 'update-timestamps-after-re-editing',
    title: 'How to Shift Timestamps Fast After Re-Editing a YouTube Video',
    metaDescription:
      'Stop recalculating timestamps by hand after trimming an intro or inserting a sponsor read. Use batch time-shifting to update every YouTube chapter accurately.',
    category: 'Workflow',
    publishedDate: 'November 26, 2026',
    readTime: '4 min read',
    excerpt:
      'Nothing derails a publish deadline faster than adding an 18-second cold open and realizing twelve timestamps are now off. Here is a reliable editing workflow.',
    sections: [
      {
        heading: 'The last-minute timeline shift problem',
        paragraphs: [
          'It happens to every creator: you log timestamps against your first rough cut, then tighten the opening hook by 14 seconds or insert a 25-second sponsor read before the main walkthrough. Suddenly every chapter mark lands early or awkwardly mid-sentence.',
          'Manually adding or subtracting seconds across a dozen MM:SS values invites subtle arithmetic mistakes—especially across minute and hour boundaries like 09:52 plus 18 seconds.',
        ],
      },
      {
        heading: 'Pin 00:00 when modifying only the intro',
        paragraphs: [
          'When you add a teaser clip at the very front of a video, your opening chapter still must start at 00:00 for YouTube to show chapters. Every chapter after the intro moves forward by the exact length of the added clip.',
          'Keeping 00:00 pinned while batch-shifting the remaining rows preserves YouTube rule compliance in one step instead of forcing you to manually fix the first row afterward.',
        ],
      },
      {
        heading: 'A quick three-step workflow before exporting',
        paragraphs: [
          'Follow this routine to keep chapters synced across revisions without touching a spreadsheet:',
        ],
        bullets: [
          'Paste your previous timestamp notes directly into Marktime’s Paste text mode.',
          'Measure the exact duration change in your editor in whole seconds (for example, +18s or -12s).',
          'Apply the shift with “Keep 00:00 pinned” enabled, check the 10-second duration warning, and copy the updated list.',
        ],
      },
      {
        heading: 'Handling hour-long podcasts and livestreams',
        paragraphs: [
          'If a shift pushes any timestamp past 59:59 into 1:00:00 or beyond, make sure your entire output formats hours consistently so your description stays easy to read and verify. Always re-check your final chapter against the newly exported video length so the outro still meets the 10-second minimum.',
        ],
      },
    ],
  },
];

export const BLOG_POSTS: BlogPost[] = [...NEW_BLOG_POSTS, ...ORIGINAL_BLOG_POSTS].sort(
  (a, b) => new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime()
);

