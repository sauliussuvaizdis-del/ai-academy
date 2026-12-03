import{s as c,j as e}from"./index-C5YhD3k8.js";const d={title:"Quote drafting assistant from site notes or voice memos",module:8,lesson:"8.2",minutes:10,objectives:["Build a quote assistant that turns voice memos or site notes into a structured draft scope and quote","Keep pricing tied to the client's own price list, with clear [CHECK] markers","Test accuracy against real past quotes","Hand over a tool the owner can use from their phone"],lastChecked:"2026-12-03",quiz:"l08-02"};function l(s){const t={code:"code",em:"em",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...c(),...s.components},{Callout:i,Checklist:r,Exercise:o,PromptBox:a}=t;return i||n("Callout"),r||n("Checklist"),o||n("Exercise"),a||n("PromptBox"),e.jsxs(e.Fragment,{children:[e.jsx(t.h2,{children:"Why this matters"}),`
`,e.jsx(t.p,{children:"Quotes are where trades owners lose their evenings and, often, the job. A quote that arrives in one day instead of six looks more professional and is more likely to be accepted. This build gives the owner a quick, consistent first draft in their own wording, while keeping every price under their control."}),`
`,e.jsx(t.h2,{children:"Core explanation"}),`
`,e.jsx(t.h3,{children:"Two ways to build it"}),`
`,e.jsxs(t.p,{children:[e.jsx(t.strong,{children:"Option A: Assistant only (simplest, about 3–5 hours)."})," A Claude Project or custom GPT loaded with the firm's price list, scope templates, standard inclusions and exclusions, and three good past quotes. The owner records a voice memo or pastes notes into the app on their phone and gets a structured draft back."]}),`
`,e.jsxs(t.p,{children:[e.jsx(t.strong,{children:"Option B: Automated pipeline (about 8–12 hours)."})," The owner records a voice memo or fills a short site-visit form on their phone. An automation transcribes it, drafts the scope and line items, looks up prices from the price-list sheet, and creates a draft quote document (Google Doc or a draft quote in the job-management app) for review."]}),`
`,e.jsx(t.p,{children:"Start with Option A. Move to B when the firm quotes often enough to justify it (roughly 15+ quotes a month)."}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-mermaid",children:`flowchart TB
  A["Site visit:<br/>voice memo or notes,<br/>photos, measurements"] --> B["Transcribe<br/>(phone app or<br/>speech-to-text step)"]
  B --> C["AI: structured scope<br/>stage by stage,<br/>with [CHECK] markers"]
  C --> D["Prices looked up from<br/>the firm's own price list"]
  D --> E["Draft quote doc:<br/>scope, prices, inclusions,<br/>exclusions, terms"]
  E --> F["Owner checks every<br/>price and [CHECK] item"]
  F --> G["Sent to customer;<br/>follow-up scheduled<br/>(lesson 8.3)"]
`})}),`
`,e.jsx(t.h3,{children:"The rules that make it safe"}),`
`,e.jsxs(t.ol,{children:[`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Prices only come from the price list."})," If an item isn't on the list, the AI writes ",e.jsx(t.code,{children:"[PRICE NEEDED]"}),", never a guess."]}),`
`,e.jsxs(t.li,{children:[e.jsxs(t.strong,{children:["Anything uncertain is marked ",e.jsx(t.code,{children:"[CHECK]"})]}),": measurements that weren't stated, access, structural assumptions, materials not specified."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Standard exclusions are always included"})," from the firm's own list (e.g. decoration, skip permits, unforeseen structural works)."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"The owner reviews every quote."})," The assistant drafts; the owner is the estimator."]}),`
`]}),`
`,e.jsx(i,{type:"trades",children:e.jsx(t.p,{children:"Ask the owner for their three best past quotes, one small, one medium, one large, and use them as examples. The assistant will copy their structure and wording, which makes the drafts feel like theirs from day one."})}),`
`,e.jsx(t.h3,{children:"The core prompt (Option A system instructions)"}),`
`,e.jsx(a,{text:"You draft quotes for [Firm], a [trade] business. Use the attached price list, scope templates, standard inclusions/exclusions and example quotes. From the site notes or voice memo transcript, produce: 1) a short summary of the job, 2) a scope of works grouped by stage, in the firm's wording, 3) a line-item table using ONLY prices from the price list; where an item isn't on the list write [PRICE NEEDED], 4) assumptions, each marked [CHECK], 5) the firm's standard exclusions plus any job-specific ones, 6) a short, friendly cover note. Never invent prices, measurements or materials. Use UK spelling and £. Prices exclude VAT unless the price list says otherwise."}),`
`,e.jsx(t.h3,{children:"Build checklist (Option A)"}),`
`,e.jsx(r,{id:"l8-2-build",title:"Quote assistant build steps (Option A)",items:["Collect the price list and check it's current, dated and owned by one person","Collect scope templates, standard inclusions and exclusions, payment terms","Collect three good past quotes (small, medium, large)","Create a Claude Project or custom GPT on the client's business account","Upload the files and paste the system instructions","Install the app on the owner's phone and show them voice input","Run the test plan with three past jobs","Adjust the instructions based on test results","Write the handover note, including how to update the price list"]}),`
`,e.jsx(t.h3,{children:"Test plan"}),`
`,e.jsx(t.p,{children:"Use three past jobs where you have both the site notes and the final quote that was actually sent."}),`
`,e.jsxs(t.table,{children:[e.jsx(t.thead,{children:e.jsxs(t.tr,{children:[e.jsx(t.th,{children:"Check"}),e.jsx(t.th,{children:"Pass if"})]})}),e.jsxs(t.tbody,{children:[e.jsxs(t.tr,{children:[e.jsx(t.td,{children:"Scope coverage"}),e.jsx(t.td,{children:"Every item in the real quote appears in the draft, or is flagged [CHECK]"})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:"Prices"}),e.jsx(t.td,{children:"Every price matches the price list; unknown items show [PRICE NEEDED]"})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:"No inventions"}),e.jsx(t.td,{children:"No materials, measurements or works appear that weren't in the notes"})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:"Exclusions"}),e.jsx(t.td,{children:"Standard exclusions are present"})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:"Owner's verdict"}),e.jsx(t.td,{children:"The owner says the draft would take under 15 minutes to finish"})]})]})]}),`
`,e.jsx(t.h3,{children:"Cost estimate"}),`
`,e.jsx(t.p,{children:e.jsx(t.em,{children:"Illustrative example."})}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Option A:"})," one business AI assistant seat, about £20–£25 a month. Build fee: about £350–£600."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Option B:"})," add Make (about £9–£12 a month) and speech-to-text and AI API usage (usually under £5 a month at 20 quotes). Build fee: about £900–£1,500."]}),`
`]}),`
`,e.jsx(t.h3,{children:"Handover note"}),`
`,e.jsx(t.p,{children:'Cover: how to record a good voice memo (walk the job in order, say measurements out loud, say "check" when unsure); how to review the [CHECK] and [PRICE NEEDED] markers; how to update the price list (and the date on it); and that every quote must be checked before sending.'}),`
`,e.jsx(t.h2,{children:"Worked example: Lowe & Sons Kitchens"}),`
`,e.jsx(t.p,{children:e.jsx(t.em,{children:"Fictional business; all figures are an illustrative example."})}),`
`,e.jsxs(t.p,{children:["You met ",e.jsx(t.strong,{children:"Lowe & Sons"})," in lesson 6.2. After tidying their price list, the consultant built Option A in a Claude Project on their Team plan. Gary Lowe records a five-minute voice memo walking round each kitchen, then pastes the transcript in."]}),`
`,e.jsx(t.p,{children:'In testing, the assistant priced "worktop upstand" from the general worktop price. The price list was updated with a separate upstand item, and the instructions were tightened: "match items exactly; if no exact match, write [PRICE NEEDED]".'}),`
`,e.jsxs(t.p,{children:[e.jsx(t.strong,{children:"Outcome (illustrative):"})," time per quote fell from about 90 to 30 minutes; average turnaround from 6 days to 2. Gary now sends quotes from the van before leaving the next job."]}),`
`,e.jsx(t.h2,{children:"Tools"}),`
`,e.jsx(i,{type:"changes",title:"Changes fast: checked 3 December 2026",children:e.jsx(t.p,{children:"Plan names and file limits for Claude Projects and custom GPTs change often. Custom GPT creation may require a business-tier ChatGPT plan. Check the current plan details."})}),`
`,e.jsxs(t.table,{children:[e.jsx(t.thead,{children:e.jsxs(t.tr,{children:[e.jsx(t.th,{children:"Tool"}),e.jsx(t.th,{children:"Role"}),e.jsx(t.th,{children:"Approximate UK cost 🔄"})]})}),e.jsxs(t.tbody,{children:[e.jsxs(t.tr,{children:[e.jsxs(t.td,{children:[e.jsx(t.strong,{children:"Claude Projects"})," or ",e.jsx(t.strong,{children:"custom GPTs"})," or ",e.jsx(t.strong,{children:"Gemini"})]}),e.jsx(t.td,{children:"Option A assistant"}),e.jsx(t.td,{children:"About £20–£25 per user per month on business plans"})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"Phone voice recorder or the assistant's voice input"})}),e.jsx(t.td,{children:"Captures site notes"}),e.jsx(t.td,{children:"Free"})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"Make + speech-to-text API"})}),e.jsx(t.td,{children:"Option B pipeline"}),e.jsx(t.td,{children:"Make about £9–£12/month; transcription a few pence per memo"})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"Google Docs or the job-management app"})}),e.jsx(t.td,{children:"The draft quote document"}),e.jsx(t.td,{children:"Usually existing subscriptions"})]})]})]}),`
`,e.jsx(t.h2,{children:"Hands-on exercise"}),`
`,e.jsxs(o,{minutes:20,title:"Build Option A and test it on a real-looking job",children:[e.jsxs(t.ol,{children:[`
`,e.jsx(t.li,{children:"Create a simple price list (15–20 items) for a fictional bathroom fitter, with a date at the top."}),`
`,e.jsx(t.li,{children:"Write standard inclusions and exclusions, and one example quote."}),`
`,e.jsx(t.li,{children:"Set up a Claude Project or custom GPT with the instructions above."}),`
`,e.jsx(t.li,{children:"Record (or type) site notes for a fictional bathroom refit, including one item that isn't on the price list and one unclear measurement."}),`
`]}),e.jsxs(t.p,{children:[e.jsx(t.strong,{children:"Expected result:"})," a draft quote with a scope by stage, prices matching your list, ",e.jsx(t.code,{children:"[PRICE NEEDED]"})," against the missing item, ",e.jsx(t.code,{children:"[CHECK]"})," against the unclear measurement, the standard exclusions, and a short cover note. If anything was invented, tighten the instructions and test again."]})]}),`
`,e.jsx(t.h2,{children:"Common mistakes"}),`
`,e.jsxs(t.ol,{children:[`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Letting the AI estimate prices."})," Prices come only from the price list."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"An out-of-date price list."})," The assistant is only as good as the data; date it and give it an owner."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Skipping [CHECK] markers."})," Uncertainty must be visible, not smoothed over."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Building Option B too early."})," Start with the assistant; automate when volume justifies it."]}),`
`]}),`
`,e.jsx(t.h2,{children:"Key takeaways"}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsxs(t.li,{children:["The quote assistant turns ",e.jsx(t.strong,{children:"site notes into a structured draft"})," in the firm's own wording."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Prices only from the price list"}),"; unknowns become ",e.jsx(t.code,{children:"[PRICE NEEDED]"}),", uncertainties ",e.jsx(t.code,{children:"[CHECK]"}),"."]}),`
`,e.jsxs(t.li,{children:["Start with an ",e.jsx(t.strong,{children:"assistant (Option A)"}),", then automate (Option B) when volume justifies it."]}),`
`,e.jsxs(t.li,{children:["Test against ",e.jsx(t.strong,{children:"real past quotes"})," and get the owner's verdict on time to finish."]}),`
`]})]})}function u(s={}){const{wrapper:t}={...c(),...s.components};return t?e.jsx(t,{...s,children:e.jsx(l,{...s})}):l(s)}function n(s,t){throw new Error("Expected component `"+s+"` to be defined: you likely forgot to import, pass, or provide it.")}export{u as default,d as frontmatter};
