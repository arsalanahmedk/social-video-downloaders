// HilltopAds MultiTag banner ad unit (Banner 300x250, desktop + mobile),
// zone created by Arsalan 2 Dec 2026. The code is placed EXACTLY as
// HilltopAds supplies it: an inline script that injects the loader next to
// itself, so it is rendered into the HTML (not injected via useEffect —
// the loader relies on document.currentScript at parse time).
// Production only, matching the Google Analytics gating in
// app/layout.tsx, so local dev never generates ad impressions.

const HILLTOPADS_CODE = `(function(bgknrwl){
var d = document,
    s = d.createElement('script'),
    l = d.currentScript || d.scripts[d.scripts.length - 1];
s.settings = bgknrwl || {};
s.src = "\\/\\/fond-appointment.com\\/bsXeVGsGd.GKlg0YYuWMcb\\/ZecmZ9bu\\/Z\\/Ubl_kiPLThct2GOhDhM\\/2sOaDEUTt\\/NtzjYd4OMdz\\/YS4yO\\/QE";
s.async = true;
s.referrerPolicy = 'no-referrer-when-downgrade';
l.parentNode.insertBefore(s, l);
})({})`

export function HilltopAdsBanner() {
  return (
    <section
      aria-label="Advertisement"
      className="bg-white px-4 py-10 sm:py-12"
    >
      <div className="mx-auto max-w-5xl">
        <p className="mb-3 text-center text-[11px] font-semibold uppercase tracking-widest text-slate-400">
          Advertisement
        </p>
        <div className="mx-auto flex min-h-[250px] w-full max-w-[300px] items-start justify-center overflow-hidden">
          {process.env.NODE_ENV === 'production' && (
            <script
              dangerouslySetInnerHTML={{ __html: HILLTOPADS_CODE }}
            />
          )}
        </div>
      </div>
    </section>
  )
}
