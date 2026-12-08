'use client'

import * as React from 'react'
import { UniversalDownloader } from '@/components/downloader/universal-downloader'
import { Sparkles, ArrowRight, ShieldCheck } from 'lucide-react'

export function NeurexHero() {
  return (
    <section className="relative bg-[#030712] text-white pt-8 pb-10 sm:pt-12 sm:pb-14 overflow-hidden border-b border-white/5">
      {/* Background Ambient Radial Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[400px] pointer-events-none opacity-40">
        <div className="absolute top-[-100px] left-1/4 w-[500px] h-[500px] rounded-full bg-blue-600/30 blur-[130px]" />
        <div className="absolute top-[50px] right-1/4 w-[400px] h-[400px] rounded-full bg-indigo-500/20 blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Compact heading: small on mobile, tool immediately below */}
        <div className="space-y-4 animate-in fade-in duration-500">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-400/25 animate-border-glow text-xs font-semibold text-blue-300 shadow-lg shadow-blue-500/10">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <Sparkles size={13} className="text-yellow-400" />
            <span>Free tool · No sign-up</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.1]">
            Free social media video downloader
          </h1>

          <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed max-w-2xl">
            Paste a public post link, pick a format, and download. Free, with no
            account and no app install.
          </p>
        </div>

        {/* Live Universal Downloader Action Box */}
        <div
          id="downloader"
          className="mt-6 scroll-mt-28 animate-in fade-in duration-700"
        >
          <div className="bg-[#0b1329]/90 border border-blue-900/40 animate-border-glow rounded-3xl p-4 sm:p-8 shadow-2xl backdrop-blur-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Live Stream Extractor Engine
                </div>
                <span className="text-xs text-slate-400 hidden sm:inline">
                  MP4 • MP3 • HD where available
                </span>
              </div>
              <UniversalDownloader />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
