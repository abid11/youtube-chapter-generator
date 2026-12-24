import type { ReactNode } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BLOG_POSTS, BlogPost } from '../data/blogPosts';
import { AppRoute, parseHashRoute } from '../utils/seo';

/**
 * Safely renders inline internal markdown links like [Label](#/) or [Label](#/blog/slug)
 * as React elements without using innerHTML. Plain text passes through unchanged.
 */
function renderInlineLinks(text: string, onNavigate: (route: AppRoute) => void): ReactNode {
  const linkRegex = /\[([^\]]+)\]\((#\/[^)]*)\)/g;
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = linkRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const label = match[1];
    const href = match[2];
    const targetRoute = parseHashRoute(href);
    nodes.push(
      <a
        key={`${href}-${match.index}`}
        href={href.replace(/^#/, '')}
        onClick={(e) => {
          e.preventDefault();
          onNavigate(targetRoute);
        }}
        className="text-[var(--color-ink)] font-medium underline underline-offset-2 decoration-[var(--color-line-strong)] hover:text-[var(--color-accent)] hover:decoration-[var(--color-accent)] transition-colors"
      >
        {label}
      </a>
    );
    lastIndex = linkRegex.lastIndex;
  }

  if (nodes.length === 0) return text;
  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

/**
 * Picks up to 3 relevant related articles: prioritizes same category first,
 * then fills remaining slots with distinct nearby posts so the list stays focused.
 */
function getRelatedPosts(currentPost: BlogPost, count = 3): BlogPost[] {
  const others = BLOG_POSTS.filter((p) => p.slug !== currentPost.slug);
  const sameCategory = others.filter((p) => p.category === currentPost.category);
  const differentCategory = others.filter((p) => p.category !== currentPost.category);
  return [...sameCategory, ...differentCategory].slice(0, count);
}

interface BlogIndexViewProps {
  onNavigate: (route: AppRoute) => void;
}

export function BlogIndexView({ onNavigate }: BlogIndexViewProps) {
  const [featured, ...rest] = BLOG_POSTS;

  return (
    <div className="max-w-[1160px] mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-20 sm:pb-28 animate-fade-up">
      <div className="max-w-2xl pb-12 sm:pb-16 border-b border-[var(--color-line)]">
        <p className="text-xs font-medium text-[var(--color-ink-muted)] mb-3">
          Blog · {BLOG_POSTS.length} guides &amp; troubleshooting articles
        </p>
        <h1 className="text-[clamp(2.1rem,4.4vw,3.4rem)] font-bold tracking-[-0.035em] leading-[1.08] text-[var(--color-ink)]">
          Practical guides for YouTube chapters
        </h1>
        <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.6] text-[var(--color-ink-secondary)]">
          Original guides covering timestamp SEO, retention pacing, tutorials and podcasts, Shorts
          alternatives, repairing broken lists, and writing clear chapter titles.
        </p>
      </div>

      {/* Featured Lead Article */}
      {featured && (
        <article className="py-12 sm:py-16 border-b border-[var(--color-line)] grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
          <div className="lg:col-span-4 text-xs text-[var(--color-ink-muted)] flex flex-wrap items-center gap-2">
            <span className="font-medium text-[var(--color-ink-secondary)]">
              {featured.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>{featured.publishedDate}</span>
            <span aria-hidden="true">·</span>
            <span>{featured.readTime}</span>
          </div>
          <div className="lg:col-span-8 min-w-0">
            <h2 className="text-[clamp(1.5rem,2.6vw,2.15rem)] font-bold tracking-[-0.03em] leading-[1.18] text-[var(--color-ink)] break-words">
              <a
                href={`/blog/${featured.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ view: 'article', slug: featured.slug });
                }}
                className="hover:text-[var(--color-accent)] transition-colors"
              >
                {featured.title}
              </a>
            </h2>
            <p className="mt-4 text-[16px] leading-[1.7] text-[var(--color-ink-secondary)] max-w-[64ch]">
              {featured.excerpt}
            </p>
            <a
              href={`/blog/${featured.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ view: 'article', slug: featured.slug });
              }}
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[var(--color-ink)] hover:text-[var(--color-accent)] transition-colors"
            >
              Read article
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </article>
      )}

      {/* Remaining Articles */}
      <div className="divide-y divide-[var(--color-line)]">
        {rest.map((post) => (
          <article
            key={post.slug}
            className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-12 items-start"
          >
            <div className="lg:col-span-4 text-xs text-[var(--color-ink-muted)] flex flex-wrap items-center gap-2">
              <span className="font-medium text-[var(--color-ink-secondary)]">
                {post.category}
              </span>
              <span aria-hidden="true">·</span>
              <span>{post.publishedDate}</span>
              <span aria-hidden="true">·</span>
              <span>{post.readTime}</span>
            </div>
            <div className="lg:col-span-8 min-w-0">
              <h2 className="text-xl sm:text-2xl font-bold tracking-[-0.025em] leading-[1.22] text-[var(--color-ink)] break-words">
                <a
                  href={`/blog/${post.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ view: 'article', slug: post.slug });
                  }}
                  className="hover:text-[var(--color-accent)] transition-colors"
                >
                  {post.title}
                </a>
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-[var(--color-ink-secondary)] max-w-[64ch]">
                {post.excerpt}
              </p>
              <a
                href={`/blog/${post.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ view: 'article', slug: post.slug });
                }}
                className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[var(--color-ink)] hover:text-[var(--color-accent)] transition-colors"
              >
                Read article
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* Subtle return-to-tool callout */}
      <div className="mt-16 rounded-2xl bg-[var(--color-surface)] px-6 sm:px-10 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <h2 className="text-lg font-semibold tracking-[-0.02em] text-[var(--color-ink)]">
            Ready to validate your next upload?
          </h2>
          <p className="mt-1 text-sm text-[var(--color-ink-secondary)]">
            Paste timestamps, shift times after editing, and copy clean YouTube-ready chapters.
          </p>
        </div>
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate({ view: 'generator' });
          }}
          className="h-11 px-5 rounded-xl bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white text-sm font-semibold inline-flex items-center justify-center transition-colors whitespace-nowrap shrink-0"
        >
          Open Generator
        </a>
      </div>
    </div>
  );
}

