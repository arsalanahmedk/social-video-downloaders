import type { Metadata } from 'next'
import { GuideLayout } from '../guide-layout'

export const metadata: Metadata = {
  title: 'How to Download a Video From a Link',
  description:
    'Download a video from a link: what counts as a usable link, how to copy it in each app, and what to do when a link fails — iPhone, Android and desktop.',
  alternates: { canonical: '/guides/how-to-download-video-from-a-link' },
  openGraph: {
    url: '/guides/how-to-download-video-from-a-link',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'SocialVideoDownloader' }],
  },
}

export default function GuidePage() {
  return (
    <GuideLayout
      title="How to Download a Video From a Link"
      description="Every video download starts the same way: a link to the post that carries the video. This guide explains what counts as a usable link on each platform, how to copy it in each app, and what to do when a link fails — on iPhone, Android, and desktop."
      currentSlug="how-to-download-video-from-a-link"
    >
      <p>
        &ldquo;Download video from link&rdquo; sounds simple, and the idea is: you have a link,
        you want the file. But not every link a platform shows you points at a post. Apps
        hand out profile links, search links, home-feed links, and shortened share links,
        and only one kind — the link to the post itself — carries the video. This guide
        shows how to recognise the right link, copy it correctly in each app, and fix the
        failures that come from the wrong kind of link, so the downloader gets what it
        needs on the first try.
      </p>
      <p>
        The rule behind everything here is the same as everywhere else on this site: only
        public posts can be downloaded, and only for personal use unless the creator has
        said otherwise. A link to a private post is not a broken link — it is a post you
        were never meant to fetch. If the post is public and the link is right, the steps
        below work; if either of those is not true, no step in this guide will change it,
        and the honest pages for each platform say so.
      </p>

      <h2 id="what-counts-as-a-usable-link" className="text-2xl sm:text-3xl font-bold text-slate-900 pt-6">What counts as a usable link</h2>
      <p>
        A usable link points at one specific post and contains that post&apos;s address.
        On Instagram it looks like instagram.com/p/ or instagram.com/reel/ followed by a
        short code; on TikTok it is tiktok.com/@username/video/ or /photo/ followed by a
        long number; on YouTube it is youtube.com/watch?v=, youtu.be/, or a /shorts/
        address; on Facebook it is facebook.com/…/videos/…, a /reel/ address, or an
        fb.watch link; on X it is x.com/username/status/ followed by numbers; on Pinterest
        it is pinterest.com/pin/ or a pin.it short link. The pattern is the same
        everywhere: a domain, a marker for the post type, and an ID. If your link has
        none of those — if it ends at the username, or says &ldquo;search&rdquo;, or is
        just the app&apos;s home address — it is not a post link, and pasting it will
        fail no matter how many times you retry.
      </p>
      <p>
        Short links are the exception that still works. TikTok share links, pin.it
        Pinterest links, fb.watch Facebook links, and youtu.be YouTube links are all
        shortened forms of a real post address, and the downloader follows each one to
        the full post before fetching anything. What does not work is a link that was
        shortened by a third party, a link copied from a chat preview that the messaging
        app rewrote, or a link with tracking parameters mangled by an in-app browser.
        When in doubt, open the link in a real browser — Safari or Chrome, not the
        in-app browser — and copy the address from the address bar. That is the
        canonical form, and it is the one that fails least.
      </p>

      <h2 id="how-to-copy-the-link-in-each-app" className="text-2xl sm:text-3xl font-bold text-slate-900 pt-6">How to copy the link in each app</h2>
      <p>
        Instagram: open the post, tap the share icon (paper plane), and tap Copy Link.
        For a Reel the same share sheet applies. On desktop, open the post and copy the
        address bar while the post is on screen. Facebook: tap Share on the video or
        Reel, then Copy Link; on desktop, copy the address bar, and if the address is an
        fb.watch link, open it first and copy the final facebook.com address it lands
        on. X (Twitter): tap the share icon under the post and choose Copy Link to Post;
        on desktop, copy the address bar of the post page. TikTok: tap the share arrow
        and Copy Link — then check whether the link says /video/ or /photo/, because
        the two kinds of post download through different routes and the photo route is
        far more reliable. YouTube: tap Share, then Copy Link; Shorts links and watch
        links both work. Pinterest: tap the share icon on the pin and Copy Link, or copy
        the pin.it link the app gives you.
      </p>
      <p>
        One habit saves most failures: after copying, paste the link somewhere you can
        see it — a notes app, a message draft — and read it before you paste it into
        the downloader. Check the domain, check for the post marker (/p/, /reel/,
        /video/, /status/, /pin/), and check that the ID is present and complete. A
        link cut off mid-ID is the single most common cause of a &ldquo;could not
        resolve&rdquo; error, and it takes five seconds to spot.
      </p>

      <h2 id="paste-the-link-and-pick-the-format" className="text-2xl sm:text-3xl font-bold text-slate-900 pt-6">Paste the link and pick the format</h2>
      <p>
        Paste the link into the downloader on the homepage or on the platform&apos;s
        dedicated tool page, and submit it. The tool reads the post&apos;s public page
        and lists the formats the platform serves: usually a video file at one or two
        resolutions, and often an audio-only option. Choose the highest resolution for
        editing or big screens, the smaller one for phone viewing and slow connections,
        and the MP3 when the words matter more than the picture. The quality offered is
        the quality the platform serves — a video uploaded in 720p cannot honestly be
        offered in 1080p, and no format on the list exceeds what the platform gives
        viewers.
      </p>
      <p>
        On iPhone, the saved file lands in the Files app; use the share button to move
        a video into Photos. On Android, it appears in Downloads and your gallery. On
        desktop, it goes to your usual downloads folder. Play the file once before you
        rely on it: sound in sync, full length, correct resolution. If it stutters,
        re-download on stable Wi-Fi — the fault is usually the connection, not the
        video.
      </p>

      <h2 id="when-a-link-fails-the-real-causes" className="text-2xl sm:text-3xl font-bold text-slate-900 pt-6">When a link fails: the real causes</h2>
      <p>
        A failed link almost always has one of five causes. First, the post is not
        public: private accounts, private groups, and login-walled posts are out of
        reach, and opening the link in a private browser window will show the same
        wall the tool hits. Second, the post was deleted or the account went private
        after you copied the link. Third, the link is the wrong kind — a profile, a
        search page, or a truncated copy. Fourth, the platform blocks this kind of
        request: TikTok videos and Reddit posts fail this way often, because those
        platforms block requests from cloud server addresses, while TikTok photo posts
        and most other platforms do not. Fifth, the link expired: some share links,
        especially story links, stop resolving after the content expires.
      </p>
      <p>
        Work through them in order. Open the link in a private window: if the platform
        shows the post, the link is good and the post is public, so re-copy it from the
        address bar and try again once. If the platform shows &ldquo;this page
        isn&apos;t available&rdquo;, the post is gone or private and no retry will
        help. If the post is a TikTok video or a Reddit post, read the honest limits
        on those tool pages before retrying — the failure is usually the
        platform&apos;s block, not your link. And if the content is your own, the
        cleanest copy you will ever have is the original file on your own device or in
        the platform&apos;s studio tools, which never needs a downloader at all.
      </p>

      <h2 id="links-that-should-never-be-pasted-anywhere" className="text-2xl sm:text-3xl font-bold text-slate-900 pt-6">Links that should never be pasted anywhere</h2>
      <p>
        Never paste a link into a tool that asks for your account password, and never
        paste a login link, a password-reset link, or a link containing a session token
        or &ldquo;access_token&rdquo; into any downloader — including this one. A
        legitimate downloader needs only the public post address. A page asking for
        credentials is not downloading anything; it is collecting accounts. The same
        applies to links from messages you did not expect: if a stranger sends you a
        &ldquo;video&rdquo; link, open it in a browser first and check where it really
        goes before pasting it anywhere.
      </p>
    </GuideLayout>
  )
}
