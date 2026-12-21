import { FormEvent, useState } from 'react';
import { CheckCircle2, Mail } from 'lucide-react';
import { AppRoute, CONTACT_EMAIL } from '../utils/seo';

interface StaticPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function AboutView({ onNavigate }: StaticPageProps) {
  return (
    <article className="max-w-[1160px] mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-20 sm:pb-28 animate-fade-up">
      <div className="max-w-[720px] mx-auto">
        <p className="text-xs font-medium text-[var(--color-ink-muted)] mb-3">
          About Marktime
        </p>
        <h1 className="text-[clamp(2.1rem,4.4vw,3.4rem)] font-bold tracking-[-0.035em] leading-[1.08] text-[var(--color-ink)]">
          Built to make video chapters effortless
        </h1>
        <p className="mt-5 text-[17px] leading-[1.7] text-[var(--color-ink-secondary)]">
          Marktime is a free, browser-based YouTube chapter generator and timestamp validator
          created for video editors, educators, podcasters, and independent creators who want clean
          description timestamps without spreadsheets or sign-ups.
        </p>

        <div className="mt-12 pt-10 border-t border-[var(--color-line)] space-y-10">
          <section>
            <h2 className="text-xl sm:text-2xl font-bold tracking-[-0.025em] text-[var(--color-ink)] mb-3">
              Why we created this tool
            </h2>
            <p className="text-[16px] leading-[1.75] text-[var(--color-ink-secondary)]">
              YouTube silently ignores chapter lists when even one tiny requirement fails—like a
              missing 00:00 opening mark, an accidental 9-second segment, or timestamps thrown off
              after trimming an intro. We designed Marktime to catch those errors immediately while
              you edit, visualize segments along a real scrub bar, and produce clean output ready
              to paste straight into YouTube Studio.
            </p>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold tracking-[-0.025em] text-[var(--color-ink)] mb-3">
              Privacy-first by architecture
            </h2>
            <p className="text-[16px] leading-[1.75] text-[var(--color-ink-secondary)]">
              Every feature—parsing pasted notes, time-shifting offsets, validating official rules,
              and saving drafts—runs 100% client-side inside your browser. There are no accounts,
              no server uploads, and no paywalls blocking core functionality.
            </p>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold tracking-[-0.025em] text-[var(--color-ink)] mb-3">
              What you can expect
            </h2>
            <ul className="space-y-2.5 pl-5 list-disc text-[15px] leading-[1.7] text-[var(--color-ink-secondary)]">
              <li>Instant live validation against YouTube’s four official chapter rules.</li>
              <li>Fast batch time-shifting when intro clips or sponsor reads change.</li>
              <li>Clear, original guides written to help creators publish better videos.</li>
              <li>Transparent policies and straightforward ways to reach us.</li>
            </ul>
          </section>

          <section className="pt-8 border-t border-[var(--color-line)] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 className="text-base font-semibold text-[var(--color-ink)]">
                Have feedback or a feature idea?
              </h2>
              <p className="mt-1 text-sm text-[var(--color-ink-secondary)]">
                Reach us directly at{' '}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-[var(--color-ink)] underline underline-offset-2 hover:text-[var(--color-accent)] transition-colors"
                >
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ view: 'contact' });
                }}
                className="h-10 px-4 rounded-lg border border-[var(--color-line-strong)] text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-surface)] inline-flex items-center transition-colors whitespace-nowrap"
              >
                Contact Us
              </a>
              <a
                href="#/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ view: 'generator' });
                }}
                className="h-10 px-5 rounded-lg bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white text-sm font-semibold inline-flex items-center transition-colors whitespace-nowrap"
              >
                Open Generator
              </a>
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}

