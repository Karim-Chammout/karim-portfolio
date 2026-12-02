import { seo, site } from 'content/siteContent';
import { useEffect } from 'react';

type JsonLd = Record<string, unknown> | ReadonlyArray<Record<string, unknown>>;

type SeoProps = {
  title?: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  path?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  noIndex?: boolean;
  jsonLd?: JsonLd;
};

const setMeta = (
  key: string,
  content: string | undefined,
  attribute: 'name' | 'property' = 'name'
) => {
  const selector = `meta[${attribute}="${key}"]`;
  const existing = document.head.querySelector<HTMLMetaElement>(selector);

  if (!content) {
    existing?.remove();

    return;
  }

  const element = existing ?? document.createElement('meta');

  if (!existing) {
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.setAttribute('content', content);
};

const setCanonical = (href: string | undefined) => {
  const existing = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');

  if (!href) {
    existing?.remove();

    return;
  }

  const element = existing ?? document.createElement('link');

  if (!existing) {
    element.rel = 'canonical';
    document.head.appendChild(element);
  }

  element.href = href;
};

const Seo = ({
  title = seo.defaultTitle,
  description = seo.defaultDescription,
  image = seo.defaultImage,
  imageAlt = 'Karim Chammout, full-stack developer in Berlin',
  path = '/',
  type = 'website',
  publishedTime,
  modifiedTime,
  noIndex = false,
  jsonLd,
}: SeoProps) => {
  const url = `${seo.siteUrl.replace(/\/$/, '')}${path}`;
  const jsonLdString = jsonLd ? JSON.stringify(jsonLd) : undefined;

  useEffect(() => {
    document.title = title;

    setMeta('description', description);
    setMeta('robots', noIndex ? 'noindex, nofollow' : 'index, follow');

    setMeta('og:type', type, 'property');
    setMeta('og:site_name', site.name, 'property');
    setMeta('og:locale', 'en_US', 'property');
    setMeta('og:title', title, 'property');
    setMeta('og:description', description, 'property');
    setMeta('og:url', url, 'property');
    setMeta('og:image', image, 'property');
    setMeta('og:image:alt', imageAlt, 'property');
    setMeta('article:published_time', type === 'article' ? publishedTime : undefined, 'property');
    setMeta('article:modified_time', type === 'article' ? modifiedTime : undefined, 'property');

    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:site', seo.twitterHandle);
    setMeta('twitter:creator', seo.twitterHandle);
    setMeta('twitter:title', title);
    setMeta('twitter:description', description);
    setMeta('twitter:image', image);
    setMeta('twitter:image:alt', imageAlt);

    setCanonical(noIndex ? undefined : url);
  }, [description, image, imageAlt, modifiedTime, noIndex, publishedTime, title, type, url]);

  useEffect(() => {
    if (!jsonLdString) {
      return;
    }

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.dataset.seo = 'json-ld';
    script.text = jsonLdString;
    document.head.appendChild(script);

    return () => script.remove();
  }, [jsonLdString]);

  return null;
};

export default Seo;
