import{s as a,j as e}from"./index-C5YhD3k8.js";const c={title:"Calculating ROI and payback",module:10,lesson:"10.2",minutes:10,objectives:["Calculate annual benefit, first-year net gain, ROI and payback for a build","Use the ROI calculator with a client's baseline figures","Present cautious, realistic and optimistic scenarios honestly"],lastChecked:"2026-12-03",quiz:"l10-02"};function l(n){const s={a:"a",code:"code",em:"em",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...a(),...n.components},{Callout:t,Exercise:r,ROICalculator:o}=s;return t||i("Callout"),r||i("Exercise"),o||i("ROICalculator"),e.jsxs(e.Fragment,{children:[e.jsx(s.h2,{children:"Why this matters"}),`
`,e.jsx(s.p,{children:'Owners buy outcomes in pounds. A clear payback period ("this pays for itself in about three months") turns a vague "AI project" into a sensible business decision. Getting the maths right, and keeping it cautious, is what makes your case believable.'}),`
`,e.jsx(s.h2,{children:"Core explanation"}),`
`,e.jsx(s.h3,{children:"The formulas"}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Annual benefit"})," = (hours saved per week × hourly cost × working weeks per year) + (extra profit per month × 12)"]}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Annual tool costs"})," = monthly subscriptions × 12"]}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"First-year net gain"})," = annual benefit − annual tool costs − one-off build cost"]}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"ROI (year one)"})," = first-year net gain ÷ (build cost + annual tool costs) × 100%"]}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Payback period (months)"})," = build cost ÷ (monthly benefit − monthly tool costs)"]}),`
`,e.jsx(s.p,{children:"Think of payback like the payback on a solar installation: how many months of savings until the upfront cost is covered."}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-mermaid",children:`flowchart TB
  A["Baseline:<br/>hours, hourly cost,<br/>missed profit"] --> B["Expected improvement<br/>(cautious %)"]
  B --> C["Annual benefit"]
  C --> D["Minus tool costs<br/>and build cost"]
  D --> E["First-year net gain<br/>ROI %, payback months"]
