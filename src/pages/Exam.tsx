import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { allLessons, loadExam, manifest } from '../lib/course'
import type { Quiz } from '../lib/schemas'
import { progress, useProgress } from '../lib/progress'
import { isCorrect, QuestionCard } from '../components/QuestionCard'

const PASS = 0.75

type Phase = 'intro' | 'running' | 'done'

function fmtTime(s: number) {
  const m = Math.floor(s / 60)
  return `${m}:${String(s % 60).padStart(2, '0')}`
}

function longDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
  } catch {
    return iso
  }
}

export default function Exam() {
  const p = useProgress()
  const [exam, setExam] = useState<Quiz | null | undefined>(undefined)
  const [phase, setPhase] = useState<Phase>('intro')
  const [timed, setTimed] = useState(true)
  const [answers, setAnswers] = useState<Record<string, string[]>>({})
  const [left, setLeft] = useState(manifest.examMinutes * 60)
  const [name, setName] = useState(p.name ?? '')
  const [result, setResult] = useState<{ score: number; total: number; date: string } | null>(null)
  const [reviewWrongOnly, setReviewWrongOnly] = useState(true)

  useEffect(() => {
    loadExam().then(setExam).catch(() => setExam(null))
  }, [])

  const total = exam?.questions.length ?? 0
  const answered = Object.values(answers).filter((a) => a.length > 0).length

  const submit = () => {
    if (!exam) return
    const score = exam.questions.filter((q) => isCorrect(q, answers[q.id] ?? [])).length
    const date = new Date().toISOString().slice(0, 10)
    const passed = score / exam.questions.length >= PASS
    progress.recordExam({ score, total: exam.questions.length, passed, date, name: name.trim() || undefined })
    setResult({ score, total: exam.questions.length, date })
    setPhase('done')
    window.scrollTo({ top: 0 })
  }

  useEffect(() => {
    if (phase !== 'running' || !timed) return
    if (left <= 0) {
      submit()
      return
    }
    const t = window.setTimeout(() => setLeft((s) => s - 1), 1000)
    return () => window.clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, timed, left])

  const byModule = useMemo(() => {
    if (!exam || !result) return []
    const map = new Map<number, { right: number; total: number }>()
    for (const q of exam.questions) {
      const m = q.module ?? -1
      const e = map.get(m) ?? { right: 0, total: 0 }
      e.total++
      if (isCorrect(q, answers[q.id] ?? [])) e.right++
      map.set(m, e)
    }
    return [...map.entries()].sort((a, b) => a[0] - b[0])
  }, [exam, result, answers])

  const start = () => {
    setAnswers({})
    setLeft(manifest.examMinutes * 60)
    setResult(null)
    setPhase('running')
    window.scrollTo({ top: 0 })
  }

  if (exam === undefined) return <div className="h-40 animate-pulse rounded-xl bg-navy-100 dark:bg-navy-900" />
  if (exam === null) return <p className="card">The exam file could not be loaded.</p>

  const best = p.exam
  const lessonsDone = allLessons.filter((l) => p.completed[l.id]).length
  const certName = (name.trim() || best?.name || '').trim()
  const showCert = phase === 'done' ? !!result && result.score / result.total >= PASS : false

  return (
    <div className="mx-auto max-w-3xl">
      <div className="print:hidden">
        <h1 className="text-3xl font-extrabold text-navy-950 dark:text-white">Final exam</h1>
        <p className="mt-2 text-navy-700 dark:text-navy-200">
          {total} questions from every module · {Math.round(PASS * 100)}% to pass ({Math.ceil(total * PASS)} correct) · optional {manifest.examMinutes}-minute timer · printable certificate.
        </p>
      </div>

      {phase === 'intro' && (
        <div className="card mt-6 space-y-4 print:hidden">
          {best && (
            <p className={`rounded-lg p-3 text-sm font-semibold ${best.passed ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200' : 'bg-amber-50 text-amber-900 dark:bg-amber-900/20 dark:text-amber-100'}`}>
              Your best result: {best.score}/{best.total} ({Math.round((best.score / best.total) * 100)}%) on {longDate(best.date)} — {best.passed ? 'passed' : 'not yet passed'}.
            </p>
          )}
          {lessonsDone < allLessons.length && (
            <p className="text-sm text-navy-700 dark:text-navy-200">
              You've completed {lessonsDone} of {allLessons.length} lessons. You can sit the exam at any time, but it covers the whole course.
            </p>
          )}
          <label className="block">
            <span className="text-sm font-semibold text-navy-900 dark:text-white">Your name (for the certificate)</span>
            <input
              className="mt-1 w-full rounded-lg border border-navy-300 bg-white px-3 py-2 text-navy-900 dark:border-navy-600 dark:bg-navy-950 dark:text-white"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onBlur={() => progress.setName(name.trim())}
              placeholder="e.g. Sam Taylor"
              autoComplete="name"
            />
          </label>
          <label className="flex items-center gap-3">
            <input type="checkbox" className="h-4 w-4 accent-amber-500" checked={timed} onChange={(e) => setTimed(e.target.checked)} />
            <span className="text-navy-900 dark:text-navy-100">Use the {manifest.examMinutes}-minute timer (the exam submits itself when time runs out)</span>
          </label>
          <p className="text-sm text-navy-600 dark:text-navy-300">Answers are marked when you submit. You'll then see your score by module and the explanations for every question you got wrong.</p>
          <button className="btn-primary" onClick={start}>Start the exam</button>
          {best?.passed && (
            <button className="btn-ghost ml-2" onClick={() => { setResult({ score: best.score, total: best.total, date: best.date }); setPhase('done') }}>
              View my certificate
            </button>
          )}
        </div>
      )}

      {phase === 'running' && (
        <>
          <div className="sticky top-[60px] z-20 -mx-4 mt-4 flex items-center justify-between gap-3 border-b border-navy-200 bg-white/95 px-4 py-2 backdrop-blur dark:border-navy-800 dark:bg-navy-950/95">
            <span className="text-sm font-semibold text-navy-800 dark:text-navy-100">{answered}/{total} answered</span>
            {timed && (
              <span className={`font-mono text-lg font-bold ${left < 120 ? 'text-red-600' : 'text-navy-900 dark:text-white'}`} aria-live="off">
                ⏱ {fmtTime(left)}
              </span>
            )}
          </div>
          <div className="mt-4 space-y-4">
            {exam.questions.map((q, i) => (
              <QuestionCard
                key={q.id}
                q={q}
                index={i}
                chosen={answers[q.id] ?? []}
                checked={false}
                hideFeedback
                onChange={(c) => setAnswers((a) => ({ ...a, [q.id]: c }))}
              />
            ))}
          </div>
          <div className="card mt-6 flex flex-wrap items-center justify-between gap-3">
            <span className="text-sm text-navy-700 dark:text-navy-200">
              {answered < total ? `${total - answered} question(s) unanswered. Unanswered questions score zero.` : 'All questions answered.'}
            </span>
            <button
              className="btn-primary"
              onClick={() => {
                if (answered < total && !window.confirm(`You have ${total - answered} unanswered question(s). Submit anyway?`)) return
                submit()
              }}
            >
              Submit and mark
            </button>
          </div>
        </>
      )}

      {phase === 'done' && result && (
        <>
          {answered > 0 && (
            <div className="card mt-6 print:hidden">
              <p className="text-2xl font-extrabold text-navy-950 dark:text-white">
                {result.score}/{result.total} ({Math.round((result.score / result.total) * 100)}%)
              </p>
              <p className={`mt-1 font-semibold ${showCert ? 'text-emerald-700 dark:text-emerald-300' : 'text-amber-700 dark:text-amber-300'}`}>
                {showCert ? 'Passed — well done. Your certificate is below.' : `Not passed yet. You need ${Math.ceil(result.total * PASS)} correct. Review the explanations below and the weaker modules, then try again.`}
              </p>
              <h2 className="mt-4 font-bold text-navy-900 dark:text-white">Score by module</h2>
              <ul className="mt-2 grid grid-cols-2 gap-2 text-sm sm:grid-cols-3">
                {byModule.map(([m, e]) => (
                  <li key={m} className={`rounded-lg border p-2 ${e.right === e.total ? 'border-emerald-300 dark:border-emerald-700' : 'border-amber-300 dark:border-amber-700'}`}>
                    {m >= 0 ? <Link className="font-semibold underline" to={`/module/${m}`}>Module {m}</Link> : 'General'}: {e.right}/{e.total}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                <button className="btn-ghost" onClick={start}>Retake the exam</button>
              </div>
            </div>
          )}

          {showCert && (
            <div className="mt-6">
              {!certName && (
                <label className="card mb-3 block print:hidden">
                  <span className="text-sm font-semibold text-navy-900 dark:text-white">Add your name to the certificate</span>
                  <input
                    className="mt-1 w-full rounded-lg border border-navy-300 bg-white px-3 py-2 text-navy-900 dark:border-navy-600 dark:bg-navy-950 dark:text-white"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onBlur={() => progress.setName(name.trim())}
                  />
                </label>
              )}
              <section
                id="certificate"
                className="rounded-2xl border-8 border-double border-amber-500 bg-white p-6 text-center text-navy-950 shadow-lg sm:p-10"
              >
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-amber-700">Certificate of completion</p>
                <p className="mt-6 text-sm text-navy-600">This certifies that</p>
                <p className="mt-2 border-b border-navy-300 pb-2 font-serif text-3xl font-bold sm:text-4xl">{certName || '________________'}</p>
                <p className="mt-4 text-sm text-navy-700">has successfully completed the</p>
                <p className="mt-1 text-2xl font-extrabold">AI Practitioner Academy</p>
                <p className="mt-1 text-sm text-navy-700">
                  a {Math.round(manifest.totalMinutes / 60)}-hour course in AI integration for small UK businesses, and passed the final exam with a score of{' '}
                  <strong>{Math.round((result.score / result.total) * 100)}%</strong>.
                </p>
                <p className="mt-6 text-sm text-navy-600">{longDate(result.date)}</p>
                <p className="mt-6 text-[0.7rem] text-navy-500">Self-study course. This certificate records course completion and is not a professional qualification.</p>
              </section>
              <button className="btn-primary mt-4 print:hidden" onClick={() => window.print()}>
                Print or save as PDF
              </button>
            </div>
          )}

          {answered > 0 && (
            <div className="mt-8 print:hidden">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xl font-bold text-navy-950 dark:text-white">Review your answers</h2>
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" className="accent-amber-500" checked={reviewWrongOnly} onChange={(e) => setReviewWrongOnly(e.target.checked)} />
                  Show wrong answers only
                </label>
              </div>
              <div className="mt-4 space-y-4">
                {exam.questions.map((q, i) =>
                  reviewWrongOnly && isCorrect(q, answers[q.id] ?? []) ? null : (
                    <QuestionCard key={q.id} q={q} index={i} chosen={answers[q.id] ?? []} checked onChange={() => {}} />
                  ),
                )}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}
