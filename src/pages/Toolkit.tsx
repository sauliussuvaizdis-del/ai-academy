import { Link } from 'react-router-dom'
import { manifest } from '../lib/course'

export const BOOK_PDF = 'downloads/AI-Practitioner-Academy.pdf'

const BLURB: Record<number, string> = {
  1: 'One page to take into every discovery meeting.',
  2: 'The full question bank, grouped by business function, with a notes table.',
  3: 'AI-shaped check, impact and ease scores, and the 2×2.',
  4: 'Baseline, benefit, costs and payback, cautious and realistic.',
  5: 'Four-page proposal with a scope that prevents scope creep.',
  6: 'UK GDPR, security and oversight checks for every build.',
  7: 'What it does, how to use it, what to do if it goes wrong.',
  8: '52 tested prompts for enquiries, quotes, admin, marketing and H&S.',
  9: 'Every term in the course, in plain English.',
  10: 'Tools by category with approximate UK costs.',
  11: 'Day-by-day plan to launch the consultancy.',
  12: 'LACE and the top 12 objections on one card.',
}

export default function Toolkit() {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-3xl font-extrabold text-navy-950 dark:text-white">Toolkit</h1>
      <p className="mt-2 text-navy-700 dark:text-navy-200">
        Cheat sheets and templates to use with clients. Open one to read it on screen, or download the PDF to print or send.
      </p>
      <div className="card mt-6 flex flex-wrap items-center justify-between gap-3 !border-amber-400">
        <div>
          <p className="font-bold text-navy-950 dark:text-white">📘 The complete course book (PDF)</p>
          <p className="text-sm text-navy-700 dark:text-navy-200">Every lesson, diagram and chapter quiz, the answer key and all twelve toolkit sheets, A4.</p>
        </div>
        <a className="btn-amber" href={BOOK_PDF} download>Download book</a>
      </div>
      <ul className="mt-6 space-y-3">
        {manifest.toolkit.map((t, i) => (
          <li key={t.id} className="card flex flex-wrap items-center justify-between gap-3">
            <Link to={`/toolkit/${t.id}`} className="min-w-0 flex-1">
              <span className="text-xs font-bold uppercase tracking-wide text-amber-600 dark:text-amber-400">Sheet {i + 1}</span>
              <span className="block font-semibold text-navy-950 dark:text-white">{t.title}</span>
              {BLURB[i + 1] && <span className="block text-sm text-navy-600 dark:text-navy-300">{BLURB[i + 1]}</span>}
            </Link>
            <span className="flex gap-2">
              <Link className="btn-ghost py-1.5 text-sm" to={`/toolkit/${t.id}`}>Open</Link>
              <a className="btn-primary py-1.5 text-sm" href={`downloads/toolkit/${t.id}.pdf`} download>PDF</a>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
