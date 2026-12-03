import{s as d,j as e}from"./index-C5YhD3k8.js";const c={title:"Social media content engine with approval workflow",module:8,lesson:"8.9",minutes:5,objectives:["Build a workflow that turns job photos and notes into draft social posts for approval","Keep content honest, consented and in the owner's voice"],lastChecked:"2026-12-03",quiz:"l08-09"};function l(t){const n={code:"code",em:"em",h2:"h2",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...d(),...t.components},{Callout:o,Checklist:r,Exercise:i,PromptBox:a}=n;return o||s("Callout"),r||s("Checklist"),i||s("Exercise"),a||s("PromptBox"),e.jsxs(e.Fragment,{children:[e.jsx(n.h2,{children:"Why this matters"}),`
`,e.jsx(n.p,{children:"Owners know they should post their work but never find the time. This build turns what they already do (taking photos of finished jobs) into a steady stream of approved posts, with almost no extra effort."}),`
`,e.jsx(n.h2,{children:"Core explanation"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-mermaid",children:`flowchart TB
  A["Owner drops job photos<br/>+ 1-line note into a<br/>shared folder or form"] --> B["AI drafts caption<br/>in the owner's voice<br/>+ hashtags + location"]
  B --> C["Draft row in a content<br/>sheet: photo, caption,<br/>status = Draft"]
  C --> D["Owner approves or<br/>edits on phone"]
  D --> E["Approved posts scheduled<br/>(Meta Business Suite<br/>or Buffer)"]
`})}),`
`,e.jsx(n.p,{children:e.jsx(n.strong,{children:"Rules for honest content:"})}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Only ",e.jsx(n.strong,{children:"real photos of the firm's own work"}),'. No AI-generated "finished jobs".']}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Customer consent"})," for photos of their home, and no house numbers, faces or car registrations without permission."]}),`
`,e.jsxs(n.li,{children:["Captions describe ",e.jsx(n.strong,{children:"what was actually done"})," (from the owner's note), never invented features or claims."]}),`
`,e.jsx(n.li,{children:e.jsx(n.strong,{children:"Nothing posts without approval."})}),`
`]}),`
`,e.jsx(a,{text:"Write an Instagram and Facebook caption for [Firm], a [trade] business in [area]. Use the owner's voice from these examples: [2–3 past posts]. Based ONLY on this note: [owner's note]. 60–100 words, one specific detail about the job, a light call to action ('Planning something similar? Message us'), 3–5 local and trade hashtags. No exaggeration, no claims not in the note, no emojis beyond two."}),`
`,e.jsx(r,{id:"l8-9-build",title:"Social content engine build steps",items:["Agree posting frequency (e.g. two posts a week) and the photo consent process","Create the upload folder or form (photos plus a one-line note)","Create the content sheet: date, photos link, note, caption, status","Make scenario: new upload triggers the AI caption step and adds a Draft row","Owner approves by changing status to Approved (or edits the caption)","Approved rows are scheduled via Meta Business Suite or Buffer (manually or by connector)","Test with five past jobs and get the owner's feedback on voice","Document and hand over"]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Test plan:"}),' five past jobs; the owner rates each caption "post as is", "small edit" or "rewrite". Aim for at least four of five needing no more than a small edit.']}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Cost (illustrative):"})," Meta Business Suite is free; Buffer has a free tier and paid plans from a few pounds per channel; AI costs are pennies. Build: 3–5 hours, about £250–£400."]}),`
`,e.jsx(n.h2,{children:"Worked example: Oakwood Joinery"}),`
`,e.jsx(n.p,{children:e.jsx(n.em,{children:"Fictional business; all figures are an illustrative example."})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Oakwood Joinery"}),' in Exeter posted about once every two months. After this build, the owner, Will Hart, drops photos from the van at the end of each job. He now posts twice a week and spends about 10 minutes a week approving posts. Two enquiries a month now mention "saw your post".']}),`
`,e.jsx(n.h2,{children:"Tools"}),`
`,e.jsx(o,{type:"changes",title:"Changes fast: checked 3 December 2026",children:e.jsx(n.p,{children:"Social scheduling tools change plans and limits often. Meta Business Suite remains free for Facebook and Instagram scheduling at the time of checking."})}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Tool"}),e.jsx(n.th,{children:"Role"}),e.jsx(n.th,{children:"Approximate UK cost 🔄"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Meta Business Suite"})}),e.jsx(n.td,{children:"Schedule Facebook and Instagram posts"}),e.jsx(n.td,{children:"Free"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Buffer"})}),e.jsx(n.td,{children:"Multi-platform scheduling"}),e.jsx(n.td,{children:"Free tier; paid from a few pounds per channel per month"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Make + AI step"})}),e.jsx(n.td,{children:"Caption drafting"}),e.jsx(n.td,{children:"Within existing plan; pence per post"})]})]})]}),`
`,e.jsx(n.h2,{children:"Hands-on exercise"}),`
`,e.jsxs(i,{minutes:10,title:"Draft a week of posts",children:[e.jsx(n.p,{children:"Take three photos of anything you've made or fixed (or use example job photos you're allowed to use). Write a one-line note for each and run the caption prompt."}),e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Expected result:"})," three captions that describe only what's in your notes, sound like a real tradesperson, and include a light call to action and local hashtags."]})]}),`
`,e.jsx(n.h2,{children:"Common mistakes"}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsx(n.li,{children:e.jsx(n.strong,{children:"Posting without approval."})}),`
`,e.jsx(n.li,{children:e.jsx(n.strong,{children:"Using AI-generated images as real work."})}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"No photo consent"})," from customers."]}),`
`]}),`
`,e.jsx(n.h2,{children:"Key takeaways"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["The engine turns ",e.jsx(n.strong,{children:"job photos and a one-line note"})," into approved posts."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Real work, real consent, real claims"}),", with ",e.jsx(n.strong,{children:"approval before posting"}),"."]}),`
`,e.jsxs(n.li,{children:["Ten minutes a week of approvals can keep a firm ",e.jsx(n.strong,{children:"visibly active online"}),"."]}),`
`]})]})}function p(t={}){const{wrapper:n}={...d(),...t.components};return n?e.jsx(n,{...t,children:e.jsx(l,{...t})}):l(t)}function s(t,n){throw new Error("Expected component `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{p as default,c as frontmatter};
