import{s as l,j as e}from"./index-C5YhD3k8.js";const h={title:"Reliability: error handling, human approval, logging and cost control",module:4,lesson:"4.4",minutes:10,objectives:["Design human approval steps for anything customer-facing or high-risk","Set up error handling and alerts so failures are noticed and fixed","Log what an automation does so you can check accuracy and prove value","Control running costs with limits, filters and monitoring"],lastChecked:"2026-12-03",quiz:"l04-04"};function o(s){const n={code:"code",em:"em",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...l(),...s.components},{Callout:r,Exercise:a,PromptBox:i}=n;return r||t("Callout"),a||t("Exercise"),i||t("PromptBox"),e.jsxs(e.Fragment,{children:[e.jsx(n.h2,{children:"Why this matters"}),`
`,e.jsx(n.p,{children:`A demo that works once is easy. An automation that runs reliably for a year, unattended, in a client's business is what earns retainers and referrals. When automations fail silently (an enquiry never arrives, a customer gets a garbled reply, a bill spikes), the client loses trust in you and in AI. Reliability is what separates a professional from someone who "set up a Zap once".`}),`
`,e.jsx(n.h2,{children:"Core explanation"}),`
`,e.jsx(n.h3,{children:"The four safety systems"}),`
`,e.jsx(n.p,{children:"Think of them like the systems on a well-run site: a sign-off before anything's handed over, someone told immediately when there's a problem, a site diary, and budget control."}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-mermaid",children:`flowchart TB
  A["Automation runs"] --> H{"HUMAN APPROVAL<br/>Customer-facing<br/>or high-risk?"}
  H -->|"Yes"| P["Pause: owner approves,<br/>edits or rejects"]
  H -->|"No"| G["Continue"]
  P --> G
  G --> E{"ERROR<br/>HANDLING<br/>Did a step fail?"}
  E -->|"Yes"| X["Retry or store the run,<br/>alert the owner"]
  E -->|"No"| L["LOG<br/>Write what happened<br/>to a log sheet"]
  X --> L
  L --> C["COST CONTROL<br/>Limits, filters,<br/>monthly check"]
`})}),`
`,e.jsx(n.h3,{children:'1. Human approval ("human in the loop")'}),`
`,e.jsxs(n.p,{children:["From lesson 1.3: anything ",e.jsx(n.strong,{children:"customer-facing, financial, legal or safety-related"})," gets a human check before it goes out. In automations, that means a ",e.jsx(n.strong,{children:"pause"})," where a person approves, edits or rejects."]}),`
`,e.jsx(n.p,{children:"Ways to build approval:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Zapier's Human in the Loop"})," step pauses a Zap and sends an approval request. Who you can send requests to depends on the plan (on some plans only yourself; teammates on Team or Enterprise)."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Make:"})," send the draft to the owner (email, Slack, Teams or a simple web form) with Approve and Reject links that trigger a second scenario via a webhook; or use the manual approval options in Make AI Agents."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"The simplest method:"})," create the reply as a ",e.jsx(n.strong,{children:"draft in the owner's email"})," (Gmail or Outlook) instead of sending it. The owner reads it, edits it and presses send. There's no new software to learn."]}),`
`]}),`
`,e.jsx(r,{type:"trades",children:e.jsx(n.p,{children:"The draft-in-the-inbox approach works brilliantly for trades owners. They already live in their email on their phone. An AI-drafted reply waiting in Drafts, ready to tweak and send from the van, needs no training at all."})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Make approval fast."}),` If approving takes longer than writing the reply, people stop using it. One tap to approve on a phone is the target. As confidence grows, the client may choose to let low-risk outputs go automatically, such as "we've received your enquiry" acknowledgements. That's their decision, made with evidence from the log.`]}),`
`,e.jsx(n.h3,{children:"2. Error handling"}),`
`,e.jsx(n.p,{children:"Things will fail: an account disconnects when someone changes a password, a form field is renamed, an AI provider is briefly down, a spreadsheet column is deleted. Plan for it:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Alerts:"})," both Zapier and Make can email you when a run fails. Make sure alerts go to someone who'll act, which usually means you on a retainer, plus the client."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Retry and store:"})," Make's error handlers include ",e.jsx(n.strong,{children:"Break"})," (stores the failed run in ",e.jsx(n.em,{children:"Incomplete executions"})," so it can be retried later), ",e.jsx(n.strong,{children:"Resume"})," (continue with substitute values), ",e.jsx(n.strong,{children:"Ignore"}),", ",e.jsx(n.strong,{children:"Commit"})," and ",e.jsx(n.strong,{children:"Rollback"}),". Zapier has autoreplay on paid plans, and shows failed runs in the Zap history."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Fallbacks:"})," if the AI step fails or returns something unexpected, send the original enquiry to the owner unprocessed. ",e.jsx(n.strong,{children:"Never let an error mean an enquiry disappears."})]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Validate AI output:"}),' add a filter after an AI step, such as "only continue if the classification is one of the six allowed words", and route anything else to a person.']}),`
`]}),`
`,e.jsx(n.h3,{children:"3. Logging"}),`
`,e.jsxs(n.p,{children:["Write a line to a ",e.jsx(n.strong,{children:"log sheet"})," for every run: date and time, what came in (summarised, without unnecessary personal data), what the AI decided, what was sent, and whether it was approved or edited. The log lets you:"]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"check accuracy"})," (spot-check 10 a week)"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"prove value:"}),' "142 enquiries handled this month, average reply time 11 minutes", which is your retainer report (lesson 13.3)']}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"investigate"}),' when a customer says "I never got a reply"']}),`
`]}),`
`,e.jsx(n.p,{children:"Set a retention period (such as delete log rows after 12 months) to respect data minimisation (Module 9)."}),`
`,e.jsx(n.h3,{children:"4. Cost control"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Filters early:"})," stop spam and irrelevant items ",e.jsx(n.em,{children:"before"})," the AI steps, so you don't pay to process them."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Spending caps:"})," set monthly limits in the AI provider account and keep an eye on platform usage."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Loop protection:"})," an automation that triggers itself (for example, it sends an email that it then reads as a new email) can burn through a month's credits in an hour. Filter out the automation's own messages."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Monthly check:"})," review usage and costs as part of the retainer routine."]}),`
`]}),`
`,e.jsx(r,{type:"warning",children:e.jsx(n.p,{children:'The classic runaway: an auto-reply that emails an address which itself auto-replies. The two systems bounce messages back and forth hundreds of times. Always filter out emails from your own address, and from "noreply" and auto-reply senders, before any automated reply step.'})}),`
`,e.jsx(n.h2,{children:"Worked example: Morgan Lettings"}),`
`,e.jsx(n.p,{children:e.jsx(n.em,{children:"Fictional business; figures are an illustrative example."})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Morgan Lettings"}),' in Swansea had an automation, built by a previous freelancer, that sent AI-written replies to tenant repair requests automatically, with no approval. It worked for two months. Then one reply told a tenant that "a contractor will attend tomorrow" when none was booked, and a Gmail password change silently disconnected the automation for 9 days. 37 repair emails went unanswered, including a leak, and nobody noticed.']}),`
`,e.jsx(n.p,{children:e.jsx(n.strong,{children:"The consultant's reliability rebuild:"})}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Approval:"})," AI replies now land as ",e.jsx(n.strong,{children:"drafts"}),` in the property manager's Outlook; acknowledgements ("we've logged your request, reference X") go automatically, as they make no promises.`]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Error handling:"})," failure alerts go to both the consultant and the office; if the AI step fails, the original email is forwarded to the property manager."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Validation:"}),' a filter blocks any draft containing "tomorrow", "today" or a specific date unless the manager approves it.']}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Logging:"})," every request is logged with time received, category and time of reply."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Cost:"})," spam filter before the AI steps, plus a £20 monthly cap on the AI provider account."]}),`
`]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Outcome (illustrative):"})," no unanswered requests in the following six months. A connection failure was spotted and fixed within 2 hours, because alerts went to someone. The monthly log became the basis of a £120/month support retainer."]}),`
`,e.jsx(n.h2,{children:"Tools"}),`
`,e.jsx(r,{type:"changes",title:"Changes fast: checked 3 December 2026",children:e.jsx(n.p,{children:"Approval and error-handling features differ by platform and plan: Zapier's Human in the Loop recipients and autoreplay depend on plan; Make's error handlers and incomplete executions are available on all plans, but check current limits."})}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Feature"}),e.jsx(n.th,{children:"Zapier"}),e.jsx(n.th,{children:"Make"}),e.jsx(n.th,{children:"Approximate UK cost 🔄"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Human approval"})}),e.jsx(n.td,{children:"Human in the Loop step"}),e.jsx(n.td,{children:"Approval via webhook links, or Make AI Agents approval"}),e.jsx(n.td,{children:"Included in plans (limits vary)"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Error alerts"})}),e.jsx(n.td,{children:"Email alerts on failure; Zap history"}),e.jsx(n.td,{children:"Email alerts; scenario history"}),e.jsx(n.td,{children:"Included"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Retry failed runs"})}),e.jsx(n.td,{children:"Autoreplay (paid plans); manual replay"}),e.jsx(n.td,{children:"Break handler + Incomplete executions"}),e.jsx(n.td,{children:"Included"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Logging"})}),e.jsx(n.td,{children:"Google Sheets / Excel / Zapier Tables"}),e.jsx(n.td,{children:"Google Sheets / Excel / Make data stores"}),e.jsx(n.td,{children:"Free–low"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"AI spending caps"})}),e.jsx(n.td,{children:"Set in the AI provider's account (OpenAI, Anthropic, Google)"}),e.jsx(n.td,{children:"Same"}),e.jsx(n.td,{children:"Free to set"})]})]})]}),`
`,e.jsx(n.h2,{children:"Hands-on exercise"}),`
`,e.jsxs(a,{minutes:12,title:"Add approval, a fallback and a log to your build",children:[e.jsxs(n.ol,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Approval (5 minutes)."})," Change your lesson 4.2 or 4.3 automation so that instead of emailing an alert, it ",e.jsx(n.strong,{children:"creates a Gmail or Outlook draft"}),' reply to the customer (using the "Create draft" action), with a subject starting "DRAFT – check before sending".']}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Log (4 minutes)."}),' Add a step that writes a row to a new "Log" tab in your sheet: date and time, job type, urgency (if you added the AI step) and "draft created".']}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Fallback and alert (3 minutes)."})," In Make, add a Break or Resume error handler to the AI step; in Zapier, check that error notification emails are switched on in your settings."]}),`
`]}),e.jsx(n.p,{children:"Then use AI to review your design:"}),e.jsx(i,{text:"Here is my small-business automation: [describe each step]. Review it for reliability. What happens if (a) the AI step fails, (b) the Google connection is disconnected, (c) a spammer submits 500 forms, (d) the AI returns something unexpected? Suggest one specific safeguard for each."}),e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Expected result:"})," a draft reply sitting in your email drafts after a test submission, a new row in the Log tab, and an error handler or alert configured, plus four safeguards from the AI review. The most common one it suggests is a CAPTCHA or spam filter on the form (point c). Note it for your lesson 8.1 build."]})]}),`
`,e.jsx(n.h2,{children:"Common mistakes"}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Auto-sending AI replies to customers from day one."})," Start with approval; relax it only with evidence and the client's agreement."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Silent failures."})," Alerts that go to nobody, or to an unread inbox, are the same as no alerts."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Losing the original on error."})," Always fall back to forwarding the unprocessed item to a person."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"No log."})," Without one you can't check accuracy, prove value or investigate complaints."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"No loop or spam protection."})," Filter your own messages and spam before AI steps, and cap spending."]}),`
`]}),`
`,e.jsx(n.h2,{children:"Key takeaways"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Every production automation needs four safety systems: ",e.jsx(n.strong,{children:"human approval, error handling, logging and cost control"}),"."]}),`
`,e.jsxs(n.li,{children:["The easiest approval for trades owners is a ",e.jsx(n.strong,{children:"draft in their email"}),", ready to check and send."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Never let an error lose an enquiry"}),": alert someone and fall back to the original."]}),`
`,e.jsxs(n.li,{children:["The ",e.jsx(n.strong,{children:"log"})," checks accuracy, investigates problems and proves your value for the retainer."]}),`
`,e.jsxs(n.li,{children:["Filter spam and loops ",e.jsx(n.strong,{children:"before"})," AI steps, and set ",e.jsx(n.strong,{children:"spending caps"}),"."]}),`
`]})]})}function c(s={}){const{wrapper:n}={...l(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(o,{...s})}):o(s)}function t(s,n){throw new Error("Expected component `"+s+"` to be defined: you likely forgot to import, pass, or provide it.")}export{c as default,h as frontmatter};
