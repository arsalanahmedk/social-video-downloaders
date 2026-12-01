'use client'

import { useEffect, useRef } from 'react'

// Adsterra banner ad unit, approved 1 Dec 2026 (Placement ID 32592950).
// The loader script reads the global `atOptions` object and renders a
// 160x600 iframe where the script element sits, so the scripts are injected
// into this slot's container on mount (plain script tags in JSX do not
// reliably execute through React rendering). Production only, matching the
// Google Analytics gating in app/layout.tsx, so local dev never generates
// ad impressions. The key is a public publisher placement ID by design.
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

export function AdsterraBanner() {
  const slotRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') return
    const slot = slotRef.current
    if (!slot || slot.querySelector('script[data-adsterra]')) return

    window.atOptions = {
      key: AD_KEY,
      format: 'iframe',
      height: 600,
      width: 160,
      params: {},
    }

    const loader = document.createElement('script')
    loader.setAttribute('data-adsterra', 'banner-160x600')
    loader.setAttribute('data-cfasync', 'false')
    loader.src = `https://bicea.org/22/${AD_KEY}`
    slot.appendChild(loader)

    return () => {
      loader.remove()
      delete window.atOptions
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
        <div
          ref={slotRef}
          className="mx-auto flex min-h-[600px] w-[160px] items-start justify-center overflow-hidden"
        />
      </div>
    </section>
  )
}
