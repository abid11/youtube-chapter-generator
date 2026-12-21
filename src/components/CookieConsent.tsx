import { useEffect, useState } from 'react';

export const CONSENT_STORAGE_KEY = 'marktime_cookie_consent_v1';

export type ConsentChoice = 'accepted' | 'declined' | null;

export function readStoredConsent(): ConsentChoice {
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (value === 'accepted' || value === 'declined') return value;
    return null;
  } catch {
    return null;
  }
}

export function writeStoredConsent(choice: 'accepted' | 'declined'): void {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}

interface CookieConsentProps {
  forceOpen: boolean;
  onCloseForceOpen: () => void;
  onOpenPrivacy: () => void;
  onChoiceSaved?: (choice: 'accepted' | 'declined') => void;
}

export function CookieConsent({
  forceOpen,
  onCloseForceOpen,
  onOpenPrivacy,
  onChoiceSaved,
}: CookieConsentProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = readStoredConsent();
    if (stored === null) {
      setVisible(true);
    }
  }, []);

  useEffect(() => {
    if (forceOpen) {
      setVisible(true);
    }
  }, [forceOpen]);

  if (!visible) return null;

  const handleSelect = (choice: 'accepted' | 'declined') => {
    writeStoredConsent(choice);
    setVisible(false);
    onCloseForceOpen();
    onChoiceSaved?.(choice);
  };

  return (
    <div
      role="region"
      aria-label="Cookie preferences"
      className="fixed bottom-0 inset-x-0 z-40 border-t border-[var(--color-line)] bg-[var(--color-canvas)]/96 backdrop-blur-md shadow-[0_-8px_30px_-18px_rgba(14,15,17,0.16)]"
    >
      <div className="max-w-[1160px] mx-auto px-4 sm:px-8 py-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 sm:gap-6">
        <p className="text-[12px] sm:text-[13px] leading-snug text-[var(--color-ink-secondary)] max-w-[68ch]">
          We use local storage to save your drafts and may support cookies for analytics or future
          Google AdSense advertising.{' '}
          <a
            href="#/privacy"
            onClick={(e) => {
              e.preventDefault();
              onOpenPrivacy();
            }}
            className="text-[var(--color-ink)] underline underline-offset-2 hover:text-[var(--color-accent)] transition-colors whitespace-nowrap"
          >
            Privacy Policy
          </a>
        </p>

        <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => handleSelect('declined')}
            className="flex-1 sm:flex-none h-9 px-4 rounded-lg border border-[var(--color-line-strong)] bg-[var(--color-canvas)] text-xs font-medium text-[var(--color-ink)] hover:bg-[var(--color-surface)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => handleSelect('accepted')}
            className="flex-1 sm:flex-none h-9 px-4 rounded-lg bg-[var(--color-ink)] text-white text-xs font-medium hover:bg-[#23252a] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
