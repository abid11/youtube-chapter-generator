import { Check, CheckCircle2, Copy, XCircle } from 'lucide-react';
import {
  OutputSeparator,
  ValidationReport,
  formatDurationHuman,
} from '../utils/chapters';

interface ValidatorOutputProps {
  report: ValidationReport;
  formattedOutput: string;
  separator: OutputSeparator;
  videoDurationInput: string;
  copied: boolean;
  onSeparatorChange: (sep: OutputSeparator) => void;
  onVideoDurationChange: (val: string) => void;
  onCopy: () => void;
  onFixStartZero: () => void;
  onSortAscending: () => void;
}

export function ValidatorOutput({
  report,
  formattedOutput,
  separator,
  videoDurationInput,
  copied,
  onSeparatorChange,
  onVideoDurationChange,
  onCopy,
  onFixStartZero,
  onSortAscending,
}: ValidatorOutputProps) {
  const passedCount = report.rules.filter((r) => r.passed).length;

  return (
    <div className="flex flex-col gap-7 h-full">
      {/* Ready-to-Paste Output Block */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div>
            <h2 className="text-sm font-semibold text-[var(--color-ink)]">
              YouTube description output
            </h2>
            <p className="text-xs text-[var(--color-ink-muted)] mt-0.5 tabular-nums">
              {report.parsedRows.length} {report.parsedRows.length === 1 ? 'chapter' : 'chapters'}
              {report.totalSpanSeconds > 0 && (
                <>
                  {' '}
                  · Last mark {formatDurationHuman(report.totalSpanSeconds)}
                </>
              )}
              {report.shortestDurationSeconds !== null && (
                <> · Shortest gap {formatDurationHuman(report.shortestDurationSeconds)}</>
              )}
            </p>
          </div>

          <div
            className="inline-flex items-center p-0.5 rounded-lg bg-[var(--color-surface)]"
            role="group"
            aria-label="Timestamp separator style"
          >
            {(
              [
                { value: 'space', label: 'Space' },
                { value: 'hyphen', label: '-' },
                { value: 'emdash', label: '—' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => onSeparatorChange(opt.value)}
                title={
                  opt.value === 'space'
                    ? '00:00 Title'
                    : opt.value === 'hyphen'
                      ? '00:00 - Title'
                      : '00:00 — Title'
                }
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  separator === opt.value
                    ? 'bg-[var(--color-canvas)] text-[var(--color-ink)] shadow-[0_1px_2px_rgba(0,0,0,0.06)]'
                    : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl bg-[var(--color-surface)] p-4">
          {formattedOutput ? (
            <pre className="font-mono text-[13px] leading-6 text-[var(--color-ink)] whitespace-pre-wrap break-words tabular-nums max-h-[240px] overflow-y-auto">
              {formattedOutput}
            </pre>
          ) : (
            <p className="font-mono text-xs text-[var(--color-ink-muted)] py-8 text-center">
              Formatted timestamps will appear here.
            </p>
          )}
        </div>

        {/* Single Clear Dominant CTA */}
        <button
          type="button"
          onClick={onCopy}
          disabled={!formattedOutput}
          className={`mt-3 w-full h-12 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all duration-150 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed active:scale-[0.99] ${
            copied
              ? 'bg-[var(--color-pass)] text-white'
              : 'bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white'
          }`}
        >
          {copied ? (
            <>
              <Check className="w-4 h-4" aria-hidden="true" />
              Copied for YouTube
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" aria-hidden="true" />
              Copy for YouTube
            </>
          )}
        </button>
      </div>

      {/* Live YouTube Rule Validator Checklist */}
      <div className="pt-6 border-t border-[var(--color-line)]">
        <div className="flex items-baseline justify-between gap-2 mb-4">
          <h3 className="text-sm font-semibold text-[var(--color-ink)]">
            Live rule check
          </h3>
          <span
            className={`text-xs font-medium tabular-nums ${
              report.isReady ? 'text-[var(--color-pass)]' : 'text-[var(--color-ink-secondary)]'
            }`}
          >
            {report.isReady
              ? 'All 4 passed · Ready'
              : `${passedCount} of 4 passed`}
          </span>
        </div>

        <ul className="divide-y divide-[var(--color-line)]">
          {report.rules.map((rule) => (
            <li key={rule.id} className="py-3 first:pt-0 last:pb-0 flex items-start gap-3">
              <div className="mt-0.5 shrink-0">
                {rule.passed ? (
                  <CheckCircle2
                    className="w-4 h-4 text-[var(--color-pass)]"
                    aria-hidden="true"
                  />
                ) : (
                  <XCircle
                    className="w-4 h-4 text-[var(--color-fail)]"
                    aria-hidden="true"
                  />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-medium text-[var(--color-ink)]">
                    {rule.label}
                  </span>
                  <span
                    className={`text-[11px] font-medium shrink-0 ${
                      rule.passed
                        ? 'text-[var(--color-pass)]'
                        : 'text-[var(--color-fail)]'
                    }`}
                  >
                    {rule.passed ? 'Pass' : 'Fail'}
                  </span>
                </div>
                <p className="text-xs text-[var(--color-ink-secondary)] mt-0.5 leading-relaxed">
                  {rule.detail}
                </p>
                {rule.fixType === 'fixStartZero' && (
                  <button
                    type="button"
                    onClick={onFixStartZero}
                    className="mt-1.5 text-xs font-medium text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] underline underline-offset-2 cursor-pointer"
                  >
                    Set first chapter to 00:00
                  </button>
                )}
                {rule.fixType === 'sortAscending' && (
                  <button
                    type="button"
                    onClick={onSortAscending}
                    className="mt-1.5 text-xs font-medium text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] underline underline-offset-2 cursor-pointer"
                  >
                    Auto-sort chronologically
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>

        {/* Optional total video length to validate the final chapter */}
        <div className="mt-5 pt-4 border-t border-[var(--color-line)] flex items-center justify-between gap-3">
          <label
            htmlFor="total-video-duration"
            className="text-xs text-[var(--color-ink-secondary)]"
          >
            Video length (optional)
            <span className="block text-[11px] text-[var(--color-ink-muted)]">
              Checks the final chapter lasts 10s+
            </span>
          </label>
          <input
            id="total-video-duration"
            type="text"
            value={videoDurationInput}
            onChange={(e) => onVideoDurationChange(e.target.value)}
            placeholder="10:00"
            className="w-24 h-9 px-3 rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] font-mono text-xs tabular-nums text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:outline-none focus:border-[var(--color-ink)]"
          />
        </div>
      </div>
    </div>
  );
}
