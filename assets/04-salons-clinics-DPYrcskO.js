import{s as l,j as e}from"./index-C5YhD3k8.js";const d={title:"Salons, clinics and appointment-based businesses",module:7,lesson:"7.4",minutes:6,objectives:["Describe how appointment-based businesses lose time and money","Identify the top five AI opportunities, starting with what booking systems already do","Recognise the extra care needed with health and treatment information"],lastChecked:"2026-12-03",quiz:"l07-04"};function r(n){const s={code:"code",em:"em",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...l(),...n.components},{Callout:t,Exercise:i}=s;return t||o("Callout"),i||o("Exercise"),e.jsxs(e.Fragment,{children:[e.jsx(s.h2,{children:"Why this matters"}),`
`,e.jsx(s.p,{children:"Hair and beauty salons, barbers, physiotherapists, dental and aesthetics clinics, personal trainers and dog groomers all sell time slots. Every empty slot is money lost for good. These businesses are numerous, owner-run and quick to see the value of fewer no-shows and fuller diaries."}),`
`,e.jsx(s.h2,{children:"Core explanation"}),`
`,e.jsx(s.h3,{children:"Where the money leaks"}),`
`,e.jsx(s.p,{children:"The whole business runs on the diary:"}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-mermaid",children:`flowchart TB
  A["Enquiry or booking<br/>(phone, Instagram DM,<br/>WhatsApp, booking app)"] --> B["Appointment<br/>confirmed"]
  B --> C["Reminder"]
  C --> D["Visit<br/>(or no-show)"]
  D --> E["Aftercare, review<br/>request, rebooking"]
  E --> A
`})}),`
`,e.jsx(s.p,{children:"The leaks are predictable:"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Missed calls and unanswered DMs"})," while staff are with clients."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"No-shows and late cancellations"}),": each one is an empty, unpaid slot."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Gaps in the diary"})," that nobody fills."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Clients who don't rebook"})," because nobody prompted them."]}),`
`]}),`
`,e.jsx(s.h3,{children:"Booking software comes first"}),`
`,e.jsxs(s.p,{children:["Most salons and clinics already use booking software such as ",e.jsx(s.strong,{children:"Fresha, Phorest, Timely, Treatwell, Booksy, Square Appointments"})," or, for clinics, ",e.jsx(s.strong,{children:"Cliniko, Jane or Pabau"}),". These typically include online booking, reminders, deposits and marketing messages. Your first job is to make sure they're ",e.jsx(s.strong,{children:"set up and used properly"}),": deposits on, reminders on, rebooking prompts on."]}),`
`,e.jsx(s.h3,{children:"The top five opportunities"}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"#"}),e.jsx(s.th,{children:"Opportunity"}),e.jsx(s.th,{children:"Difficulty (1–5)"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"1"}),e.jsxs(s.td,{children:[e.jsx(s.strong,{children:"Booking system optimisation"}),": deposits, reminders, rebooking prompts"]}),e.jsx(s.td,{children:"1"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"2"}),e.jsxs(s.td,{children:[e.jsx(s.strong,{children:"Instant replies to DMs and missed calls"})," with a booking link"]}),e.jsx(s.td,{children:"2"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"3"}),e.jsxs(s.td,{children:[e.jsx(s.strong,{children:"Gap-filling messages"}),": last-minute availability to a waiting list"]}),e.jsx(s.td,{children:"2"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"4"}),e.jsx(s.td,{children:e.jsx(s.strong,{children:"Review requests and replies"})}),e.jsx(s.td,{children:"1–2"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"5"}),e.jsxs(s.td,{children:[e.jsx(s.strong,{children:"Social content"})," from real photos of work (with client consent)"]}),e.jsx(s.td,{children:"1–2"})]})]})]}),`
`,e.jsx(s.h3,{children:"Health information needs extra care"}),`
`,e.jsxs(s.p,{children:["Clinics (physiotherapy, dental, aesthetics) handle ",e.jsx(s.strong,{children:"health data"}),", which is a special category of personal data under UK GDPR. Consultation notes, medical history and treatment records shouldn't go into general AI tools. Keep AI to booking, reminders and general marketing unless there's a proper lawful basis, a data processing agreement and clinical oversight (Module 9). Healthcare regulators also expect accurate advertising; aesthetics claims in particular must not mislead."]}),`
`,e.jsx(t,{type:"tip",children:e.jsx(s.p,{children:"A simple way to show value: ask for last month's no-show count and average appointment value. Twelve no-shows at £45 is £540 a month of lost income. Deposits and two reminders often halve that."})}),`
`,e.jsx(s.h2,{children:"Worked example: Blaze & Bloom Hair Studio"}),`
`,e.jsx(s.p,{children:e.jsx(s.em,{children:"Fictional business; all figures are an illustrative example."})}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Blaze & Bloom"})," in Bristol has four stylists and gets lots of Instagram DMs asking for prices and availability, often answered hours later. They used Fresha but hadn't switched on deposits for colour appointments."]}),`
`,e.jsx(s.p,{children:"The consultant switched on deposits and a second reminder, and set up a Meta inbox auto-reply (using Meta Business Suite's built-in automated responses, with saved answers for prices) that sends the booking link and the top five price questions. A monthly AI-drafted message invites clients who haven't visited in 8 weeks to rebook."}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Outcome (illustrative):"})," no-shows fell from about 14 to 6 a month (around £400 a month recovered at an average £50 appointment), and DM bookings rose because replies were instant."]}),`
`,e.jsx(s.h2,{children:"Tools"}),`
`,e.jsx(t,{type:"changes",title:"Changes fast: checked 3 December 2026",children:e.jsx(s.p,{children:"Booking software pricing varies a lot: some charge per staff member, some take commission on new marketplace clients, some quote only. Check current UK prices."})}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"Tool"}),e.jsx(s.th,{children:"What it does"}),e.jsx(s.th,{children:"Approximate UK cost 🔄"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Fresha"})}),e.jsx(s.td,{children:"Booking, payments, marketing"}),e.jsx(s.td,{children:"Subscription plans recently introduced (around £10–£15 per bookable member); commission on new marketplace clients"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Phorest, Timely, Booksy, Square Appointments"})}),e.jsx(s.td,{children:"Booking, reminders, marketing"}),e.jsx(s.td,{children:"Roughly £20–£100+/month depending on product and team size"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Cliniko, Jane, Pabau"})}),e.jsx(s.td,{children:"Clinic booking and records"}),e.jsx(s.td,{children:"Roughly £40–£150+/month depending on practitioners"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Meta Business Suite"})}),e.jsx(s.td,{children:"Instagram and Facebook inbox, automated replies"}),e.jsx(s.td,{children:"Free"})]})]})]}),`
`,e.jsx(s.h2,{children:"Hands-on exercise"}),`
`,e.jsxs(i,{minutes:8,title:"Calculate the no-show cost",children:[e.jsx(s.p,{children:"For a salon or clinic you know (or Blaze & Bloom), estimate: appointments per week, no-show rate, average appointment value. Calculate the monthly loss. Then list the booking-system settings you would check first."}),e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Expected result:"})," a monthly loss figure (e.g. 3 no-shows a week × £50 × 4.3 weeks ≈ £645), and a short checklist of settings: deposits, reminders (how many, when), cancellation policy, rebooking prompts and online booking link in social profiles."]})]}),`
`,e.jsx(s.h2,{children:"Common mistakes"}),`
`,e.jsxs(s.ol,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Building what the booking system already does."})," Set it up properly first."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Putting health or treatment notes into general AI tools."})," Health data needs extra protection."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Using AI images in place of real work."})," Clients want to see real results (with consent)."]}),`
`]}),`
`,e.jsx(s.h2,{children:"Key takeaways"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:["Appointment businesses sell ",e.jsx(s.strong,{children:"time slots"}),"; empty slots are lost for good."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Booking-system optimisation"})," (deposits, reminders, rebooking) is usually the first and biggest win."]}),`
`,e.jsxs(s.li,{children:["Then add ",e.jsx(s.strong,{children:"instant DM replies, gap-filling, reviews and social content"}),"."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Health data"})," in clinics needs extra care and stays out of general AI tools."]}),`
`]})]})}function h(n={}){const{wrapper:s}={...l(),...n.components};return s?e.jsx(s,{...n,children:e.jsx(r,{...n})}):r(n)}function o(n,s){throw new Error("Expected component `"+n+"` to be defined: you likely forgot to import, pass, or provide it.")}export{h as default,d as frontmatter};
