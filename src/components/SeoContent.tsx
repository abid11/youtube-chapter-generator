import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';

const RULES_DATA = [
  {
    number: '01',
    title: 'First timestamp must be 00:00',
    description:
      'YouTube requires the opening chapter to begin at exactly zero seconds. Starting at 00:01 or 00:15 disables the entire chapter bar silently with no error message in Studio.',
    example: '00:00 Introduction',
  },
  {
    number: '02',
    title: 'Include at least 3 chapters',
    description:
      'One or two timestamps act as clickable jump links inside your description, but they will not split the video progress bar into named chapters until a third mark is added.',
    example: '00:00 · 01:15 · 03:40',
  },
  {
    number: '03',
    title: 'Keep every chapter 10 seconds or longer',
    description:
      'Each segment between two timestamps—including the final chapter before the video ends—needs a minimum runtime of 10 seconds. Anything shorter prevents chapters from activating.',
    example: '01:15 → 01:25 (10s min)',
  },
  {
    number: '04',
    title: 'List timestamps in ascending order',
    description:
      'Every line must move forward in time without duplicates or backwards jumps. Place all timestamps on their own consecutive lines in the video description.',
    example: '00:00 < 02:10 < 05:05',
  },
];

const STEPS_DATA = [
  {
    step: '01',
    title: 'Add or paste timestamps',
    body: 'Type chapters row by row or paste rough editing notes into the YouTube chapter generator. Brackets, hyphens, and numbered lists are parsed automatically.',
  },
  {
    step: '02',
    title: 'Shift times after editing',
    body: 'Added a 12-second teaser or trimmed a cold open? Shift every mark forward or backward in seconds while keeping 00:00 pinned.',
  },
  {
    step: '03',
    title: 'Confirm all four checks pass',
    body: 'Watch the live validator verify start time, minimum count, 10-second gaps, and chronological sequence. Add your total video length to double-check the outro.',
  },
  {
    step: '04',
    title: 'Paste into YouTube Studio',
    body: 'Click Copy for YouTube, open Video details in YouTube Studio, paste the list on fresh lines in your description, and hit Save.',
  },
];

const FAQ_DATA = [
  {
    question: "Why aren't my YouTube chapters showing up on the player bar?",
    answer:
      'YouTube hides chapters silently when any requirement fails. Double-check that your first line is 00:00, there are at least three chapters, every segment (including the last one) lasts at least 10 seconds, and the times ascend cleanly. Active copyright or community guideline strikes can also temporarily disable chapters.',
  },
  {
    question: 'Does this YouTube timestamp maker support videos over an hour?',
    answer:
      'Yes. Once any chapter reaches 60 minutes, timestamps automatically switch to H:MM:SS format (for example, 1:04:20). Both MM:SS and H:MM:SS are fully supported by YouTube and Google Key Moments.',
  },
  {
    question: 'Should I use a space or a hyphen after each timestamp?',
    answer:
      'YouTube recognizes both formats: "00:00 Intro" and "00:00 - Intro" work equally well. A single space is the cleanest default because YouTube strips punctuation and shows only the chapter title on the player scrubber.',
  },
  {
    question: 'Can manual chapters override YouTube automatic chapters?',
    answer:
      'Yes. Adding a valid manual timestamp list to your description automatically overrides YouTube’s auto-generated chapters for that video.',
  },
  {
    question: 'Where should I place chapters in my video description?',
    answer:
      'Place them anywhere in the description block as long as each chapter sits on its own line. Most creators put them right beneath the opening two-line summary so mobile viewers and search engines find them quickly.',
  },
  {
    question: 'Is this YouTube chapter generator free and private?',
    answer:
      'Completely. There is no account, no upload, and no API key. Everything runs locally in your browser, and your draft is saved only in your own device’s local storage.',
  },
];

interface SeoContentProps {
  onNavigateBlog?: () => void;
}

