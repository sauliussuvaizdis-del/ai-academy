/// <reference lib="dom" />
/// <reference lib="dom.iterable" />
/*
  Builds the PDF book and the toolkit PDFs from the built website.

  What it does, in plain English:
  1. Starts a temporary local copy of the built site (from /dist).
  2. Opens the /book page in a headless (invisible) Chrome browser.
  3. Prints each part of the book (cover, contents, each module, each appendix) to PDF.
  4. Works out which page each part starts on, writes those numbers into the contents page,
     then joins all the parts into one PDF and stamps page numbers and running headers.
  5. Prints each toolkit sheet as its own PDF.
  6. Saves everything to /output. The deploy workflow copies /output into the website's downloads folder.

  Run it with:  npm run build:pdf
*/
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import { PDFDocument, StandardFonts, rgb, type PDFFont } from 'pdf-lib'
import { preview } from 'vite'

const ROOT = path.resolve(import.meta.dirname, '..')
const OUT = path.join(ROOT, 'output')
const PORT = 4179
const BASE = `http://localhost:${PORT}/`
const BOOK_NAME = 'AI-Practitioner-Academy.pdf'

type Chromium = { launch: (o?: Record<string, unknown>) => Promise<Browser> }
type Browser = { newPage: (o?: Record<string, unknown>) => Promise<Page>; close: () => Promise<void> }
type Page = {
  goto: (url: string, o?: Record<string, unknown>) => Promise<unknown>
  waitForFunction: (fn: string, arg?: unknown, o?: Record<string, unknown>) => Promise<unknown>
  waitForTimeout: (ms: number) => Promise<void>
  evaluate: <T>(fn: string | ((arg: never) => T), arg?: unknown) => Promise<T>
  pdf: (o: Record<string, unknown>) => Promise<Buffer>
  emulateMedia: (o: Record<string, unknown>) => Promise<void>
}

async function loadChromium(): Promise<Chromium> {
  const name = 'playwright'
  try {
    return (await import(name)).chromium as Chromium
  } catch {
    /* not installed in this project: try a global install */
  }
  const req = createRequire(import.meta.url)
  const dirs = [...(process.env.NODE_PATH ?? '').split(path.delimiter), '/opt/node-tools/node_modules'].filter(Boolean)
  for (const d of dirs) {
    try {
      return req(path.join(d, name)).chromium as Chromium
    } catch {
      /* try next */
    }
  }
  throw new Error('Playwright is not installed. Run: npm install --no-save playwright && npx playwright install chromium')
}

/** Helvetica can only draw Latin characters: swap or drop anything else. */
function safe(text: string, font: PDFFont) {
  const swapped = text.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/→/g, '-').replace(/×/g, 'x')
  return [...swapped]
    .filter((ch) => {
      try {
        font.encodeText(ch)
        return true
      } catch {
        return false
      }
    })
    .join('')
    .trim()
}

const READY = `(() => {
  const book = document.querySelector('#book[data-loaded]')
  if (!book) return false
  if (document.querySelector('[aria-label="Loading diagram"]')) return false
  if (document.querySelector('.animate-pulse')) return false
  if (document.body.innerText.includes('Loading glossary')) return false
  return true
})()`

async function openBook(page: Page, hash: string) {
  await page.goto('about:blank')
  await page.goto(BASE + '#' + hash, { waitUntil: 'networkidle' })
  await page.waitForFunction(READY, undefined, { timeout: 180_000, polling: 500 })
  await page.waitForTimeout(800)
}

async function printPart(page: Page, partId: string | null, fullBleed = false): Promise<Buffer> {
  await page.evaluate(
    ([id, bleed]: [string | null, boolean]) => {
      document.querySelectorAll<HTMLElement>('[data-part]').forEach((el) => {
        el.style.display = id === null || el.dataset.part === id ? '' : 'none'
      })
      document.getElementById('page-override')?.remove()
      if (bleed) {
        const s = document.createElement('style')
        s.id = 'page-override'
        s.textContent = '@page { margin: 0 } #book { max-width: none !important; }'
        document.head.appendChild(s)
      }
    },
    [partId, fullBleed],
  )
  return page.pdf({ format: 'A4', printBackground: true, preferCSSPageSize: true })
}

async function pageCount(buf: Buffer) {
  return (await PDFDocument.load(buf)).getPageCount()
}

