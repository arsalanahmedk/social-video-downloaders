import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact the SocialVideoDownloader team for help with downloads, quality, privacy, or takedown requests.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact Us | SocialVideoDownloader',
    description:
      'Contact the SocialVideoDownloader team for help with downloads, quality, privacy, or takedown requests.',
    url: '/contact',
    images: [{ url: '/icon.svg', width: 512, height: 512, alt: 'SocialVideoDownloader' }],
  },
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
