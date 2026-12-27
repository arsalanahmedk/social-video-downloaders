// Shared SEO / AEO / GEO constants and truthful structured-data builders.
// Every claim here mirrors visible page copy: free, browser-based, public
// posts only, source quality, and the honest per-platform limits already
// published in public/llms.txt. No ratings, reviews, or invented entities.
export const SITE_URL = 'https://www.socialvideodownloader.online'
export const SITE_NAME = 'SocialVideoDownloader'
export const FOUNDER_NAME = 'Arsalan Ahmed Khan'
export const LAST_UPDATED = '2026-12-27'
export const LAST_UPDATED_LABEL = '27 December 2026'

export type FaqItem = { q: string; a: string }

/** Stable slug id for a heading, for deep links and agent navigation. */
export function headingId(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'section'
}

const OG_IMAGE = {
  '@type': 'ImageObject',
  url: `${SITE_URL}/opengraph-image`,
  width: 1200,
  height: 630,
}

// Honest limits, kept in sync with public/llms.txt. Platforms not listed
// have no known systematic block beyond the public-only rule.
export const PLATFORM_LIMITS: Record<string, string> = {
  tiktok:
    'TikTok often blocks video requests from cloud servers, so TikTok video downloads frequently fail; TikTok photo posts work through a proxy route.',
  linkedin:
    'LinkedIn keeps most video behind a login wall, so most LinkedIn videos cannot be downloaded even when the post looks public.',
  reddit:
    'Reddit blocks many cloud server addresses, so Reddit downloads often fail even for fully public posts.',
  snapchat:
    'Snapchat downloads frequently time out, and only public Spotlight content is ever in scope — never private Snaps.',
  threads:
    'Threads has no supported extractor right now, so Threads downloads are currently unavailable; this page explains the limit honestly.',
}

export function platformLimit(platformId?: string): string {
  return (
    (platformId && PLATFORM_LIMITS[platformId]) ||
    'Only public posts work: private accounts, login-only posts, deleted posts, and DRM-protected content cannot be downloaded.'
  )
}

export type AnswerInput = {
  /** Tool name, e.g. "Instagram Reels Downloader" */
  name: string
  /** Platform display name, e.g. "Instagram" */
  platformName: string
  platformId?: string
  primaryMediaType?: 'video' | 'audio' | 'image'
}

function mediaNoun(type?: string): string {
  if (type === 'audio') return 'audio'
  if (type === 'image') return 'photos'
  return 'videos'
}

function formatAnswer(type?: string): string {
  if (type === 'audio')
    return 'The result is an MP3 audio file you can play on any phone, tablet, or computer and drop into an editor. Bitrate follows the source track, up to 320kbps where the platform serves it. If the original audio was low quality, the MP3 matches it — conversion cannot invent detail.'
  if (type === 'image')
    return 'The result is the photo file itself, usually a JPG at the full resolution the platform serves, not a screenshot or a shrunken thumbnail. Carousel and multi-photo posts offer each image separately where available. Exact dimensions depend on what the creator uploaded and what the platform still serves publicly.'
  return 'The result is a standard MP4 video file that plays on iPhone, Android, Windows, and Mac and drops straight into any editor. Where the post offers them, MP3 audio and photo options appear beside the video formats. Availability depends on the platform and the original post, never on a paid plan.'
}

/** Definition-first lead, 40-60 words, matching the visible paragraph. */
export function definitionFor({ name, platformName, primaryMediaType }: AnswerInput): string {
  return `${name} is a free online tool that saves ${mediaNoun(primaryMediaType)} from public ${platformName} posts to your phone, tablet, or computer. Paste the post link, choose an available format, and download the file in your browser. No account, app, or payment is needed, and private posts cannot be accessed.`
}

/** Six question-headed answers, each a 40-60 word paragraph, rendered
 *  visibly on the page and reused verbatim in FAQPage schema. */
