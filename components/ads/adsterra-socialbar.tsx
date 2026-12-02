// Adsterra SocialBar ad unit (SocialBar_1), added 2 Dec 2026. The unit is a
// single loader script that renders a floating bar over the page. It is
// placed EXACTLY as Adsterra supplies it — a plain script tag in the page
// HTML, rendered by the root layout — not injected via useEffect: dynamic
// injection left the bar invisible in a live browser check on 2 Dec 2026,
// because the loader relies on its position in the parsed document.
// Production only, matching the Google Analytics gating in app/layout.tsx,
// so local dev never generates ad impressions. The script URL is a public
// publisher placement by design.
const SOCIALBAR_SRC =
  'https://bicea.org/14/c6163f6a3c728269a38d0c59ff6c88ba'

export function AdsterraSocialBar() {
  if (process.env.NODE_ENV !== 'production') return null

  return <script data-cfasync="false" src={SOCIALBAR_SRC} />
}
