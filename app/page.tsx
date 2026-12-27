import type { Metadata } from 'next'
import Link from 'next/link'
import { NeurexNavbar } from '@/components/neurex/neurex-navbar'
import { NeurexHero } from '@/components/neurex/neurex-hero'
import { NeurexFooter } from '@/components/neurex/neurex-footer'
import { platforms } from '@/lib/platforms/registry'
import { Breadcrumbs } from '@/components/seo/answer-section'

export const metadata: Metadata = {
  title: 'Free Social Media Video Downloader | MP4, MP3 & HD',
  description:
    'Download public Instagram Reels, TikTok videos, YouTube Shorts, Facebook videos, X clips, Reddit videos, photos, and audio in HD. Free, fast, no registration.',
  alternates: { canonical: '/' },
}

export default function HomePage() {
  return (
    <div className="v2-home min-h-screen font-sans antialiased">
      <NeurexNavbar />

      <main>        {/* Tool first: headline + the downloader in the first screen */}
        <NeurexHero />

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': [
            { '@type': 'WebPage', '@id': 'https://www.socialvideodownloader.online/#webpage', url: 'https://www.socialvideodownloader.online/', name: 'Free Social Media Video Downloader', description: 'Download public Instagram Reels, TikTok videos, YouTube Shorts, Facebook videos, X clips, Reddit videos, photos, and audio in HD. Free, fast, no registration.', inLanguage: 'en', isPartOf: { '@id': 'https://www.socialvideodownloader.online/#website' }, dateModified: '2026-12-27', author: { '@id': 'https://www.socialvideodownloader.online/#founder' }, publisher: { '@id': 'https://www.socialvideodownloader.online/#organization' }, breadcrumb: { '@id': 'https://www.socialvideodownloader.online/#breadcrumb' }, mainEntity: { '@id': 'https://www.socialvideodownloader.online/#application' }, mainEntityOfPage: 'https://www.socialvideodownloader.online/', about: { '@type': 'Thing', name: 'Downloading public social media videos, photos and audio' }, image: { '@type': 'ImageObject', url: 'https://www.socialvideodownloader.online/opengraph-image', width: 1200, height: 630 }, primaryImageOfPage: { '@type': 'ImageObject', url: 'https://www.socialvideodownloader.online/opengraph-image', width: 1200, height: 630 }, speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.definition-lead', '#quick-answers', '.definition-list'] } },
            { '@type': 'BreadcrumbList', '@id': 'https://www.socialvideodownloader.online/#breadcrumb', name: 'Breadcrumb', description: 'Breadcrumb trail for the SocialVideoDownloader home page.', inLanguage: 'en', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.socialvideodownloader.online' }] },
            { '@type': 'FAQPage', '@id': 'https://www.socialvideodownloader.online/#faq', name: 'SocialVideoDownloader — common questions', description: 'Answers about downloading public videos, photos and audio for free, with no account or app.', url: 'https://www.socialvideodownloader.online/', inLanguage: 'en', isPartOf: { '@id': 'https://www.socialvideodownloader.online/#website' }, mainEntityOfPage: 'https://www.socialvideodownloader.online/', about: { '@type': 'Thing', name: 'Social media video downloading' }, author: { '@id': 'https://www.socialvideodownloader.online/#founder' }, publisher: { '@id': 'https://www.socialvideodownloader.online/#organization' }, dateModified: '2026-12-27', mainEntity: [{'@type':'Question',name:'Is this social media video downloader free?',acceptedAnswer:{'@type':'Answer',text:'Yes. SocialVideoDownloader is free to use in your browser, with no registration, subscription, or app install. Paste a public post link, choose an available format, and save the file to your phone, tablet, or computer. Ads support the service, so the core download stays free for everyone.'}},
{'@type':'Question',name:'Which platforms can I download from?',acceptedAnswer:{'@type':'Answer',text:'You can download public posts from Instagram, TikTok, YouTube Shorts, Facebook, X, Pinterest, Reddit, Threads, and more. Each platform page lists the video, photo, and audio formats it serves. Private, login-only, or deleted posts cannot be downloaded, because the tool only reads publicly accessible links.'}},
{'@type':'Question',name:'What quality will my download be?',acceptedAnswer:{'@type':'Answer',text:'You receive the quality the platform itself serves for that post, up to HD where the source provides it. Files are not upscaled, watermarked by us, or re-encoded, so they stay close to the original. If a post was uploaded in low resolution, the download cannot become sharper.'}},
{'@type':'Question',name:'Can I save audio or photos instead of video?',acceptedAnswer:{'@type':'Answer',text:'Yes. Where a post offers them, MP3 audio and photo options appear beside the video formats after you paste the link. Dedicated photo downloader and YouTube to MP3 tools are linked below. Availability depends on the platform and the original post, not on a paid plan.'}},
{'@type':'Question',name:'Do I need an account or an app?',acceptedAnswer:{'@type':'Answer',text:'No. The downloader runs entirely in your web browser, so there is nothing to install and no account to create. Open the page, paste a public link, and download. This also means it works on Android, iPhone, Windows, and Mac without separate versions for each device.'}},
{'@type':'Question',name:'Is it legal to download public videos?',acceptedAnswer:{'@type':'Answer',text:"Saving a public video for personal, offline viewing is usually fine, but reposting or selling someone else's work can break copyright rules and platform terms. Always respect the creator's rights, ask permission for reuse, and never download private content. When unsure, check the platform's own terms first."}}] }
          ]
        }) }} />
        <section className="pt-10 sm:pt-14"><div className="v2-wrap">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }]} />
          <p className="definition-lead mt-4 text-lg leading-relaxed text-[#43586A] max-w-3xl">
            SocialVideoDownloader is a free online tool that saves public videos, photos, and audio
            from social media links to your own device. It needs no account or app. Only public
            posts work, at the quality the platform serves.
          </p>
          <dl className="definition-list mt-6 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl text-[#43586A] leading-relaxed">
            <div><dt className="font-bold text-[#0E1B26]">A public post</dt><dd>A public post is a post anyone can open without logging in. Private posts cannot be saved, on <Link className="font-semibold underline" href="/instagram-reels">Instagram</Link>, <Link className="font-semibold underline" href="/facebook-video">Facebook</Link>, or anywhere else.</dd></div>
            <div><dt className="font-bold text-[#0E1B26]">MP4 and MP3</dt><dd>MP4 is a video file for phones and computers. MP3 is an audio file with sound only, like the files from the <Link className="font-semibold underline" href="/youtube-to-mp3">YouTube to MP3 tool</Link>.</dd></div>
            <div><dt className="font-bold text-[#0E1B26]">HD quality</dt><dd>HD is high-definition video. You get HD only when the platform serves it, for example on some <Link className="font-semibold underline" href="/pinterest-video">Pinterest pins</Link> and <Link className="font-semibold underline" href="/youtube-shorts">YouTube Shorts</Link>.</dd></div>
          </dl>
          <p className="mt-3 text-sm text-[#43586A]">Last updated <time dateTime="2026-12-27">27 December 2026</time> · Built by <a className="font-semibold underline" href="/about">Arsalan Ahmed Khan</a> · <a className="underline" href="/contact">Contact</a></p>
          <nav aria-label="On this page" className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
            <a href="#platform-index" className="underline-offset-2 hover:underline">Platform index</a>
            <a href="#how-it-works" className="underline-offset-2 hover:underline">How it works</a>
            <a href="#platform-limits" className="underline-offset-2 hover:underline">Formats and honest limits</a>
            <a href="#quick-answers" className="underline-offset-2 hover:underline">Quick answers</a>
          </nav>
        </div></section>

        {/* Platform index */}
        <section className="py-16 sm:py-24">
          <div className="v2-wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="v2-label"><b>Index 02</b> — Pick a platform</p>
                <h2 id="platform-index" className="v2-h2 mt-4">One tool, every public post</h2>
              </div>
              <p className="v2-label">{platforms.length} platforms · Video, photo &amp; audio — free</p>
            </div>
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 lg:gap-x-16">
              {platforms.map((platform, i) => (
                <Link key={platform.id} href={`/${platform.id}`} className="v2-row">
                  <span className="v2-label">{String(i + 1).padStart(2, '0')}</span>
                  <span>
                    <span className="v2-row-name">{platform.name} downloader</span>
                    <span className="v2-row-sub">{platform.tagline}</span>
                  </span>
                  <span className="v2-row-arrow" aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="pb-16 sm:pb-24">
          <div className="v2-wrap">
            <p className="v2-label"><b>Index 03</b> — How it works</p>
            <h2 id="how-it-works" className="v2-h2 mt-4">How do you save a public post?</h2>
            <p className="mt-3 text-base leading-relaxed text-[#43586A] max-w-3xl">Copy the public post link, paste it into the box above, then choose an available MP4, MP3, or photo format and save the file. The whole process runs in your browser on phone, tablet, or computer. No account, app install, or payment is needed at any step.</p>
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
              {[
                ['01', 'Copy the link', 'Open the public post and copy its link from the share menu.'],
                ['02', 'Paste it here', 'Paste the link above. The available formats appear in seconds.'],
                ['03', 'Download the file', 'Pick MP4, MP3 or photo and save it straight to your device.'],
              ].map(([num, title, body]) => (
                <div key={num} className="v2-step">
                  <p className="v2-step-num" aria-hidden="true">{num}</p>
                  <h3 id={title.toLowerCase().replace(/[^a-z0-9]+/g, '-')} className="mt-4 text-xl font-semibold tracking-tight text-[#0E1B26]">{title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-[#43586A] max-w-xs">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Formats + honest limits table (citable, matches llms.txt) */}
        <section className="pb-16 sm:pb-24">
          <div className="v2-wrap">
            <p className="v2-label"><b>Index 04</b> — Formats and limits</p>
            <h2 id="platform-limits" className="v2-h2 mt-4">What works, and what honestly does not</h2>
            <div className="mt-8 overflow-x-auto rounded-2xl border border-[#D3DEE6] bg-white">
              <table className="w-full min-w-[640px] text-left text-sm">
                <caption className="px-5 py-4 text-left font-bold text-[#0E1B26]">Supported platforms, output formats, and known limits</caption>
                <thead>
                  <tr className="bg-[#EEF3F6] text-[#0E1B26]">
                    <th scope="col" className="px-5 py-3 font-bold">Platform</th>
                    <th scope="col" className="px-5 py-3 font-bold">You can save</th>
                    <th scope="col" className="px-5 py-3 font-bold">Honest limit</th>
                  </tr>
                </thead>
                <tbody className="text-[#43586A]">
                  {[
                    ['Instagram', 'Public Reels, videos, photos, stories', 'Private accounts and close-friends posts cannot be accessed'],
                    ['TikTok', 'Public videos and photo posts, audio where offered', 'Video requests from cloud servers are often blocked; photos work through a proxy'],
                    ['YouTube', 'Public Shorts and videos, MP3 audio, thumbnails', 'Private, members-only, and age-restricted videos cannot be accessed'],
                    ['Facebook', 'Public videos, Reels, and photos', 'Private groups and login-only posts cannot be accessed'],
                    ['X / Twitter', 'Public videos, GIFs as MP4, photos', 'Protected accounts cannot be accessed'],
                    ['Pinterest', 'Public video pins and full-size pin images', 'One pin at a time; whole boards are not offered'],
                    ['Reddit', 'Public videos with sound, galleries', 'Reddit blocks many cloud addresses, so downloads often fail'],
                    ['LinkedIn', 'Rarely, public posts only', 'Most LinkedIn video sits behind a login wall and cannot be downloaded'],
                    ['Snapchat', 'Public Spotlight videos, when they respond', 'Downloads frequently time out; private Snaps are never accessed'],
                    ['Threads', 'Nothing yet', 'No supported extractor, so Threads downloads are currently unavailable'],
                  ].map(([platform, saves, limit]) => (
                    <tr key={platform} className="border-t border-[#D3DEE6]">
                      <th scope="row" className="px-5 py-3 font-semibold text-[#0E1B26]">{platform}</th>
                      <td className="px-5 py-3">{saves}</td>
                      <td className="px-5 py-3">{limit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-[#43586A]">Downloading does not transfer rights. For the rules that apply to reuse, see the <a className="font-semibold underline" href="/guides/how-to-save-videos-for-offline-viewing-legally">legal offline-viewing guide</a> and the <a className="font-semibold underline" href="https://www.copyright.gov/help/faq/" rel="noopener noreferrer">U.S. Copyright Office FAQ</a>.</p>
          </div>
        </section>

        {/* Answer-ready Q&A + top tools/guides (internal authority) */}
        <section id="quick-answers" className="pb-16 sm:pb-24">
          <div className="v2-wrap">
            <p className="v2-label"><b>Index 05</b> — Quick answers</p>
            <h2 id="quick-answers-heading" className="v2-h2 mt-4">Downloading, explained simply</h2>
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-8">
              {[
                ['Is this social media video downloader free?', 'Yes. SocialVideoDownloader is free to use in your browser, with no registration, subscription, or app install. Paste a public post link, choose an available format, and save the file to your phone, tablet, or computer. Ads support the service, so the core download stays free for everyone.'],
                ['Which platforms can I download from?', 'You can download public posts from Instagram, TikTok, YouTube Shorts, Facebook, X, Pinterest, Reddit, Threads, and more. Each platform page lists the video, photo, and audio formats it serves. Private, login-only, or deleted posts cannot be downloaded, because the tool only reads publicly accessible links.'],
                ['What quality will my download be?', 'You receive the quality the platform itself serves for that post, up to HD where the source provides it. Files are not upscaled, watermarked by us, or re-encoded, so they stay close to the original. If a post was uploaded in low resolution, the download cannot become sharper.'],
                ['Can I save audio or photos instead of video?', 'Yes. Where a post offers them, MP3 audio and photo options appear beside the video formats after you paste the link. Dedicated photo downloader and YouTube to MP3 tools are linked below. Availability depends on the platform and the original post, not on a paid plan.'],
                ['Do I need an account or an app?', 'No. The downloader runs entirely in your web browser, so there is nothing to install and no account to create. Open the page, paste a public link, and download. This also means it works on Android, iPhone, Windows, and Mac without separate versions for each device.'],
                ['Is it legal to download public videos?', 'Saving a public video for personal, offline viewing is usually fine, but reposting or selling someone else\'s work can break copyright rules and platform terms. Always respect the creator\'s rights, ask permission for reuse, and never download private content. When unsure, check the platform\'s own terms first.'],
              ].map(([q, a]) => (
                <div key={q} className="v2-step">
                  <h3 id={q.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')} className="text-xl font-semibold tracking-tight text-[#0E1B26]">{q}</h3>
                  <p className="mt-2 text-base leading-relaxed text-[#43586A]">{a}</p>
                </div>
              ))}
            </div>
            <nav className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold" aria-label="Popular tools and guides">
              <Link href="/instagram-reels">Instagram Reels downloader</Link>
              <Link href="/tiktok-no-watermark">TikTok without watermark</Link>
              <Link href="/pinterest-video">Pinterest video downloader</Link>
              <Link href="/youtube-shorts">YouTube Shorts downloader</Link>
              <Link href="/facebook-video">Facebook video downloader</Link>
              <Link href="/photo-downloader">Photo downloader</Link>
              <Link href="/youtube-to-mp3">YouTube to MP3</Link>
              <Link href="/pinterest-photo">Pinterest photo downloader</Link>
              <Link href="/guides/how-to-download-pinterest-videos-on-iphone">Guide: Pinterest videos on iPhone (pin.it)</Link>
              <Link href="/guides/how-to-download-pinterest-videos">Guide: download Pinterest videos</Link>
              <Link href="/guides/how-to-save-instagram-reels-to-camera-roll">Guide: save Reels to camera roll</Link>
              <Link href="/guides/how-to-download-tiktok-videos-without-watermark">Guide: TikTok without watermark</Link>
              <Link href="/guides/how-to-save-facebook-videos-to-phone-gallery">Guide: Facebook videos to gallery</Link>
              <Link href="/guides/how-to-download-youtube-shorts">Guide: download YouTube Shorts</Link>
              <Link href="/guides/how-to-download-video-from-a-link">Guide: download video from a link</Link>
              <Link href="/guides/how-to-download-videos-without-watermark">Guide: videos without watermark</Link>
              <Link href="/guides/how-to-download-videos-safely">Guide: download safely</Link>
            </nav>
          </div>
        </section>

        {/* One short answer + links to the separate pages */}
        <section className="pb-16 sm:pb-24">
          <div className="v2-wrap">
            <div className="v2-close">
              <p className="v2-label" style={{ color: '#9DBDF5' }}>About this tool</p>
              <h2 id="about-this-tool" className="mt-3 text-2xl font-bold tracking-tight">What is SocialVideoDownloader?</h2>
              <p className="mt-4 text-lg leading-relaxed max-w-3xl">
                SocialVideoDownloader saves public videos, photos, and audio as files on your device.
                It covers Instagram, TikTok, YouTube, Facebook, X, and Pinterest. Only public posts
                work, at source quality. Nothing is upscaled, stored, or re-encoded.
              </p>
              <nav className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold">
                <Link href="/guides">Guides</Link>
                <Link href="/how-it-works">How it works</Link>
                <Link href="/supported-sites">Supported sites</Link>
                <Link href="/faq">FAQ</Link>
                <Link href="/about">About</Link>
                <Link href="/contact">Contact</Link>
              </nav>
            </div>
          </div>
        </section>
      </main>

      <NeurexFooter />
    </div>
  )
}
