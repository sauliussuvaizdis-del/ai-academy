# AI Practitioner Academy

A self-study course that teaches you to find, build, sell and support practical AI for small UK businesses. It produces three things from the same lesson files:

1. **A learning website**: lessons, diagrams, quizzes, flashcards, role-plays, calculators and progress tracking.
2. **A PDF book** (A4, about 450 pages): `output/AI-Practitioner-Academy.pdf`.
3. **Twelve printable toolkit sheets** as separate PDFs: `output/toolkit/`.

The PDFs are saved in the repository and published with the site, so they can be downloaded from the **Toolkit** page on your phone.

**Live site:** https://sauliussuvaizdis-del.github.io/ai-academy/

## How the live site updates (no computer needed)

Every time new work is pushed to GitHub, a robot (GitHub Actions) builds the site and publishes it. It takes about 2 minutes. You can watch it on the repo's **Actions** tab: a green tick means the site is updated, and a red cross means something failed.

## Where things live

| Folder | What's in it |
|---|---|
| `content/curriculum.json` | The course map: every module and lesson, with its minutes |
| `content/modules/` | One `.mdx` file per lesson (plain text with a few extras, see below) |
| `content/quizzes/` | Quiz questions: `l01-01.json` is lesson 1.1's quiz, `m01.json` is module 1's quiz |
| `content/flashcards/glossary.json` | Glossary terms and flashcards |
| `content/scenarios/` | Role-play conversations |
| `content/exam/final.json` | The final exam |
| `content/toolkit/` | Cheat sheets and templates |
| `src/` | The website's code (you shouldn't need to touch this) |
| `scripts/` | The content checker and PDF builder |
| `output/` | Generated PDFs |

## Editing a lesson

Lessons are text files. You can edit them directly on GitHub: open the file, tap the pencil icon, make your change and tap **Commit changes**. The site rebuilds itself.

- Text between the `---` lines at the top is the lesson's settings: title, minutes, learning objectives, the date facts were last checked, and which quiz it uses.
- `## Heading` starts a section. Every lesson must have these sections, in order: *Why this matters, Core explanation, Worked example, Tools, Hands-on exercise, Common mistakes, Key takeaways.*
- `**bold**`, `*italic*`, `- bullet`, `1. numbered` work as you'd expect.
- Coloured boxes: `<Callout type="tip">…</Callout>`. The types are `tip` 💡, `warning` ⚠️, `trades` 🏗️, `money` 💷 and `changes` 🔄.
- Diagrams: a block starting with three backticks and the word `mermaid` is drawn as a flowchart.

If an edit breaks a rule (a missing section, a quiz without explanations, leftover placeholder text), the build stops, the Actions tab shows a red cross, and the log says exactly what's wrong.

## Commands (only needed on a computer)

You only need these if you ever work on a computer with [Node.js](https://nodejs.org) installed. Open a terminal in this folder and type:

| Command | What it does, in plain English |
|---|---|
| `npm install` | Downloads the building blocks the site needs. Run once, or after the project updates. |
| `npm run dev` | Starts a private preview of the site at http://localhost:5173 that refreshes as you edit. Press Ctrl+C to stop. |
| `npm run check:content` | Checks every lesson, quiz and glossary file against the course rules and lists any problems. |
| `npm run build` | Runs the checks, then produces the finished website in the `dist` folder. |
| `npm run preview` | Shows the finished `dist` website locally, exactly as visitors will see it. |
| `npm run lint` | Checks the code for common programming mistakes. |
| `npm run check:content -- --strict` | The full "definition of done" check: also requires the glossary (80+ terms), 3+ role-plays and the 60-question exam. |
| `npm run build:pdf` | Builds the site, then makes the PDF book and the toolkit PDFs in `output/`. Takes a few minutes. The first time, it may ask you to install the invisible browser it prints with: run `npm install --no-save playwright` then `npx playwright install chromium`. |
| `npm run pdf:only -- book` or `-- toolkit` | Re-makes just the book or just the toolkit PDFs, using the site already built. |

## Your progress

Progress (completed lessons, quiz scores, flashcards, checklists) is saved in your phone's browser only. There's no login. Use **My progress → Export progress** to download a backup file, and **Import progress** to restore it, for example on a new phone.

## What's in the site

| Page | What it does |
|---|---|
| **Home** | Course map, % complete, time remaining, "continue where you left off", quiz scores per module |
| **Modules and lessons** | 15 modules (0–14), 68 lessons, each with a diagram, worked example, exercise and 5-question quiz; a 10–15 question quiz per module |
| **Tools** | Process-mapping worksheet, opportunity scorer (2×2 chart), ROI calculator, pricing calculator |
| **Glossary** | 90 terms as flip-card flashcards ("know it / review again") and an A–Z list |
| **Toolkit** | The 12 cheat sheets and templates, readable on screen or downloadable as PDFs, plus the whole book |
| **Exam** | 60 questions, optional 20-minute timer, 75% pass mark, score by module, review of wrong answers and a printable certificate |
| **My progress** | Export and import your progress |
| **Search** | Searches every lesson and the glossary |

## Updating the PDFs after editing content

Edits to lessons update the website automatically, but the PDFs only change when they're rebuilt. On a computer, run `npm run build:pdf`, then commit the changed files in `output/`. Or ask Claude Code to "rebuild the PDF book and push it".

## Keeping facts current

Tool names, features and prices change fast. Every lesson has a `lastChecked` date in its settings, and pricing sections carry a 🔄 "Changes fast: checked [date]" box. Every few months, re-check the Tools sections (and the Tool directory in `content/toolkit/10-tool-directory.mdx`) against suppliers' pricing pages, update the figures and change the dates.

## Deploying somewhere else

The site is fully static: everything is in the `dist` folder after `npm run build`. To host it on Hostinger, Netlify or any other web host, upload the **contents** of `dist` (and copy `output/` into `dist/downloads/` so the PDF links work). No database, server or login is needed. On Netlify, you can instead connect the GitHub repository with build command `npm run build` and publish folder `dist`.