`})}),`
`,e.jsx(s.h3,{children:"Worked calculation"}),`
`,e.jsxs(s.p,{children:["Using the Daniels Plumbing baseline from ",e.jsx(s.a,{href:"/lesson/10-1",children:"lesson 10.1"})," (illustrative):"]}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Time:"})," Kerry spends 7 hours a month replying. The new system cuts that to about 2 hours: about ",e.jsx(s.strong,{children:"1.2 hours saved a week"}),". Kerry's time is worth ",e.jsx(s.strong,{children:"£45/hour"}),". Over 46 weeks: 1.2 × £45 × 46 = ",e.jsx(s.strong,{children:"£2,484"}),"."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Extra profit:"})," faster replies are expected to win ",e.jsx(s.strong,{children:"one extra job a month"})," (cautious) at ",e.jsx(s.strong,{children:"£320"})," profit: £320 × 12 = ",e.jsx(s.strong,{children:"£3,840"}),"."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Annual benefit:"})," £2,484 + £3,840 = ",e.jsx(s.strong,{children:"£6,324"}),"."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Costs:"})," build £750; tools £15/month (£180/year)."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"First-year net gain:"})," £6,324 − £180 − £750 = ",e.jsx(s.strong,{children:"£5,394"}),"."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"ROI:"})," £5,394 ÷ (£750 + £180) = ",e.jsx(s.strong,{children:"580%"}),"."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Payback:"})," £750 ÷ (£527 − £15) = about ",e.jsx(s.strong,{children:"1.5 months"}),"."]}),`
`]}),`
`,e.jsx(s.p,{children:"Try it yourself in the calculator below, already filled in with these figures:"}),`
`,e.jsx(o,{initial:{hoursSavedPerWeek:1.2,hourlyCost:45,weeksPerYear:46,extraRevenuePerMonth:320,toolCostPerMonth:15,buildCost:750}}),`
`,e.jsx(s.h3,{children:"Three scenarios, not one number"}),`
`,e.jsx(s.p,{children:"Show the owner a range so they can see you're not overselling:"}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"Scenario"}),e.jsx(s.th,{children:"Hours saved/week"}),e.jsx(s.th,{children:"Extra jobs/month"}),e.jsx(s.th,{children:"Payback (illustrative)"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Cautious"})}),e.jsx(s.td,{children:"0.8"}),e.jsx(s.td,{children:"0"}),e.jsx(s.td,{children:"about 6 months"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Realistic"})}),e.jsx(s.td,{children:"1.2"}),e.jsx(s.td,{children:"1"}),e.jsx(s.td,{children:"about 1.5 months"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Optimistic"})}),e.jsx(s.td,{children:"1.5"}),e.jsx(s.td,{children:"2"}),e.jsx(s.td,{children:"under 1 month"})]})]})]}),`
`,e.jsxs(s.p,{children:["Lead with the ",e.jsx(s.strong,{children:"cautious"})," case. If even that pays back within a year, the decision is easy. If only the optimistic case works, the project probably isn't worth doing."]}),`
`,e.jsx(t,{type:"warning",children:e.jsx(s.p,{children:`Time saved isn't cash saved unless the time is used for something valuable (more jobs, fewer paid overtime hours, the owner's evenings). Say what the time will be used for. "Kerry gets 5 hours a month back, which she'll use for site visits" is more convincing than a number on its own.`})}),`
`,e.jsx(s.h3,{children:"Don't forget the soft benefits"}),`
`,e.jsxs(s.p,{children:["Some benefits are real but hard to price: fewer evenings on admin, a more professional image, less stress, fewer errors annoying customers, better reviews. List them separately, ",e.jsx(s.strong,{children:"without"})," putting pounds on them. They often decide the sale emotionally once the numbers have made it rational."]}),`
`,e.jsx(s.h2,{children:"Worked example: Okoro Roofing (business case)"}),`
`,e.jsx(s.p,{children:e.jsx(s.em,{children:"Fictional business; all figures are an illustrative example."})}),`
`,e.jsxs(s.p,{children:["For ",e.jsx(s.strong,{children:"Okoro Roofing"})," (lesson 7.1), the realistic case was: 5 hours a week of Femi's time at £50 (£11,500 a year over 46 weeks) plus 2 extra jobs a month at £450 profit (£10,800 a year). Total benefit £22,300; costs £1,595 build plus £125 × 12 retainer plus about £60 a month tools (£2,220 a year). First-year net gain about ",e.jsx(s.strong,{children:"£18,485"}),"; payback under one month in the realistic case and about five and a half months in the cautious case (time savings only, at half the hours)."]}),`
`,e.jsx(s.p,{children:"Femi said the cautious case alone was enough for him to go ahead."}),`
`,e.jsx(s.h2,{children:"Tools"}),`
`,e.jsx(t,{type:"changes",title:"Changes fast: checked 3 December 2026",children:e.jsx(s.p,{children:"The calculator uses whatever tool costs you enter. Always use current prices from the providers' pricing pages for the client's plan."})}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"Tool"}),e.jsx(s.th,{children:"What it's for"}),e.jsx(s.th,{children:"Cost 🔄"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsxs(s.td,{children:[e.jsx(s.strong,{children:"This course's ROI calculator"})," (on the ",e.jsx(s.a,{href:"/tools",children:"Tools page"}),")"]}),e.jsx(s.td,{children:"Payback and ROI in client meetings"}),e.jsx(s.td,{children:"Free"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Google Sheets or Excel"})}),e.jsx(s.td,{children:"Scenario tables for proposals"}),e.jsx(s.td,{children:"Existing"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Current tool pricing pages"})}),e.jsx(s.td,{children:"Accurate monthly costs"}),e.jsx(s.td,{children:"Free"})]})]})]}),`
`,e.jsx(s.h2,{children:"Hands-on exercise"}),`
`,e.jsxs(r,{minutes:15,title:"Build a three-scenario business case",children:[e.jsx(s.p,{children:"Using your baseline from lesson 10.1's exercise, calculate cautious, realistic and optimistic scenarios in the ROI calculator. Record the annual benefit, first-year net gain, ROI and payback for each, and write one sentence on what the saved time will be used for."}),e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Expected result:"})," a three-row table with all four figures for each scenario, where the cautious case still shows payback within 12 months (if it doesn't, note that the project may not be worth recommending), plus a sentence about how the time will be used and a short list of soft benefits without pound values."]})]}),`
`,e.jsx(s.h2,{children:"Common mistakes"}),`
`,e.jsxs(s.ol,{children:[`
`,e.jsx(s.li,{children:e.jsx(s.strong,{children:"Only showing the optimistic case."})}),`
`,e.jsx(s.li,{children:e.jsx(s.strong,{children:"Counting turnover instead of profit."})}),`
`,e.jsx(s.li,{children:e.jsx(s.strong,{children:"Forgetting ongoing tool and retainer costs."})}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Treating time saved as cash"})," without saying how it'll be used."]}),`
`,e.jsx(s.li,{children:e.jsx(s.strong,{children:"Putting pound values on soft benefits."})}),`
`]}),`
`,e.jsx(s.h2,{children:"Key takeaways"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:["Payback = ",e.jsx(s.strong,{children:"build cost ÷ (monthly benefit − monthly running costs)"}),"."]}),`
`,e.jsxs(s.li,{children:["Include ",e.jsx(s.strong,{children:"time and extra profit"}),", minus ",e.jsx(s.strong,{children:"tools, retainer and build costs"}),"."]}),`
`,e.jsxs(s.li,{children:["Show ",e.jsx(s.strong,{children:"cautious, realistic and optimistic"})," cases, and lead with cautious."]}),`
`,e.jsxs(s.li,{children:["List ",e.jsx(s.strong,{children:"soft benefits"})," separately, without pound values."]}),`
`]})]})}function d(n={}){const{wrapper:s}={...a(),...n.components};return s?e.jsx(s,{...n,children:e.jsx(l,{...n})}):l(n)}function i(n,s){throw new Error("Expected component `"+n+"` to be defined: you likely forgot to import, pass, or provide it.")}export{d as default,c as frontmatter};
