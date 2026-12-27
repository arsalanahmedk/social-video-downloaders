import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'Service Status | SocialVideoDownloader',
  description: 'Live operational status of SocialVideoDownloader platform resolvers.',
  alternates: { canonical: '/status' },
  robots: { index: false, follow: true },
}

export default function StatusLayout({ children }: { children: ReactNode }) {
  return children
}
