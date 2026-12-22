var i=[`blocks`,`inline`,`tables`,`diagrams`];var t=[{id:`md-spoiler`,group:`blocks`,syntax:"```spoiler\ntitle: Ending\n---\nThe butler did it.\n```",insertKey:`markdownFeatures.insert.spoiler`},{id:`md-tabs`,group:`blocks`,syntax:`\`\`\`tabs
label: One

First tab
---
label: Two

Second tab
\`\`\``,insertKey:`markdownFeatures.insert.tabs`},{id:`md-accordion`,group:`blocks`,syntax:"```accordion\ntitle: Details\n---\nOpens and closes.\n```",insertKey:`markdownFeatures.insert.accordion`},{id:`md-kanban`,group:`blocks`,syntax:`\`\`\`kanban
## To do
- Draft @ana !high

## Done
- Outline
\`\`\``,insertKey:`markdownFeatures.insert.kanban`},{id:`md-slide`,group:`blocks`,syntax:`\`\`\`presentation
title: Review
---
# First slide
---
## Second slide
\`\`\``,insertKey:`markdownFeatures.insert.slide`},{id:`md-code`,group:`blocks`,syntax:'```ts title="app.ts" {2} showLineNumbers\nconst a = 1;\nconst b = 2;\n```',insertKey:null},{id:`md-lists`,group:`blocks`,syntax:`a. First
b. Second

i. One
ii. Two`,insertKey:null},{id:`md-embeds`,group:`blocks`,syntax:`https://www.youtube.com/watch?v=…`,insertKey:null},{id:`md-typographic`,group:`inline`,syntax:`"Quotes" -- dashes --- and...`,insertKey:null},{id:`md-inline`,group:`inline`,syntax:`++inserted++ x^2^ H~2~O`,insertKey:null},{id:`md-tables`,group:`tables`,syntax:`[Sales]
| Region || Total |
| ------ | --- | ----- |
| North  | Q1  | 10    |`,insertKey:null},{id:`md-timeline`,group:`diagrams`,syntax:'```timeline\n---\ndate: "2026-01-01"\n\n## Launch\n```',insertKey:`markdownFeatures.insert.timeline`},{id:`md-map`,group:`diagrams`,syntax:"```map\nlat: 9.9281\nlon: -84.0907\nzoom: 12\n```",insertKey:`markdownFeatures.insert.map`},{id:`md-mermaid-export`,group:`diagrams`,syntax:"```mermaid\ngraph LR\n  A --> B\n```",insertKey:null,capability:`page-download`}];export{t as n,i as t};