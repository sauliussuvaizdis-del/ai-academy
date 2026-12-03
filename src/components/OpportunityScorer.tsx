import { useState } from 'react'
import { readStore, writeStore } from '../lib/storage'

interface Opp {
  id: number
  name: string
  impact: number
  ease: number
}

const KEY = 'aipa-opportunities-v1'
const SAMPLE: Opp[] = [
  { id: 1, name: 'Invoice reminders', impact: 6, ease: 10 },
  { id: 2, name: 'Enquiry replies', impact: 9, ease: 7 },
  { id: 3, name: 'Voice note to job report', impact: 8, ease: 4 },
  { id: 4, name: 'Review requests', impact: 4, ease: 8 },
  { id: 5, name: 'Website chatbot', impact: 3, ease: 3 },
]

export function quadrant(o: { impact: number; ease: number }) {
  const hi = o.impact > 5.5
  const easy = o.ease > 5.5
  if (hi && easy) return 'Quick win'
  if (hi) return 'Big bet'
  if (easy) return 'Nice to have'
  return 'Avoid for now'
}

const clamp = (n: number) => Math.max(1, Math.min(10, Math.round(n) || 1))

export function OpportunityScorer() {
  const [opps, setOpps] = useState<Opp[]>(() => readStore<Opp[]>(KEY, SAMPLE))
  const save = (next: Opp[]) => {
    setOpps(next)
    writeStore(KEY, next)
  }
  const update = (id: number, patch: Partial<Opp>) => save(opps.map((o) => (o.id === id ? { ...o, ...patch } : o)))
  const add = () => save([...opps, { id: Date.now(), name: `Opportunity ${opps.length + 1}`, impact: 5, ease: 5 }])
  const remove = (id: number) => save(opps.filter((o) => o.id !== id))

  // Chart geometry: 1–10 on each axis.
  const S = 300
  const pad = 30
  const pos = (v: number) => pad + ((v - 1) / 9) * (S - 2 * pad)
  const ranked = [...opps].sort((a, b) => b.impact * b.ease - a.impact * a.ease)

  return (
    <section className="calculator not-prose my-6 rounded-2xl border border-navy-200 bg-white p-4 dark:border-navy-700 dark:bg-navy-900">
      <h3 className="mb-1 text-lg font-bold text-navy-900 dark:text-white">🎯 Opportunity scorer</h3>
      <p className="mb-3 text-sm text-navy-700 dark:text-navy-200">
        Score each opportunity 1–10 for <strong>impact</strong> (value created) and <strong>ease</strong> (how easy to deliver and run). Lesson 5.4 explains the scoring. Your list is saved in this browser.
      </p>
      <div className="space-y-2">
        {opps.map((o, i) => (
          <div key={o.id} className="grid grid-cols-[1.5rem_1fr] gap-2 rounded-lg border border-navy-100 p-2 dark:border-navy-700 sm:grid-cols-[1.5rem_1fr_5rem_5rem_2rem] sm:items-center">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-500 text-xs font-bold text-navy-950">{i + 1}</span>
            <input className="input py-1.5" value={o.name} onChange={(e) => update(o.id, { name: e.target.value })} aria-label="Opportunity name" />
            <label className="col-start-2 flex items-center gap-2 text-sm sm:col-start-auto">
              <span className="w-14 sm:hidden">Impact</span>
              <input type="number" min={1} max={10} className="input py-1.5" value={o.impact} onChange={(e) => update(o.id, { impact: clamp(Number(e.target.value)) })} aria-label="Impact" />
            </label>
            <label className="col-start-2 flex items-center gap-2 text-sm sm:col-start-auto">
              <span className="w-14 sm:hidden">Ease</span>
              <input type="number" min={1} max={10} className="input py-1.5" value={o.ease} onChange={(e) => update(o.id, { ease: clamp(Number(e.target.value)) })} aria-label="Ease" />
            </label>
            <button className="col-start-2 justify-self-start text-sm text-red-600 sm:col-start-auto" onClick={() => remove(o.id)} aria-label={`Remove ${o.name}`}>✕</button>
          </div>
        ))}
        <p className="hidden text-xs text-navy-500 sm:block">Columns: name · impact · ease</p>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <button className="btn-ghost py-1.5 text-sm" onClick={add}>+ Add opportunity</button>
        <button className="btn-ghost py-1.5 text-sm" onClick={() => save(SAMPLE)}>Load example</button>
        <button className="btn-ghost py-1.5 text-sm" onClick={() => save([])}>Clear</button>
      </div>

      <svg viewBox={`0 0 ${S} ${S}`} className="mx-auto mt-4 w-full max-w-sm" role="img" aria-label="Impact versus ease matrix">
        <rect x={pad} y={pad} width={(S - 2 * pad) / 2} height={(S - 2 * pad) / 2} fill="#fef3c7" />
        <rect x={S / 2} y={pad} width={(S - 2 * pad) / 2} height={(S - 2 * pad) / 2} fill="#d1fae5" />
        <rect x={pad} y={S / 2} width={(S - 2 * pad) / 2} height={(S - 2 * pad) / 2} fill="#fee2e2" />
        <rect x={S / 2} y={S / 2} width={(S - 2 * pad) / 2} height={(S - 2 * pad) / 2} fill="#e0e7ff" />
        <text x={pad + 6} y={pad + 14} fontSize="11" fontWeight="700" fill="#92400e">Big bets</text>
        <text x={S - pad - 6} y={pad + 14} fontSize="11" fontWeight="700" fill="#065f46" textAnchor="end">Quick wins</text>
        <text x={pad + 6} y={S - pad - 6} fontSize="11" fontWeight="700" fill="#991b1b">Avoid for now</text>
        <text x={S - pad - 6} y={S - pad - 6} fontSize="11" fontWeight="700" fill="#3730a3" textAnchor="end">Nice to have</text>
        <text x={S / 2} y={S - 8} fontSize="11" textAnchor="middle" fill="#475569">Ease →</text>
        <text x={10} y={S / 2} fontSize="11" textAnchor="middle" fill="#475569" transform={`rotate(-90 10 ${S / 2})`}>Impact →</text>
        {opps.map((o, i) => (
          <g key={o.id}>
            <circle cx={pos(o.ease)} cy={S - pos(o.impact)} r="10" fill="#f59e0b" stroke="#0f172a" strokeWidth="1.5" />
            <text x={pos(o.ease)} y={S - pos(o.impact) + 4} fontSize="10" fontWeight="700" textAnchor="middle" fill="#0f172a">{i + 1}</text>
          </g>
        ))}
      </svg>

      {ranked.length > 0 && (
        <div className="mt-3">
          <p className="font-semibold text-navy-900 dark:text-white">Suggested order</p>
          <ol className="mt-1 list-decimal space-y-1 pl-5 text-sm text-navy-800 dark:text-navy-100">
            {ranked.map((o) => (
              <li key={o.id}>
                <strong>{o.name}</strong> — {quadrant(o)} (impact {o.impact}, ease {o.ease})
              </li>
            ))}
          </ol>
          <p className="mt-2 text-xs text-navy-600 dark:text-navy-300">Ranked by impact × ease. Start with a quick win the owner will feel within a fortnight; phase big bets after it.</p>
        </div>
      )}
    </section>
  )
}
