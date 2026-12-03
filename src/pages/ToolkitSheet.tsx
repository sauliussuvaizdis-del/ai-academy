import { MDXProvider } from '@mdx-js/react'
import { useEffect, useState, type ComponentType } from 'react'
import { Link, useParams } from 'react-router-dom'
import { mdxComponents } from '../components/MdxComponents'
import { loadToolkit, manifest } from '../lib/course'
import NotFound from './NotFound'

export default function ToolkitSheet() {
  const { id = '' } = useParams()
  const sheet = manifest.toolkit.find((t) => t.id === id)
  const [Content, setContent] = useState<ComponentType | null>(null)
  useEffect(() => {
    setContent(null)
    if (sheet) loadToolkit(sheet.path).then((m) => setContent(() => m.default as ComponentType))
  }, [sheet])
  if (!sheet) return <NotFound />
  return (
    <article className="mx-auto max-w-3xl">
      <nav className="mb-3 flex flex-wrap items-center justify-between gap-2 text-sm print:hidden">
        <Link to="/toolkit" className="text-navy-600 hover:underline dark:text-navy-300">← All toolkit sheets</Link>
        <span className="flex gap-2">
          <button className="btn-ghost py-1.5 text-sm" onClick={() => window.print()}>Print</button>
          <a className="btn-primary py-1.5 text-sm" href={`downloads/toolkit/${sheet.id}.pdf`} download>Download PDF</a>
        </span>
      </nav>
      <div className="lesson-body prose prose-navy max-w-none prose-headings:text-navy-950 prose-table:text-sm dark:prose-invert dark:prose-headings:text-white">
        {Content ? (
          <MDXProvider components={mdxComponents}>
            <Content />
          </MDXProvider>
        ) : (
          <div className="h-40 animate-pulse rounded-xl bg-navy-100 dark:bg-navy-900" />
        )}
      </div>
    </article>
  )
}
