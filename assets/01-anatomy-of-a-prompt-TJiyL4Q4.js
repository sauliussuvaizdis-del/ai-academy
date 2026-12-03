import{s as l,j as e}from"./index-C5YhD3k8.js";const d={title:"Anatomy of a great prompt: role, context, task, format, examples",module:3,lesson:"3.1",minutes:12,objectives:["Write prompts using the five building blocks of role, context, task, format and examples","Add constraints that stop the AI inventing facts","Improve a weak prompt by iterating rather than starting again","Explain to a client why prompt quality matters more than which AI they use"],lastChecked:"2026-12-03",quiz:"l03-01"};function a(n){const t={blockquote:"blockquote",code:"code",em:"em",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...l(),...n.components},{Callout:s,Exercise:r,PromptBox:o}=t;return s||i("Callout"),r||i("Exercise"),o||i("PromptBox"),e.jsxs(e.Fragment,{children:[e.jsx(t.h2,{children:"Why this matters"}),`
`,e.jsx(t.p,{children:"The same AI gives a generic, forgettable answer to a lazy prompt and a ready-to-send draft to a good one. Prompting is the core skill under every build in this course: every AI step in an automation is a prompt. It's also something you can teach clients in an hour, which makes it one of your easiest paid services."}),`
`,e.jsx(t.h2,{children:"Core explanation"}),`
`,e.jsx(t.h3,{children:"Brief it like a new starter"}),`
`,e.jsxs(t.p,{children:[`Imagine giving a job to a capable new starter on their first day. "Write to the customer" gets you something vague. "You're writing for us, a family building firm. This customer wants a rear extension. Reply within 100 words, ask for photos and two survey dates, and don't mention prices" gets you something usable. AI is the same. It knows a lot about the world but `,e.jsx(t.strong,{children:"nothing about your business, your customer or what good looks like to you"}),", unless you tell it."]}),`
`,e.jsx(t.h3,{children:"The five building blocks"}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-mermaid",children:`flowchart TB
  R["ROLE<br/>Who should it act as?"] --> C["CONTEXT<br/>What does it need to know?"]
  C --> T["TASK<br/>What exactly should it do?"]
  T --> F["FORMAT<br/>What should the output look like?"]
  F --> E["EXAMPLES<br/>What does good look like?"]
  E --> O["A dependable,<br/>on-brand draft"]
`})}),`
`,e.jsxs(t.p,{children:[e.jsx(t.strong,{children:"1. Role."})," Tells the AI which expertise and viewpoint to use. ",e.jsx(t.em,{children:'"You are an experienced estimator for a residential building firm"'}),` gets more relevant language and priorities than no role at all. Keep it real and relevant; "world's greatest genius" adds nothing.`]}),`
`,e.jsxs(t.p,{children:[e.jsx(t.strong,{children:"2. Context."})," The background it can't guess: who the business is, who the reader is, what has happened so far, what matters, and any facts it must use. ",e.jsx(t.strong,{children:"This is the block people skip most, and the one that makes the biggest difference."})," Paste in the customer's email, the site notes, the price list extract."]}),`
`,e.jsxs(t.p,{children:[e.jsx(t.strong,{children:"3. Task."})," One clear instruction with a strong verb: ",e.jsx(t.em,{children:"draft, summarise, extract, classify, check, rewrite, compare"}),'. If you need several things, number them. "Make this better" is vague; "Rewrite this to be shorter, warmer and to end with a clear next step" is a task.']}),`
`,e.jsxs(t.p,{children:[e.jsx(t.strong,{children:"4. Format."})," The shape of the output: length, structure (bullets, a table, headings), tone, spelling (UK English), and what to leave out. If the output feeds an automation, specify exact fields (lesson 4.3)."]}),`
`,e.jsxs(t.p,{children:[e.jsx(t.strong,{children:"5. Examples."})," One or two samples of what good looks like, such as a previous reply the owner liked. Examples are the most powerful way to get the owner's tone. Showing beats describing."]}),`
`,e.jsxs(t.p,{children:["You won't need all five every time. A quick rewrite might need only a task and format. But for anything a client will reuse, ",e.jsx(t.strong,{children:"use all five"}),"."]}),`
`,e.jsx(t.h3,{children:"Constraints: stopping the AI making things up"}),`
`,e.jsx(t.p,{children:"From lesson 1.3, you know AI fills gaps with plausible inventions. Add constraints that tell it what to do instead:"}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsx(t.li,{children:e.jsx(t.em,{children:`"Use only the information provided. If something isn't there, write [CHECK] rather than guessing."`})}),`
`,e.jsx(t.li,{children:e.jsx(t.em,{children:`"Don't mention prices, dates or guarantees."`})}),`
`,e.jsx(t.li,{children:e.jsx(t.em,{children:'"If the request is unclear, ask me up to three questions before drafting."'})}),`
`,e.jsx(t.li,{children:e.jsx(t.em,{children:'"List any assumptions you made at the end."'})}),`
`]}),`
`,e.jsx(s,{type:"tip",children:e.jsxs(t.p,{children:["Asking the AI to ",e.jsx(t.strong,{children:"ask you questions first"})," is one of the most useful habits. For bigger tasks such as a method statement or a proposal, end your prompt with: ",e.jsx(t.em,{children:'"Before you start, ask me any questions you need answered to do this well."'})]})}),`
`,e.jsx(t.h3,{children:"Before and after"}),`
`,e.jsxs(t.p,{children:[e.jsx(t.strong,{children:"Weak prompt:"})," ",e.jsx(t.em,{children:'"Write a reply to this customer about their bathroom."'})]}),`
`,e.jsx(t.p,{children:e.jsx(t.strong,{children:"Strong prompt:"})}),`
`,e.jsxs(t.blockquote,{children:[`
`,e.jsxs(t.p,{children:[e.jsx(t.strong,{children:"Role:"}),` You're the office manager at Hughes Bathrooms, a family-run bathroom fitter in Cardiff.
`,e.jsx(t.strong,{children:"Context:"}),` The customer below wants a full bathroom refit. We can survey next Tuesday or Thursday morning. We never quote prices before a survey. Our tone is friendly, straightforward and local.
`,e.jsx(t.strong,{children:"Task:"}),` Draft a reply that thanks them, asks for three photos of the current bathroom and rough room dimensions, and offers the two survey slots.
`,e.jsx(t.strong,{children:"Format:"}),` Under 120 words, UK spelling, no bullet points, sign off as "Rhian, Hughes Bathrooms".
`,e.jsx(t.strong,{children:"Example of our tone:"}),` "Thanks for getting in touch. Sounds like a great project…"
`,e.jsx(t.strong,{children:"Constraint:"}),` Don't mention prices or timescales.
`,e.jsx(t.em,{children:"[customer email pasted here]"})]}),`
`]}),`
`,e.jsx(t.p,{children:"The second takes 60 seconds longer to write, and the draft usually needs little or no editing."}),`
`,e.jsx(t.h3,{children:"Iterate, don't restart"}),`
`,e.jsx(t.p,{children:"The first answer is a first draft, the same as a first site visit. Improve it with specific feedback in the same conversation:"}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsx(t.li,{children:'"Shorter, and make the opening less formal."'}),`
`,e.jsx(t.li,{children:'"Good, but the customer mentioned their budget is tight; acknowledge that."'}),`
`,e.jsx(t.li,{children:'"Keep paragraph 2 exactly as is; rewrite the rest."'}),`
`]}),`
`,e.jsxs(t.p,{children:["When you've got a version you love, ",e.jsx(t.strong,{children:"save the final prompt"})," (not just the output). That's the start of the prompt library you'll build in lesson 3.4."]}),`
`,e.jsx(s,{type:"trades",children:e.jsxs(t.p,{children:["A prompt is a ",e.jsx(t.strong,{children:"specification"}),". Builders know that a vague spec gets a vague job and a pile of variations. Spend the time on the spec and the job goes right first time."]})}),`
`,e.jsx(t.h2,{children:"Worked example: Hughes Bathrooms"}),`
`,e.jsx(t.p,{children:e.jsx(t.em,{children:"Fictional business; figures are an illustrative example."})}),`
`,e.jsxs(t.p,{children:[e.jsx(t.strong,{children:"Hughes Bathrooms"}),' in Cardiff gets about 25 enquiries a week. Office manager Rhian Hughes was using ChatGPT with prompts like "reply to this nicely". She edited every draft heavily (about 6 minutes each), because they were generic, too long and sometimes mentioned "competitive prices", which the firm never does before a survey.']}),`
`,e.jsx(t.p,{children:'A consultant spent an hour with Rhian building one five-block prompt, including two of her best past replies as examples, and the "no prices or timescales" constraint. They tested it on ten real past enquiries and refined it twice.'}),`
`,e.jsxs(t.p,{children:[e.jsx(t.strong,{children:"Outcome (illustrative):"})," average editing time fell from about 6 minutes to about 1.5 minutes per reply. On 25 enquiries a week that's roughly ",e.jsx(t.strong,{children:"1 hour 50 minutes saved weekly"}),", around 90 hours a year, from one well-written prompt. The prompt later became the AI step in an automated enquiry-reply build (lesson 8.1)."]}),`
`,e.jsx(t.h2,{children:"Tools"}),`
`,e.jsx(s,{type:"changes",title:"Changes fast: checked 3 December 2026",children:e.jsx(t.p,{children:"All major assistants respond well to the five-block structure. Features like prompt-improvement buttons and saved instructions come and go between versions."})}),`
`,e.jsxs(t.table,{children:[e.jsx(t.thead,{children:e.jsxs(t.tr,{children:[e.jsx(t.th,{children:"Tool"}),e.jsx(t.th,{children:"Useful for prompting"}),e.jsx(t.th,{children:"Approximate UK cost 🔄"})]})}),e.jsxs(t.tbody,{children:[e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"ChatGPT, Claude, Gemini, Copilot"})}),e.jsx(t.td,{children:"Writing and testing prompts"}),e.jsx(t.td,{children:"Free tiers; paid plans about £18–£20/month"})]}),e.jsxs(t.tr,{children:[e.jsxs(t.td,{children:[e.jsx(t.strong,{children:"Custom instructions / personal preferences"})," (in ChatGPT, Claude and Gemini settings)"]}),e.jsx(t.td,{children:'Standing details used in every chat, such as "UK spelling, plain English"'}),e.jsx(t.td,{children:"Included"})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"Anthropic's prompting guides and OpenAI's prompt engineering guide"})}),e.jsx(t.td,{children:"Free official advice on writing prompts for each model"}),e.jsx(t.td,{children:"Free"})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"A notes app or Google Doc"})}),e.jsx(t.td,{children:"Saving prompts that work"}),e.jsx(t.td,{children:"Free"})]})]})]}),`
`,e.jsx(t.h2,{children:"Hands-on exercise"}),`
`,e.jsxs(r,{minutes:15,title:"Rebuild a weak prompt with the five blocks",children:[e.jsxs(t.ol,{children:[`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Run the weak version (2 minutes)."})," In any assistant, type: ",e.jsx(t.em,{children:'"Write a message to a customer saying their job will be late."'})," Save the output."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Write a five-block version (6 minutes)."})," Invent a realistic situation: for example, a kitchen fit delayed four days because the worktops arrived damaged. Write a prompt with role, context (including what's being done to fix it), task, format (length, tone, sign-off) and an example of your tone, plus the constraint ",e.jsx(t.em,{children:`"Don't promise a new date unless I've given one."`})," Use this skeleton if it helps:"]}),`
`]}),e.jsx(o,{text:`Role: You are [role] at [business], a [type] firm in [town].
Context: [what has happened, who the customer is, what we're doing about it, any facts to use].
Task: [one clear instruction with a strong verb].
Format: [length, structure, tone, UK spelling, sign-off].
Example of our tone: [paste a short sample].
Constraints: Use only the information above. If anything is missing, write [CHECK]. [anything to avoid].`}),e.jsxs(t.ol,{start:"3",children:[`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Compare and iterate (5 minutes)."})," Run it, compare with the weak version, then give two rounds of specific feedback to improve it."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Save it (2 minutes)"}),' in your notes as "Delay notification prompt v1".']}),`
`]}),e.jsxs(t.p,{children:[e.jsx(t.strong,{children:"Expected result:"})," two outputs that differ dramatically. The weak one is generic and may invent a new date or a reason. The strong one names the real cause, apologises appropriately, says what's being done, and stays within your constraints. You also have your first saved, reusable prompt."]})]}),`
`,e.jsx(t.h2,{children:"Common mistakes"}),`
`,e.jsxs(t.ol,{children:[`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Skipping context."})," The AI can't know your business, customer or history unless you paste it in."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Asking for several things at once without numbering them."})," Things get missed. Break tasks into numbered steps."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"No format instruction."})," You get American spelling, waffle and bullet points nobody asked for."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Starting a new chat after every bad answer."})," Iterate with specific feedback; the AI improves with direction."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Saving the output but not the prompt."})," The prompt is the reusable asset."]}),`
`]}),`
`,e.jsx(t.h2,{children:"Key takeaways"}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsxs(t.li,{children:["Brief AI like a capable new starter: ",e.jsx(t.strong,{children:"role, context, task, format, examples"}),"."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Context and examples"})," make the biggest difference, and are the blocks most often skipped."]}),`
`,e.jsxs(t.li,{children:["Add ",e.jsx(t.strong,{children:"constraints"}),' ("use only this information", "write [CHECK] if unsure") to stop invented facts.']}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Iterate"})," in the same conversation, then ",e.jsx(t.strong,{children:"save the prompt"})," that worked."]}),`
`,e.jsx(t.li,{children:"A prompt is a specification: a good spec gets the job right first time."}),`
`]})]})}function c(n={}){const{wrapper:t}={...l(),...n.components};return t?e.jsx(t,{...n,children:e.jsx(a,{...n})}):a(n)}function i(n,t){throw new Error("Expected component `"+n+"` to be defined: you likely forgot to import, pass, or provide it.")}export{c as default,d as frontmatter};