export function SeoContent({ onNavigateBlog }: SeoContentProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mt-24 sm:mt-32 border-t border-[var(--color-line)]">
      {/* Section 1: How YouTube chapters work */}
      <section className="max-w-[1160px] mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.03em] leading-[1.12] text-[var(--color-ink)]">
              How YouTube chapters work
            </h2>
            <p className="mt-5 text-[16px] leading-[1.7] text-[var(--color-ink-secondary)] max-w-[60ch]">
              When you place a formatted list of timestamps inside your video description, YouTube
              splits the scrub bar into distinct labeled segments. Viewers see the active section
              name while hovering, tap directly to the moment they need, and browse a visual chapter
              strip beneath the player.
            </p>
            <p className="mt-4 text-[16px] leading-[1.7] text-[var(--color-ink-secondary)] max-w-[60ch]">
              Well-named chapters also power Key Moments inside Google Search, giving long videos
              more surface area for specific questions. Using clear, searchable chapter titles turns
              a single upload into multiple entry points.
            </p>
          </div>

          {/* Crisp editorial anatomy diagram — pure CSS, zero clutter */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-[var(--color-surface)] p-6 sm:p-8">
              <div className="flex items-center justify-between text-xs text-[var(--color-ink-muted)] mb-5">
                <span className="font-medium text-[var(--color-ink)]">
                  Description to player bar
                </span>
                <span className="font-mono tabular-nums">08:15 runtime</span>
              </div>

              <div className="font-mono text-xs leading-6 text-[var(--color-ink-secondary)] pb-6 border-b border-[var(--color-line)] tabular-nums">
                <div className="flex gap-4">
                  <span className="text-[var(--color-ink)] font-medium">00:00</span>
                  <span>Intro</span>
                </div>
                <div className="flex gap-4">
                  <span className="text-[var(--color-accent)] font-medium">01:30</span>
                  <span className="text-[var(--color-ink)] font-medium">Setup &amp; gear</span>
                </div>
                <div className="flex gap-4">
                  <span className="text-[var(--color-ink)] font-medium">04:45</span>
                  <span>Live walkthrough</span>
                </div>
              </div>

              <div className="pt-6">
                <div className="flex items-center gap-1">
                  <div className="h-1.5 rounded-full bg-[#d4d6dc]" style={{ width: '20%' }} />
                  <div
                    className="h-2 rounded-full bg-[var(--color-accent)]"
                    style={{ width: '40%' }}
                  />
                  <div className="h-1.5 rounded-full bg-[#d4d6dc]" style={{ width: '40%' }} />
                </div>
                <div className="mt-3 flex items-center justify-between text-xs">
                  <span className="text-[var(--color-ink-muted)]">Intro</span>
                  <span className="font-medium text-[var(--color-ink)]">Setup &amp; gear · 01:30</span>
                  <span className="text-[var(--color-ink-muted)]">Live walkthrough</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Chapter Rules Explained */}
      <section
        id="rules"
        className="border-t border-[var(--color-line)] bg-[var(--color-surface)]/60 scroll-mt-16"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-20 sm:py-28">
          <div className="max-w-2xl mb-14">
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.03em] leading-[1.12] text-[var(--color-ink)]">
              The four official YouTube chapter rules
            </h2>
            <p className="mt-4 text-[16px] leading-[1.65] text-[var(--color-ink-secondary)]">
              YouTube only activates clickable timeline chapters when every rule below passes. Our
              timestamp validator checks all four automatically as you type.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-12">
            {RULES_DATA.map((rule) => (
              <article
                key={rule.number}
                className="pt-6 border-t border-[var(--color-line-strong)]"
              >
                <div className="flex items-baseline justify-between gap-4 mb-3">
                  <span className="font-mono text-xs font-medium text-[var(--color-ink-muted)] tabular-nums">
                    {rule.number}
                  </span>
                  <span className="font-mono text-xs text-[var(--color-ink-secondary)] tabular-nums">
                    {rule.example}
                  </span>
                </div>
                <h3 className="text-lg font-semibold tracking-[-0.02em] text-[var(--color-ink)]">
                  {rule.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.65] text-[var(--color-ink-secondary)]">
                  {rule.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Step-by-Step Guide */}
      <section
        id="guide"
        className="border-t border-[var(--color-line)] scroll-mt-16"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-20 sm:py-28">
          <div className="max-w-2xl mb-14">
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.03em] leading-[1.12] text-[var(--color-ink)]">
              How to add chapters step by step
            </h2>
            <p className="mt-4 text-[16px] leading-[1.65] text-[var(--color-ink-secondary)]">
              Go from rough timeline markers to a verified description block in under a minute.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {STEPS_DATA.map((item) => (
              <div key={item.step} className="flex flex-col">
                <span className="font-display text-3xl font-bold tracking-[-0.04em] text-[var(--color-line-strong)] tabular-nums">
                  {item.step}
                </span>
                <h3 className="mt-4 text-base font-semibold tracking-[-0.015em] text-[var(--color-ink)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.65] text-[var(--color-ink-secondary)]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: FAQ */}
      <section
        id="faq"
        className="border-t border-[var(--color-line)] scroll-mt-16"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-20 sm:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-4">
              <h2 className="text-[clamp(1.75rem,3vw,2.35rem)] font-bold tracking-[-0.03em] leading-[1.12] text-[var(--color-ink)]">
                Frequently asked questions
              </h2>
              <p className="mt-4 text-[15px] leading-[1.65] text-[var(--color-ink-secondary)]">
                Everything you need to know about formatting timestamps and troubleshooting missing
                chapters on YouTube.
              </p>
              {onNavigateBlog && (
                <a
                  href="#/blog"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateBlog();
                  }}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-ink)] hover:text-[var(--color-accent)] transition-colors"
                >
                  Read our chapter guides
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
            </div>

            <div className="lg:col-span-8 divide-y divide-[var(--color-line)] border-t border-b border-[var(--color-line)]">
              {FAQ_DATA.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-5 flex items-center justify-between gap-6 text-left cursor-pointer group focus:outline-none focus-visible:underline"
                    >
                      <span className="text-[16px] font-medium text-[var(--color-ink)] group-hover:text-[var(--color-accent)] transition-colors">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 text-[var(--color-ink-muted)] transition-transform duration-200 ease-out ${
                          isOpen ? 'rotate-180 text-[var(--color-ink)]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-6 pr-8 text-[15px] leading-[1.7] text-[var(--color-ink-secondary)]">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
