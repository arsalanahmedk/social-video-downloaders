import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPlatform, platforms } from '@/lib/platforms/registry'
import { PlatformDownloader } from '@/components/downloader/platform-downloader'
import { NeurexNavbar } from '@/components/neurex/neurex-navbar'
import { NeurexFooter } from '@/components/neurex/neurex-footer'

export function generateStaticParams(): { platform: string }[] {
  const params: { platform: string }[] = platforms.map((platform) => ({ platform: platform.id }))
  params.push({ platform: 'x' })
  return params
}

export async function generateMetadata({ params }: { params: Promise<{ platform: string }> | { platform: string } }): Promise<Metadata> {
  const resolvedParams = await Promise.resolve(params)
  const platform = getPlatform(resolvedParams.platform)
  if (!platform) return {}

  return {
    title: `${platform.name} Downloader | High Quality Public Media`,
    description: `Download public ${platform.name} videos, reels, photos, and audio in the quality the platform provides. Free, and no sign-up needed.`,
    alternates: {
      canonical: `/${platform.id}`
    },
    openGraph: {
      title: `${platform.name} Downloader | SocialVideoDownloader`,
      description: platform.description,
      url: `https://www.socialvideodownloader.online/${platform.id}`,
      siteName: 'SocialVideoDownloader',
      type: 'website',
      images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'SocialVideoDownloader' }]
    }
  }
}

export default async function PlatformPage({ params }: { params: Promise<{ platform: string }> | { platform: string } }) {
  const resolvedParams = await Promise.resolve(params)
  const platform = getPlatform(resolvedParams.platform)
  if (!platform) notFound()

  return (
    <div className="min-h-screen bg-[#030712] font-sans antialiased text-slate-900 selection:bg-yellow-400 selection:text-black">
      <NeurexNavbar />
      <main>
        <PlatformDownloader platform={platform} />
      </main>
      <NeurexFooter />
    </div>
  )
}