'use client'

import { useEffect } from 'react'

// Adsterra banner ad unit, approved 1 Dec 2026 (Placement ID 32592950).
// The loader reads the global `atOptions` object and renders a 160x600
// iframe where its script element sits, so the code is placed EXACTLY as
// Adsterra supplies it: an inline `atOptions` script followed by the
// loader script, rendered into the HTML (not injected via useEffect —
// the loader relies on its position in the parsed document, and dynamic
// injection left the slot empty in a live browser check on 2 Dec 2026).
// The useEffect below only re-sets `atOptions` for client-side navigations
// to the homepage, where the script tags are created by React instead of
// the HTML parser. Production only, matching the Google Analytics gating
// in app/layout.tsx, so local dev never generates ad impressions. The key
// is a public publisher placement ID by design.
const AD_KEY = 'c0c054f554f037776b669594ade1e419'

type AtOptions = {
  key: string
  format: string
  height: number
  width: number
  params: Record<string, never>
}

declare global {
  interface Window {
    atOptions?: AtOptions
  }
}

const AT_OPTIONS: AtOptions = {
  key: AD_KEY,
  format: 'iframe',
  height: 600,
  width: 160,
  params: {},
}

export function AdsterraBanner() {
  useEffect(() => {
    if (process.env.NODE_ENV === 'production') {
      window.atOptions = AT_OPTIONS
    }
  }, [])

  return (
    <section
      aria-label="Advertisement"
      className="bg-white px-4 py-10 sm:py-12"
    >
      <div className="mx-auto max-w-5xl">
        <p className="mb-3 text-center text-[11px] font-semibold uppercase tracking-widest text-slate-400">
          Advertisement
        </p>
        <div className="mx-auto flex min-h-[600px] w-[160px] items-start justify-center overflow-hidden">
          {process.env.NODE_ENV === 'production' && (
            <>
              <script
                dangerouslySetInnerHTML={{
                  __html: `window.atOptions = ${JSON.stringify(AT_OPTIONS)};`,
                }}
              />
              <script
                data-cfasync="false"
                src={`https://bicea.org/22/${AD_KEY}`}
              />
            </>
          )}
        </div>
      </div>
    </section>
  )
}