async function buildBook(page: Page) {
  console.log('• Opening the book page…')
  await openBook(page, '/book')
  const parts = await page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>('[data-part]')].map((el) => ({ id: el.dataset.part!, title: el.dataset.title ?? '' })),
  )

  const buffers: Record<string, Buffer> = {}
  const counts: Record<string, number> = {}
  for (const p of parts) {
    buffers[p.id] = await printPart(page, p.id, p.id === 'cover')
    counts[p.id] = await pageCount(buffers[p.id])
    console.log(`  - ${p.title}: ${counts[p.id]} pages`)
  }

  // Page numbers for the contents.
  const starts: Record<string, number> = {}
  let n = 1
  for (const p of parts) {
    starts[p.id] = n
    n += counts[p.id]
  }
  await page.evaluate((s: Record<string, number>) => {
    document.querySelectorAll<HTMLElement>('[data-toc-page]').forEach((el) => {
      el.textContent = String(s[el.dataset.tocPage!] ?? '')
    })
  }, starts)
  const front = await printPart(page, 'front')
  if ((await pageCount(front)) !== counts.front) throw new Error('Contents page count changed after adding page numbers')
  buffers.front = front

  // Merge and stamp.
  const book = await PDFDocument.create()
  const font = await book.embedFont(StandardFonts.Helvetica)
  const bold = await book.embedFont(StandardFonts.HelveticaBold)
  const grey = rgb(0.4, 0.45, 0.55)
  let pageNo = 0
  for (const p of parts) {
    const src = await PDFDocument.load(buffers[p.id])
    const copied = await book.copyPages(src, src.getPageIndices())
    copied.forEach((pg, i) => {
      book.addPage(pg)
      pageNo++
      if (p.id === 'cover') return
      const { width } = pg.getSize()
      const num = String(pageNo)
      pg.drawText(num, { x: width / 2 - font.widthOfTextAtSize(num, 9) / 2, y: 26, size: 9, font, color: grey })
      if (i > 0) {
        const left = 'AI Practitioner Academy'
        const right = safe(p.title, font)
        pg.drawText(left, { x: 45, y: 812, size: 8, font: bold, color: grey })
        pg.drawText(right, { x: width - 45 - font.widthOfTextAtSize(right, 8), y: 812, size: 8, font, color: grey })
        pg.drawLine({ start: { x: 45, y: 806 }, end: { x: width - 45, y: 806 }, thickness: 0.4, color: rgb(0.8, 0.83, 0.88) })
      }
    })
  }
  book.setTitle('AI Practitioner Academy')
  book.setSubject('A practical course in AI integration for small UK businesses')
  book.setCreator('AI Practitioner Academy build script')
  const bytes = await book.save()
  fs.writeFileSync(path.join(OUT, BOOK_NAME), bytes)
  console.log(`✔ Book: ${pageNo} pages → output/${BOOK_NAME}`)
}

async function buildToolkit(page: Page) {
  const ids = fs
    .readdirSync(path.join(ROOT, 'content', 'toolkit'))
    .filter((f) => f.endsWith('.mdx'))
    .map((f) => f.replace(/\.mdx$/, ''))
    .sort()
  fs.mkdirSync(path.join(OUT, 'toolkit'), { recursive: true })
  for (const id of ids) {
    await openBook(page, `/book?sheet=${id}`)
    const buf = await printPart(page, null)
    const doc = await PDFDocument.load(buf)
    const font = await doc.embedFont(StandardFonts.Helvetica)
    const total = doc.getPageCount()
    if (total > 1) {
      doc.getPages().forEach((pg, i) => {
        const t = `Page ${i + 1} of ${total}`
        pg.drawText(t, { x: pg.getSize().width - 45 - font.widthOfTextAtSize(t, 8), y: 26, size: 8, font, color: rgb(0.4, 0.45, 0.55) })
      })
    }
    doc.setTitle(id)
    fs.writeFileSync(path.join(OUT, 'toolkit', `${id}.pdf`), await doc.save())
    console.log(`✔ Toolkit: ${id}.pdf (${total} page${total > 1 ? 's' : ''})`)
  }
}

function copyToSite() {
  // The deploy workflow also copies /output into the published site, so the PDFs only need saving once in the repo.
  for (const dest of [path.join(ROOT, 'dist', 'downloads')]) {
    fs.mkdirSync(path.join(dest, 'toolkit'), { recursive: true })
    fs.copyFileSync(path.join(OUT, BOOK_NAME), path.join(dest, BOOK_NAME))
    for (const f of fs.readdirSync(path.join(OUT, 'toolkit'))) fs.copyFileSync(path.join(OUT, 'toolkit', f), path.join(dest, 'toolkit', f))
  }
  console.log('✔ Copied the PDFs into dist/downloads so the local preview serves them')
}

async function main() {
  if (!fs.existsSync(path.join(ROOT, 'dist', 'index.html'))) throw new Error('Build the site first: npm run build')
  fs.mkdirSync(OUT, { recursive: true })
  const server = await preview({ root: ROOT, preview: { port: PORT, strictPort: true, open: false }, logLevel: 'warn' })
  const chromium = await loadChromium()
  const browser = await chromium.launch()
  try {
    const page = await browser.newPage({ viewport: { width: 900, height: 1200 }, colorScheme: 'light' })
    await page.emulateMedia({ media: 'print' })
    const only = process.argv[2]
    if (only !== 'toolkit') await buildBook(page)
    if (only !== 'book') await buildToolkit(page)
    copyToSite()
  } finally {
    await browser.close()
    await new Promise<void>((r) => server.httpServer.close(() => r()))
  }
}

main().catch((e) => {
  console.error('✘ PDF build failed:', e instanceof Error ? e.message : e)
  process.exit(1)
})