export function ContactView({ onNavigate }: StaticPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Feature request');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const mailtoSubject = encodeURIComponent(`[Marktime] ${topic}`);
  const mailtoBody = encodeURIComponent(
    `Name: ${name || ''}\nEmail: ${email || ''}\n\n${message || ''}`
  );

  return (
    <div className="max-w-[1160px] mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-20 sm:pb-28 animate-fade-up">
      <div className="max-w-[920px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="text-xs font-medium text-[var(--color-ink-muted)] mb-3">
            Contact Marktime
          </p>
          <h1 className="text-[clamp(2.1rem,4vw,3.1rem)] font-bold tracking-[-0.035em] leading-[1.08] text-[var(--color-ink)]">
            Get in touch
          </h1>
          <p className="mt-4 text-[16px] leading-[1.65] text-[var(--color-ink-secondary)]">
            Report a timestamp parsing edge case, suggest an improvement, or ask a question about
            our guides and policies.
          </p>

          <div className="mt-8 pt-8 border-t border-[var(--color-line)] space-y-5">
            <div>
              <h2 className="text-xs font-medium text-[var(--color-ink-muted)] mb-1.5">
                Direct email
              </h2>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2 text-[16px] font-medium text-[var(--color-ink)] hover:text-[var(--color-accent)] transition-colors break-all"
              >
                <Mail className="w-4 h-4 shrink-0 text-[var(--color-ink-muted)]" aria-hidden="true" />
                {CONTACT_EMAIL}
              </a>
            </div>
            <div>
              <h2 className="text-xs font-medium text-[var(--color-ink-muted)] mb-1">
                Typical response time
              </h2>
              <p className="text-sm text-[var(--color-ink-secondary)]">
                Within 1–2 business days for email inquiries.
              </p>
            </div>
            <div>
              <h2 className="text-xs font-medium text-[var(--color-ink-muted)] mb-1">
                Privacy inquiries
              </h2>
              <p className="text-sm text-[var(--color-ink-secondary)]">
                Review our{' '}
                <a
                  href="#/privacy"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ view: 'privacy' });
                  }}
                  className="text-[var(--color-ink)] underline underline-offset-2 hover:text-[var(--color-accent)]"
                >
                  Privacy Policy
                </a>{' '}
                for details on cookies, local storage, and ad opt-outs.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          {submitted ? (
            <div className="rounded-2xl bg-[var(--color-surface)] p-8">
              <CheckCircle2
                className="w-6 h-6 text-[var(--color-pass)] mb-3"
                aria-hidden="true"
              />
              <h2 className="text-xl font-bold tracking-[-0.02em] text-[var(--color-ink)]">
                Message prepared
              </h2>
              <p className="mt-2.5 text-[15px] leading-[1.65] text-[var(--color-ink-secondary)]">
                Because Marktime runs entirely in your browser with no backend server, this form
                does not transmit data automatically. Click below to open your message directly in
                your email client.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${mailtoSubject}&body=${mailtoBody}`}
                  className="h-11 px-5 rounded-xl bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white text-sm font-semibold inline-flex items-center transition-colors whitespace-nowrap"
                >
                  Send via email app
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="h-11 px-4 rounded-xl border border-[var(--color-line-strong)] bg-[var(--color-canvas)] text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-surface-hover)] transition-colors cursor-pointer"
                >
                  Edit message
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[var(--color-line)] p-6 sm:p-8 space-y-5"
            >
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-[var(--color-ink)] mb-1.5"
                >
                  Your name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Morgan"
                  className="w-full h-11 px-3.5 rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:outline-none focus:border-[var(--color-ink)] focus:ring-2 focus:ring-[var(--color-ink)]/10"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-[var(--color-ink)] mb-1.5"
                >
                  Email address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full h-11 px-3.5 rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:outline-none focus:border-[var(--color-ink)] focus:ring-2 focus:ring-[var(--color-ink)]/10"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block text-sm font-medium text-[var(--color-ink)] mb-1.5"
                >
                  Topic
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] text-sm text-[var(--color-ink)] focus:outline-none focus:border-[var(--color-ink)] focus:ring-2 focus:ring-[var(--color-ink)]/10"
                >
                  <option value="Feature request">Feature request</option>
                  <option value="Timestamp bug report">Timestamp bug report</option>
                  <option value="Advertising or partnership">Advertising or partnership</option>
                  <option value="Privacy question">Privacy question</option>
                  <option value="General feedback">General feedback</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[var(--color-ink)] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us how we can help..."
                  className="w-full p-3.5 rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] text-sm leading-relaxed text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:outline-none focus:border-[var(--color-ink)] focus:ring-2 focus:ring-[var(--color-ink)]/10 resize-y"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-[var(--color-fail)]">
                  {error}
                </p>
              )}

              <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs text-[var(--color-ink-muted)]">
                  Client-side form · opens your email app to send
                </p>
                <button
                  type="submit"
                  className="h-11 px-6 rounded-xl bg-[var(--color-ink)] hover:bg-[#23252a] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Continue to send
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

interface PrivacyViewProps {
  onOpenCookieSettings: () => void;
}

export function PrivacyView({ onOpenCookieSettings }: PrivacyViewProps) {
  return (
    <article className="max-w-[1160px] mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-20 sm:pb-28 animate-fade-up">
      <div className="max-w-[720px] mx-auto">
        <p className="text-xs font-medium text-[var(--color-ink-muted)] mb-3">
          Legal · Last updated December 21, 2026
        </p>
        <h1 className="text-[clamp(2.1rem,4.4vw,3.3rem)] font-bold tracking-[-0.035em] leading-[1.08] text-[var(--color-ink)]">
          Privacy Policy
        </h1>
        <p className="mt-5 text-[16px] leading-[1.7] text-[var(--color-ink-secondary)]">
          This Privacy Policy explains how Marktime (“we”, “us”, or “our”) handles information when
          you visit this website and use the YouTube Chapter Generator &amp; Timestamp Validator.
        </p>

        <div className="mt-10 pt-10 border-t border-[var(--color-line)] space-y-10 text-[15px] leading-[1.75] text-[var(--color-ink-secondary)]">
          <section>
            <h2 className="text-xl font-bold tracking-[-0.02em] text-[var(--color-ink)] mb-3">
              1. Information handled locally in your browser
            </h2>
            <p>
              Marktime operates client-side without user accounts, databases, or server-side text
              uploads. Any chapter titles, timestamps, or video durations you enter are processed
              exclusively inside your own browser. We use your browser’s{' '}
              <span className="font-mono text-[13px] text-[var(--color-ink)]">localStorage</span> to
              remember your latest chapter draft and your cookie consent choice between visits. You
              can clear that data at any time through your browser settings or by clicking Clear
              inside the generator.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold tracking-[-0.02em] text-[var(--color-ink)] mb-3">
              2. Cookies and similar technologies
            </h2>
            <p>
              Cookies are small text files stored on your device by websites you visit. We may use
              essential local storage keys to remember site preferences (such as accepting or
              declining optional cookies). Third-party services integrated into future updates—such
              as analytics or advertising networks—may place cookies in your browser to measure
              traffic or deliver relevant advertisements.
            </p>
            <p className="mt-3">
              You can update your preference on this site anytime using our{' '}
              <button
                type="button"
                onClick={onOpenCookieSettings}
                className="text-[var(--color-ink)] underline underline-offset-2 hover:text-[var(--color-accent)] transition-colors cursor-pointer"
              >
                Cookie preferences banner
              </button>
              .
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold tracking-[-0.02em] text-[var(--color-ink)] mb-3">
              3. Google AdSense &amp; third-party advertising cookies
            </h2>
            <p>
              When Google AdSense or similar advertising programs are enabled on this site,
              third-party vendors, including Google, use cookies to serve ads based on a user’s
              prior visits to this website or other websites on the internet.
            </p>
            <p className="mt-3">
              Google’s use of advertising cookies enables it and its partners to serve
              personalised advertising to visitors based on their visit to this site and/or other
              sites across the web. Non-personalised ads may still be served based on contextual
              information such as page content and general location.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold tracking-[-0.02em] text-[var(--color-ink)] mb-3">
              4. How to opt out of personalised advertising
            </h2>
            <p>
              You have full control over personalised advertising preferences across the web:
            </p>
            <ul className="mt-3 space-y-2 pl-5 list-disc">
              <li>
                Manage or opt out of Google personalised ads anytime at{' '}
                <a
                  href="https://adssettings.google.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--color-ink)] underline underline-offset-2 hover:text-[var(--color-accent)]"
                >
                  Google Ads Settings (adssettings.google.com)
                </a>
                .
              </li>
              <li>
                Opt out of third-party vendors’ use of cookies for personalised advertising by
                visiting{' '}
                <a
                  href="https://www.aboutads.info/choices/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--color-ink)] underline underline-offset-2 hover:text-[var(--color-accent)]"
                >
                  aboutads.info/choices
                </a>
                .
              </li>
              <li>
                Block or delete cookies directly through your browser’s privacy and security
                settings. Disabling cookies does not break the chapter generator itself.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold tracking-[-0.02em] text-[var(--color-ink)] mb-3">
              5. Third-party links &amp; external services
            </h2>
            <p>
              Our articles and policy pages link to external websites (such as YouTube Help, Google
              Ads Settings, and aboutads.info). We are not responsible for the privacy practices or
              content of external websites and encourage you to review their respective policies.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold tracking-[-0.02em] text-[var(--color-ink)] mb-3">
              6. Children’s privacy
            </h2>
            <p>
              Marktime is a general-audience creator utility and does not knowingly collect personal
              information from children under the age of 13.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold tracking-[-0.02em] text-[var(--color-ink)] mb-3">
              7. Changes to this Privacy Policy &amp; contact
            </h2>
            <p>
              We may revise this Privacy Policy as features evolve, including if advertising or
              analytics tools are added. Any updates will appear on this page with an updated
              revision date.
            </p>
            <p className="mt-3">
              If you have questions about this Privacy Policy, email us at{' '}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-[var(--color-ink)] underline underline-offset-2 hover:text-[var(--color-accent)]"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
