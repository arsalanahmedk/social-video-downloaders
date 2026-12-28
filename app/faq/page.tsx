import type { Metadata } from 'next'
import Link from 'next/link'
import { NeurexNavbar } from '@/components/neurex/neurex-navbar'
import { Breadcrumbs, Byline } from '@/components/seo/answer-section'
import { pageJsonLd } from '@/lib/seo'
import { NeurexFooter } from '@/components/neurex/neurex-footer'
import { HelpCircle, ChevronRight, ShieldCheck, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Frequently Asked Questions (FAQ)',
  description: 'Find clear answers to common questions about downloading social media videos, quality formats, privacy, and mobile usage.',
  alternates: { canonical: '/faq' },
  openGraph: {
    title: 'Frequently Asked Questions (FAQ) | SocialVideoDownloader',
    description: 'Find clear answers to common questions about downloading social media videos, quality formats, privacy, and mobile usage.',
    url: '/faq',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'SocialVideoDownloader' }],
  },
}

const faqs = [
  {
    category: 'General Questions',
    items: [
      {
        q: 'What is SocialVideoDownloader?',
        a: 'SocialVideoDownloader is a free, permission-first web tool for saving publicly accessible social media — videos, Reels, Shorts, photos, and audio — from Instagram, TikTok, YouTube, Facebook, X, Pinterest, and more. It runs in your browser, needs no account or app, and only works on posts that are already public.'
      },
      {
        q: 'Is SocialVideoDownloader free?',
        a: 'Yes, it is free, with no subscription, credit card, or account required. Paste a public post link, choose an available format, and save the file to your phone, tablet, or computer. Ads support the service, which is how the core download stays free. Your own storage is the practical limit.'
      },
      {
        q: 'How do I download a video from a link?',
        a: 'Copy the link to a public post, paste it into the downloader on the homepage or the matching platform page, choose MP4 video, MP3 audio or the photo, and save the file. It works in any modern browser on iPhone, Android, Windows and Mac, with no account and nothing to install.'
      },
      {
        q: 'Which platforms does SocialVideoDownloader support?',
        a: 'Dedicated pages cover Instagram, TikTok, YouTube, Facebook, Pinterest, and X, plus Reels, Shorts, stories, photos, GIFs, thumbnails, and audio. Reddit, LinkedIn, and Snapchat pages exist with honest limits, because those platforms often block cloud servers. Threads downloads are currently unavailable. Only publicly accessible posts can ever be downloaded.'
      },
      {
        q: 'Do I need to install any app or browser extension?',
        a: 'No. SocialVideoDownloader is entirely browser-based, so there is nothing to install and no extension to trust with your accounts. It works in Safari on iPhone, Chrome on Android, and modern browsers on Windows, Mac, and Linux. Open the page, paste a public link, and download the file.'
      }
    ]
  },
  {
    category: 'Quality & Formats',
    items: [
      {
        q: 'What video quality can I download?',
        a: 'You get the highest resolution the platform itself serves for that post, up to 1080p Full HD for most social video. Social platforms do not serve Reels, Shorts or TikToks in 4K, so any site promising a 4K download is upscaling the same 1080p file.'
      },
      {
        q: 'Can I extract MP3 audio tracks?',
        a: 'Yes. Audio is extracted as MP3 at the highest bitrate the platform serves for that video, up to 320kbps. If the original upload had lower-quality audio, the MP3 matches the source — conversion cannot add detail that was never uploaded.'
      },
      {
        q: 'Are TikTok videos downloaded with or without watermarks?',
        a: 'When TikTok serves a clean public stream, the file arrives without the bouncing watermark its app adds. A watermark the creator burned into the video itself cannot be removed. TikTok also frequently blocks video requests from cloud servers, so downloads can fail; TikTok photo posts work through a proxy route.'
      }
    ]
  },
  {
    category: 'Privacy & Permissions',
    items: [
      {
        q: 'Can SocialVideoDownloader download from private accounts or private groups?',
        a: 'No. SocialVideoDownloader strictly operates on public content that any logged-out visitor can already see. It never bypasses passwords, paywalls, DRM, or private-account controls, and it never asks for your login. If a site promises private downloads, it is either lying or asking you to hand over your account.'
      },
      {
        q: 'Do you store copies of downloaded videos on your servers?',
        a: 'No. Downloads are streamed to your device and are not kept as a library on our servers. Like most websites, the service uses analytics and advertising cookies, which the privacy policy explains in plain language. Never paste private links or passwords into any downloader, including this one.'
      }
    ]
  },
  {
    category: 'Troubleshooting',
    items: [
      {
        q: 'Why did my URL fail to resolve?',
        a: 'Common causes are a private or deleted post, an incomplete link, or a platform block. Open the link in a private browser window: if the platform will not show it logged out, no legitimate tool can fetch it. Otherwise copy the link again from the original post and retry once.'
      },
      {
        q: 'Why do TikTok, Reddit and LinkedIn downloads sometimes fail?',
        a: 'These platforms often block datacenter IP addresses or keep video behind a login, so a public link can still fail to resolve. TikTok photos usually work, LinkedIn video mostly cannot be downloaded, and Reddit is hit-or-miss. When a platform refuses to serve the file, no legitimate tool can fetch it.'
      },
      {
        q: 'How do I download on iPhone or iPad (iOS)?',
        a: 'Open SocialVideoDownloader in Safari, paste the public link, and tap Download. Safari saves the file to the Files app; from there, use the share button and Save Video to move it into Photos and your camera roll. This extra Files step is normal on iPhone and is not an error.'
      }
    ]
  }
]

