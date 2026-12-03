import { useState } from 'react'
import { readStore, writeStore } from '../lib/storage'

const CRITERIA = [
  { key: 'repetitive', label: 'Repetitive', hint: 'Same task again and again' },
  { key: 'text', label: 'Text-heavy', hint: 'Or voice, image or document' },
  { key: 'rules', label: 'Rule-based', hint: 'Clear rules, some judgement' },
  { key: 'volume', label: 'High-volume', hint: 'Dozens a week, not twice a year' },
  { key: 'delay', label: 'Delay-sensitive', hint: 'Waiting costs money or customers' },
] as const

type CritKey = (typeof CRITERIA)[number]['key']

interface Step {
  id: number
  name: string
  who: string
  minutes: number
  perWeek: number
  flags: Partial<Record<CritKey, boolean>>
  sensitive: boolean
}

const KEY = 'aipa-process-map-v1'
const SAMPLE: Step[] = [
  { id: 1, name: 'Enquiry arrives by web form', who: 'Customer', minutes: 0, perWeek: 15, flags: { volume: true }, sensitive: false },
  { id: 2, name: 'Read enquiry and reply', who: 'Owner (evenings)', minutes: 10, perWeek: 15, flags: { repetitive: true, text: true, rules: true, volume: true, delay: true }, sensitive: false },
  { id: 3, name: 'Book site visit', who: 'Office manager', minutes: 8, perWeek: 8, flags: { repetitive: true, rules: true, delay: true }, sensitive: false },
  { id: 4, name: 'Site visit and measure', who: 'Owner', minutes: 60, perWeek: 8, flags: {}, sensitive: false },
  { id: 5, name: 'Write the quote from notes', who: 'Owner (Sundays)', minutes: 70, perWeek: 6, flags: { repetitive: true, text: true, rules: true, delay: true }, sensitive: false },
  { id: 6, name: 'Decide on a payment dispute', who: 'Owner', minutes: 30, perWeek: 1, flags: { text: true }, sensitive: true },
]

const blank = (n: number): Step => ({ id: Date.now() + n, name: '', who: '', minutes: 10, perWeek: 5, flags: {}, sensitive: false })

function verdict(s: Step) {
  const n = CRITERIA.filter((c) => s.flags[c.key]).length
  if (s.sensitive && n >= 3) return { label: 'AI drafts only — human decides', tone: 'amber', n }
  if (s.sensitive) return { label: 'Keep human-led', tone: 'red', n }
  if (n >= 4) return { label: 'Strong AI candidate', tone: 'green', n }
  if (n === 3) return { label: 'Good candidate', tone: 'green', n }
  if (n === 2) return { label: 'Maybe: simple automation or template', tone: 'amber', n }
  return { label: 'Leave as is for now', tone: 'grey', n }
}

const toneClass: Record<string, string> = {
  green: 'bg-emerald-100 text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-100',
  amber: 'bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-100',
  red: 'bg-red-100 text-red-900 dark:bg-red-900/40 dark:text-red-100',
  grey: 'bg-navy-100 text-navy-800 dark:bg-navy-800 dark:text-navy-100',
}

