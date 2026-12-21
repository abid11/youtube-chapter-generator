export interface ChapterRow {
  id: string;
  time: string;
  title: string;
}

export type OutputSeparator = 'space' | 'hyphen' | 'emdash';

export interface ParsedChapter extends ChapterRow {
  index: number;
  seconds: number | null;
  isValidTime: boolean;
  durationToNext: number | null;
  issues: string[];
}

export interface ValidationRuleResult {
  id: 'startsAtZero' | 'minCount' | 'minDuration' | 'ascendingOrder';
  label: string;
  passed: boolean;
  detail: string;
  fixType?: 'fixStartZero' | 'sortAscending';
}

export interface ValidationReport {
  isReady: boolean;
  parsedRows: ParsedChapter[];
  validCount: number;
  invalidTimeCount: number;
  missingTitleCount: number;
  totalSpanSeconds: number;
  shortestDurationSeconds: number | null;
  rules: ValidationRuleResult[];
  usesHours: boolean;
}

export const STORAGE_KEY = 'marktime_chapters_v1';

export function createRowId(): string {
  return `ch_${Math.random().toString(36).slice(2, 10)}_${Date.now().toString(36)}`;
}

/**
 * Parses a timestamp string like "0:00", "00:45", "1:04:20", "01:04:20", or plain seconds "90".
 * Returns seconds as a non-negative integer, or null if invalid.
 */
export function parseTimestamp(raw: string): number | null {
  const cleaned = raw.trim();
  if (!cleaned) return null;

  // Allow MM:SS or H:MM:SS / HH:MM:SS (optionally trailing decimal seconds stripped)
  const colonMatch = cleaned.match(/^(?:(\d{1,2}):)?(\d{1,2}):(\d{2})(?:\.\d+)?$/);
  if (colonMatch) {
    const hours = colonMatch[1] ? Number(colonMatch[1]) : 0;
    const minutes = Number(colonMatch[2]);
    const seconds = Number(colonMatch[3]);
    if (Number.isNaN(hours) || Number.isNaN(minutes) || Number.isNaN(seconds)) {
      return null;
    }
    if (seconds >= 60) return null;
    if (colonMatch[1] && minutes >= 60) return null;
    return hours * 3600 + minutes * 60 + seconds;
  }

  // Allow simple M:S like 0:00? Already matched above when SS is 2 digits.
  // Allow plain seconds only if purely digits (e.g., "0", "90").
  if (/^\d+$/.test(cleaned)) {
    return Number(cleaned);
  }

  return null;
}

/**
 * Formats seconds into MM:SS or H:MM:SS (if forceHours is true or seconds >= 3600).
 */
export function formatTimestamp(totalSeconds: number, forceHours = false): string {
  const clamped = Math.max(0, Math.round(totalSeconds));
  const hours = Math.floor(clamped / 3600);
  const minutes = Math.floor((clamped % 3600) / 60);
  const seconds = clamped % 60;

  const pad = (n: number) => String(n).padStart(2, '0');

  if (forceHours || hours > 0) {
    return `${hours}:${pad(minutes)}:${pad(seconds)}`;
  }
  return `${pad(minutes)}:${pad(seconds)}`;
}

/**
 * Formats a duration neatly for human display (e.g. "45s", "2m 15s", "1h 04m").
 */
export function formatDurationHuman(totalSeconds: number | null): string {
  if (totalSeconds === null || totalSeconds < 0) return '—';
  const rounded = Math.round(totalSeconds);
  const hours = Math.floor(rounded / 3600);
  const minutes = Math.floor((rounded % 3600) / 60);
  const seconds = rounded % 60;

  if (hours > 0) {
    return minutes > 0 ? `${hours}h ${minutes}m` : `${hours}h`;
  }
  if (minutes > 0) {
    return seconds > 0 ? `${minutes}m ${seconds}s` : `${minutes}m`;
  }
  return `${seconds}s`;
}

/**
 * Parses raw pasted lines into ChapterRow entries.
 * Handles formats like:
 *   00:00 Intro
 *   0:15 - Setup & Gear
 *   [01:20] Workflow Overview
 *   1. 02:45 | Deep Dive
 *   Outro 09:30
 *   Outro (10:15)
 */
