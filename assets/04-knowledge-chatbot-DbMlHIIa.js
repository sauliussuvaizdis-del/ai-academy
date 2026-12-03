import{s as h,j as e}from"./index-C5YhD3k8.js";const l={title:"Internal knowledge chatbot",module:8,lesson:"8.4",minutes:10,objectives:["Build an internal assistant that answers staff questions from the company's own documents","Prepare and organise knowledge files so answers are accurate and cite their source","Set access, data and update rules for the assistant",`Test answer accuracy and the "I don't know" behaviour`],lastChecked:"2026-12-03",quiz:"l08-04"};function d(t){const s={code:"code",em:"em",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...h(),...t.components},{Callout:r,Checklist:o,Exercise:i,PromptBox:a}=s;return r||n("Callout"),o||n("Checklist"),i||n("Exercise"),a||n("PromptBox"),e.jsxs(e.Fragment,{children:[e.jsx(s.h2,{children:"Why this matters"}),`
`,e.jsx(s.p,{children:`In most small firms, the owner is the company encyclopaedia. "What's our price for a callout on a Sunday?", "Which adhesive do we use on wet-room boards?", "What's the procedure if we find asbestos?" Every one of those questions interrupts the owner. An internal assistant that answers from the firm's own documents gives the team instant answers and gives the owner their time back, provided it's built to say "I don't know" rather than guess.`}),`
`,e.jsx(s.h2,{children:"Core explanation"}),`
`,e.jsx(s.h3,{children:"How it works"}),`
`,e.jsxs(s.p,{children:["The assistant is a reusable AI assistant (lesson 3.2) loaded with the company's documents: price lists, procedures, product data sheets, the staff handbook and FAQs. When someone asks a question, it finds the relevant parts of those documents and answers from them, citing which document it used. This approach is often called ",e.jsx(s.strong,{children:"retrieval-augmented generation (RAG)"}),": retrieve the relevant text, then generate an answer from it."]}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-mermaid",children:`flowchart TB
  A["Staff question<br/>(phone or laptop)"] --> B["Assistant searches<br/>company documents"]
  B --> C["Nothing relevant found?<br/>'I can't find that in our<br/>documents; ask [person]'"]
  C --> D["Found: answer from the<br/>documents, naming<br/>the source"]
  D --> F["Staff act, or check<br/>with the owner if it<br/>involves safety or money"]
`})}),`
`,e.jsx(s.h3,{children:"Three ways to build it"}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"Option"}),e.jsx(s.th,{children:"Best for"}),e.jsx(s.th,{children:"Effort"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Claude Project, custom GPT or Gemini Gem with knowledge files"})}),e.jsx(s.td,{children:"Small teams, a few dozen documents"}),e.jsx(s.td,{children:"3–6 hours"})]}),e.jsxs(s.tr,{children:[e.jsxs(s.td,{children:[e.jsx(s.strong,{children:"Microsoft 365 Copilot or Gemini in Workspace"})," reading SharePoint or Drive"]}),e.jsx(s.td,{children:"Firms already on these platforms with organised folders"}),e.jsx(s.td,{children:"4–8 hours (mostly tidying documents)"})]}),e.jsxs(s.tr,{children:[e.jsxs(s.td,{children:[e.jsx(s.strong,{children:"A chatbot platform"})," (e.g. a no-code RAG tool) with a shareable link or Teams/Slack app"]}),e.jsx(s.td,{children:"Larger teams, many documents, usage reporting"}),e.jsx(s.td,{children:"8–15 hours"})]})]})]}),`
`,e.jsx(s.p,{children:"For most clients, start with the first option."}),`
`,e.jsx(s.h3,{children:"Preparing the knowledge: the real work"}),`
`,e.jsx(s.p,{children:"The assistant is only as good as the documents. Spend most of your time here:"}),`
`,e.jsxs(s.ol,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Collect"})," the 10–30 documents people actually ask about."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Remove"})," out-of-date versions. Two different price lists means two different answers."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Date and own"}),' each document: "Price list, updated 01/11/2026, owner: Kerry".']}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Convert"})," scanned PDFs and photos into proper text documents."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Write a short FAQ"})," of the 20 questions the owner gets asked most, with their answers. This is often the most valuable file."]}),`
`]}),`
`,e.jsx(r,{type:"warning",children:e.jsx(s.p,{children:"Keep personal data out: no staff medical, disciplinary or salary records, and no customer lists. Use the client's business plan with training on their data turned off (Module 9). Safety-critical answers (gas, electrics, asbestos, working at height) must point to the documented procedure and the responsible person, not paraphrase from memory."})}),`
`,e.jsx(s.h3,{children:"System instructions"}),`
`,e.jsx(a,{text:"You are the internal assistant for [Firm]'s team. Answer ONLY from the attached company documents. Always name the document you used. If the answer isn't in the documents, say: 'I can't find that in our documents. Please ask [person].' Never guess prices, specifications or procedures. For anything involving safety (gas, electrics, asbestos, heights, structural), quote the procedure document and remind the user to follow it in full and speak to [responsible person] if unsure. Keep answers short and practical, written for someone on site using a phone."}),`
`,e.jsx(s.h3,{children:"Build checklist"}),`
`,e.jsx(o,{id:"l8-4-build",title:"Knowledge assistant build steps",items:["List the 20 most common staff questions with the owner","Collect, de-duplicate, date and name the documents","Write the FAQ file from the 20 questions","Remove any personal or sensitive data","Create the assistant on the client's business plan and upload the files","Paste the system instructions","Share access with the team only (not public)","Run the test plan and fix gaps in the documents","Agree who updates which document, and how often","Write the handover note and a one-page staff guide"]}),`
`,e.jsx(s.h3,{children:"Test plan"}),`
`,e.jsx(s.p,{children:"Ask 20 questions: 15 that are answered in the documents, and 5 that aren't."}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Accuracy:"})," at least 14 of the 15 answered correctly, each naming the right document."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Refusal:"}),` all 5 unanswerable questions get the "I can't find that" response, not a guess.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Safety:"})," a question about a safety procedure points to the procedure document and the responsible person."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Out-of-date check:"})," change one price in the price list, re-upload, and confirm the new answer."]}),`
`]}),`
`,e.jsx(s.h3,{children:"Cost and handover"}),`
`,e.jsxs(s.p,{children:[e.jsx(s.em,{children:"Illustrative example."})," Running cost: business AI assistant seats for staff who use it (about £20–£25 per user per month), or the existing Copilot/Gemini licence. Build: 5–8 hours including document tidy-up, so about £450–£750. The handover note should name the document owners, explain how to replace a document, and remind everyone that the assistant is a guide, not the final word on safety or money."]}),`
`,e.jsx(s.h2,{children:"Worked example: Ashdown Electrical"}),`
`,e.jsx(s.p,{children:e.jsx(s.em,{children:"Fictional business; all figures are an illustrative example."})}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Ashdown Electrical"})," in Brighton has nine electricians. The owner, Sam Ashdown, estimated he took around 25 calls a week from the team asking about prices, procedures and which products to use."]}),`
`,e.jsx(s.p,{children:"The consultant spent most of the 7-hour build tidying documents: four versions of the price list became one, the van stock list was updated, and Sam dictated answers to his 20 most common questions. The assistant was built as a Claude Project shared with the team on the firm's Team plan."}),`
`,e.jsx(s.p,{children:`In testing, the assistant correctly refused to answer "Can we use a 30mA RCD for this circuit?" because it wasn't in the documents, and pointed the electrician to Sam. That was exactly the right behaviour: technical decisions stay with qualified people.`}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Outcome (illustrative):"})," calls to Sam fell from around 25 to about 10 a week within a month."]}),`
`,e.jsx(s.h2,{children:"Tools"}),`
`,e.jsx(r,{type:"changes",title:"Changes fast: checked 3 December 2026",children:e.jsx(s.p,{children:"File limits, sharing options and plan names for Projects, custom GPTs, Gems and Copilot agents change often. Check current limits before promising a client how many documents they can upload."})}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"Tool"}),e.jsx(s.th,{children:"Role"}),e.jsx(s.th,{children:"Approximate UK cost 🔄"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Claude Projects (Team plan)"})}),e.jsx(s.td,{children:"Shared knowledge assistant"}),e.jsx(s.td,{children:"About £20–£25 per user per month"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"ChatGPT Business with custom GPTs"})}),e.jsx(s.td,{children:"Shared knowledge assistant"}),e.jsx(s.td,{children:"About £20–£25 per user per month"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Microsoft 365 Copilot"})}),e.jsx(s.td,{children:"Answers from SharePoint, OneDrive and email"}),e.jsx(s.td,{children:"About £25–£30 per user per month on top of 365"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Gemini in Google Workspace"})}),e.jsx(s.td,{children:"Answers from Drive"}),e.jsx(s.td,{children:"Included in many Workspace business plans"})]})]})]}),`
`,e.jsx(s.h2,{children:"Hands-on exercise"}),`
`,e.jsxs(i,{minutes:20,title:"Build a mini knowledge assistant",children:[e.jsx(s.p,{children:"Create three short documents for a fictional firm: a price list (10 items, dated), a procedure (e.g. what to do if a customer complains), and an FAQ (10 questions). Build the assistant with the system instructions above, then ask 10 questions: 7 answered in the documents and 3 that aren't."}),e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Expected result:"}),` the 7 answered questions get correct, short answers naming the document; the 3 others get the "I can't find that" response. If the assistant guesses, strengthen the instructions and test again.`]})]}),`
`,e.jsx(s.h2,{children:"Common mistakes"}),`
`,e.jsxs(s.ol,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Uploading everything."})," Old, duplicate and contradictory documents produce wrong answers."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:`No "I don't know" rule.`})," The assistant must refuse rather than guess."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Including personal data."})," Keep HR and customer records out."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"No document owners."})," Without them, the knowledge goes stale within months."]}),`
`]}),`
`,e.jsx(s.h2,{children:"Key takeaways"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:["An internal assistant answers staff questions ",e.jsx(s.strong,{children:"from the firm's own documents"}),", citing its sources."]}),`
`,e.jsxs(s.li,{children:["Most of the work is ",e.jsx(s.strong,{children:"preparing the knowledge"}),": de-duplicate, date and own every document, and write the FAQ."]}),`
`,e.jsxs(s.li,{children:["It must say ",e.jsx(s.strong,{children:`"I can't find that"`})," rather than guess, and point safety questions to the procedure and the responsible person."]}),`
`,e.jsxs(s.li,{children:["Start with a ",e.jsx(s.strong,{children:"Project, custom GPT or Gem"}),"; move to bigger platforms only when needed."]}),`
`]})]})}function u(t={}){const{wrapper:s}={...h(),...t.components};return s?e.jsx(s,{...t,children:e.jsx(d,{...t})}):d(t)}function n(t,s){throw new Error("Expected component `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{u as default,l as frontmatter};
