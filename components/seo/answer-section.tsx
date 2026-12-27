import Link from 'next/link'
import {
  answersFor,
  definitionFor,
  platformLimit,
  FOUNDER_NAME,
  LAST_UPDATED,
  LAST_UPDATED_LABEL,
  headingId,
  type AnswerInput,
} from '@/lib/seo'

/** Visible breadcrumb trail matching the BreadcrumbList schema. */
export function Breadcrumbs({
  items,
  dark = false,
}: {
  items: { name: string; path: string }[]
  dark?: boolean
}) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs sm:text-sm">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {items.map((item, i) => {
          const last = i === items.length - 1
          return (
            <li key={item.path + item.name} className="flex items-center gap-2">
              {i > 0 && (
                <span aria-hidden="true" className={dark ? 'text-slate-500' : 'text-slate-400'}>
                  /
                </span>
              )}
              {last ? (
                <span aria-current="page" className={dark ? 'text-slate-200 font-semibold' : 'text-slate-900 font-semibold'}>
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.path}
                  className={dark ? 'text-blue-300 hover:text-white underline-offset-2 hover:underline' : 'text-blue-700 hover:text-blue-900 underline-offset-2 hover:underline'}
                >
                  {item.name}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

/** Author + last-updated line (visible entity/date signals). */
export function Byline({ dark = false }: { dark?: boolean }) {
  return (
    <p className={`text-sm ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
      Last updated <time dateTime={LAST_UPDATED}>{LAST_UPDATED_LABEL}</time> · Built and
      maintained by{' '}
      <Link href="/about" className="font-semibold underline underline-offset-2">
        {FOUNDER_NAME}
      </Link>{' '}
      · <Link href="/contact" className="underline underline-offset-2">Contact</Link>
    </p>
  )
}

/**
 * Answer-ready block for tool/platform pages: definition lead, a real
 * comparison table, and six question-headed 40-60 word answers. The same
 * answers feed FAQPage schema (see lib/seo answersFor), so schema and
 * visible copy always match. Rendered server-side in raw HTML.
 */
export function AnswerSection(input: AnswerInput) {
  const definition = definitionFor(input)
  const answers = answersFor(input)
  const limit = platformLimit(input.platformId)
  const output =
    input.primaryMediaType === 'audio'
      ? 'MP3 audio file'
      : input.primaryMediaType === 'image'
        ? 'Photo file (usually JPG)'
        : 'MP4 video; MP3 audio or photo where the post offers them'

  return (
    <section id="quick-answers" aria-labelledby="quick-answers-heading" className="bg-white py-16 px-4 sm:px-6 lg:px-8 border-t border-slate-100">
      <div className="max-w-5xl mx-auto space-y-10">
        <div className="space-y-4">
          <h2 id="quick-answers-heading" className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
            What is the {input.name}?
          </h2>
          <p className="definition-lead text-lg leading-relaxed text-slate-700 max-w-3xl">{definition}</p>
          <Byline />
          <nav aria-label="On this page" className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-blue-700">
            <a href="#how-to-use" className="underline-offset-2 hover:underline">How to use it</a>
            <a href="#tool-facts" className="underline-offset-2 hover:underline">Tool facts</a>
            <a href="#common-questions" className="underline-offset-2 hover:underline">Common questions</a>
            <a href="#related-tools" className="underline-offset-2 hover:underline">Related tools</a>
          </nav>
        </div>

        <div id="tool-facts" className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full min-w-[560px] text-left text-sm">
            <caption className="px-5 py-4 text-left font-bold text-slate-900">
              {input.name} at a glance
            </caption>
            <thead>
              <tr className="bg-slate-50 text-slate-900">
                <th scope="col" className="px-5 py-3 font-bold">Aspect</th>
                <th scope="col" className="px-5 py-3 font-bold">This tool</th>
                <th scope="col" className="px-5 py-3 font-bold">Platform Save button</th>
              </tr>
            </thead>
            <tbody className="text-slate-700">
              <tr className="border-t border-slate-200">
                <th scope="row" className="px-5 py-3 font-semibold text-slate-900">Input</th>
                <td className="px-5 py-3">Public {input.platformName} post link</td>
                <td className="px-5 py-3">Tap inside the app</td>
              </tr>
              <tr className="border-t border-slate-200">
                <th scope="row" className="px-5 py-3 font-semibold text-slate-900">Output</th>
                <td className="px-5 py-3">{output}, saved as a file on your device</td>
                <td className="px-5 py-3">Bookmark inside the app, no file</td>
              </tr>
              <tr className="border-t border-slate-200">
                <th scope="row" className="px-5 py-3 font-semibold text-slate-900">Price and account</th>
                <td className="px-5 py-3">Free; no account, app, or payment</td>
                <td className="px-5 py-3">Needs your platform account</td>
              </tr>
              <tr className="border-t border-slate-200">
                <th scope="row" className="px-5 py-3 font-semibold text-slate-900">Limit</th>
                <td className="px-5 py-3">{limit}</td>
                <td className="px-5 py-3">Stops working if the post is deleted</td>
              </tr>
            </tbody>
          </table>
        </div>

        <dl className="definition-list grid grid-cols-1 sm:grid-cols-3 gap-6 text-slate-700 leading-relaxed">
          <div><dt className="font-bold text-slate-900">A public post</dt><dd>A public post is a post anyone can open without logging in or following the account. Only public posts can be saved here.</dd></div>
          <div><dt className="font-bold text-slate-900">MP4 and MP3</dt><dd>MP4 is a video file that plays on phones and computers. MP3 is an audio file with sound only, made for music and voice.</dd></div>
          <div><dt className="font-bold text-slate-900">HD quality</dt><dd>HD is high-definition video. You get HD only when the platform serves it for that post; files are never upscaled.</dd></div>
        </dl>

        <div id="how-to-use" className="space-y-4">
          <h3 id="how-to-download-step-by-step" className="text-2xl font-bold tracking-tight text-slate-950">
            How to download from {input.platformName}, step by step
          </h3>
          <ol className="list-decimal space-y-2 pl-6 text-slate-700 leading-relaxed">
            <li>Open the public {input.platformName} post and copy its link from the share menu.</li>
            <li>Paste the link into the box at the top of this page and press Download Now.</li>
            <li>Choose an available format, save the file, then play or open it once to check it.</li>
          </ol>
        </div>

        <div id="common-questions" className="space-y-8">
          <h3 id="common-questions-heading" className="text-2xl font-bold tracking-tight text-slate-950">
            Common questions about the {input.name}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {answers.map((item) => (
              <div key={item.q} className="space-y-2">
                <h4 id={headingId(item.q)} className="text-lg font-bold text-slate-900">{item.q}</h4>
                <p className="text-slate-700 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
