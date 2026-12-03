import{s as a,j as e}from"./index-C5YhD3k8.js";const d={title:"Processor vs. controller, DPAs and where data is stored",module:9,lesson:"9.2",minutes:8,objectives:["Explain the roles of controller and processor for the client, you and each tool provider","Check that data processing agreements are in place with every provider in a build","Assess where data is stored and whether international transfers are covered"],lastChecked:"2026-12-03",quiz:"l09-02"};function i(r){const s={code:"code",em:"em",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...a(),...r.components},{Callout:n,Exercise:t}=s;return n||o("Callout"),t||o("Exercise"),e.jsxs(e.Fragment,{children:[e.jsx(s.h2,{children:"Why this matters"}),`
`,e.jsx(s.p,{children:`Every build chains together several companies: your client, you, an automation platform, an AI provider, an email provider. Each one touches the client's customer data. Knowing who is responsible for what, and having the right contracts in place, is what separates a professional consultant from someone who "set up a ChatGPT thing".`}),`
`,e.jsx(s.h2,{children:"Core explanation"}),`
`,e.jsx(s.h3,{children:"Controller and processor in plain English"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:["The ",e.jsx(s.strong,{children:"controller"})," decides why and how personal data is used. In your projects, that's almost always ",e.jsx(s.strong,{children:"the client's business"}),". They're responsible for complying with UK GDPR."]}),`
`,e.jsxs(s.li,{children:["A ",e.jsx(s.strong,{children:"processor"})," handles personal data on the controller's behalf, following their instructions. ",e.jsx(s.strong,{children:"Tool providers"})," (Make, Zapier, OpenAI, Anthropic, Google, Microsoft) usually act as processors when the client uses their business services."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"You, the consultant"}),", are usually a processor too, if you access the client's data while building, testing or supporting. If you decided to use the data for your own purposes (for example, as case study material with names in it), you'd become a controller for that use, so don't."]}),`
`]}),`
`,e.jsx(s.p,{children:"Think of it like a building project: the client owns the site and decides what's built (controller); you and your subcontractors work on it under contract (processors); and each subcontractor needs a proper contract setting out what they can and can't do."}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-mermaid",children:`flowchart TB
  A["Client's business<br/>CONTROLLER<br/>decides purpose; responsible<br/>for compliance"] --> B["You, the consultant<br/>PROCESSOR<br/>build and support under<br/>a written contract"]
  A --> C["Automation platform<br/>PROCESSOR<br/>DPA in its business terms"]
  A --> D["AI provider<br/>PROCESSOR<br/>business/API terms + DPA"]
  A --> E["Email, phone,<br/>form providers<br/>PROCESSORS<br/>DPAs in their terms"]
`})}),`
`,e.jsx(s.h3,{children:"Data processing agreements (DPAs)"}),`
`,e.jsx(s.p,{children:"UK GDPR requires a written contract between a controller and each processor, covering what data is processed, for what purpose, security, confidentiality, use of sub-processors, deletion at the end, and help with individuals' rights and breaches."}),`
`,e.jsx(s.p,{children:"In practice:"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Tool providers:"})," major providers include a DPA in their business terms, often accepted online or downloadable from their trust or legal centre. Your job is to ",e.jsx(s.strong,{children:"check it exists for the plan being used"})," and keep a copy or link in the project file."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"You and the client:"})," include a short data processing clause (or schedule) in your contract or terms of business. Many consultants use a simple DPA template based on the ICO's guidance on controller-processor contracts."]}),`
`]}),`
`,e.jsx(n,{type:"warning",children:e.jsxs(s.p,{children:["Consumer AI accounts (free or personal paid plans) generally don't come with a DPA and may use conversations to improve models unless settings are changed. For client data, use ",e.jsx(s.strong,{children:"business or API plans"})," where the provider commits not to train on business data by default and offers a DPA."]})}),`
`,e.jsx(s.h3,{children:"Where is the data stored?"}),`
`,e.jsx(s.p,{children:"UK GDPR restricts transfers of personal data outside the UK unless there's protection in place. For most mainstream tools:"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"EU/EEA storage:"})," the UK recognises the EEA as adequate, so transfers there are allowed."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"US storage:"})," transfers can be covered by the ",e.jsx(s.strong,{children:"UK Extension to the EU–US Data Privacy Framework"})," (if the provider is certified) or by the ",e.jsx(s.strong,{children:"International Data Transfer Agreement (IDTA)"})," or the UK Addendum to the EU standard contractual clauses, usually built into the provider's DPA."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Data residency options:"})," several AI and automation providers now offer EU or UK data residency on business plans. Where a client is cautious, choose these options."]}),`
`]}),`
`,e.jsxs(s.p,{children:["Your job isn't to be a transfer lawyer. It's to ",e.jsx(s.strong,{children:"check and record"}),": where does each tool store data, and what does its DPA say about transfers?"]}),`
`,e.jsx(s.h3,{children:"The supplier register"}),`
`,e.jsx(s.p,{children:"Keep a simple table for each client build:"}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"Provider"}),e.jsx(s.th,{children:"Role"}),e.jsx(s.th,{children:"Plan"}),e.jsx(s.th,{children:"DPA in place?"}),e.jsx(s.th,{children:"Data location"}),e.jsx(s.th,{children:"Trains on data?"}),e.jsx(s.th,{children:"Checked"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"Make"}),e.jsx(s.td,{children:"Processor"}),e.jsx(s.td,{children:"Core"}),e.jsx(s.td,{children:"Yes, in terms"}),e.jsx(s.td,{children:"EU (by default for EU region account)"}),e.jsx(s.td,{children:"No"}),e.jsx(s.td,{children:"03/12/2026"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"AI API provider"}),e.jsx(s.td,{children:"Processor"}),e.jsx(s.td,{children:"API"}),e.jsx(s.td,{children:"Yes, in terms"}),e.jsx(s.td,{children:"US, with transfer safeguards"}),e.jsx(s.td,{children:"No (API default)"}),e.jsx(s.td,{children:"03/12/2026"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"Google Workspace"}),e.jsx(s.td,{children:"Processor"}),e.jsx(s.td,{children:"Business Starter"}),e.jsx(s.td,{children:"Yes, Cloud Data Processing Addendum"}),e.jsx(s.td,{children:"Global, with safeguards"}),e.jsx(s.td,{children:"No"}),e.jsx(s.td,{children:"03/12/2026"})]})]})]}),`
`,e.jsx(s.p,{children:e.jsx(s.em,{children:"Illustrative example; check each provider's current terms."})}),`
`,e.jsx(s.h2,{children:"Worked example: Marsh & Kaur Bookkeeping (continued)"}),`
`,e.jsx(s.p,{children:e.jsx(s.em,{children:"Fictional business; all figures are an illustrative example."})}),`
`,e.jsx(s.p,{children:`For the chasing automation (lesson 7.3), the bookkeepers asked: "Who's responsible if something goes wrong?" The consultant explained that the practice is the controller; the consultant, Make and Microsoft are processors. They:`}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsx(s.li,{children:"added a data processing schedule to the consultancy agreement;"}),`
`,e.jsx(s.li,{children:"confirmed Make and Microsoft 365 DPAs were in place and set Make up in its EU region;"}),`
`,e.jsx(s.li,{children:"kept client financial data out of AI steps entirely (the AI only saw the client's first name and the list of missing items);"}),`
`,e.jsx(s.li,{children:"recorded everything in a supplier register stored in the practice's compliance folder."}),`
`]}),`
`,e.jsx(s.p,{children:"The partners said this was the first IT supplier who had raised the question before they did."}),`
`,e.jsx(s.h2,{children:"Tools"}),`
`,e.jsx(n,{type:"changes",title:"Changes fast: checked 3 December 2026",children:e.jsx(s.p,{children:"Providers update their DPAs, sub-processor lists, data residency options and training policies regularly. Check each provider's trust centre at the start of every project and record the date."})}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"Resource"}),e.jsx(s.th,{children:"What it's for"}),e.jsx(s.th,{children:"Cost 🔄"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsxs(s.td,{children:[e.jsx(s.strong,{children:"Provider trust/legal centres"})," (OpenAI, Anthropic, Google, Microsoft, Make, Zapier)"]}),e.jsx(s.td,{children:"DPAs, sub-processor lists, data location"}),e.jsx(s.td,{children:"Free"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"ICO guidance on contracts and international transfers"})}),e.jsx(s.td,{children:"What a DPA must contain; IDTA and Addendum"}),e.jsx(s.td,{children:"Free"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"UK Data Privacy Framework list"})}),e.jsx(s.td,{children:"Check whether a US provider is certified"}),e.jsx(s.td,{children:"Free"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"A simple supplier register (spreadsheet)"})}),e.jsx(s.td,{children:"Record DPAs and locations per client"}),e.jsx(s.td,{children:"Free"})]})]})]}),`
`,e.jsx(s.h2,{children:"Hands-on exercise"}),`
`,e.jsxs(t,{minutes:12,title:"Build a supplier register",children:[e.jsx(s.p,{children:"For the enquiry auto-responder (lesson 8.1), list every provider involved (form, automation platform, AI provider, email, SMS). For each, find its DPA and data location on its website and fill in the supplier register columns."}),e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Expected result:"})," a five-row register with the role, plan, DPA status, data location, training policy and date checked for each provider, and a note of any provider where you couldn't confirm a DPA (which you'd resolve before building)."]})]}),`
`,e.jsx(s.h2,{children:"Common mistakes"}),`
`,e.jsxs(s.ol,{children:[`
`,e.jsx(s.li,{children:e.jsx(s.strong,{children:"Using personal or consumer AI accounts with client data."})}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"No contract between you and the client"})," covering data processing."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Assuming all data stays in the UK."})," Check and record where it goes."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Using client data for your own case studies"})," without permission and anonymisation."]}),`
`]}),`
`,e.jsx(s.h2,{children:"Key takeaways"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:["The ",e.jsx(s.strong,{children:"client is the controller"}),"; you and the tool providers are usually ",e.jsx(s.strong,{children:"processors"}),"."]}),`
`,e.jsxs(s.li,{children:["Every processor needs a ",e.jsx(s.strong,{children:"written DPA"}),": check providers' terms, and include a processing clause in your own contract."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Check and record data location"})," and transfer safeguards for each tool."]}),`
`,e.jsxs(s.li,{children:["Keep a ",e.jsx(s.strong,{children:"supplier register"})," for every client build."]}),`
`]})]})}function c(r={}){const{wrapper:s}={...a(),...r.components};return s?e.jsx(s,{...r,children:e.jsx(i,{...r})}):i(r)}function o(r,s){throw new Error("Expected component `"+r+"` to be defined: you likely forgot to import, pass, or provide it.")}export{c as default,d as frontmatter};