export function parseRawChapterText(rawText: string): ChapterRow[] {
  const lines = rawText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  const timePattern = '(?:\\d{1,2}:)?\\d{1,2}:\\d{2}(?:\\.\\d+)?';
  const leadingRegex = new RegExp(
    `^(?:\\d+[.)]\\s+)?(?:\\[|\\()?(${timePattern})(?:\\]|\\))?(?:\\s*[-–—|:]\\s*|\\s+)(.*)$`
  );
  const trailingRegex = new RegExp(
    `^(.*?)(?:\\s*[-–—|:]\\s*|\\s+)(?:\\[|\\()?(${timePattern})(?:\\]|\\))?$`
  );
  const timeOnlyRegex = new RegExp(`^(?:\\[|\\()?(${timePattern})(?:\\]|\\))?$`);

  return lines.map((line) => {
    const leadingMatch = line.match(leadingRegex);
    if (leadingMatch) {
      const parsed = parseTimestamp(leadingMatch[1]);
      return {
        id: createRowId(),
        time: parsed !== null ? formatTimestamp(parsed) : leadingMatch[1].trim(),
        title: leadingMatch[2].trim(),
      };
    }

    const trailingMatch = line.match(trailingRegex);
    if (trailingMatch) {
      const parsed = parseTimestamp(trailingMatch[2]);
      return {
        id: createRowId(),
        time: parsed !== null ? formatTimestamp(parsed) : trailingMatch[2].trim(),
        title: trailingMatch[1].trim(),
      };
    }

    const timeOnlyMatch = line.match(timeOnlyRegex);
    if (timeOnlyMatch) {
      const parsed = parseTimestamp(timeOnlyMatch[1]);
      return {
        id: createRowId(),
        time: parsed !== null ? formatTimestamp(parsed) : timeOnlyMatch[1].trim(),
        title: '',
      };
    }

    return {
      id: createRowId(),
      time: '',
      title: line,
    };
  });
}

/**
 * Serializes structured chapter rows into clean YouTube-ready description text.
 */
export function formatChaptersOutput(
  rows: ChapterRow[],
  separator: OutputSeparator = 'space'
): string {
  const validRows = rows.filter((row) => row.time.trim() !== '' || row.title.trim() !== '');
  const secondsList = validRows.map((row) => parseTimestamp(row.time));
  const usesHours = secondsList.some((s) => s !== null && s >= 3600);

  const sep =
    separator === 'hyphen' ? ' - ' : separator === 'emdash' ? ' — ' : ' ';

  return validRows
    .map((row, idx) => {
      const sec = secondsList[idx];
      const formattedTime =
        sec !== null ? formatTimestamp(sec, usesHours) : row.time.trim() || '00:00';
      const title = row.title.trim() || `Chapter ${idx + 1}`;
      return `${formattedTime}${sep}${title}`;
    })
    .join('\n');
}

/**
 * Applies a seconds offset to every valid chapter timestamp.
 */
export function shiftChapters(
  rows: ChapterRow[],
  deltaSeconds: number,
  keepFirstAtZero: boolean
): ChapterRow[] {
  const usesHours = rows.some((row) => {
    const s = parseTimestamp(row.time);
    return s !== null && s + deltaSeconds >= 3600;
  });

  return rows.map((row, idx) => {
    const parsed = parseTimestamp(row.time);
    if (parsed === null) return row;
    if (keepFirstAtZero && idx === 0 && parsed === 0) {
      return { ...row, time: formatTimestamp(0, usesHours) };
    }
    const nextSeconds = Math.max(0, parsed + deltaSeconds);
    return {
      ...row,
      time: formatTimestamp(nextSeconds, usesHours),
    };
  });
}

/**
 * Runs live validation against YouTube's four official chapter requirements.
 */
