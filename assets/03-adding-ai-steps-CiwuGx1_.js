import{s as l,j as e}from"./index-C5YhD3k8.js";const h={title:"Adding AI steps into automations (summarise, classify, draft)",module:4,lesson:"4.3",minutes:10,objectives:["Add an AI step to an automation and map its output into later steps","Write AI-step prompts that produce reliable, structured output","Choose between built-in AI steps and connecting your own AI provider","Estimate the running cost of AI steps"],lastChecked:"2026-12-03",quiz:"l04-03"};function a(t){const n={code:"code",em:"em",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...l(),...t.components},{Callout:s,Exercise:o,PromptBox:r}=n;return s||i("Callout"),o||i("Exercise"),r||i("PromptBox"),e.jsxs(e.Fragment,{children:[e.jsx(n.h2,{children:"Why this matters"}),`
`,e.jsxs(n.p,{children:["A plain automation moves information around. An automation with an ",e.jsx(n.strong,{children:"AI step"})," can ",e.jsx(n.em,{children:"understand"})," it: read a messy email and work out what it's about, pull the details out of a delivery note, or draft a reply in the owner's tone. That's what turns a handy shortcut into something that saves hours, and it's the core of what clients will pay you for."]}),`
`,e.jsx(n.h2,{children:"Core explanation"}),`
`,e.jsx(n.h3,{children:"Where the AI step sits"}),`
`,e.jsx(n.p,{children:"An AI step is just another action. It takes data from earlier steps, runs a prompt (the patterns from lesson 3.3), and passes its answer to later steps."}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-mermaid",children:`flowchart TB
  T["TRIGGER<br/>New email in enquiries inbox"] --> AI1["AI STEP: classify<br/>NEW_ENQUIRY / EXISTING_JOB /<br/>SUPPLIER / SPAM / UNSURE"]
  AI1 --> F{"FILTER<br/>NEW_ENQUIRY only"}
  F --> AI2["AI STEP: extract<br/>name, phone, postcode, job type<br/>as JSON"]
  AI2 --> S["ACTION<br/>Add row to Enquiries sheet"]
  S --> AI3["AI STEP: draft reply<br/>in the firm's tone"]
  AI3 --> H["ACTION<br/>Send draft to owner<br/>for approval (lesson 4.4)"]
`})}),`
`,e.jsxs(n.p,{children:["Notice the pattern from lesson 3.3: several ",e.jsx(n.strong,{children:"small, focused AI steps"})," rather than one big one. Each is easier to test and fix."]}),`
`,e.jsx(n.h3,{children:"Two ways to add AI"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"1. Built-in AI steps"})," offered by the platform:"]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Zapier:"}),` "AI by Zapier" steps and Zapier Agents. They're simple to set up, and usage is counted within Zapier's own plans.`]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Make:"})," AI apps and modules, plus ",e.jsx(n.strong,{children:"Make AI Agents"})," (a new version launched in February 2026, in open beta), which can decide between several tools within a scenario."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Power Automate:"})," AI Builder and Copilot actions."]}),`
`]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"2. Connect your own AI provider"})," with an API key: the ",e.jsx(n.strong,{children:"OpenAI"}),", ",e.jsx(n.strong,{children:"Anthropic (Claude)"})," or ",e.jsx(n.strong,{children:"Google Gemini"})," modules in Make, Zapier or n8n. You pay the AI provider directly, per use. This gives more control over which model is used and how the data is handled, and it's often cheaper at volume."]}),`
`,e.jsx(s,{type:"tip",children:e.jsx(n.p,{children:"For your first client builds, the built-in options are fastest. Move to connecting the client's own AI provider account when volumes grow, when the client needs a specific provider for data reasons (Module 9), or when you want a particular model."})}),`
`,e.jsx(n.h3,{children:"Writing prompts for AI steps"}),`
`,e.jsxs(n.p,{children:["An AI step's prompt is a lesson 3.1 prompt with three extra rules, because ",e.jsx(n.strong,{children:"a machine reads the output, not a person"}),":"]}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Demand a fixed format."}),' For classification: "Reply with exactly one of these words: …". For extraction: "Return only valid JSON with these keys: …". Many AI modules offer a ',e.jsx(n.strong,{children:"structured output"}),' or "JSON" option. Use it when available.']}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Say what to do with missing or odd input:"}),` "If no phone number is given, use null"; "If the email isn't about building work, classify as UNSURE".`]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Insert the data clearly."})," Map the email body or form fields into a clearly marked section of the prompt:"]}),`
`]}),`
`,e.jsx(r,{text:`You classify emails for a small building firm. Reply with exactly one word from this list: NEW_ENQUIRY, EXISTING_JOB, SUPPLIER, ADMIN, SPAM, UNSURE. No other text.

Email subject: {{subject}}
Email from: {{from}}
Email body:
---
{{body}}
---`}),`
`,e.jsxs(n.p,{children:["The ",e.jsx(n.code,{children:"{{subject}}"}),", ",e.jsx(n.code,{children:"{{from}}"})," and ",e.jsx(n.code,{children:"{{body}}"})," markers show where you map data from the trigger step in the platform's editor."]}),`
`,e.jsx(n.h3,{children:"Settings that matter"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Model choice:"})," smaller, cheaper, faster models handle classification and simple extraction well. Use more capable models for drafting customer replies or reading complex documents."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Temperature"}),' (where offered): a "creativity" setting. Keep it ',e.jsx(n.strong,{children:"low"})," (around 0–0.3) for classification and extraction, so the same input gets the same answer, and moderate for drafting."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Maximum length:"})," cap the output so a confused model can't produce pages of text and costs."]}),`
`]}),`
`,e.jsx(n.h3,{children:"What it costs"}),`
`,e.jsxs(n.p,{children:["AI steps have two costs: the ",e.jsx(n.strong,{children:"platform usage"})," (tasks or credits for the step) and the ",e.jsx(n.strong,{children:"AI usage"})," (charged by tokens, lesson 1.2: roughly the amount of text in and out)."]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.em,{children:"Illustrative example:"})," 300 enquiries a month, each running classify + extract + draft. With a small model for classification and extraction and a mid-range model for drafting, AI provider usage is often ",e.jsx(n.strong,{children:"a few pounds a month"})," at this volume, because each email is short. Long documents, images and top-tier models cost more. Check current per-token prices and set a monthly ",e.jsx(n.strong,{children:"spending limit"})," in the AI provider's account (lesson 4.4)."]}),`
`,e.jsx(s,{type:"warning",children:e.jsx(n.p,{children:"Whatever you map into an AI step goes to the AI provider. Don't send more personal data than the task needs (data minimisation, lesson 9.1), and use providers and account settings that don't train on business data. Customer emails often contain addresses, phone numbers and sometimes health or financial details."})}),`
`,e.jsx(n.h2,{children:"Worked example: Shah Facilities Maintenance"}),`
`,e.jsx(n.p,{children:e.jsx(n.em,{children:"Fictional business; figures are an illustrative example."})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Shah Facilities Maintenance"}),' in Leicester services commercial clients and receives about 450 emails a month into a shared "jobs@" inbox. Operations manager Leanne spent about an hour every morning reading and sorting.']}),`
`,e.jsx(n.p,{children:e.jsx(n.strong,{children:"The build (in Make):"})}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Trigger:"})," new email in jobs@ (Microsoft 365)."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"AI classify"})," (small model, temperature 0): NEW_JOB / UPDATE / QUOTE_REQUEST / INVOICE / OTHER / UNSURE."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Router:"})," NEW_JOB → ",e.jsx(n.strong,{children:"AI extract"})," (site, contact, fault, priority as JSON) → new row in the jobs tracker, plus a Teams message to the scheduler. INVOICE → forward to accounts. UNSURE and OTHER → leave in the inbox for Leanne."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Log:"}),` every email's classification is written to a "Log" sheet, so Leanne can spot-check accuracy.`]}),`
`]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Testing:"}),' 50 past emails were run through first. 46 were classified correctly; the 4 errors were all UPDATE vs NEW_JOB, fixed by adding "If the email mentions an existing job number, it is UPDATE" to the prompt. Re-testing gave 49 out of 50.']}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Outcome (illustrative):"})," Leanne's morning sorting fell from about an hour to about 15 minutes (checking the UNSURE pile and spot-checking the log). AI usage came to roughly £3–£5 a month, plus a Make Core plan."]}),`
`,e.jsx(n.h2,{children:"Tools"}),`
`,e.jsx(s,{type:"changes",title:"Changes fast: checked 3 December 2026",children:e.jsx(n.p,{children:"AI features in automation platforms are changing monthly: Make's new AI Agents launched in February 2026 and are in open beta; Zapier's AI steps and Agents are evolving. AI provider per-token prices change often, usually downwards. Check current details."})}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Option"}),e.jsx(n.th,{children:"What it is"}),e.jsx(n.th,{children:"Approximate UK cost 🔄"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"AI by Zapier / Zapier Agents"})}),e.jsx(n.td,{children:"Built-in AI steps in Zaps"}),e.jsx(n.td,{children:"Counted in Zapier plan usage; limits vary by plan"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Make AI modules and Make AI Agents"})}),e.jsx(n.td,{children:"Built-in AI in scenarios"}),e.jsx(n.td,{children:"Credits per run; agents in open beta, pricing may change"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"OpenAI, Anthropic (Claude) or Google Gemini modules"})}),e.jsx(n.td,{children:"Your own AI provider account, connected by API key"}),e.jsx(n.td,{children:"Pay per use (per token); small-business text volumes often cost a few pounds a month"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Power Automate AI Builder / Copilot actions"})}),e.jsx(n.td,{children:"AI in Microsoft flows"}),e.jsx(n.td,{children:"Depends on Microsoft licences and credits"})]})]})]}),`
`,e.jsx(n.h2,{children:"Hands-on exercise"}),`
`,e.jsxs(o,{minutes:12,title:"Add an AI classify step to your first automation",children:[e.jsxs(n.ol,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Copy your lesson 4.2 automation"}),` (duplicate the Zap or scenario) and call it "(v2 with AI)". On Zapier's free plan, which only allows two steps, use Make for this exercise, or test the prompt directly in an AI assistant instead.`]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Insert an AI step"})," between the trigger and the email. Use the platform's built-in AI step, or an OpenAI, Claude or Gemini module if you have an API key. Prompt:"]}),`
`]}),e.jsx(r,{text:`Classify this building enquiry by urgency. Reply with exactly one word: URGENT (water, leak, roof, structural danger, no heating, security), SOON (wants work within a month), or ROUTINE. No other text.

Job type: {{job_type}}
Details: {{details}}`}),e.jsxs(n.ol,{start:"3",children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Map the output"}),' into the email subject: "[URGENT] New enquiry: [Name]".']}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Test with three responses:"})," a burst pipe, a kitchen in the spring, and something vague."]}),`
`]}),e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Expected result:"}),` three alert emails with URGENT, ROUTINE and (probably) SOON or ROUTINE in the subject, and only one word in each, with no extra sentences. If the AI adds extra text, tighten the "exactly one word, no other text" rule or use the module's structured-output option, then re-test. That's the core skill of AI steps: make the output predictable enough for the next step to use.`]})]}),`
`,e.jsx(n.h2,{children:"Common mistakes"}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"One giant AI step doing everything."})," Split it into classify, extract and draft. Smaller steps are more reliable."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Free-text output feeding a machine step."})," Demand exact words or JSON, and use structured-output options."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"High temperature for classification."})," The same email should get the same label every time; keep it low."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Sending unnecessary personal data to the AI."})," Map only the fields the step needs."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"No spending limit."})," Set a monthly cap with the AI provider before going live."]}),`
`]}),`
`,e.jsx(n.h2,{children:"Key takeaways"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["An ",e.jsx(n.strong,{children:"AI step"})," is just another action: data in, prompt, answer out, mapped into the next step."]}),`
`,e.jsxs(n.li,{children:["Use ",e.jsx(n.strong,{children:"small, focused AI steps"})," (classify, extract, draft), each with a ",e.jsx(n.strong,{children:"fixed output format"}),"."]}),`
`,e.jsxs(n.li,{children:["Choose ",e.jsx(n.strong,{children:"built-in AI"})," for speed, or ",e.jsx(n.strong,{children:"your own AI provider"})," for control and cost at volume."]}),`
`,e.jsxs(n.li,{children:["Keep ",e.jsx(n.strong,{children:"temperature low"})," for classification and extraction, and choose cheaper models where they're good enough."]}),`
`,e.jsxs(n.li,{children:["Map only the data needed, use non-training business settings, and ",e.jsx(n.strong,{children:"cap spending"}),"."]}),`
`]})]})}function c(t={}){const{wrapper:n}={...l(),...t.components};return n?e.jsx(n,{...t,children:e.jsx(a,{...t})}):a(t)}function i(t,n){throw new Error("Expected component `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{c as default,h as frontmatter};
