'use client'

import * as React from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { platforms } from '@/lib/platforms/registry'

export function NeurexFooter() {
  return (
    <footer className="v2-foot relative bg-[#E9EFF3] text-[#43586A] border-t border-[#D3DEE6] pt-20 pb-14 overflow-hidden">

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Main Footer Grid with animated entrance */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12"
        >
          
          {/* Brand info */}
          <div className="lg:col-span-2 space-y-6">
            <Link href="/" className="inline-flex items-center gap-3.5 group">
              <span className="font-mono text-sm font-bold text-white bg-[#1450C8] rounded-lg px-2.5 py-2">SVD</span>
              <span className="font-extrabold text-2xl tracking-tight text-[#0E1B26] group-hover:text-[#1450C8] transition-colors">
                SocialVideo<span className="text-[#1450C8]">Downloader</span>
              </span>
            </Link>

            <p className="text-[15px] text-[#43586A] max-w-md leading-relaxed font-normal">
              Fast, ethical, and permission-first public media extractor for creators, researchers, and editors worldwide.
            </p>

            {/* Privacy trust pill with live ping animation */}
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#E3EBFB] border border-[#B9CCF2] text-xs font-semibold text-[#0E3FA3]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1450C8] opacity-60" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#1450C8]" />
              </span>
              <span>Public posts only · No server storage of downloads</span>
            </div>
          </div>

          {/* Column 1: Navigation */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#1450C8]" />
              <h3 id="footer-navigation" className="text-sm font-bold uppercase tracking-wider text-[#0E1B26]">
                Navigation
              </h3>
            </div>
            
            <ul className="space-y-1.5">
              {[
                { label: 'Home', href: '/' },
                { label: 'How It Works', href: '/how-it-works' },
                { label: 'Guides', href: '/guides' },
                { label: 'Supported Sites', href: '/supported-sites' },
                { label: 'FAQ & Help', href: '/faq' },
                { label: 'About', href: '/about' },
              ].map((nav, i) => {
                return (
                  <li key={nav.href}>
                    <Link
                      href={nav.href}
                      className="group flex items-center gap-3 px-3 py-2.5 -mx-3 rounded-xl border border-transparent hover:border-[#C9D6DF] hover:bg-white/70 transition-all duration-300"
                    >
                      <span className="font-mono text-[11px] font-semibold text-[#1450C8] w-7 flex-none">{String(i + 1).padStart(2, '0')}</span>
                      <span className="text-[15px] font-medium text-[#43586A] group-hover:text-[#0E1B26] group-hover:translate-x-1 transition-all duration-200">
                        {nav.label}
                      </span>
                      <ArrowUpRight
                        className="w-4 h-4 ml-auto text-[#7A8FA0] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-[#1450C8] transition-all duration-300"
                      />
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Column 2: Extractors */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#1450C8]" />
              <h3 id="footer-extractors" className="text-sm font-bold uppercase tracking-wider text-[#0E1B26]">
                Extractors
              </h3>
            </div>

            <ul className="space-y-1.5">
              {platforms.slice(0, 5).map((p, i) => {
                return (
                  <li key={p.id}>
                    <Link
                      href={`/${p.id}`}
                      className="group flex items-center gap-3 px-3 py-2.5 -mx-3 rounded-xl border border-transparent hover:border-[#C9D6DF] hover:bg-white/70 transition-all duration-300"
                    >
                      <span className="font-mono text-[11px] font-semibold text-[#1450C8] w-7 flex-none uppercase">{p.name.slice(0, 2)}</span>
                      <span className="text-[15px] font-medium text-[#43586A] group-hover:text-[#0E1B26] group-hover:translate-x-1 transition-all duration-200">
                        {p.name} Downloader
                      </span>
                      <ArrowUpRight
                        className="w-4 h-4 ml-auto text-[#7A8FA0] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-[#1450C8] transition-all duration-300"
                      />
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Column 3: More Formats */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#1450C8]" />
              <h3 id="footer-more-formats" className="text-sm font-bold uppercase tracking-wider text-[#0E1B26]">
                More Formats
              </h3>
            </div>

            <ul className="space-y-1.5">
              {platforms.slice(5, 10).map((p, i) => {
                return (
                  <li key={p.id}>
                    <Link
                      href={`/${p.id}`}
                      className="group flex items-center gap-3 px-3 py-2.5 -mx-3 rounded-xl border border-transparent hover:border-[#C9D6DF] hover:bg-white/70 transition-all duration-300"
                    >
                      <span className="font-mono text-[11px] font-semibold text-[#1450C8] w-7 flex-none uppercase">{p.name.slice(0, 2)}</span>
                      <span className="text-[15px] font-medium text-[#43586A] group-hover:text-[#0E1B26] group-hover:translate-x-1 transition-all duration-200">
                        {p.name} Downloader
                      </span>
                      <ArrowUpRight
                        className="w-4 h-4 ml-auto text-[#7A8FA0] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-[#1450C8] transition-all duration-300"
                      />
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>

        </div>

        <nav aria-label="Popular download tools" className="border-t border-[#C9D6DF] pt-8">
          <h3 id="footer-popular-tools" className="text-sm font-bold uppercase tracking-wider text-[#0E1B26]">Popular tools</h3>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-medium">
            {[
              ['Instagram Reels', '/instagram-reels'],
              ['Instagram Photo', '/instagram-photo'],
              ['TikTok No Watermark', '/tiktok-no-watermark'],
              ['TikTok Photo', '/tiktok-photo'],
              ['YouTube Shorts', '/youtube-shorts'],
              ['YouTube to MP3', '/youtube-to-mp3'],
              ['Facebook Video', '/facebook-video'],
              ['Pinterest Video', '/pinterest-video'],
              ['Pinterest Photo', '/pinterest-photo'],
              ['X Video', '/twitter-video'],
              ['Photo Downloader', '/photo-downloader'],
              ['Media Downloader', '/media-downloader'],
              ['Audio Extractor', '/audio-extractor'],
              ['Thumbnail Grabber', '/thumbnail-grabber'],
              ['Instagram Video', '/instagram-video'],
              ['Instagram Stories', '/instagram-stories'],
              ['Facebook Reels', '/facebook-reels'],
              ['Facebook Photo', '/facebook-photo'],
              ['X Photo', '/twitter-photo'],
              ['X GIF', '/twitter-gif'],
              ['TikTok Audio', '/tiktok-audio'],
              ['YouTube Thumbnail', '/youtube-thumbnail'],
              ['Reddit Video', '/reddit-video'],
              ['LinkedIn Video', '/linkedin-video'],
              ['Snapchat Spotlight', '/snapchat-spotlight'],
              ['Threads Video', '/threads-video'],
              ['Threads Photo', '/threads-photo'],
            ].map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="hover:text-[#0E1B26] underline-offset-2 hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Help and legal" className="flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-medium">
          {[
            ['Help Center', '/help'],
            ['DMCA & Copyright', '/dmca'],
            ['Security', '/security'],
            ['API Documentation', '/api-docs'],
            ['All Guides', '/guides'],
            ['Supported Sites', '/supported-sites'],
          ].map(([label, href]) => (
            <Link key={href} href={href} className="hover:text-[#0E1B26] underline-offset-2 hover:underline">
              {label}
            </Link>
          ))}
        </nav>

        <div className="v2-wordmark" aria-hidden="true">SocialVideoDownloader</div>

        {/* Legal Disclaimer & Copyright Bottom Bar */}
        <div className="pt-8 border-t border-[#C9D6DF] flex flex-col sm:flex-row items-center justify-between gap-6 text-sm text-[#43586A]">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} SocialVideoDownloader. All trademarks and logos belong to their respective owners.
          </p>
          <div className="flex items-center gap-8 font-medium">
            <Link
              href="/terms"
              className="hover:text-[#0E1B26] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#1450C8] hover:after:w-full after:transition-all after:duration-300"
            >
              Terms &amp; Fair Use
            </Link>
            <Link
              href="/privacy"
              className="hover:text-[#0E1B26] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#1450C8] hover:after:w-full after:transition-all after:duration-300"
            >
              Privacy Policy
            </Link>
            <Link
              href="/about"
              className="hover:text-[#0E1B26] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#1450C8] hover:after:w-full after:transition-all after:duration-300"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="hover:text-[#0E1B26] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#1450C8] hover:after:w-full after:transition-all after:duration-300"
            >
              Contact
            </Link>
          </div>
        </div>

      </div>
    </footer>
  )
}


