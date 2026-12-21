import { useMemo, useState } from 'react';
import {
  ParsedChapter,
  formatDurationHuman,
  formatTimestamp,
} from '../utils/chapters';

interface TimelinePreviewProps {
  parsedRows: ParsedChapter[];
  usesHours: boolean;
  totalDurationOverride: number | null;
  onSelectRow?: (rowId: string) => void;
}

interface TimelineSegment {
  id: string;
  title: string;
  startSec: number;
  endSec: number;
  durationSec: number;
  widthPct: number;
  isTooShort: boolean;
  index: number;
}

export function TimelinePreview({
  parsedRows,
  usesHours,
  totalDurationOverride,
  onSelectRow,
}: TimelinePreviewProps) {
  const [activeId, setActiveId] = useState<string | null>(null);

  const { segments, totalSec } = useMemo(() => {
    const valid = parsedRows
      .filter((r) => r.seconds !== null)
      .sort((a, b) => (a.seconds ?? 0) - (b.seconds ?? 0));

    if (valid.length === 0) {
      return { segments: [] as TimelineSegment[], totalSec: 0 };
    }

    const lastStart = valid[valid.length - 1].seconds ?? 0;
    // Estimate tail segment length gracefully when no video duration is given
    const estimatedTail =
      valid.length >= 2
        ? Math.max(
            30,
            Math.round(
              (lastStart - (valid[0].seconds ?? 0)) / Math.max(1, valid.length - 1)
            )
          )
        : 60;

    const computedTotal =
      totalDurationOverride !== null && totalDurationOverride > lastStart
        ? totalDurationOverride
        : Math.max(lastStart + estimatedTail, 10);

    const built: TimelineSegment[] = valid.map((row, idx) => {
      const startSec = row.seconds ?? 0;
      const nextStart =
        idx < valid.length - 1 ? valid[idx + 1].seconds ?? computedTotal : computedTotal;
      const endSec = Math.max(startSec, nextStart);
      const durationSec = Math.max(0, endSec - startSec);
      const rawPct = computedTotal > 0 ? (durationSec / computedTotal) * 100 : 100 / valid.length;
      return {
        id: row.id,
        title: row.title.trim() || `Chapter ${idx + 1}`,
        startSec,
        endSec,
        durationSec,
        widthPct: Math.max(rawPct, 2),
        isTooShort:
          idx < valid.length - 1
            ? durationSec < 10
            : totalDurationOverride !== null && durationSec < 10,
        index: idx,
      };
    });

    // Normalize width percentages so segments fit cleanly inside 100%
    const sumPct = built.reduce((acc, seg) => acc + seg.widthPct, 0);
    const normalized = built.map((seg) => ({
      ...seg,
      widthPct: sumPct > 0 ? (seg.widthPct / sumPct) * 100 : 0,
    }));

    return { segments: normalized, totalSec: computedTotal };
  }, [parsedRows, totalDurationOverride]);

  const activeSegment =
    segments.find((s) => s.id === activeId) ?? segments[0] ?? null;

  if (segments.length === 0) {
    return (
      <div className="rounded-xl bg-[var(--color-surface)] px-5 py-4">
        <div className="flex items-center justify-between text-xs text-[var(--color-ink-muted)] mb-3">
          <span className="font-medium text-[var(--color-ink-secondary)]">Player bar preview</span>
          <span>Add timestamps to visualize chapters</span>
        </div>
        <div className="h-2 w-full rounded-full bg-[var(--color-line)]" />
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-[var(--color-surface)] px-5 py-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-3.5 min-h-[20px]">
        <div className="flex items-baseline gap-2.5 min-w-0">
          <span className="font-mono text-xs font-medium text-[var(--color-ink)] tabular-nums shrink-0">
            {activeSegment ? formatTimestamp(activeSegment.startSec, usesHours) : '00:00'}
          </span>
          <span className="text-sm font-medium text-[var(--color-ink)] truncate">
            {activeSegment ? activeSegment.title : 'Chapter preview'}
          </span>
        </div>
        <div className="flex items-center gap-2 text-xs text-[var(--color-ink-muted)] tabular-nums shrink-0">
          {activeSegment && (
            <>
              <span>
                {activeSegment.index === segments.length - 1 && totalDurationOverride === null
                  ? 'Final segment'
                  : formatDurationHuman(activeSegment.durationSec)}
              </span>
              <span aria-hidden="true">·</span>
            </>
          )}
          <span>
            {totalDurationOverride !== null
              ? `${formatTimestamp(totalSec, usesHours)} total`
              : `${segments.length} segments`}
          </span>
        </div>
      </div>

      {/* Segmented YouTube-style scrub bar */}
      <div
        className="flex items-center gap-[3px] w-full py-1"
        role="group"
        aria-label="Interactive chapter timeline preview"
      >
        {segments.map((seg) => {
          const isActive = activeSegment?.id === seg.id;
          return (
            <button
              key={seg.id}
              type="button"
              onMouseEnter={() => setActiveId(seg.id)}
              onFocus={() => setActiveId(seg.id)}
              onClick={() => {
                setActiveId(seg.id);
                onSelectRow?.(seg.id);
              }}
              style={{ width: `${seg.widthPct}%` }}
              aria-label={`Chapter ${seg.index + 1}: ${seg.title} at ${formatTimestamp(
                seg.startSec,
                usesHours
              )}`}
              className="group relative h-6 flex items-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ink)] focus-visible:ring-offset-1 rounded-sm"
            >
              <span
                className={`block w-full rounded-full transition-all duration-150 ease-out ${
                  isActive
                    ? 'h-[8px] ' +
                      (seg.isTooShort
                        ? 'bg-[var(--color-fail)]'
                        : 'bg-[var(--color-accent)]')
                    : 'h-[5px] ' +
                      (seg.isTooShort
                        ? 'bg-[#f5b7b7] group-hover:bg-[var(--color-fail)]'
                        : 'bg-[#d4d6dc] group-hover:bg-[#a6aab4]')
                }`}
              />
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between text-[11px] font-mono text-[var(--color-ink-muted)] tabular-nums mt-1">
        <span>{formatTimestamp(segments[0].startSec, usesHours)}</span>
        <span>
          {totalDurationOverride !== null
            ? formatTimestamp(totalSec, usesHours)
            : `Last mark ${formatTimestamp(segments[segments.length - 1].startSec, usesHours)}`}
        </span>
      </div>
    </div>
  );
}
