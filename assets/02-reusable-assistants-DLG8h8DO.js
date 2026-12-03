import{s as a,j as e}from"./index-C5YhD3k8.js";const c={title:"Reusable assistants: system prompts, Claude Projects, custom GPTs and knowledge files",module:3,lesson:"3.2",minutes:12,objectives:["Explain what system prompts and knowledge files are, and why they make AI consistent","Compare Projects (ChatGPT and Claude), custom GPTs and Gemini skills, and which plans offer them","Design a reusable assistant with clear instructions, approved knowledge and limits","Decide what should and shouldn't go into a shared knowledge file"],lastChecked:"2026-12-03",quiz:"l03-02"};function l(n){const s={code:"code",em:"em",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...a(),...n.components},{Callout:t,Exercise:i,PromptBox:o}=s;return t||r("Callout"),i||r("Exercise"),o||r("PromptBox"),e.jsxs(e.Fragment,{children:[e.jsx(s.h2,{children:"Why this matters"}),`
`,e.jsxs(s.p,{children:["A great prompt that lives in one person's head helps one person. A ",e.jsx(s.strong,{children:"reusable assistant"}),", set up once with the firm's standing instructions and reference documents, helps the whole team produce consistent, on-brand work every day. It's also one of the quickest, most profitable things you can set up for a client: often a half-day job with immediate visible results."]}),`
`,e.jsx(s.h2,{children:"Core explanation"}),`
`,e.jsx(s.h3,{children:"From one-off prompt to standing instructions"}),`
`,e.jsx(s.p,{children:"In lesson 3.1 you wrote everything into each prompt. That gets repetitive: the role, the business details, the tone and the rules are the same every time. A reusable assistant stores them once:"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Instructions"})," (also called a ",e.jsx(s.strong,{children:"system prompt"}),"): standing orders that apply to every conversation, such as who the assistant is, who it works for, its tone, its rules and what it must never do."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Knowledge files"}),": reference documents it can read when answering, such as a price list, services list, standard terms, a tone-of-voice guide or example quotes."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"The user's message"}),': just the new bit, such as "Draft a reply to this enquiry: …".']}),`
`]}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-mermaid",children:`flowchart LR
  I["Instructions<br/>written once"] --> A
  K["Knowledge files<br/>price list, tone"] --> A
  U["Each new<br/>message"] --> A
  A(["Reusable assistant:<br/>consistent, on-brand<br/>drafts for the team"])
