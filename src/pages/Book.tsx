import { MDXProvider } from '@mdx-js/react'
import { useEffect, useMemo, useState, type ComponentType, type ReactNode } from 'react'
import { useSearchParams } from 'react-router-dom'
import { mdxComponents } from '../components/MdxComponents'
import { BookContext } from '../lib/book'
import { allLessons, loadLesson, loadQuiz, loadToolkit, manifest, type ManifestModule } from '../lib/course'
import type { Question, Quiz } from '../lib/schemas'

/*
  The printable book. scripts/build-pdf.ts opens this page in a headless browser,
  prints each part ([data-part]) to PDF, then merges them and adds page numbers,
  running headers and the contents page numbers.
  /book?sheet=<toolkit id> renders a single toolkit sheet for its own PDF.
*/

type Mdx = ComponentType
const LETTERS = 'abcdefgh'
const PROSE =
  'prose prose-navy max-w-none prose-headings:text-navy-950 prose-table:text-sm prose-h2:mt-6 prose-h2:break-after-avoid prose-h3:break-after-avoid'

function useBookFont() {
  useEffect(() => {
    const root = document.documentElement
    const prevSize = root.style.fontSize
    const hadDark = root.classList.contains('dark')
    root.style.fontSize = '13px'
    root.classList.remove('dark')
    root.classList.add('book-mode')
    return () => {
      root.style.fontSize = prevSize
      root.classList.remove('book-mode')
      if (hadDark) root.classList.add('dark')
    }
  }, [])
}

function longDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

