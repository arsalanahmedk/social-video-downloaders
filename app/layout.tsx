import type { Metadata, Viewport } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Instrument_Serif } from 'next/font/google'

// Self-hosted at build time (display: swap) instead of a render-blocking
// Google Fonts stylesheet; same typeface, no external request.
const instrumentSerif = Instrument_Serif({
  weight: '400',
  style: ['normal', 'italic'],
  subsets: ['latin'],
  display: 'swap',
  preload: false,
  variable: '--font-instrument-serif',
})
import { ThemeProvider } from '@/components/theme-provider'
import { AppToaster, DynamicViewportScript } from '@/components/ui/toaster'
import { AdsterraSocialBar } from '@/components/ads/adsterra-socialbar'
import Script from 'next/script'
import './globals.css'

export const viewport: Viewport = {
  themeColor: '#080a0c',
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  metadataBase: new URL('https://www.socialvideodownloader.online'),
  title: {
    default: 'SocialVideoDownloader | Free Public Video Downloader',
    template: '%s'
  },
  description: 'Download public videos, Reels, Shorts, photos, and audio from Instagram, TikTok, YouTube, Facebook, X, Reddit, and more. Fast, free, and permission-first.',
  keywords: [
    'free social media downloader',
    'online video downloader',
    'social media video downloader',
    'instagram downloader',
    'tiktok no watermark',
    'youtube shorts downloader',
    'youtube to mp3',
    'facebook video downloader',
    'twitter video downloader',
    'reddit video downloader',
    'public media downloader'
  ],
  authors: [{ name: 'Arsalan Ahmed Khan', url: 'https://github.com/arsalanahmedk' }],
  creator: 'Arsalan Ahmed Khan',
  publisher: 'SocialVideoDownloader',
  category: 'technology',
  // HilltopAds website ownership verification (added 2 Dec 2026).
  other: {
    '96d87bcf9dffbe58ca730f0825fd65a3fabf6ae2': '96d87bcf9dffbe58ca730f0825fd65a3fabf6ae2',
  },
  alternates: {
    canonical: '/'
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1
    }
  },
  openGraph: {
    title: 'SocialVideoDownloader | Free Public Video Downloader',
    description: 'Download public videos, Reels, Shorts, photos, and audio in high quality. No registration required.',
    url: 'https://www.socialvideodownloader.online',
    siteName: 'SocialVideoDownloader',
    locale: 'en_US',
    type: 'website',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'SocialVideoDownloader' }]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SocialVideoDownloader | Free Public Video Downloader',
    description: 'Download public videos, Reels, Shorts, photos, and audio in high quality.'
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable} ${instrumentSerif.variable}`}
    >
      <head>
        <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="llms.txt — site summary for AI assistants" />
        <link rel="alternate" type="text/plain" href="/llms-full.txt" title="llms-full.txt — full site summary for AI assistants" />
        <link rel="author" href="/about" />
        {/* Google Analytics 4 (property "socialvideodownloader.online", stream
            ID 16388009984). Production only, so local dev never pollutes
            analytics. The measurement ID is public by design (page source). */}
        {process.env.NODE_ENV === 'production' && (
          <>
            <Script
              strategy="afterInteractive"
              src="https://www.googletagmanager.com/gtag/js?id=G-5LVLDHHPKC"
            />
            <Script
              strategy="afterInteractive"
              id="google-analytics"
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-5LVLDHHPKC');`
              }}
            />
          </>
        )}
      </head>
      <body
        style={{
          fontFamily: `var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif`,
        }}
      >
        {/* Server-rendered JSON-LD (plain script tag, not next/script): next/script
            injects via JS, so the markup is missing from raw HTML and slower for
            crawlers to pick up. */}
        <script
          id="site-structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'Organization',
                  '@id': 'https://www.socialvideodownloader.online/#organization',
                  name: 'SocialVideoDownloader',
                  url: 'https://www.socialvideodownloader.online',
                  logo: {
                    '@type': 'ImageObject',
                    url: 'https://www.socialvideodownloader.online/icon.svg',
                    caption: 'SocialVideoDownloader logo',
                  },
                  email: 'support@socialvideodownloader.online',
                  contactPoint: {
                    '@type': 'ContactPoint',
                    contactType: 'customer support',
                    email: 'support@socialvideodownloader.online',
                    url: 'https://www.socialvideodownloader.online/contact',
                    availableLanguage: 'en',
                    areaServed: 'Worldwide',
                  },
                  description: 'A permission-first tool for downloading publicly accessible social media videos, photos and audio.',
                  image: { '@type': 'ImageObject', url: 'https://www.socialvideodownloader.online/opengraph-image', width: 1200, height: 630 },
                  mainEntityOfPage: 'https://www.socialvideodownloader.online/about',
                  founder: { '@id': 'https://www.socialvideodownloader.online/#founder' },
                  sameAs: [
                    'https://github.com/arsalanahmedk/social-video-downloaders',
                    'https://www.linkedin.com/in/arsalan-ahmed-khan-b4a9a2310',
                    'https://portfolio-arsal-devs.vercel.app/'
                  ]
                },
                {
                  '@type': 'Person',
                  '@id': 'https://www.socialvideodownloader.online/#founder',
                  name: 'Arsalan Ahmed Khan',
                  description: 'Founder and maintainer of SocialVideoDownloader.',
                  jobTitle: 'Founder',
                  knowsAbout: ['Web development', 'SEO', 'AI tools', 'Video downloading tools'],
                  worksFor: { '@id': 'https://www.socialvideodownloader.online/#organization' },
                  url: 'https://www.socialvideodownloader.online/about',
                  mainEntityOfPage: 'https://www.socialvideodownloader.online/about',
                  sameAs: [
                    'https://github.com/arsalanahmedk',
                    'https://www.linkedin.com/in/arsalan-ahmed-khan-b4a9a2310',
                    'https://portfolio-arsal-devs.vercel.app/'
                  ]
                },
                {
                  '@type': 'WebSite',
                  '@id': 'https://www.socialvideodownloader.online/#website',
                  name: 'SocialVideoDownloader',
                  alternateName: 'Free Social Media Video Downloader',
                  url: 'https://www.socialvideodownloader.online',
                  inLanguage: 'en',
                  description: 'Free online downloader for publicly accessible Instagram, TikTok, YouTube, Facebook, Pinterest and X videos, photos and audio. No account, no app, public content only.',
                  publisher: { '@id': 'https://www.socialvideodownloader.online/#organization' },
                  author: { '@id': 'https://www.socialvideodownloader.online/#founder' },
                  mainEntityOfPage: 'https://www.socialvideodownloader.online/',
                  about: { '@type': 'Thing', name: 'Downloading public social media videos, photos and audio' },
                  image: { '@type': 'ImageObject', url: 'https://www.socialvideodownloader.online/opengraph-image', width: 1200, height: 630 },
                  copyrightHolder: { '@id': 'https://www.socialvideodownloader.online/#organization' },
                  copyrightYear: 2026,
                  dateModified: '2026-12-28',
                  potentialAction: {
                    '@type': 'SearchAction',
                    target: { '@type': 'EntryPoint', urlTemplate: 'https://www.socialvideodownloader.online/faq?query={search_term_string}' },
                    'query-input': 'required name=search_term_string',
                  }
                },
                {
                  '@type': 'WebApplication',
                  '@id': 'https://www.socialvideodownloader.online/#application',
                  name: 'SocialVideoDownloader',
                  url: 'https://www.socialvideodownloader.online',
                  applicationCategory: 'MultimediaApplication',
                  operatingSystem: 'Web browser',
                  browserRequirements: 'Requires a modern web browser with JavaScript enabled.',
                  description: 'Free online downloader for publicly accessible social media videos, photos and audio. No account, no app, public content only.',
                  featureList: [
                    'Download public videos as MP4',
                    'Extract audio as MP3 where available',
                    'Save public photos at source resolution',
                    'No account or app install',
                  ],
                  isAccessibleForFree: true,
                  inLanguage: 'en',
                  isPartOf: { '@id': 'https://www.socialvideodownloader.online/#website' },
                  mainEntityOfPage: 'https://www.socialvideodownloader.online/',
                  about: { '@type': 'Thing', name: 'Downloading public social media videos, photos and audio' },
                  image: { '@type': 'ImageObject', url: 'https://www.socialvideodownloader.online/opengraph-image', width: 1200, height: 630 },
                  installUrl: 'https://www.socialvideodownloader.online/',
                  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', availability: 'https://schema.org/InStock', description: 'Free to use, supported by ads.', seller: { '@id': 'https://www.socialvideodownloader.online/#organization' } },
                  screenshot: { '@type': 'ImageObject', url: 'https://www.socialvideodownloader.online/opengraph-image', width: 1200, height: 630, caption: 'Free video downloader online for social media clips' },
                  author: { '@id': 'https://www.socialvideodownloader.online/#founder' },
                  dateModified: '2026-12-28',
                  publisher: { '@id': 'https://www.socialvideodownloader.online/#organization' },
                  potentialAction: {
                    '@type': 'DownloadAction',
                    target: 'https://www.socialvideodownloader.online/',
                    description: 'Paste a public social media link and download the available video, photo or audio format.',
                  }
                }
              ]
            })
          }}
        />
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <a className="skip-link" href="#main-content">Skip to main content</a>
          <div id="main-content" tabIndex={-1}>{children}</div>
          <DynamicViewportScript />
          <AppToaster />
          <AdsterraSocialBar />
          {/* WebMCP imperative tools: inline so agents/auditors see
              navigator.modelContext.registerTool in the served HTML.
              Guarded; unsupported browsers skip it, page works normally. */}
          <script
            id="webmcp-tools"
            dangerouslySetInnerHTML={{
              __html: `(function(){try{
if(!('modelContext' in navigator)||typeof navigator.modelContext.registerTool!=='function')return;
var base='https://www.socialvideodownloader.online';
var tools=[
{name:'Instagram',path:'/instagram-reels',saves:'Reels, photos, stories'},
{name:'TikTok',path:'/tiktok-no-watermark',saves:'Clips without watermark, photos, audio'},
{name:'YouTube Shorts',path:'/youtube-shorts',saves:'Shorts as MP4, MP3 audio'},
{name:'Facebook',path:'/facebook-video',saves:'Watch clips, Reels, photos'},
{name:'X / Twitter',path:'/twitter-video',saves:'Clips, GIFs as MP4, photos'},
{name:'Pinterest',path:'/pinterest-video',saves:'Video pins, full-size pin images'},
{name:'Reddit',path:'/reddit-video',saves:'Clips with sound, galleries'},
{name:'Photo downloader',path:'/photo-downloader',saves:'Public photos at source size'},
{name:'YouTube to MP3',path:'/youtube-to-mp3',saves:'Audio as MP3 where offered'}];
var faq=[
{q:'Is this social media video downloader free?',a:'Yes, free in the browser with no registration or app install. Ads support the service.'},
{q:'Which platforms can I download from?',a:'Instagram, TikTok, YouTube Shorts, Facebook, X, Pinterest, Reddit and more. Public links only.'},
{q:'What quality will my download be?',a:'The quality the platform serves, up to HD where the source provides it. Nothing is upscaled.'},
{q:'Can I save audio or photos instead of video?',a:'Yes, MP3 and photo options appear where the platform offers them.'},
{q:'Do I need an account or an app?',a:'No. It runs in the browser on Android, iPhone, Windows and Mac.'},
{q:'Is it legal to download public videos?',a:'Personal offline viewing is usually fine; reposting or selling others work can break copyright rules.'}];
navigator.modelContext.registerTool({name:'listTools',description:'List the free downloader tools on SocialVideoDownloader with their URLs and what each saves. Public links only.',inputSchema:{type:'object',properties:{}},execute:function(){return Promise.resolve({tools:tools.map(function(t){return{name:t.name,saves:t.saves,url:base+t.path};})});}});
navigator.modelContext.registerTool({name:'findPlatform',description:'Find the right downloader page for a platform name such as Instagram, TikTok, YouTube, Facebook, Pinterest or X.',inputSchema:{type:'object',properties:{platform:{type:'string',description:'Platform name, for example TikTok or Pinterest'}},required:['platform']},execute:function(args){var q=String((args&&args.platform)||'').toLowerCase();var hit=tools.filter(function(t){return t.name.toLowerCase().indexOf(q)>-1||q.indexOf(t.name.toLowerCase().split(' ')[0])>-1;})[0];return Promise.resolve(hit?{name:hit.name,saves:hit.saves,url:base+hit.path}:{error:'No matching platform page',tools:tools.map(function(t){return t.name;})});}});
navigator.modelContext.registerTool({name:'searchFAQ',description:'Search the SocialVideoDownloader frequently asked questions about price, platforms, quality, formats, accounts and legality.',inputSchema:{type:'object',properties:{query:{type:'string',description:'Words to search in the FAQ, for example free, quality or legal'}},required:['query']},execute:function(args){var words=String((args&&args.query)||'').toLowerCase().split(/\\W+/).filter(Boolean);var hits=faq.filter(function(f){return words.some(function(w){return (f.q+' '+f.a).toLowerCase().indexOf(w)>-1;});});return Promise.resolve({results:(hits.length?hits:faq).map(function(f){return{q:f.q,a:f.a,url:base+'/#quick-answers'};})});}});
navigator.modelContext.registerTool({name:'submitQuestion',description:'Ask SocialVideoDownloader support a question. Opens the visitor email app addressed to support with the question prefilled; the visitor presses send themselves, nothing is sent automatically.',inputSchema:{type:'object',properties:{question:{type:'string',description:'The question for support'}},required:['question']},execute:function(args){var q=String((args&&args.question)||'');window.location.href='mailto:support@socialvideodownloader.online?subject='+encodeURIComponent('Question about SocialVideoDownloader')+'&body='+encodeURIComponent(q);return Promise.resolve({sent:false,note:'Email app opened with the question prefilled. The visitor must press send.'});}});
}catch(e){}})();`,
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  )
}