import type { Metadata } from 'next'
import Link from 'next/link'
import { NeurexNavbar } from '@/components/neurex/neurex-navbar'
import { Breadcrumbs, Byline } from '@/components/seo/answer-section'
import { pageJsonLd } from '@/lib/seo'
import { NeurexFooter } from '@/components/neurex/neurex-footer'
import { BookOpen, ArrowRight } from 'lucide-react'
import { GUIDE_LINKS } from './guide-layout'

export const metadata: Metadata = {
  title: 'Video Download Guides for Every Platform',
  description:
    'Step-by-step guides to downloading public Instagram Reels, TikTok, YouTube Shorts, Facebook and Pinterest videos — on iPhone, Android and desktop, legally.',
  alternates: { canonical: '/guides' },
  openGraph: {
    url: '/guides',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'SocialVideoDownloader' }],
  },
}

const GUIDE_DESCRIPTIONS: Record<string, string> = {
  'how-to-download-instagram-reels':
    'Copy the Reel link, paste it into the downloader, and save the MP4 on iPhone, Android or desktop — plus what to do when a Reel will not download.',
  'how-to-download-tiktok-videos-without-watermark':
    'Save the clean original file TikTok streams to viewers, instead of the watermarked copy from TikTok’s own save button. Includes the rules on reposting.',
  'how-to-download-youtube-shorts':
    'Save a public Short as MP4 or MP3, when YouTube Premium is the better option, and why re-uploading someone else’s Short gets channels strikes.',
  'how-to-download-facebook-videos':
    'Download a public Facebook video or Reel as an MP4 — and why private groups, friends-only videos and stories cannot, and should not, be downloaded.',
  'how-to-save-videos-for-offline-viewing-legally':
    'What you may save, what you must not, fair use in plain language, and how to credit a creator properly. Read this one first if you plan to repost.',
  'how-to-download-x-twitter-videos':
    'Save a public X video or GIF as an MP4 on phone or desktop — plus protected accounts, deleted posts, and why a live broadcast cannot be downloaded yet.',
  'how-to-download-pinterest-videos':
    'Save a public video Pin as an MP4, how idea Pins differ from ordinary video Pins, and why private boards and removed Pins cannot be downloaded.',
  'how-to-extract-audio-from-videos':
    'Save just the sound from a public video as an MP3 — smaller files, bitrate explained, and what to do with lectures, podcasts and ringtones.',
  'how-to-download-videos-on-android':
    'Download public videos on Android with Chrome and no app install: copy the link, save to Downloads, find the file, and keep your storage under control.',
  'how-to-download-videos-safely':
    'Spot fake download buttons and pop-ups, why never to install random downloader apps, and how to check a file before you open it.',
  'how-to-download-tiktok-photos':
    'Save every image from a public TikTok photo post or carousel as a JPG — photo posts download far more reliably than TikTok videos, and this guide explains why.',
  'how-to-download-instagram-stories':
    'Save a public story or highlight before the 24-hour window closes: copy the story link, pick the frames, and keep them organised — plus the privacy rules.',
  'how-to-download-twitter-gifs':
    'Every GIF on X is secretly a silent MP4. Save it from any public post, and convert it back into a real GIF file when you actually need one.',
  'how-to-download-facebook-reels':
    'Save a public Facebook Reel as an MP4, including fb.watch links and the private-group limits — plus music, reposting, and quality choices.',
  'how-to-download-video-from-a-link':
    'The universal method: copy any public video link, paste it into the downloader, and save the MP4 or MP3 — plus how to tell a real link from a tracking link.',
  'how-to-download-videos-without-watermark':
    'When a clean original file exists and when it does not: platform overlays versus watermarks creators burn in, explained honestly for every platform.',
  'how-to-download-instagram-photos-on-iphone':
    'Save a public Instagram photo or carousel on iPhone with Safari and no app: copy the post link, download the full-size JPG, and find it in Files or Photos.',
  'how-to-save-facebook-videos-to-phone-gallery':
    'Get a public Facebook video into your Android gallery or iPhone Photos app, step by step, including fb.watch links and where the file actually lands.',
  'how-to-download-pinterest-videos-on-iphone':
    'Download a public Pinterest video Pin on iPhone with Safari: copy the pin.it link, save the MP4, and move it from Files into your Photos library.',
  'how-to-save-instagram-reels-to-camera-roll':
    'Save a public Instagram Reel straight to your iPhone camera roll or Android gallery, without the watermark Instagram adds to its own downloads.',
  'video-quality-formats-explained':
    'What 1080p, 720p, MP4, MP3 and bitrate really mean, how big each download will be, and which quality to pick for watching, editing, or archiving.',
}