function QuizBlock({ quiz }: { quiz: Quiz }) {
  return (
    <section className="book-quiz mt-8 break-before-page">
      <h2 className="text-xl font-extrabold text-navy-950">Chapter quiz: {quiz.title}</h2>
      <p className="mt-1 text-sm text-navy-700">Answers and explanations are in Appendix A. The interactive version on the website gives instant feedback.</p>
      <ol className="mt-4 space-y-4">
        {quiz.questions.map((q, i) => (
          <li key={q.id} className="break-inside-avoid">
            <p className="font-semibold text-navy-950">
              {i + 1}. {q.scenario && <span className="font-normal italic">{q.scenario} </span>}
              {q.prompt}
              {q.type === 'multi' && <span className="font-normal text-navy-600"> (choose all that apply)</span>}
            </p>
            <ul className="mt-1 space-y-0.5 pl-5">
              {q.options.map((o, j) => (
                <li key={o.id} className="text-navy-900">
                  {LETTERS[j]}) {o.text}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  )
}

function answerLetters(q: Question) {
  return q.options.map((o, j) => (o.correct ? LETTERS[j] : '')).filter(Boolean).join(', ')
}

function ChapterTitle({ m }: { m: ManifestModule }) {
  return (
    <header className="chapter-title flex min-h-[230mm] flex-col justify-center">
      <p className="text-sm font-bold uppercase tracking-[0.3em] text-amber-600">Module {m.number}</p>
      <h1 className="mt-3 text-4xl font-extrabold leading-tight text-navy-950">{m.title}</h1>
      <p className="mt-4 max-w-xl text-lg text-navy-700">{m.summary}</p>
      <ul className="mt-8 space-y-1 border-l-4 border-amber-500 pl-4 text-navy-800">
        {m.lessons.map((l) => (
          <li key={l.id}>
            <span className="font-semibold">{l.id}</span> {l.title} <span className="text-navy-500">· {l.minutes} min</span>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm text-navy-600">About {m.minutes} minutes including exercises and quizzes.</p>
    </header>
  )
}

function Part({ id, title, children, className = '' }: { id: string; title: string; children: ReactNode; className?: string }) {
  return (
    <section data-part={id} data-title={title} className={`book-part ${className}`}>
      {children}
    </section>
  )
}

export default function Book() {
  useBookFont()
  const [params] = useSearchParams()
  const sheet = params.get('sheet')
  const lessons = useMemo(() => allLessons.filter((l) => l.written && l.path), [])
  const [lessonMdx, setLessonMdx] = useState<Record<string, Mdx>>({})
  const [quizzes, setQuizzes] = useState<Record<string, Quiz>>({})
  const [sheets, setSheets] = useState<Record<string, Mdx>>({})
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const toolkit = sheet ? manifest.toolkit.filter((t) => t.id === sheet) : manifest.toolkit
    const jobs: Promise<unknown>[] = [
      Promise.all(toolkit.map((t) => loadToolkit(t.path).then((m) => [t.id, m.default] as const))).then((e) => setSheets(Object.fromEntries(e))),
    ]
    if (!sheet) {
      jobs.push(
        Promise.all(lessons.map((l) => loadLesson(l.path!).then((m) => [l.id, m.default] as const))).then((e) => setLessonMdx(Object.fromEntries(e))),
        Promise.all(manifest.modules.filter((m) => m.quiz).map((m) => loadQuiz(m.quiz!).then((q) => [m.quiz!, q] as const))).then((e) =>
          setQuizzes(Object.fromEntries(e)),
        ),
      )
    }
    Promise.all(jobs).then(() => setLoaded(true))
  }, [lessons, sheet])

  // Expand every <details> (model answers) so they print.
  useEffect(() => {
    if (!loaded) return
    const t = window.setInterval(() => document.querySelectorAll('details').forEach((d) => (d.open = true)), 300)
    return () => window.clearInterval(t)
  }, [loaded])

  if (!loaded) return <p className="p-8">Preparing the book…</p>

  if (sheet) {
    const Sheet = sheets[sheet]
    return (
      <BookContext.Provider value>
        <MDXProvider components={mdxComponents}>
          <div id="book" data-loaded="true" className="book toolkit-sheet mx-auto max-w-[180mm] bg-white p-2 text-navy-950">
            <div className={PROSE}>{Sheet ? <Sheet /> : <p>Sheet not found.</p>}</div>
            <p className="mt-6 border-t border-navy-200 pt-2 text-xs text-navy-500">AI Practitioner Academy toolkit · {manifest.toolkit.find((t) => t.id === sheet)?.title}</p>
          </div>
        </MDXProvider>
      </BookContext.Provider>
    )
  }

  const modQuizzes = manifest.modules.filter((m) => m.quiz && quizzes[m.quiz])
  const contents: { part: string; label: string; sub?: string }[] = [
    { part: 'intro', label: 'How to use this book' },
    ...manifest.modules.map((m) => ({ part: `m${m.number}`, label: `Module ${m.number}: ${m.title}`, sub: m.lessons.map((l) => l.id).join(' · ') })),
    { part: 'answers', label: 'Appendix A: Quiz answer key' },
    ...manifest.toolkit.map((t, i) => ({ part: `t-${t.id}`, label: `Appendix ${String.fromCharCode(66 + i)}: ${t.title}` })),
  ]
  const lastChecked = lessons.map((l) => l.lastChecked ?? '').sort().pop()

  return (
    <BookContext.Provider value>
      <MDXProvider components={mdxComponents}>
        <div id="book" data-loaded="true" className="book mx-auto max-w-[180mm] bg-white text-navy-950">
          <Part id="cover" title="Cover">
            <div className="flex h-[296mm] flex-col justify-between bg-navy-950 p-16 text-white">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.35em] text-amber-400">A practical course</p>
                <h1 className="mt-6 text-5xl font-extrabold leading-tight">AI Practitioner Academy</h1>
                <p className="mt-6 max-w-lg text-xl text-navy-100">
                  How to find, build, sell and support practical AI solutions for small UK businesses, from trades and construction to local services.
                </p>
              </div>
              <div className="grid grid-cols-3 gap-4 text-sm text-navy-100">
                <div className="border-t-4 border-amber-500 pt-2"><strong className="block text-2xl text-white">{manifest.modules.length}</strong>modules</div>
                <div className="border-t-4 border-amber-500 pt-2"><strong className="block text-2xl text-white">{lessons.length}</strong>lessons</div>
                <div className="border-t-4 border-amber-500 pt-2"><strong className="block text-2xl text-white">{Math.round(manifest.totalMinutes / 60)} hours</strong>of learning</div>
              </div>
              <p className="text-sm text-navy-300">Facts and prices checked {lastChecked ? longDate(lastChecked) : ''}</p>
            </div>
          </Part>

          <Part id="front" title="Contents">
            <div className="flex min-h-[120mm] flex-col justify-center">
              <h1 className="text-3xl font-extrabold">AI Practitioner Academy</h1>
              <p className="mt-2 text-lg text-navy-700">The complete course book, with the toolkit and templates</p>
              <p className="mt-8 text-sm text-navy-600">
                Edition: {lastChecked ? longDate(lastChecked) : ''}. Tool names, features and prices change quickly: anything marked 🔄 was checked on the date shown and
                should be re-checked before you quote it to a client. All businesses in examples and case studies are fictional, and figures in them are illustrative.
                This book is practical guidance, not legal, tax or financial advice.
              </p>
            </div>
            <h2 className="mt-6 break-before-page text-2xl font-extrabold">Contents</h2>
            <ol className="mt-4 space-y-1.5">
              {contents.map((c) => (
                <li key={c.part} className="toc-row">
                  <div className="flex items-baseline gap-2">
                    <span className="font-semibold">{c.label}</span>
                    <span className="flex-1 border-b border-dotted border-navy-300" />
                    <span className="w-8 text-right tabular-nums" data-toc-page={c.part}>00</span>
                  </div>
                  {c.sub && <p className="text-xs text-navy-500">Lessons {c.sub}</p>}
                </li>
              ))}
            </ol>
          </Part>

          <Part id="intro" title="How to use this book">
            <div className={PROSE}>
              <h1>How to use this book</h1>
              <p>
                This book contains the full text of the AI Practitioner Academy course: {manifest.modules.length} modules, {lessons.length} lessons and about{' '}
                {Math.round(manifest.totalMinutes / 60)} hours of learning including exercises. The website version has the same content plus interactive quizzes,
                flashcards, role-play scenarios, calculators, progress tracking and the final exam with certificate.
              </p>
              <h2>Each lesson follows the same pattern</h2>
              <ul>
                <li><strong>Why this matters</strong>: how the topic helps you win or deliver client work.</li>
                <li><strong>Core explanation</strong>, with at least one diagram.</li>
                <li><strong>Worked example</strong>: a fictional UK small business with realistic numbers.</li>
                <li><strong>Tools</strong>: real tools and approximate UK costs, marked 🔄 because they change fast.</li>
                <li><strong>Hands-on exercise</strong> with an expected result. Do these: they're where the learning sticks.</li>
                <li><strong>Common mistakes</strong> and <strong>key takeaways</strong>.</li>
              </ul>
              <h2>Call-out boxes</h2>
              <ul>
                <li>💡 <strong>Tip</strong>: practical advice.</li>
                <li>⚠️ <strong>Warning</strong>: a risk or trap.</li>
                <li>🏗️ <strong>Trades example</strong>: the idea applied to construction and trades.</li>
                <li>💷 <strong>Money</strong>: pricing, costs and value.</li>
                <li>🔄 <strong>Changes fast</strong>: check before quoting to clients.</li>
              </ul>
              <h2>Suggested route</h2>
              <p>
                Work through the modules in order. Modules 0–4 build your understanding and skills; 5–8 are the heart of the work (discovery, use cases, sectors,
                builds); 9–13 cover risk, the business case, pricing, selling and delivery; Module 14 is a complete mock engagement. Each chapter ends with a quiz;
                answers are in Appendix A. The templates and cheat sheets from the toolkit follow as Appendices B onwards.
              </p>
            </div>
          </Part>

          {manifest.modules.map((m) => (
            <Part key={m.number} id={`m${m.number}`} title={`Module ${m.number}: ${m.title}`}>
              <ChapterTitle m={m} />
              {m.lessons.filter((l) => l.written).map((l) => {
                const C = lessonMdx[l.id]
                return (
                  <article key={l.id} className="book-lesson break-before-page">
                    <p className="text-xs font-bold uppercase tracking-wide text-amber-600">Lesson {l.id} · {l.minutes} min</p>
                    <h1 className="mt-1 text-2xl font-extrabold leading-tight">{l.title}</h1>
                    <div className="mt-3 rounded-lg border border-navy-100 bg-navy-50 p-3 text-sm">
                      <p className="font-bold">By the end of this lesson you can:</p>
                      <ul className="ml-5 list-disc">
                        {l.objectives.map((o) => <li key={o}>{o}</li>)}
                      </ul>
                    </div>
                    <div className={`${PROSE} mt-4`}>{C ? <C /> : null}</div>
                  </article>
                )
              })}
              {m.quiz && quizzes[m.quiz] && <QuizBlock quiz={quizzes[m.quiz]} />}
            </Part>
          ))}

          <Part id="answers" title="Appendix A: Quiz answer key">
            <h1 className="text-3xl font-extrabold">Appendix A: Quiz answer key</h1>
            <p className="mt-2 text-sm text-navy-700">The correct option for each chapter quiz question, with the explanation.</p>
            {modQuizzes.map((m) => {
              const q = quizzes[m.quiz!]
              return (
                <section key={m.number} className="mt-5">
                  <h2 className="break-after-avoid text-lg font-bold">Module {m.number}: {m.title}</h2>
                  <ol className="mt-1 space-y-1 text-sm">
                    {q.questions.map((qq, i) => (
                      <li key={qq.id} className="break-inside-avoid">
                        <strong>{i + 1}. {answerLetters(qq)}</strong> — {qq.options.filter((o) => o.correct).map((o) => o.explanation).join(' ')}
                      </li>
                    ))}
                  </ol>
                </section>
              )
            })}
          </Part>

          {manifest.toolkit.map((t, i) => {
            const S = sheets[t.id]
            return (
              <Part key={t.id} id={`t-${t.id}`} title={`Appendix ${String.fromCharCode(66 + i)}: ${t.title}`}>
                <p className="text-xs font-bold uppercase tracking-wide text-amber-600">Appendix {String.fromCharCode(66 + i)} · Toolkit</p>
                <div className={PROSE}>{S ? <S /> : null}</div>
              </Part>
            )
          })}
        </div>
      </MDXProvider>
    </BookContext.Provider>
  )
}
