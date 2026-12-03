import{s as l,j as e}from"./index-C5YhD3k8.js";const c={title:"Chatbots, voice AI, AI receptionists and meeting note-takers",module:2,lesson:"2.4",minutes:9,objectives:["Explain the difference between rule-based chatbots and AI chatbots, and when each fits","Describe how AI receptionists and missed-call text-back work, and what makes them safe","Recommend a meeting note-taker and set it up responsibly","Spot the risks of customer-facing AI before a client goes live"],lastChecked:"2026-12-03",quiz:"l02-04"};function o(n){const s={code:"code",em:"em",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...l(),...n.components},{Callout:t,Exercise:r,PromptBox:i}=s;return t||a("Callout"),r||a("Exercise"),i||a("PromptBox"),e.jsxs(e.Fragment,{children:[e.jsx(s.h2,{children:"Why this matters"}),`
`,e.jsx(s.p,{children:`Customer-facing AI is what owners most often ask about ("Can I get one of those chatbots?") and the area where mistakes are most visible. A chatbot that invents a price, or a phone agent that traps an angry customer in a loop, damages a small firm's reputation in public. You need to know what these tools do well, what they cost, and how to set them up so they help rather than embarrass.`}),`
`,e.jsx(s.h2,{children:"Core explanation"}),`
`,e.jsx(s.h3,{children:"Chatbots: two kinds"}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Rule-based chatbots"}),` follow a fixed script: buttons, menus and pre-written answers ("Choose: Quote / Booking / Emergency"). They're predictable and cheap, but rigid, and anything off-script gets "Sorry, I didn't understand".`]}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"AI chatbots"})," (sometimes called AI agents) use a language model to understand free-text questions and answer in natural language, ideally ",e.jsx(s.strong,{children:"only from the business's own approved information"}),": FAQs, service areas, opening hours and policies. This is called ",e.jsx(s.strong,{children:"grounding"})," (lesson 8.4 builds one). Good AI chatbots also:"]}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsx(s.li,{children:"capture the visitor's name, contact details and enquiry, and pass them to a human"}),`
`,e.jsx(s.li,{children:"hand over to a person when unsure, or when asked"}),`
`,e.jsx(s.li,{children:"refuse to make up prices, availability or promises"}),`
`]}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-mermaid",children:`flowchart TB
  V["Visitor asks: 'Do you do<br/>loft conversions in Luton?'"] --> K{"Answer in the<br/>approved info?"}
  K -->|"Yes"| A["Answer from the<br/>business's own info,<br/>offer a survey"]
  K -->|"No, or price<br/>or promise"| H["Take name and<br/>number; a person<br/>calls back today"]
  A --> L["Log the conversation<br/>and lead in the CRM"]
  H --> L
`})}),`
`,e.jsx(t,{type:"warning",children:e.jsxs(s.p,{children:["In February 2024, a Canadian tribunal held Air Canada responsible for wrong refund information its website chatbot gave a customer. The principle applies here too: ",e.jsx(s.strong,{children:"a business is responsible for what its chatbot says."})," Keep chatbots grounded in approved information, keep them away from prices and promises they can't check, and always offer a route to a human."]})}),`
`,e.jsx(s.h3,{children:"Do small businesses need a website chatbot?"}),`
`,e.jsxs(s.p,{children:["Often not as the first build. For a small trades firm, most enquiries come via phone, a contact form, WhatsApp, Facebook or a directory like Checkatrade. An ",e.jsx(s.strong,{children:"instant AI-drafted reply to every form enquiry"})," (lesson 8.1) often delivers more value than a chat widget nobody uses. Chatbots make sense when a site gets plenty of traffic with repeat questions: lettings agents (viewings and fees), clinics (prices and booking), e-commerce (orders and returns)."]}),`
`,e.jsx(s.h3,{children:"Voice AI and AI receptionists"}),`
`,e.jsx(s.p,{children:"Phone calls matter enormously in the trades, and a missed call is often a lost job, because the caller simply rings the next firm. Three levels of help:"}),`
`,e.jsxs(s.ol,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Missed-call text-back"}),` (simplest): when a call isn't answered, an automatic text goes out: "Sorry we missed you. We're on a job. What can we help with? Reply here or book a call back: [link]." It's cheap, reliable and needs no AI. AI can then classify and draft replies to the responses (lesson 8.6).`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"AI voicemail and message-taking:"})," an AI answers out of hours or when lines are busy, takes the caller's details and reason for calling, and emails or texts a summary to the office."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Full AI receptionist:"})," a voice agent that answers, answers FAQs, qualifies the enquiry, books appointments into the diary and transfers urgent calls to a mobile."]}),`
`]}),`
`,e.jsx(s.p,{children:e.jsx(s.strong,{children:"What makes a voice agent safe and acceptable:"})}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsx(s.li,{children:"It tells callers they're speaking to an AI assistant."}),`
`,e.jsx(s.li,{children:"There's always a route to a human, and genuine emergencies (gas, water, electrics, security) go straight to a person."}),`
`,e.jsx(s.li,{children:"It never quotes prices or promises dates it can't confirm."}),`
`,e.jsx(s.li,{children:"Call recording and transcription are explained in the greeting and covered in the privacy notice (Module 9)."}),`
`]}),`
`,e.jsx(t,{type:"trades",children:e.jsx(s.p,{children:'Picture an electrician up a ladder with a ringing phone. Missed-call text-back is the "leave a note on the door" of phone handling: cheap, polite, and it keeps the customer from ringing the next firm while you finish the job.'})}),`
`,e.jsx(s.h3,{children:"Meeting note-takers"}),`
`,e.jsx(s.p,{children:"AI note-takers join video calls (or record in-person meetings on a phone), transcribe them, and produce a summary with action items. For your own consultancy, they're invaluable in discovery meetings (Module 5). For clients, they turn site meetings, team briefings and client calls into tidy records."}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Built-in options:"}),' Teams (with Copilot) and Google Meet ("Take notes for me") produce recaps inside the platform the business already uses.']}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Standalone tools:"})," Fathom (generous free plan), Otter, Fireflies, Granola and others. They work across Zoom, Teams and Meet, and some record in-person meetings."]}),`
`]}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"The rules:"})," always tell people the meeting is being recorded and transcribed, and why. Get agreement, especially from customers. Check where recordings are stored and how long they're kept, and ",e.jsx(s.strong,{children:"check the action items"}),", because summaries can miss nuance or attribute comments to the wrong person."]}),`
`,e.jsx(s.h2,{children:"Worked example: Doyle & Daughter Plumbing"}),`
`,e.jsx(s.p,{children:e.jsx(s.em,{children:"Fictional business; figures are an illustrative example."})}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Doyle & Daughter Plumbing"})," in Bolton has three engineers and no office staff. The owner, Ciara Doyle, kept a rough log for two weeks: about 35 calls a week, of which about 12 were missed because she was on a job. Fewer than half of those callers left a voicemail."]}),`
`,e.jsx(s.p,{children:e.jsx(s.strong,{children:"The build (in stages):"})}),`
`,e.jsxs(s.ol,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Week 1: missed-call text-back"})," through the firm's business phone app. Every missed call got a text within a minute, with a link to a short enquiry form."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Week 3: AI after-hours message-taking."})," From 6pm to 8am, an AI receptionist answers, says it's an AI assistant, takes the caller's name, address, problem and urgency, texts Ciara a summary, and puts anyone reporting a ",e.jsx(s.strong,{children:"gas smell"})," straight through to the gas emergency line message and to Ciara's mobile."]}),`
`,e.jsx(s.li,{children:"Ciara reviews each morning's summaries and calls back by 9am."}),`
`]}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Outcome (illustrative):"})," of the roughly 12 missed calls a week, about 8 now reply to the text or leave details with the AI. If even 2 a month become jobs worth around £350 each, that's about £700 a month in work that previously went elsewhere, against running costs of roughly £60–£100 a month."]}),`
`,e.jsx(s.h2,{children:"Tools"}),`
`,e.jsx(t,{type:"changes",title:"Changes fast: checked 3 December 2026",children:e.jsx(s.p,{children:"This market moves very quickly: new AI receptionist products launch constantly and prices often depend on call volume or minutes. Many prices are in US dollars. Check the provider's current pricing and UK availability, and test with real calls before recommending."})}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"Category"}),e.jsx(s.th,{children:"Example tools"}),e.jsx(s.th,{children:"Approximate UK cost 🔄"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Website AI chatbots"})}),e.jsx(s.td,{children:"Tidio (Lyro), Intercom (Fin), HubSpot customer agent, website-builder chat widgets"}),e.jsx(s.td,{children:"Tidio Lyro from about US$33–39/month for 50 conversations; Fin about US$0.99 per resolution plus Intercom seats; HubSpot agent about US$0.50 per resolution on paid Service Hub plans"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"AI receptionists (UK-focused)"})}),e.jsx(s.td,{children:"Many UK providers aimed at trades and service businesses, plus offerings from hosting and telecoms firms"}),e.jsx(s.td,{children:"Commonly about £39–£99/month for basic plans; managed or higher-volume plans about £100–£250/month"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Missed-call text-back"})}),e.jsx(s.td,{children:"Features in business phone apps (VoIP systems), CRMs and job-management tools"}),e.jsx(s.td,{children:"Often included, or about £10–£30/month"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Meeting note-takers"})}),e.jsx(s.td,{children:"Fathom, Otter, Fireflies, Granola; Teams Copilot; Google Meet notes"}),e.jsx(s.td,{children:"Fathom has a generous free plan; paid tools about US$10–20/user/month; built-in options come with Copilot or Workspace plans"})]})]})]}),`
`,e.jsx(s.h2,{children:"Hands-on exercise"}),`
`,e.jsxs(r,{minutes:9,title:"Test a chatbot and design a missed-call text",children:[e.jsxs(s.ol,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Mystery-shop a chatbot (4 minutes)."}),' Find a business website with a chat widget (estate agents, broadband providers and retailers often have one). Ask it: (a) a normal question, (b) a price question, and (c) "Can I speak to a person?" Note how it handles each.']}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Write a missed-call text (3 minutes)"})," for a trades business you know. Keep it under 300 characters, warm, with a clear next step. Ask an AI assistant to tighten it:"]}),`
`]}),e.jsx(i,{text:"Write three versions of an automatic text message sent when a small plumbing firm misses a call. Under 300 characters each, warm and professional, UK spelling. Include: a short apology, that we're on a job, an invitation to reply with what they need, a booking link shown as [LINK], and that for a gas smell they should call the National Gas Emergency number 0800 111 999."}),e.jsxs(s.ol,{start:"3",children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Write a two-line AI disclosure (2 minutes)"})," an AI receptionist would say at the start of a call."]}),`
`]}),e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Expected result:"})," notes on how the chatbot handled the three questions (good chatbots offer a human and avoid inventing prices), one missed-call text you'd be happy to send, and a short disclosure such as: ",e.jsx(s.em,{children:`"Hello, you've reached Doyle & Daughter Plumbing. I'm the firm's AI assistant: I can take your details and Ciara will call you back first thing. If you smell gas, please hang up and call 0800 111 999."`})]})]}),`
`,e.jsx(s.h2,{children:"Common mistakes"}),`
`,e.jsxs(s.ol,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Letting a chatbot answer from general knowledge."})," Ground it in the business's approved information only, or it will make things up."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"No route to a human."})," Every chatbot and voice agent must hand over to a person when asked or unsure."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Hiding that it's AI."})," Callers and website visitors should know. It's honest, and it protects the client's reputation."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Starting with a full AI receptionist."})," Missed-call text-back is cheaper, simpler and often catches most of the value. Add voice AI later."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Recording meetings without telling people."})," Always announce and explain it, and check where recordings are stored."]}),`
`]}),`
`,e.jsx(s.h2,{children:"Key takeaways"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"AI chatbots"})," must be ",e.jsx(s.strong,{children:"grounded"})," in approved business information, avoid prices and promises, and hand over to humans. The business is responsible for what they say."]}),`
`,e.jsxs(s.li,{children:["For trades, ",e.jsx(s.strong,{children:"missed-call text-back"})," is often the best first phone fix; AI receptionists build on it."]}),`
`,e.jsxs(s.li,{children:["Voice agents must ",e.jsx(s.strong,{children:"disclose they're AI"}),", route emergencies to people, and never trap callers."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Meeting note-takers"})," save hours, but need consent, sensible storage and a check of the action items."]}),`
`]})]})}function d(n={}){const{wrapper:s}={...l(),...n.components};return s?e.jsx(s,{...n,children:e.jsx(o,{...n})}):o(n)}function a(n,s){throw new Error("Expected component `"+n+"` to be defined: you likely forgot to import, pass, or provide it.")}export{d as default,c as frontmatter};
