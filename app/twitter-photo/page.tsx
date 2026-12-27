import type { Metadata } from 'next'
import { SpecializedToolPage, ToolPageConfig } from '@/components/downloader/specialized-tool-page'

export const metadata: Metadata = {
  title: 'Twitter Photo Downloader | Save X Post Images Full Size',
  description: 'Download photos from public X (Twitter) posts as JPG files in full size. Save every image in a tweet — no login, no app.',
  alternates: { canonical: '/twitter-photo' },
  openGraph: {
    title: 'Twitter Photo Downloader | Save X Post Images Full Size | SocialVideoDownloader',
    description: 'Download photos from public X (Twitter) posts as JPG files in full size. Save every image in a tweet — no login, no app.',
    url: '/twitter-photo',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'SocialVideoDownloader' }],
  },
}

const config: ToolPageConfig = {
  slug: 'twitter-photo',
  title: 'Twitter Photo Downloader',
  headline: 'X (Twitter) Photo Downloader',
  subtitle: 'Save every photo attached to a public X post as a JPG in the full size X serves — up to four images per post, each as its own file. No login, no app, no payment.',
  badge: 'X PHOTO SAVER',
  accentColor: '#1DA1F2',
  targetPlatformId: 'twitter',
  targetPlatformName: 'X (Twitter)',
  sampleUrl: 'https://x.com/username/status/1234567890',
  inputPlaceholder: 'Paste X / Twitter post link...',
  primaryMediaType: 'image',
  features: [
    { title: 'Full-Size JPG', desc: 'Returns the full-size image X serves for the post, not the small timeline thumbnail — so the saved file is sharp enough to zoom, crop, or reuse as a reference.' },
    { title: 'All Photos in a Post', desc: 'X allows up to four photos per post. Each attached photo is listed separately, so you can save the whole set or just the ones you need, each as its own JPG.' },
    { title: 'No Login, No App', desc: 'Public posts only, no account needed, nothing to install. The tool reads the public post page and never asks for credentials.' },
    { title: 'x.com & twitter.com Links', desc: 'Accepts both domains, plus mobile links and links copied from the share sheet, normalizing each one to the post it came from.' },
    { title: 'Phone and Desktop Ready', desc: 'Works in any modern browser. On phones the JPGs land in Downloads or the gallery; on desktop they land in the browser download folder.' },
    { title: 'Videos & GIFs Kept Separate', desc: 'A post carrying a video belongs on the video downloader, and an animated GIF on the GIF downloader — this page stays focused on still photos, so results are never mixed up.' }
  ],
  steps: [
    { step: '01', title: 'Copy Post Link', desc: 'Open the post on its own page, tap Share, and choose Copy Link. A profile link or a search-results link will not resolve — use the individual post’s link.' },
    { step: '02', title: 'Paste in SocialVideoDownloader', desc: 'Paste the link into the photo downloader box above and press Download Now. The tool reads the public post page and lists the photos attached to it.' },
    { step: '03', title: 'Pick the Images', desc: 'Download all the photos in the post, or just the ones you need. Each saves as its own JPG, in the order the photos appear in the post.' },
    { step: '04', title: 'Download JPG', desc: 'Click Download for each image. On a phone, check Downloads or the gallery; on desktop, check the browser download folder.' },
    { step: '05', title: 'Name the Files', desc: 'Rename the files right after downloading with the author and subject, so multi-photo sets stay together and you know where every image came from.' }
  ],
  faqs: [
    { q: 'Can I download photos from protected accounts?', a: 'No. Protected accounts show their posts only to approved followers, so the post page is behind a login wall and no legitimate tool can fetch it. Ask the account owner to share the photo directly.' },
    { q: 'How many photos can one post have?', a: 'Up to four. All attached photos are listed separately, in post order, and each downloads as its own JPG file.' },
    { q: 'What size will the photos be?', a: 'The full size X serves for that post. X itself caps very large uploads, so the file is the largest version X displays — never upscaled by the downloader.' },
    { q: 'What if the post has a GIF or a video instead?', a: 'Use the matching tool: animated GIFs belong on the Twitter GIF downloader, and videos on the Twitter video downloader. This page handles still photos only.' },
    { q: 'Do x.com and twitter.com links both work?', a: 'Yes. Both domains, mobile links, and share-sheet links are accepted and normalized to the same post.' },
    { q: 'Can I download photos on iPhone or Android?', a: 'Yes, files save directly to your device. On iPhone, move a JPG from Files to Photos if it does not appear in the gallery; on Android, the gallery usually picks it up automatically.' },
    { q: 'Will the poster know I downloaded their photo?', a: 'No. X does not notify people about downloads through web tools. Viewing the post counts only as an anonymous view.' },
    { q: 'Can I repost or use a downloaded photo commercially?', a: 'Only with the creator’s permission. Downloading does not give you publishing rights, and credit alone does not replace permission. Ask first and get the answer in writing.' }
  ],
  relatedTools: [
    { title: 'Twitter Video Downloader', href: '/twitter-video', badge: 'X Videos' },
    { title: 'Twitter GIF Downloader', href: '/twitter-gif', badge: 'GIF to MP4' },
    { title: 'Instagram Photo Downloader', href: '/instagram-photo', badge: 'High-Res JPG' }
  ]
}

export default function TwitterPhotoPage() {
  return <SpecializedToolPage config={config} />
}