export function answersFor(input: AnswerInput): FaqItem[] {
  const { name, platformName, platformId, primaryMediaType } = input
  const limit = platformLimit(platformId)
  return [
    {
      q: `How do I use the ${name}?`,
      a: `Copy the link to a public ${platformName} post from its share menu, paste it into the box at the top of this page, and press Download Now. When the available formats appear, choose one and save the file. On iPhone it lands in Files; on Android, in Downloads; on desktop, in your chosen folder.`,
    },
    {
      q: `What file format does the ${name} produce?`,
      a: formatAnswer(primaryMediaType),
    },
    {
      q: `What quality will my ${platformName} download be?`,
      a: `You receive the quality ${platformName} itself serves for that post, up to HD where the source provides it. Files are not upscaled, watermarked by us, or re-encoded, so they stay close to the original. If a post was uploaded in low resolution, the download cannot become sharper than that upload.`,
    },
    {
      q: `Why might a ${platformName} download fail?`,
      a: `The usual causes are a private or deleted post, an incomplete link, or a platform block. ${limit} Copy the link again from the original post and retry once; if it still fails, the platform is refusing to serve the file.`,
    },
    {
      q: `Is the ${name} free, and do I need an account?`,
      a: `Yes, it is free, and no account, app install, or payment is required. The tool runs in your web browser on iPhone, Android, Windows, and Mac, so there is nothing to install and no password to share. Ads support the service, which is how the core download stays free for everyone.`,
    },
    {
      q: `Can I repost a file saved with the ${name}?`,
      a: `Only with the creator's permission. Downloading a public post for personal, offline viewing is usually fine, but reposting or selling someone else's work can break copyright rules and platform terms. Always credit the creator, link the original post, and ask first when you plan to reuse anything publicly.`,
    },
  ]
}

export function breadcrumbJsonLd(items: { name: string; path: string }[], pageUrl: string) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}/#breadcrumb`,
    name: 'Breadcrumb',
    description: `Breadcrumb trail for ${items[items.length - 1]?.name ?? SITE_NAME}.`,
    inLanguage: 'en',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.path === '/' ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  }
}

/** WebPage (speakable) + BreadcrumbList + WebApplication + FAQPage graph
 *  for a tool/platform page. FAQ entries must be visible on the page. */
export function toolJsonLd(opts: {
  slug: string
  name: string
  description: string
  faqs: FaqItem[]
  breadcrumb: { name: string; path: string }[]
  featureList?: string[]
}) {
  const url = `${SITE_URL}/${opts.slug}`
  const seen = new Set<string>()
  const faqs = opts.faqs.filter((f) => {
    const key = f.q.trim().toLowerCase()
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}/#webpage`,
        url,
        name: opts.name,
        description: opts.description,
        inLanguage: 'en',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        author: { '@id': `${SITE_URL}/#founder` },
        publisher: { '@id': `${SITE_URL}/#organization` },
        dateModified: LAST_UPDATED,
        breadcrumb: { '@id': `${url}/#breadcrumb` },
        mainEntity: { '@id': `${url}/#application` },
        mainEntityOfPage: url,
        about: { '@type': 'Thing', name: opts.name, description: opts.description },
        image: OG_IMAGE,
        primaryImageOfPage: OG_IMAGE,
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['.definition-lead', '#quick-answers', '.definition-list'],
        },
      },
      breadcrumbJsonLd(opts.breadcrumb, url),
      {
        '@type': 'WebApplication',
        '@id': `${url}/#application`,
        name: opts.name,
        url,
        description: opts.description,
        applicationCategory: 'MultimediaApplication',
        operatingSystem: 'Web browser',
        browserRequirements: 'Requires a modern web browser with JavaScript enabled.',
        isAccessibleForFree: true,
        inLanguage: 'en',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntityOfPage: url,
        about: { '@type': 'Thing', name: opts.name, description: opts.description },
        image: OG_IMAGE,
        installUrl: url,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
        author: { '@id': `${SITE_URL}/#founder` },
        publisher: { '@id': `${SITE_URL}/#organization` },
        dateModified: LAST_UPDATED,
        ...(opts.featureList?.length ? { featureList: opts.featureList } : {}),
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}/#faq`,
        name: `${opts.name} — common questions`,
        description: opts.description,
        url,
        inLanguage: 'en',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntityOfPage: url,
        about: { '@type': 'Thing', name: opts.name },
        author: { '@id': `${SITE_URL}/#founder` },
        publisher: { '@id': `${SITE_URL}/#organization` },
        dateModified: LAST_UPDATED,
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  }
}

/** WebPage (speakable) + BreadcrumbList for an informational page. */
export function pageJsonLd(opts: {
  slug: string
  name: string
  description: string
  breadcrumb: { name: string; path: string }[]
  type?: string
}) {
  const url = opts.slug ? `${SITE_URL}/${opts.slug}` : SITE_URL
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': opts.type ?? 'WebPage',
        '@id': `${url}/#webpage`,
        url,
        name: opts.name,
        description: opts.description,
        inLanguage: 'en',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        author: { '@id': `${SITE_URL}/#founder` },
        publisher: { '@id': `${SITE_URL}/#organization` },
        dateModified: LAST_UPDATED,
        breadcrumb: { '@id': `${url}/#breadcrumb` },
        mainEntityOfPage: url,
        about: { '@type': 'Thing', name: opts.name, description: opts.description },
        image: OG_IMAGE,
        primaryImageOfPage: OG_IMAGE,
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['.definition-lead', '.definition-list'],
        },
      },
      breadcrumbJsonLd(opts.breadcrumb, url),
    ],
  }
}
