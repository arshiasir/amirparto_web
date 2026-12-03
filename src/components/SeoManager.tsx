import { useEffect } from 'react';
import { PageId } from '../data/companyData';
import { buildStructuredDataGraph, ROUTE_SEO } from '../data/seoData';

interface SeoManagerProps {
  currentPage: PageId;
}

function upsertMetaTag(
  selector: string,
  attrName: 'name' | 'property',
  attrValue: string,
  content: string
) {
  let tag = document.head.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertLinkTag(rel: string, href: string, extra?: Record<string, string>) {
  const extraSelector = extra
    ? Object.entries(extra)
        .map(([k, v]) => `[${k}="${v}"]`)
        .join('')
    : '';
  let link = document.head.querySelector<HTMLLinkElement>(
    `link[rel="${rel}"]${extraSelector}`
  );
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', rel);
    if (extra) {
      for (const [k, v] of Object.entries(extra)) {
        link.setAttribute(k, v);
      }
    }
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function SeoManager({ currentPage }: SeoManagerProps) {
  useEffect(() => {
    const seo = ROUTE_SEO[currentPage];
    const origin = window.location.origin;
    const canonicalUrl = `${origin}${seo.path}`;
    const absoluteOgImage = `${origin}${seo.ogImage}`;

    // 1. Document title
    document.title = seo.title;

    // 2. Standard & semantic meta tags
    upsertMetaTag('meta[name="description"]', 'name', 'description', seo.description);
    upsertMetaTag('meta[name="keywords"]', 'name', 'keywords', seo.keywords.join(', '));
    upsertMetaTag('meta[name="DC.title"]', 'name', 'DC.title', seo.title);

    // 3. Canonical & hreflang URLs
    upsertLinkTag('canonical', canonicalUrl);
    upsertLinkTag('alternate', canonicalUrl, { hreflang: 'fa-IR' });
    upsertLinkTag('alternate', canonicalUrl, { hreflang: 'x-default' });

    // 4. OpenGraph social metadata (Telegram, WhatsApp, LinkedIn)
    upsertMetaTag('meta[property="og:title"]', 'property', 'og:title', seo.title);
    upsertMetaTag(
      'meta[property="og:description"]',
      'property',
      'og:description',
      seo.description
    );
    upsertMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMetaTag('meta[property="og:image"]', 'property', 'og:image', absoluteOgImage);
    upsertMetaTag(
      'meta[property="og:image:secure_url"]',
      'property',
      'og:image:secure_url',
      absoluteOgImage
    );
    upsertMetaTag('meta[property="og:image:type"]', 'property', 'og:image:type', 'image/jpeg');
    upsertMetaTag(
      'meta[property="og:image:alt"]',
      'property',
      'og:image:alt',
      seo.ogImageAlt
    );
    upsertMetaTag(
      'meta[property="og:updated_time"]',
      'property',
      'og:updated_time',
      '2026-11-27T00:00:00+03:30'
    );

    // 5. Twitter / X social metadata
    upsertMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', seo.title);
    upsertMetaTag(
      'meta[name="twitter:description"]',
      'name',
      'twitter:description',
      seo.description
    );
    upsertMetaTag(
      'meta[name="twitter:image"]',
      'name',
      'twitter:image',
      absoluteOgImage
    );
    upsertMetaTag(
      'meta[name="twitter:image:alt"]',
      'name',
      'twitter:image:alt',
      seo.ogImageAlt
    );

    // 6. Dynamic route-specific Schema.org JSON-LD graph
    let script = document.getElementById('aps-structured-data') as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = 'aps-structured-data';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    const graph = buildStructuredDataGraph(currentPage, origin);
    script.textContent = JSON.stringify(graph);
  }, [currentPage]);

  return null;
}
