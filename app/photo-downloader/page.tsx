import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { NeurexNavbar } from '@/components/neurex/neurex-navbar'
import { NeurexFooter } from '@/components/neurex/neurex-footer'
import { UniversalDownloader } from '@/components/downloader/universal-downloader'

export const metadata: Metadata = {
  title: 'Photo Downloader | Save Images From Instagram, TikTok & More',
  description: 'Download photos from public Instagram, TikTok, Pinterest, Facebook and X posts as full-size JPG files. Carousels saved in order — free, no login, no app.',
  alternates: { canonical: '/photo-downloader' },
  openGraph: {
    title: 'Photo Downloader | Save Images From Instagram, TikTok & More | SocialVideoDownloader',
    description: 'Download photos from public Instagram, TikTok, Pinterest, Facebook and X posts as full-size JPG files. Carousels saved in order — free, no login, no app.',
    url: '/photo-downloader',
    images: [{ url: '/icon.svg', width: 512, height: 512, alt: 'SocialVideoDownloader' }],
  },
}

const PHOTO_PAGES = [
  { title: 'Instagram Photo Downloader', href: '/instagram-photo', badge: 'Posts & carousels', desc: 'Single photos and every slide of a carousel, at the full resolution Instagram serves — including share links carrying ?igsh= codes.' },
  { title: 'TikTok Photo Downloader', href: '/tiktok-photo', badge: 'Slideshows', desc: 'Photo posts and slideshows as JPGs in the creator’s order, through the proxy route that makes TikTok photos far more reliable than TikTok videos.' },
  { title: 'Pinterest Photo Downloader', href: '/pinterest-photo', badge: 'Full-size pins', desc: 'One pin image at full size, not the thumbnail. Whole-board download is not offered — one pin at a time, honestly.' },
  { title: 'Facebook Photo Downloader', href: '/facebook-video', badge: 'Public photo posts', desc: 'Photos from public Facebook posts via the Facebook tool page. Private groups and login-gated posts are out of reach.' },
  { title: 'X (Twitter) Photo Downloader', href: '/twitter-video', badge: 'Post photos', desc: 'Photos attached to public X posts, including multi-photo posts, through the X tool page alongside its video and GIF options.' },
]

const FAQS = [
  { q: 'What quality are the downloaded photos?', a: 'The largest variant the platform serves for that post — the same file viewers see when they open the image. Nothing is upscaled: a photo a platform compressed will not become print-sharp by downloading it, and no tool can honestly offer more than the platform serves.' },
  { q: 'Can I download a whole carousel or album at once?', a: 'Carousel and slideshow posts list each image separately, in the order the creator arranged them, and you save the slides you need one by one. There is no single ZIP of a whole board or album: Pinterest board download and similar bulk grabs are not offered.' },
  { q: 'Which photo formats do I get?', a: 'Almost always JPG — that is what Instagram, TikTok, Pinterest, Facebook, and X serve for post photos. PNG appears only where the platform itself serves it. The file extension matches the file, so the image opens anywhere without conversion.' },
  { q: 'Do I need the photo’s direct image address?', a: 'No. Paste the post link — the Instagram /p/ link, the TikTok /photo/ link, the pin link — and the tool finds the images attached to that post. A bare image address (a CDN link ending in .jpg) also works in the box above, since it is already the file itself.' },
  { q: 'Can I download photos from private accounts?', a: 'No. Only public posts can be downloaded. Private accounts, close-friends posts, and deleted posts are out of reach by design, and no login is ever requested.' },
  { q: 'Can I reuse a downloaded photo?', a: 'Only with the creator’s permission. Downloading does not transfer any rights — photographers in particular make their living from these images. Keep them for personal reference unless you have permission, and credit the creator if you feature them publicly.' },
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

export default function PhotoDownloaderPage() {
  return (
    <div className="min-h-screen bg-[#030712] font-sans antialiased text-slate-900 selection:bg-yellow-400 selection:text-black">
      <script
        id="photo-downloader-faq"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <NeurexNavbar />

      <main>
        <section className="bg-white px-4 py-16 sm:py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl space-y-8">
            <div className="space-y-3 text-center">
              <span className="text-xs font-bold tracking-wider text-blue-600 uppercase">
                One Tool, Every Photo Post
              </span>
              <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">
                Photo Downloader
              </h1>
              <p className="mx-auto max-w-2xl text-base leading-relaxed text-slate-600">
                Save the photo from a public social post as the full-size image file the
                platform serves — not a screenshot, not a thumbnail. Paste the post link:
                single photos, carousel slides, and slideshow sets all come back as JPGs,
                in the order the creator arranged them.
              </p>
            </div>

            <UniversalDownloader />

            <p className="text-center text-sm leading-relaxed text-slate-600">
              The box above accepts a link from any supported platform. For platform-specific
              steps and limits, use the dedicated photo pages below.
            </p>
          </div>
        </section>

        <section className="border-t border-slate-100 bg-white px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl space-y-8">
            <div className="space-y-3 text-center">
              <span className="text-xs font-bold tracking-wider text-blue-600 uppercase">
                By Platform
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Photo downloaders for every platform
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {PHOTO_PAGES.map((p) => (
                <Link
                  key={p.href}
                  href={p.href}
                  className="group rounded-[28px] border border-slate-200/80 bg-[#f8fafc] p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
                >
                  <span className="text-xs font-bold tracking-wider text-blue-600 uppercase">{p.badge}</span>
                  <span className="mt-2 block text-lg font-bold text-slate-900 group-hover:text-blue-600">
                    {p.title}
                  </span>
                  <span className="mt-2 block text-sm leading-relaxed text-slate-600">{p.desc}</span>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600">
                    Open the tool <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-slate-100 bg-white px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl space-y-6">
            <div className="space-y-3 text-center">
              <span className="text-xs font-bold tracking-wider text-blue-600 uppercase">
                How It Works
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Carousels, quality, and honesty
              </h2>
            </div>
            <div className="rounded-[32px] border border-slate-200/80 bg-[#f8fafc] p-8 shadow-sm sm:p-12">
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                A photo post is rarely one file. Instagram carousels mix photos and video
                slides; TikTok photo posts play a stack of stills as a slideshow; Pinterest
                pins carry one image at several sizes. The downloader lists what the public
                post page actually offers: each image separately, at the largest size the
                platform serves, so you keep the file viewers see rather than the small
                preview shown in the feed. Video slides inside a carousel belong on the
                video pages — this page saves the stills.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                Two honest limits apply everywhere. First, quality is capped by the
                platform: an image a platform compressed on upload cannot be sharpened by
                downloading it. Second, only public posts work — a photo from a private
                account cannot be fetched, and any page promising otherwise is asking for
                credentials it should never have.
              </p>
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
                Photo downloader FAQs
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
          </div>
        </section>
      </main>

      <NeurexFooter />
    </div>
  )
}
