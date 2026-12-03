import{s as h,j as e}from"./index-C5YhD3k8.js";const c={title:"Your first Zapier or Make automation, step by step",module:4,lesson:"4.2",minutes:15,objectives:["Build a working two-step automation from a form to an email notification","Map data between steps, test with sample data and switch the automation on","Rebuild the same automation in the other platform and compare","Name, document and safely turn off an automation"],lastChecked:"2026-12-03",quiz:"l04-02"};function l(t){const n={code:"code",em:"em",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...h(),...t.components},{Callout:s,Checklist:o,Exercise:r,PromptBox:a}=n;return s||i("Callout"),o||i("Checklist"),r||i("Exercise"),a||i("PromptBox"),e.jsxs(e.Fragment,{children:[e.jsx(n.h2,{children:"Why this matters"}),`
`,e.jsx(n.p,{children:"Nothing builds confidence like a working automation, and nothing convinces a client like watching one run in front of them. This lesson takes you from a blank screen to a live automation in about 20 minutes, using free accounts. The steps (connect, trigger, map, test, switch on, document) are the same for every build in Module 8."}),`
`,e.jsx(n.h2,{children:"Core explanation"}),`
`,e.jsx(n.h3,{children:"What we're building"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:'"New enquiry alert":'})," when someone fills in an enquiry form, the owner gets an email straight away with the details laid out clearly. It's simple, but it's the first half of the enquiry auto-responder you'll build in lesson 8.1."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-mermaid",children:`flowchart TB
  A["Customer fills in<br/>Google Form"] --> B["Form saves the answers<br/>to a Google Sheet"]
  B --> C["TRIGGER<br/>Zapier or Make spots<br/>the new response"]
  C --> D["ACTION<br/>Email to the owner:<br/>name, phone, postcode,<br/>job type, message"]
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"You'll need:"})," a free Google account (for Google Forms, Sheets and Gmail), and a free Zapier or Make account (lesson 2.3). Use your consultancy email."]}),`
`,e.jsx(s,{type:"changes",children:e.jsx(n.p,{children:"Button names and menu positions in Zapier and Make change regularly. If a label below doesn't match exactly, look for the nearest equivalent: the underlying steps stay the same."})}),`
`,e.jsx(n.h3,{children:"Step 1: Build the form (5 minutes)"}),`
`,e.jsxs(n.p,{children:["In Google Forms, create a form called ",e.jsx(n.strong,{children:'"Enquiry form (test)"'})," with these questions:"]}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsx(n.li,{children:"Your name (short answer, required)"}),`
`,e.jsx(n.li,{children:"Phone number (short answer, required)"}),`
`,e.jsx(n.li,{children:"Postcode (short answer, required)"}),`
`,e.jsx(n.li,{children:"What do you need help with? (drop-down: Extension / Refurbishment / Repair / Other, required)"}),`
`,e.jsx(n.li,{children:"Tell us about the job (paragraph)"}),`
`]}),`
`,e.jsxs(n.p,{children:["Open the ",e.jsx(n.strong,{children:"Responses"})," tab and choose ",e.jsx(n.strong,{children:"Link to Sheets"})," to create a new linked spreadsheet. Submit ",e.jsx(n.strong,{children:"one test response"})," yourself, so the platform has sample data to work with."]}),`
`,e.jsx(n.h3,{children:"Step 2a: Build it in Zapier"}),`
`,e.jsx(n.p,{children:"Zapier's free plan allows two-step Zaps, which is exactly this."}),`
`,e.jsx(o,{id:"l4-2-zapier",title:"Zapier build steps",items:["Click Create, then Zaps, to open the Zap editor","Trigger: choose the app Google Forms and the event New Form Response; click Continue","Connect your Google account when asked (sign in; Zapier gets limited access, never your password)","Choose the form 'Enquiry form (test)'","Click Test trigger; you should see your test response with name, phone and so on","Action: choose Gmail and the event Send Email; connect the same Google account","To: your own email address. Subject: type 'New enquiry: ' then insert the Name field from step 1","Body: type labels and insert fields, e.g. 'Name:' [Name], 'Phone:' [Phone], 'Postcode:' [Postcode], 'Job type:' [What do you need help with?], 'Details:' [Tell us about the job]","Click Test step; check the email arrives and the details look right","Rename the Zap 'Enquiries: new enquiry alert to owner (v1)' and click Publish"]}),`
`,e.jsx(n.h3,{children:"Step 2b: Build it in Make"}),`
`,e.jsx(o,{id:"l4-2-make",title:"Make build steps",items:["Click Create a new scenario","Click the big plus and add Google Sheets with the trigger Watch New Rows","Create a connection to your Google account","Choose the linked responses spreadsheet and the Form responses 1 sheet; confirm the sheet has headers; set the limit to 10","When asked where to start, choose to process only new rows from now on (or select your test row to use as sample data)","Add the next module: for the email, use Gmail > Send an email, or Microsoft 365 Email (Outlook) > Send an email if you use a Microsoft account","Map the fields into the subject and body, as in the Zapier version","Click Run once, then submit a new form response, and watch the bubbles on each module show the data passing through","Check the email arrived; click each module's bubble to inspect the data","Set the schedule (e.g. every 15 minutes), switch the scenario ON, and name it 'Enquiries: new enquiry alert to owner (v1)'"]}),`
`,e.jsx(s,{type:"warning",children:e.jsx(n.p,{children:"Make's Gmail connection can need extra Google set-up for personal @gmail.com addresses, because of Google's security rules. If it won't connect, use a Google Workspace or Microsoft 365 account for the email step, or build this first one in Zapier. Check Make's current help page for the Gmail app."})}),`
`,e.jsx(n.h3,{children:"Step 3: Test like a snagging inspection"}),`
`,e.jsx(n.p,{children:"Don't stop at one happy test. Submit three more responses:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"a normal one"}),`
`,e.jsx(n.li,{children:'one with the optional "Tell us about the job" left blank (does the email still make sense?)'}),`
`,e.jsx(n.li,{children:`one with an unusual name, such as "Siobhán O'Neill-Ahmed" (do accents and apostrophes come through?)`}),`
`]}),`
`,e.jsx(n.p,{children:"Check each email arrives within the expected time. Zapier on free plans checks for new form responses every few minutes, and Make runs on the schedule you set."}),`
`,e.jsx(n.h3,{children:"If it doesn't work"}),`
`,e.jsx(n.p,{children:"Most first-build problems are one of four things:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"No sample data:"})," the trigger can't find a response. Submit a fresh test form, then test the trigger again."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Wrong sheet or form selected:"}),' check the name; Google often creates "Copy of…" versions.']}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Fields mapped from the wrong step or row:"})," the email shows the same old test name every time. Re-map from the trigger's live fields, not typed-in text."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Not switched on:"})," the build works when tested but never runs by itself. Check the Zap is published or the Make scenario is set to ON, with a schedule."]}),`
`]}),`
`,e.jsx(n.p,{children:"Read the run history (Zapier's Zap history, Make's scenario history). It shows exactly which step failed and why, usually in plain enough English."}),`
`,e.jsx(n.h3,{children:"Step 4: Document it"}),`
`,e.jsx(n.p,{children:"Every automation, even a test one, gets a short record. For clients, this goes in the handover pack (lesson 13.1):"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Field"}),e.jsx(n.th,{children:"Example"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Name"})}),e.jsx(n.td,{children:"Enquiries: new enquiry alert to owner (v1)"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Purpose"})}),e.jsx(n.td,{children:"Emails the owner the details of every new web enquiry"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Trigger"})}),e.jsx(n.td,{children:'New Google Form response ("Enquiry form")'})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Steps"})}),e.jsx(n.td,{children:"Send email to owner@…"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Accounts used"})}),e.jsx(n.td,{children:"Google (owner@…), Zapier (owner@…)"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Owner"})}),e.jsx(n.td,{children:"Sanjay Patel"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"How to switch it off"})}),e.jsx(n.td,{children:"Zapier → Zaps → toggle off"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Built / changed"})}),e.jsx(n.td,{children:"03/12/2026, v1"})]})]})]}),`
`,e.jsx(s,{type:"tip",children:e.jsxs(n.p,{children:["Use a consistent naming pattern: ",e.jsx(n.strong,{children:"Area: what it does (version)"}),`. With 15 automations in a client's account, "Zap 7" and "Untitled scenario" become a nightmare to maintain.`]})}),`
`,e.jsx(n.h3,{children:"Zapier vs Make: what you'll notice"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Zapier"})," reads like a checklist: easy to follow, quick to build simple things."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Make"}),' shows a visual map with data "bubbles" you can click: brilliant for seeing exactly what passed between steps, and better for branching flows.']}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Both"})," need the same thinking: trigger, data, mapping, testing, documentation."]}),`
`]}),`
`,e.jsx(n.h2,{children:"Worked example: Patel & Rowe Builders (continued)"}),`
`,e.jsx(n.p,{children:e.jsx(n.em,{children:"Fictional business; figures are an illustrative example."})}),`
`,e.jsxs(n.p,{children:["You met ",e.jsx(n.strong,{children:"Patel & Rowe Builders"})," in lesson 0.2. Their very first automation was exactly this one. Website enquiries came through a basic contact form that emailed a shared inbox nobody checked during the day. The consultant built a Google Form-based enquiry page and this two-step alert, sending Sanjay a clearly laid-out email on his phone."]}),`
`,e.jsx(n.p,{children:"It took 25 minutes during the discovery follow-up meeting, with Sanjay watching. Because he saw a test enquiry arrive on his phone seconds later, he was immediately willing to go ahead with the full AI auto-responder build (lesson 8.1)."}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Outcome (illustrative):"})," average time to first contact fell from about 26 hours to under 2 hours within the first fortnight, before any AI was involved. Sometimes the simplest automation is the most persuasive demo."]}),`
`,e.jsx(n.h2,{children:"Tools"}),`
`,e.jsx(s,{type:"changes",title:"Changes fast: checked 3 December 2026",children:e.jsx(n.p,{children:"Free-plan limits and how often free plans check for new data change from time to time. Check the current details on each platform's pricing page."})}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Tool"}),e.jsx(n.th,{children:"Role in this build"}),e.jsx(n.th,{children:"Approximate UK cost 🔄"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Google Forms + Google Sheets"})}),e.jsx(n.td,{children:"The enquiry form and its response sheet"}),e.jsx(n.td,{children:"Free"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Zapier"})}),e.jsx(n.td,{children:"Two-step Zap (Google Forms → Gmail)"}),e.jsx(n.td,{children:"Free: 100 tasks/month, two-step Zaps"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Make"})}),e.jsx(n.td,{children:"Scenario (Google Sheets → email)"}),e.jsx(n.td,{children:"Free: 1,000 credits/month, two active scenarios"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Gmail or Outlook"})}),e.jsx(n.td,{children:"Sends the alert"}),e.jsx(n.td,{children:"Free personal accounts work for testing"})]})]})]}),`
`,e.jsx(n.h2,{children:"Hands-on exercise"}),`
`,e.jsxs(r,{minutes:20,title:"Build, test and document your first automation",children:[e.jsxs(n.ol,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Build the form"})," as in Step 1 and submit one test response (5 minutes)."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Build the automation"})," in Zapier ",e.jsx(n.em,{children:"or"})," Make using the checklist above (10 minutes)."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Run the three snagging tests"})," from Step 3 (3 minutes)."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Document it"})," using the table format (2 minutes)."]}),`
`]}),e.jsx(n.p,{children:"If you get stuck, describe the problem to an AI assistant:"}),e.jsx(a,{text:"I'm building a [Zapier Zap / Make scenario]: Google Forms (or Google Sheets) trigger, then send an email. The problem is: [describe what happens, and paste any error message]. Explain in plain English what's likely wrong and the exact steps to fix it."}),e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Expected result:"}),' an email in your inbox for each test response, with name, phone, postcode, job type and details clearly laid out, and a subject line like "New enquiry: Dan Price". The blank-details test should still produce a sensible email. You should also have a one-table record of the automation. If you built it in Zapier, try rebuilding it in Make (or the other way round) when you have time. The comparison is worth it.']})]}),`
`,e.jsx(n.h2,{children:"Common mistakes"}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Testing once with perfect data."})," Test blanks, odd characters and duplicates, like a snagging list."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Forgetting to switch it on."})," In Make especially, a scenario built but left OFF does nothing."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Leaving default names."}),' "My Zap" and "Integration Webhooks, Gmail" are unmaintainable. Name everything.']}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Connecting the wrong account."})," Use the client's account (or your test account), never a mix of personal accounts."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"No record of what you built."})," Without documentation, nobody can maintain or switch it off."]}),`
`]}),`
`,e.jsx(n.h2,{children:"Key takeaways"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Every build follows the same steps: ",e.jsx(n.strong,{children:"connect accounts → set the trigger → map data into actions → test → switch on → document"}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Zapier"})," is a step list, good for simple flows; ",e.jsx(n.strong,{children:"Make"})," is a visual map that shows data passing between steps."]}),`
`,e.jsxs(n.li,{children:["Test like a snagging inspection: ",e.jsx(n.strong,{children:"normal, blank and unusual"})," inputs."]}),`
`,e.jsxs(n.li,{children:["Name and ",e.jsx(n.strong,{children:"document every automation"}),": purpose, trigger, steps, accounts, owner and how to switch it off."]}),`
`,e.jsx(n.li,{children:"A simple, live automation is often the most persuasive demo you can give a client."}),`
`]})]})}function u(t={}){const{wrapper:n}={...h(),...t.components};return n?e.jsx(n,{...t,children:e.jsx(l,{...t})}):l(t)}function i(t,n){throw new Error("Expected component `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{u as default,c as frontmatter};
