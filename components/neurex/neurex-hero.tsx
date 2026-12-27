'use client'

import * as React from 'react'
import { UniversalDownloader } from '@/components/downloader/universal-downloader'

export function NeurexHero() {
  return (
    <section className="v2-hero border-b border-[#D3DEE6]">
      <div className="v2-wrap pt-8 pb-12 sm:pt-12 sm:pb-16">
        {/* Index meta row */}
        <p className="v2-label v2-rise flex items-center justify-between gap-4">
          <span><b>Index 01</b> — Universal downloader</span>
          <span className="hidden sm:inline">MP4 · MP3 · Photo · HD where available</span>
        </p>

        {/* Asymmetric split: headline left, lede + facts right */}
        <div className="mt-6 sm:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <h1 id="free-social-media-video-downloader" className="v2-h1 v2-rise v2-d1 lg:col-span-8">
            Free social media{' '}<br />
            video <span className="v2-accent">downloader</span>
          </h1>
          <div className="v2-rise v2-d2 lg:col-span-4">
            <p className="v2-lede">
              Paste a public link to save clips, YouTube Shorts, Reels, photos or MP3 audio. Free, with no account and no app install.
            </p>
            <dl className="mt-6 hidden lg:block">
              <div className="v2-fact"><dt>Price</dt><dd>Free</dd></div>
              <div className="v2-fact"><dt>Sign-up</dt><dd>None</dd></div>
              <div className="v2-fact"><dt>Access</dt><dd>Open links only</dd></div>
            </dl>
          </div>
        </div>

        {/* Live Universal Downloader Action Box */}
        <div id="downloader" className="mt-8 sm:mt-12 scroll-mt-28 v2-rise v2-d3">
          <div className="v2-tool">
            <div className="flex items-center justify-between mb-4">
              <p className="v2-label flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#1450C8]" aria-hidden="true" />
                Paste a link to start
              </p>
              <span className="v2-label hidden sm:inline">No sign-up · No app install</span>
            </div>
            <UniversalDownloader />
          </div>
        </div>
      </div>
    </section>
  )
}
