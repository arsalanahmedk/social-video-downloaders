import type { ReactNode } from 'react'
import Link from 'next/link'
import { NeurexNavbar } from '@/components/neurex/neurex-navbar'
import { NeurexFooter } from '@/components/neurex/neurex-footer'
import { ArrowRight, BookOpen, ShieldCheck } from 'lucide-react'
import { Breadcrumbs } from '@/components/seo/answer-section'
import { FOUNDER_NAME } from '@/lib/seo'

export const GUIDE_LINKS = [
  { slug: 'how-to-download-instagram-reels', title: 'How to Download Instagram Reels Without an App' },
  { slug: 'how-to-download-tiktok-videos-without-watermark', title: 'How to Download TikTok Videos Without Watermark' },
  { slug: 'how-to-download-youtube-shorts', title: 'How to Download YouTube Shorts' },
  { slug: 'how-to-download-facebook-videos', title: 'How to Download Facebook Videos' },
  { slug: 'how-to-save-videos-for-offline-viewing-legally', title: 'How to Save Videos for Offline Viewing Legally' },
  { slug: 'how-to-download-x-twitter-videos', title: 'How to Download X (Twitter) Videos' },
  { slug: 'how-to-download-pinterest-videos', title: 'How to Download Pinterest Videos' },
  { slug: 'how-to-extract-audio-from-videos', title: 'How to Extract Audio from Videos (MP3)' },
  { slug: 'how-to-download-videos-on-android', title: 'How to Download Videos on Android' },
  { slug: 'how-to-download-videos-safely', title: 'How to Download Videos Safely' },
  { slug: 'how-to-download-tiktok-photos', title: 'How to Download TikTok Photo Posts' },
  { slug: 'how-to-download-instagram-stories', title: 'How to Download Instagram Stories' },
  { slug: 'how-to-download-twitter-gifs', title: 'How to Download X (Twitter) GIFs' },
  { slug: 'how-to-download-facebook-reels', title: 'How to Download Facebook Reels' },
  { slug: 'video-quality-formats-explained', title: 'Video Quality and Formats Explained' },
  { slug: 'how-to-download-video-from-a-link', title: 'How to Download a Video From a Link' },
  { slug: 'how-to-download-videos-without-watermark', title: 'How to Download Videos Without Watermark' },
  { slug: 'how-to-download-instagram-photos-on-iphone', title: 'How to Download Instagram Photos on iPhone' },
  { slug: 'how-to-save-facebook-videos-to-phone-gallery', title: 'How to Save Facebook Videos to Your Phone Gallery' },
  { slug: 'how-to-download-pinterest-videos-on-iphone', title: 'How to Download Pinterest Videos on iPhone' },
  { slug: 'how-to-save-instagram-reels-to-camera-roll', title: 'How to Save Instagram Reels to Your Camera Roll' },
]

// Publish / last-edit dates per guide, matching the sitemap's honest lastmod.
// First batch published 13 Nov 2026, second batch 18 Nov 2026, third batch
// 23 Nov 2026. All guides' prose was expanded 23 Nov 2026, so modified is
// 2026-11-23 for every guide.
export const GUIDE_DATES: Record<string, { published: string; modified: string }> = {
  'how-to-download-instagram-reels': { published: '2026-11-13', modified: '2026-12-27' },
  'how-to-download-tiktok-videos-without-watermark': { published: '2026-11-13', modified: '2026-12-27' },
  'how-to-download-youtube-shorts': { published: '2026-11-13', modified: '2026-12-27' },
  'how-to-download-facebook-videos': { published: '2026-11-13', modified: '2026-12-27' },
  'how-to-save-videos-for-offline-viewing-legally': { published: '2026-11-13', modified: '2026-12-27' },
  'how-to-download-x-twitter-videos': { published: '2026-11-18', modified: '2026-12-27' },
  'how-to-download-pinterest-videos': { published: '2026-11-18', modified: '2026-12-27' },
  'how-to-extract-audio-from-videos': { published: '2026-11-18', modified: '2026-12-27' },
  'how-to-download-videos-on-android': { published: '2026-11-18', modified: '2026-12-27' },
  'how-to-download-videos-safely': { published: '2026-11-18', modified: '2026-12-27' },
  // Third batch, published 23 Nov 2026.
  'how-to-download-tiktok-photos': { published: '2026-11-23', modified: '2026-12-27' },
  'how-to-download-instagram-stories': { published: '2026-11-23', modified: '2026-12-27' },
  'how-to-download-twitter-gifs': { published: '2026-11-23', modified: '2026-12-27' },
  'how-to-download-facebook-reels': { published: '2026-11-23', modified: '2026-12-27' },
  'video-quality-formats-explained': { published: '2026-11-23', modified: '2026-12-27' },
  // Fourth batch, published 2 Dec 2026.
  'how-to-download-video-from-a-link': { published: '2026-12-02', modified: '2026-12-27' },
  'how-to-download-videos-without-watermark': { published: '2026-12-02', modified: '2026-12-27' },
  // Fifth batch, published 3 Dec 2026.
  'how-to-download-instagram-photos-on-iphone': { published: '2026-12-03', modified: '2026-12-27' },
  'how-to-save-facebook-videos-to-phone-gallery': { published: '2026-12-03', modified: '2026-12-27' },
  'how-to-download-pinterest-videos-on-iphone': { published: '2026-12-03', modified: '2026-12-27' },
  'how-to-save-instagram-reels-to-camera-roll': { published: '2026-12-03', modified: '2026-12-27' },
}

