import { ImageResponse } from 'next/og'

export const alt = 'SocialVideoDownloader — free social media video downloader'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#F7F9FA',
          color: '#0E1B26',
          padding: '72px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', fontSize: 28, letterSpacing: 4, color: '#43586A' }}>
          SOCIALVIDEODOWNLOADER.ONLINE
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 92, fontWeight: 700, lineHeight: 1.02, letterSpacing: -3 }}>
            Free social media
          </div>
          <div style={{ display: 'flex', fontSize: 92, fontWeight: 700, lineHeight: 1.02, letterSpacing: -3 }}>
            video&nbsp;<span style={{ color: '#1450C8' }}>downloader</span>
          </div>
          <div style={{ display: 'flex', marginTop: 36, fontSize: 34, color: '#43586A' }}>
            Paste a public link. Pick MP4, MP3 or photo. No sign-up, no app install.
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 26, color: '#43586A' }}>
          Instagram · TikTok · YouTube Shorts · Facebook · Pinterest · X
        </div>
      </div>
    ),
    size,
  )
}
