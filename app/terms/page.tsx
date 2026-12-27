import type { Metadata } from 'next'
import { NeurexNavbar } from '@/components/neurex/neurex-navbar'
import { Breadcrumbs, Byline } from '@/components/seo/answer-section'
import { pageJsonLd } from '@/lib/seo'
import { NeurexFooter } from '@/components/neurex/neurex-footer'
import { ShieldCheck, Scale, FileText } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Terms of Service & Fair Use | SocialVideoDownloader',
  description: 'Terms of service for SocialVideoDownloader: public content only, download only what you own or have permission to save, and respect each platform’s rules.',
  alternates: { canonical: '/terms' },
  openGraph: {
    title: 'Terms of Service & Fair Use | SocialVideoDownloader',
    description: 'Terms of service for SocialVideoDownloader: public content only, download only what you own or have permission to save, and respect each platform’s rules.',
    url: '/terms',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'SocialVideoDownloader' }],
  },
}

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#030712] font-sans antialiased text-slate-900 selection:bg-yellow-400 selection:text-black">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd({ slug: 'terms', name: 'Terms and Fair Use', description: 'Terms for using SocialVideoDownloader: public posts only, personal use, creator rights, and platform terms still apply.', type: 'WebPage', breadcrumb: [{ name: 'Home', path: '/' }, { name: 'Terms and Fair Use', path: '/terms' }] })) }} />
      <NeurexNavbar />

      <main>
        <div className="bg-[#030712] px-4 sm:px-6 lg:px-8 pt-6">
          <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <Breadcrumbs dark items={[{ name: 'Home', path: '/' }, { name: 'Terms and Fair Use', path: '/terms' }]} />
            <Byline dark />
          </div>
        </div>
        {/* Dark Hero Section */}
        <section className="relative bg-[#030712] text-white pt-16 pb-20 overflow-hidden border-b border-white/5">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] pointer-events-none opacity-40">
            <div className="absolute top-[-80px] right-1/4 w-[450px] h-[450px] rounded-full bg-blue-600/30 blur-[120px] animate-pulse-glow" />
          </div>

          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/20 animate-border-glow text-xs font-semibold text-blue-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <Scale size={14} /> Legal &amp; Usage Terms
            </div>

            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white leading-tight">
              Terms of Service
            </h1>

            <p className="definition-lead text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Last Updated: September 2026. Please read these terms carefully before utilizing the SocialVideoDownloader platform.
            </p>
          </div>
        </section>

        {/* Legal Content Section */}
        <section className="bg-white py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto bg-[#f8fafc] border border-slate-200/80 rounded-[32px] p-8 sm:p-14 shadow-sm space-y-8 text-slate-700 leading-relaxed">
            
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-slate-950 tracking-tight">1. Acceptance of Terms</h2>
              <p className="text-slate-600 text-base">
                By accessing or using SocialVideoDownloader, you agree to be bound by these Terms of Service and all applicable local, national, and international laws. If you do not agree with any part of these terms, you are prohibited from using the service.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-slate-950 tracking-tight" id="fair-use">2. Permitted Use &amp; Fair Use Policy</h2>
              <p className="text-slate-600 text-base">
                SocialVideoDownloader is provided exclusively for personal, educational, non-commercial archiving, and fair-use research purposes. You agree to only download content for which you:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-slate-600">
                <li>Are the copyright holder or authorized licensee; or</li>
                <li>Have obtained explicit permission from the copyright owner; or</li>
                <li>Are exercising recognized legal fair use or fair dealing rights under applicable law.</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-slate-950 tracking-tight">3. Absolute Technical Limitations</h2>
              <p className="text-slate-600 text-base">
                SocialVideoDownloader strictly prohibits and does not facilitate:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-slate-600">
                <li>Bypassing or attempting to bypass account authentication, passwords, or paywalls.</li>
                <li>Accessing content from private, unlisted, or restricted accounts.</li>
                <li>Circumventing Digital Rights Management (DRM) or technical protection measures.</li>
                <li>Automated scraping or mass-harvesting in violation of platform terms.</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-slate-950 tracking-tight" id="dmca">4. DMCA &amp; Copyright Infringement Notice</h2>
              <p className="text-slate-600 text-base">
                SocialVideoDownloader does not host any media on its servers; it operates as an ephemeral routing tool connecting to publicly accessible content. If you believe that your copyrighted work is being referenced improperly, copyright owners may submit takedown requests to our designated agent.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-slate-950 tracking-tight">5. Disclaimer of Warranties</h2>
              <p className="text-slate-600 text-base">
                SocialVideoDownloader is provided &ldquo;as is&rdquo; without warranties of any kind, whether express or implied. We do not guarantee uninterrupted access, absence of platform rate limits, or availability of specific resolution streams.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-slate-950 tracking-tight">6. Acceptable Use</h2>
              <p className="text-slate-600 text-base">
                You agree not to use the service to harass, impersonate, or defame any person; to download content for the purpose of misrepresenting it as your own; to attempt to disrupt the service, probe its infrastructure, or submit malicious links; or to use automated tools to harvest media at scale. Reasonable personal use — pasting links one at a time, as a person would — is welcome. Bulk scraping, bot traffic, and attempts to bypass rate limits are not, and may result in your requests being blocked.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-slate-950 tracking-tight">7. Service Availability &amp; Platform Changes</h2>
              <p className="text-slate-600 text-base">
                The service depends on the public pages of third-party platforms, and those platforms change how they serve media without notice. A tool page that works today may stop working tomorrow because a platform changed its systems, blocked server requests, or placed content behind a login. We work to keep the tool pages accurate and to say plainly where a platform is unreliable, but we cannot guarantee that any particular platform will keep working, and we are not liable for a platform&apos;s decision to restrict access to its own content.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-slate-950 tracking-tight">8. Limitation of Liability</h2>
              <p className="text-slate-600 text-base">
                To the fullest extent permitted by law, SocialVideoDownloader and its operator are not liable for any indirect, incidental, or consequential damages arising from your use of the service, including any loss arising from your reuse of downloaded content. You are responsible for how you use downloaded media: if you republish someone else&apos;s work without permission and face a copyright claim, that responsibility is yours, not ours. Nothing in these terms limits liability that cannot legally be limited.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-slate-950 tracking-tight">9. Changes to These Terms &amp; Contact</h2>
              <p className="text-slate-600 text-base">
                We may update these terms from time to time, and the updated version will be posted on this page with a revised date. Continued use of the service after an update means you accept the updated terms. Questions about these terms, or copyright notices under section 4, can be sent through the contact page.
              </p>
            </div>

          </div>
        </section>
      </main>

      <NeurexFooter />
    </div>
  )
}
