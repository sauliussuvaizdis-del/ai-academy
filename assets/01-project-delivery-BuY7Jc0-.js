import{s as o,j as e}from"./index-C5YhD3k8.js";const a={title:"Project delivery: kickoff, build, test, handover",module:13,lesson:"13.1",minutes:8,objectives:["Run every project through the same four stages with clear gates","Hold a kickoff that collects everything you need in one go","Test against the agreed acceptance criteria and hand over properly"],lastChecked:"2026-12-03",quiz:"l13-01"};function r(s){const n={a:"a",code:"code",em:"em",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...o(),...s.components},{Callout:t,Exercise:i}=n;return t||l("Callout"),i||l("Exercise"),e.jsxs(e.Fragment,{children:[e.jsx(n.h2,{children:"Why this matters"}),`
`,e.jsx(n.p,{children:`A consistent delivery process is what turns a one-off success into a reliable business. It keeps projects on time, avoids the "we're still waiting for the price list" delays, and makes the handover clean, so the client can actually use what you built and you don't get dragged into endless unpaid support.`}),`
`,e.jsx(n.h2,{children:"Core explanation"}),`
`,e.jsx(n.h3,{children:"Four stages, four gates"}),`
`,e.jsx(n.p,{children:"Think of it like a building project's stages: you don't start the first fix until the structure is signed off."}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-mermaid",children:`flowchart TB
  A["Stage 1: KICKOFF<br/>Gate: all inputs received,<br/>accounts set up"] --> B["Stage 2: BUILD<br/>Gate: works end to end<br/>with test data"]
  B --> C["Stage 3: TEST<br/>Gate: acceptance criteria<br/>passed, owner sign-off"]
  C --> D["Stage 4: HANDOVER<br/>Gate: training done,<br/>documents delivered"]
  D --> E["30-day fix period,<br/>then support retainer"]
`})}),`
`,e.jsx(n.h3,{children:"Stage 1: kickoff (30–60 minutes)"}),`
`,e.jsx(n.p,{children:"A kickoff meeting confirms scope and collects inputs. Use a checklist so nothing is missed:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Scope, acceptance criteria and timeline re-confirmed (from the signed proposal)."}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Accounts:"})," client creates or confirms their Make/Zapier, AI provider, Google/Microsoft accounts and invites you; MFA on; spending caps set (lesson 9.3)."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Inputs:"})," information sheet, price list, tone examples, FAQs, templates, test data."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Data record"})," and supplier register started (lessons 9.1 and 9.2)."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"One named contact"})," at the client and a weekly 10-minute update slot."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Dependencies"}),' written down with dates: "If the price list arrives after the 12th, go-live moves."']}),`
`]}),`
`,e.jsx(n.h3,{children:"Stage 2: build"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Build in a ",e.jsx(n.strong,{children:"test mode"})," first: draft folders, a test sheet, your own phone for alerts."]}),`
`,e.jsxs(n.li,{children:["Use your ",e.jsx(n.strong,{children:"templates"})," (lesson 13.4); rename and document as you go."]}),`
`,e.jsxs(n.li,{children:["Send a short ",e.jsx(n.strong,{children:"weekly update"}),": done, next, waiting on."]}),`
`]}),`
`,e.jsx(n.h3,{children:"Stage 3: test"}),`
`,e.jsxs(n.p,{children:["Run the ",e.jsx(n.strong,{children:"written test plan"})," from the relevant Module 8 lesson, plus any extra cases from the scope's acceptance criteria. Record each result (pass/fail, notes) in a test log. Then do a ",e.jsx(n.strong,{children:"user acceptance test"}),' with the owner: they run three real-life examples themselves. Get written sign-off (an email is fine): "Tested and accepted on [date]."']}),`
`,e.jsx(n.h3,{children:"Stage 4: handover"}),`
`,e.jsxs(n.p,{children:["The ",e.jsx(n.strong,{children:"handover pack"})," (template in the ",e.jsx(n.a,{href:"/toolkit",children:"Toolkit"}),") contains:"]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"What each automation does, in plain English, with its diagram."}),`
`,e.jsx(n.li,{children:"How to use it day to day (approve drafts, update the price list)."}),`
`,e.jsx(n.li,{children:"What to do if something goes wrong, and how to switch it off."}),`
`,e.jsx(n.li,{children:"The access list, supplier register and data record."}),`
`,e.jsx(n.li,{children:"Running costs and renewal dates."}),`
`,e.jsx(n.li,{children:"Support arrangements: the 30-day fix period, then the retainer."}),`
`]}),`
`,e.jsxs(n.p,{children:["Deliver it in a ",e.jsx(n.strong,{children:"30–45 minute handover session"}),", ideally recorded (with permission) so new staff can watch it later."]}),`
`,e.jsx(t,{type:"tip",children:e.jsxs(n.p,{children:["Switch from test mode to live mode ",e.jsx(n.strong,{children:"during"}),' the handover session, with the owner watching. Seeing the first real enquiry draft appear builds confidence and avoids "it worked in testing" doubts.']})}),`
`,e.jsx(n.h2,{children:"Worked example: delivering Enquiry Express for Fletcher & Daughter"}),`
`,e.jsx(n.p,{children:e.jsx(n.em,{children:"Fictional business; all figures are an illustrative example."})}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Week"}),e.jsx(n.th,{children:"Stage"}),e.jsx(n.th,{children:"What happened"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"1"}),e.jsx(n.td,{children:"Kickoff"}),e.jsx(n.td,{children:"45-minute call; accounts created; information sheet requested by Friday; arrived Monday (go-live moved two days, as agreed in the scope)"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"2"}),e.jsx(n.td,{children:"Build"}),e.jsx(n.td,{children:"Scenario built in test mode; weekly update sent"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"3"}),e.jsx(n.td,{children:"Test"}),e.jsx(n.td,{children:"8 test cases: 7 passed first time; out-of-area replies fixed; owner ran 3 real examples; email sign-off"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"3"}),e.jsx(n.td,{children:"Handover"}),e.jsx(n.td,{children:"40-minute session; switched live during the call; pack delivered"})]})]})]}),`
`,e.jsx(n.p,{children:"Total time: 9 hours against an estimate of 8. The two-day delay was the client's, documented in advance, so there was no friction."}),`
`,e.jsx(n.h2,{children:"Tools"}),`
`,e.jsx(t,{type:"changes",title:"Changes fast: checked 3 December 2026",children:e.jsx(n.p,{children:"Project management tool plans change regularly; free tiers are enough for a small consultancy."})}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Tool"}),e.jsx(n.th,{children:"What it's for"}),e.jsx(n.th,{children:"Approximate UK cost 🔄"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Trello, Asana, Notion or a shared Google Sheet"})}),e.jsx(n.td,{children:"Tracking stages and tasks"}),e.jsx(n.td,{children:"Free tiers"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Loom or a recorded Zoom/Teams call"})}),e.jsx(n.td,{children:"Recording the handover session"}),e.jsx(n.td,{children:"Free tiers; paid from roughly £10–£15/month"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Google Docs or Word"})}),e.jsx(n.td,{children:"Handover pack"}),e.jsx(n.td,{children:"Existing"})]}),e.jsxs(n.tr,{children:[e.jsxs(n.td,{children:[e.jsx(n.strong,{children:"This course's handover template"})," (",e.jsx(n.a,{href:"/toolkit",children:"Toolkit"}),")"]}),e.jsx(n.td,{children:"Starting point"}),e.jsx(n.td,{children:"Free"})]})]})]}),`
`,e.jsx(n.h2,{children:"Hands-on exercise"}),`
`,e.jsxs(i,{minutes:15,title:"Create your delivery checklist",children:[e.jsx(n.p,{children:"Write a one-page delivery checklist with the four stages, the gate for each, and at least five tick-box items per stage. Then fill in a test log for the auto-responder test plan from lesson 8.1 using imaginary results (including one failure and its fix)."}),e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Expected result:"})," a reusable checklist with 20+ items across four stages and clear gates, and a test log showing each case with pass/fail, notes, and a retest result for the failure."]})]}),`
`,e.jsx(n.h2,{children:"Common mistakes"}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Starting the build before inputs arrive."})," You'll build twice."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"No written dependencies,"})," so client delays become your problem."]}),`
`,e.jsx(n.li,{children:e.jsx(n.strong,{children:"Skipping user acceptance testing."})}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"A handover that's just an email"})," with a link."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"No end to the fix period,"})," so support becomes free forever."]}),`
`]}),`
`,e.jsx(n.h2,{children:"Key takeaways"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Every project runs ",e.jsx(n.strong,{children:"kickoff → build → test → handover"}),", with a gate at each stage."]}),`
`,e.jsxs(n.li,{children:["The kickoff collects ",e.jsx(n.strong,{children:"accounts, inputs, data records and dependencies"})," in one go."]}),`
`,e.jsxs(n.li,{children:["Test against ",e.jsx(n.strong,{children:"written criteria"}),", then get the owner's ",e.jsx(n.strong,{children:"sign-off"}),"."]}),`
`,e.jsxs(n.li,{children:["Hand over with a ",e.jsx(n.strong,{children:"pack and a live session"}),", then move to the ",e.jsx(n.strong,{children:"retainer"})," after the fix period."]}),`
`]})]})}function c(s={}){const{wrapper:n}={...o(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(r,{...s})}):r(s)}function l(s,n){throw new Error("Expected component `"+s+"` to be defined: you likely forgot to import, pass, or provide it.")}export{c as default,a as frontmatter};
