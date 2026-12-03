import{s as a,j as e}from"./index-C5YhD3k8.js";const c={title:"Accuracy, human oversight and liability",module:9,lesson:"9.4",minutes:8,objectives:["Design the right level of human oversight for each type of AI output","Use contract clauses and disclaimers that set fair expectations","Understand professional indemnity insurance and limits of liability"],lastChecked:"2026-12-03",quiz:"l09-04"};function n(i){const s={a:"a",code:"code",em:"em",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...a(),...i.components},{Callout:t,Exercise:r}=s;return t||o("Callout"),r||o("Exercise"),e.jsxs(e.Fragment,{children:[e.jsx(s.h2,{children:"Why this matters"}),`
`,e.jsx(s.p,{children:"AI will make mistakes. Your job isn't to promise it won't, but to design builds where mistakes are caught before they cause harm, and to agree in writing who is responsible for what. That protects your client, their customers and your business."}),`
`,e.jsx(s.h2,{children:"Core explanation"}),`
`,e.jsx(s.h3,{children:"Oversight matched to risk"}),`
`,e.jsxs(s.p,{children:["Use the traffic-light check from ",e.jsx(s.a,{href:"/lesson/1-3",children:"lesson 1.3"})," to decide the level of human oversight:"]}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-mermaid",children:`flowchart TB
  A["What could go wrong<br/>if this output is wrong?"] --> B["GREEN: internal, low impact<br/>(labels, summaries, logs)<br/>→ automatic + spot checks"]
  B --> C["AMBER: customer-facing<br/>or money-related<br/>(replies, quotes, chasers)<br/>→ human approves before sending"]
  C --> D["RED: safety, legal, health,<br/>decisions about people<br/>→ AI drafts only; competent<br/>person decides and signs"]
`})}),`
`,e.jsxs(s.p,{children:["Oversight only works if it's ",e.jsx(s.strong,{children:"real"}),'. Watch out for "rubber-stamping": when approvals become a habit, people click "approve" without reading. Keep approval screens short, highlight ',e.jsx(s.code,{children:"[CHECK]"})," items, and review samples of approved outputs during support."]}),`
`,e.jsx(s.h3,{children:"Measuring accuracy"}),`
`,e.jsx(s.p,{children:`Agree how you'll measure accuracy for each build, for example: "At least 9 out of 10 drafts need no more than a small edit" or "Every extracted invoice total matches the document or is flagged". Record test results at handover, and track them in the monthly support report (lesson 13.3).`}),`
`,e.jsx(s.h3,{children:"Who is liable?"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"The client"})," is responsible for what their business sends to customers and decides about people. That's why approval steps matter."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"You"})," are responsible for building what you agreed, competently, and for giving honest advice about limits."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Tool providers"})," limit their own liability heavily in their terms."]}),`
`]}),`
`,e.jsx(s.h3,{children:"Contract clauses that set fair expectations"}),`
`,e.jsx(s.p,{children:"Include clauses along these lines in your terms or proposal (adapt with legal advice):"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Nature of AI outputs:"}),' "AI tools can produce inaccurate or incomplete outputs. The Client is responsible for reviewing outputs before they are sent to customers or relied on for business decisions, in line with the approval steps in the handover documentation."']}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Scope of advice:"}),' "The Consultant does not provide legal, tax, health and safety or financial advice. Where these issues arise, the Client should consult a suitably qualified adviser."']}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Third-party tools:"}),' "The solution relies on third-party services. The Consultant is not liable for their availability, changes to their features or pricing, or their outputs."']}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Limitation of liability:"}),` "The Consultant's total liability under this agreement is limited to the fees paid in the 12 months before the claim", excluding liabilities that can't be limited by law.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Client responsibilities:"})," providing accurate information (price lists, policies), keeping it up to date, and following the documented approval process."]}),`
`]}),`
`,e.jsx(t,{type:"money",children:e.jsxs(s.p,{children:["Get ",e.jsx(s.strong,{children:"professional indemnity (PI) insurance"})," before your first paid project. It covers claims that your advice or work caused a client financial loss. For a small consultancy, PI cover is typically a few hundred pounds a year, depending on the level of cover and your activities. Add public liability if you visit client premises, and cyber cover if you hold client data."]})}),`
`,e.jsx(s.h3,{children:"Customer-facing disclaimers"}),`
`,e.jsxs(s.p,{children:[`Where customers interact with AI directly (chatbots, phone assistants), the client should tell them, for example: "You're chatting with our automated assistant. It can make mistakes; for anything important, our team will confirm." Remember the `,e.jsx(s.strong,{children:"Air Canada"})," case from ",e.jsx(s.a,{href:"/lesson/2-4",children:"lesson 2.4"}),": a business can be held responsible for what its chatbot tells customers, so disclaimers don't replace accuracy."]}),`
`,e.jsx(s.h2,{children:"Worked example: Okoro Roofing (continued)"}),`
`,e.jsx(s.p,{children:e.jsx(s.em,{children:"Fictional business; all figures are an illustrative example."})}),`
`,e.jsxs(s.p,{children:["The consultant's proposal for ",e.jsx(s.strong,{children:"Okoro Roofing"}),' (lesson 7.1) included the clauses above, an approval step for every quote and customer reply, and a measured accuracy target ("8 of 10 quote drafts need under 15 minutes of editing"). Three months in, a draft quote missed scaffolding on a job. Femi caught it at review, because the handover note told him to check access items. The consultant added a "[CHECK] access and scaffolding" line to the template the same day, and logged it in the monthly report. No customer ever saw the mistake, and no one argued about who was responsible.']}),`
`,e.jsx(s.h2,{children:"Tools"}),`
`,e.jsx(t,{type:"changes",title:"Changes fast: checked 3 December 2026",children:e.jsx(s.p,{children:"Insurance prices depend on turnover, activities and claims history. Get quotes from specialist brokers or insurers that cover IT and consultancy businesses."})}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"Item"}),e.jsx(s.th,{children:"What it's for"}),e.jsx(s.th,{children:"Approximate UK cost 🔄"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Professional indemnity insurance"})}),e.jsx(s.td,{children:"Claims arising from your advice or work"}),e.jsx(s.td,{children:"Roughly £150–£600 a year for a small consultancy, depending on cover"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Public liability insurance"})}),e.jsx(s.td,{children:"Injury or damage at client premises"}),e.jsx(s.td,{children:"Roughly £60–£200 a year"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Cyber insurance"})}),e.jsx(s.td,{children:"Data breaches and cyber incidents"}),e.jsx(s.td,{children:"Roughly £150–£500 a year for small firms"})]}),e.jsxs(s.tr,{children:[e.jsxs(s.td,{children:[e.jsx(s.strong,{children:"Template terms of business"})," (e.g. from a legal template service or solicitor)"]}),e.jsx(s.td,{children:"Contract base to adapt"}),e.jsx(s.td,{children:"From free templates to a few hundred pounds for a solicitor review"})]})]})]}),`
`,e.jsx(s.h2,{children:"Hands-on exercise"}),`
`,e.jsxs(r,{minutes:12,title:"Write your AI terms schedule",children:[e.jsx(s.p,{children:'Draft a one-page "AI services schedule" for your terms of business, using the five clause headings above in your own plain English. Then classify the outputs of three builds from Module 8 as green, amber or red, and write the oversight rule for each.'}),e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Expected result:"}),' a one-page schedule covering AI output accuracy, scope of advice, third-party tools, limitation of liability and client responsibilities, plus a three-row oversight table (e.g. email labels = green, enquiry replies = amber, RAMS drafts = red). Mark the schedule "to be reviewed by a solicitor" before you use it.']})]}),`
`,e.jsx(s.h2,{children:"Common mistakes"}),`
`,e.jsxs(s.ol,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Promising accuracy"})," you can't guarantee."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Rubber-stamp approvals"})," that nobody really reads."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"No limitation of liability"})," in your terms."]}),`
`,e.jsx(s.li,{children:e.jsx(s.strong,{children:"Working without PI insurance."})}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Relying on disclaimers"})," instead of building accurate, checked systems."]}),`
`]}),`
`,e.jsx(s.h2,{children:"Key takeaways"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:["Match oversight to risk: ",e.jsx(s.strong,{children:"green automatic, amber approved, red drafted only"}),"."]}),`
`,e.jsxs(s.li,{children:["Make oversight ",e.jsx(s.strong,{children:"real"}),": short approval screens, highlighted checks, sample reviews."]}),`
`,e.jsxs(s.li,{children:["Use ",e.jsx(s.strong,{children:"clear contract clauses"}),": AI limits, scope of advice, third-party tools, liability cap, client responsibilities."]}),`
`,e.jsxs(s.li,{children:["Get ",e.jsx(s.strong,{children:"professional indemnity insurance"})," before your first paid project."]}),`
`]})]})}function d(i={}){const{wrapper:s}={...a(),...i.components};return s?e.jsx(s,{...i,children:e.jsx(n,{...i})}):n(i)}function o(i,s){throw new Error("Expected component `"+i+"` to be defined: you likely forgot to import, pass, or provide it.")}export{d as default,c as frontmatter};
