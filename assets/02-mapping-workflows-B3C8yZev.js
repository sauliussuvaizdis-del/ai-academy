import{s as h,j as e}from"./index-C5YhD3k8.js";const d={title:"Mapping workflows: swimlane diagrams, time-per-task and handoffs",module:5,lesson:"5.2",minutes:12,objectives:["Draw a swimlane map of a business workflow from discovery notes","Record time per task, waiting time and volume for each step","Spot handoffs, duplicate data entry and bottlenecks on the map","Use the map to show the owner where time and money leak"],lastChecked:"2026-12-03",quiz:"l05-02"};function a(t){const s={code:"code",em:"em",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...h(),...t.components},{Callout:n,Exercise:i,PromptBox:o}=s;return n||r("Callout"),i||r("Exercise"),o||r("PromptBox"),e.jsxs(e.Fragment,{children:[e.jsx(s.h2,{children:"Why this matters"}),`
`,e.jsx(s.p,{children:`Owners rarely see their own process from end to end. They see the bit they're doing right now. A simple map, with who does what and how long it takes, often produces the moment where the owner says "I didn't realise it took that long". That moment sells the project. The map also becomes the blueprint for your builds: every automation is just a redrawn section of it.`}),`
`,e.jsx(s.h2,{children:"Core explanation"}),`
`,e.jsx(s.h3,{children:"What a swimlane map is"}),`
`,e.jsxs(s.p,{children:["A ",e.jsx(s.strong,{children:"swimlane diagram"})," is a flowchart split into lanes, one per person, role or system. Each step sits in the lane of whoever does it. Whenever the flow crosses from one lane to another, that's a ",e.jsx(s.strong,{children:"handoff"}),", and handoffs are where work waits, gets lost or gets retyped."]}),`
`,e.jsx(s.p,{children:"It's the same idea as a programme of works with trades on separate rows: you instantly see who's waiting on whom."}),`
`,e.jsx(s.p,{children:"On paper or a whiteboard you'd draw the lanes as rows side by side. On a phone screen, a version that colours each step by lane and labels every handoff is easier to read, so this course uses that style:"}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-mermaid",children:`flowchart TB
  C1["CUSTOMER<br/>Fills in web form"] -->|"handoff"| C2["OFFICE (Kelly)<br/>Reads shared inbox next morning<br/>⏱ wait ~16h"]
  C2 --> C3["OFFICE (Kelly)<br/>Types enquiry into job sheet<br/>⏱ 5 min · ✍️ retyped"]
  C3 -->|"handoff"| C4["OWNER (Dean)<br/>Site visit<br/>⏱ 60 min"]
  C4 --> C5["OWNER (Dean)<br/>Writes quote on Sunday<br/>⏱ 70 min · wait ~4 days"]
  C5 -->|"handoff"| C6["CUSTOMER<br/>Receives quote on day 6"]
  classDef cust fill:#fef3c7,stroke:#b45309,color:#1e293b
  classDef office fill:#dbeafe,stroke:#1d4ed8,color:#1e293b
  classDef owner fill:#dcfce7,stroke:#15803d,color:#1e293b
  class C1,C6 cust
  class C2,C3 office
  class C4,C5 owner
`})}),`
`,e.jsx(s.h3,{children:"How to build the map"}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"1. Pick one workflow"}),` with a clear start and end: "enquiry received → quote sent", or "job complete → paid". Don't try to map the whole business at once.`]}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"2. List the steps"})," from your discovery notes, in order, using a verb for each: ",e.jsx(s.em,{children:"receive, read, type, call, visit, write, send, chase"}),"."]}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"3. Assign each step to a lane:"})," a person (owner, office, site team), the customer, or a system (website, Xero)."]}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"4. Add the numbers"})," to each step. These are the measurements that turn a drawing into a business case:"]}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"Measure"}),e.jsx(s.th,{children:"Question to ask"}),e.jsx(s.th,{children:"Example"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Touch time"})}),e.jsx(s.td,{children:"How long does someone actively work on it?"}),e.jsx(s.td,{children:"70 minutes writing a quote"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Wait time"})}),e.jsx(s.td,{children:"How long does it sit before the next step?"}),e.jsx(s.td,{children:"4 days until Sunday"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Volume"})}),e.jsx(s.td,{children:"How often per week or month?"}),e.jsx(s.td,{children:"8 quotes a week"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Who"})}),e.jsx(s.td,{children:"Whose time is it? (Rates differ)"}),e.jsx(s.td,{children:"Owner at £50/hour"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Error rate"})}),e.jsx(s.td,{children:"How often does it go wrong?"}),e.jsx(s.td,{children:"1 in 10 quotes needs re-issuing"})]})]})]}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"5. Mark the problems"})," with simple symbols:"]}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"⏱ long wait:"})," work sitting idle"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"✍️ retyping:"})," the same data entered twice"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"🔁 back-and-forth:"})," clarifying, chasing, correcting"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"👤 single point of failure:"})," only one person knows how"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"❗ errors:"})," mistakes that cause rework or cost"]}),`
`]}),`
`,e.jsx(n,{type:"tip",children:e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Wait time usually dwarfs touch time."})," In the example, the quote takes 70 minutes of work but 6 days to reach the customer. Customers feel the wait, not the work. Many of the best automations don't make tasks faster; they remove the waiting between them."]})}),`
`,e.jsx(s.h3,{children:'"As is" and "to be"'}),`
`,e.jsxs(s.p,{children:["Draw the ",e.jsx(s.strong,{children:"as-is"})," map (how it works today) first, with the client. Then, in your report, draw the ",e.jsx(s.strong,{children:"to-be"}),' map: the same workflow with your proposed changes. Putting them side by side is one of the most persuasive things in a proposal: "6 days becomes 1 day; 3 handoffs become 1."']}),`
`,e.jsx(s.p,{children:"Don't redesign during the meeting. Capture reality first, including the awkward workarounds. Owners are often slightly embarrassed by them, so be matter-of-fact: every business has them."}),`
`,e.jsx(s.h3,{children:"Mapping on paper, whiteboard or screen"}),`
`,e.jsx(s.p,{children:"In the meeting, use sticky notes on a table or a whiteboard. It's fast, and the client can move things around and correct you. Afterwards, redraw it neatly. Tools like draw.io, Miro, Lucidchart, Microsoft Visio or even PowerPoint work. AI assistants can also turn your notes into a Mermaid diagram (the format used in this course), which renders as a flowchart."}),`
`,e.jsx(n,{type:"trades",children:e.jsx(s.p,{children:`Do the mapping on the client's kitchen table or site-office whiteboard with sticky notes. Trades owners engage far more with something physical they can point at and say "no, that bit's wrong, Kelly does that" than with a diagram on your laptop.`})}),`
`,e.jsx(s.h3,{children:"Totalling up the cost of a workflow"}),`
`,e.jsxs(s.p,{children:["Once the map has numbers, total it. For each step: ",e.jsx(s.strong,{children:"touch time × volume × hourly cost"}),". Add the cost of errors and lost work where you can estimate them."]}),`
`,e.jsx(s.p,{children:e.jsx(s.em,{children:"Illustrative example for the map above (8 quotes a week, 46 working weeks):"})}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsx(s.li,{children:"Typing enquiries: 5 min × 10 enquiries × 46 weeks ≈ 38 hours a year of office time"}),`
`,e.jsx(s.li,{children:"Writing quotes: 70 min × 8 × 46 ≈ 430 hours a year of the owner's time, mostly evenings and weekends"}),`
`,e.jsx(s.li,{children:"Slow quotes: if 1 in 10 quotes is lost because a faster competitor got there first, and an average job is worth £6,000 at a 20% margin, that's significant lost profit"}),`
`]}),`
`,e.jsx(s.p,{children:"You'll turn these into a full ROI case in Module 10."}),`
`,e.jsx(s.h2,{children:"Worked example: Chen Kitchens"}),`
`,e.jsx(s.p,{children:e.jsx(s.em,{children:"Fictional business; figures are an illustrative example."})}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Chen Kitchens"}),' in Manchester (five staff) designs and fits kitchens. The consultant mapped "design visit → signed order" with the owner, Lily Chen, and her office manager on a whiteboard.']}),`
`,e.jsx(s.p,{children:e.jsx(s.strong,{children:"The as-is map revealed:"})}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:["11 steps across 4 lanes (customer, Lily, office, supplier portal), with ",e.jsx(s.strong,{children:"6 handoffs"})]}),`
`,e.jsxs(s.li,{children:["the customer's measurements written on paper at the visit, typed into the design software, then retyped into the supplier portal (",e.jsx(s.strong,{children:"✍️ twice"}),")"]}),`
`,e.jsxs(s.li,{children:["the design proposal emailed as a PDF, then ",e.jsx(s.strong,{children:"🔁 three rounds"})," of changes on average, each taking about 4 days"]}),`
`,e.jsxs(s.li,{children:["only Lily could price a design (",e.jsx(s.strong,{children:"👤 single point of failure"}),")"]}),`
`,e.jsxs(s.li,{children:["total elapsed time from visit to signed order: ",e.jsx(s.strong,{children:"about 3 weeks"}),"; Lily's touch time about ",e.jsx(s.strong,{children:"5 hours"})," per order"]}),`
`]}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"What the map led to:"})," a voice-note-and-photo capture at the visit (feeding the design brief), a standard change-request form to cut back-and-forth, and a pricing sheet the office manager could use for standard ranges. AI was used in two places; the other fixes were simply process changes."]}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Outcome (illustrative):"})," visit-to-order time fell to about 10 days, and Lily's time per order to about 3 hours. With about 6 orders a month, that's roughly 12 hours a month back."]}),`
`,e.jsx(s.h2,{children:"Tools"}),`
`,e.jsx(n,{type:"changes",title:"Changes fast: checked 3 December 2026",children:e.jsx(s.p,{children:'Diagramming tools add AI features regularly ("generate a diagram from text"). Free-plan limits on boards and diagrams vary.'})}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"Tool"}),e.jsx(s.th,{children:"Use for"}),e.jsx(s.th,{children:"Approximate UK cost 🔄"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Sticky notes and a whiteboard"})}),e.jsx(s.td,{children:"Mapping live with the client"}),e.jsx(s.td,{children:"A few pounds"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"draw.io (diagrams.net)"})}),e.jsx(s.td,{children:"Neat swimlane diagrams; works in the browser"}),e.jsx(s.td,{children:"Free"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Miro or Lucidchart"})}),e.jsx(s.td,{children:"Online whiteboards and swimlane templates"}),e.jsx(s.td,{children:"Free tiers; paid about £8–£12/user/month"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Microsoft Visio or PowerPoint"})}),e.jsx(s.td,{children:"Diagrams for Microsoft 365 clients"}),e.jsx(s.td,{children:"Visio Plan 1 about £4–£5/user/month; PowerPoint included in Microsoft 365"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"AI assistant + Mermaid"})}),e.jsx(s.td,{children:"Turning notes into a flowchart quickly"}),e.jsx(s.td,{children:"Included in assistant plans"})]})]})]}),`
`,e.jsx(s.h2,{children:"Hands-on exercise"}),`
`,e.jsxs(i,{minutes:15,title:"Map a real workflow with numbers",children:[e.jsxs(s.ol,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Choose a workflow (1 minute)"}),' you know well, from your own work or a business on your prospect list. "Enquiry → quote sent" or "job complete → paid" are ideal.']}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"List the steps (4 minutes)"})," with a verb each, the lane (who), touch time, wait time and weekly volume."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Mark the problems (3 minutes)"})," with ⏱ ✍️ 🔁 👤 ❗."]}),`
`,e.jsx(s.li,{children:e.jsx(s.strong,{children:"Draw it with AI (5 minutes):"})}),`
`]}),e.jsx(o,{text:"Turn this workflow into a Mermaid flowchart (flowchart TB) with one subgraph per lane. Put each step in its lane, connect them in order, and include the touch time and wait time in each box on a second line. Keep labels short. Steps: [paste your list]"}),e.jsxs(s.p,{children:[`Paste the result into mermaid.live (free) to see the diagram.
5. `,e.jsx(s.strong,{children:"Total it (2 minutes):"})," touch time × volume × hourly cost for the year, plus the total elapsed time from start to finish."]}),e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Expected result:"})," a swimlane diagram with 6–12 steps in 3–4 lanes, the handoffs visible as arrows crossing lanes, at least two problem markers, and two headline numbers: hours per year of touch time, and the total elapsed time. Usually the elapsed time is several times the touch time. Highlight that."]})]}),`
`,e.jsx(s.h2,{children:"Common mistakes"}),`
`,e.jsxs(s.ol,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Mapping the whole business at once."})," Map one workflow with a clear start and end."]}),`
`,e.jsxs(s.li,{children:[e.jsxs(s.strong,{children:["Mapping how it ",e.jsx(s.em,{children:"should"})," work."]})," Capture what actually happens, workarounds included."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"No numbers."})," A map without times and volumes is a drawing, not a business case."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Ignoring wait time."})," The delay between steps is often the biggest problem, and the customer feels it most."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Redesigning in the meeting."})," Capture the as-is first; propose the to-be in the report."]}),`
`]}),`
`,e.jsx(s.h2,{children:"Key takeaways"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:["A ",e.jsx(s.strong,{children:"swimlane map"})," shows each step in the lane of whoever does it; arrows crossing lanes are ",e.jsx(s.strong,{children:"handoffs"}),"."]}),`
`,e.jsxs(s.li,{children:["Record ",e.jsx(s.strong,{children:"touch time, wait time, volume, who and error rate"})," for every step."]}),`
`,e.jsxs(s.li,{children:["Mark ",e.jsx(s.strong,{children:"waits, retyping, back-and-forth, single points of failure and errors"}),": that's where the opportunities are."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Wait time usually dwarfs touch time"}),", and removing waits is often the biggest win."]}),`
`,e.jsxs(s.li,{children:["Show ",e.jsx(s.strong,{children:"as-is next to to-be"})," in the report; it's one of the most persuasive things you can present."]}),`
`]})]})}function c(t={}){const{wrapper:s}={...h(),...t.components};return s?e.jsx(s,{...t,children:e.jsx(a,{...t})}):a(t)}function r(t,s){throw new Error("Expected component `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{c as default,d as frontmatter};