export function ProcessMapper() {
  const [steps, setSteps] = useState<Step[]>(() => readStore<Step[]>(KEY, SAMPLE))
  const [title, setTitle] = useState(() => readStore<string>(KEY + '-title', 'Enquiry to quote'))
  const save = (next: Step[]) => {
    setSteps(next)
    writeStore(KEY, next)
  }
  const update = (id: number, patch: Partial<Step>) => save(steps.map((s) => (s.id === id ? { ...s, ...patch } : s)))
  const move = (i: number, d: -1 | 1) => {
    const j = i + d
    if (j < 0 || j >= steps.length) return
    const next = [...steps]
    ;[next[i], next[j]] = [next[j], next[i]]
    save(next)
  }
  const totalHours = steps.reduce((t, s) => t + (s.minutes * s.perWeek) / 60, 0)
  const candidates = steps.filter((s) => !s.sensitive && verdict(s).n >= 3)
  const candidateHours = candidates.reduce((t, s) => t + (s.minutes * s.perWeek) / 60, 0)

  return (
    <section className="calculator not-prose my-6 rounded-2xl border border-navy-200 bg-white p-4 dark:border-navy-700 dark:bg-navy-900">
      <h3 className="mb-1 text-lg font-bold text-navy-900 dark:text-white">🗺️ Process-mapping worksheet</h3>
      <p className="mb-3 text-sm text-navy-700 dark:text-navy-200">
        List each step of one workflow in order, who does it, how long it takes and how often. Tick the AI-shaped criteria from lesson 5.3. Steps with three or more ticks are flagged as candidates. Tick <em>sensitive</em> for steps involving judgement about people, money disputes, safety or special category data. Saved in this browser.
      </p>
      <label className="mb-3 block">
        <span className="text-sm font-semibold">Workflow name</span>
        <input className="input mt-1" value={title} onChange={(e) => { setTitle(e.target.value); writeStore(KEY + '-title', e.target.value) }} />
      </label>
      <ol className="space-y-3">
        {steps.map((s, i) => {
          const v = verdict(s)
          const hrs = (s.minutes * s.perWeek) / 60
          return (
            <li key={s.id} className="rounded-xl border border-navy-100 p-3 dark:border-navy-700">
              <div className="flex items-start gap-2">
                <span className="mt-2 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy-900 text-xs font-bold text-white dark:bg-navy-600">{i + 1}</span>
                <div className="grid flex-1 gap-2 sm:grid-cols-2">
                  <input className="input py-1.5" placeholder="Step, e.g. Write the quote" value={s.name} onChange={(e) => update(s.id, { name: e.target.value })} aria-label="Step" />
                  <input className="input py-1.5" placeholder="Who does it" value={s.who} onChange={(e) => update(s.id, { who: e.target.value })} aria-label="Who" />
                  <label className="flex items-center gap-2 text-sm">
                    <input type="number" min={0} className="input py-1.5" value={s.minutes} onChange={(e) => update(s.id, { minutes: Math.max(0, Number(e.target.value) || 0) })} aria-label="Minutes each" />
                    <span className="shrink-0">min each</span>
                  </label>
                  <label className="flex items-center gap-2 text-sm">
                    <input type="number" min={0} className="input py-1.5" value={s.perWeek} onChange={(e) => update(s.id, { perWeek: Math.max(0, Number(e.target.value) || 0) })} aria-label="Times per week" />
                    <span className="shrink-0">× per week</span>
                  </label>
                </div>
              </div>
              <div className="mt-2 flex flex-wrap gap-2 pl-8">
                {CRITERIA.map((c) => (
                  <label key={c.key} title={c.hint} className={`flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs ${s.flags[c.key] ? 'border-amber-500 bg-amber-50 font-semibold dark:bg-amber-900/30' : 'border-navy-200 dark:border-navy-600'}`}>
                    <input type="checkbox" className="accent-amber-500" checked={!!s.flags[c.key]} onChange={(e) => update(s.id, { flags: { ...s.flags, [c.key]: e.target.checked } })} />
                    {c.label}
                  </label>
                ))}
                <label className={`flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs ${s.sensitive ? 'border-red-500 bg-red-50 font-semibold dark:bg-red-900/30' : 'border-navy-200 dark:border-navy-600'}`}>
                  <input type="checkbox" className="accent-red-500" checked={s.sensitive} onChange={(e) => update(s.id, { sensitive: e.target.checked })} />
                  ⚠️ Sensitive
                </label>
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 pl-8">
                <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${toneClass[v.tone]}`}>{v.n}/5 · {v.label}</span>
                <span className="text-xs text-navy-600 dark:text-navy-300">{hrs.toFixed(1)} hrs/week</span>
                <span className="flex gap-1">
                  <button className="btn-ghost px-2 py-1 text-xs" onClick={() => move(i, -1)} aria-label="Move up">↑</button>
                  <button className="btn-ghost px-2 py-1 text-xs" onClick={() => move(i, 1)} aria-label="Move down">↓</button>
                  <button className="btn-ghost px-2 py-1 text-xs text-red-600" onClick={() => save(steps.filter((x) => x.id !== s.id))} aria-label="Remove step">✕</button>
                </span>
              </div>
            </li>
          )
        })}
      </ol>
      <div className="mt-3 flex flex-wrap gap-2">
        <button className="btn-ghost py-1.5 text-sm" onClick={() => save([...steps, blank(steps.length)])}>+ Add step</button>
        <button className="btn-ghost py-1.5 text-sm" onClick={() => save(SAMPLE)}>Load example</button>
        <button className="btn-ghost py-1.5 text-sm" onClick={() => save([])}>Clear</button>
      </div>
      <div className="mt-4 rounded-xl bg-navy-900 p-4 text-white">
        <div className="flex justify-between py-1"><span>Total time in this workflow</span><span className="tabular-nums">{totalHours.toFixed(1)} hrs/week</span></div>
        <div className="flex justify-between py-1"><span>Time in AI-suitable steps</span><span className="tabular-nums">{candidateHours.toFixed(1)} hrs/week</span></div>
        <div className="flex justify-between py-1 font-bold"><span>Candidates to score</span><span>{candidates.length ? candidates.map((c) => c.name || 'Unnamed step').join(', ') : 'None yet'}</span></div>
      </div>
      <p className="mt-2 text-xs text-navy-600 dark:text-navy-300">
        Next: score the candidates for impact and ease in the opportunity scorer. Not every hour in a candidate step will be saved; Module 10 shows how to estimate realistically.
      </p>
    </section>
  )
}
