export type AppRoute =
  | { view: 'generator' }
  | { view: 'blog' }
  | { view: 'article'; slug: string }
  | { view: 'about' }
  | { view: 'contact' }
  | { view: 'privacy' };

export const CONTACT_EMAIL = 'hello@marktime.app';

export function parseHashRoute(hash: string): AppRoute {
  const cleaned = hash.replace(/^#/, '').trim();
  if (!cleaned || cleaned === '/' || cleaned === 'top' || cleaned === 'generator' || cleaned === 'rules' || cleaned === 'guide' || cleaned === 'faq') {
    return { view: 'generator' };
  }
  const normalized = cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
  if (normalized === '/blog') return { view: 'blog' };
  if (normalized.startsWith('/blog/')) {
    const slug = normalized.slice('/blog/'.length).replace(/\/$/, '').trim();
    if (slug) return { view: 'article', slug };
    return { view: 'blog' };
  }
  if (normalized === '/about') return { view: 'about' };
  if (normalized === '/contact') return { view: 'contact' };
  if (normalized === '/privacy') return { view: 'privacy' };
  return { view: 'generator' };
}

export function routeToHash(route: AppRoute): string {
  switch (route.view) {
    case 'generator':
      return '/';
    case 'blog':
      return '/blog';
    case 'article':
      return `/blog/${route.slug}`;
    case 'about':
      return '/about';
    case 'contact':
      return '/contact';
    case 'privacy':
      return '/privacy';
  }
}

interface SeoPayload {
  title: string;
  description: string;
  canonicalHash: string;
}

function setMetaTag(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export function updatePageSeo({ title, description, canonicalHash }: SeoPayload): void {
  document.title = title;

  setMetaTag('meta[name="description"]', 'name', 'description', description);
  setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
  setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
  setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description); setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);

  const canonicalUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}${canonicalHash === '#/' ? '' : canonicalHash}`
      : '';

  if (canonicalUrl) {
    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', canonicalUrl);
  }
}
