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
import { WebMcpTools } from '@/components/seo/webmcp-tools'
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
                  dateModified: '2026-12-27'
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
                  dateModified: '2026-12-27',
                  publisher: { '@id': 'https://www.socialvideodownloader.online/#organization' }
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
          <WebMcpTools />
        </ThemeProvider>
      </body>
    </html>
  )
}