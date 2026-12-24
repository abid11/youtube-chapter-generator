/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BlogArticleView, BlogIndexView } from './components/BlogView';
import { ChapterEditor, EditorMode } from './components/ChapterEditor';
import { CookieConsent } from './components/CookieConsent';
import { SeoContent } from './components/SeoContent';
import { AboutView, ContactView, PrivacyView } from './components/StaticPages';
import { TimelinePreview } from './components/TimelinePreview';
import { ValidatorOutput } from './components/ValidatorOutput';
import { BLOG_POSTS } from './data/blogPosts';
import {
  ChapterRow,
  OutputSeparator,
  createRowId,
  formatChaptersOutput,
  formatTimestamp,
  getSampleChapters,
  loadSavedChapters,
  parseTimestamp,
  saveChapters,
  shiftChapters,
  validateChapters,
} from './utils/chapters';
import {
  AppRoute,
  CONTACT_EMAIL,
  parseHashRoute,
  routeToHash,
  updatePageSeo,
} from './utils/seo';

const NAV_ITEMS: { label: string; route: AppRoute; href: string }[] = [
  { label: 'Generator', route: { view: 'generator' }, href: '/' },
  { label: 'Blog', route: { view: 'blog' }, href: '/blog' },
  { label: 'About', route: { view: 'about' }, href: '/about' },
  { label: 'Contact', route: { view: 'contact' }, href: '/contact' },
  { label: 'Privacy', route: { view: 'privacy' }, href: '/privacy' },
];

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? parseHashRoute(window.location.pathname !== '/' ? window.location.pathname : window.location.hash) : { view: 'generator' }
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [forceCookieBanner, setForceCookieBanner] = useState(false);

  const [rows, setRows] = useState<ChapterRow[]>(() => {
    const saved = loadSavedChapters();
    return saved ?? getSampleChapters();
  });
  const [mode, setMode] = useState<EditorMode>('rows');
  const [rawText, setRawText] = useState<string>(() =>
    formatChaptersOutput(loadSavedChapters() ?? getSampleChapters(), 'space')
  );
  const [separator, setSeparator] = useState<OutputSeparator>('space');
  const [videoDurationInput, setVideoDurationInput] = useState('');
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [highlightedRowId, setHighlightedRowId] = useState<string | null>(null);
  const [previousRowsBeforeShift, setPreviousRowsBeforeShift] = useState<ChapterRow[] | null>(null);

  const toastTimerRef = useRef<number | null>(null);
  const copiedTimerRef = useRef<number | null>(null);

  useEffect(() => {
    saveChapters(rows);
  }, [rows]);

  // Listen to browser back/forward navigation
  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute(window.location.pathname !== '/' ? window.location.pathname : window.location.hash));
      setMobileMenuOpen(false);
    };
    if (/^#\/?(blog(\/.*)?|about|contact|privacy)$/.test(window.location.hash)) { window.history.replaceState(null, '', window.location.hash.replace(/^#/, '')); } window.addEventListener('popstate', onHashChange); window.addEventListener('hashchange', onHashChange); const handleClick = (event: MouseEvent) => { const link = (event.target as HTMLElement).closest('a'); const href = link?.getAttribute('href'); if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !href || !/^\/(blog(\/.*)?|about|contact|privacy)?$/.test(href)) return; event.preventDefault(); if (window.location.pathname !== href) window.history.pushState(null, '', href); setRoute(parseHashRoute(href)); window.scrollTo({ top: 0, behavior: 'smooth' }); }; document.addEventListener('click', handleClick);
    return () => { window.removeEventListener('hashchange', onHashChange); window.removeEventListener('popstate', onHashChange); document.removeEventListener('click', handleClick); };
  }, []);

  // Update document title, meta description, OpenGraph, Twitter, and canonical link per route
  useEffect(() => {
    if (route.view === 'generator') {
      updatePageSeo({
        title: 'YouTube Chapter Generator — Format & Validate Timestamps Free',
        description:
          'Free YouTube chapter generator and YouTube timestamp maker. Paste lines or edit rows, shift timestamps by seconds, validate all YouTube chapter rules live, and copy clean output.',
        canonicalHash: '/',
      });
    } else if (route.view === 'blog') {
      updatePageSeo({
        title: 'Blog — YouTube Chapter Guides & Troubleshooting | Marktime',
        description:
          'Original guides on fixing missing YouTube chapters, writing chapter titles for Google Key Moments, and updating timestamps fast after video edits.',
        canonicalHash: '/blog',
      });
    } else if (route.view === 'article') {
      const post = BLOG_POSTS.find((p) => p.slug === route.slug) ?? BLOG_POSTS[0];
      updatePageSeo({
        title: `${post.title} | Marktime`,
        description: post.metaDescription,
        canonicalHash: `/blog/${post.slug}`,
      });
    } else if (route.view === 'about') {
      updatePageSeo({
        title: 'About Us — Marktime YouTube Chapter Generator',
        description:
          'Learn how Marktime builds fast, privacy-first tools for YouTube creators with zero accounts, no server uploads, and clear documentation.',
        canonicalHash: '/about',
      });
    } else if (route.view === 'contact') {
      updatePageSeo({
        title: 'Contact Us — Marktime Support & Feedback',
        description:
          'Contact the Marktime team with bug reports, feature requests, or questions about the free YouTube chapter generator and timestamp validator.',
        canonicalHash: '/contact',
      });
    } else if (route.view === 'privacy') {
      updatePageSeo({
        title: 'Privacy Policy — Cookies & Advertising | Marktime',
        description:
          'Read Marktime’s Privacy Policy covering local storage, cookies, Google AdSense third-party advertising cookies, personalised ads, and opt-out controls.',
        canonicalHash: '/privacy',
      });
    }
  }, [route]);

  const navigate = useCallback((nextRoute: AppRoute) => {
    const nextHash = routeToHash(nextRoute);
    if (window.location.pathname !== nextHash) {
      window.history.pushState(null, '', nextHash); setRoute(parseHashRoute(nextHash));
    }
    setRoute(nextRoute);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const showToast = (message: string) => {
    setToast(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2400);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (copiedTimerRef.current) window.clearTimeout(copiedTimerRef.current);
    };
  }, []);

  const videoDurationSeconds = useMemo(() => {
    if (!videoDurationInput.trim()) return null;
    return parseTimestamp(videoDurationInput);
  }, [videoDurationInput]);

  const report = useMemo(
    () => validateChapters(rows, videoDurationSeconds),
    [rows, videoDurationSeconds]
  );

  const formattedOutput = useMemo(
    () => formatChaptersOutput(rows, separator),
    [rows, separator]
  );

  const hasUnsorted = useMemo(() => {
    const valid = report.parsedRows.filter((r) => r.seconds !== null);
    for (let i = 1; i < valid.length; i++) {
      if ((valid[i].seconds ?? 0) < (valid[i - 1].seconds ?? 0)) {
        return true;
      }
    }
    return false;
  }, [report.parsedRows]);

  const handleModeChange = (nextMode: EditorMode) => {
    if (nextMode === 'paste' && mode === 'rows') {
      setRawText(formatChaptersOutput(rows, separator));
    }
    setMode(nextMode);
  };

  const handleAddRow = () => {
    const lastValid = [...report.parsedRows].reverse().find((r) => r.seconds !== null);
    const nextSeconds =
      rows.length === 0
        ? 0
        : lastValid?.seconds !== null && lastValid?.seconds !== undefined
          ? lastValid.seconds + 60
          : rows.length * 60;
    const nextRow: ChapterRow = {
      id: createRowId(),
      time: formatTimestamp(nextSeconds, report.usesHours || nextSeconds >= 3600),
      title: '',
    };
    setRows((prev) => [...prev, nextRow]);
  };

  const handleRemoveRow = (id: string) => {
    setRows((prev) => prev.filter((row) => row.id !== id));
  };

  const handleUpdateRow = (id: string, field: 'time' | 'title', value: string) => {
    setRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [field]: value } : row))
    );
  };

  const handleSortRows = () => {
    const sorted = [...rows].sort((a, b) => {
      const sa = parseTimestamp(a.time);
      const sb = parseTimestamp(b.time);
      if (sa === null && sb === null) return 0;
      if (sa === null) return 1;
      if (sb === null) return -1;
      return sa - sb;
    });
    setRows(sorted);
    if (mode === 'paste') {
      setRawText(formatChaptersOutput(sorted, separator));
    }
    showToast('Sorted chapters chronologically');
  };

  const handleFixStartZero = () => {
    if (rows.length === 0) return;
    const updated = rows.map((row, idx) =>
      idx === 0 ? { ...row, time: '00:00' } : row
    );
    setRows(updated);
    if (mode === 'paste') {
      setRawText(formatChaptersOutput(updated, separator));
    }
    showToast('First chapter set to 00:00');
  };

  const handleShiftAll = (deltaSeconds: number, keepFirstAtZero: boolean) => {
    setPreviousRowsBeforeShift(rows);
    const shifted = shiftChapters(rows, deltaSeconds, keepFirstAtZero);
    setRows(shifted);
    if (mode === 'paste') {
      setRawText(formatChaptersOutput(shifted, separator));
    }
    showToast(
      `Shifted timestamps by ${deltaSeconds > 0 ? `+${deltaSeconds}s` : `${deltaSeconds}s`}`
    );
  };

  const handleUndoShift = () => {
    if (!previousRowsBeforeShift) return;
    setRows(previousRowsBeforeShift);
    if (mode === 'paste') {
      setRawText(formatChaptersOutput(previousRowsBeforeShift, separator));
    }
    setPreviousRowsBeforeShift(null);
    showToast('Reverted previous time shift');
  };

  const handleLoadSample = () => {
    const sample = getSampleChapters();
    setRows(sample);
    setRawText(formatChaptersOutput(sample, separator));
    setPreviousRowsBeforeShift(null);
    showToast('Sample chapters loaded');
  };

  const handleClearAll = () => {
    setRows([]);
    setRawText('');
    setPreviousRowsBeforeShift(null);
    showToast('Cleared chapter list');
  };

  const handleSelectTimelineRow = (rowId: string) => {
    if (mode !== 'rows') {
      setMode('rows');
    }
    setHighlightedRowId(rowId);
    window.setTimeout(() => {
      const el = document.getElementById(`chapter-row-${rowId}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 40);
    window.setTimeout(() => {
      setHighlightedRowId((current) => (current === rowId ? null : current));
    }, 1600);
  };

  const handleCopy = async () => {
    if (!formattedOutput) return;
    try {
      await navigator.clipboard.writeText(formattedOutput);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = formattedOutput;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopied(true);
    showToast('Copied formatted chapters to clipboard');
    if (copiedTimerRef.current) window.clearTimeout(copiedTimerRef.current);
    copiedTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
  };

  const isNavActive = (itemView: AppRoute['view']) => {
    if (itemView === 'blog' && route.view === 'article') return true;
    return route.view === itemView;
  };

  const activeArticle =
    route.view === 'article'
      ? BLOG_POSTS.find((post) => post.slug === route.slug) ?? BLOG_POSTS[0]
      : null;

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[var(--color-canvas)] text-[var(--color-ink)] flex flex-col">
      {/* Top Bar Contract: [Wordmark] — [5 single-line links] — [1 primary action / mobile toggle] */}
      <header className="sticky top-0 z-30 bg-[var(--color-canvas)]/95 backdrop-blur-md border-b border-[var(--color-line)]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate({ view: 'generator' });
            }}
            className="font-display text-[17px] font-bold tracking-[-0.03em] text-[var(--color-ink)] whitespace-nowrap shrink-0"
          >
            Marktime
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 lg:gap-7 text-sm text-[var(--color-ink-secondary)]"
          >
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(item.route.view);
              return (
                <a
                  key={item.label}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(item.route);
                  }}
                  className={`transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'text-[var(--color-ink)] font-medium underline underline-offset-[6px] decoration-[var(--color-accent)]'
                      : 'hover:text-[var(--color-ink)]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopy}
              disabled={!formattedOutput}
              className="h-9 px-3.5 sm:px-4 rounded-lg bg-[var(--color-ink)] text-white text-xs font-medium hover:bg-[#23252a] disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copied ? 'Copied' : 'Copy Chapters'}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden w-10 h-10 -mr-1.5 flex items-center justify-center rounded-lg text-[var(--color-ink)] hover:bg-[var(--color-surface)] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="md:hidden border-t border-[var(--color-line)] bg-[var(--color-canvas)] px-4 py-3"
          >
            <ul className="flex flex-col divide-y divide-[var(--color-line)]">
              {NAV_ITEMS.map((item) => {
                const active = isNavActive(item.route.view);
                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(item.route);
                      }}
                      className={`flex items-center justify-between min-h-[44px] text-[15px] transition-colors ${
                        active
                          ? 'font-semibold text-[var(--color-accent)]'
                          : 'font-medium text-[var(--color-ink)] hover:text-[var(--color-accent)]'
                      }`}
                    >
                      <span>{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </header>

      {/* Main Content Landmarks (exactly one <h1> per view) */}
      <main id="top" className="flex-1 w-full min-w-0">
        {route.view === 'generator' && (
          <>
            {/* Hero Headline Block */}
            <section className="max-w-[1160px] mx-auto px-5 sm:px-8 pt-14 sm:pt-24 pb-10 sm:pb-16 text-center">
              <h1 className="animate-fade-up mx-auto max-w-3xl text-[clamp(2.15rem,5.2vw,4.15rem)] font-bold tracking-[-0.04em] leading-[1.06] text-[var(--color-ink)]">
                Clean YouTube chapters in seconds.
              </h1>
              <p className="animate-fade-up-delay-1 mx-auto mt-5 max-w-xl text-[16px] sm:text-[17px] leading-[1.6] text-[var(--color-ink-secondary)]">
                Format timestamps, shift times after edits, and validate every YouTube rule
                live—then paste straight into your description.
              </p>
              <p className="animate-fade-up-delay-1 mt-4 text-xs text-[var(--color-ink-muted)] tracking-[0.01em]">
                Free forever · Runs in your browser · No sign-up
              </p>
            </section>

            {/* Hero Interactive Tool Stage */}
            <section
              id="generator"
              className="animate-fade-up-delay-2 max-w-[1160px] mx-auto px-3 sm:px-8 scroll-mt-20"
            >
              <div className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-canvas)] shadow-[0_18px_50px_-30px_rgba(14,15,17,0.12)] overflow-hidden">
                {/* Interactive Timeline Scrub Preview */}
                <div className="p-4 sm:p-6 border-b border-[var(--color-line)]">
                  <TimelinePreview
                    parsedRows={report.parsedRows}
                    usesHours={report.usesHours}
                    totalDurationOverride={videoDurationSeconds}
                    onSelectRow={handleSelectTimelineRow}
                  />
                </div>

                {/* Dual-Column Workspace */}
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="lg:col-span-7 p-4 sm:p-8 min-w-0 border-b lg:border-b-0 lg:border-r border-[var(--color-line)]">
                    <ChapterEditor
                      rows={rows}
                      parsedRows={report.parsedRows}
                      mode={mode}
                      highlightedRowId={highlightedRowId}
                      rawText={rawText}
                      onModeChange={handleModeChange}
                      onRawTextChange={setRawText}
                      onRowsChange={setRows}
                      onAddRow={handleAddRow}
                      onRemoveRow={handleRemoveRow}
                      onUpdateRow={handleUpdateRow}
                      onSortRows={handleSortRows}
                      onShiftAll={handleShiftAll}
                      onUndoShift={previousRowsBeforeShift ? handleUndoShift : null}
                      onLoadSample={handleLoadSample}
                      onClearAll={handleClearAll}
                      hasUnsorted={hasUnsorted}
                    />
                  </div>

                  <div className="lg:col-span-5 p-4 sm:p-8 min-w-0 bg-[var(--color-canvas)]">
                    <ValidatorOutput
                      report={report}
                      formattedOutput={formattedOutput}
                      separator={separator}
                      videoDurationInput={videoDurationInput}
                      copied={copied}
                      onSeparatorChange={setSeparator}
                      onVideoDurationChange={setVideoDurationInput}
                      onCopy={handleCopy}
                      onFixStartZero={handleFixStartZero}
                      onSortAscending={handleSortRows}
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Editorial SEO Guide & FAQ */}
            <SeoContent onNavigateBlog={() => navigate({ view: 'blog' })} />
          </>
        )}

        {route.view === 'blog' && <BlogIndexView onNavigate={navigate} />}

        {route.view === 'article' && activeArticle && (
          <BlogArticleView post={activeArticle} onNavigate={navigate} />
        )}

        {route.view === 'about' && <AboutView onNavigate={navigate} />}

        {route.view === 'contact' && <ContactView onNavigate={navigate} />}

        {route.view === 'privacy' && (
          <PrivacyView onOpenCookieSettings={() => setForceCookieBanner(true)} />
        )}
      </main>

      {/* Quiet Editorial Footer with full navigation & contact visibility */}
      <footer className="border-t border-[var(--color-line)] bg-[var(--color-canvas)]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 text-xs text-[var(--color-ink-muted)]">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  navigate({ view: 'generator' });
                }}
                className="font-display text-sm font-semibold text-[var(--color-ink)] hover:text-[var(--color-accent)] transition-colors"
              >
                Marktime
              </a>
              <span className="hidden sm:inline" aria-hidden="true">
                ·
              </span>
              <span>Free YouTube chapter generator &amp; timestamp validator</span>
            </div>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-[var(--color-ink-secondary)]"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(item.route);
                  }}
                  className="hover:text-[var(--color-ink)] transition-colors whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="mt-8 pt-6 border-t border-[var(--color-line)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[var(--color-ink-muted)]">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>© {new Date().getFullYear()} Marktime</span>
              <span aria-hidden="true">·</span>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="hover:text-[var(--color-ink)] transition-colors"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
            <button
              type="button"
              onClick={() => setForceCookieBanner(true)}
              className="text-left sm:text-right hover:text-[var(--color-ink)] underline underline-offset-2 transition-colors cursor-pointer whitespace-nowrap"
            >
              Cookie preferences
            </button>
          </div>
        </div>
      </footer>

      {/* Cookie / Consent Notice Banner */}
      <CookieConsent
        forceOpen={forceCookieBanner}
        onCloseForceOpen={() => setForceCookieBanner(false)}
        onOpenPrivacy={() => navigate({ view: 'privacy' })}
        onChoiceSaved={(choice) =>
          showToast(
            choice === 'accepted'
              ? 'Cookie preferences saved (accepted)'
              : 'Cookie preferences saved (declined)'
          )
        }
      />

      {/* Subtle Transient Feedback Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="animate-toast-in fixed bottom-20 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-lg bg-[var(--color-ink)] text-white text-xs font-medium shadow-lg whitespace-nowrap max-w-[92vw] truncate"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
