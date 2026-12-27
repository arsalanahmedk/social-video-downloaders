import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact SocialVideoDownloader | Support & Copyright',
  description:
    'Contact SocialVideoDownloader for help with a failed download, quality questions, privacy concerns or a copyright takedown request. We reply by email.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact Us | SocialVideoDownloader',
    description:
      'Contact SocialVideoDownloader for help with a failed download, quality questions, privacy concerns or a copyright takedown request. We reply by email.',
    url: '/contact',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'SocialVideoDownloader' }],
  },
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
