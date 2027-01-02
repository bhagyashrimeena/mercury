'use client';

import { Analytics } from '@vercel/analytics/react';
import { usePathname } from 'next/navigation';

const hosts = new Set(['playonmercury.com', 'www.playonmercury.com']);
const pages = new Set([
  '/', '/explore', '/about', '/how-it-works', '/list-event', '/for-organizers',
  '/privacy', '/terms', '/support', '/community-rules', '/signin', '/account',
  '/host', '/my-games', '/event', '/listing',
]);

// Only send stable page names, without search terms, credentials or booking IDs.
export function pageName(path: string) {
  const section = '/' + (path.split(/[/?#]/)[1] || '');
  return pages.has(section) ? section : '/other';
}

export default function WebsiteAnalytics() {
  const pathname = usePathname();
  if (typeof window === 'undefined' || !hosts.has(window.location.hostname)) return null;
  const page = pageName(pathname);
  return <Analytics framework="nextjs" path={page} route={page}
    beforeSend={event => event.type === 'pageview'
      ? { type: 'pageview', url: window.location.origin + pageName(new URL(event.url).pathname) }
      : null} />;
}
