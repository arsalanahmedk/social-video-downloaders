import type { Metadata } from 'next'
import { SpecializedToolPage, ToolPageConfig } from '@/components/downloader/specialized-tool-page'

export const metadata: Metadata = {
  title: 'Instagram Video Downloader | Save Feed Videos in HD MP4',
  description: 'Download public Instagram feed videos, Reels and carousel clips in HD MP4. Free, no login, no app — paste any public Instagram video link.',
  alternates: { canonical: '/instagram-video' },
  openGraph: {
    title: 'Instagram Video Downloader | Save Feed Videos in HD MP4 | SocialVideoDownloader',
    description: 'Download public Instagram feed videos, Reels and carousel clips in HD MP4. Free, no login, no app — paste any public Instagram video link.',
    url: '/instagram-video',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'SocialVideoDownloader' }],
  },
}

const config: ToolPageConfig = {
  slug: 'instagram-video',
  title: 'Instagram Video Downloader',
  headline: 'Instagram Video Downloader',
  subtitle: 'Save any public Instagram video — a feed post, a Reel, or a video slide inside a carousel — as the original MP4 file Instagram streams to viewers. Paste the post link, pick the quality Instagram serves, and keep the file. No login, no app install, and no watermark added by us: Instagram does not stamp its served files, so what you download is the clean original, including any text the creator burned into the video itself.',
  badge: 'INSTAGRAM VIDEO EXTRACTOR',
  accentColor: '#E1306C',
  targetPlatformId: 'instagram',
  targetPlatformName: 'Instagram',
  sampleUrl: 'https://www.instagram.com/p/C8XYZ1234/',
  inputPlaceholder: 'Paste Instagram video link (e.g., https://instagram.com/p/...)',
  primaryMediaType: 'video',
  features: [
    { title: 'Feed Videos, Reels, and TV', desc: 'Accepts every Instagram video link shape: /p/ feed posts, /reel/ Reels, and legacy /tv/ links. If the post is a video Instagram serves publicly, this page handles it — Reels have their own dedicated page with Reel-specific guidance.' },
    { title: 'Carousel Video Slides', desc: 'A carousel post can mix photos and video clips. Video slides resolve as MP4 files, in the order they appear in the post. Photo slides in the same carousel belong on the Instagram photo downloader, which saves them as full-resolution JPGs.' },
    { title: 'Original Quality, As Served', desc: 'You get the file Instagram streams: the same resolution and bitrate viewers see, up to the quality the creator uploaded. Nothing is re-encoded or upscaled, so a video uploaded in 720p cannot honestly be offered in 1080p.' },
    { title: 'No Watermark Added', desc: 'Instagram does not stamp a watermark on the video files it serves, and neither do we. The downloaded file carries no extra logo or username overlay. Text the creator added inside the video itself stays, as it should.' },
    { title: 'Audio Included, Or Audio Only', desc: 'Video downloads keep the original soundtrack in sync. If you only need the sound — a song, a voiceover, a trending audio — the audio-only MP3 option saves just the track as a small file.' },
    { title: 'Public Posts Only', desc: 'Only videos from public accounts can be downloaded. Private accounts, close-friends posts, and deleted videos are out of reach, by design, and no login is ever requested.' }
  ],
  steps: [
    { step: '01', title: 'Copy the Video Link', desc: 'In Instagram, open the public video post, tap the share icon (paper plane), and choose Copy Link. On desktop, copy the link from the address bar while the post is open. Feed posts use /p/, Reels use /reel/ — both work here.' },
    { step: '02', title: 'Paste in Downloader', desc: 'Paste the link into the input field above and press Download Now. The tool reads the public post page and lists the video and audio formats Instagram serves for it.' },
    { step: '03', title: 'Pick a Quality', desc: 'Choose the highest resolution offered for editing or big screens, or the smaller option for phone viewing. Carousel posts list each video slide separately — download the slides you need.' },
    { step: '04', title: 'Save the Video', desc: 'Tap the download button next to your chosen format. On iPhone the file lands in the Files app; on Android it appears in Downloads and your gallery.' },
    { step: '05', title: 'Check Before You Rely On It', desc: 'Play the file once: sound in sync, full length, correct resolution. If it stutters, re-download on stable Wi-Fi — the fault is usually the connection, not the video.' }
  ],
  faqs: [
    { q: 'Does this download Instagram Reels too?', a: 'Yes — /reel/ links work on this page. Reels also have a dedicated downloader with Reel-specific steps and FAQs; either page resolves the same file. Use whichever page matches what you searched for.' },
    { q: 'Can I download videos from private accounts?', a: 'No. Only public posts can be downloaded, and no legitimate tool can fetch content from an account you cannot view. Private accounts, close-friends posts, and deleted videos are out of reach by design.' },
    { q: 'Will the downloaded video have a watermark?', a: 'No watermark is added. Instagram serves its video files clean, without the overlay its in-app download button adds to Reels, and this tool returns that same file. Any text or logo the creator placed inside the video itself remains part of the picture.' },
    { q: 'What about carousel posts with several videos?', a: 'Each video slide in a carousel resolves separately, in post order. Download the slides you need one by one. Photo slides in the same carousel are images — save those through the Instagram photo downloader instead.' },
    { q: 'Can I save just the audio from an Instagram video?', a: 'Yes. After resolving the link, choose the audio-only MP3 option to save the soundtrack — a song, a voiceover, or a trending sound — as a small file you can keep as an editing reference.' },
    { q: 'Why will an Instagram video not download?', a: 'The usual reasons are that the post is not public, it was deleted, the account went private, or the link is incomplete. Open the link in a private browser window: if Instagram shows “Sorry, this page isn’t available”, the post is gone. Otherwise, copy the link again directly from the post.' },
    { q: 'Can I repost a downloaded Instagram video?', a: 'Only with the creator’s permission. Downloading does not transfer any rights. Credit the creator, link the original post, and ask first — most creators agree when asked properly and credited visibly.' }
  ],
  relatedTools: [
    { title: 'Instagram Reels Downloader', href: '/instagram-reels', badge: 'Reels in HD' },
    { title: 'Instagram Photo Downloader', href: '/instagram-photo', badge: 'High-Res JPG' },
    { title: 'Instagram Stories Downloader', href: '/instagram-stories', badge: 'Stories & Highlights' }
  ]
}

export default function InstagramVideoPage() {
  return <SpecializedToolPage config={config} />
}
