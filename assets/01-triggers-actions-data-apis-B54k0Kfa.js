import{s as l,j as e}from"./index-C5YhD3k8.js";const d={title:"Triggers, actions, data and APIs, explained simply",module:4,lesson:"4.1",minutes:10,objectives:["Explain triggers, actions, filters and branches using everyday examples",'Describe how data moves between steps ("mapping") and why clean data matters',"Explain APIs and webhooks in plain English, without code","Sketch any small-business workflow as a trigger-and-actions diagram"],lastChecked:"2026-12-03",quiz:"l04-01"};function a(n){const s={code:"code",em:"em",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...l(),...n.components},{Callout:t,Exercise:i,PromptBox:o}=s;return t||r("Callout"),i||r("Exercise"),o||r("PromptBox"),e.jsxs(e.Fragment,{children:[e.jsx(s.h2,{children:"Why this matters"}),`
`,e.jsx(s.p,{children:`Every automation you'll build, whether in Zapier, Make, n8n or Power Automate, uses the same handful of ideas. Once you understand triggers, actions, data and APIs, you can design a workflow on a napkin in a client meeting, judge whether it's feasible, and estimate the effort, before touching any software. These are also the words you'll translate for clients ("a trigger is just the thing that starts it").`}),`
`,e.jsx(s.h2,{children:"Core explanation"}),`
`,e.jsx(s.h3,{children:"The programme-of-works analogy"}),`
`,e.jsxs(s.p,{children:["An automation is a ",e.jsx(s.strong,{children:"sequence on a programme of works"}),". Something happens (the slab is poured), which starts a chain of activities (book the frame, order the roof trusses, tell the client), each passing information to the next, with decisions along the way (if the weather's bad, push the roofer back). The software just does the booking and telling for you."]}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-mermaid",children:`flowchart TB
  T["TRIGGER<br/>New enquiry form submitted"] --> F["FILTER: postcode in our area?<br/>If not: polite 'not our area' reply"]
  F -->|"In our area"| R{"ROUTER<br/>Job type?"}
  R -->|"Emergency"| E["ACTION<br/>Text the<br/>owner now"]
  R -->|"Quote"| Q["ACTION<br/>Add to quotes<br/>sheet, draft reply"]
`})}),`
`,e.jsx(s.h3,{children:"The building blocks"}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Trigger:"})," the event that starts the automation. Common triggers:"]}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsx(s.li,{children:"a form is submitted (website enquiry, Google Form, Typeform)"}),`
`,e.jsx(s.li,{children:'a new email arrives (optionally only those matching a rule, such as subject contains "quote")'}),`
`,e.jsx(s.li,{children:"a new row is added to a spreadsheet"}),`
`,e.jsx(s.li,{children:"a job is marked complete in the job-management system"}),`
`,e.jsx(s.li,{children:"a schedule: every weekday at 7am, or the first Monday of the month"}),`
`]}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Action:"})," something the automation does: send an email or text, create a row, create a calendar event, create a contact in the CRM, upload a file, or ask an AI to draft or extract something (lesson 4.3)."]}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Filter:"}),' a gate that only lets certain items continue, such as "only if the postcode starts with SE, SW or CR", or "only if the invoice is over £500".']}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Router or path:"})," a fork that sends items down different branches depending on a condition, such as emergency vs quote vs complaint. Zapier calls these ",e.jsx(s.strong,{children:"Paths"}),"; Make calls them ",e.jsx(s.strong,{children:"Routers"}),"."]}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Delay or schedule:"}),' wait before the next step, such as "two days after job completion, send a review request".']}),`
`,e.jsx(s.h3,{children:'Data and "mapping"'}),`
`,e.jsxs(s.p,{children:["Each step produces ",e.jsx(s.strong,{children:"data"}),": little labelled pieces of information. A form submission might produce ",e.jsx(s.em,{children:"Name: Dan Price"}),", ",e.jsx(s.em,{children:"Phone: 07700 900123"}),", ",e.jsx(s.em,{children:"Postcode: BS6 5AB"}),", ",e.jsx(s.em,{children:'Message: "Leaking roof…"'}),". In later steps you ",e.jsx(s.strong,{children:"map"})," those pieces into the right places: Name into the email greeting, Phone into the spreadsheet's Phone column, Message into the AI prompt."]}),`
`,e.jsxs(s.p,{children:["Mapping is like labelling deliveries on site: if the bags of plaster are labelled clearly and go to the right floor, everything flows. If labels are missing or wrong, someone spends an hour sorting it out. ",e.jsx(s.strong,{children:"Most automation failures are data problems, not software problems:"}),' a missing phone number, a date written as "next Tues", a name field containing the whole message.']}),`
`,e.jsx(t,{type:"tip",children:e.jsxs(s.p,{children:["Clean data at the ",e.jsx(s.strong,{children:"start"})," of the workflow. Use form fields with set options (drop-downs for job type, a proper date picker, a required phone field) rather than one big free-text box. It makes every later step simpler and more reliable."]})}),`
`,e.jsx(s.h3,{children:"APIs in plain English"}),`
`,e.jsxs(s.p,{children:["An ",e.jsx(s.strong,{children:"API"})," (application programming interface) is a ",e.jsx(s.strong,{children:"service hatch"}),` that one piece of software offers to others: a standard way to ask it for information or tell it to do something, without a person clicking buttons. When Make "creates a contact in HubSpot", it's using HubSpot's API behind the scenes.`]}),`
`,e.jsxs(s.p,{children:["Automation platforms wrap thousands of APIs into ready-made ",e.jsx(s.strong,{children:"connectors"}),` (also called apps or integrations), so you pick "Xero → Create invoice" from a menu instead of writing code. When a connector doesn't offer the action you need, most platforms have an `,e.jsx(s.strong,{children:"HTTP"})," step for calling an API directly. That's more technical, and worth learning later."]}),`
`,e.jsxs(s.p,{children:["To use an API, the platform needs permission. You'll usually ",e.jsx(s.strong,{children:"connect an account"})," by signing in (called OAuth: the platform gets a limited key, never your password) or by pasting an ",e.jsx(s.strong,{children:"API key"}),", which is a long secret code that works like a password. Treat API keys like the keys to the client's office (lesson 9.3)."]}),`
`,e.jsx(s.h3,{children:"Webhooks: instant notifications"}),`
`,e.jsx(s.p,{children:"There are two ways a trigger can notice something:"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Polling:"}),` the platform checks every few minutes, "Anything new?" It's simple, but there's a delay, and on some plans checking happens less often.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Webhook:"})," the other app sends a message the moment something happens, like a doorbell instead of checking the door every 15 minutes. It's instant, which matters for enquiries and missed calls."]}),`
`]}),`
`,e.jsx(s.p,{children:"When a client's tool offers webhooks (many forms, phone systems and payment tools do), use them for anything time-sensitive."}),`
`,e.jsx(t,{type:"trades",children:e.jsxs(s.p,{children:["When scoping an automation, ask the same questions as a site survey: ",e.jsx(s.strong,{children:"What starts it? What information arrives, and in what state? Where does it need to go? Who signs it off? What happens when it goes wrong?"})," If you can answer those, you can build it."]})}),`
`,e.jsx(s.h2,{children:"Worked example: Greenway Landscapes"}),`
`,e.jsx(s.p,{children:e.jsx(s.em,{children:"Fictional business; figures are an illustrative example."})}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Greenway Landscapes"})," in Cheltenham (six staff) received about 40 enquiries a month through a website form. The owner, Rob Greenway, copied each one into a spreadsheet, then texted a reply, then later forgot to follow up on about a third of them."]}),`
`,e.jsx(s.p,{children:e.jsx(s.strong,{children:"The napkin design (drawn in the first meeting):"})}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Trigger:"})," website form submitted (via webhook, so it's instant)."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Filter:"})," postcode within their area (GL, WR11 and WR12 postcodes). Out-of-area enquiries get a polite automated reply."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Router:"})," job type from a drop-down: Design / Maintenance / Fencing / Other."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Actions:"}),' add a row to the "Enquiries" sheet with all fields mapped; send the customer a confirmation email; text Rob the name, job type and phone number; after 3 days with no "Contacted" tick in the sheet, remind Rob.']}),`
`]}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Data fixes first:"}),` the form's single "Message" box was replaced with Name, Phone, Email, Postcode, a Job type drop-down, and a Message box.`]}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Outcome (illustrative):"})," Rob stopped copying enquiries by hand (about 2 hours a month), and every enquiry got a reply within minutes and a reminder if not followed up. In the three months after, follow-up was missed on almost none, against roughly a third before."]}),`
`,e.jsx(s.h2,{children:"Tools"}),`
`,e.jsx(t,{type:"changes",title:"Changes fast: checked 3 December 2026",children:e.jsx(s.p,{children:"Platform terms differ: Zapier uses Zaps, Paths and Filters; Make uses scenarios, Routers and Filters; Power Automate uses flows and Conditions. Free plans may check polling triggers less often than paid plans."})}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"Tool"}),e.jsx(s.th,{children:"Use for"}),e.jsx(s.th,{children:"Approximate UK cost 🔄"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Zapier"})}),e.jsx(s.td,{children:"Triggers, actions, Filters, Paths, Delays"}),e.jsx(s.td,{children:"Free: 100 tasks/month, two-step Zaps; paid from about US$20/month"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Make"})}),e.jsx(s.td,{children:"Triggers, actions, Filters, Routers, webhooks"}),e.jsx(s.td,{children:"Free: 1,000 credits/month; Core about US$9–12/month"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Google Forms, Microsoft Forms, Tally, Jotform"})}),e.jsx(s.td,{children:"Clean form data with required fields and drop-downs"}),e.jsx(s.td,{children:"Free tiers available"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"A whiteboard, paper or a Mermaid or draw.io diagram"})}),e.jsx(s.td,{children:"Sketching the flow before you build"}),e.jsx(s.td,{children:"Free"})]})]})]}),`
`,e.jsx(s.h2,{children:"Hands-on exercise"}),`
`,e.jsxs(i,{minutes:10,title:"Napkin-design three automations",children:[e.jsxs(s.ol,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Pick three small-business jobs (2 minutes)"})," that repeat weekly, such as new enquiry, job completed and supplier invoice received."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Design each one (6 minutes)"})," using this structure: ",e.jsx(s.em,{children:"Trigger → Filter (if any) → Router branches (if any) → Actions (in order) → Who approves → What happens if it fails."})," For each action, list the ",e.jsx(s.strong,{children:"data"})," it needs and where that data comes from."]}),`
`,e.jsx(s.li,{children:e.jsx(s.strong,{children:"Check with AI (2 minutes):"})}),`
`]}),e.jsx(o,{text:"Here's a small-business automation design: [paste]. Act as an experienced automation builder. List: (1) any missing data the later steps need, (2) where the design could fail and what should happen then, (3) whether a webhook or a schedule trigger fits better, and (4) how you'd build it in Make and in Zapier in one line each."}),e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Expected result:"})," three short designs, each with one trigger, at least two actions, and every action's data source identified, plus at least one gap the AI spotted (usually a missing field, such as no phone number, or no plan for when a step fails). You'll build one of these in lesson 4.2."]})]}),`
`,e.jsx(s.h2,{children:"Common mistakes"}),`
`,e.jsxs(s.ol,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Building before designing."})," Sketch trigger → actions → data on paper first."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Ignoring data quality."})," Free-text forms create unreliable automations; use structured fields."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Polling for urgent things."})," Use webhooks for enquiries and missed calls."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"No plan for failure."})," Decide what happens when a step fails before you build (lesson 4.4)."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Sharing passwords or API keys by email."})," Connect accounts properly and store keys securely."]}),`
`]}),`
`,e.jsx(s.h2,{children:"Key takeaways"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:["An automation is a ",e.jsx(s.strong,{children:"trigger"})," followed by ",e.jsx(s.strong,{children:"actions"}),", with ",e.jsx(s.strong,{children:"filters"}),", ",e.jsx(s.strong,{children:"routers"})," and ",e.jsx(s.strong,{children:"delays"})," as needed: a programme of works for data."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Mapping"})," passes data between steps, and most failures are data problems, so fix data at the source."]}),`
`,e.jsxs(s.li,{children:["An ",e.jsx(s.strong,{children:"API"})," is a service hatch between apps; ",e.jsx(s.strong,{children:"connectors"})," wrap APIs so you don't need code."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Webhooks"})," are instant; ",e.jsx(s.strong,{children:"polling"})," checks periodically. Use webhooks for time-sensitive work."]}),`
`,e.jsx(s.li,{children:"Design on paper first by asking: what starts it, what data, where it goes, who approves, what if it fails."}),`
`]})]})}function c(n={}){const{wrapper:s}={...l(),...n.components};return s?e.jsx(s,{...n,children:e.jsx(a,{...n})}):a(n)}function r(n,s){throw new Error("Expected component `"+n+"` to be defined: you likely forgot to import, pass, or provide it.")}export{c as default,d as frontmatter};
