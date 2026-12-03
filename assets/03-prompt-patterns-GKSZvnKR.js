import{s as l,j as e}from"./index-C5YhD3k8.js";const h={title:"Prompt patterns for business: drafting, summarising, extracting, classifying, checking",module:3,lesson:"3.3",minutes:13,objectives:["Recognise the five core prompt patterns behind most business AI tasks","Write a reliable prompt for each pattern, including output formats an automation can use","Chain patterns together into a simple workflow","Choose the right level of human review for each pattern"],lastChecked:"2026-12-03",quiz:"l03-03"};function a(s){const n={code:"code",em:"em",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...l(),...s.components},{Callout:i,Exercise:o,PromptBox:t}=n;return i||r("Callout"),o||r("Exercise"),t||r("PromptBox"),e.jsxs(e.Fragment,{children:[e.jsx(n.h2,{children:"Why this matters"}),`
`,e.jsxs(n.p,{children:["Almost every AI task a small business needs is one of five patterns: ",e.jsx(n.strong,{children:"drafting, summarising, extracting, classifying or checking"}),`. Once you recognise them, you stop starting from a blank page. You'll spot them in discovery ("that's an extraction job"), you'll write prompts faster, and you'll know which checks each one needs. These five patterns are also the AI steps in every Module 8 build.`]}),`
`,e.jsx(n.h2,{children:"Core explanation"}),`
`,e.jsx(n.h3,{children:"The five patterns"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-mermaid",children:`flowchart LR
  X["Email, notes,<br/>document,<br/>photo, call"] --> D["DRAFT<br/>new text"]
  X --> S["SUMMARISE<br/>shorter"]
  X --> E["EXTRACT<br/>fields"]
  X --> C["CLASSIFY<br/>category"]
  X --> K["CHECK<br/>vs rules"]
`})}),`
`,e.jsx(n.h3,{children:"1. Drafting"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"What it is:"})," writing something new from notes or instructions: replies, quotes, letters, posts, job descriptions, method statements."]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Key techniques:"})," the five blocks from lesson 3.1, especially examples of the owner's tone, and constraints against invented facts."]}),`
`,e.jsx(t,{text:"Draft a reply to the customer email below for [Business]. Tone: friendly, plain English, UK spelling, under 150 words. Include: thanks, answer to their question using only the facts I give, and a clear next step. Facts: [facts]. Do not mention prices or dates unless listed in the facts. Email: [paste]"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Human review:"})," always, before anything goes to a customer. Drafting is where invented details slip in."]}),`
`,e.jsx(n.h3,{children:"2. Summarising"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"What it is:"})," turning long material into short, useful material: email threads, meeting transcripts, long specifications, tender documents, complaint histories."]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Key techniques:"})," say ",e.jsx(n.strong,{children:"who the summary is for and what they need to decide"}),'. "Summarise this" gives a generic précis. "Summarise for the owner, who needs to decide whether to bid" gives a useful one. Ask for a fixed structure, and for direct quotes on anything critical.']}),`
`,e.jsx(t,{text:"Summarise this tender document for a small building contractor deciding whether to bid. Use these headings: Scope in 3 bullets | Key dates | Contract type and payment terms | Unusual risks or obligations | Information missing. Quote exact wording for any penalty, retention or insurance requirement. Document: [paste or attach]"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Human review:"})," read the original for anything the decision depends on. Summaries can drop the one clause that matters."]}),`
`,e.jsx(n.h3,{children:"3. Extracting"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"What it is:"})," pulling specific fields out of unstructured content: name, address, phone and job type from an enquiry; supplier, date, items and total from an invoice; make, model and serial number from a boiler photo."]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Key techniques:"})," list the ",e.jsx(n.strong,{children:"exact fields"}),", specify the ",e.jsx(n.strong,{children:"output format"})," (a table, or JSON for automations: a simple machine-readable list of labels and values), and say what to do when a field is missing."]}),`
`,e.jsx(t,{text:"Extract these fields from the enquiry below and return ONLY valid JSON with exactly these keys: name, phone, email, postcode, job_type, budget_mentioned, urgency (low/medium/high), preferred_contact. Use null for anything not stated. Do not guess. Enquiry: [paste]"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Human review:"})," spot-check regularly, and always check money totals and anything that drives a payment or legal record."]}),`
`,e.jsx(n.h3,{children:"4. Classifying"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"What it is:"})," sorting things into categories you define: enquiry type (new job / existing customer / supplier / spam), urgency, sentiment (happy / neutral / unhappy), or which team member should handle it."]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Key techniques:"})," give a ",e.jsx(n.strong,{children:"fixed list of categories with a one-line definition each"}),`, ask for exactly one label, and include an "other / unsure" option so it doesn't force a bad fit.`]}),`
`,e.jsx(t,{text:"Classify this email into exactly ONE category. Categories: NEW_ENQUIRY (a potential customer asking about work), EXISTING_JOB (a current customer about their job), COMPLAINT (unhappy about our work or service), SUPPLIER (from a supplier or merchant), ADMIN (invoices, HMRC, insurance, etc.), SPAM, UNSURE. Reply with the category name only, then a new line with one short reason. Email: [paste]"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Human review:"})," monitor a sample weekly. Route UNSURE and COMPLAINT to a person."]}),`
`,e.jsx(n.h3,{children:"5. Checking"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"What it is:"})," comparing content against rules or a source, such as a quote against the scope, a draft against the brand guide, a RAMS document against a checklist, or an invoice against the purchase order."]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Key techniques:"})," give the AI ",e.jsx(n.strong,{children:"the rules or checklist"}),', and ask it to list issues with a quoted location, not to rewrite. Ask it to say "no issues found" explicitly if none are found.']}),`
`,e.jsx(t,{text:"Check this draft quote against the scope of works below. List every item in the scope that is missing or different in the quote, and anything in the quote not in the scope. For each, quote the relevant line. If everything matches, say 'No discrepancies found'. Do not rewrite the quote. Scope: [paste] Quote: [paste]"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Human review:"})," AI checking is a ",e.jsx(n.strong,{children:"second pair of eyes, not a sign-off"}),". It catches many slips but can miss things, so the responsible person still signs."]}),`
`,e.jsx(i,{type:"warning",children:e.jsxs(n.p,{children:["Checking safety-critical documents (RAMS, fire strategies, structural calculations, gas or electrical certificates) with AI can help spot gaps, but ",e.jsx(n.strong,{children:"never replaces a competent person's review"}),". Make that clear to clients in writing (lesson 9.4)."]})}),`
`,e.jsx(n.h3,{children:"Chaining patterns"}),`
`,e.jsx(n.p,{children:"Real workflows chain several patterns, which is exactly what automations do in Module 4:"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Incoming email → CLASSIFY"})," (is it a new enquiry?) ",e.jsx(n.strong,{children:"→ EXTRACT"})," (name, phone, job type) ",e.jsx(n.strong,{children:"→ DRAFT"})," (reply) ",e.jsx(n.strong,{children:"→ CHECK"})," (does it follow the rules, with no price mentioned?) ",e.jsx(n.strong,{children:"→ human approval → send."})]}),`
`,e.jsxs(n.p,{children:["Each step is a separate, focused prompt. ",e.jsx(n.strong,{children:"Small, single-job prompts are more reliable than one giant prompt"})," that tries to do everything, and they're easier to fix when something goes wrong."]}),`
`,e.jsx(i,{type:"trades",children:e.jsx(n.p,{children:"It's the same reason you don't ask one operative to dig, pour, lay blocks and plaster in one go. Separate trades, clear handovers, a check at each stage."})}),`
`,e.jsx(n.h2,{children:"Worked example: Fairfax Property Maintenance"}),`
`,e.jsx(n.p,{children:e.jsx(n.em,{children:"Fictional business; figures are an illustrative example."})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Fairfax Property Maintenance"})," in Bristol handles repairs for landlords and letting agents. Its shared inbox gets about 60 emails a day. Office coordinator Priya spent most mornings reading, sorting and retyping."]}),`
`,e.jsx(n.p,{children:e.jsx(n.strong,{children:"Pattern-by-pattern redesign:"})}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Classify"})," every email: NEW_REPAIR, UPDATE, INVOICE, COMPLAINT, OTHER."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Extract"})," from NEW_REPAIR emails: property address, tenant contact, problem, urgency, and the access arrangements."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Summarise"})," long email threads into a 3-line status for the job record."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Draft"}),` acknowledgements to tenants ("We've logged your repair: reference 1234").`]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Check"})," contractor invoices against the agreed rate card, flagging differences."]}),`
`]}),`
`,e.jsx(n.p,{children:"Priya approves acknowledgements, and reviews all COMPLAINT and UNSURE items herself."}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Outcome (illustrative):"})," morning inbox processing fell from about 2.5 hours to about 1 hour. Classification was right about 95 out of 100 times in the first month's sample, and the misfiles were mainly between UPDATE and NEW_REPAIR, fixed by tightening the category definitions. The invoice check caught three over-charges in the first quarter."]}),`
`,e.jsx(n.h2,{children:"Tools"}),`
`,e.jsx(i,{type:"changes",title:"Changes fast: checked 3 December 2026",children:e.jsx(n.p,{children:'"Structured outputs" (forcing a model to return valid JSON) are supported in the AI steps of Make, Zapier and n8n, and directly via the OpenAI, Anthropic and Google APIs. Exact options change with each platform release.'})}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Tool"}),e.jsx(n.th,{children:"Best for"}),e.jsx(n.th,{children:"Approximate UK cost 🔄"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsxs(n.td,{children:[e.jsx(n.strong,{children:"Any AI assistant"})," (ChatGPT, Claude, Gemini, Copilot)"]}),e.jsx(n.td,{children:"Testing and refining each pattern by hand"}),e.jsx(n.td,{children:"Free tiers; paid about £18–£20/month"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"AI steps in Make or Zapier"})}),e.jsx(n.td,{children:"Running patterns automatically in workflows (Module 4)"}),e.jsx(n.td,{children:"Platform plan plus AI usage"})]}),e.jsxs(n.tr,{children:[e.jsxs(n.td,{children:[e.jsx(n.strong,{children:"AI provider APIs"})," (OpenAI, Anthropic, Google)"]}),e.jsx(n.td,{children:"Classification and extraction at volume inside automations"}),e.jsx(n.td,{children:"Pay per use; small-business volumes often cost a few pounds a month"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Google Sheets or Excel"})}),e.jsx(n.td,{children:"Logging outputs so you can check accuracy"}),e.jsx(n.td,{children:"Included with Workspace or Microsoft 365"})]})]})]}),`
`,e.jsx(n.h2,{children:"Hands-on exercise"}),`
`,e.jsxs(o,{minutes:15,title:"Run all five patterns on one email thread",children:[e.jsxs(n.ol,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Make a test email (3 minutes)."})," Write (or have AI write) a realistic, slightly messy customer email to a building firm: someone with a leaking flat roof over a kitchen extension who mentions their address, a phone number, that it's getting worse, that the original builder has gone bust, and asks whether you also do guttering."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Run the five patterns (10 minutes)"}),", using the prompts above, one at a time in the same chat:",`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Classify"})," it."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Extract"})," the fields as JSON."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Summarise"})," it in two lines for the owner."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Draft"})," a reply (facts: you do flat roofs and guttering, you can visit Wednesday or Friday, no prices before a survey)."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Check"})," your draft against the rules: no prices, offers both slots, answers the guttering question."]}),`
`]}),`
`]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Review (2 minutes)."})," Note anything the AI got wrong or guessed."]}),`
`]}),e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Expected result:"})," a classification of NEW_ENQUIRY, valid JSON with null for anything not stated, a two-line summary mentioning urgency, a reply under 150 words offering both slots and confirming guttering, and a check that either passes or flags a specific issue. You've now run, by hand, the exact chain that lesson 8.1 automates."]})]}),`
`,e.jsx(n.h2,{children:"Common mistakes"}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:'"Summarise this" with no audience or purpose.'})," Say who it's for and what they need to decide."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Classification without an UNSURE option."})," The AI forces a bad fit instead of flagging doubt."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Extraction without a missing-field rule."}),' It guesses. Always say "use null" or "write CHECK".']}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"One giant prompt doing five jobs."})," Split it into focused steps; they're more reliable and easier to fix."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Treating AI checking as sign-off."})," It's a second pair of eyes; the responsible person still signs."]}),`
`]}),`
`,e.jsx(n.h2,{children:"Key takeaways"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Most business AI is one of five patterns: ",e.jsx(n.strong,{children:"draft, summarise, extract, classify, check"}),"."]}),`
`,e.jsx(n.li,{children:"Each has its own technique: tone examples for drafting, audience for summaries, exact fields for extraction, fixed categories with UNSURE for classifying, and rules for checking."}),`
`,e.jsxs(n.li,{children:["Use ",e.jsx(n.strong,{children:"structured output"})," (fixed headings or JSON) when the result feeds another step."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Chain small prompts"})," rather than writing one giant one."]}),`
`,e.jsxs(n.li,{children:["Match the ",e.jsx(n.strong,{children:"human review"})," to the pattern: always for customer-facing drafts and anything safety-critical."]}),`
`]})]})}function d(s={}){const{wrapper:n}={...l(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(a,{...s})}):a(s)}function r(s,n){throw new Error("Expected component `"+s+"` to be defined: you likely forgot to import, pass, or provide it.")}export{d as default,h as frontmatter};
