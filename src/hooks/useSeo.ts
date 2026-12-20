import { useEffect } from 'react';

export interface SeoConfig {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: 'website' | 'article';
  robots?: string;
  jsonLd?: Record<string, unknown>[];
}

const SITE_ORIGIN = 'https://rajvideobox.online';

function upsertMeta(selector: string, attrName: string, attrValue: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function useSeo({
  title,
  description,
  canonicalPath,
  ogType = 'website',
  robots = 'index, follow',
  jsonLd = [],
}: SeoConfig) {
  useEffect(() => {
    const isNoIndex = robots.includes('noindex') || !canonicalPath;
    const cleanPath = canonicalPath
      ? canonicalPath.startsWith('/')
        ? canonicalPath
        : `/${canonicalPath}`
      : '';
    const canonicalUrl = cleanPath
      ? `${SITE_ORIGIN}${cleanPath === '/' ? '/' : cleanPath}`
      : `${SITE_ORIGIN}${window.location.pathname}`;

    document.title = title;

    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[name="robots"]', 'name', 'robots', robots);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', ogType);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[property="og:site_name"]', 'property', 'og:site_name', 'RajVideoBox');

    upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (isNoIndex) {
      canonical?.remove();
    } else {
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', canonicalUrl);
    }

    document.head
      .querySelectorAll('script[data-rvb-seo="true"]')
      .forEach((node) => node.remove());

    jsonLd.forEach((schema) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-rvb-seo', 'true');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });

    return () => {
      document.head
        .querySelectorAll('script[data-rvb-seo="true"]')
        .forEach((node) => node.remove());
    };
  }, [title, description, canonicalPath, ogType, robots, JSON.stringify(jsonLd)]);
}

export function buildWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'RajVideoBox',
    url: SITE_ORIGIN,
    description:
      'Powerful Video Tools. Made Simple. Compress, convert, edit, resize, and inspect videos online in your browser.',
    publisher: {
      '@type': 'Organization',
      name: 'RajToolBox Network',
      founder: {
        '@type': 'Person',
        name: 'Raj Singh Sengar',
      },
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_ORIGIN}/all-tools?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_ORIGIN}${item.path}`,
    })),
  };
}

export function buildSoftwareAppSchema(name: string, description: string, path: string, category: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name,
    description,
    url: `${SITE_ORIGIN}${path}`,
    applicationCategory: 'MultimediaApplication',
    applicationSubCategory: category,
    operatingSystem: 'Web Browser (Windows, macOS, Linux, Android, iOS)',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    creator: {
      '@type': 'Person',
      name: 'Raj Singh Sengar',
    },
  };
}

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'RajVideoBox',
    url: SITE_ORIGIN,
    parentOrganization: {
      '@type': 'Organization',
      name: 'RajToolBox Network',
    },
    founder: {
      '@type': 'Person',
      name: 'Raj Singh Sengar',
    },
  };
}
