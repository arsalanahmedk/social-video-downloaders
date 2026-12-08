import type { Metadata } from 'next'
import Link from 'next/link'
import { NeurexNavbar } from '@/components/neurex/neurex-navbar'
import { NeurexHero } from '@/components/neurex/neurex-hero'
import { NeurexFooter } from '@/components/neurex/neurex-footer'

export const metadata: Metadata = {
  title: 'Free Social Media Video Downloader | MP4, MP3 & HD',
  description:
    'Download public Instagram Reels, TikTok videos, YouTube Shorts, Facebook videos, X clips, Reddit videos, photos, and audio in HD. Free, fast, no registration.',
  alternates: { canonical: '/' },
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#030712] font-sans antialiased text-slate-900 selection:bg-yellow-400 selection:text-black">
      {/* Sticky dark navbar — links to the separate pages */}
      <NeurexNavbar />

      <main>
        {/* Tool only: compact heading + the downloader */}
        <NeurexHero />

        {/* One short answer + links to the separate pages */}
        <section className="bg-white py-8 sm:py-10 px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto space-y-4">
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              A free social media video downloader saves public videos, photos, and audio
              from Instagram, TikTok, YouTube, Facebook, X, Pinterest, and more, as files
              on your own device. Only public posts can be downloaded, at the quality the
              platform serves — nothing is upscaled, stored, or re-encoded.
            </p>
            <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-blue-600">
              <Link href="/guides" className="hover:text-blue-700">
                Guides
              </Link>
              <Link href="/how-it-works" className="hover:text-blue-700">
                How it works
              </Link>
              <Link href="/supported-sites" className="hover:text-blue-700">
                Supported sites
              </Link>
              <Link href="/faq" className="hover:text-blue-700">
                FAQ
              </Link>
            </nav>
          </div>
        </section>
      </main>

      {/* Dark footer */}
      <NeurexFooter />
    </div>
  )
}
