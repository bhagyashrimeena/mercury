import type { Metadata, Viewport } from 'next';
import { publicLaunch, siteOrigin } from '../lib/site-config';
import { brand } from '../public/brand.js';

export const viewport: Viewport = { themeColor: '#EDE5D6' };

export function generateMetadata(): Metadata {
  return {
    metadataBase: new URL(siteOrigin()),
    title: 'Mercury — Your next game starts here',
    description: 'Find sports tournaments, leagues and camps around Mumbai. Check the details and register with the organizer.',
    robots: { index: publicLaunch(), follow: publicLaunch() },
    openGraph: {
      title: 'Mercury — Your next game starts here',
      description: 'More playing. Less planning. Discover events around Mumbai.',
      images: [brand.socialImage],
      type: 'website',
    },
    twitter: { card: 'summary_large_image', images: [brand.socialImage] },
    icons: { icon: { url: brand.icon, type: 'image/svg+xml' }, apple: brand.appleIcon },
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/styles.css" />
        <link rel="stylesheet" href="/in-play.css" />
        <link rel="stylesheet" href="/organizer-workspace.css" />
        <link rel="stylesheet" href="/court-culture.css" />
      </head>
      <body className="in-play">{children}</body>
    </html>
  );
}
