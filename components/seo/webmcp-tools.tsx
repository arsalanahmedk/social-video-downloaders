'use client'

import * as React from 'react'

const PLATFORMS = [
  { name: 'Instagram', path: '/instagram-reels', saves: 'Reels, photos, stories' },
  { name: 'TikTok', path: '/tiktok-no-watermark', saves: 'Clips without watermark, photos, audio' },
  { name: 'YouTube Shorts', path: '/youtube-shorts', saves: 'Shorts as MP4, MP3 audio' },
  { name: 'Facebook', path: '/facebook-video', saves: 'Watch clips, Reels, photos' },
  { name: 'X / Twitter', path: '/twitter-video', saves: 'Clips, GIFs as MP4, photos' },
  { name: 'Pinterest', path: '/pinterest-video', saves: 'Video pins, full-size pin images' },
  { name: 'Reddit', path: '/reddit-video', saves: 'Clips with sound, galleries' },
  { name: 'Photo downloader', path: '/photo-downloader', saves: 'Public photos at source size' },
  { name: 'YouTube to MP3', path: '/youtube-to-mp3', saves: 'Audio as MP3 where offered' },
]

const FAQ = [
  { q: 'Is this social media video downloader free?', a: 'Yes, free in the browser with no registration or app install. Ads support the service.' },
  { q: 'Which platforms can I download from?', a: 'Instagram, TikTok, YouTube Shorts, Facebook, X, Pinterest, Reddit and more. Public links only.' },
  { q: 'What quality will my download be?', a: 'The quality the platform serves, up to HD where the source provides it. Nothing is upscaled.' },
  { q: 'Can I save audio or photos instead of video?', a: 'Yes, MP3 and photo options appear where the platform offers them.' },
  { q: 'Do I need an account or an app?', a: 'No. It runs in the browser on Android, iPhone, Windows and Mac.' },
  { q: 'Is it legal to download public videos?', a: 'Personal offline viewing is usually fine; reposting or selling others work can break copyright rules.' },
]

// WebMCP imperative tools (guarded): real, read-only helpers for agents.
// Unsupported browsers simply skip registration; the page works normally.
export function WebMcpTools() {
  React.useEffect(() => {
    try {
      const mc = (navigator as any).modelContext
      if (!mc || typeof mc.registerTool !== 'function') return
      const base = 'https://www.socialvideodownloader.online'
      mc.registerTool({
        name: 'listTools',
        description: 'List the free downloader tools on SocialVideoDownloader with their URLs and what each saves. Public links only.',
        inputSchema: { type: 'object', properties: {} },
        execute: async () => ({ tools: PLATFORMS.map((p) => ({ ...p, url: base + p.path })) }),
      })
      mc.registerTool({
        name: 'findPlatform',
        description: 'Find the right downloader page for a platform name such as Instagram, TikTok, YouTube, Facebook, Pinterest or X.',
        inputSchema: {
          type: 'object',
          properties: { platform: { type: 'string', description: 'Platform name, for example TikTok or Pinterest' } },
          required: ['platform'],
        },
        execute: async ({ platform }: { platform: string }) => {
          const q = String(platform || '').toLowerCase()
          const hit = PLATFORMS.find((p) => p.name.toLowerCase().includes(q) || q.includes(p.name.toLowerCase().split(' ')[0]))
          return hit ? { ...hit, url: base + hit.path } : { error: 'No matching platform page', tools: PLATFORMS.map((p) => p.name) }
        },
      })
      mc.registerTool({
        name: 'searchFAQ',
        description: 'Search the SocialVideoDownloader frequently asked questions about price, platforms, quality, formats, accounts and legality.',
        inputSchema: {
          type: 'object',
          properties: { query: { type: 'string', description: 'Words to search in the FAQ, for example free, quality or legal' } },
          required: ['query'],
        },
        execute: async ({ query }: { query: string }) => {
          const words = String(query || '').toLowerCase().split(/\W+/).filter(Boolean)
          const hits = FAQ.filter((f) => words.some((w) => (f.q + ' ' + f.a).toLowerCase().includes(w)))
          return { results: (hits.length ? hits : FAQ).map((f) => ({ ...f, url: base + '/#quick-answers' })) }
        },
      })
    } catch {
      // WebMCP is experimental; never break the page for it.
    }
  }, [])
  return null
}
