import type { Metadata } from 'next'
import Link from 'next/link'
import { NeurexNavbar } from '@/components/neurex/neurex-navbar'
import { Breadcrumbs, Byline } from '@/components/seo/answer-section'
import { pageJsonLd } from '@/lib/seo'
import { NeurexFooter } from '@/components/neurex/neurex-footer'
import { ShieldCheck, Heart, Users, Target, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About SocialVideoDownloader | Founder, Mission & Limits',
  description: 'About SocialVideoDownloader: a free, permission-first tool for saving publicly accessible social media videos, photos and audio — and what it refuses to do.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About Us | SocialVideoDownloader',
    description: 'About SocialVideoDownloader: a free, permission-first tool for saving publicly accessible social media videos, photos and audio — and what it refuses to do.',
    url: '/about',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'SocialVideoDownloader' }],
  },
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#030712] font-sans antialiased text-slate-900 selection:bg-yellow-400 selection:text-black">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd({ slug: 'about', name: 'About SocialVideoDownloader', description: 'About SocialVideoDownloader: a free, permission-first tool for saving publicly accessible social media videos, photos and audio, built and maintained by Arsalan Ahmed Khan.', type: 'AboutPage', breadcrumb: [{ name: 'Home', path: '/' }, { name: 'About SocialVideoDownloader', path: '/about' }] })) }} />
      <NeurexNavbar />

      <main>
        <div className="bg-[#030712] px-4 sm:px-6 lg:px-8 pt-6">
          <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <Breadcrumbs dark items={[{ name: 'Home', path: '/' }, { name: 'About SocialVideoDownloader', path: '/about' }]} />
            <Byline dark />
          </div>
        </div>
        {/* Dark Hero Section */}
        <section className="relative bg-[#030712] text-white pt-16 pb-20 overflow-hidden border-b border-white/5">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] pointer-events-none opacity-40">
            <div className="absolute top-[-80px] right-1/4 w-[450px] h-[450px] rounded-full bg-blue-600/30 blur-[120px] animate-pulse-glow" />
          </div>

          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/20 animate-border-glow text-xs font-semibold text-blue-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <Heart size={14} /> Our Mission &amp; Ethos
            </div>

            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white leading-tight">
              About SocialVideoDownloader
            </h1>

            <p className="definition-lead text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Building a clean, ethical, and modern platform for archiving and saving public social content without dark patterns, intrusive ads, or permission violations.
            </p>

            <div className="pt-2">
              <a
                href="/#downloader"
                className="neurex-yellow-btn px-8 py-3.5 text-base inline-flex items-center gap-2 shadow-xl shadow-yellow-500/10"
              >
                Start Downloading
                <ArrowRight size={17} className="text-black" />
              </a>
            </div>
          </div>
        </section>

        {/* 3 Pillars Section */}
        <section className="bg-white py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto space-y-16">
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Card 1 */}
              <div className="bg-[#f8fafc] border border-slate-200/80 rounded-[32px] p-8 sm:p-10 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 space-y-5">
                <div className="w-14 h-14 rounded-2xl bg-blue-600/10 text-blue-600 flex items-center justify-center">
                  <Target size={28} />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                  The Mission
                </h2>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  Every day, creators, researchers, journalists, and students need to reference and archive public social media. Most downloader tools are plagued with pop-up ads, malware risks, and sketchy redirects. SocialVideoDownloader provides a modern, fast, secure alternative that puts user safety first.
                </p>
              </div>

              {/* Card 2 */}
              <div className="bg-[#f8fafc] border border-slate-200/80 rounded-[32px] p-8 sm:p-10 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 space-y-5">
                <div className="w-14 h-14 rounded-2xl bg-emerald-600/10 text-emerald-600 flex items-center justify-center">
                  <ShieldCheck size={28} />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                  Permission-First Ethos
                </h2>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  We believe in the open web and personal responsibility. SocialVideoDownloader strictly operates on content made publicly visible by creators. We do not bypass logins, DRM, or private accounts, ensuring our platform remains compliant and respectful of digital rights.
                </p>
              </div>

              {/* Card 3 */}
              <div className="bg-[#f8fafc] border border-slate-200/80 rounded-[32px] p-8 sm:p-10 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 space-y-5">
                <div className="w-14 h-14 rounded-2xl bg-indigo-600/10 text-indigo-600 flex items-center justify-center">
                  <Users size={28} />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                  Who We Serve
                </h2>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  From content creators collecting inspiration to educators preparing classroom materials and analysts tracking cultural trends, SocialVideoDownloader empowers users worldwide with professional-grade media handling tools.
                </p>
              </div>
            </div>

            {/* What the tool does — and does not do */}
            <div className="bg-[#f8fafc] border border-slate-200/80 rounded-[32px] p-8 sm:p-12 shadow-sm space-y-5">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                What this tool does — and does not do
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                SocialVideoDownloader is a free, browser-based tool for saving media from
                posts that are already public. You paste the link to a public Instagram
                Reel, TikTok video, YouTube Short, Facebook video, X clip or Reddit post,
                choose a video or audio format, and the file is streamed directly to your
                device. There is no account to create, no app to install, and no payment
                involved. The tool is built for everyday, practical uses: keeping a copy
                of a video you posted yourself, saving a public clip to watch offline on
                a flight, or collecting reference material for a class project or edit —
                always with the creator&apos;s permission where permission is needed.
              </p>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Just as important is what the tool does not do. It cannot open private
                accounts, private groups, or posts that require a login. It does not
                bypass paywalls, subscriptions, or digital rights management, and it
                does not remove a watermark that is baked into the original video. It
                does not store your downloaded files on our servers, and it does not
                keep a log of the links you paste. If a link does not work, it is usually
                because the post is private, has been deleted, or the platform has
                changed how it serves that video — in those cases the honest answer is
                that the file cannot be downloaded here.
              </p>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Saving a video does not transfer any rights in it. The creator still
                owns their work, so a downloaded file is for your personal, offline use
                unless the creator has said otherwise. If you want to repost, remix, or
                use someone else&apos;s video in your own content, ask them first and give
                them credit. Our step-by-step guides explain how to download from each
                platform and how to stay on the right side of copyright and each
                platform&apos;s rules — start with the{' '}
                <Link href="/guides" className="text-blue-600 font-semibold underline">
                  guides page
                </Link>
                .
              </p>
            </div>

            {/* How the tool works, in plain terms */}
            <div className="bg-[#f8fafc] border border-slate-200/80 rounded-[32px] p-8 sm:p-12 shadow-sm space-y-5">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                How the tool works, in plain terms
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                When you paste a link, our server asks the platform&apos;s public page
                for the media attached to that post — the same public page any visitor
                can open in a browser. The platform returns a list of video, audio, or
                image files it serves for that post, at the resolutions it offers. We
                show you that list, you pick a format, and the file streams straight
                to your device. Nothing is re-encoded on our side, nothing is stored
                on our servers, and no account is involved at any step. The quality
                you get is the quality the platform serves: if a video was uploaded
                in 720p, no tool can honestly offer you a 1080p version of it.
              </p>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Some platforms are harder to read from a server than others. TikTok
                blocks requests from cloud server addresses, so TikTok videos often
                fail here even though TikTok photo posts — which route through a
                dedicated proxy — work reliably. LinkedIn places most video behind a
                login wall, so most LinkedIn posts cannot be downloaded by any web
                tool. Reddit blocks cloud addresses too, and Snapchat&apos;s servers
                time out frequently. We say so plainly on each tool page instead of
                pretending every platform works perfectly, because an honest
                limitation is more useful than a broken promise.
              </p>
            </div>

            {/* Who runs this site */}
            <div className="bg-[#f8fafc] border border-slate-200/80 rounded-[32px] p-8 sm:p-12 shadow-sm space-y-5">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Who runs this site
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                SocialVideoDownloader is a small, independently run website, built
                and maintained by a single developer. There is no company office, no
                support call centre, and no venture funding behind it — just one
                person keeping the tool fast, honest, and free. That is also why the
                site carries no advertising that tracks you: the service is kept
                deliberately simple, and the cost of running it is kept deliberately
                low, so it does not need to sell your attention or your data to
                survive.
              </p>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Questions, bug reports, and correction requests reach the same
                person who writes the code, through the{' '}
                <Link href="/contact" className="text-blue-600 font-semibold underline">
                  contact page
                </Link>
                . If a platform changes how it serves video and a tool page breaks,
                that is the fastest way to get it fixed — tell us the platform, the
                link that failed, and what happened, and we will look into it.
              </p>
            </div>

            {/* Our standards for the guides */}
            <div className="bg-[#f8fafc] border border-slate-200/80 rounded-[32px] p-8 sm:p-12 shadow-sm space-y-5">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Our standards for the guides
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Every guide on this site is written to be accurate about what
                actually works, in plain language, with no filler and no invented
                claims. Each guide covers the steps in order, the quality and format
                options you will really see, troubleshooting for the failures that
                actually happen, and the legal rules that apply to reusing someone
                else&apos;s content. When a platform is unreliable — TikTok videos,
                LinkedIn, Reddit, Snapchat — the guide says so, and tells you what
                to do instead. If you find a guide that is out of date or wrong,
                please tell us through the contact page: accuracy is the whole point
                of having guides at all.
              </p>
            </div>

            {/* Bottom Call to Action Card */}
            <div className="rounded-[32px] bg-[#0E1B26] p-8 sm:p-12 text-center text-white space-y-6 shadow-2xl relative overflow-hidden mt-12">
              <div className="space-y-3 relative z-10">
                <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                  Start using SocialVideoDownloader today
                </h3>
                <p className="text-slate-300 text-base max-w-xl mx-auto">
                  100% free, no registration required, and designed for speed and quality.
                </p>
              </div>

              <div className="relative z-10 pt-2">
                <Link
                  href="/#downloader"
                  className="neurex-yellow-btn px-8 py-3.5 text-base inline-flex items-center gap-2 shadow-xl"
                >
                  Explore Downloaders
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
