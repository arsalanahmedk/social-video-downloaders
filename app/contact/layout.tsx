import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact SocialVideoDownloader for help with a failed download, quality questions, privacy concerns or a copyright takedown request. We reply by email.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact Us | SocialVideoDownloader',
    description:
      'Contact SocialVideoDownloader for help with a failed download, quality questions, privacy concerns or a copyright takedown request. We reply by email.',
    url: '/contact',
    images: [{ url: '/icon.svg', width: 512, height: 512, alt: 'SocialVideoDownloader' }],
  },
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
