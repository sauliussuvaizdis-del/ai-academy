import{s as l,j as e}from"./index-C5YhD3k8.js";const h={title:"Building a client prompt library: quotes, emails, method statements and social posts",module:3,lesson:"3.4",minutes:13,objectives:["Structure a prompt library a client's team will actually use","Write reusable prompt templates with clear fill-in fields","Adapt core templates for quotes, emails, method statements and social posts","Package a prompt library as a paid deliverable with version control"],lastChecked:"2026-12-03",quiz:"l03-04"};function a(n){const t={code:"code",em:"em",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...l(),...n.components},{Callout:r,Exercise:o,PromptBox:s}=t;return r||i("Callout"),o||i("Exercise"),s||i("PromptBox"),e.jsxs(e.Fragment,{children:[e.jsx(t.h2,{children:"Why this matters"}),`
`,e.jsxs(t.p,{children:["A ",e.jsx(t.strong,{children:"prompt library"})," is a set of tested, reusable prompts for a client's everyday tasks, stored where the team can find them. It turns the skills from this module into something a business owns and uses daily, without you in the room. It's low-cost for the client, quick for you to produce once you have templates, and a natural first paid deliverable or add-on to any training session."]}),`
`,e.jsx(t.h2,{children:"Core explanation"}),`
`,e.jsx(t.h3,{children:"What makes a library actually get used"}),`
`,e.jsx(t.p,{children:"Most prompt libraries fail for the same reason as most procedures manuals: nobody can find the right one, or it's too long. A good library is:"}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Short:"}),' 10–20 prompts covering the tasks done every week, not 200 "just in case".']}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Organised by task, not by AI technique."}),' Staff look for "reply to a complaint", not "drafting pattern".']}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Fill-in-the-blanks:"})," clear ",e.jsx(t.strong,{children:"[SQUARE BRACKET]"})," fields so anyone can use it."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Tested"})," on the client's real examples, with a sample output showing what good looks like."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Owned and dated:"})," someone is responsible, and there's a version number."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Where the work happens:"})," saved as Projects or skills in the assistant, or a shared document pinned in Teams or Google Drive."]}),`
`]}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-mermaid",children:`flowchart LR
  L["Client<br/>prompt<br/>library"] --> A["Enquiries and emails<br/>reply · chase-up ·<br/>complaint · delay notice"]
  L --> B["Quotes and estimates<br/>site notes → scope ·<br/>cover letter · variation"]
  L --> C["Site and job paperwork<br/>method statement draft ·<br/>job sheet · handover pack"]
  L --> D["Marketing and social<br/>job post · review reply ·<br/>Google Business update"]
  L --> E["Admin and finance<br/>invoice chaser · supplier<br/>query · meeting summary"]
