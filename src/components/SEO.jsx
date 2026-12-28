import { useEffect } from 'react';

const BASE_URL = 'https://zaintechoman.com';

export default function SEO({ title, description, path = '/' }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ZAIN TECHNICAL & INTEGRATED SERVICES LLC`
      : 'ZAIN TECHNICAL & INTEGRATED SERVICES LLC | Fire Safety & Building Systems — Oman';

    const fullUrl = `${BASE_URL}${path === '/' ? '/' : path}`;
    document.title = fullTitle;

    const setMeta = (selector, attr, value) => {
      const el = document.querySelector(selector);
      if (el && value) el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', 'content', description);
    setMeta('link[rel="canonical"]', 'href', fullUrl);
    setMeta('meta[property="og:title"]', 'content', fullTitle);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', fullUrl);
    setMeta('meta[name="twitter:title"]', 'content', fullTitle);
    setMeta('meta[name="twitter:description"]', 'content', description);
  }, [title, description, path]);

  return null;
}
