import type { Metadata } from 'next'
import Link from 'next/link'
import { NeurexNavbar } from '@/components/neurex/neurex-navbar'
import { NeurexHero } from '@/components/neurex/neurex-hero'
import { NeurexFooter } from '@/components/neurex/neurex-footer'
import { platforms } from '@/lib/platforms/registry'
import { Breadcrumbs } from '@/components/seo/answer-section'

export const metadata: Metadata = {
  title: 'Free Video Downloader Online — Save Social Media Clips',
  description:
    'Save social media clips, YouTube Shorts, Reels, photos and MP3 audio from a public link. Free video downloader online, no account, no app, source quality.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Free Video Downloader Online — Save Social Media Clips',
    description:
      'Save social media clips, YouTube Shorts, Reels, photos and MP3 audio from a public link. Free, no account, no app.',
    url: 'https://www.socialvideodownloader.online',
    siteName: 'SocialVideoDownloader',
    locale: 'en_US',
    type: 'website',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Free video downloader online for social media clips' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Video Downloader Online — Save Social Media Clips',
    description:
      'Save social media clips, YouTube Shorts, Reels, photos and MP3 audio from a public link. Free, no account, no app.',
  },
}

export default function HomePage() {
  return (
    <div className="v2-home min-h-screen font-sans antialiased">
      <NeurexNavbar />

      <main>        {/* Tool first: headline + the downloader in the first screen */}
        <NeurexHero />
        <article>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': [
            { '@type': 'WebPage', '@id': 'https://www.socialvideodownloader.online/#webpage', url: 'https://www.socialvideodownloader.online/', name: 'Free Social Media Video Downloader', description: 'Download public Instagram Reels, TikTok videos, YouTube Shorts, Facebook videos, X clips, Reddit videos, photos, and audio in HD. Free, fast, no registration.', inLanguage: 'en', isPartOf: { '@id': 'https://www.socialvideodownloader.online/#website' }, dateModified: '2026-12-27', author: { '@id': 'https://www.socialvideodownloader.online/#founder' }, publisher: { '@id': 'https://www.socialvideodownloader.online/#organization' }, breadcrumb: { '@id': 'https://www.socialvideodownloader.online/#breadcrumb' }, mainEntity: { '@id': 'https://www.socialvideodownloader.online/#application' }, mainEntityOfPage: 'https://www.socialvideodownloader.online/', about: { '@type': 'Thing', name: 'Downloading public social media videos, photos and audio' }, image: { '@type': 'ImageObject', url: 'https://www.socialvideodownloader.online/opengraph-image', width: 1200, height: 630 }, primaryImageOfPage: { '@type': 'ImageObject', url: 'https://www.socialvideodownloader.online/opengraph-image', width: 1200, height: 630 }, speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.definition-lead', '#quick-answers', '.definition-list'] } },
            { '@type': 'BreadcrumbList', '@id': 'https://www.socialvideodownloader.online/#breadcrumb', name: 'Breadcrumb', description: 'Breadcrumb trail for the SocialVideoDownloader home page.', inLanguage: 'en', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.socialvideodownloader.online' }] },
            { '@type': 'FAQPage', '@id': 'https://www.socialvideodownloader.online/#faq', name: 'SocialVideoDownloader — common questions', description: 'Answers about downloading public videos, photos and audio for free, with no account or app.', url: 'https://www.socialvideodownloader.online/', inLanguage: 'en', isPartOf: { '@id': 'https://www.socialvideodownloader.online/#website' }, mainEntityOfPage: 'https://www.socialvideodownloader.online/', about: { '@type': 'Thing', name: 'Social media video downloading' }, author: { '@id': 'https://www.socialvideodownloader.online/#founder' }, publisher: { '@id': 'https://www.socialvideodownloader.online/#organization' }, dateModified: '2026-12-27', mainEntity: [{'@type':'Question',name:'Is this social media video downloader free?',acceptedAnswer:{'@type':'Answer',text:'Yes. SocialVideoDownloader is free to use in your browser, with no registration, subscription, or app install. Paste a shared link, choose an available format, and save the file to your phone, tablet, or computer. Ads support the service, so the core saving stays free for everyone.'}},
{'@type':'Question',name:'Which platforms can I download from?',acceptedAnswer:{'@type':'Answer',text:'You can save openly shared items from Instagram, TikTok, YouTube Shorts, Facebook, X, Pinterest, Reddit, Threads, and more. Each platform page lists the clip, photo, and audio formats it serves. Private, login-only, or deleted items cannot be fetched, because the tool only reads links anyone can open.'}},
{'@type':'Question',name:'What quality will my download be?',acceptedAnswer:{'@type':'Answer',text:'You receive the quality the platform itself serves for that item, up to HD where the source provides it. Files are not upscaled, watermarked by us, or re-encoded, so they stay close to the original. If a clip was uploaded in low resolution, the saved copy cannot become sharper.'}},
{'@type':'Question',name:'Can I save audio or photos instead of video?',acceptedAnswer:{'@type':'Answer',text:'Yes. Where an item offers them, MP3 audio and photo options appear beside the clip formats after you paste the link. Dedicated photo and YouTube to MP3 tools are linked below. Availability depends on the platform and the source item, not on a paid plan.'}},
{'@type':'Question',name:'Do I need an account or an app?',acceptedAnswer:{'@type':'Answer',text:'No. The tool runs entirely in your web browser, so there is nothing to install and no account to create. Open the page, paste a shared link, and save. This also means it works on Android, iPhone, Windows, and Mac without separate versions for each device.'}},
{'@type':'Question',name:'Is it legal to download public videos?',acceptedAnswer:{'@type':'Answer',text:"Saving a shared clip for personal, offline viewing is usually fine, but reposting or selling someone else's work can break copyright rules and platform terms. Always respect the creator's rights, ask permission for reuse, and never save private content. When unsure, check the platform's own terms first."}}] },
            { '@type': 'HowTo', '@id': 'https://www.socialvideodownloader.online/#howto', name: 'How to save a public social media clip', description: 'Copy a public link, paste it into the free video downloader online, choose MP4, MP3 or photo, and save the file.', inLanguage: 'en', author: { '@id': 'https://www.socialvideodownloader.online/#founder' }, publisher: { '@id': 'https://www.socialvideodownloader.online/#organization' }, mainEntityOfPage: 'https://www.socialvideodownloader.online/', totalTime: 'PT1M', step: [
              { '@type': 'HowToStep', position: 1, name: 'Copy the link', text: 'Open the public post and copy its link from the share menu.', url: 'https://www.socialvideodownloader.online/#copy-the-link' },
              { '@type': 'HowToStep', position: 2, name: 'Paste it here', text: 'Paste the link into the downloader box and wait for the available formats.', url: 'https://www.socialvideodownloader.online/#paste-it-here' },
              { '@type': 'HowToStep', position: 3, name: 'Download the file', text: 'Pick MP4, MP3 or photo and save it straight to your device.', url: 'https://www.socialvideodownloader.online/#download-the-file' },
            ] },
            { '@type': 'DefinedTermSet', '@id': 'https://www.socialvideodownloader.online/#glossary', name: 'Downloader glossary', description: 'Plain definitions of public post, MP4, MP3, HD, watermark and Reel.', inLanguage: 'en', author: { '@id': 'https://www.socialvideodownloader.online/#founder' }, publisher: { '@id': 'https://www.socialvideodownloader.online/#organization' }, mainEntityOfPage: 'https://www.socialvideodownloader.online/', hasDefinedTerm: [
              { '@type': 'DefinedTerm', name: 'Public post', description: 'A post anyone can open without logging in.' },
              { '@type': 'DefinedTerm', name: 'MP4', description: 'A video file that plays on phones and computers.' },
              { '@type': 'DefinedTerm', name: 'MP3', description: 'An audio file with sound only.' },
              { '@type': 'DefinedTerm', name: 'HD', description: 'High-definition picture, usually 720p or 1080p.' },
              { '@type': 'DefinedTerm', name: 'Watermark', description: 'A logo or username stamped over a clip by an app export.' },
              { '@type': 'DefinedTerm', name: 'Reel', description: 'A short vertical clip on Instagram or Facebook.' },
            ] }
          ]
        }) }} />
        <section className="pt-10 sm:pt-14"><div className="v2-wrap">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }]} />
          <p className="definition-lead mt-4 text-lg leading-relaxed text-[#43586A] max-w-3xl">
            SocialVideoDownloader is a free online tool that saves clips, photos, and audio
            from social media links to your own device. It needs no account or app. Only openly
            accessible items work, at the quality the platform serves.
          </p>
          <div className="definition-list mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl text-[#43586A] leading-relaxed">
            <p><strong className="text-[#0E1B26]">A public post is a</strong> post anyone can open without logging in. Private items cannot be saved, on <Link className="font-semibold underline" href="/instagram-reels">Instagram</Link>, <Link className="font-semibold underline" href="/facebook-video">Facebook</Link>, or anywhere else.</p>
            <p><strong className="text-[#0E1B26]">MP4 is a</strong> video file that plays on phones and computers. It is the format most saved clips arrive in.</p>
            <p><strong className="text-[#0E1B26]">MP3 is an</strong> audio file with sound only, like the files from the <Link className="font-semibold underline" href="/youtube-to-mp3">YouTube to MP3 tool</Link>.</p>
            <p><strong className="text-[#0E1B26]">HD is a</strong> high-definition picture, usually 720p or 1080p. You get HD only when the platform serves it, for example on some <Link className="font-semibold underline" href="/pinterest-video">Pinterest pins</Link> and <Link className="font-semibold underline" href="/youtube-shorts">YouTube Shorts</Link>.</p>
            <p><strong className="text-[#0E1B26]">A watermark is a</strong> logo or username stamped over a clip by an app export. This tool fetches the served file and adds no stamp of its own.</p>
            <p><strong className="text-[#0E1B26]">A Reel is a</strong> short vertical clip on Instagram or Facebook. A Short is the same idea on YouTube, and both save as ordinary MP4 files.</p>
          </div>
          <p className="mt-3 text-sm text-[#43586A]">Last updated <time dateTime="2026-12-27">27 December 2026</time> · Built by <a className="font-semibold underline" href="/about">Arsalan Ahmed Khan</a> · <a className="underline" href="/contact">Contact</a></p>
          <div className="mt-6 max-w-4xl rounded-2xl border border-[#D3DEE6] bg-white px-5 py-4 text-sm text-[#43586A]">
            <p><strong className="text-[#0E1B26]">Key facts:</strong> 10 platforms indexed · MP4, MP3 and photo formats where the platform offers them · free with no account or app · public links only · source quality, nothing upscaled. Maintained by <a className="font-semibold underline" href="/about">Arsalan Ahmed Khan</a>; corrections via <a className="underline" href="/contact">Contact</a>.</p>
          </div>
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
                <h2 id="platform-index" className="v2-h2 mt-4">One tool for every platform</h2>
              </div>
              <p className="v2-label">{platforms.length} platforms · Video, photo &amp; audio — free</p>
            </div>
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 lg:gap-x-16">
              {platforms.map((platform, i) => (
                <Link key={platform.id} href={`/${platform.id}`} className="v2-row">
                  <span className="v2-label">{String(i + 1).padStart(2, '0')}</span>
                  <span>
                    <span className="v2-row-name">{platform.name}</span>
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
            <h2 id="how-it-works" className="v2-h2 mt-4">How do you save a shared clip?</h2>
            <p className="mt-3 text-base leading-relaxed text-[#43586A] max-w-3xl">Copy the shared link, paste it into the box above, then choose an available MP4, MP3, or photo format and save the file. The whole process runs in your browser on phone, tablet, or computer. No account, app install, or payment is needed at any step.</p>
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
              {[
                ['01', 'Copy the link', 'Open the shared item and copy its link from the share menu.'],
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
                    ['Instagram', 'Reels, media, photos and stories anyone can view', 'Private accounts and close-friends posts cannot be accessed'],
                    ['TikTok', 'Media and photo posts, audio where offered', 'Clip requests from cloud servers are often blocked; photos work through a proxy'],
                    ['YouTube', 'Shorts and media, MP3 audio, thumbnails', 'Private, members-only, and age-restricted items cannot be accessed'],
                    ['Facebook', 'Watch clips, Reels, and photos', 'Private groups and login-only posts cannot be accessed'],
                    ['X / Twitter', 'Media, GIFs as MP4, photos', 'Protected accounts cannot be accessed'],
                    ['Pinterest', 'Video pins and full-size pin images', 'One pin at a time; whole boards are not offered'],
                    ['Reddit', 'Media with sound, galleries', 'Reddit blocks many cloud addresses, so downloads often fail'],
                    ['LinkedIn', 'Rarely, openly shared items only', 'Most LinkedIn media sits behind a login wall and cannot be saved'],
                    ['Snapchat', 'Spotlight media, when it responds', 'Downloads frequently time out; private Snaps are never accessed'],
                    ['Threads', 'Nothing yet', 'No supported extractor, so Threads saving is currently unavailable'],
                  ].map(([platform, saves, limit]) => (
                    <tr key={platform} className="border-t border-[#D3DEE6]">
                      <th scope="row" className="px-5 py-3 font-semibold text-[#0E1B26]"><Link className="underline-offset-2 hover:underline" href={`/${platform.toLowerCase().replace('x / twitter','twitter-video')}`}>{platform}</Link></th>
                      <td className="px-5 py-3">{saves}</td>
                      <td className="px-5 py-3">{limit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-[#43586A]">Saving a file does not transfer rights. For the rules that apply to reuse, see the <a className="font-semibold underline" href="/guides/how-to-save-videos-for-offline-viewing-legally">legal offline-viewing guide</a> and the <a className="font-semibold underline" href="https://www.copyright.gov/help/faq/" rel="noopener noreferrer">U.S. Copyright Office FAQ</a>.</p>
          </div>
        </section>

        {/* Answer-ready Q&A + top tools/guides (internal authority) */}
        <section id="quick-answers" className="pb-16 sm:pb-24">
          <div className="v2-wrap">
            <p className="v2-label"><b>Index 05</b> — Quick answers</p>
            <h2 id="quick-answers-heading" className="v2-h2 mt-4">Downloading, explained simply</h2>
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
                  'Search the SocialVideoDownloader frequently asked questions about price, platforms, quality, formats, accounts and legality, and show matching answers.',
              }}
              className="mt-6 flex max-w-xl items-stretch gap-2"
            >
              <label htmlFor="faq-search-query" className="sr-only">
                Search the frequently asked questions
              </label>
              <input
                id="faq-search-query"
                name="query"
                type="search"
                autoComplete="off"
                {...{
                  toolparamdescription:
                    'Words to search in the FAQ, for example free, quality, watermark or legal',
                }}
                placeholder="Search answers — try “free” or “quality”"
                className="flex-1 rounded-full border border-[#C9D6E2] bg-white px-4 py-2.5 text-sm text-[#0E1B26] focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-[#0E1B26] px-5 py-2.5 text-sm font-semibold text-white"
              >
                Search FAQ
              </button>
            </form>
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-8">
              {[
                ['Is this social media video downloader free?', 'Yes. SocialVideoDownloader is free to use in your browser, with no registration, subscription, or app install. Paste a shared link, choose an available format, and save the file to your phone, tablet, or computer. Ads support the service, so the core saving stays free for everyone.'],
                ['Which platforms can I download from?', 'You can save openly shared items from Instagram, TikTok, YouTube Shorts, Facebook, X, Pinterest, Reddit, Threads, and more. Each platform page lists the clip, photo, and audio formats it serves. Private, login-only, or deleted items cannot be fetched, because the tool only reads links anyone can open.'],
                ['What quality will my download be?', 'You receive the quality the platform itself serves for that item, up to HD where the source provides it. Files are not upscaled, watermarked by us, or re-encoded, so they stay close to the original. If a clip was uploaded in low resolution, the saved copy cannot become sharper.'],
                ['Can I save audio or photos instead of video?', 'Yes. Where an item offers them, MP3 audio and photo options appear beside the clip formats after you paste the link. Dedicated photo and YouTube to MP3 tools are linked below. Availability depends on the platform and the source item, not on a paid plan.'],
                ['Do I need an account or an app?', 'No. The tool runs entirely in your web browser, so there is nothing to install and no account to create. Open the page, paste a shared link, and save. This also means it works on Android, iPhone, Windows, and Mac without separate versions for each device.'],
                ['Is it legal to download public videos?', 'Saving a shared clip for personal, offline viewing is usually fine, but reposting or selling someone else\'s work can break copyright rules and platform terms. Always respect the creator\'s rights, ask permission for reuse, and never save private content. When unsure, check the platform\'s own terms first.'],
              ].map(([q, a]) => (
                <div key={q} className="v2-step">
                  <h3 id={q.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')} className="text-xl font-semibold tracking-tight text-[#0E1B26]">{q}</h3>
                  <p className="mt-2 text-base leading-relaxed text-[#43586A]">{a}</p>
                </div>
              ))}
            </div>
            <nav className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold" aria-label="Popular tools and guides">
              <Link href="/instagram-reels">Save Instagram Reels</Link>
              <Link href="/tiktok-no-watermark">TikTok without watermark</Link>
              <Link href="/pinterest-video">Save Pinterest clips</Link>
              <Link href="/youtube-shorts">Save YouTube Shorts</Link>
              <Link href="/facebook-video">Save Facebook media</Link>
              <Link href="/photo-downloader">Save photos</Link>
              <Link href="/youtube-to-mp3">YouTube to MP3</Link>
              <Link href="/pinterest-photo">Pinterest photo downloader</Link>
              <Link href="/guides/how-to-download-pinterest-videos-on-iphone">Guide: Pinterest media on iPhone (pin.it)</Link>
              <Link href="/guides/how-to-download-pinterest-videos">Guide: save Pinterest media</Link>
              <Link href="/guides/how-to-save-instagram-reels-to-camera-roll">Guide: save Reels to camera roll</Link>
              <Link href="/guides/how-to-download-tiktok-videos-without-watermark">Guide: TikTok without watermark</Link>
              <Link href="/guides/how-to-save-facebook-videos-to-phone-gallery">Guide: Facebook media to gallery</Link>
              <Link href="/guides/how-to-download-youtube-shorts">Guide: download YouTube Shorts</Link>
              <Link href="/guides/how-to-download-video-from-a-link">Guide: save media from a link</Link>
              <Link href="/guides/how-to-download-videos-without-watermark">Guide: media without watermark</Link>
              <Link href="/guides/how-to-download-videos-safely">Guide: download safely</Link>
              <Link href="/supported-sites">All supported sites</Link>
              <Link href="/faq">Full FAQ</Link>
              <Link href="/how-it-works">How it works</Link>
              <Link href="/about">About the maintainer</Link>
              <Link href="/contact">Contact support</Link>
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
                SocialVideoDownloader saves clips, photos, and audio as files on your device.
                It covers Instagram, TikTok, YouTube, Facebook, X, and Pinterest. Only openly
                accessible items work, at source quality. Nothing is upscaled, stored, or re-encoded.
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
        </article>
      </main>

      <NeurexFooter />
    </div>
  )
}
