// CVX-NEXT-001 | App Router
import type { Metadata } from 'next';

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';
const NAME = 'My Site';

export function buildMetadata({ title, description, path = '/', image, noindex = false }:
  { title: string; description: string; path?: string; image?: string; noindex?: boolean }): Metadata {
  const url = new URL(path, SITE).toString();
  const img = image ?? '/og-default.png';
  return {
    metadataBase: new URL(SITE),
    title: { default: title, template: `%s | ${NAME}` },
    description,
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: { title, description, url, siteName: NAME, images: [{ url: img }], type: 'website' },
    twitter: { card: 'summary_large_image', title, description, images: [img] },
  };
}
