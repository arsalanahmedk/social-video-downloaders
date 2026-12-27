import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { NeurexNavbar } from '@/components/neurex/neurex-navbar'
import { Breadcrumbs, Byline } from '@/components/seo/answer-section'
import { pageJsonLd } from '@/lib/seo'
import { NeurexFooter } from '@/components/neurex/neurex-footer'
import { UniversalDownloader } from '@/components/downloader/universal-downloader'

export const metadata: Metadata = {
  title: 'Media Downloader | Videos, Photos & Audio From a Link',
  description: 'Free media downloader for public posts: paste one link, save the video, photo or audio from Instagram, TikTok, YouTube, Facebook, X and more.',
  alternates: { canonical: '/media-downloader' },
  openGraph: {
    title: 'Media Downloader | Videos, Photos & Audio From a Link | SocialVideoDownloader',
    description: 'Free media downloader for public posts: paste one link, save the video, photo or audio from Instagram, TikTok, YouTube, Facebook, X and more.',
    url: '/media-downloader',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'SocialVideoDownloader' }],
  },
}

const MATRIX: { platform: string; href: string; video: string; photo: string; audio: string }[] = [
  { platform: 'Instagram', href: '/instagram-video', video: 'Feed, Reels, Stories', photo: 'Posts, carousels', audio: 'MP3 from any video' },
  { platform: 'TikTok', href: '/tiktok-photo', video: 'Often blocked — stated honestly', photo: 'Slideshows, reliable', audio: 'Sounds as MP3' },
  { platform: 'YouTube', href: '/youtube-shorts', video: 'Shorts and videos', photo: 'Thumbnails only', audio: 'MP3 via converter page' },
  { platform: 'Facebook', href: '/facebook-video', video: 'Videos and Reels', photo: 'Public photo posts', audio: 'MP3 from videos' },
  { platform: 'X (Twitter)', href: '/twitter-video', video: 'Videos and GIFs', photo: 'Post photos', audio: 'MP3 from videos' },
  { platform: 'Pinterest', href: '/pinterest-video', video: 'Video pins', photo: 'Pin images, full size', audio: '—' },
  { platform: 'Reddit', href: '/reddit-video', video: 'Frequently blocked', photo: 'Gallery images where served', audio: '—' },
  { platform: 'LinkedIn', href: '/linkedin-video', video: 'Login wall in most cases', photo: '—', audio: '—' },
  { platform: 'Snapchat', href: '/snapchat-spotlight', video: 'Often times out', photo: '—', audio: '—' },
  { platform: 'Threads', href: '/threads-video', video: 'No dedicated extractor', photo: 'Via Instagram where shared', audio: '—' },
]

const FAQS = [
  { q: 'What does "media downloader" mean here?', a: 'It means one tool that saves the media attached to a public social media post: the video, photo, or audio file the platform itself serves for that post. Paste the post link, and the tool returns the files — it is not software you install, and it does not convert files you upload from your device.' },
  { q: 'Which platforms does the media downloader support?', a: 'Instagram, TikTok, YouTube, Facebook, X (Twitter), Pinterest, Reddit, LinkedIn, Snapchat, and Threads. Support is honest per platform: YouTube, Instagram, Facebook, X, and Pinterest resolve reliably for public posts, while TikTok videos, Reddit, LinkedIn, Snapchat, and Threads carry the limits listed in the table above.' },
  { q: 'Is the media downloader free?', a: 'Yes, it is free, with no account, app install, or payment required, and no paid tier unlocking better quality. Paste a public post link, choose an available format, and save the file in your browser. Ads support the service. The practical limit is your own storage, because HD video files add up quickly.' },
  { q: 'Can I download private posts or stories from private accounts?', a: 'No. Only public posts can be downloaded, because the tool reads the same public page any logged-out visitor can see. Private accounts, close-friends stories, private groups, and deleted posts are out of reach by design. Never enter your password into a downloader; no legitimate tool needs your login.' },
  { q: 'Does downloading give me the right to reuse the media?', a: 'No. The creator still owns their work. A downloaded video, photo, or song is for personal, offline use unless the creator has said otherwise. Reposting someone else’s work as your own, using it in an advert, or selling it requires permission in writing, with credit.' },
  { q: 'Why did my link fail?', a: 'The usual reasons are that the post is not public, it was deleted, or the platform blocks this kind of request — TikTok videos and Reddit posts are the common cases. The per-platform tool pages explain the exact cause and what to do instead, including keeping your own original file, which is always the cleanest copy.' },
]

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

