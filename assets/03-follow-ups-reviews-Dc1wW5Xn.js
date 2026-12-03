import{s as l,j as e}from"./index-C5YhD3k8.js";const h={title:"Automated follow-ups and review requests",module:8,lesson:"8.3",minutes:8,objectives:["Build a quote follow-up sequence that stops automatically when the customer replies or accepts","Build a review request that goes to every completed customer, compliant with UK rules","Test timing, stop conditions and message content"],lastChecked:"2026-12-03",quiz:"l08-03"};function a(t){const s={a:"a",code:"code",em:"em",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...l(),...t.components},{Callout:r,Checklist:i,Exercise:o}=s;return r||n("Callout"),i||n("Checklist"),o||n("Exercise"),e.jsxs(e.Fragment,{children:[e.jsx(s.h2,{children:"Why this matters"}),`
`,e.jsx(s.p,{children:"Most small firms never follow up a quote, and most never ask for reviews consistently. Both are pure revenue: follow-ups convert quotes that would otherwise drift away, and reviews win the next customer. Neither needs much AI. It's mostly reliable scheduling, which makes this one of the quickest, safest builds you can sell."}),`
`,e.jsx(s.h2,{children:"Core explanation"}),`
`,e.jsx(s.h3,{children:"Two sequences, one sheet"}),`
`,e.jsx(s.p,{children:"Both sequences run from a simple tracking sheet (or the job-management app), with one row per quote or job."}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-mermaid",children:`flowchart TB
  A["Quote sent:<br/>row added with date,<br/>customer, status = Sent"] --> B["Day 3: friendly check-in<br/>(if status still Sent)"]
  B --> C["Day 10: helpful nudge<br/>(if status still Sent)"]
  C --> D["Day 11: owner alert<br/>'call this customer'"]
  D -.-> E["If won, later:<br/>job complete,<br/>status = Complete"]
  E --> F["Day 2: review request<br/>to every customer"]
  F --> G["Day 9: one reminder<br/>if no review"]
`})}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Stop conditions are the most important part."}),` If the customer replies, accepts, declines or the owner changes the status, the sequence must stop. Nothing annoys a customer more than a "just checking in" email after they've already said yes.`]}),`
`,e.jsx(s.h3,{children:"Where AI helps (a little)"}),`
`,e.jsx(s.p,{children:"The messages themselves are mostly templates. AI adds value in two places:"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Personalising the follow-up"}),` with one line about their job ("Hope you've had a chance to think about the loft conversion…"), using the quote summary.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Drafting replies to reviews"}),", especially negative ones, for the owner to approve (",e.jsx(s.a,{href:"/lesson/6-6",children:"lesson 6.6"}),")."]}),`
`]}),`
`,e.jsx(s.h3,{children:"Review rules you must follow"}),`
`,e.jsxs(s.p,{children:["Under the Digital Markets, Competition and Consumers Act 2024, fake reviews and concealed incentivised reviews are banned (since April 2025), and businesses must not publish reviews in a misleading way. Google's policies also prohibit ",e.jsx(s.strong,{children:"review gating"})," (only asking happy customers). So:"]}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:["Ask ",e.jsx(s.strong,{children:"every"})," completed customer, not just the ones you expect to be happy."]}),`
`,e.jsx(s.li,{children:"No discounts or prizes in exchange for reviews."}),`
`,e.jsx(s.li,{children:"Never write reviews for the business, with AI or otherwise."}),`
`]}),`
`,e.jsx(s.h3,{children:"Build checklist"}),`
`,e.jsx(i,{id:"l8-3-build",title:"Follow-up and review build steps",items:["Create a tracking sheet: quote ID, customer, email, phone, job summary, date sent, status, last message, review requested","Agree message wording with the owner: day 3, day 10, review request, review reminder","Make scenario 1: runs daily, finds quotes with status Sent and date sent 3 or 10 days ago, sends (or drafts) the message, updates 'last message'","Add a stop check before every send: status must still be Sent","Day 11: alert the owner to call the customer","Make scenario 2: runs daily, finds jobs with status Complete 2 days ago, sends the review request with the Google review link","Add a single reminder at day 9, only if 'review received' is blank","Optional: AI step to add one personalised line from the job summary","Teach the owner to update status the moment a customer replies or accepts","Document both scenarios and the sheet"]}),`
`,e.jsx(s.p,{children:"If the client's job-management app (Tradify, Fergus, Jobber and others) has built-in quote reminders and review requests, use those instead and skip the sheet."}),`
`,e.jsx(s.h3,{children:"Test plan"}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"Test"}),e.jsx(s.th,{children:"Expected"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"Quote dated 3 days ago, status Sent"}),e.jsx(s.td,{children:"Day-3 message sent once"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"Same quote run again the same day"}),e.jsx(s.td,{children:"No duplicate"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"Quote accepted on day 5"}),e.jsx(s.td,{children:"No day-10 message"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"Job complete 2 days ago"}),e.jsx(s.td,{children:"Review request sent with correct link"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"Customer with no email"}),e.jsx(s.td,{children:"Skipped and flagged to the owner"})]})]})]}),`
`,e.jsx(s.h3,{children:"Cost estimate and handover"}),`
`,e.jsxs(s.p,{children:[e.jsx(s.em,{children:"Illustrative example."})," Running cost: usually within an existing Make plan (two daily scenarios use few credits), plus pence for any AI personalisation. Build: 4–6 hours, so a fixed price of about £350–£500. The handover note must stress one habit: ",e.jsx(s.strong,{children:"update the status as soon as anything changes"}),"."]}),`
`,e.jsx(s.h2,{children:"Worked example: Greenway Landscapes"}),`
`,e.jsx(s.p,{children:e.jsx(s.em,{children:"Fictional business; all figures are an illustrative example."})}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Greenway Landscapes"})," in Guildford sent about 25 quotes a month and won around 30%. They had 19 Google reviews in six years. The consultant built both sequences from a Google Sheet the owner, Tom Price, updates from his phone."]}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Outcome after four months (illustrative):"})," win rate rose to about 38% (roughly two extra jobs a month at around £4,000 each); Google reviews rose from 19 to 61, because every customer was asked, not just the ones Tom remembered."]}),`
`,e.jsx(s.h2,{children:"Tools"}),`
`,e.jsx(r,{type:"changes",title:"Changes fast: checked 3 December 2026",children:e.jsx(s.p,{children:"Check whether the client's job-management or booking software already includes quote reminders and review requests; many plans do."})}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"Tool"}),e.jsx(s.th,{children:"Role"}),e.jsx(s.th,{children:"Approximate UK cost 🔄"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Google Sheets or the job app"})}),e.jsx(s.td,{children:"Tracking status"}),e.jsx(s.td,{children:"Free or existing"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Make or Zapier"})}),e.jsx(s.td,{children:"Daily scheduled scenarios"}),e.jsx(s.td,{children:"Free tier may be enough; otherwise about £9–£24/month"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Gmail/Outlook or SMS (e.g. Twilio)"})}),e.jsx(s.td,{children:"Sending messages"}),e.jsx(s.td,{children:"Existing email; SMS a few pence each"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Google Business Profile"})}),e.jsx(s.td,{children:"Review link"}),e.jsx(s.td,{children:"Free"})]})]})]}),`
`,e.jsx(s.h2,{children:"Hands-on exercise"}),`
`,e.jsxs(o,{minutes:15,title:"Build the quote follow-up with stop conditions",children:[e.jsx(s.p,{children:"Create the tracking sheet with five fictional quotes at different dates and statuses. Build scenario 1 to draft (not send) the day-3 and day-10 messages. Run it, then change one quote's status to Accepted and run it again."}),e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Expected result:"})," drafts appear only for quotes with status Sent at exactly 3 or 10 days; no duplicates on a second run; the accepted quote gets no further messages."]})]}),`
`,e.jsx(s.h2,{children:"Common mistakes"}),`
`,e.jsxs(s.ol,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"No stop conditions."})," Customers who've accepted get chased."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Review gating."})," Asking only happy customers breaks platform rules and can mislead."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Incentives for reviews."})," Banned when concealed and risky in any form."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Relying on the owner to remember to update status"})," without making it easy from their phone."]}),`
`]}),`
`,e.jsx(s.h2,{children:"Key takeaways"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:["Follow-ups and review requests are ",e.jsx(s.strong,{children:"mostly scheduling, not AI"}),", and pure revenue."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Stop conditions"})," are the most important part of any follow-up sequence."]}),`
`,e.jsxs(s.li,{children:["Ask ",e.jsx(s.strong,{children:"every"})," customer for a review; ",e.jsx(s.strong,{children:"no gating, no incentives, no fake reviews"}),"."]}),`
`,e.jsxs(s.li,{children:["Use ",e.jsx(s.strong,{children:"built-in job-app features"})," where they exist."]}),`
`]})]})}function c(t={}){const{wrapper:s}={...l(),...t.components};return s?e.jsx(s,{...t,children:e.jsx(a,{...t})}):a(t)}function n(t,s){throw new Error("Expected component `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{c as default,h as frontmatter};