// Dedicated tool page for each guide, so guide readers can jump straight to
// the matching downloader instead of only to the homepage tool.
const GUIDE_TOOLS: Record<string, { href: string; label: string }> = {
  'how-to-download-instagram-reels': { href: '/instagram-reels', label: 'Instagram Reels Downloader' },
  'how-to-download-tiktok-videos-without-watermark': { href: '/tiktok-no-watermark', label: 'TikTok No Watermark Downloader' },
  'how-to-download-youtube-shorts': { href: '/youtube-shorts', label: 'YouTube Shorts Downloader' },
  'how-to-download-facebook-videos': { href: '/facebook-video', label: 'Facebook Video Downloader' },
  'how-to-download-x-twitter-videos': { href: '/twitter-video', label: 'X (Twitter) Video Downloader' },
  'how-to-download-pinterest-videos': { href: '/pinterest-video', label: 'Pinterest Video Downloader' },
  'how-to-extract-audio-from-videos': { href: '/audio-extractor', label: 'Audio Extractor' },
  'how-to-download-tiktok-photos': { href: '/tiktok', label: 'TikTok Downloader' },
  'how-to-download-instagram-stories': { href: '/instagram-stories', label: 'Instagram Stories Downloader' },
  'how-to-download-twitter-gifs': { href: '/twitter-gif', label: 'X (Twitter) GIF Downloader' },
  'how-to-download-facebook-reels': { href: '/facebook-reels', label: 'Facebook Reels Downloader' },
  'how-to-download-video-from-a-link': { href: '/media-downloader', label: 'Media Downloader' },
  'how-to-download-videos-without-watermark': { href: '/media-downloader', label: 'Media Downloader' },
  'how-to-download-instagram-photos-on-iphone': { href: '/instagram-photo', label: 'Instagram Photo Downloader' },
  'how-to-save-facebook-videos-to-phone-gallery': { href: '/facebook-video', label: 'Facebook Video Downloader' },
  'how-to-download-pinterest-videos-on-iphone': { href: '/pinterest-video', label: 'Pinterest Video Downloader' },
  'how-to-save-instagram-reels-to-camera-roll': { href: '/instagram-reels', label: 'Instagram Reels Downloader' },
}