export default async function FAQPage({
  searchParams,
}: {
  searchParams: Promise<{ query?: string }>
}) {
  const { query } = await searchParams
  const q = (query || '').trim().toLowerCase()
  const visibleFaqs = q
    ? faqs
        .map((cat) => ({
          ...cat,
          items: cat.items.filter((item) =>
            q.split(/\s+/).some((w) => (item.q + ' ' + item.a).toLowerCase().includes(w))
          ),
        }))
        .filter((cat) => cat.items.length > 0)
    : faqs
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.flatMap((category) =>
      category.items.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a }
      }))
    )
  }

  return (
    <div className="min-h-screen bg-[#030712] font-sans antialiased text-slate-900 selection:bg-yellow-400 selection:text-black">
      {/* Plain server-rendered JSON-LD so crawlers see it in raw HTML;
          next/script injects via JS and is missing from the served markup. */}
      <script
        id="faq-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd({ slug: 'faq', name: 'Frequently Asked Questions', description: 'Clear answers about downloading public social media videos, quality formats, privacy, platform limits, and mobile usage on SocialVideoDownloader.', type: 'FAQPage', breadcrumb: [{ name: 'Home', path: '/' }, { name: 'Frequently Asked Questions', path: '/faq' }] })) }} />
      <NeurexNavbar />

      <main>
        <div className="bg-[#030712] px-4 sm:px-6 lg:px-8 pt-6">
          <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <Breadcrumbs dark items={[{ name: 'Home', path: '/' }, { name: 'Frequently Asked Questions', path: '/faq' }]} />
            <Byline dark />
          </div>
        </div>
        {/* Dark Hero Section */}
        <section className="relative bg-[#030712] text-white pt-16 pb-20 overflow-hidden border-b border-white/5">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] pointer-events-none opacity-40">
            <div className="absolute top-[-80px] left-1/4 w-[450px] h-[450px] rounded-full bg-blue-600/30 blur-[120px] animate-pulse-glow" />
          </div>

          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/20 animate-border-glow text-xs font-semibold text-blue-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <HelpCircle size={14} /> Knowledge Base &amp; FAQ
            </div>

            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white leading-tight">
              Frequently Asked Questions
            </h1>

            <p className="definition-lead text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Find clear answers to common questions about downloading social media videos, quality formats, privacy, and mobile usage.
            </p>

            <div className="pt-2">
              <a
                href="/#downloader"
                className="neurex-yellow-btn px-8 py-3.5 text-base inline-flex items-center gap-2 shadow-xl shadow-yellow-500/10"
              >
                Go to Downloader
                <ArrowRight size={17} className="text-black" />
              </a>
            </div>
          </div>
        </section>

        {/* Categorized FAQs Section */}
        <section className="bg-white py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto space-y-16">

            {/* Intro: how to use this page, and the honest limits */}
            <div className="bg-[#f8fafc] border border-slate-200/80 rounded-[32px] p-8 sm:p-12 shadow-sm space-y-5">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Before you ask: the limits that explain most failures
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Most questions about this site have the same root cause: a platform
                that restricts what a server-side tool can read. Only public posts
                can be downloaded — private accounts, private groups, and posts
                behind a login are out of reach for any legitimate tool, and this
                site never asks for your password. Beyond that, four platforms are
                unreliable from a cloud server: TikTok blocks video requests from
                cloud addresses (its photo posts work reliably, through a proxy);
                LinkedIn places most video behind a login wall; Reddit blocks cloud
                addresses; and Snapchat&apos;s servers time out frequently. If your
                link is from one of those platforms and it fails, the answer is
                usually the platform&apos;s restriction, not a mistake in your link.
              </p>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                The fastest check is to open the link in a private or incognito
                browser window without signing in. If the post plays there, it is
                public and should resolve. If it asks you to log in, it is
                login-walled and cannot be downloaded. If it plays in the private
                window but still fails here, copy the clean link — without tracking
                parameters — from the post&apos;s own page and try once more. The
                platform-specific guides explain each platform&apos;s quirks in
                detail; start with the{' '}
                <Link href="/guides" className="text-blue-600 font-semibold underline">
                  guides page
                </Link>
                .
              </p>
            </div>
            
            <form
              id="faq-search-form"
              name="faq-search-form"
              action="/faq"
              method="get"
              role="search"
              aria-label="Search frequently asked questions"
              {...{
                toolname: 'searchFAQ',
                tooldescription:
                  'Search the SocialVideoDownloader frequently asked questions and show matching answers.',
              }}
              className="flex max-w-xl items-stretch gap-2"
            >
              <label htmlFor="faq-search-query" className="sr-only">
                Search the frequently asked questions
              </label>
              <input
                id="faq-search-query"
                name="query"
                type="search"
                defaultValue={query || ''}
                autoComplete="off"
                {...{
                  toolparamdescription:
                    'Words to search in the FAQ, for example free, quality, watermark or legal',
                }}
                placeholder="Search answers"
                className="flex-1 rounded-full border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:outline-none"
              />
              <button type="submit" className="rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white">
                Search FAQ
              </button>
            </form>
            {q && (
              <p className="text-sm text-slate-600" role="status">
                {visibleFaqs.length
                  ? `Showing answers matching “${query}”. `
                  : `No answers match “${query}” yet. `}
                <Link href="/faq" className="font-semibold underline">Show all questions</Link>
              </p>
            )}

            {visibleFaqs.map((cat, idx) => (
              <div key={idx} className="space-y-6">
                <div className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                  <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                    {cat.category}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {cat.items.map((item, itemIdx) => (
                    <div
                      key={itemIdx}
                      className="bg-[#f8fafc] border border-slate-200/80 rounded-[28px] p-7 shadow-sm hover:shadow-md transition-shadow space-y-3"
                    >
                      <h3 className="text-lg font-bold text-slate-900">
                        {item.q}
                      </h3>
                      <p className="text-slate-600 text-sm leading-relaxed">
                        {item.a}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Bottom Call to Action Card */}
            <div className="rounded-[32px] bg-[#0E1B26] p-8 sm:p-12 text-center text-white space-y-6 shadow-2xl relative overflow-hidden mt-12">
              <div className="space-y-3 relative z-10">
                <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                  Still have questions or need assistance?
                </h3>
                <p className="text-slate-300 text-base max-w-xl mx-auto">
                  Check out our platform guides, how-it-works page, or start downloading right now.
                </p>
              </div>

              <div className="relative z-10 pt-2 flex flex-wrap justify-center gap-4">
                <Link
                  href="/contact"
                  className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-sm transition-colors"
                >
                  Contact Support
                </Link>
                <Link
                  href="/#downloader"
                  className="neurex-yellow-btn px-8 py-3 text-sm inline-flex items-center gap-2 shadow-xl"
                >
                  Try Downloader
                </Link>
              </div>
            </div>

          </div>
        </section>
      </main>

      <NeurexFooter />
    </div>
  )
}