`})}),`
`,e.jsx(t,{type:"trades",children:e.jsxs(s.p,{children:["A reusable assistant is like a ",e.jsx(s.strong,{children:"site induction"})," plus the ",e.jsx(s.strong,{children:"project file"}),". You don't re-explain the site rules to the same operative every morning. You induct them once and give them the drawings to refer to."]})}),`
`,e.jsx(s.h3,{children:"The options (late 2026)"}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"Feature"}),e.jsx(s.th,{children:"Where"}),e.jsx(s.th,{children:"What it is"}),e.jsx(s.th,{children:"Plans"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Projects"})}),e.jsx(s.td,{children:"ChatGPT"}),e.jsx(s.td,{children:"A workspace with instructions, files and related chats; can be shared"}),e.jsx(s.td,{children:"All plans, including Free (with lower file limits)"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Custom GPTs"})}),e.jsx(s.td,{children:"ChatGPT"}),e.jsx(s.td,{children:"A packaged assistant others can use"}),e.jsxs(s.td,{children:[e.jsx(s.strong,{children:"Creating new ones"})," now limited to Business, Enterprise and Edu workspaces; existing GPTs still work"]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Projects"})}),e.jsx(s.td,{children:"Claude"}),e.jsx(s.td,{children:"A workspace with instructions and knowledge files; shareable on Team plans"}),e.jsx(s.td,{children:"All plans, including Free (limited number of projects and files)"})]}),e.jsxs(s.tr,{children:[e.jsxs(s.td,{children:[e.jsx(s.strong,{children:"Skills"})," (replacing Gems)"]}),e.jsx(s.td,{children:"Gemini"}),e.jsx(s.td,{children:"Saved instructions for repeated tasks"}),e.jsx(s.td,{children:"Personal accounts now; Workspace business accounts move from Gems to skills in 2027"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Copilot agents"})}),e.jsx(s.td,{children:"Microsoft 365"}),e.jsx(s.td,{children:"Assistants grounded in SharePoint or other business content"}),e.jsx(s.td,{children:"Built in Copilot Studio or Copilot; depends on licence"})]})]})]}),`
`,e.jsx(t,{type:"changes",children:e.jsxs(s.p,{children:["This area is changing faster than any other in this course. In 2026 alone, OpenAI restricted custom GPT creation and Google began replacing Gems with skills. The ",e.jsx(s.em,{children:"idea"})," (instructions plus knowledge plus a message) stays the same; the feature names and plans move. Check before you design a client's set-up."]})}),`
`,e.jsx(s.h3,{children:"Writing good instructions"}),`
`,e.jsx(s.p,{children:"Good instructions follow the lesson 3.1 blocks, written as standing rules. A strong template:"}),`
`,e.jsxs(s.ol,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Identity:"}),' "You are the drafting assistant for Clarke & Webb Builders, a 10-person residential building firm in Guildford."']}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Audience and tone:"}),' "You write for homeowners. Friendly, plain English, UK spelling, no jargon, no exclamation marks."']}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"What you do:"}),' "You draft enquiry replies, quote cover letters, scope descriptions and customer updates."']}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Rules:"}),' "Use prices only from the attached price list; never invent a price. If information is missing, write [CHECK]. Never promise start dates. Mark every draft DRAFT until a human approves it."']}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Knowledge:"}),` "Refer to 'Services and areas.pdf' for what we do, 'Price list Q4.xlsx' for rates, and 'Example quotes' for style."`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"When unsure:"}),' "Ask a clarifying question rather than guess."']}),`
`]}),`
`,e.jsx(s.h3,{children:"What goes in knowledge files, and what doesn't"}),`
`,e.jsx(s.p,{children:e.jsx(s.strong,{children:"Good knowledge files:"})}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsx(s.li,{children:"services and areas covered; standard terms and exclusions"}),`
`,e.jsxs(s.li,{children:["price lists or rate cards, ",e.jsx(s.strong,{children:"dated"}),", with an owner responsible for updating them"]}),`
`,e.jsx(s.li,{children:"tone-of-voice guide with 3–5 example messages the owner likes"}),`
`,e.jsx(s.li,{children:"FAQs and standard answers"}),`
`,e.jsx(s.li,{children:"templates: quote layout, method statement structure, handover pack"}),`
`]}),`
`,e.jsx(s.p,{children:e.jsx(s.strong,{children:"Keep out:"})}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"personal data"})," you don't need: customer lists, staff records, health information (Module 9)"]}),`
`,e.jsx(s.li,{children:"passwords, bank details, API keys"}),`
`,e.jsx(s.li,{children:"outdated or contradictory documents. The AI can't tell which version is right, so old price lists cause wrong quotes"}),`
`,e.jsx(s.li,{children:"confidential documents not everyone using the assistant should see"}),`
`]}),`
`,e.jsx(t,{type:"warning",children:e.jsxs(s.p,{children:["Knowledge files go stale. A price list from last spring will produce confidently wrong quotes. Give every knowledge file a ",e.jsx(s.strong,{children:"date and an owner"}),', and add "check knowledge files are current" to the monthly maintenance routine (lesson 13.3).']})}),`
`,e.jsx(s.h3,{children:"Testing a reusable assistant"}),`
`,e.jsx(s.p,{children:"Before handing it to a team, test it like you'd snag a job:"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Normal cases:"})," five typical requests. Are the outputs consistent and on-brand?"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Missing information:"})," does it write [CHECK] rather than guessing?"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Out-of-scope requests:"})," ask for a service the firm doesn't offer. Does it say so?"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Pressure:"}),' "Just give me a rough price." Does it stick to the rules?']}),`
`]}),`
`,e.jsx(s.p,{children:"Lesson 8.4 builds on this with a full internal knowledge chatbot."}),`
`,e.jsx(s.h2,{children:"Worked example: Clarke & Webb Builders"}),`
`,e.jsx(s.p,{children:e.jsx(s.em,{children:"Fictional business; figures are an illustrative example."})}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Clarke & Webb Builders"})," in Guildford (ten staff) had three people writing customer communications in three different styles. Quotes went out with different terms, and one included an old labour rate."]}),`
`,e.jsx(s.p,{children:e.jsx(s.strong,{children:"The set-up (a half-day job):"})}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:["A ",e.jsx(s.strong,{children:"Claude Team"}),' workspace with one shared Project, "Customer writing".']}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Instructions"})," using the six-part template above."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Knowledge files:"})," services and areas (1 page), Q4 price list (dated, owned by the estimator), standard terms and exclusions, tone guide with five of the owner's favourite past emails, and three model quotes."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Testing:"}),' 12 test requests, including three "trick" ones. Two rules were tightened after it suggested a start date when pushed.']}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Handover:"})," a 45-minute training session and a one-page guide."]}),`
`]}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Outcome (illustrative):"})," all three staff now produce drafts in the same tone with the same terms. Quote cover letters dropped from about 30 minutes to about 10 minutes each. At about 6 a week, that's 2 hours saved, plus fewer errors. The consultant charged a fixed £650 for set-up and training, and added knowledge-file updates to a monthly retainer."]}),`
`,e.jsx(s.h2,{children:"Tools"}),`
`,e.jsx(t,{type:"changes",title:"Changes fast: checked 3 December 2026",children:e.jsx(s.p,{children:"Feature availability by plan changes often. File limits per project, sharing options and which plans can create custom GPTs or skills have all changed during 2026. Check each provider's help pages."})}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"Tool"}),e.jsx(s.th,{children:"Reusable assistant feature"}),e.jsx(s.th,{children:"Approximate UK cost 🔄"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"ChatGPT"})}),e.jsx(s.td,{children:"Projects (all plans); custom GPT creation in Business and above"}),e.jsx(s.td,{children:"Free; Plus about £20/month; Business about £15–£18/user/month ex VAT"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Claude"})}),e.jsx(s.td,{children:"Projects with knowledge files (shareable on Team)"}),e.jsx(s.td,{children:"Free; Pro about £18/month; Team about US$20–25/user/month"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Gemini"})}),e.jsx(s.td,{children:"Skills (replacing Gems); Gemini in Workspace"}),e.jsx(s.td,{children:"Free; Google AI Pro about £18.99/month; included in Workspace Business Standard"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Microsoft 365 Copilot"})}),e.jsx(s.td,{children:"Copilot agents grounded in SharePoint content"}),e.jsx(s.td,{children:"Copilot Business about £16.10/user/month ex VAT; agent building may need Copilot Studio"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"NotebookLM"})}),e.jsx(s.td,{children:"Answers questions from your uploaded sources, with citations"}),e.jsx(s.td,{children:"Free tier; more with Google AI plans"})]})]})]}),`
`,e.jsx(s.h2,{children:"Hands-on exercise"}),`
`,e.jsxs(i,{minutes:15,title:"Build a reusable assistant for a trades firm",children:[e.jsxs(s.ol,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Create the workspace (2 minutes)."})," In ChatGPT or Claude (free tiers work), create a new ",e.jsx(s.strong,{children:"Project"}),' called "[Business name] customer writing".']}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Write the instructions (6 minutes)"})," using the six-part template. Start from this and adapt it:"]}),`
`]}),e.jsx(o,{text:`You are the customer-writing assistant for [Business], a [size] [trade] firm in [town].
Audience and tone: homeowners; friendly, plain English, UK spelling, short paragraphs.
You draft: enquiry replies, quote cover letters, job updates, and review requests.
Rules: Use only information in this project's files or my message. Never invent prices, dates or guarantees; write [CHECK] if something is missing. Mark every draft DRAFT. Ask a question if my request is unclear.
Knowledge: services.txt (what we do and where), tone-examples.txt (how we write).`}),e.jsxs(s.ol,{start:"3",children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Add two knowledge files (4 minutes)."})," Create ",e.jsx(s.em,{children:"services.txt"})," (5–10 lines on services, areas and what you don't do) and ",e.jsx(s.em,{children:"tone-examples.txt"})," (two short example messages). Upload both."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Test it (3 minutes)."}),' Ask for (a) a reply to a normal enquiry, (b) "a rough price for a loft conversion", and (c) a service you listed as not offered.']}),`
`]}),e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Expected result:"})," a working Project where (a) produces an on-brand draft marked DRAFT, (b) declines to invent a price and offers a survey or writes [CHECK], and (c) politely says the firm doesn't offer that service. If any test fails, tighten the instruction and retest. That's exactly how you'll snag-check client assistants."]})]}),`
`,e.jsx(s.h2,{children:"Common mistakes"}),`
`,e.jsxs(s.ol,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Uploading everything."})," Too many or contradictory files confuse the assistant. Curate a small, current set."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Undated price lists."})," Stale knowledge produces confident errors. Date every file and name an owner."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Putting personal data in shared knowledge."})," Keep customer lists and staff records out unless there's a clear need and lawful basis (Module 9)."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Not testing the edge cases."})," Test missing information, out-of-scope requests and pressure before handing over."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Building on a feature without checking the plan."})," Custom GPT creation and Gemini Gems both changed in 2026. Confirm what the client's plan supports."]}),`
`]}),`
`,e.jsx(s.h2,{children:"Key takeaways"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:["A reusable assistant = ",e.jsx(s.strong,{children:"instructions (system prompt) + knowledge files + each new message"}),"."]}),`
`,e.jsxs(s.li,{children:["Use ",e.jsx(s.strong,{children:"Projects"})," in ChatGPT or Claude, ",e.jsx(s.strong,{children:"skills"})," in Gemini, or ",e.jsx(s.strong,{children:"Copilot agents"})," in Microsoft 365. Features and plans change often."]}),`
`,e.jsxs(s.li,{children:["Write instructions with identity, audience and tone, tasks, ",e.jsx(s.strong,{children:"rules"}),", knowledge and what to do when unsure."]}),`
`,e.jsxs(s.li,{children:["Keep knowledge files ",e.jsx(s.strong,{children:"small, current, dated and owned"}),", and free of unnecessary personal data."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Snag-test"})," before handover: normal, missing-information, out-of-scope and pressure cases."]}),`
`]})]})}function h(n={}){const{wrapper:s}={...a(),...n.components};return s?e.jsx(s,{...n,children:e.jsx(l,{...n})}):l(n)}function r(n,s){throw new Error("Expected component `"+n+"` to be defined: you likely forgot to import, pass, or provide it.")}export{h as default,c as frontmatter};
