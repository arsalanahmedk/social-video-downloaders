import type { Metadata } from 'next'
import { SpecializedToolPage, ToolPageConfig } from '@/components/downloader/specialized-tool-page'

export const metadata: Metadata = {
  title: 'TikTok Photo Downloader | Save Slideshow Images as JPG',
  description: 'Download the images from a public TikTok photo post or slideshow as JPG files, in order. Reliable where TikTok videos fail — free, no login, no app.',
  alternates: { canonical: '/tiktok-photo' },
  openGraph: {
    title: 'TikTok Photo Downloader | Save Slideshow Images as JPG | SocialVideoDownloader',
    description: 'Download the images from a public TikTok photo post or slideshow as JPG files, in order. Reliable where TikTok videos fail — free, no login, no app.',
    url: '/tiktok-photo',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'SocialVideoDownloader' }],
  },
}

const config: ToolPageConfig = {
  slug: 'tiktok-photo',
  guideSlug: 'how-to-download-tiktok-photos',
  guideTitle: 'How to Download TikTok Photo Posts',
  title: 'TikTok Photo Downloader',
  headline: 'TikTok Photo Downloader',
  subtitle: 'Save every image from a public TikTok photo post — the swipeable carousels of still images set to music — as JPG files, in the order the creator arranged them. Photo posts download reliably through a dedicated proxy route, unlike TikTok videos, which TikTok frequently blocks from cloud servers. No login, no app install, and no watermark added: the images arrive exactly as TikTok serves them.',
  badge: 'TIKTOK PHOTO EXTRACTOR',
  accentColor: '#00f2fe',
  targetPlatformId: 'tiktok',
  targetPlatformName: 'TikTok',
  sampleUrl: 'https://www.tiktok.com/@creator/photo/723456789012345',
  inputPlaceholder: 'Paste TikTok photo link (tiktok.com/@user/photo/...)...',
  primaryMediaType: 'image',
  features: [
    { title: 'Every Slide, In Order', desc: 'A photo post is a stack of images played as a slideshow. The tool lists each slide in the creator’s order, so a travel set, a process thread, or a product range keeps its sequence when you save it.' },
    { title: 'Full-Resolution JPGs', desc: 'Slides arrive as JPG files at the resolution TikTok serves — the same images viewers swipe through — with no recompression or upscaling. What you see in the app is what you keep.' },
    { title: 'Reliable Where Videos Fail', desc: 'TikTok blocks most video requests from cloud server addresses, so video downloads fail often. Photo posts are fetched through a different proxy route that TikTok does not block the same way, so photo links usually resolve on the first try.' },
    { title: 'Photo Links, Not Video Links', desc: 'The link must say /photo/ in the address — that is how you know the post is a photo carousel. A /video/ link is a video post and belongs on the TikTok video downloader, where failures are common and stated honestly.' },
    { title: 'Soundtrack Stays Separate', desc: 'The music behind a photo post is a separate audio track. If you want the sound as well, save it through the TikTok audio downloader; the images on this page are stills, and no MP4 is generated from them.' },
    { title: 'Public Posts Only', desc: 'Only photo posts from public accounts can be downloaded. Private accounts and deleted posts are out of reach, by design, and no login is ever requested.' }
  ],
  steps: [
    { step: '01', title: 'Check It Is a Photo Post', desc: 'Open the post in TikTok. A photo post shows a photo icon, the images advance when you swipe, and there is usually a counter like “1/6”. The share link must contain /photo/ — if it says /video/, it is a video post instead.' },
    { step: '02', title: 'Copy the Photo Link', desc: 'Tap the share arrow on the post and choose Copy Link. If you copied the link from inside TikTok’s own browser, open it in Safari or Chrome first and copy it again — in-app browsers sometimes hand over a truncated link.' },
    { step: '03', title: 'Paste in Downloader', desc: 'Paste the photo link into the input field above and press Download Now. The tool fetches the post through the proxy route and lists every slide image.' },
    { step: '04', title: 'Save Each Slide', desc: 'Download the slides you want, one by one, in order. On iPhone the JPGs land in the Files app — use the share button to move them to Photos; on Android they appear in Downloads and your gallery.' },
    { step: '05', title: 'Check the Set', desc: 'Open the saved images and count them against the post’s counter (for example 6 slides for “1/6”). If a slide is missing, re-paste the link — a single retry usually completes the set.' }
  ],
  faqs: [
    { q: 'What is the difference between a TikTok photo post and a video?', a: 'A photo post is a stack of still images TikTok plays as a swipeable slideshow, usually with a soundtrack; its link contains /photo/. A video post is a moving clip and its link contains /video/. Photo posts download reliably here; videos frequently fail because TikTok blocks cloud server requests.' },
    { q: 'Can I download a TikTok photo post as a video (MP4)?', a: 'No — and no honest tool should claim otherwise. A photo post has no video file behind it, only still images and a separate soundtrack. Save the slides as JPGs here, and the sound separately through the TikTok audio downloader if you need it.' },
    { q: 'Do the images keep their original quality?', a: 'Yes, as served. The JPGs are the images TikTok streams to viewers, at TikTok’s resolution, with no recompression or upscaling applied. A soft source image stays soft — it is the same file viewers see.' },
    { q: 'Why does my link not work?', a: 'The usual causes are a /video/ link pasted here by mistake, a link copied inside TikTok’s in-app browser, or a post that is private or deleted. Open the link in Safari or Chrome: if TikTok shows the photo carousel, copy the address again and retry.' },
    { q: 'Can I download photo posts from private accounts?', a: 'No. Only public posts can be downloaded. Private accounts and deleted posts are out of reach by design, and no login is ever requested.' },
    { q: 'Can I repost someone’s TikTok photos?', a: 'Only with the creator’s permission. Downloading does not transfer any rights — photographers in particular make their living from these images. Keep them for personal reference unless you have permission, and credit the creator if you feature them publicly.' }
  ],
  relatedTools: [
    { title: 'TikTok Video Downloader', href: '/tiktok-no-watermark', badge: 'Zero Watermark' },
    { title: 'TikTok Audio Downloader', href: '/tiktok-audio', badge: 'Sounds as MP3' },
    { title: 'Instagram Photo Downloader', href: '/instagram-photo', badge: 'High-Res JPG' }
  ]
}

export default function TikTokPhotoPage() {
  return <SpecializedToolPage config={config} />
}
