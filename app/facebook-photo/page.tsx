import type { Metadata } from 'next'
import { SpecializedToolPage, ToolPageConfig } from '@/components/downloader/specialized-tool-page'

export const metadata: Metadata = {
  title: 'Facebook Photo Downloader | Save Public FB Photos',
  description: 'Download photos from public Facebook posts as JPG files in the quality Facebook serves. No login, no app — paste the link and save.',
  alternates: { canonical: '/facebook-photo' },
  openGraph: {
    title: 'Facebook Photo Downloader | Save Public FB Photos | SocialVideoDownloader',
    description: 'Download photos from public Facebook posts as JPG files in the quality Facebook serves. No login, no app — paste the link and save.',
    url: '/facebook-photo',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'SocialVideoDownloader' }],
  },
}

const config: ToolPageConfig = {
  slug: 'facebook-photo',
  title: 'Facebook Photo Downloader',
  headline: 'Facebook Photo Downloader',
  subtitle: 'Save photos from public Facebook posts as JPG files in the quality Facebook serves — no login, no app, no payment. Paste a photo or post link and download the image Facebook shows publicly.',
  badge: 'FB PHOTO SAVER',
  accentColor: '#0e5a8a',
  targetPlatformId: 'facebook',
  targetPlatformName: 'Facebook',
  sampleUrl: 'https://www.facebook.com/photo/?fbid=1234567890',
  inputPlaceholder: 'Paste Facebook photo or post link...',
  primaryMediaType: 'image',
  features: [
    { title: 'Public Photos as JPG', desc: 'Saves the photo file Facebook serves publicly, as a JPG, without screenshots, interface overlays, or watermarks added by the downloader.' },
    { title: 'Post & Photo Links', desc: 'Accepts photo-page links, post links carrying a photo, and links shared from the Facebook app, following redirects to the photo page automatically.' },
    { title: 'Quality As Served', desc: 'Returns the resolution Facebook displays publicly for that photo. Nothing is upscaled or recompressed by the downloader, so what you get is Facebook’s own version.' },
    { title: 'No Login Ever', desc: 'No account, no password, no app install. Only content Facebook shows without logging in can be saved, and no credentials are ever requested.' },
    { title: 'Phone and Desktop Ready', desc: 'Works in any modern browser. On phones the JPG lands in Downloads or the gallery; on desktop it lands in the browser download folder.' },
    { title: 'Public Posts Only', desc: 'Friends-only photos, private-group photos, and anything behind a login wall are out of reach, and no legitimate tool can fetch them.' }
  ],
  steps: [
    { step: '01', title: 'Copy Photo Link', desc: 'Open the photo on its own page, tap Share, and choose Copy Link. A link copied from the feed sometimes points at the feed itself rather than the photo, so open the photo first.' },
    { step: '02', title: 'Paste in SocialVideoDownloader', desc: 'Paste the link into the photo downloader box above and press Download Now. The tool reads the public page and lists the photo it found.' },
    { step: '03', title: 'Check the Preview', desc: 'Confirm the preview shows the photo you wanted before downloading. If a different image appears, the link pointed at the feed or a login-gated post — copy the photo’s own link and try again.' },
    { step: '04', title: 'Download JPG', desc: 'Click Download to save the JPG. On iPhone, move it from Files to Photos if it does not appear in the gallery; on Android, find it in Downloads.' },
    { step: '05', title: 'Name the File', desc: 'Rename the file right after downloading with the page name and subject, so you know where every saved photo came from when you look for it later.' }
  ],
  faqs: [
    { q: 'Can I download photos from private accounts or private groups?', a: 'No. Friends-only photos, private-group photos, and anything behind a login wall are not publicly accessible, and no legitimate tool can fetch them. Ask the poster to share the photo with you directly.' },
    { q: 'Why do I only get one photo from a multi-photo post?', a: 'The public page preview exposes a single image without a login, so the tool returns what Facebook serves publicly. Open each photo on its own page and download it separately for the rest of the set.' },
    { q: 'What quality will the photo be?', a: 'The resolution Facebook serves publicly for that photo, which varies by upload. Nothing is upscaled — for print quality, ask the creator for the original file.' },
    { q: 'Do share links from the Facebook app work?', a: 'Yes, when they resolve to a public photo page. If a shared link fails, open the photo in a browser, copy the link from the address bar, and paste that instead.' },
    { q: 'Can I download photos on iPhone or Android?', a: 'Yes, files save directly to your device. On iPhone, use the share button in Files to move a JPG into Photos; on Android, your gallery usually picks it up from Downloads automatically.' },
    { q: 'Can I download Facebook stories?', a: 'Rarely. Stories expire after 24 hours and are usually visible only to friends, so most story links fail. Ask the poster for the original file instead.' },
    { q: 'Will the poster know I downloaded their photo?', a: 'No. Facebook does not notify people about downloads through web tools. Viewing the photo in the app counts only as an anonymous view.' },
    { q: 'Can I repost or use a downloaded photo commercially?', a: 'Only with the creator’s permission. Downloading does not give you publishing rights, and credit alone does not replace permission. Ask first and get the answer in writing.' }
  ],
  relatedTools: [
    { title: 'Facebook Video Downloader', href: '/facebook-video', badge: 'Watch & Reels' },
    { title: 'Facebook Reels Downloader', href: '/facebook-reels', badge: 'Reels MP4' },
    { title: 'Instagram Photo Downloader', href: '/instagram-photo', badge: 'High-Res JPG' }
  ]
}

export default function FacebookPhotoPage() {
  return <SpecializedToolPage config={config} />
}
