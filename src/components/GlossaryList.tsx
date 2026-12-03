import { useEffect, useState } from 'react'
import { loadGlossary } from '../lib/course'
import type { Glossary } from '../lib/schemas'

/** Full A–Z glossary, used by the toolkit sheet and the PDF book. */
export function GlossaryList() {
  const [data, setData] = useState<Glossary | null>(null)
  useEffect(() => {
    loadGlossary().then(setData)
  }, [])
  if (!data) return <p>Loading glossary…</p>
  const terms = [...data.terms].sort((a, b) => a.term.localeCompare(b.term))
  return (
    <dl className="glossary-list" data-ready="true">
      {terms.map((t) => (
        <div key={t.id} className="mb-3 break-inside-avoid">
          <dt className="font-bold text-navy-950 dark:text-white">
            {t.term}
            {t.lesson && <span className="ml-2 text-xs font-normal text-navy-500">Lesson {t.lesson}</span>}
          </dt>
          <dd className="ml-0 text-navy-800 dark:text-navy-100">
            {t.definition}
            {t.example && <span className="block text-sm italic text-navy-600 dark:text-navy-300">Example: {t.example}</span>}
          </dd>
        </div>
      ))}
    </dl>
  )
}