export function GuideLayout({
  title,
  description,
  children,
  currentSlug,
}: {
  title: string
  description: string
  children: ReactNode
  currentSlug: string
}) {
  const related = GUIDE_LINKS.filter((g) => g.slug !== currentSlug)
  const tool = GUIDE_TOOLS[currentSlug]

  // Plain server-rendered Article + BreadcrumbList schema (a normal script
  // tag, so it is present in the raw HTML for crawlers without JS).
  const guideFaqs = [
    {
      q: 'Is this method free, and do I need an account?',
      a: 'Yes, the method in this guide is free and needs no account, app install, or payment. It runs in your web browser on iPhone, Android, Windows, and Mac. Ads support the service, which is how the core download stays free. Never enter your platform password into any downloader site.',
    },
    {
      q: 'Can I download private posts with this method?',
      a: 'No. Only public posts can be downloaded, because the tool reads the same public page any logged-out visitor can see. Private accounts, close-friends posts, private groups, and deleted posts are out of reach for any legitimate tool. If a site promises private downloads, it is not being honest with you.',
    },
    {
      q: 'What quality will the saved file be?',
      a: 'You receive the quality the platform itself serves for that post, up to HD where the source provides it. Files are not upscaled, watermarked by us, or re-encoded, so they stay close to the original. If the post was uploaded in low resolution, the download cannot become sharper than that upload.',
    },
    {
      q: 'Where does the downloaded file go?',
      a: 'On iPhone, Safari saves the file to the Files app, and you can move it to Photos with the share button. On Android, it lands in Downloads and usually appears in your gallery. On Windows and Mac, it goes to your chosen download folder, ready to play or edit.',
    },
    {
      q: 'Why might the download fail?',
      a: 'The usual causes are a private or deleted post, an incomplete link, or a platform block. TikTok, Reddit, LinkedIn, and Snapchat frequently refuse requests from cloud servers, and Threads downloads are currently unavailable. Copy the link again from the original post and retry once before giving up.',
    },
    {
      q: 'Is it legal to save a public video this way?',
      a: 'Saving a public video for personal, offline viewing is usually fine, but reposting or selling someone else\'s work can break copyright rules and platform terms. Downloading does not transfer any rights. Always credit the creator, link the original post, and ask permission before reusing anything publicly.',
    },
  ]
  const siteUrl = 'https://www.socialvideodownloader.online'
  const guideUrl = `${siteUrl}/guides/${currentSlug}`
  const dates = GUIDE_DATES[currentSlug] ?? { published: '2026-11-13', modified: '2026-12-27' }
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${guideUrl}/#article`,
        headline: title,
        description,
        image: `${siteUrl}/opengraph-image`,
        inLanguage: 'en',
        datePublished: dates.published,
        dateModified: dates.modified,
        author: { '@id': `${siteUrl}/#founder` },
        publisher: { '@id': `${siteUrl}/#organization` },
        mainEntityOfPage: { '@id': `${guideUrl}/#webpage` },
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.definition-lead', '#quick-answer'] },
      },
      {
        '@type': 'WebPage',
        '@id': `${guideUrl}/#webpage`,
        url: guideUrl,
        name: title,
        description,
        inLanguage: 'en',
        datePublished: dates.published,
        dateModified: dates.modified,
        author: { '@id': `${siteUrl}/#founder` },
        isPartOf: { '@id': `${siteUrl}/#website` },
        breadcrumb: { '@id': `${guideUrl}/#breadcrumb` },
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.definition-lead', '#quick-answer'] },
      },
      {
        '@type': 'FAQPage',
        '@id': `${guideUrl}/#faq`,
        mainEntity: guideFaqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${guideUrl}/#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: `${siteUrl}/guides` },
          { '@type': 'ListItem', position: 3, name: title, item: guideUrl },
        ],
      },
    ],
  }

  return (
    <div className="min-h-screen bg-[#030712] font-sans antialiased text-slate-900 selection:bg-yellow-400 selection:text-black">
      <NeurexNavbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main>
        <section className="relative bg-[#030712] text-white pt-16 pb-16 overflow-hidden border-b border-white/5">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[400px] pointer-events-none opacity-40">
            <div className="absolute top-[-80px] left-1/4 w-[450px] h-[450px] rounded-full bg-blue-600/30 blur-[120px]" />
          </div>
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-5">
            <Breadcrumbs
              dark
              items={[
                { name: 'Home', path: '/' },
                { name: 'Guides', path: '/guides' },
                { name: title, path: `/guides/${currentSlug}` },
              ]}
            />
            <h1 id="guide-title" className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">{title}</h1>
            <p className="definition-lead text-lg text-slate-300 leading-relaxed">{description}</p>
            <p className="text-sm text-slate-400">
              By <Link href="/about" className="font-semibold text-slate-200 underline underline-offset-2">{FOUNDER_NAME}</Link>
              {' '}· Published <time dateTime={dates.published}>{dates.published}</time>
              {' '}· Last updated <time dateTime={dates.modified}>{dates.modified}</time>
            </p>
            <p className="text-xs text-slate-400">
              A practical, step-by-step guide. Only public posts can be downloaded — private
              accounts, paywalled videos and DRM-protected content are out of scope.
            </p>
          </div>
        </section>

        <article className="bg-white py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto space-y-6 text-slate-700 text-base leading-relaxed guide-article">
            <section id="quick-answer" aria-labelledby="quick-answer-heading" className="space-y-4">
              <h2 id="quick-answer-heading" className="text-2xl sm:text-3xl font-bold text-slate-900">Quick answer</h2>
              <p>
                {title.replace(/^How to /, 'To ')}: copy the link to the public post, paste it into
                the matching downloader on this site, choose an available format, and save the file
                to your device. It is free, runs in your browser, and needs no account or app.
                Private posts cannot be downloaded, and quality matches what the platform serves.
              </p>
              <div className="overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full min-w-[520px] text-left text-sm">
                  <caption className="px-5 py-4 text-left font-bold text-slate-900">This guide at a glance</caption>
                  <thead>
                    <tr className="bg-slate-50 text-slate-900">
                      <th scope="col" className="px-5 py-3 font-bold">Aspect</th>
                      <th scope="col" className="px-5 py-3 font-bold">Detail</th>
                      <th scope="col" className="px-5 py-3 font-bold">Limit</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t border-slate-200">
                      <th scope="row" className="px-5 py-3 font-semibold text-slate-900">Input</th>
                      <td className="px-5 py-3">Link to a public post, copied from the share menu</td>
                      <td className="px-5 py-3">Private or deleted posts will not work</td>
                    </tr>
                    <tr className="border-t border-slate-200">
                      <th scope="row" className="px-5 py-3 font-semibold text-slate-900">Output</th>
                      <td className="px-5 py-3">MP4 video, MP3 audio, or photo file on your device</td>
                      <td className="px-5 py-3">Quality cannot exceed what the platform serves</td>
                    </tr>
                    <tr className="border-t border-slate-200">
                      <th scope="row" className="px-5 py-3 font-semibold text-slate-900">Cost</th>
                      <td className="px-5 py-3">Free in your browser; no account or app</td>
                      <td className="px-5 py-3">Reuse needs the creator&apos;s permission</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="space-y-6 pt-2">
                {guideFaqs.map((f) => (
                  <div key={f.q} className="space-y-2">
                    <h3 id={f.q.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')} className="text-lg font-bold text-slate-900">{f.q}</h3>
                    <p>{f.a}</p>
                  </div>
                ))}
              </div>
            </section>
            {children}
          </div>

          <div className="max-w-3xl mx-auto mt-14 rounded-[28px] bg-slate-900 text-white p-8 space-y-4">
            <div className="flex items-center gap-2 text-blue-300 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck size={16} /> Use it responsibly
            </div>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Downloading a video does not give you the rights to it. Save your own posts,
              or public content you have permission to keep, for personal offline use. If
              you want to repost or reuse someone else&apos;s video, ask the creator first
              and credit them. See our{' '}
              <Link href="/guides/how-to-save-videos-for-offline-viewing-legally" className="text-blue-300 font-semibold underline">
                legal offline-viewing guide
              </Link>{' '}
              for the full picture.
            </p>
            <a href="/#downloader" className="neurex-yellow-btn px-6 py-3 text-sm inline-flex items-center gap-2 font-bold">
              Try the downloader <ArrowRight size={15} className="text-black" />
            </a>
            {tool && (
              <div>
                <Link href={tool.href} className="text-blue-300 font-semibold underline text-sm inline-flex items-center gap-2">
                  Try the {tool.label} <ArrowRight size={15} />
                </Link>
              </div>
            )}
          </div>

          <div className="max-w-3xl mx-auto mt-14">
            <h2 id="more-guides" className="text-2xl font-bold text-slate-900 mb-5">More guides</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {related.map((g) => (
                <Link
                  key={g.slug}
                  href={`/guides/${g.slug}`}
                  className="group bg-[#f8fafc] border border-slate-200/80 rounded-2xl p-5 hover:shadow-lg hover:-translate-y-0.5 transition-all"
                >
                  <span className="text-sm font-bold text-slate-900 group-hover:text-blue-600">{g.title}</span>
                  <span className="block text-xs text-slate-500 mt-1">Read the guide →</span>
                </Link>
              ))}
            </div>
          </div>
        </article>
      </main>
      <NeurexFooter />
    </div>
  )
}