export function validateChapters(
  rows: ChapterRow[],
  optionalVideoDurationSeconds: number | null = null
): ValidationReport {
  const nonEmptyRows = rows.filter(
    (row) => row.time.trim() !== '' || row.title.trim() !== ''
  );

  const rawSeconds = nonEmptyRows.map((row) => parseTimestamp(row.time));
  const usesHours = rawSeconds.some((s) => s !== null && s >= 3600);

  const parsedRows: ParsedChapter[] = nonEmptyRows.map((row, index) => {
    const seconds = rawSeconds[index];
    const isValidTime = seconds !== null;
    const issues: string[] = [];

    if (!isValidTime) {
      issues.push('Invalid timestamp format (use MM:SS or H:MM:SS)');
    }
    if (!row.title.trim()) {
      issues.push('Missing chapter title');
    }

    return {
      ...row,
      index,
      seconds,
      isValidTime,
      durationToNext: null,
      issues,
    };
  });

  // Compute durations and per-row order/length flags
  let outOfOrderCount = 0;
  let duplicateCount = 0;
  let tooShortLabels: string[] = [];
  let shortestDurationSeconds: number | null = null;

  for (let i = 0; i < parsedRows.length; i++) {
    const current = parsedRows[i];
    if (current.seconds === null) continue;

    // Order check against previous valid chapter
    if (i > 0) {
      const prev = parsedRows[i - 1];
      if (prev.seconds !== null) {
        if (current.seconds < prev.seconds) {
          outOfOrderCount++;
          current.issues.push('Earlier than the previous chapter');
        } else if (current.seconds === prev.seconds) {
          duplicateCount++;
          current.issues.push('Duplicate timestamp');
        }
      }
    }

    // Duration check to next chapter (or total video duration for last chapter)
    if (i < parsedRows.length - 1) {
      const next = parsedRows[i + 1];
      if (next.seconds !== null && next.seconds >= current.seconds) {
        const diff = next.seconds - current.seconds;
        current.durationToNext = diff;
        if (shortestDurationSeconds === null || diff < shortestDurationSeconds) {
          shortestDurationSeconds = diff;
        }
        if (diff < 10) {
          tooShortLabels.push(
            `#${i + 1} (${diff}s)`
          );
          current.issues.push(`Only ${diff}s long (minimum 10s required)`);
        }
      }
    } else if (
      optionalVideoDurationSeconds !== null &&
      optionalVideoDurationSeconds > 0
    ) {
      const diff = optionalVideoDurationSeconds - current.seconds;
      if (diff >= 0) {
        current.durationToNext = diff;
        if (shortestDurationSeconds === null || diff < shortestDurationSeconds) {
          shortestDurationSeconds = diff;
        }
        if (diff < 10) {
          tooShortLabels.push(`#${i + 1} (${diff}s)`);
          current.issues.push(`Only ${diff}s before video ends (min 10s)`);
        }
      } else {
        tooShortLabels.push(`#${i + 1} (past end)`);
        current.issues.push('Starts after the entered video duration');
      }
    }
  }

  const validCount = parsedRows.filter((r) => r.isValidTime).length;
  const invalidTimeCount = parsedRows.length - validCount;
  const missingTitleCount = parsedRows.filter((r) => !r.title.trim()).length;

  const first = parsedRows[0];
  const startsAtZeroPassed =
    parsedRows.length > 0 && first.seconds === 0;
  const startsAtZeroDetail =
    parsedRows.length === 0
      ? 'Add your first chapter starting at 00:00.'
      : first.seconds === null
        ? 'First timestamp format is invalid.'
        : first.seconds === 0
          ? 'First chapter begins at 00:00.'
          : `First chapter starts at ${formatTimestamp(first.seconds, usesHours)} instead of 00:00.`;

  const minCountPassed = parsedRows.length >= 3;
  const minCountDetail =
    minCountPassed
      ? `${parsedRows.length} chapters listed (minimum 3 met).`
      : `${parsedRows.length} of 3 required chapters added.`;

  const ascendingPassed =
    parsedRows.length >= 2 &&
    invalidTimeCount === 0 &&
    outOfOrderCount === 0 &&
    duplicateCount === 0;
  let ascendingDetail = 'Timestamps move strictly forward.';
  if (parsedRows.length === 0) {
    ascendingDetail = 'Add timestamps to check sequence order.';
  } else if (parsedRows.length === 1) {
    ascendingDetail = 'Add at least two timestamps to verify order.';
  } else if (invalidTimeCount > 0) {
    ascendingDetail = `${invalidTimeCount} invalid ${invalidTimeCount === 1 ? 'timestamp' : 'timestamps'} cannot be ordered.`;
  } else if (outOfOrderCount > 0 && duplicateCount > 0) {
    ascendingDetail = `${outOfOrderCount} out of order and ${duplicateCount} duplicate.`;
  } else if (outOfOrderCount > 0) {
    ascendingDetail = `${outOfOrderCount} ${outOfOrderCount === 1 ? 'chapter is' : 'chapters are'} out of chronological order.`;
  } else if (duplicateCount > 0) {
    ascendingDetail = `${duplicateCount} duplicate ${duplicateCount === 1 ? 'timestamp' : 'timestamps'} detected.`;
  }

  const canCheckDuration = parsedRows.length >= 2 && invalidTimeCount === 0 && outOfOrderCount === 0;
  const minDurationPassed =
    parsedRows.length >= 3 &&
    invalidTimeCount === 0 &&
    outOfOrderCount === 0 &&
    duplicateCount === 0 &&
    tooShortLabels.length === 0;

  let minDurationDetail = 'Every chapter lasts at least 10 seconds.';
  if (parsedRows.length < 2) {
    minDurationDetail = 'Add chapters to calculate segment lengths.';
  } else if (!canCheckDuration) {
    minDurationDetail = 'Fix timestamp errors and order to check durations.';
  } else if (tooShortLabels.length > 0) {
    minDurationDetail = `Too short: ${tooShortLabels.slice(0, 3).join(', ')}${tooShortLabels.length > 3 ? ` +${tooShortLabels.length - 3} more` : ''}.`;
  } else if (parsedRows.length < 3) {
    minDurationDetail = `Current gaps are 10s+ (add ${3 - parsedRows.length} more chapter${3 - parsedRows.length === 1 ? '' : 's'}).`;
  } else if (optionalVideoDurationSeconds === null) {
    minDurationDetail = `All measured gaps are ${shortestDurationSeconds ?? 10}s or longer.`;
  } else {
    minDurationDetail = `All chapters including outro are ${shortestDurationSeconds ?? 10}s or longer.`;
  }

  const rules: ValidationRuleResult[] = [
    {
      id: 'startsAtZero',
      label: 'Starts at 00:00',
      passed: startsAtZeroPassed,
      detail: startsAtZeroDetail,
      fixType:
        !startsAtZeroPassed && parsedRows.length > 0 ? 'fixStartZero' : undefined,
    },
    {
      id: 'minCount',
      label: 'At least 3 chapters',
      passed: minCountPassed,
      detail: minCountDetail,
    },
    {
      id: 'minDuration',
      label: '10 seconds minimum each',
      passed: minDurationPassed,
      detail: minDurationDetail,
    },
    {
      id: 'ascendingOrder',
      label: 'Chronological order',
      passed: ascendingPassed,
      detail: ascendingDetail,
      fixType:
        !ascendingPassed && outOfOrderCount > 0 && invalidTimeCount === 0
          ? 'sortAscending'
          : undefined,
    },
  ];

  const lastValidSecond = [...parsedRows]
    .reverse()
    .find((r) => r.seconds !== null)?.seconds ?? 0;
  const totalSpanSeconds =
    optionalVideoDurationSeconds && optionalVideoDurationSeconds > lastValidSecond
      ? optionalVideoDurationSeconds
      : lastValidSecond;

  const isReady = rules.every((rule) => rule.passed) && invalidTimeCount === 0;

  return {
    isReady,
    parsedRows,
    validCount,
    invalidTimeCount,
    missingTitleCount,
    totalSpanSeconds,
    shortestDurationSeconds,
    rules,
    usesHours,
  };
}

export function getSampleChapters(): ChapterRow[] {
  return [
    { id: createRowId(), time: '00:00', title: 'Introduction' },
    { id: createRowId(), time: '00:42', title: 'Why lighting matters most' },
    { id: createRowId(), time: '02:18', title: 'Key light placement & distance' },
    { id: createRowId(), time: '04:05', title: 'Fixing harsh shadows fast' },
    { id: createRowId(), time: '06:30', title: 'Budget vs studio comparison' },
    { id: createRowId(), time: '08:15', title: 'Final setup checklist' },
  ];
}

export function loadSavedChapters(): ChapterRow[] | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return null;
    return parsed
      .filter((item) => item && typeof item.time === 'string' && typeof item.title === 'string')
      .map((item) => ({
        id: typeof item.id === 'string' ? item.id : createRowId(),
        time: item.time,
        title: item.title,
      }));
  } catch {
    return null;
  }
}

export function saveChapters(rows: ChapterRow[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(rows));
  } catch {
    // Ignore storage quota or privacy-mode errors gracefully
  }
}