`})}),`
`,e.jsx(t.h3,{children:"The template format"}),`
`,e.jsx(t.p,{children:"Every prompt in the library follows the same layout, so staff know what to expect:"}),`
`,e.jsxs(t.table,{children:[e.jsx(t.thead,{children:e.jsxs(t.tr,{children:[e.jsx(t.th,{children:"Field"}),e.jsx(t.th,{children:"Example"})]})}),e.jsxs(t.tbody,{children:[e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"Name"})}),e.jsx(t.td,{children:"Quote cover letter"})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"Use when"})}),e.jsx(t.td,{children:"Sending a quote to a homeowner after a survey"})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"Paste in"})}),e.jsx(t.td,{children:"The quote summary and any notes from the survey"})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"Prompt"})}),e.jsx(t.td,{children:"The full prompt with [FIELDS]"})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"Check before sending"})}),e.jsx(t.td,{children:"Prices match the quote; no start date promised; customer's name spelt right"})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"Owner / version"})}),e.jsx(t.td,{children:"Office manager · v1.2 · updated 03/12/2026"})]})]})]}),`
`,e.jsxs(t.p,{children:["The ",e.jsx(t.strong,{children:'"check before sending"'})," line is crucial. It builds the human review into the habit."]}),`
`,e.jsx(t.h3,{children:"Core templates"}),`
`,e.jsx(t.p,{children:"Adapt these for each client by adding their tone examples, terms and rules. In a Project or reusable assistant (lesson 3.2), the business details already sit in the instructions, so the prompts can be shorter."}),`
`,e.jsx(t.p,{children:e.jsx(t.strong,{children:"Quote: site notes to scope of works"})}),`
`,e.jsx(s,{text:"Turn my site notes below into a clear scope of works for a homeowner. Use numbered sections by trade or stage (e.g. Strip-out, Structural, Electrical, Plumbing, Finishes). Plain English; explain any technical term in brackets. List exclusions and assumptions separately at the end. Do NOT add prices or quantities I haven't given; write [CHECK] where information is missing. Site notes: [PASTE NOTES]"}),`
`,e.jsx(t.p,{children:e.jsx(t.strong,{children:"Quote: cover letter"})}),`
`,e.jsx(s,{text:"Write a short cover letter to accompany a quote for [CUSTOMER NAME] for [PROJECT]. Thank them for their time at the survey on [DATE], highlight 2–3 points from the scope that matter to them ([POINTS]), explain how long the quote is valid ([VALIDITY]) and the next step to book. Under 200 words, warm and professional, UK spelling. Don't restate prices."}),`
`,e.jsx(t.p,{children:e.jsx(t.strong,{children:"Email: complaint response"})}),`
`,e.jsx(s,{text:"Draft a reply to this customer complaint. First acknowledge their frustration specifically, without being defensive. Then state the facts I give you, what we will do and by when. Don't admit legal liability or offer compensation unless I say so. Under 200 words. Facts and proposed action: [FACTS]. Complaint: [PASTE EMAIL]"}),`
`,e.jsx(t.p,{children:e.jsx(t.strong,{children:"Email: payment chaser (second reminder)"})}),`
`,e.jsx(s,{text:"Write a polite but firm second reminder for invoice [NUMBER] for £[AMOUNT], due on [DUE DATE], now [X] days overdue, to [CUSTOMER]. Mention that the work was completed on [DATE], restate the payment details: [DETAILS], and ask them to let us know if there's a problem. Under 120 words. No threats."}),`
`,e.jsx(t.p,{children:e.jsx(t.strong,{children:"Site paperwork: method statement first draft"})}),`
`,e.jsx(s,{text:"Create a first-draft method statement for [TASK, e.g. removing a load-bearing wall and installing a steel beam] at [SITE TYPE]. Use these headings: Scope | Sequence of work (numbered steps) | Plant and equipment | Hazards and controls | PPE | Permits and inspections | Emergency arrangements. Base it on these site details: [DETAILS]. Mark every assumption [CHECK]. This is a draft for review and sign-off by a competent person."}),`
`,e.jsx(r,{type:"warning",children:e.jsxs(t.p,{children:["AI can produce a well-structured method statement or risk assessment draft in minutes, but it doesn't know the site. A ",e.jsx(t.strong,{children:"competent person must review, adapt and sign it"}),", and it must reflect the actual site conditions. Treat AI output as a starting structure, never as the finished document (lessons 6.7 and 9.4)."]})}),`
`,e.jsx(t.p,{children:e.jsx(t.strong,{children:"Job sheet from a voice note"})}),`
`,e.jsx(s,{text:"Turn this voice-note transcript into a job sheet with headings: Customer/address | Work carried out | Materials used | Time on site | Follow-up needed | Notes for office. Bullet points. Only include what was said; write MISSING for gaps. Transcript: [PASTE]"}),`
`,e.jsx(t.p,{children:e.jsx(t.strong,{children:"Social: job-completion post"})}),`
`,e.jsx(s,{text:"Write a [Facebook/Instagram] post about a job we just finished: [JOB DESCRIPTION, area of town, what the customer wanted, one detail we're proud of]. 60–90 words, friendly, no hashtags in the text, then 5 relevant local hashtags on a new line. Don't include the customer's name or exact address. Don't exaggerate."}),`
`,e.jsx(t.p,{children:e.jsx(t.strong,{children:"Social: reply to a Google review"})}),`
`,e.jsx(s,{text:"Write a reply to this Google review for [BUSINESS]. If positive: thank them personally, mention one specific detail from their review, under 60 words. If negative: thank them for the feedback, apologise for their experience without arguing, invite them to contact [NAME] on [PHONE/EMAIL] to put it right, under 80 words. Never reveal private job details. Review: [PASTE]"}),`
`,e.jsx(t.p,{children:"The full library in the toolkit (Appendix 8) has 50+ prompts grouped by use case."}),`
`,e.jsx(t.h3,{children:"Versioning and ownership"}),`
`,e.jsx(t.p,{children:'Treat prompts like drawings: they have revisions. When the owner changes the tone, prices change, or a prompt produced a bad output, update it, bump the version number, and note why. Keep one master copy. A team using five slightly different versions of the "enquiry reply" prompt is how inconsistency creeps back in.'}),`
`,e.jsx(r,{type:"money",children:e.jsx(t.p,{children:"A tailored prompt library makes a neat fixed-price package: typically a discovery conversation, 10–15 tailored and tested prompts, a short training session and a printed quick-reference card. It also creates a natural reason for a monthly retainer: keeping prompts and knowledge files current (Module 11)."})}),`
`,e.jsx(t.h2,{children:"Worked example: Lowe & Sons Groundworks"}),`
`,e.jsx(t.p,{children:e.jsx(t.em,{children:"Fictional business; figures are an illustrative example."})}),`
`,e.jsxs(t.p,{children:[e.jsx(t.strong,{children:"Lowe & Sons Groundworks"})," in Derby (14 staff) had an owner, Mark Lowe, who wrote all quotes and method statements himself, mostly at weekends. His office administrator, Sophie, did customer emails."]}),`
`,e.jsx(t.p,{children:e.jsx(t.strong,{children:"The library (12 prompts):"})}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Quotes:"})," site notes → scope; quote cover letter; variation note; tender summary."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Paperwork:"})," method statement draft (five common tasks: excavation, drainage, footings, kerbing, slab); job sheet from voice note."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Emails:"})," enquiry reply; delay notice; payment chaser 1 and 2; complaint response."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Marketing:"})," job-completion post."]}),`
`]}),`
`,e.jsx(t.p,{children:"Each was tested on three of Mark's real past jobs, set up as a Claude Project with the firm's standard method-statement structure and tone examples as knowledge files, and printed as a two-sided A4 quick-reference card."}),`
`,e.jsxs(t.p,{children:[e.jsx(t.strong,{children:"Outcome (illustrative):"})," Mark's first-draft time for method statements fell from about 90 minutes to about 30 minutes (including his review and site-specific edits). Scope writing fell from about 60 to about 20 minutes. That's roughly 5 weekend hours back each week on his typical volume. The consultant charged £850 fixed for the library and training, plus £95 a month to keep prompts and knowledge files current."]}),`
`,e.jsx(t.h2,{children:"Tools"}),`
`,e.jsx(r,{type:"changes",title:"Changes fast: checked 3 December 2026",children:e.jsx(t.p,{children:"Where prompts are stored is shifting from documents to built-in features (Projects, skills, Copilot agents, shared prompt galleries). Check what the client's plan supports."})}),`
`,e.jsxs(t.table,{children:[e.jsx(t.thead,{children:e.jsxs(t.tr,{children:[e.jsx(t.th,{children:"Where to store the library"}),e.jsx(t.th,{children:"Pros"}),e.jsx(t.th,{children:"Approximate UK cost 🔄"})]})}),e.jsxs(t.tbody,{children:[e.jsxs(t.tr,{children:[e.jsxs(t.td,{children:[e.jsx(t.strong,{children:"Projects"})," in ChatGPT or Claude (shared on business plans)"]}),e.jsx(t.td,{children:"Prompts sit next to the knowledge files; consistent"}),e.jsx(t.td,{children:"Included in business plans (about £15–£20/user/month)"})]}),e.jsxs(t.tr,{children:[e.jsxs(t.td,{children:[e.jsx(t.strong,{children:"Gemini skills"})," or Google Docs"]}),e.jsx(t.td,{children:"Natural for Google Workspace firms"}),e.jsx(t.td,{children:"Included in Workspace plans"})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"Copilot prompt gallery / Copilot agents, or a SharePoint page"})}),e.jsx(t.td,{children:"Natural for Microsoft 365 firms"}),e.jsx(t.td,{children:"Included with Copilot licences"})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"A shared Google Doc, Word document or Notion page"})}),e.jsx(t.td,{children:"Simple, works with any assistant"}),e.jsx(t.td,{children:"Free to low cost"})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"A laminated quick-reference card"})}),e.jsx(t.td,{children:"Visible in the van or on the desk"}),e.jsx(t.td,{children:"Printing cost"})]})]})]}),`
`,e.jsx(t.h2,{children:"Hands-on exercise"}),`
`,e.jsxs(o,{minutes:18,title:"Build a five-prompt starter library",children:[e.jsxs(t.ol,{children:[`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Pick a business (1 minute)"})," you know well, ideally one of your three prospects from lesson 0.2."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Choose five weekly tasks (2 minutes)"}),": one each from enquiries, quotes, paperwork, marketing and admin."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Write five templates (10 minutes)"})," using the table format: Name, Use when, Paste in, Prompt with [FIELDS], Check before sending, Owner/version. Adapt the core templates above."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Test two of them (4 minutes)"})," on realistic examples. Adjust any prompt that invents something or ignores a rule."]}),`
`,e.jsx(t.li,{children:e.jsx(t.strong,{children:"Ask AI for a critique (1 minute):"})}),`
`]}),e.jsx(s,{text:"Here is a prompt library I've written for a small UK [trade] business. For each prompt, suggest one improvement to make the output more reliable, and flag any prompt that could cause the AI to invent prices, dates or legal commitments. [PASTE LIBRARY]"}),e.jsxs(t.p,{children:[e.jsx(t.strong,{children:"Expected result:"}),` a one- or two-page document with five complete, tested templates in a consistent format, each with a "check before sending" line, version 1.0 and today's date. Keep it: it's the seed of the 50+ prompt library in the toolkit, and a sample you can show prospects.`]})]}),`
`,e.jsx(t.h2,{children:"Common mistakes"}),`
`,e.jsxs(t.ol,{children:[`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Too many prompts."})," 200 prompts nobody can find are worse than 12 everyone uses."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"No fill-in fields."})," Staff don't know what to paste where. Use clear [BRACKETS]."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Untested templates."})," Test each on the client's real examples before handing over."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:'No "check before sending".'})," The human review step must be part of the template."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Multiple versions floating around."})," Keep one master, versioned and owned."]}),`
`]}),`
`,e.jsx(t.h2,{children:"Key takeaways"}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsxs(t.li,{children:["A ",e.jsx(t.strong,{children:"prompt library"})," is a short set of tested, fill-in-the-blanks prompts for the client's weekly tasks."]}),`
`,e.jsxs(t.li,{children:["Organise it ",e.jsx(t.strong,{children:"by task"}),", use a consistent template format, and include a ",e.jsx(t.strong,{children:'"check before sending"'})," line."]}),`
`,e.jsxs(t.li,{children:["Core templates cover ",e.jsx(t.strong,{children:"quotes, emails, paperwork and marketing"}),". Safety documents always need a competent person's sign-off."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Version and own"})," the library like a set of drawings."]}),`
`,e.jsxs(t.li,{children:["It's a simple, profitable ",e.jsx(t.strong,{children:"fixed-price package"}),", with a natural retainer for keeping it current."]}),`
`]})]})}function c(n={}){const{wrapper:t}={...l(),...n.components};return t?e.jsx(t,{...n,children:e.jsx(a,{...n})}):a(n)}function i(n,t){throw new Error("Expected component `"+n+"` to be defined: you likely forgot to import, pass, or provide it.")}export{c as default,h as frontmatter};
