'use client'

import { useEffect } from 'react'

// Adsterra SocialBar ad unit (SocialBar_1), added 2 Dec 2026. The unit is a
// single loader script that renders a floating bar over the page, so it is
// injected once per page load from the root layout. Production only,
// matching the Google Analytics gating in app/layout.tsx, so local dev
// never generates ad impressions. The script URL is a public publisher
// placement by design.
const SOCIALBAR_SRC =
  'https://bicea.org/14/c6163f6a3c728269a38d0c59ff6c88ba'

export function AdsterraSocialBar() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') return
    if (document.querySelector('script[data-adsterra="socialbar"]')) return

    const loader = document.createElement('script')
    loader.setAttribute('data-adsterra', 'socialbar')
    loader.setAttribute('data-cfasync', 'false')
    loader.src = SOCIALBAR_SRC
    document.body.appendChild(loader)

    return () => {
      loader.remove()
    }
  }, [])

  return null
}
