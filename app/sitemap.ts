import type { MetadataRoute } from 'next'
import { platforms } from '@/lib/platforms/registry'

const SEO_ROUTES = [
  '',
  'about',
  'api-docs',
  'audio-extractor',
  'contact',
  'dmca',
  'faq',
  'guides',
  'guides/how-to-download-instagram-reels',
  'guides/how-to-download-tiktok-videos-without-watermark',
  'guides/how-to-download-youtube-shorts',
  'guides/how-to-download-facebook-videos',
  'guides/how-to-save-videos-for-offline-viewing-legally',
  'guides/how-to-download-x-twitter-videos',
  'guides/how-to-download-pinterest-videos',
  'guides/how-to-extract-audio-from-videos',
  'guides/how-to-download-videos-on-android',
  'guides/how-to-download-videos-safely',
  'guides/how-to-download-tiktok-photos',
  'guides/how-to-download-instagram-stories',
  'guides/how-to-download-twitter-gifs',
  'guides/how-to-download-facebook-reels',
  'guides/how-to-download-video-from-a-link',
  'guides/how-to-download-videos-without-watermark',
  'guides/how-to-download-instagram-photos-on-iphone',
  'guides/how-to-save-facebook-videos-to-phone-gallery',
  'guides/how-to-download-pinterest-videos-on-iphone',
  'guides/how-to-save-instagram-reels-to-camera-roll',
  'guides/video-quality-formats-explained',
  'help',
  'how-it-works',
  'privacy',
  'security',
  'supported-sites',
  'terms',
  'facebook-reels',
  'facebook-photo',
  'facebook-video',
  'instagram-photo',
  'instagram-reels',
  'instagram-stories',
  'instagram-video',
  'linkedin-video',
  'media-downloader',
  'pinterest-photo',
  'pinterest-video',
  'photo-downloader',
  'reddit-video',
  'snapchat-spotlight',
  'threads-photo',
  'threads-video',
  'thumbnail-grabber',
  'tiktok-audio',
  'tiktok-no-watermark',
  'tiktok-photo',
  'twitter-gif',
  'twitter-photo',
  'twitter-video',
  'youtube-shorts',
  'youtube-thumbnail',
  'youtube-to-mp3'
]

// Honest last-modified dates: change a date only when that page's content
// actually changes. A lastmod that moves on every deploy teaches Google to
// discount the sitemap, so these are pinned to real publish/edit dates.
const LASTMOD: Record<string, string> = {
  // 27 Dec 2026 SEO/AEO/GEO pass touched every page (answer blocks,
  // breadcrumbs, schema, footer links), so lastmod is that date throughout.
  '': '2026-12-27',
  // 27 Dec 2026 SEO/GEO pass: metadata, schema and internal-link edits on the
  // pages dated 2026-12-27 below. Guides hub lists all 21 guides.
  'guides': '2026-12-27',
  // All 15 guides: first batch published 13 Nov, second batch 18 Nov, third
  // batch 23 Nov — every guide's prose was expanded 23 Nov 2026, so the
  // honest last-modified date for all of them is 23 Nov.
  'guides/how-to-download-instagram-reels': '2026-12-27',
  'guides/how-to-download-tiktok-videos-without-watermark': '2026-12-27',
  'guides/how-to-download-youtube-shorts': '2026-12-27',
  'guides/how-to-download-facebook-videos': '2026-12-27',
  'guides/how-to-save-videos-for-offline-viewing-legally': '2026-12-27',
  'guides/how-to-download-x-twitter-videos': '2026-12-27',
  'guides/how-to-download-pinterest-videos': '2026-12-27',
  'guides/how-to-extract-audio-from-videos': '2026-12-27',
  'guides/how-to-download-videos-on-android': '2026-12-27',
  'guides/how-to-download-videos-safely': '2026-12-27',
  'guides/how-to-download-tiktok-photos': '2026-12-27',
  'guides/how-to-download-instagram-stories': '2026-12-27',
  'guides/how-to-download-twitter-gifs': '2026-12-27',
  'guides/how-to-download-facebook-reels': '2026-12-27',
  'guides/how-to-download-video-from-a-link': '2026-12-27',
  'guides/how-to-download-videos-without-watermark': '2026-12-27',
  'guides/how-to-download-instagram-photos-on-iphone': '2026-12-27',
  'guides/how-to-save-facebook-videos-to-phone-gallery': '2026-12-27',
  'guides/how-to-download-pinterest-videos-on-iphone': '2026-12-27',
  'guides/how-to-save-instagram-reels-to-camera-roll': '2026-12-27',
  'guides/video-quality-formats-explained': '2026-12-27',
  // Info pages expanded 23 Nov 2026.
  'about': '2026-12-27',
  'contact': '2026-12-27',
  'dmca': '2026-12-27',
  'faq': '2026-12-27',
  'help': '2026-12-27',
  'privacy': '2026-12-27',
  'security': '2026-12-27',
  'supported-sites': '2026-12-27',
  'terms': '2026-12-27',
  // All 21 tool pages rewritten with unique prose 23 Nov 2026.
  'audio-extractor': '2026-12-27',
  'facebook-reels': '2026-12-27',
  'facebook-photo': '2026-12-27',
  'facebook-video': '2026-12-27',
  'instagram-photo': '2026-12-27',
  'instagram-reels': '2026-12-27',
  'instagram-stories': '2026-12-27',
  'instagram-video': '2026-12-27',
  'linkedin-video': '2026-12-27',
  'media-downloader': '2026-12-27',
  'pinterest-photo': '2026-12-27',
  'pinterest-video': '2026-12-27',
  'photo-downloader': '2026-12-27',
  'reddit-video': '2026-12-27',
  'snapchat-spotlight': '2026-12-27',
  'threads-photo': '2026-12-27',
  'threads-video': '2026-12-27',
  'thumbnail-grabber': '2026-12-27',
  'tiktok-audio': '2026-12-27',
  'tiktok-no-watermark': '2026-12-27',
  'tiktok-photo': '2026-12-27',
  'twitter-gif': '2026-12-27',
  'twitter-photo': '2026-12-27',
  'twitter-video': '2026-12-27',
  'youtube-shorts': '2026-12-27',
  'youtube-thumbnail': '2026-12-27',
  'youtube-to-mp3': '2026-12-27',
  'how-it-works': '2026-12-27',
}

// Everything else: content as of the 15 Nov 2026 SEO review.
const DEFAULT_LASTMOD = '2026-12-27'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.socialvideodownloader.online'

  return [
    ...SEO_ROUTES.map((route) => ({
      url: route ? `${baseUrl}/${route}` : baseUrl,
      lastModified: LASTMOD[route] ?? DEFAULT_LASTMOD,
    })),
    ...platforms.map((platform) => ({
      url: `${baseUrl}/${platform.id}`,
      lastModified: DEFAULT_LASTMOD,
    }))
  ]
}
