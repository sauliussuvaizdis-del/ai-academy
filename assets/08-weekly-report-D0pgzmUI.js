import{s as h,j as e}from"./index-C5YhD3k8.js";const c={title:"Weekly business report generator",module:8,lesson:"8.8",minutes:8,objectives:["Build an automation that gathers weekly figures and produces a short plain-English report","Keep all calculations in the spreadsheet, and use AI only to explain them","Choose five to eight measures that matter to the owner"],lastChecked:"2026-12-03",quiz:"l08-08"};function l(n){const s={code:"code",em:"em",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...h(),...n.components},{Callout:r,Checklist:o,Exercise:i,PromptBox:a}=s;return r||t("Callout"),o||t("Checklist"),i||t("Exercise"),a||t("PromptBox"),e.jsxs(e.Fragment,{children:[e.jsx(s.h2,{children:"Why this matters"}),`
`,e.jsx(s.p,{children:"Most small-business owners run on gut feel because pulling figures together takes too long. A short report every Monday morning (enquiries, quotes, jobs won, money in, money owed) helps them spot problems early and shows the value of your other builds. It's also an excellent retainer anchor: the report proves every week that your work is paying off."}),`
`,e.jsx(s.h2,{children:"Core explanation"}),`
`,e.jsx(s.h3,{children:"What it does"}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-mermaid",children:`flowchart TB
  A["Sunday night:<br/>Make collects data"] --> B["Sources: enquiry log,<br/>quote sheet, job app,<br/>accounts (Xero/QuickBooks)"]
  B --> C["Spreadsheet calculates<br/>the figures and<br/>week-on-week changes"]
  C --> D["AI writes a short<br/>plain-English summary<br/>from the calculated figures"]
  D --> E["Monday 7am:<br/>email or message<br/>to the owner"]
`})}),`
`,e.jsx(s.h3,{children:"The golden rule: spreadsheets calculate, AI explains"}),`
`,e.jsx(s.p,{children:"Language models can make arithmetic mistakes. So:"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"All numbers are calculated in the spreadsheet"})," (or come straight from the accounts software)."]}),`
`,e.jsxs(s.li,{children:["The AI receives the ",e.jsx(s.strong,{children:"finished figures"})," and writes the words: what went up, what went down, what to look at."]}),`
`,e.jsxs(s.li,{children:["The prompt tells the AI to ",e.jsx(s.strong,{children:"use only the figures provided"})," and not calculate anything new."]}),`
`]}),`
`,e.jsx(s.h3,{children:"Choose 5–8 measures"}),`
`,e.jsx(s.p,{children:"Pick measures the owner can act on. For a trades firm:"}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"Measure"}),e.jsx(s.th,{children:"Source"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"Enquiries received (and by channel)"}),e.jsx(s.td,{children:"Enquiry log (lesson 8.1)"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"Average time to first reply"}),e.jsx(s.td,{children:"Enquiry log"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"Quotes sent / quotes won / win rate"}),e.jsx(s.td,{children:"Quote sheet or job app"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"Value of work won"}),e.jsx(s.td,{children:"Quote sheet or job app"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"Money received this week"}),e.jsx(s.td,{children:"Accounts"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"Money owed and over 30 days"}),e.jsx(s.td,{children:"Accounts"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"Reviews received"}),e.jsx(s.td,{children:"Google Business Profile (manual or count)"})]})]})]}),`
`,e.jsx(s.h3,{children:"Summary prompt"}),`
`,e.jsx(a,{text:"Write a short Monday report for [owner], who runs [Firm]. Use ONLY the figures below; do not calculate anything new. Structure: 1) Three-line headline of the week, 2) What's going well (max 3 bullets), 3) What needs attention (max 3 bullets, e.g. overdue invoices over 30 days, slow replies), 4) One suggested action for this week. Plain English, UK spelling, £, under 200 words, no hype. Figures: [table of this week, last week, 4-week average]"}),`
`,e.jsx(s.h3,{children:"Build checklist"}),`
`,e.jsx(o,{id:"l8-8-build",title:"Weekly report build steps",items:["Agree the 5–8 measures and where each comes from","Create a 'Weekly figures' sheet with formulas for each measure and week-on-week change","Make scenario: Sunday 10pm, pull data from each source into the sheet (or read from the logs)","Read the calculated row back into Make","AI step: summary prompt with the figures table","Send by email (or Teams/WhatsApp) at 7am Monday","Add an error handler: if a source fails, send the report anyway with 'data missing' noted","Check four weeks of historic figures against the accounts","Document sources, formulas and the schedule"]}),`
`,e.jsx(s.h3,{children:"Test plan"}),`
`,e.jsx(s.p,{children:'Back-fill four past weeks and generate a report for each. Check every number in the report against the sheet (they must match exactly) and against the accounts. Then remove one data source and confirm the report says "data missing" rather than inventing a figure.'}),`
`,e.jsx(s.h3,{children:"Cost and handover"}),`
`,e.jsxs(s.p,{children:[e.jsx(s.em,{children:"Illustrative example."}),' Running cost: within a Make plan plus pennies of AI per week. Build: 6–10 hours depending on sources, about £500–£900. Hand over the measure definitions (so everyone means the same thing by "win rate") and explain how to change a measure.']}),`
`,e.jsx(s.h2,{children:"Worked example: Patel & Rowe Builders (continued)"}),`
`,e.jsx(s.p,{children:e.jsx(s.em,{children:"Fictional business; all figures are an illustrative example."})}),`
`,e.jsx(s.p,{children:"After the enquiry and quote builds, the consultant added a Monday report for Sanjay Patel. In week three it showed £18,400 owed over 30 days, mostly from one developer client. Sanjay hadn't realised it had grown so large. He called the client that morning and agreed a payment plan."}),`
`,e.jsx(s.p,{children:"The report also showed the win rate climbing from 24% to 33% over two months since the quote follow-ups went live, which made renewing the support retainer an easy decision."}),`
`,e.jsx(s.h2,{children:"Tools"}),`
`,e.jsx(r,{type:"changes",title:"Changes fast: checked 3 December 2026",children:e.jsx(s.p,{children:"Accounting and job-management connectors in Make and Zapier change; check that the client's software has a supported connector or an export."})}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"Tool"}),e.jsx(s.th,{children:"Role"}),e.jsx(s.th,{children:"Approximate UK cost 🔄"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Google Sheets or Excel"})}),e.jsx(s.td,{children:"Calculations"}),e.jsx(s.td,{children:"Existing"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Make or Zapier"})}),e.jsx(s.td,{children:"Collect data, call AI, send report"}),e.jsx(s.td,{children:"About £9–£24/month"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Xero, QuickBooks, Sage connectors"})}),e.jsx(s.td,{children:"Money in and money owed"}),e.jsx(s.td,{children:"Included with the accounts subscription"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"AI API or the platform's AI step"})}),e.jsx(s.td,{children:"Plain-English summary"}),e.jsx(s.td,{children:"Pence per week"})]})]})]}),`
`,e.jsx(s.h2,{children:"Hands-on exercise"}),`
`,e.jsxs(i,{minutes:15,title:"Build the sheet and test the summary",children:[e.jsx(s.p,{children:"Create a sheet with six measures for a fictional firm across five weeks, with formulas for week-on-week change and a 4-week average. Paste the latest week's figures into an AI assistant with the summary prompt."}),e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Expected result:"}),' a report under 200 words whose numbers all match your sheet exactly, with one sensible suggested action. If the AI changes or calculates a number, add "copy figures exactly as given" to the prompt.']})]}),`
`,e.jsx(s.h2,{children:"Common mistakes"}),`
`,e.jsxs(s.ol,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Letting AI do the maths."})," Calculate in the spreadsheet."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Too many measures."})," Five to eight the owner can act on."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Silent failures."})," A missing source must be shown as missing, not guessed."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Undefined measures."})," Agree exactly what each one means."]}),`
`]}),`
`,e.jsx(s.h2,{children:"Key takeaways"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:["A weekly report turns scattered data into ",e.jsx(s.strong,{children:"five minutes of insight every Monday"}),"."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Spreadsheets calculate; AI explains."})," Never let the AI produce new numbers."]}),`
`,e.jsxs(s.li,{children:["Choose ",e.jsx(s.strong,{children:"5–8 actionable measures"})," with clear definitions and sources."]}),`
`,e.jsxs(s.li,{children:["The report also ",e.jsx(s.strong,{children:"proves the value of your other builds"}),", which supports retainers."]}),`
`]})]})}function u(n={}){const{wrapper:s}={...h(),...n.components};return s?e.jsx(s,{...n,children:e.jsx(l,{...n})}):l(n)}function t(n,s){throw new Error("Expected component `"+n+"` to be defined: you likely forgot to import, pass, or provide it.")}export{u as default,c as frontmatter};