interface BlogArticleViewProps {
  post: BlogPost;
  onNavigate: (route: AppRoute) => void;
}

export function BlogArticleView({ post, onNavigate }: BlogArticleViewProps) {
  const relatedPosts = getRelatedPosts(post, 3);

  return (
    <article className="max-w-[1160px] mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-20 sm:pb-28 animate-fade-up">
      <div className="max-w-[720px] mx-auto min-w-0">
        <a
          href="/blog"
          onClick={(e) => {
            e.preventDefault();
            onNavigate({ view: 'blog' });
          }}
          className="inline-flex items-center gap-2 text-sm text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to Blog
        </a>

        <header className="pb-8 border-b border-[var(--color-line)]">
          <div className="text-xs text-[var(--color-ink-muted)] flex flex-wrap items-center gap-2 mb-4">
            <span className="font-medium text-[var(--color-ink-secondary)]">
              {post.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>{post.publishedDate}</span>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
          </div>

          <h1 className="text-[clamp(1.85rem,4vw,2.9rem)] font-bold tracking-[-0.035em] leading-[1.12] text-[var(--color-ink)] break-words">
            {post.title}
          </h1>

          <p className="mt-5 text-[17px] leading-[1.65] text-[var(--color-ink-secondary)]">
            {post.excerpt}
          </p>
        </header>

        <div className="py-10 space-y-10">
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl sm:text-2xl font-bold tracking-[-0.025em] leading-[1.25] text-[var(--color-ink)] mb-4 break-words">
                {section.heading}
              </h2>
              <div className="space-y-4">
                {section.paragraphs.map((paragraph, i) => (
                  <p
                    key={i}
                    className="text-[16px] leading-[1.75] text-[var(--color-ink-secondary)] break-words"
                  >
                    {renderInlineLinks(paragraph, onNavigate)}
                  </p>
                ))}
              </div>

              {section.bullets && (
                <ul className="mt-5 space-y-2.5 pl-5 list-disc text-[15px] leading-[1.7] text-[var(--color-ink-secondary)]">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="break-words">
                      {renderInlineLinks(bullet, onNavigate)}
                    </li>
                  ))}
                </ul>
              )}

              {section.codeExample && (
                <pre className="mt-6 p-4 sm:p-5 rounded-xl bg-[var(--color-surface)] font-mono text-[13px] leading-7 text-[var(--color-ink)] whitespace-pre-wrap break-words overflow-x-auto tabular-nums">
                  {section.codeExample}
                </pre>
              )}
            </section>
          ))}
        </div>

        {/* Inline Tool Callout */}
        <div className="mt-4 rounded-2xl bg-[var(--color-surface)] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div>
            <h2 className="text-base font-semibold text-[var(--color-ink)]">
              Check your timestamps right now
            </h2>
            <p className="mt-1 text-sm text-[var(--color-ink-secondary)]">
              Format, shift, and validate chapters free inside your browser.
            </p>
          </div>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ view: 'generator' });
            }}
            className="h-10 px-5 rounded-lg bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white text-sm font-semibold inline-flex items-center justify-center transition-colors whitespace-nowrap shrink-0"
          >
            Try the Generator
          </a>
        </div>

        {/* Related Articles (capped at 3) */}
        <section className="mt-16 pt-10 border-t border-[var(--color-line)]">
          <h2 className="text-sm font-semibold text-[var(--color-ink)] mb-6">
            More from the Marktime blog
          </h2>
          <div className="divide-y divide-[var(--color-line)]">
            {relatedPosts.map((item) => (
              <div key={item.slug} className="py-5 first:pt-0 last:pb-0">
                <a
                  href={`/blog/${item.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ view: 'article', slug: item.slug });
                  }}
                  className="group flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-6"
                >
                  <span className="text-[16px] font-medium text-[var(--color-ink)] group-hover:text-[var(--color-accent)] transition-colors break-words">
                    {item.title}
                  </span>
                  <span className="text-xs text-[var(--color-ink-muted)] whitespace-nowrap shrink-0">
                    {item.readTime}
                  </span>
                </a>
              </div>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
