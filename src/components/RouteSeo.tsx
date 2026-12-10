import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import seo from '../data/seo.json';

const ORIGIN = seo.origin;
const PAGES: Record<string, { title: string; description: string }> = seo.pages;
const DEFAULT = PAGES['/'];

function upsert(selector: string, make: () => HTMLElement, attr: string, value: string) {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) {
    el = make();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

const metaName = (name: string) => () => {
  const m = document.createElement('meta');
  m.setAttribute('name', name);
  return m;
};
const metaProp = (prop: string) => () => {
  const m = document.createElement('meta');
  m.setAttribute('property', prop);
  return m;
};
const linkCanonical = () => {
  const l = document.createElement('link');
  l.setAttribute('rel', 'canonical');
  return l;
};

export function RouteSeo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
    const meta = PAGES[path] ?? DEFAULT;
    const url = ORIGIN + path;

    document.title = meta.title;
    upsert('meta[name="description"]', metaName('description'), 'content', meta.description);
    upsert('link[rel="canonical"]', linkCanonical, 'href', url);
    upsert('meta[property="og:url"]', metaProp('og:url'), 'content', url);
    upsert('meta[property="og:title"]', metaProp('og:title'), 'content', meta.title);
    upsert('meta[property="og:description"]', metaProp('og:description'), 'content', meta.description);
    upsert('meta[name="twitter:title"]', metaName('twitter:title'), 'content', meta.title);
    upsert('meta[name="twitter:description"]', metaName('twitter:description'), 'content', meta.description);
  }, [pathname]);

  return null;
}
