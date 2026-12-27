import type { Metadata } from 'next'
import { GuideLayout } from '../guide-layout'

export const metadata: Metadata = {
  title: 'How to Save Instagram Reels to Your Camera Roll',
  description:
    'Save Instagram Reels to your camera roll: what the Save bookmark does, the built-in Download option, and the downloader method for clean files.',
  alternates: { canonical: '/guides/how-to-save-instagram-reels-to-camera-roll' },
  openGraph: {
    url: '/guides/how-to-save-instagram-reels-to-camera-roll',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'SocialVideoDownloader' }],
  },
}

export default function GuidePage() {
  return (
    <GuideLayout
      title="How to Save Instagram Reels to Your Camera Roll"
      description="Tapping Save on a Reel only bookmarks it inside Instagram — it puts no file on your phone. This guide shows every route that actually ends with the video in your camera roll or gallery, and what each one costs in quality, watermark, and sound."
      currentSlug="how-to-save-instagram-reels-to-camera-roll"
    >
      <p>
        The question behind this guide is narrower than &ldquo;how do I
        download a Reel&rdquo;: it is &ldquo;how do I get the video file into
        my camera roll or gallery, where I can watch it offline, edit it, or
        find it in Photos?&rdquo; Instagram&apos;s Save button does not do
        that. Save is a bookmark — the Reel stays inside Instagram, in your
        Saved collection, and nothing lands on your phone. Every method that
        actually produces a file is covered below, in the order to try them,
        with the trade-off each one carries: watermark, missing music, or
        extra steps. Only public Reels can be saved as files by any method
        here; private Reels cannot, and no step below changes that.
      </p>

      <h2 id="the-built-in-download-option-and-what-it-costs" className="text-2xl sm:text-3xl font-bold text-slate-900 pt-6">The built-in Download option — and what it costs</h2>
      <p>
        Open the Reel, tap the share icon (the paper plane), and look for
        Download in the share sheet. For your own Reels it is always there.
        For someone else&apos;s public Reel it appears only when the creator
        has left downloads on — under-18 public accounts have it off by
        default, and any creator can switch it off for a single Reel, in
        which case no setting on your side brings it back. Tapping it saves
        the video straight to your camera roll or gallery, which is the
        simplest route there is. The costs are printed on the file itself:
        Instagram burns in its watermark, the creator&apos;s username, and an
        audio credit, and music from Instagram&apos;s library is often removed
        or silenced in the downloaded file because of licensing. If you need
        a clean copy with the soundtrack intact, skip to the downloader
        method below instead.
      </p>
      <p>
        Two more built-in routes exist for your own Reels. Before posting,
        while the Reel is still a draft, tap the download arrow at the top of
        the editor: the saved file has no watermark, because nothing has been
        posted yet — but library music is not saved with it, for the same
        licensing reason. After posting, Instagram can save a copy of
        everything automatically: in your profile menu, under Settings and
        activity, find Archiving and downloading and turn on the save-original
        options. That covers future posts only, and the same watermark and
        music limits apply to the saved copies.
      </p>

      <h2 id="the-downloader-method-clean-file-soundtrack-included" className="text-2xl sm:text-3xl font-bold text-slate-900 pt-6">The downloader method: clean file, soundtrack included</h2>
      <p>
        For a public Reel whose Download option is missing, switched off, or
        watermarked, the downloader route gives you the file Instagram
        serves, without the burned-in watermark and with the soundtrack as
        served. Open the Reel, tap the share icon, and tap Copy Link. Then
        open a real browser — Safari on iPhone, Chrome on Android, not an
        in-app browser — go to the Instagram Reels downloader, paste the
        link, and submit it. Pick the MP4 quality offered and tap Download.
        On iPhone the file lands in the Files app, in Downloads: open Files,
        open the video, tap the share icon, and choose Save Video to move it
        into Photos. On Android it lands in Downloads and your gallery
        usually picks it up automatically; if not, open it from the file
        manager and share it to the gallery app. Play it once before relying
        on it: sound in sync, full length, correct video.
      </p>
      <p>
        This route works for public Reels from any account, needs no login
        and no app install, and the file is the one Instagram serves rather
        than a re-encoded copy — which is why it is sharper than a screen
        recording. What it cannot do is fetch private Reels, Reels from
        private accounts, or Reels the creator has deleted. If the Reel plays
        in a private browser window, the link is good and the Reel is public;
        if Instagram shows an unavailable page, the Reel is gone or private
        and no retry will help.
      </p>

      <h2 id="screen-recording-the-fallback" className="text-2xl sm:text-3xl font-bold text-slate-900 pt-6">Screen recording: the fallback</h2>
      <p>
        When every download route is closed — downloads switched off, private
        account, a Reel you can watch but not fetch — screen recording still
        captures what you can see. On iPhone, add Screen Recording to Control
        Center, open the Reel, start recording, play it in full screen, and
        stop when it ends; the recording lands in Photos automatically. On
        Android, use the screen recorder in Quick Settings the same way. Trim
        the seconds at the start and end where the controls are visible, and
        expect lower quality than the served file, plus any notification that
        popped up mid-recording. It is the fallback, not the first choice —
        and the permission rule below applies to it exactly as it applies to
        every other method.
      </p>
      <p>
        A final note on use. Saving a Reel to your camera roll does not give
        you rights in it. Keeping a copy for your own offline viewing is one
        thing; reposting it, uploading it as your own, or using it
        commercially needs the creator&apos;s permission. The watermark and
        username Instagram burns into its own downloads exist for a reason:
        they credit the person who made the thing. When in doubt, share the
        original Reel instead — it credits the creator automatically and
        never needs a file at all.
      </p>
    </GuideLayout>
  )
}
