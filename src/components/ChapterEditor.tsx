import { useState } from 'react';
import {
  ArrowDownUp,
  Clock,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {
  ChapterRow,
  ParsedChapter,
  formatDurationHuman,
  parseRawChapterText,
} from '../utils/chapters';

export type EditorMode = 'rows' | 'paste';

interface ChapterEditorProps {
  rows: ChapterRow[];
  parsedRows: ParsedChapter[];
  mode: EditorMode;
  highlightedRowId: string | null;
  rawText: string;
  onModeChange: (mode: EditorMode) => void;
  onRawTextChange: (text: string) => void;
  onRowsChange: (rows: ChapterRow[]) => void;
  onAddRow: () => void;
  onRemoveRow: (id: string) => void;
  onUpdateRow: (id: string, field: 'time' | 'title', value: string) => void;
  onSortRows: () => void;
  onShiftAll: (deltaSeconds: number, keepFirstAtZero: boolean) => void;
  onUndoShift: (() => void) | null;
  onLoadSample: () => void;
  onClearAll: () => void;
  hasUnsorted: boolean;
}

const QUICK_SHIFTS = [-30, -15, -5, 5, 15, 30];

export function ChapterEditor({
  rows,
  parsedRows,
  mode,
  highlightedRowId,
  rawText,
  onModeChange,
  onRawTextChange,
  onRowsChange,
  onAddRow,
  onRemoveRow,
  onUpdateRow,
  onSortRows,
  onShiftAll,
  onUndoShift,
  onLoadSample,
  onClearAll,
  hasUnsorted,
}: ChapterEditorProps) {
  const [customShift, setCustomShift] = useState('10');
  const [keepFirstAtZero, setKeepFirstAtZero] = useState(true);

  const issueMap = new Map<string, ParsedChapter>();
  parsedRows.forEach((p) => issueMap.set(p.id, p));

  const handleApplyCustomShift = (sign: 1 | -1) => {
    const num = Math.abs(parseInt(customShift, 10));
    if (Number.isNaN(num) || num === 0) return;
    onShiftAll(sign * num, keepFirstAtZero);
  };

  const handlePasteChange = (value: string) => {
    onRawTextChange(value);
    const parsed = parseRawChapterText(value);
    onRowsChange(parsed.length > 0 ? parsed : []);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Editor Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--color-line)]">
        <div
          className="inline-flex items-center p-1 rounded-lg bg-[var(--color-surface)]"
          role="tablist"
          aria-label="Chapter input mode"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'rows'}
            onClick={() => onModeChange('rows')}
            className={`px-3.5 py-1.5 text-sm font-medium rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'rows'
                ? 'bg-[var(--color-canvas)] text-[var(--color-ink)] shadow-[0_1px_2px_rgba(0,0,0,0.06)]'
                : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
            }`}
          >
            Visual rows
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'paste'}
            onClick={() => onModeChange('paste')}
            className={`px-3.5 py-1.5 text-sm font-medium rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'paste'
                ? 'bg-[var(--color-canvas)] text-[var(--color-ink)] shadow-[0_1px_2px_rgba(0,0,0,0.06)]'
                : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
            }`}
          >
            Paste text
          </button>
        </div>

        <div className="flex items-center gap-4 text-sm">
          {hasUnsorted && (
            <button
              type="button"
              onClick={onSortRows}
              className="inline-flex items-center gap-1.5 font-medium text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowDownUp className="w-3.5 h-3.5" aria-hidden="true" />
              Sort by time
            </button>
          )}
          <button
            type="button"
            onClick={onLoadSample}
            className="font-medium text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Load sample
          </button>
          {rows.length > 0 && (
            <button
              type="button"
              onClick={onClearAll}
              className="text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Main Editor Body */}
      <div className="py-5 flex-1">
        {mode === 'rows' ? (
          <div>
            {rows.length === 0 ? (
              <div className="py-12 px-6 text-center rounded-xl bg-[var(--color-surface)]">
                <p className="text-base font-medium text-[var(--color-ink)]">
                  No chapters yet
                </p>
                <p className="text-sm text-[var(--color-ink-secondary)] mt-1 max-w-sm mx-auto">
                  Start with 00:00 and add at least three timestamps, or load an example list.
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={onAddRow}
                    className="px-4 py-2 text-sm font-medium rounded-lg bg-[var(--color-ink)] text-white hover:bg-[#23252a] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Add first chapter
                  </button>
                  <button
                    type="button"
                    onClick={onLoadSample}
                    className="px-4 py-2 text-sm font-medium rounded-lg border border-[var(--color-line-strong)] bg-[var(--color-canvas)] text-[var(--color-ink)] hover:bg-[var(--color-surface)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Load sample chapters
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-1">
                {/* Column Headers */}
                <div className="hidden sm:grid sm:grid-cols-[108px_1fr_68px_36px] items-center gap-3 px-2 pb-2 text-xs font-medium text-[var(--color-ink-muted)]">
                  <span>Timestamp</span>
                  <span>Chapter title</span>
                  <span className="text-right">Length</span>
                  <span aria-hidden="true" />
                </div>

                {rows.map((row, idx) => {
                  const meta = issueMap.get(row.id);
                  const hasIssue = Boolean(meta && meta.issues.length > 0);
                  const isHighlighted = highlightedRowId === row.id;

                  return (
                    <div
                      key={row.id}
                      id={`chapter-row-${row.id}`}
                      className={`group rounded-lg transition-colors duration-150 ${
                        isHighlighted
                          ? 'bg-[#fef2f2]'
                          : hasIssue
                            ? 'bg-[#fffafa]'
                            : 'hover:bg-[var(--color-surface)]'
                      }`}
                    >
                      <div className="grid grid-cols-[80px_minmax(0,1fr)_36px] sm:grid-cols-[108px_minmax(0,1fr)_68px_36px] items-center gap-2 sm:gap-3 px-1 sm:px-2 py-2">
                        <input
                          type="text"
                          value={row.time}
                          onChange={(e) => onUpdateRow(row.id, 'time', e.target.value)}
                          placeholder="00:00"
                          aria-label={`Chapter ${idx + 1} timestamp`}
                          className={`w-full min-w-0 h-11 sm:h-10 px-2.5 sm:px-3 rounded-lg border bg-[var(--color-canvas)] font-mono text-sm tabular-nums text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:outline-none focus:ring-2 transition-shadow ${
                            meta && !meta.isValidTime
                              ? 'border-[var(--color-fail)] focus:ring-[var(--color-fail)]/20'
                              : 'border-[var(--color-line)] focus:border-[var(--color-ink)] focus:ring-[var(--color-ink)]/10'
                          }`}
                        />
                        <input
                          type="text"
                          value={row.title}
                          onChange={(e) => onUpdateRow(row.id, 'title', e.target.value)}
                          placeholder={idx === 0 ? 'Introduction' : 'Chapter title'}
                          aria-label={`Chapter ${idx + 1} title`}
                          className="w-full min-w-0 h-11 sm:h-10 px-2.5 sm:px-3 rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:outline-none focus:border-[var(--color-ink)] focus:ring-2 focus:ring-[var(--color-ink)]/10 transition-shadow"
                        />
                        <span
                          className={`hidden sm:block text-right font-mono text-xs tabular-nums ${
                            meta?.durationToNext !== null &&
                            meta?.durationToNext !== undefined &&
                            meta.durationToNext < 10
                              ? 'text-[var(--color-fail)] font-medium'
                              : 'text-[var(--color-ink-muted)]'
                          }`}
                        >
                          {meta?.durationToNext !== null &&
                          meta?.durationToNext !== undefined
                            ? formatDurationHuman(meta.durationToNext)
                            : '—'}
                        </span>
                        <button
                          type="button"
                          onClick={() => onRemoveRow(row.id)}
                          aria-label={`Remove chapter ${idx + 1}`}
                          className="w-9 h-9 flex items-center justify-center rounded-lg text-[var(--color-ink-muted)] hover:text-[var(--color-fail)] hover:bg-[var(--color-fail-bg)] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>

                      {hasIssue && meta && (
                        <div className="px-3 pb-2.5 -mt-0.5 text-xs text-[var(--color-fail)]">
                          {meta.issues.join(' · ')}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {rows.length > 0 && (
              <div className="mt-4 px-2">
                <button
                  type="button"
                  onClick={onAddRow}
                  className="inline-flex items-center gap-2 h-10 px-4 rounded-lg border border-dashed border-[var(--color-line-strong)] text-sm font-medium text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] hover:border-[var(--color-ink)] hover:bg-[var(--color-surface)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  Add chapter
                </button>
              </div>
            )}
          </div>
        ) : (
          <div>
            <label
              htmlFor="bulk-chapter-input"
              className="block text-sm font-medium text-[var(--color-ink)] mb-1.5"
            >
              Paste timestamp lines
            </label>
            <p className="text-xs text-[var(--color-ink-secondary)] mb-3">
              Supports <span className="font-mono">00:00 Intro</span>,{' '}
              <span className="font-mono">1:25 - Topic</span>,{' '}
              <span className="font-mono">[02:40] Section</span>, or{' '}
              <span className="font-mono">Outro 08:15</span>. Changes sync straight to Visual rows.
            </p>
            <textarea
              id="bulk-chapter-input"
              value={rawText}
              onChange={(e) => handlePasteChange(e.target.value)}
              placeholder={`00:00 Introduction\n00:45 Getting started\n02:10 Core walkthrough\n05:30 Common mistakes\n07:45 Final takeaway`}
              rows={9}
              className="w-full p-4 rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] font-mono text-sm leading-7 text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:outline-none focus:bg-[var(--color-canvas)] focus:border-[var(--color-ink)] focus:ring-2 focus:ring-[var(--color-ink)]/10 transition-all resize-y tabular-nums"
            />
          </div>
        )}
      </div>

      {/* Time-Shift Offset Tool */}
      <div className="pt-5 border-t border-[var(--color-line)]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2 text-sm font-medium text-[var(--color-ink)]">
            <Clock className="w-4 h-4 text-[var(--color-ink-muted)]" aria-hidden="true" />
            <span>Time-shift all chapters</span>
          </div>
          <div className="flex items-center gap-4">
            <label className="inline-flex items-center gap-2 text-xs text-[var(--color-ink-secondary)] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={keepFirstAtZero}
                onChange={(e) => setKeepFirstAtZero(e.target.checked)}
                className="w-3.5 h-3.5 accent-[var(--color-ink)] rounded cursor-pointer"
              />
              <span>Keep 00:00 pinned</span>
            </label>
            {onUndoShift && (
              <button
                type="button"
                onClick={onUndoShift}
                className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                Undo shift
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {QUICK_SHIFTS.map((sec) => (
              <button
                key={sec}
                type="button"
                disabled={rows.length === 0}
                onClick={() => onShiftAll(sec, keepFirstAtZero)}
                className="h-9 px-3 rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] font-mono text-xs font-medium tabular-nums text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] hover:border-[var(--color-line-strong)] hover:bg-[var(--color-surface)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {sec > 0 ? `+${sec}s` : `${sec}s`}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 sm:ml-auto">
            <input
              type="number"
              min="1"
              step="1"
              value={customShift}
              onChange={(e) => setCustomShift(e.target.value)}
              aria-label="Custom shift seconds"
              className="w-20 h-9 px-2.5 rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] font-mono text-xs tabular-nums text-[var(--color-ink)] focus:outline-none focus:border-[var(--color-ink)]"
            />
            <button
              type="button"
              disabled={rows.length === 0}
              onClick={() => handleApplyCustomShift(-1)}
              className="h-9 px-2.5 rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] text-xs font-medium text-[var(--color-ink)] hover:bg-[var(--color-surface)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              − sec
            </button>
            <button
              type="button"
              disabled={rows.length === 0}
              onClick={() => handleApplyCustomShift(1)}
              className="h-9 px-2.5 rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] text-xs font-medium text-[var(--color-ink)] hover:bg-[var(--color-surface)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              + sec
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
