/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useRef, useState } from 'react';
import { ChapterEditor, EditorMode } from './components/ChapterEditor';
import { SeoContent } from './components/SeoContent';
import { TimelinePreview } from './components/TimelinePreview';
import { ValidatorOutput } from './components/ValidatorOutput';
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

export default function App() {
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
    const lastValid = [...report.parsedRows]
      .reverse()
      .find((r) => r.seconds !== null);
    const nextSeconds =
      rows.length === 0 ? 0 : lastValid?.seconds !== null && lastValid?.seconds !== undefined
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
      // Fallback for restricted iframe clipboard contexts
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

  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-ink)] flex flex-col">
      {/* Top Bar Contract: [Wordmark] — [4 single-line links] — [1 primary action] */}
      <header className="sticky top-0 z-30 bg-[var(--color-canvas)]/92 backdrop-blur-md border-b border-[var(--color-line)]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-display text-[17px] font-bold tracking-[-0.03em] text-[var(--color-ink)] whitespace-nowrap shrink-0"
          >
            Marktime
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm text-[var(--color-ink-secondary)]"
          >
            <a
              href="#generator"
              className="hover:text-[var(--color-ink)] transition-colors whitespace-nowrap shrink-0"
            >
              Generator
            </a>
            <a
              href="#rules"
              className="hover:text-[var(--color-ink)] transition-colors whitespace-nowrap shrink-0"
            >
              Rules
            </a>
            <a
              href="#guide"
              className="hover:text-[var(--color-ink)] transition-colors whitespace-nowrap shrink-0"
            >
              Guide
            </a>
            <a
              href="#faq"
              className="hover:text-[var(--color-ink)] transition-colors whitespace-nowrap shrink-0"
            >
              FAQ
            </a>
          </nav>

          <button
            type="button"
            onClick={handleCopy}
            disabled={!formattedOutput}
            className="h-9 px-4 rounded-lg bg-[var(--color-ink)] text-white text-xs font-medium hover:bg-[#23252a] disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copied ? 'Copied' : 'Copy Chapters'}
          </button>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Headline Block with generous negative space */}
        <section className="max-w-[1160px] mx-auto px-5 sm:px-8 pt-16 sm:pt-24 pb-12 sm:pb-16 text-center">
          <h1 className="animate-fade-up mx-auto max-w-3xl text-[clamp(2.4rem,5.2vw,4.15rem)] font-bold tracking-[-0.04em] leading-[1.06] text-[var(--color-ink)]">
            Clean YouTube chapters in seconds.
          </h1>
          <p className="animate-fade-up-delay-1 mx-auto mt-5 max-w-xl text-[17px] leading-[1.6] text-[var(--color-ink-secondary)]">
            Format timestamps, shift times after edits, and validate every YouTube rule live—then
            paste straight into your description.
          </p>
          <p className="animate-fade-up-delay-1 mt-4 text-xs text-[var(--color-ink-muted)] tracking-[0.01em]">
            Free forever · Runs in your browser · No sign-up
          </p>
        </section>

        {/* Hero Interactive Tool Stage */}
        <section
          id="generator"
          className="animate-fade-up-delay-2 max-w-[1160px] mx-auto px-4 sm:px-8 scroll-mt-20"
        >
          <div className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-canvas)] shadow-[0_18px_50px_-30px_rgba(14,15,17,0.12)] overflow-hidden">
            {/* Interactive Timeline Scrub Preview */}
            <div className="p-5 sm:p-6 border-b border-[var(--color-line)]">
              <TimelinePreview
                parsedRows={report.parsedRows}
                usesHours={report.usesHours}
                totalDurationOverride={videoDurationSeconds}
                onSelectRow={handleSelectTimelineRow}
              />
            </div>

            {/* Dual-Column Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 p-5 sm:p-8 border-b lg:border-b-0 lg:border-r border-[var(--color-line)]">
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

              <div className="lg:col-span-5 p-5 sm:p-8 bg-[var(--color-canvas)]">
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
        <SeoContent />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[var(--color-line)] bg-[var(--color-canvas)]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--color-ink-muted)]">
          <div className="flex items-center gap-3">
            <span className="font-display font-semibold text-[var(--color-ink)]">
              Marktime
            </span>
            <span aria-hidden="true">·</span>
            <span>Free YouTube chapter generator &amp; timestamp validator</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#generator" className="hover:text-[var(--color-ink)] transition-colors">
              Generator
            </a>
            <a href="#rules" className="hover:text-[var(--color-ink)] transition-colors">
              Rules
            </a>
            <a href="#guide" className="hover:text-[var(--color-ink)] transition-colors">
              Guide
            </a>
            <a href="#faq" className="hover:text-[var(--color-ink)] transition-colors">
              FAQ
            </a>
          </div>
        </div>
      </footer>

      {/* Subtle Transient Feedback Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="animate-toast-in fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-lg bg-[var(--color-ink)] text-white text-xs font-medium shadow-lg whitespace-nowrap"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
