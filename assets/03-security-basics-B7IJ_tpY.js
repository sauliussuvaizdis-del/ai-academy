import{s as a,j as e}from"./index-C5YhD3k8.js";const l={title:"Security basics: accounts, permissions, API keys, client access",module:9,lesson:"9.3",minutes:8,objectives:["Set up client builds on the client's own accounts with the least access needed","Store and rotate API keys safely and set spending limits","Use multi-factor authentication and a clean offboarding process"],lastChecked:"2026-12-03",quiz:"l09-03"};function o(s){const n={code:"code",em:"em",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...a(),...s.components},{Callout:t,Exercise:r}=n;return t||i("Callout"),r||i("Exercise"),e.jsxs(e.Fragment,{children:[e.jsx(n.h2,{children:"Why this matters"}),`
`,e.jsx(n.p,{children:"Automations hold the keys to a business: email, accounts, customer data and payment details. A careless set-up can expose all of it, and in a small firm one compromised account can mean fraud, lost data and a lost client. Good security habits also make handover clean and show the client you can be trusted with access."}),`
`,e.jsx(n.h2,{children:"Core explanation"}),`
`,e.jsx(n.h3,{children:"Five rules"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"1. Build on the client's accounts, not yours."})," The client owns their Make or Zapier account, AI provider account, Google or Microsoft tenant and phone system. You're invited in as a user. This means they own the data and the build, costs are transparent, and when you part company, nothing breaks."]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"2. Least privilege."})," Give each person and each connection only the access it needs. An automation that drafts emails needs to create drafts, not to delete the mailbox. Prefer shared or service mailboxes (e.g. enquiries@) over the owner's personal inbox where possible."]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"3. Multi-factor authentication (MFA) everywhere."})," Email, automation platforms, AI provider consoles and domain registrars. Use an authenticator app rather than text messages where offered. Email accounts without MFA are the most common way small businesses get compromised."]}),`
`,e.jsx(n.p,{children:e.jsx(n.strong,{children:"4. Treat API keys like the keys to the client's office."})}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Keep them in the automation platform's connection settings or a password manager, ",e.jsx(n.strong,{children:"never"})," in emails, chat messages, documents or spreadsheets."]}),`
`,e.jsxs(n.li,{children:["Create ",e.jsx(n.strong,{children:"one key per build"}),', named clearly ("Make – enquiry auto-responder"), so you can revoke one without breaking others.']}),`
`,e.jsxs(n.li,{children:["Set ",e.jsx(n.strong,{children:"spending limits"})," and usage alerts in the AI provider's console."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Rotate"})," (replace) keys if anyone who had access leaves, or if a key may have been exposed."]}),`
`]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"5. Plan offboarding from day one."})," List every account you have access to. When the project ends (or a client's staff member leaves), remove access and rotate keys."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-mermaid",children:`flowchart TB
  A["Client owns accounts:<br/>Google/Microsoft, Make,<br/>AI provider, phone"] --> B["You invited as user<br/>with least access needed"]
  B --> C["MFA switched on<br/>for every account"]
  C --> D["One named API key<br/>per build, stored in the<br/>platform or password manager"]
  D --> E["Spending caps and<br/>usage alerts set"]
  E --> F["Access list kept;<br/>removed and keys rotated<br/>at offboarding"]
`})}),`
`,e.jsx(n.h3,{children:"A password manager for the client"}),`
`,e.jsx(n.p,{children:"Recommend a business password manager (e.g. 1Password, Bitwarden, Keeper or Dashlane) if the client doesn't have one. Shared vaults let you hand over credentials without them ever appearing in a message, and make offboarding easy."}),`
`,e.jsx(n.h3,{children:"Phishing and the new AI-flavoured fraud"}),`
`,e.jsx(n.p,{children:"AI makes fraudulent emails and voice calls more convincing. Two simple controls protect small firms:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Payment detail changes are confirmed by phone"})," on a known number, never by replying to the email."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Automations never change bank details or make payments"})," based on email content."]}),`
`]}),`
`,e.jsx(t,{type:"tip",children:e.jsxs(n.p,{children:["The UK government's ",e.jsx(n.strong,{children:"Cyber Essentials"})," scheme sets out basic technical controls (firewalls, secure configuration, access control, malware protection and patching). You don't need to certify your clients, but its checklist is a useful benchmark, and getting certified yourself is a credibility boost."]})}),`
`,e.jsx(n.h2,{children:"Worked example: Daniels Plumbing & Heating (continued)"}),`
`,e.jsx(n.p,{children:e.jsx(n.em,{children:"Fictional business; all figures are an illustrative example."})}),`
`,e.jsxs(n.p,{children:["During discovery for ",e.jsx(n.strong,{children:"Daniels Plumbing"})," (lesson 8.1), the consultant found the owner's Gmail had no MFA, the office manager used the same password everywhere, and an old web developer still had admin access to the website."]}),`
`,e.jsx(n.p,{children:"Before building anything, they: switched on MFA for all Google accounts; set up a Bitwarden organisation for shared logins; removed the old developer's access; created the Make account in the business's name with the consultant as a team member; created one AI API key for the auto-responder with a £10 monthly limit; and recorded every account in an access list in the handover pack."}),`
`,e.jsx(n.p,{children:"Six months later, when the office manager left, offboarding took 15 minutes using the list."}),`
`,e.jsx(n.h2,{children:"Tools"}),`
`,e.jsx(t,{type:"changes",title:"Changes fast: checked 3 December 2026",children:e.jsx(n.p,{children:"Password manager and security product pricing changes regularly; most offer business plans per user per month."})}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Tool"}),e.jsx(n.th,{children:"What it's for"}),e.jsx(n.th,{children:"Approximate UK cost 🔄"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"1Password, Bitwarden, Keeper, Dashlane (business)"})}),e.jsx(n.td,{children:"Shared password vaults"}),e.jsx(n.td,{children:"Roughly £3–£8 per user per month"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Google Authenticator, Microsoft Authenticator"})}),e.jsx(n.td,{children:"MFA codes"}),e.jsx(n.td,{children:"Free"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"AI provider consoles"})}),e.jsx(n.td,{children:"API keys, spending limits, usage"}),e.jsx(n.td,{children:"Free to use"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Cyber Essentials"})}),e.jsx(n.td,{children:"Government-backed basic security certification"}),e.jsx(n.td,{children:"Self-assessment from roughly £300 + VAT for micro organisations"})]})]})]}),`
`,e.jsx(n.h2,{children:"Hands-on exercise"}),`
`,e.jsxs(r,{minutes:12,title:"Create a client access and security checklist",children:[e.jsx(n.p,{children:"Write a one-page checklist you'll use at the start and end of every project: accounts in the client's name, your user access, MFA status, API keys created (name, build, limit), password manager in use, payment-change rule agreed, and an offboarding section."}),e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Expected result:"}),' a reusable checklist with at least 12 tick-box items split into "Project start" and "Project end / offboarding", ready to go into your project template.']})]}),`
`,e.jsx(n.h2,{children:"Common mistakes"}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Building in your own accounts."})," The client should own everything."]}),`
`,e.jsx(n.li,{children:e.jsx(n.strong,{children:"Pasting API keys into emails or documents."})}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"No spending caps"})," on AI provider accounts."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"No MFA on email,"})," the most common route to compromise."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Forgetting offboarding,"})," leaving old users and keys active."]}),`
`]}),`
`,e.jsx(n.h2,{children:"Key takeaways"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Client-owned accounts, least privilege and MFA"})," are the foundations."]}),`
`,e.jsxs(n.li,{children:["Treat ",e.jsx(n.strong,{children:"API keys like office keys"}),": one per build, stored safely, capped and rotated."]}),`
`,e.jsxs(n.li,{children:["Keep an ",e.jsx(n.strong,{children:"access list"})," from day one for clean offboarding."]}),`
`,e.jsxs(n.li,{children:["Protect against fraud: ",e.jsx(n.strong,{children:"confirm payment changes by phone"})," and never automate bank-detail changes."]}),`
`]})]})}function d(s={}){const{wrapper:n}={...a(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(o,{...s})}):o(s)}function i(s,n){throw new Error("Expected component `"+s+"` to be defined: you likely forgot to import, pass, or provide it.")}export{d as default,l as frontmatter};
