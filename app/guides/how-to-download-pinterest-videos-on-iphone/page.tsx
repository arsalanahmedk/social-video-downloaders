import type { Metadata } from 'next'
import { GuideLayout } from '../guide-layout'

export const metadata: Metadata = {
  title: 'How to Download Pinterest Videos on iPhone (Safari, No App)',
  description:
    'Download Pinterest videos on iPhone without an app: copy the pin.it link, save the MP4 in Safari, and move it from Files to Photos.',
  alternates: { canonical: '/guides/how-to-download-pinterest-videos-on-iphone' },
  openGraph: {
    url: '/guides/how-to-download-pinterest-videos-on-iphone',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'SocialVideoDownloader' }],
  },
}

export default function GuidePage() {
  return (
    <GuideLayout
      title="How to Download Pinterest Videos on iPhone"
      description="Pinterest has no universal download button, and on iPhone the file lands in Files instead of Photos. This guide covers the built-in Download option, the Safari downloader flow, and the exact steps that put the MP4 in your camera roll."
      currentSlug="how-to-download-pinterest-videos-on-iphone"
    >
      <p>
        Pinterest videos are easy to watch and oddly hard to keep. There is no
        download button on most Pins, and the two things that look like
        solutions — saving a Pin to a board, and tapping Download where it
        appears — do different things. Saving to a board bookmarks the Pin
        inside Pinterest; it puts no file on your phone. Downloading, where
        the creator allows it, saves a file — but on iPhone that file lands in
        the Files app, not in Photos, so it feels missing until you move it.
        This guide sorts out which is which, then gives the exact iPhone flow
        for each route, with no app install and no login.
      </p>
      <p>
        The limit that shapes everything here: only public Pins can be
        downloaded, and only when the video is hosted on Pinterest itself.
        Videos embedded from YouTube, Vimeo, or another site belong to that
        site, and the creator can disable downloads on any Pin. When either is
        true, no step below will produce a file, and the honest pages for each
        platform say so.
      </p>

      <h2 id="first-check-the-built-in-download-option" className="text-2xl sm:text-3xl font-bold text-slate-900 pt-6">First, check the built-in Download option</h2>
      <p>
        Open the video Pin in the Pinterest app, tap the share icon, and look
        for Download in the share menu. For full-screen 9:16 video Pins where
        the creator has left downloads enabled, tapping it saves the video to
        your camera roll directly — the simplest route there is, and the one
        to try first. Two catches come with it. The saved file carries a small
        watermark with the creator&apos;s username, because Pinterest adds it
        to downloaded Pins. And the option simply is not there for Pins where
        the creator disabled downloads, for videos embedded from external
        sites, or for older Pins — in those cases no setting on your side
        brings it back, and the downloader method below is the route instead.
      </p>
      <p>
        If the Download option is missing, do not assume the Pin cannot be
        saved at all. The creator&apos;s setting controls the in-app button,
        not whether the public Pin page serves a video file. Copy the link
        instead: tap the share icon, choose Copy Link, and you will usually
        get a short pin.it link. That short link is a complete address — paste
        it exactly as copied, without expanding it or stripping its tracking
        parameters, and the downloader follows it to the Pin.
      </p>

      <h2 id="the-safari-downloader-flow" className="text-2xl sm:text-3xl font-bold text-slate-900 pt-6">The Safari downloader flow</h2>
      <p>
        Open Safari — the real Safari app, not the in-app browser Pinterest
        opens from messages — go to the Pinterest video downloader, paste the
        pin.it link, and submit it. The tool reads the public Pin page and
        lists the video files Pinterest serves, sharpest first with real file
        sizes. Pick the sharpest MP4 for editing or a big screen, or a smaller
        one for phone viewing. Check the preview before saving: make sure it
        is the right video, with sound, at the length you expect. One honest
        limit to know about: some Pins are served only as adaptive streams
        with no plain MP4 file, and those cannot be offered as a simple
        download — if the tool lists no MP4, the Pin is one of those, and
        screen recording below is the fallback.
      </p>
      <p>
        Tap Download. Safari saves the MP4 to the Files app, in Downloads —
        not to Photos. Open Files, go to Browse, then Downloads, and open the
        video. Tap the share icon and choose Save Video. It now appears in
        Photos under Recents and in the Videos album. If the Save Video action
        is absent, the file&apos;s format cannot be imported into Photos as
        it stands — keep it in Files and play it from there, or re-download
        and pick a different listed format. Do the move immediately: a file
        left in Downloads is a file you will search for later, and Files
        search finds it fastest by the name you give it, so rename it with the
        Pin&apos;s subject before you forget what it was.
      </p>

      <h2 id="screen-recording-the-fallback-that-always-works" className="text-2xl sm:text-3xl font-bold text-slate-900 pt-6">Screen recording: the fallback that always works</h2>
      <p>
        When no download route produces a file — adaptive-stream Pins,
        externally embedded videos, disabled downloads — screen recording
        still works, because it captures what you can see. Add Screen
        Recording to Control Center if it is not there, open the Pin, start
        recording, play the video in full screen, and stop when it ends. The
        recording lands in Photos automatically, in Recents and in the Screen
        Recordings album. The costs are real: lower quality than the file
        itself, any notification that pops up is captured too, and you must
        trim the seconds at the start and end where Control Center is
        visible. Use it as the last resort, not the first choice — and only
        with the same permission rule as every other method in this guide.
      </p>

      <h2 id="when-the-pin-will-not-download" className="text-2xl sm:text-3xl font-bold text-slate-900 pt-6">When the Pin will not download</h2>
      <p>
        Four causes cover nearly every failure. First, the video is embedded
        from another platform — YouTube, Vimeo, or a shop site — so Pinterest
        serves a player, not a file; download it from the source platform
        instead. Second, the Pin was deleted or the board went private after
        you copied the link. Third, the link is wrong: a board link, a search
        link, or a pin.it link cut off mid-code by a chat app will not resolve
        — re-copy from the Pin&apos;s own page. Fourth, the Pin is
        adaptive-stream-only, with no plain MP4: the tool lists nothing
        downloadable, and screen recording is the honest fallback. If the Pin
        plays in a private browser window, the link is good and the Pin is
        public; if Pinterest shows an unavailable page, the Pin is gone or
        private and no retry will help.
      </p>
      <p>
        A final note on use. Downloading a Pin&apos;s video does not give you
        rights in it. Keeping a copy for your own offline viewing is one
        thing; reposting it, using it in your own content, or using it
        commercially needs the creator&apos;s permission. When in doubt, save
        the Pin to a board or share the original Pin instead — both credit the
        creator automatically and never need a file.
      </p>
    </GuideLayout>
  )
}