const POPULAR_TOOLS = [
  { href: '/pinterest-video', label: 'Pinterest Video Downloader' },
  { href: '/instagram-reels', label: 'Instagram Reels Downloader' },
  { href: '/tiktok-no-watermark', label: 'TikTok Downloader Without Watermark' },
  { href: '/facebook-video', label: 'Facebook Video Downloader' },
  { href: '/youtube-shorts', label: 'YouTube Shorts Downloader' },
  { href: '/photo-downloader', label: 'Photo Downloader' },
  { href: '/media-downloader', label: 'Media Downloader (any link)' },
  { href: '/audio-extractor', label: 'Audio Extractor (video to MP3)' },
]

export default function GuidesIndexPage() {
  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Video Download Guides',
    itemListElement: GUIDE_LINKS.map((g, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: g.title,
      url: `https://www.socialvideodownloader.online/guides/${g.slug}`,
    })),
  }
  return (
    <div className="min-h-screen bg-[#030712] font-sans antialiased text-slate-900 selection:bg-yellow-400 selection:text-black">
      <script
        id="guides-itemlist-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd({ slug: 'guides', name: 'Video Download Guides', description: 'Step-by-step guides for downloading public Instagram Reels, TikTok videos, YouTube Shorts, Facebook videos, Pinterest pins, and more, on phone and desktop.', type: 'CollectionPage', breadcrumb: [{ name: 'Home', path: '/' }, { name: 'Video Download Guides', path: '/guides' }] })) }} />
      <NeurexNavbar />
      <main>
        <div className="bg-[#030712] px-4 sm:px-6 lg:px-8 pt-6">
          <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <Breadcrumbs dark items={[{ name: 'Home', path: '/' }, { name: 'Video Download Guides', path: '/guides' }]} />
            <Byline dark />
          </div>
        </div>
        <section className="relative bg-[#030712] text-white pt-16 pb-20 overflow-hidden border-b border-white/5">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] pointer-events-none opacity-40">
            <div className="absolute top-[-80px] left-1/4 w-[450px] h-[450px] rounded-full bg-blue-600/30 blur-[120px]" />
          </div>
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/20 text-xs font-semibold text-blue-300">
              <BookOpen size={14} /> Step-by-step guides
            </div>
            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-tight">
              Guides
            </h1>
            <p className="definition-lead text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
              How to download public videos from each platform — and how to do it legally.
              Every guide covers phone and desktop, the mistakes that stop downloads working,
              and the rules on crediting creators.
            </p>
          </div>
        </section>

        <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto grid grid-cols-1 gap-6">
            {GUIDE_LINKS.map((g, i) => (
              <Link
                key={g.slug}
                href={`/guides/${g.slug}`}
                className="group bg-[#f8fafc] border border-slate-200/80 rounded-[28px] p-7 sm:p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all flex items-start gap-5"
              >
                <span className="flex-shrink-0 w-12 h-12 rounded-2xl bg-blue-600/10 text-blue-600 flex items-center justify-center font-extrabold text-lg">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span>
                  <span className="block text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {g.title}
                  </span>
                  <span className="block text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
                    {GUIDE_DESCRIPTIONS[g.slug]}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 mt-3">
                    Read the guide <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </span>
              </Link>
            ))}
          </div>

          <div className="max-w-4xl mx-auto mt-12">
            <h2 className="text-xl font-bold text-slate-900 text-center">Popular download tools</h2>
            <p className="text-slate-600 text-sm text-center mt-2">
              Already know the platform? Go straight to the tool instead of reading a guide.
            </p>
            <div className="flex flex-wrap justify-center gap-2 mt-5">
              {POPULAR_TOOLS.map((t) => (
                <Link
                  key={t.href}
                  href={t.href}
                  className="px-4 py-2 rounded-full bg-[#f8fafc] border border-slate-200 text-sm font-semibold text-slate-700 hover:text-blue-600 hover:border-blue-300 transition-colors"
                >
                  {t.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="max-w-4xl mx-auto mt-12 text-center">
            <p className="text-slate-500 text-sm">
              Prefer to just download?{' '}
              <a href="/#downloader" className="text-blue-600 font-semibold underline">
                Paste a public link into the downloader
              </a>
              .
            </p>
          </div>
        </section>
      </main>
      <NeurexFooter />
    </div>
  )
}
