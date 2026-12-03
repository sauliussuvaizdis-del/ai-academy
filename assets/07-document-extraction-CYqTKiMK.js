import{s as d,j as e}from"./index-C5YhD3k8.js";const h={title:"Document extraction into a spreadsheet",module:8,lesson:"8.7",minutes:8,objectives:["Build an automation that extracts fields from invoices and delivery notes into a spreadsheet","Design a fixed output schema and validation checks","Route low-confidence or mismatched documents to a person"],lastChecked:"2026-12-03",quiz:"l08-07"};function a(n){const t={code:"code",em:"em",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...d(),...n.components},{Callout:i,Checklist:r,Exercise:o,PromptBox:c}=t;return i||s("Callout"),r||s("Checklist"),o||s("Exercise"),c||s("PromptBox"),e.jsxs(e.Fragment,{children:[e.jsx(t.h2,{children:"Why this matters"}),`
`,e.jsx(t.p,{children:"Supplier invoices, delivery notes, timesheets and certificates arrive as PDFs and photos, and someone types the details into a spreadsheet or accounts package. It's slow, boring and error-prone. AI can now read these documents reliably enough to do the first pass, with a person checking the exceptions."}),`
`,e.jsx(t.h2,{children:"Core explanation"}),`
`,e.jsx(t.h3,{children:"What it does"}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-mermaid",children:`flowchart TB
  A["Invoice or delivery note<br/>emailed or photographed"] --> B["Saved to a Drive or<br/>OneDrive folder"]
  B --> C["Make: new file"]
  C --> D["AI vision step:<br/>extract fields into<br/>fixed JSON schema"]
  D --> E["Validation checks:<br/>totals add up? supplier<br/>known? job number valid?"]
  E --> F["Row added to the<br/>spreadsheet: OK, or<br/>flagged 'Check' with<br/>the reason"]
  F --> H["Person reviews<br/>flagged rows only"]
`})}),`
`,e.jsx(t.h3,{children:"Design the schema first"}),`
`,e.jsx(t.p,{children:"Agree exactly which fields the client needs. For a builder's supplier invoices, for example:"}),`
`,e.jsxs(t.p,{children:[e.jsx(t.code,{children:"supplier"}),", ",e.jsx(t.code,{children:"invoice_number"}),", ",e.jsx(t.code,{children:"invoice_date"})," (DD/MM/YYYY), ",e.jsx(t.code,{children:"job_reference"}),", ",e.jsx(t.code,{children:"net"}),", ",e.jsx(t.code,{children:"vat"}),", ",e.jsx(t.code,{children:"gross"}),", ",e.jsx(t.code,{children:"line_items"})," (description, quantity, unit price), ",e.jsx(t.code,{children:"due_date"}),"."]}),`
`,e.jsxs(t.p,{children:["Tell the AI to return ",e.jsx(t.code,{children:"null"})," for any field it can't read, never to guess."]}),`
`,e.jsx(c,{text:`Extract data from this supplier invoice. Return ONLY JSON matching this schema: {"supplier": string, "invoice_number": string, "invoice_date": "DD/MM/YYYY", "job_reference": string or null, "net": number, "vat": number, "gross": number, "due_date": "DD/MM/YYYY" or null, "line_items": [{"description": string, "quantity": number, "unit_price": number}]}. Use null for anything you can't read clearly. Do not guess. Amounts in pounds as plain numbers.`}),`
`,e.jsx(t.h3,{children:"Validation: the part that makes it trustworthy"}),`
`,e.jsx(t.p,{children:"AI extraction is good but not perfect, especially with poor photos. Add simple checks after the AI step:"}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Arithmetic:"})," does net + VAT equal gross (within 1p)? Do the line items add up to net?"]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Known supplier:"})," is the supplier on the client's list?"]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Duplicate:"})," has this invoice number from this supplier already been logged?"]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Missing fields:"})," any ",e.jsx(t.code,{children:"null"})," in a required field?"]}),`
`]}),`
`,e.jsxs(t.p,{children:["Anything that fails goes into the sheet with a ",e.jsx(t.strong,{children:'"Check"'})," flag and the reason. A person reviews only those rows."]}),`
`,e.jsx(i,{type:"tip",children:e.jsx(t.p,{children:"Many accounting tools already extract invoices (Dext, Hubdoc, AutoEntry, and features in Xero, QuickBooks and Sage). If the goal is getting bills into the accounts, check those first. Build custom extraction when the client needs data the accounts tools don't capture, such as job references, delivery note quantities or certificate details."})}),`
`,e.jsx(t.h3,{children:"Build checklist"}),`
`,e.jsx(r,{id:"l8-7-build",title:"Document extraction build steps",items:["Agree the fields, formats and the list of known suppliers","Create the input folder and the output spreadsheet with matching columns plus Status and Reason","Make scenario: watch the folder for new files","Add the AI vision/document step with the schema prompt","Parse the JSON and run the validation checks","Add the row; set Status to OK or Check with the reason","Move the processed file to a 'Done' folder to prevent reprocessing","Add an error handler: unreadable files are flagged, not skipped","Run the test set and measure accuracy","Document the scenario and the review routine"]}),`
`,e.jsx(t.h3,{children:"Test plan"}),`
`,e.jsx(t.p,{children:"Use 20 real past documents (with the client's permission): clean PDFs, phone photos, a skewed photo, a multi-page invoice, a credit note and a duplicate. Compare each extracted field to the real values. Aim for: required fields correct on at least 90% of clean PDFs; every error caught by validation or flagged; the duplicate flagged; the credit note recognised (negative or flagged)."}),`
`,e.jsx(t.h3,{children:"Cost and handover"}),`
`,e.jsxs(t.p,{children:[e.jsx(t.em,{children:"Illustrative example."}),' AI vision extraction for 200 documents a month typically costs a few pounds in API usage, plus the Make plan. Build: 6–10 hours, about £600–£900. Hand over the review routine (who checks "Check" rows, and when), how to add a new supplier, and the accuracy you measured.']}),`
`,e.jsx(t.h2,{children:"Worked example: Northside Builders' Merchants"}),`
`,e.jsx(t.p,{children:e.jsx(t.em,{children:"Fictional business; all figures are an illustrative example."})}),`
`,e.jsxs(t.p,{children:[e.jsx(t.strong,{children:"Northside"})," is an independent merchant in Sheffield whose yard team photographs about 300 supplier delivery notes a month. The office then typed quantities into a stock spreadsheet, taking around 12 hours a month and causing frequent stock errors."]}),`
`,e.jsx(t.p,{children:"The consultant built this extraction with delivery-note fields (supplier, date, product code, description, quantity) and a check against the product code list. In testing, accuracy on clean photos was high, but dark photos caused misreads; the yard team was given a 30-second photo guide (flat, well lit, whole page)."}),`
`,e.jsxs(t.p,{children:[e.jsx(t.strong,{children:"Outcome (illustrative):"})," office time fell from about 12 to 3 hours a month (checking flagged rows only), and stock discrepancies dropped."]}),`
`,e.jsx(t.h2,{children:"Tools"}),`
`,e.jsx(i,{type:"changes",title:"Changes fast: checked 3 December 2026",children:e.jsx(t.p,{children:"Document AI capabilities and prices improve quickly. Check whether the client's accounting software already includes extraction before building."})}),`
`,e.jsxs(t.table,{children:[e.jsx(t.thead,{children:e.jsxs(t.tr,{children:[e.jsx(t.th,{children:"Tool"}),e.jsx(t.th,{children:"Role"}),e.jsx(t.th,{children:"Approximate UK cost 🔄"})]})}),e.jsxs(t.tbody,{children:[e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"Make or Zapier"})}),e.jsx(t.td,{children:"Folder watch, validation, spreadsheet"}),e.jsx(t.td,{children:"About £9–£24/month"})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"AI with vision (OpenAI, Anthropic, Google)"})}),e.jsx(t.td,{children:"Reads the documents"}),e.jsx(t.td,{children:"Pay-as-you-go; typically pence per document"})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"Dext, Hubdoc, AutoEntry"})}),e.jsx(t.td,{children:"Off-the-shelf invoice extraction into accounts"}),e.jsx(t.td,{children:"About £20–£50/month, or included with some accounting plans"})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"Google Sheets or Excel"})}),e.jsx(t.td,{children:"Output"}),e.jsx(t.td,{children:"Existing"})]})]})]}),`
`,e.jsx(t.h2,{children:"Hands-on exercise"}),`
`,e.jsxs(o,{minutes:15,title:"Test extraction and validation by hand",children:[e.jsx(t.p,{children:"Find three invoices or receipts (your own, or sample invoices from the internet). Photograph one badly on purpose. Paste each into an AI assistant with the schema prompt, then check: do the numbers add up? Are any fields null?"}),e.jsxs(t.p,{children:[e.jsx(t.strong,{children:"Expected result:"})," three JSON results. The clean ones should be accurate; the bad photo should show nulls or errors that your validation checks (arithmetic, missing fields) would catch. Write down which check caught each problem."]})]}),`
`,e.jsx(t.h2,{children:"Common mistakes"}),`
`,e.jsxs(t.ol,{children:[`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"No validation."})," Without checks, errors flow silently into the accounts."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Letting the AI guess unreadable values."})," Require ",e.jsx(t.code,{children:"null"})," instead."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Reprocessing the same file."})," Move processed files to a Done folder."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Building what the accounts software already does."})," Check first."]}),`
`]}),`
`,e.jsx(t.h2,{children:"Key takeaways"}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsxs(t.li,{children:["Extraction = ",e.jsx(t.strong,{children:"fixed schema + AI reading + validation + human review of exceptions"}),"."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Validation checks"})," (arithmetic, known supplier, duplicates, missing fields) make it trustworthy."]}),`
`,e.jsxs(t.li,{children:["The AI must return ",e.jsx(t.strong,{children:"null rather than guess"}),"."]}),`
`,e.jsxs(t.li,{children:["Check ",e.jsx(t.strong,{children:"existing extraction tools"})," before building a custom one."]}),`
`]})]})}function u(n={}){const{wrapper:t}={...d(),...n.components};return t?e.jsx(t,{...n,children:e.jsx(a,{...n})}):a(n)}function s(n,t){throw new Error("Expected component `"+n+"` to be defined: you likely forgot to import, pass, or provide it.")}export{u as default,h as frontmatter};