export default function MediaDownloaderPage() {
  return (
    <div className="min-h-screen bg-[#030712] font-sans antialiased text-slate-900 selection:bg-yellow-400 selection:text-black">
      <script
        id="media-downloader-faq"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd({ slug: 'media-downloader', name: 'Media Downloader', description: 'Media Downloader is a free online tool that saves videos, photos, and audio from a public social media link to your device, with no account or app.', type: 'WebPage', breadcrumb: [{ name: 'Home', path: '/' }, { name: 'Media Downloader', path: '/media-downloader' }] })) }} />
      <NeurexNavbar />

      <main>
        <div className="bg-white px-4 sm:px-6 lg:px-8 pt-6">
          <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Media Downloader', path: '/media-downloader' }]} />
            <Byline  />
          </div>
        </div>
        <section className="bg-white px-4 py-16 sm:py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl space-y-8">
            <div className="space-y-3 text-center">
              <span className="text-xs font-bold tracking-wider text-blue-600 uppercase">
                One Tool, Every Format
              </span>
              <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">
                Media Downloader
              </h1>
              <p className="definition-lead mx-auto max-w-2xl text-base leading-relaxed text-slate-600">
                &ldquo;Media&rdquo; here means exactly what a social post is made of: a video, a photo,
                or an audio track. Paste the link to a public post and save the file the platform
                itself serves — video as MP4, photo as JPG, audio as MP3 — without installing
                software, creating an account, or handing over a password.
              </p>
            </div>

            <UniversalDownloader />

            <p className="text-center text-sm leading-relaxed text-slate-600">
              The box above accepts a link from any supported platform and detects the media type
              itself. If you already know the platform, the dedicated tool pages below give
              platform-specific steps, quality options, and honest limits.
            </p>
          </div>
        </section>

        <section className="border-t border-slate-100 bg-white px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl space-y-8">
            <div className="space-y-3 text-center">
              <span className="text-xs font-bold tracking-wider text-blue-600 uppercase">
                What Works, Where
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Every platform, every format — honestly
              </h2>
              <p className="mx-auto max-w-2xl text-base leading-relaxed text-slate-600">
                A media downloader that promised everything on every platform would be lying.
                This table states what each platform actually yields, including the ones that
                frequently fail and why.
              </p>
            </div>

            <div className="overflow-x-auto rounded-[28px] border border-slate-200/80 shadow-sm">
              <table className="w-full min-w-[640px] text-left text-sm">
                <caption className="px-5 py-4 text-left font-bold text-slate-900">Platform formats and honest limits</caption>
                <thead>
                  <tr className="bg-[#f8fafc] text-xs font-bold uppercase tracking-wider text-slate-500">
                    <th scope="col" className="px-5 py-4">Platform</th>
                    <th scope="col" className="px-5 py-4">Video</th>
                    <th scope="col" className="px-5 py-4">Photo</th>
                    <th scope="col" className="px-5 py-4">Audio</th>
                  </tr>
                </thead>
                <tbody>
                  {MATRIX.map((row) => (
                    <tr key={row.platform} className="border-t border-slate-100">
                      <td className="px-5 py-4 font-bold text-slate-900">
                        <Link href={row.href} className="text-blue-600 hover:text-blue-700">
                          {row.platform}
                        </Link>
                      </td>
                      <td className="px-5 py-4 text-slate-600">{row.video}</td>
                      <td className="px-5 py-4 text-slate-600">{row.photo}</td>
                      <td className="px-5 py-4 text-slate-600">{row.audio}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="border-t border-slate-100 bg-white px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl space-y-8">
            <div className="space-y-3 text-center">
              <span className="text-xs font-bold tracking-wider text-blue-600 uppercase">
                Three Steps
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                How to download any media from a link
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              <div className="rounded-[28px] border border-slate-200/80 bg-[#f8fafc] p-7 shadow-sm">
                <p className="text-sm font-bold text-blue-600">01</p>
                <h3 className="mt-2 text-lg font-bold text-slate-900">Copy the post link</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  In the app, use Share then Copy Link on the public post itself — not the
                  profile, not a search page, not a screenshot. The link must point at the
                  post that carries the media.
                </p>
              </div>
              <div className="rounded-[28px] border border-slate-200/80 bg-[#f8fafc] p-7 shadow-sm">
                <p className="text-sm font-bold text-blue-600">02</p>
                <h3 className="mt-2 text-lg font-bold text-slate-900">Paste it above</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Paste the link into the downloader and submit. The tool asks the
                  platform&apos;s public page for the media attached to that post and lists
                  the formats it serves.
                </p>
              </div>
              <div className="rounded-[28px] border border-slate-200/80 bg-[#f8fafc] p-7 shadow-sm">
                <p className="text-sm font-bold text-blue-600">03</p>
                <h3 className="mt-2 text-lg font-bold text-slate-900">Save the file</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Pick the format that fits — Full HD for editing, standard definition for
                  phone viewing, MP3 when the words matter more than the picture — and save
                  it to your device.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-slate-100 bg-white px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl space-y-8">
            <div className="space-y-3 text-center">
              <span className="text-xs font-bold tracking-wider text-blue-600 uppercase">
                Questions
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Media downloader FAQs
              </h2>
            </div>
            <div className="space-y-4">
              {FAQS.map((f) => (
                <div key={f.q} className="rounded-[28px] border border-slate-200/80 bg-[#f8fafc] p-7 shadow-sm">
                  <h3 className="text-base font-bold text-slate-900">{f.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</p>
                </div>
              ))}
            </div>
            <div className="text-center">
              <Link
                href="/supported-sites"
                className="inline-flex items-center gap-1.5 text-base font-semibold text-blue-600 hover:text-blue-700"
              >
                See all supported sites <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <NeurexFooter />
    </div>
  )
}
