---
title: "Vite"
description: "You write comfortable code: TypeScript, JSX, many small files. The browser wants plain JavaScript, HTML and CSS. Vite serves your files instantly while you work and packs them neatly when you ship."
head: [{"tag":"title","content":"Vite | Frontend notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"6. Vite","order":6}
---

<nav class="doc-tabs" aria-label="Frontend documents" data-pagefind-ignore><a href="/frontend/handbook/" aria-current="true">Handbook</a><a href="/frontend/interview/">Interview</a><a href="/frontend/visual/">Visual guide</a><a href="/frontend/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>React 19, TypeScript 7 and Vite 8</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Frontend_Learning_Handbook.pdf">Handbook PDF</a></p>

Checked with **Vite 8.4** on Node.js 22. Build and dev server results come from a small React test app. ES modules and the browser side of CORS are in chapters 1 and 2; React itself is in chapter 4.

## 6.1 What Vite is

:::tip[In simple words]
You write comfortable code: TypeScript, JSX, many small files. The browser wants plain JavaScript, HTML and CSS. Vite serves your files instantly while you work and packs them neatly when you ship.
:::

:::note[Technical definition]
**Vite** is a frontend build tool with two parts: a **development server** that serves source files as **native ES modules** with Hot Module Replacement, and a **build command** that bundles the app into optimised static files.
:::

The name (say "veet") is French for "quick". Vite is **not** a framework (React is the UI library), **not** a backend, and **not** a type checker (`tsc` is). SvelteKit and other frameworks use it underneath.

## 6.2 Why build tools exist

:::tip[In simple words]
Ordering 800 small items should not mean 800 parcels. A bundler packs them into a few boxes.
:::

:::note[Technical definition]
A **bundler** starts at an **entry point**, follows every import to build a **dependency graph**, transforms each module and writes a few output files called **chunks**.
:::

Old pages loaded many scripts into one global scope, so files could overwrite each other's variables. ES modules gave each file its own scope, but some problems stayed:

| Problem | What the tool does |
|---|---|
| Hundreds of files, many round trips | Combines modules into chunks |
| Browsers cannot read TypeScript or JSX | Transforms them |
| `import "react"` is a **bare import**, not a URL | Finds the package in `node_modules` |
| Some packages are still CommonJS (`require`) | Converts them to ES modules |
| Large downloads | Minifies, tree shakes, splits |
| Browsers keep old files | Puts a content hash in the name |

**Tree shaking** removes exports that nobody imports. It works because `import` lines can be read without running the code. CommonJS and modules with side effects make it harder.

## 6.3 Vite, webpack and Create React App

:::tip[In simple words]
Older tools cooked the whole menu before opening. Vite opens at once and cooks each dish when it is ordered.
:::

:::note[Technical definition]
A bundle-based dev server builds the app bundle **before** serving it. Vite transforms a module only when the browser **requests** it.
:::

| | webpack dev server, Create React App | Vite |
|---|---|---|
| Dev start | Slower as the app grows | Stays quick |
| After a save | Rebuilds the affected bundle | Sends the changed module |
| Env variables | `process.env.REACT_APP_X` (CRA) | `import.meta.env.VITE_X` |
| `index.html` | In `public/` (CRA) | At the project root |

Create React App was deprecated in February 2025. webpack is still mature, very configurable and used in many large apps.

**What changed in Vite 8** (stable since March 2026): one Rust toolchain. Up to Vite 7, **esbuild** did transforms and pre-bundling, and **Rollup** did the production build. In Vite 8, **Rolldown** bundles in both places, **Oxc** transforms and minifies JavaScript, and **Lightning CSS** minifies CSS. It needs Node.js 20.19+ or 22.12+.

## 6.4 The dev server

:::tip[In simple words]
The browser follows your `import` lines and asks Vite for each file, one by one. A page you never open is never prepared.
:::

:::note[Technical definition]
The dev server treats each source file as an ES module URL. On request it runs the file through a **plugin pipeline** (resolve, load, transform) and answers with JavaScript.
:::

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 6.4 The dev server" style="--w:590px"><svg id="d4c16982dfec1" width="100%" xmlns="http://www.w3.org/2000/svg" style="max-width: 590px;" viewBox="-50 -10 590 471" role="graphics-document document" aria-roledescription="sequence"><g><rect x="340" y="385" fill="#eaeaea" stroke="#666" width="150" height="65" name="V" rx="3" ry="3" class="actor actor-bottom"></rect><text x="415" y="417.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box" style="text-anchor: middle; font-size: 16px; font-weight: 400;"><tspan x="415" dy="0">Vite</tspan></text></g><g><rect x="0" y="385" fill="#eaeaea" stroke="#666" width="150" height="65" name="B" rx="3" ry="3" class="actor actor-bottom"></rect><text x="75" y="417.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box" style="text-anchor: middle; font-size: 16px; font-weight: 400;"><tspan x="75" dy="0">Browser</tspan></text></g><g><line id="actor57" x1="415" y1="65" x2="415" y2="385" class="actor-line 200" stroke-width="0.5px" stroke="#999" name="V" data-et="life-line" data-id="V"></line><g id="root-57" data-et="participant" data-type="participant" data-id="V"><rect x="340" y="0" fill="#eaeaea" stroke="#666" width="150" height="65" name="V" rx="3" ry="3" class="actor actor-top"></rect><text x="415" y="32.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box" style="text-anchor: middle; font-size: 16px; font-weight: 400;"><tspan x="415" dy="0">Vite</tspan></text></g></g><g><line id="actor56" x1="75" y1="65" x2="75" y2="385" class="actor-line 200" stroke-width="0.5px" stroke="#999" name="B" data-et="life-line" data-id="B"></line><g id="root-56" data-et="participant" data-type="participant" data-id="B"><rect x="0" y="0" fill="#eaeaea" stroke="#666" width="150" height="65" name="B" rx="3" ry="3" class="actor actor-top"></rect><text x="75" y="32.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box" style="text-anchor: middle; font-size: 16px; font-weight: 400;"><tspan x="75" dy="0">Browser</tspan></text></g></g><style>#d4c16982dfec1{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d4c16982dfec1 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d4c16982dfec1 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d4c16982dfec1 .error-icon{fill:var(--d-fill-3);}#d4c16982dfec1 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d4c16982dfec1 .edge-thickness-normal{stroke-width:1px;}#d4c16982dfec1 .edge-thickness-thick{stroke-width:3.5px;}#d4c16982dfec1 .edge-pattern-solid{stroke-dasharray:0;}#d4c16982dfec1 .edge-thickness-invisible{stroke-width:0;fill:none;}#d4c16982dfec1 .edge-pattern-dashed{stroke-dasharray:3;}#d4c16982dfec1 .edge-pattern-dotted{stroke-dasharray:2;}#d4c16982dfec1 .marker{fill:var(--d-line);stroke:var(--d-line);}#d4c16982dfec1 .marker.cross{stroke:var(--d-line);}#d4c16982dfec1 svg{font-family:Inter Variable;font-size:14px;}#d4c16982dfec1 p{margin:0;}#d4c16982dfec1 .actor{stroke:var(--d-border);fill:var(--d-fill);stroke-width:1;}#d4c16982dfec1 rect.actor.outer-path[data-look="neo"]{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d4c16982dfec1 rect.note[data-look="neo"]{stroke:var(--d-border);fill:var(--d-fill-2);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d4c16982dfec1 text.actor&gt;tspan{fill:var(--d-text);stroke:none;}#d4c16982dfec1 .actor-line{stroke:var(--d-line);}#d4c16982dfec1 .innerArc{stroke-width:1.5;stroke-dasharray:none;}#d4c16982dfec1 .messageLine0{stroke-width:1.5;stroke-dasharray:none;stroke:var(--d-text);}#d4c16982dfec1 .messageLine1{stroke-width:1.5;stroke-dasharray:2,2;stroke:var(--d-text);}#d4c16982dfec1 [id$="-arrowhead"] path{fill:var(--d-text);stroke:var(--d-text);}#d4c16982dfec1 .sequenceNumber{fill:#7e7d7c;}#d4c16982dfec1 [id$="-sequencenumber"]{fill:var(--d-text);}#d4c16982dfec1 [id$="-crosshead"] path{fill:var(--d-text);stroke:var(--d-text);}#d4c16982dfec1 .messageText{fill:var(--d-text);stroke:none;}#d4c16982dfec1 .labelBox{stroke:var(--d-border);fill:var(--d-fill-2);filter:none;}#d4c16982dfec1 .labelText,#d4c16982dfec1 .labelText&gt;tspan{fill:var(--d-text);stroke:none;}#d4c16982dfec1 .loopText,#d4c16982dfec1 .loopText&gt;tspan{fill:var(--d-text);stroke:none;}#d4c16982dfec1 .sectionTitle,#d4c16982dfec1 .sectionTitle&gt;tspan{fill:var(--d-text);stroke:none;}#d4c16982dfec1 .loopLine{stroke-width:2px;stroke-dasharray:2,2;stroke:var(--d-border);fill:var(--d-border);}#d4c16982dfec1 .note{stroke:var(--d-border);fill:var(--d-fill-2);}#d4c16982dfec1 .noteText,#d4c16982dfec1 .noteText&gt;tspan{fill:var(--d-text);stroke:none;font-weight:normal;}#d4c16982dfec1 .activation0{fill:var(--d-fill-2);stroke:hsl(210, 2.2222222222%, 72.3529411765%);}#d4c16982dfec1 .activation1{fill:var(--d-fill-2);stroke:hsl(210, 2.2222222222%, 72.3529411765%);}#d4c16982dfec1 .activation2{fill:var(--d-fill-2);stroke:hsl(210, 2.2222222222%, 72.3529411765%);}#d4c16982dfec1 .actorPopupMenu{position:absolute;}#d4c16982dfec1 .actorPopupMenuPanel{position:absolute;fill:var(--d-fill);box-shadow:0px 8px 16px 0px rgba(0,0,0,0.2);filter:drop-shadow(3px 5px 2px rgb(0 0 0 / 0.4));}#d4c16982dfec1 .actor-man circle,#d4c16982dfec1 line{fill:var(--d-fill);stroke-width:2px;}#d4c16982dfec1 g rect.rect{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));stroke:var(--d-border);}#d4c16982dfec1 .node .neo-node{stroke:var(--d-border);}#d4c16982dfec1 [data-look="neo"].node rect,#d4c16982dfec1 [data-look="neo"].cluster rect,#d4c16982dfec1 [data-look="neo"].node polygon{stroke:url(#d4c16982dfec1-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d4c16982dfec1 [data-look="neo"].swimlane.cluster rect{filter:none;}#d4c16982dfec1 [data-look="neo"].node path{stroke:url(#d4c16982dfec1-gradient);stroke-width:1px;}#d4c16982dfec1 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d4c16982dfec1 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d4c16982dfec1 [data-look="neo"].node circle{stroke:url(#d4c16982dfec1-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d4c16982dfec1 [data-look="neo"].node circle .state-start{fill:#000000;}#d4c16982dfec1 [data-look="neo"].icon-shape .icon{fill:url(#d4c16982dfec1-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d4c16982dfec1 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d4c16982dfec1-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d4c16982dfec1 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g></g><defs><symbol id="d4c16982dfec1-computer" width="24" height="24"><path transform="scale(.5)" d="M2 2v13h20v-13h-20zm18 11h-16v-9h16v9zm-10.228 6l.466-1h3.524l.467 1h-4.457zm14.228 3h-24l2-6h2.104l-1.33 4h18.45l-1.297-4h2.073l2 6zm-5-10h-14v-7h14v7z"></path></symbol></defs><defs><symbol id="d4c16982dfec1-database" fill-rule="evenodd" clip-rule="evenodd"><path transform="scale(.5)" d="M12.258.001l.256.004.255.005.253.008.251.01.249.012.247.015.246.016.242.019.241.02.239.023.236.024.233.027.231.028.229.031.225.032.223.034.22.036.217.038.214.04.211.041.208.043.205.045.201.046.198.048.194.05.191.051.187.053.183.054.18.056.175.057.172.059.168.06.163.061.16.063.155.064.15.066.074.033.073.033.071.034.07.034.069.035.068.035.067.035.066.035.064.036.064.036.062.036.06.036.06.037.058.037.058.037.055.038.055.038.053.038.052.038.051.039.05.039.048.039.047.039.045.04.044.04.043.04.041.04.04.041.039.041.037.041.036.041.034.041.033.042.032.042.03.042.029.042.027.042.026.043.024.043.023.043.021.043.02.043.018.044.017.043.015.044.013.044.012.044.011.045.009.044.007.045.006.045.004.045.002.045.001.045v17l-.001.045-.002.045-.004.045-.006.045-.007.045-.009.044-.011.045-.012.044-.013.044-.015.044-.017.043-.018.044-.02.043-.021.043-.023.043-.024.043-.026.043-.027.042-.029.042-.03.042-.032.042-.033.042-.034.041-.036.041-.037.041-.039.041-.04.041-.041.04-.043.04-.044.04-.045.04-.047.039-.048.039-.05.039-.051.039-.052.038-.053.038-.055.038-.055.038-.058.037-.058.037-.06.037-.06.036-.062.036-.064.036-.064.036-.066.035-.067.035-.068.035-.069.035-.07.034-.071.034-.073.033-.074.033-.15.066-.155.064-.16.063-.163.061-.168.06-.172.059-.175.057-.18.056-.183.054-.187.053-.191.051-.194.05-.198.048-.201.046-.205.045-.208.043-.211.041-.214.04-.217.038-.22.036-.223.034-.225.032-.229.031-.231.028-.233.027-.236.024-.239.023-.241.02-.242.019-.246.016-.247.015-.249.012-.251.01-.253.008-.255.005-.256.004-.258.001-.258-.001-.256-.004-.255-.005-.253-.008-.251-.01-.249-.012-.247-.015-.245-.016-.243-.019-.241-.02-.238-.023-.236-.024-.234-.027-.231-.028-.228-.031-.226-.032-.223-.034-.22-.036-.217-.038-.214-.04-.211-.041-.208-.043-.204-.045-.201-.046-.198-.048-.195-.05-.19-.051-.187-.053-.184-.054-.179-.056-.176-.057-.172-.059-.167-.06-.164-.061-.159-.063-.155-.064-.151-.066-.074-.033-.072-.033-.072-.034-.07-.034-.069-.035-.068-.035-.067-.035-.066-.035-.064-.036-.063-.036-.062-.036-.061-.036-.06-.037-.058-.037-.057-.037-.056-.038-.055-.038-.053-.038-.052-.038-.051-.039-.049-.039-.049-.039-.046-.039-.046-.04-.044-.04-.043-.04-.041-.04-.04-.041-.039-.041-.037-.041-.036-.041-.034-.041-.033-.042-.032-.042-.03-.042-.029-.042-.027-.042-.026-.043-.024-.043-.023-.043-.021-.043-.02-.043-.018-.044-.017-.043-.015-.044-.013-.044-.012-.044-.011-.045-.009-.044-.007-.045-.006-.045-.004-.045-.002-.045-.001-.045v-17l.001-.045.002-.045.004-.045.006-.045.007-.045.009-.044.011-.045.012-.044.013-.044.015-.044.017-.043.018-.044.02-.043.021-.043.023-.043.024-.043.026-.043.027-.042.029-.042.03-.042.032-.042.033-.042.034-.041.036-.041.037-.041.039-.041.04-.041.041-.04.043-.04.044-.04.046-.04.046-.039.049-.039.049-.039.051-.039.052-.038.053-.038.055-.038.056-.038.057-.037.058-.037.06-.037.061-.036.062-.036.063-.036.064-.036.066-.035.067-.035.068-.035.069-.035.07-.034.072-.034.072-.033.074-.033.151-.066.155-.064.159-.063.164-.061.167-.06.172-.059.176-.057.179-.056.184-.054.187-.053.19-.051.195-.05.198-.048.201-.046.204-.045.208-.043.211-.041.214-.04.217-.038.22-.036.223-.034.226-.032.228-.031.231-.028.234-.027.236-.024.238-.023.241-.02.243-.019.245-.016.247-.015.249-.012.251-.01.253-.008.255-.005.256-.004.258-.001.258.001zm-9.258 20.499v.01l.001.021.003.021.004.022.005.021.006.022.007.022.009.023.01.022.011.023.012.023.013.023.015.023.016.024.017.023.018.024.019.024.021.024.022.025.023.024.024.025.052.049.056.05.061.051.066.051.07.051.075.051.079.052.084.052.088.052.092.052.097.052.102.051.105.052.11.052.114.051.119.051.123.051.127.05.131.05.135.05.139.048.144.049.147.047.152.047.155.047.16.045.163.045.167.043.171.043.176.041.178.041.183.039.187.039.19.037.194.035.197.035.202.033.204.031.209.03.212.029.216.027.219.025.222.024.226.021.23.02.233.018.236.016.24.015.243.012.246.01.249.008.253.005.256.004.259.001.26-.001.257-.004.254-.005.25-.008.247-.011.244-.012.241-.014.237-.016.233-.018.231-.021.226-.021.224-.024.22-.026.216-.027.212-.028.21-.031.205-.031.202-.034.198-.034.194-.036.191-.037.187-.039.183-.04.179-.04.175-.042.172-.043.168-.044.163-.045.16-.046.155-.046.152-.047.148-.048.143-.049.139-.049.136-.05.131-.05.126-.05.123-.051.118-.052.114-.051.11-.052.106-.052.101-.052.096-.052.092-.052.088-.053.083-.051.079-.052.074-.052.07-.051.065-.051.06-.051.056-.05.051-.05.023-.024.023-.025.021-.024.02-.024.019-.024.018-.024.017-.024.015-.023.014-.024.013-.023.012-.023.01-.023.01-.022.008-.022.006-.022.006-.022.004-.022.004-.021.001-.021.001-.021v-4.127l-.077.055-.08.053-.083.054-.085.053-.087.052-.09.052-.093.051-.095.05-.097.05-.1.049-.102.049-.105.048-.106.047-.109.047-.111.046-.114.045-.115.045-.118.044-.12.043-.122.042-.124.042-.126.041-.128.04-.13.04-.132.038-.134.038-.135.037-.138.037-.139.035-.142.035-.143.034-.144.033-.147.032-.148.031-.15.03-.151.03-.153.029-.154.027-.156.027-.158.026-.159.025-.161.024-.162.023-.163.022-.165.021-.166.02-.167.019-.169.018-.169.017-.171.016-.173.015-.173.014-.175.013-.175.012-.177.011-.178.01-.179.008-.179.008-.181.006-.182.005-.182.004-.184.003-.184.002h-.37l-.184-.002-.184-.003-.182-.004-.182-.005-.181-.006-.179-.008-.179-.008-.178-.01-.176-.011-.176-.012-.175-.013-.173-.014-.172-.015-.171-.016-.17-.017-.169-.018-.167-.019-.166-.02-.165-.021-.163-.022-.162-.023-.161-.024-.159-.025-.157-.026-.156-.027-.155-.027-.153-.029-.151-.03-.15-.03-.148-.031-.146-.032-.145-.033-.143-.034-.141-.035-.14-.035-.137-.037-.136-.037-.134-.038-.132-.038-.13-.04-.128-.04-.126-.041-.124-.042-.122-.042-.12-.044-.117-.043-.116-.045-.113-.045-.112-.046-.109-.047-.106-.047-.105-.048-.102-.049-.1-.049-.097-.05-.095-.05-.093-.052-.09-.051-.087-.052-.085-.053-.083-.054-.08-.054-.077-.054v4.127zm0-5.654v.011l.001.021.003.021.004.021.005.022.006.022.007.022.009.022.01.022.011.023.012.023.013.023.015.024.016.023.017.024.018.024.019.024.021.024.022.024.023.025.024.024.052.05.056.05.061.05.066.051.07.051.075.052.079.051.084.052.088.052.092.052.097.052.102.052.105.052.11.051.114.051.119.052.123.05.127.051.131.05.135.049.139.049.144.048.147.048.152.047.155.046.16.045.163.045.167.044.171.042.176.042.178.04.183.04.187.038.19.037.194.036.197.034.202.033.204.032.209.03.212.028.216.027.219.025.222.024.226.022.23.02.233.018.236.016.24.014.243.012.246.01.249.008.253.006.256.003.259.001.26-.001.257-.003.254-.006.25-.008.247-.01.244-.012.241-.015.237-.016.233-.018.231-.02.226-.022.224-.024.22-.025.216-.027.212-.029.21-.03.205-.032.202-.033.198-.035.194-.036.191-.037.187-.039.183-.039.179-.041.175-.042.172-.043.168-.044.163-.045.16-.045.155-.047.152-.047.148-.048.143-.048.139-.05.136-.049.131-.05.126-.051.123-.051.118-.051.114-.052.11-.052.106-.052.101-.052.096-.052.092-.052.088-.052.083-.052.079-.052.074-.051.07-.052.065-.051.06-.05.056-.051.051-.049.023-.025.023-.024.021-.025.02-.024.019-.024.018-.024.017-.024.015-.023.014-.023.013-.024.012-.022.01-.023.01-.023.008-.022.006-.022.006-.022.004-.021.004-.022.001-.021.001-.021v-4.139l-.077.054-.08.054-.083.054-.085.052-.087.053-.09.051-.093.051-.095.051-.097.05-.1.049-.102.049-.105.048-.106.047-.109.047-.111.046-.114.045-.115.044-.118.044-.12.044-.122.042-.124.042-.126.041-.128.04-.13.039-.132.039-.134.038-.135.037-.138.036-.139.036-.142.035-.143.033-.144.033-.147.033-.148.031-.15.03-.151.03-.153.028-.154.028-.156.027-.158.026-.159.025-.161.024-.162.023-.163.022-.165.021-.166.02-.167.019-.169.018-.169.017-.171.016-.173.015-.173.014-.175.013-.175.012-.177.011-.178.009-.179.009-.179.007-.181.007-.182.005-.182.004-.184.003-.184.002h-.37l-.184-.002-.184-.003-.182-.004-.182-.005-.181-.007-.179-.007-.179-.009-.178-.009-.176-.011-.176-.012-.175-.013-.173-.014-.172-.015-.171-.016-.17-.017-.169-.018-.167-.019-.166-.02-.165-.021-.163-.022-.162-.023-.161-.024-.159-.025-.157-.026-.156-.027-.155-.028-.153-.028-.151-.03-.15-.03-.148-.031-.146-.033-.145-.033-.143-.033-.141-.035-.14-.036-.137-.036-.136-.037-.134-.038-.132-.039-.13-.039-.128-.04-.126-.041-.124-.042-.122-.043-.12-.043-.117-.044-.116-.044-.113-.046-.112-.046-.109-.046-.106-.047-.105-.048-.102-.049-.1-.049-.097-.05-.095-.051-.093-.051-.09-.051-.087-.053-.085-.052-.083-.054-.08-.054-.077-.054v4.139zm0-5.666v.011l.001.02.003.022.004.021.005.022.006.021.007.022.009.023.01.022.011.023.012.023.013.023.015.023.016.024.017.024.018.023.019.024.021.025.022.024.023.024.024.025.052.05.056.05.061.05.066.051.07.051.075.052.079.051.084.052.088.052.092.052.097.052.102.052.105.051.11.052.114.051.119.051.123.051.127.05.131.05.135.05.139.049.144.048.147.048.152.047.155.046.16.045.163.045.167.043.171.043.176.042.178.04.183.04.187.038.19.037.194.036.197.034.202.033.204.032.209.03.212.028.216.027.219.025.222.024.226.021.23.02.233.018.236.017.24.014.243.012.246.01.249.008.253.006.256.003.259.001.26-.001.257-.003.254-.006.25-.008.247-.01.244-.013.241-.014.237-.016.233-.018.231-.02.226-.022.224-.024.22-.025.216-.027.212-.029.21-.03.205-.032.202-.033.198-.035.194-.036.191-.037.187-.039.183-.039.179-.041.175-.042.172-.043.168-.044.163-.045.16-.045.155-.047.152-.047.148-.048.143-.049.139-.049.136-.049.131-.051.126-.05.123-.051.118-.052.114-.051.11-.052.106-.052.101-.052.096-.052.092-.052.088-.052.083-.052.079-.052.074-.052.07-.051.065-.051.06-.051.056-.05.051-.049.023-.025.023-.025.021-.024.02-.024.019-.024.018-.024.017-.024.015-.023.014-.024.013-.023.012-.023.01-.022.01-.023.008-.022.006-.022.006-.022.004-.022.004-.021.001-.021.001-.021v-4.153l-.077.054-.08.054-.083.053-.085.053-.087.053-.09.051-.093.051-.095.051-.097.05-.1.049-.102.048-.105.048-.106.048-.109.046-.111.046-.114.046-.115.044-.118.044-.12.043-.122.043-.124.042-.126.041-.128.04-.13.039-.132.039-.134.038-.135.037-.138.036-.139.036-.142.034-.143.034-.144.033-.147.032-.148.032-.15.03-.151.03-.153.028-.154.028-.156.027-.158.026-.159.024-.161.024-.162.023-.163.023-.165.021-.166.02-.167.019-.169.018-.169.017-.171.016-.173.015-.173.014-.175.013-.175.012-.177.01-.178.01-.179.009-.179.007-.181.006-.182.006-.182.004-.184.003-.184.001-.185.001-.185-.001-.184-.001-.184-.003-.182-.004-.182-.006-.181-.006-.179-.007-.179-.009-.178-.01-.176-.01-.176-.012-.175-.013-.173-.014-.172-.015-.171-.016-.17-.017-.169-.018-.167-.019-.166-.02-.165-.021-.163-.023-.162-.023-.161-.024-.159-.024-.157-.026-.156-.027-.155-.028-.153-.028-.151-.03-.15-.03-.148-.032-.146-.032-.145-.033-.143-.034-.141-.034-.14-.036-.137-.036-.136-.037-.134-.038-.132-.039-.13-.039-.128-.041-.126-.041-.124-.041-.122-.043-.12-.043-.117-.044-.116-.044-.113-.046-.112-.046-.109-.046-.106-.048-.105-.048-.102-.048-.1-.05-.097-.049-.095-.051-.093-.051-.09-.052-.087-.052-.085-.053-.083-.053-.08-.054-.077-.054v4.153zm8.74-8.179l-.257.004-.254.005-.25.008-.247.011-.244.012-.241.014-.237.016-.233.018-.231.021-.226.022-.224.023-.22.026-.216.027-.212.028-.21.031-.205.032-.202.033-.198.034-.194.036-.191.038-.187.038-.183.04-.179.041-.175.042-.172.043-.168.043-.163.045-.16.046-.155.046-.152.048-.148.048-.143.048-.139.049-.136.05-.131.05-.126.051-.123.051-.118.051-.114.052-.11.052-.106.052-.101.052-.096.052-.092.052-.088.052-.083.052-.079.052-.074.051-.07.052-.065.051-.06.05-.056.05-.051.05-.023.025-.023.024-.021.024-.02.025-.019.024-.018.024-.017.023-.015.024-.014.023-.013.023-.012.023-.01.023-.01.022-.008.022-.006.023-.006.021-.004.022-.004.021-.001.021-.001.021.001.021.001.021.004.021.004.022.006.021.006.023.008.022.01.022.01.023.012.023.013.023.014.023.015.024.017.023.018.024.019.024.02.025.021.024.023.024.023.025.051.05.056.05.06.05.065.051.07.052.074.051.079.052.083.052.088.052.092.052.096.052.101.052.106.052.11.052.114.052.118.051.123.051.126.051.131.05.136.05.139.049.143.048.148.048.152.048.155.046.16.046.163.045.168.043.172.043.175.042.179.041.183.04.187.038.191.038.194.036.198.034.202.033.205.032.21.031.212.028.216.027.22.026.224.023.226.022.231.021.233.018.237.016.241.014.244.012.247.011.25.008.254.005.257.004.26.001.26-.001.257-.004.254-.005.25-.008.247-.011.244-.012.241-.014.237-.016.233-.018.231-.021.226-.022.224-.023.22-.026.216-.027.212-.028.21-.031.205-.032.202-.033.198-.034.194-.036.191-.038.187-.038.183-.04.179-.041.175-.042.172-.043.168-.043.163-.045.16-.046.155-.046.152-.048.148-.048.143-.048.139-.049.136-.05.131-.05.126-.051.123-.051.118-.051.114-.052.11-.052.106-.052.101-.052.096-.052.092-.052.088-.052.083-.052.079-.052.074-.051.07-.052.065-.051.06-.05.056-.05.051-.05.023-.025.023-.024.021-.024.02-.025.019-.024.018-.024.017-.023.015-.024.014-.023.013-.023.012-.023.01-.023.01-.022.008-.022.006-.023.006-.021.004-.022.004-.021.001-.021.001-.021-.001-.021-.001-.021-.004-.021-.004-.022-.006-.021-.006-.023-.008-.022-.01-.022-.01-.023-.012-.023-.013-.023-.014-.023-.015-.024-.017-.023-.018-.024-.019-.024-.02-.025-.021-.024-.023-.024-.023-.025-.051-.05-.056-.05-.06-.05-.065-.051-.07-.052-.074-.051-.079-.052-.083-.052-.088-.052-.092-.052-.096-.052-.101-.052-.106-.052-.11-.052-.114-.052-.118-.051-.123-.051-.126-.051-.131-.05-.136-.05-.139-.049-.143-.048-.148-.048-.152-.048-.155-.046-.16-.046-.163-.045-.168-.043-.172-.043-.175-.042-.179-.041-.183-.04-.187-.038-.191-.038-.194-.036-.198-.034-.202-.033-.205-.032-.21-.031-.212-.028-.216-.027-.22-.026-.224-.023-.226-.022-.231-.021-.233-.018-.237-.016-.241-.014-.244-.012-.247-.011-.25-.008-.254-.005-.257-.004-.26-.001-.26.001z"></path></symbol></defs><defs><symbol id="d4c16982dfec1-clock" width="24" height="24"><path transform="scale(.5)" d="M12 2c5.514 0 10 4.486 10 10s-4.486 10-10 10-10-4.486-10-10 4.486-10 10-10zm0-2c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm5.848 12.459c.202.038.202.333.001.372-1.907.361-6.045 1.111-6.547 1.111-.719 0-1.301-.582-1.301-1.301 0-.512.77-5.447 1.125-7.445.034-.192.312-.181.343.014l.985 6.238 5.394 1.011z"></path></symbol></defs><defs><marker id="d4c16982dfec1-arrowhead" refX="7.9" refY="5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path d="M -1 0 L 10 5 L 0 10 z"></path></marker></defs><defs><marker id="d4c16982dfec1-crosshead" markerWidth="15" markerHeight="8" orient="auto" refX="4" refY="4.5"><path fill="none" stroke="#000000" stroke-width="1pt" d="M 1,2 L 6,7 M 6,2 L 1,7" style="stroke-dasharray: 0, 0;"></path></marker></defs><defs><marker id="d4c16982dfec1-filled-head" refX="15.5" refY="7" markerWidth="20" markerHeight="28" orient="auto"><path d="M 18,7 L9,13 L14,7 L9,1 Z"></path></marker></defs><defs><marker id="d4c16982dfec1-sequencenumber" refX="15" refY="15" markerWidth="60" markerHeight="40" orient="auto"><circle cx="15" cy="15" r="6"></circle></marker></defs><defs><marker id="d4c16982dfec1-solidTopArrowHead" refX="7.9" refY="7.25" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path d="M 0 0 L 10 8 L 0 8 z"></path></marker></defs><defs><marker id="d4c16982dfec1-solidBottomArrowHead" refX="7.9" refY="0.75" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path d="M 0 0 L 10 0 L 0 8 z"></path></marker></defs><defs><marker id="d4c16982dfec1-stickTopArrowHead" refX="7.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path d="M 0 0 L 7 7" stroke="black" stroke-width="1.5" fill="none"></path></marker></defs><defs><marker id="d4c16982dfec1-stickBottomArrowHead" refX="7.5" refY="0" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path d="M 0 7 L 7 0" stroke="black" stroke-width="1.5" fill="none"></path></marker></defs><text x="244" y="80" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">GET /</text><line x1="76" y1="115" x2="411" y2="115" class="messageLine0" data-et="message" data-id="i0" data-from="B" data-to="V" stroke-width="2" stroke="none" marker-end="url(#d4c16982dfec1-arrowhead)" style="fill: none;"></line><text x="247" y="130" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">index.html</text><line x1="414" y1="165" x2="79" y2="165" class="messageLine1" data-et="message" data-id="i1" data-from="V" data-to="B" stroke-width="2" stroke="none" marker-end="url(#d4c16982dfec1-arrowhead)" style="stroke-dasharray: 3, 3; fill: none;"></line><text x="244" y="180" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">GET /src/main.tsx</text><line x1="76" y1="215" x2="411" y2="215" class="messageLine0" data-et="message" data-id="i2" data-from="B" data-to="V" stroke-width="2" stroke="none" marker-end="url(#d4c16982dfec1-arrowhead)" style="fill: none;"></line><text x="247" y="230" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">JavaScript, types and JSX removed</text><line x1="414" y1="265" x2="79" y2="265" class="messageLine1" data-et="message" data-id="i3" data-from="V" data-to="B" stroke-width="2" stroke="none" marker-end="url(#d4c16982dfec1-arrowhead)" style="stroke-dasharray: 3, 3; fill: none;"></line><text x="244" y="280" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">GET /src/App.tsx</text><line x1="76" y1="315" x2="411" y2="315" class="messageLine0" data-et="message" data-id="i4" data-from="B" data-to="V" stroke-width="2" stroke="none" marker-end="url(#d4c16982dfec1-arrowhead)" style="fill: none;"></line><text x="247" y="330" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">JavaScript</text><line x1="414" y1="365" x2="79" y2="365" class="messageLine1" data-et="message" data-id="i5" data-from="V" data-to="B" stroke-width="2" stroke="none" marker-end="url(#d4c16982dfec1-arrowhead)" style="stroke-dasharray: 3, 3; fill: none;"></line></svg></div>

In a transformed file, `"react"` becomes a URL such as `/node_modules/.vite/deps/react.js?v=...`, an alias such as `@/pages` becomes `/src/pages`, and hot-update code is added.

**Dependency pre-bundling.** Your files change often; libraries almost never do. So Vite bundles the packages once into `node_modules/.vite`. This does two jobs: it converts CommonJS to ES modules, and it merges packages with many internal files, so there are fewer requests. It happens only in development and is **not** the production build. The cache is rebuilt when the lockfile, patches, related config or `NODE_ENV` change. If a dependency looks stale, run `npx vite --force`. `optimizeDeps` controls it by hand, which is rarely needed.

**Caching in development**, measured on the test app:

| File | `Cache-Control` | Next reload |
|---|---|---|
| Pre-bundled package | `max-age=31536000,immutable` | From the browser cache; a new `?v=` replaces it |
| `/src/main.tsx` | `no-cache` | Asks again and gets `304 Not Modified` |

`no-cache` does not mean "do not store". It means "ask before using".

:::caution[Good to know]{icon="add-document"}
A very large app can make thousands of requests on a full reload. Vite 8 has an experimental **Full Bundle Mode** for development. It is off.
:::

## 6.5 HMR and Fast Refresh

:::tip[In simple words]
You change one tyre while the passengers stay seated. Save a file, only that piece is swapped, and the text in your form stays.
:::

:::note[Technical definition]
**Hot Module Replacement (HMR)** replaces changed modules in a running page. The server sends a message over a **WebSocket**; the browser imports the new module, and the nearest **HMR boundary** (a module that accepts updates) applies it.
:::

**React Fast Refresh**, from `@vitejs/plugin-react`, is HMR that keeps hook state. A file is a safe boundary when its exports are **components**. An unchanged simple constant such as `PAGE_SIZE = 20` is also fine (tested). An exported object, array or helper function, or a changed constant, sends the update to the importers or reloads the page. Moving such exports to their own file is the safe habit. State is also lost when you change the order of hooks, and in class components.

Plain modules can use the HMR API. The block is removed from the build:

```ts
const timer = setInterval(() => console.log("tick"), 1000);
if (import.meta.hot) {
  import.meta.hot.dispose(() => clearInterval(timer)); // clean up the old version
  import.meta.hot.accept();                            // this module updates itself
}
```

**Trap:** without `dispose`, each save adds one more timer.

## 6.6 The project and its commands

:::tip[In simple words]
One page at the top, your code in `src`, untouched files in `public`, and three commands.
:::

:::note[Technical definition]
The **project root** is the folder with `index.html`, which is the **entry** of the module graph. `vite` starts the dev server, `vite build` writes `dist/`, and `vite preview` serves `dist/` locally.
:::

```bash
npm create vite@latest my-app -- --template react-ts   # -- passes the flag on
cd my-app && npm install
npm run dev                          # http://localhost:5173
npm run dev -- --port 3000 --host    # --host: reachable from your phone
npm run build && npm run preview     # check the real files on port 4173
```

| Path | Role |
|---|---|
| `index.html` | Holds `<script type="module" src="/src/main.tsx">` |
| `src/` | Code that Vite processes |
| `public/` | Copied unchanged |
| `vite.config.ts` | Settings |
| `dist/`, `node_modules/` | Generated; never commit |

`%VITE_APP_TITLE%` inside `index.html` is replaced by the variable's value; an unknown name stays as written, and the build prints a warning. If port 5173 is busy, Vite takes the next one. Set `server.strictPort: true` to fail instead, which helps when the backend allows one exact origin.

`preview` is for checking only. It is not a production server.

## 6.7 TypeScript and other imports

:::tip[In simple words]
Vite throws the types away. It does not check them.
:::

:::note[Technical definition]
Vite only **transpiles**: each file is stripped of types on its own. Type checking is a separate `tsc` step.
:::

In the test, `const x: number = "free"` built without complaint. So the usual script is `"build": "tsc -b && vite build"`, and CI must run it. Because files are handled one at a time, set `isolatedModules: true` and use `import type`.

| Import | Gives |
|---|---|
| `"./index.css"` | Global styles |
| `"./Card.module.css"` | An object of scoped class names |
| `"./logo.png"` | The final URL as a string |
| `"./data.json"` | The parsed data |
| `"./prompt.txt?raw"` | The file as text; `?url` gives its URL |
| `import.meta.glob("./pages/*.tsx")` | A map from path to lazy import; the pattern must be a literal |

## 6.8 Configuration and plugins

:::tip[In simple words]
One settings file. Plugins teach Vite new skills, such as React or Tailwind.
:::

:::note[Technical definition]
`vite.config.ts` exports an object, or a function of `{ command, mode }`. `command` is `"serve"` or `"build"`. A **plugin** is an object with a `name` and **hooks**: Rollup-style `resolveId`, `load`, `transform`, plus Vite hooks such as `configureServer`.
:::

```ts
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), ""); // "" loads every variable
  return {
    plugins: [react()],
    resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
    server: {
      proxy: {
        "/api": {
          target: env.API_PROXY_TARGET || "http://127.0.0.1:8000",
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ""),
        },
      },
    },
  };
});
```

- The config runs in **Node**, not in the browser. Other main keys: `build`, `base`, `define`, `preview`, and `test` for Vitest.
- **Alias:** `@/lib/api` instead of `../../lib/api`. TypeScript has its own resolver, so repeat the mapping in `tsconfig` `paths`. Vite 8 can read it from there with `resolve.tsconfigPaths: true` (off by default).
- **`loadEnv`:** `.env` files are not in `process.env` while the config runs. In the test `process.env.API_PROXY_TARGET` was `undefined` and `loadEnv` found it.
- **A virtual module** exists in no file: `resolveId` recognises `virtual:build-info`, and `load` returns its source code. `enforce` sets a plugin's order; `apply` limits it to dev or build.
- React Compiler is opt-in, not on by default.

**Trap:** `loadEnv` with `""` also returns secrets. Never pass the whole object to `define`, because that writes it into the bundle.

## 6.9 Environment variables

:::tip[In simple words]
Anything that starts with `VITE_` is pinned to a public noticeboard. Never put a password or an API key there.
:::

:::note[Technical definition]
Only variables with the `VITE_` prefix (option `envPrefix`) reach `import.meta.env`. During the build they are **replaced by their literal values**, so anyone can read them in the shipped JavaScript.
:::

Files are read in this order, and a later one wins: `.env`, `.env.local`, `.env.[mode]`, `.env.[mode].local`, then variables already set in the shell. The mode is `development` for `vite` and `production` for `vite build`; `--mode staging` picks another.

With `VITE_FLAG=false`, `VITE_RETRIES=3` and `DB_PASSWORD=supersecret` in `.env`, this source:

```ts
console.log(import.meta.env.DB_PASSWORD, Boolean(import.meta.env.VITE_FLAG),
  import.meta.env.VITE_RETRIES + 1);
```

became this in the built file (backticks shown as quotes):

```js
console.log(void 0, !0, "31");
```

The word `supersecret` was in no output file. Three lessons:

1. **Every value is a string.** Compare with `=== "true"` and convert with `Number()`.
2. **Values are frozen at build time.** Changing a variable on the host does nothing until you rebuild.
3. **Secrets stay on the backend.** An LLM key in `VITE_LLM_API_KEY` is public. The browser calls your API, and your API calls the model.

`MODE` is the mode name; `PROD` and `DEV` follow `NODE_ENV`, so a `--mode staging` build still has `PROD` true. `BASE_URL` and `SSR` also exist.

**Types:** declare the names in `src/vite-env.d.ts` by extending `ImportMetaEnv`, without top-level imports. With `strictImportMetaEnv` a wrong name is an error. Types do not prove that a value is set, so check it at start-up and throw.

:::caution[Good to know]{icon="add-document"}
Many tutorials tell you to restart the dev server after editing an env file. Vite 8.4 restarted itself when `.env` changed.
:::

## 6.10 Talking to the backend

:::tip[In simple words]
In development the page asks Vite, and Vite asks FastAPI. The browser sees one address, so there is no CORS problem.
:::

:::note[Technical definition]
`server.proxy` makes the dev server a **reverse proxy** for matching paths. `changeOrigin` sets the `Host` header to the target's, `rewrite` changes the path, and `ws: true` forwards WebSockets.
:::

With the config above, `fetch("/api/users")` reached the backend as `/users`, with `Host: 127.0.0.1:47801`, the test backend's address. Use `rewrite` only when the backend's routes do **not** start with `/api`.

**The proxy does not exist in production.** `dist/` is only files. Choose one:

| Setup | How |
|---|---|
| **One origin** | Host rewrites, Nginx, or FastAPI serves the frontend; use relative `/api` URLs |
| **Two origins** | `VITE_API_BASE_URL` plus `CORSMiddleware` with the exact frontend origin |

`const BASE = import.meta.env.VITE_API_BASE_URL ?? ""` works with both. In FastAPI, `allow_origins` must list exact origins when cookies are allowed; `localhost` and `127.0.0.1` are different origins. CORS only controls which web pages may read an answer. It is not login: `curl` ignores it.

**Trap:** `vite preview` reuses the `server.proxy` settings, so a working preview does not prove that production routing works.

## 6.11 The production build

:::tip[In simple words]
Vite packs the app into a `dist` folder. Each file name carries a fingerprint of its content.
:::

:::note[Technical definition]
`vite build` bundles from `index.html`, tree shakes, minifies, extracts CSS, and writes files with **content hashes** into `build.outDir`.
:::

Real output of the test app (gzip column and hashes removed):

```text
dist/index.html                  0.36 kB
dist/assets/big.png              6.00 kB
dist/assets/index.css            0.01 kB
dist/assets/Reports.js           0.12 kB
dist/assets/index.js             3.02 kB
dist/assets/react-vendor.js    217.51 kB
```

Defaults in Vite 8: `outDir` is `dist`, source maps are off (`sourcemap: true` publishes your original source next to the bundle; for error tracking use `"hidden"`, upload the maps and do not deploy them), assets under 4096 bytes are inlined as data URLs, and chunks over 500 kB give a warning. The target is Chrome and Edge 111, Firefox 114 and Safari 16.4. The target changes **syntax** only; Vite adds no polyfills.

**Caching.** New content means a new name. So hashed files can be cached for a year, while `index.html`, which names them, must be checked each time:

| File | Header |
|---|---|
| `/assets/*` | `public, max-age=31536000, immutable` |
| `index.html` | `no-cache` |

Building twice without changes gave the same names. After editing only the lazy Reports page, `Reports` **and** `index` got new names, because `index` contains the name of the Reports file. `react-vendor` kept its name.

## 6.12 Making the first load smaller

:::tip[In simple words]
Do not send the admin reports to someone who only wants the login page.
:::

:::note[Technical definition]
**Code splitting** divides the bundle into chunks. Every dynamic `import()` is a split point; `React.lazy` turns it into a component that shows the `Suspense` fallback until its chunk arrives.
:::

```tsx
const Reports = lazy(() => import("./pages/Reports")); // outside the component

<Suspense fallback={<p>Loading...</p>}>
  <Reports />
</Suspense>
```

1. **Measure** the build table or a bundle visualiser.
2. **Split by route** first, then heavy widgets such as charts.
3. Import only what you use, replace heavy libraries, compress images.
4. **A vendor chunk** (`build.rolldownOptions.output.codeSplitting.groups`) keeps libraries in their own file. It helps returning visitors after a release; it does not make the first download smaller.

**Trap:** ``import(`./pages/${name}`)`` cannot be analysed reliably. Use explicit imports or `import.meta.glob`.

## 6.13 Assets, public and base

:::tip[In simple words]
Import a file and Vite manages it. Put it in `public` and Vite only copies it.
:::

:::note[Technical definition]
Imported assets join the module graph: they are hashed, may be inlined, and a missing one fails the build. Files in `public/` keep their names and are used by a root URL such as `/robots.txt`. **`base`** is the public path put before asset URLs.
:::

- Use `public/` only when the name must stay the same: `robots.txt`, a favicon.
- `<img src="/src/assets/logo.png">` works in dev and breaks after the build. Import the file.
- For a name chosen at run time: ``new URL(`./assets/${name}.png`, import.meta.url).href``. It does not work in server rendering.
- For an app at `example.com/admin/`, set `base: "/admin/"` and give the router `basename={import.meta.env.BASE_URL}`.

## 6.14 Deployment

:::tip[In simple words]
`/reports` is not a real file. The host must answer with `index.html` and let React decide what to show.
:::

:::note[Technical definition]
A **single-page app (SPA) fallback** returns `index.html` for page requests that match no file. API paths and missing assets must not fall back.
:::

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 6.14 Deployment" style="--w:477px"><svg id="dbe0a90558388" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 477.2421875px;" viewBox="0 0 477.2421875 521.484375" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#dbe0a90558388{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#dbe0a90558388 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#dbe0a90558388 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#dbe0a90558388 .error-icon{fill:var(--d-fill-3);}#dbe0a90558388 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#dbe0a90558388 .edge-thickness-normal{stroke-width:1px;}#dbe0a90558388 .edge-thickness-thick{stroke-width:3.5px;}#dbe0a90558388 .edge-pattern-solid{stroke-dasharray:0;}#dbe0a90558388 .edge-thickness-invisible{stroke-width:0;fill:none;}#dbe0a90558388 .edge-pattern-dashed{stroke-dasharray:3;}#dbe0a90558388 .edge-pattern-dotted{stroke-dasharray:2;}#dbe0a90558388 .marker{fill:var(--d-line);stroke:var(--d-line);}#dbe0a90558388 .marker.cross{stroke:var(--d-line);}#dbe0a90558388 svg{font-family:Inter Variable;font-size:14px;}#dbe0a90558388 p{margin:0;}#dbe0a90558388 .label{font-family:Inter Variable;color:var(--d-text);}#dbe0a90558388 .cluster-label text{fill:var(--d-text);}#dbe0a90558388 .cluster-label span{color:var(--d-text);}#dbe0a90558388 .cluster-label span p{background-color:transparent;}#dbe0a90558388 .label text,#dbe0a90558388 span{fill:var(--d-text);color:var(--d-text);}#dbe0a90558388 .node rect,#dbe0a90558388 .node circle,#dbe0a90558388 .node ellipse,#dbe0a90558388 .node polygon,#dbe0a90558388 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#dbe0a90558388 .rough-node .label text,#dbe0a90558388 .node .label text,#dbe0a90558388 .image-shape .label,#dbe0a90558388 .icon-shape .label{text-anchor:middle;}#dbe0a90558388 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#dbe0a90558388 .rough-node .label,#dbe0a90558388 .node .label,#dbe0a90558388 .image-shape .label,#dbe0a90558388 .icon-shape .label{text-align:center;}#dbe0a90558388 .node.clickable{cursor:pointer;}#dbe0a90558388 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#dbe0a90558388 .arrowheadPath{fill:#0b0b0b;}#dbe0a90558388 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#dbe0a90558388 .flowchart-link{stroke:var(--d-line);fill:none;}#dbe0a90558388 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#dbe0a90558388 .edgeLabel p{background-color:var(--d-fill-3);}#dbe0a90558388 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#dbe0a90558388 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#dbe0a90558388 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#dbe0a90558388 .cluster text{fill:var(--d-text);}#dbe0a90558388 .cluster span{color:var(--d-text);}#dbe0a90558388 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#dbe0a90558388 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#dbe0a90558388 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#dbe0a90558388 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#dbe0a90558388 rect.text{fill:none;stroke-width:0;}#dbe0a90558388 .icon-shape,#dbe0a90558388 .image-shape{background-color:var(--d-fill-3);text-align:center;}#dbe0a90558388 .icon-shape p,#dbe0a90558388 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#dbe0a90558388 .icon-shape .label rect,#dbe0a90558388 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#dbe0a90558388 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#dbe0a90558388 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#dbe0a90558388 .node .neo-node{stroke:var(--d-border);}#dbe0a90558388 [data-look="neo"].node rect,#dbe0a90558388 [data-look="neo"].cluster rect,#dbe0a90558388 [data-look="neo"].node polygon{stroke:url(#dbe0a90558388-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dbe0a90558388 [data-look="neo"].swimlane.cluster rect{filter:none;}#dbe0a90558388 [data-look="neo"].node path{stroke:url(#dbe0a90558388-gradient);stroke-width:1px;}#dbe0a90558388 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dbe0a90558388 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#dbe0a90558388 [data-look="neo"].node circle{stroke:url(#dbe0a90558388-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dbe0a90558388 [data-look="neo"].node circle .state-start{fill:#000000;}#dbe0a90558388 [data-look="neo"].icon-shape .icon{fill:url(#dbe0a90558388-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dbe0a90558388 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#dbe0a90558388-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dbe0a90558388 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="dbe0a90558388_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="dbe0a90558388_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="dbe0a90558388_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="dbe0a90558388_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="dbe0a90558388_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="dbe0a90558388_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="dbe0a90558388_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="dbe0a90558388_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="dbe0a90558388_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="dbe0a90558388_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="dbe0a90558388_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="dbe0a90558388_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M179.953,59L179.953,63.167C179.953,67.333,179.953,75.667,179.953,83.333C179.953,91,179.953,98,179.953,101.5L179.953,105" id="dbe0a90558388-L_R_A_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_R_A_0" data-points="W3sieCI6MTc5Ljk1MzEyNSwieSI6NTl9LHsieCI6MTc5Ljk1MzEyNSwieSI6ODR9LHsieCI6MTc5Ljk1MzEyNSwieSI6MTA5fV0=" data-look="classic" marker-end="url(#dbe0a90558388_flowchart-v2-pointEnd)"></path><path d="M157.177,174.302L146.772,184.014C136.368,193.727,115.559,213.153,105.154,234.149C94.75,255.146,94.75,277.714,94.75,288.997L94.75,300.281" id="dbe0a90558388-L_A_B_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A_B_0" data-points="W3sieCI6MTU3LjE3NjUzMjA0NTgxMDIsInkiOjE3NC4zMDE1MzIwNDU4MTAyfSx7IngiOjk0Ljc1LCJ5IjoyMzIuNTc4MTI1fSx7IngiOjk0Ljc1LCJ5IjozMDQuMjgxMjV9XQ==" data-look="classic" marker-end="url(#dbe0a90558388_flowchart-v2-pointEnd)"></path><path d="M202.73,174.302L213.134,184.014C223.539,193.727,244.347,213.153,254.752,228.115C265.156,243.078,265.156,253.578,265.156,258.828L265.156,264.078" id="dbe0a90558388-L_A_F_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A_F_0" data-points="W3sieCI6MjAyLjcyOTcxNzk1NDE4OTgsInkiOjE3NC4zMDE1MzIwNDU4MTAyfSx7IngiOjI2NS4xNTYyNSwieSI6MjMyLjU3ODEyNX0seyJ4IjoyNjUuMTU2MjUsInkiOjI2OC4wNzgxMjV9XQ==" data-look="classic" marker-end="url(#dbe0a90558388_flowchart-v2-pointEnd)"></path><path d="M224.658,350.986L200.466,363.652C176.274,376.319,127.891,401.652,103.699,419.568C79.508,437.484,79.508,447.984,79.508,453.234L79.508,458.484" id="dbe0a90558388-L_F_S_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_F_S_0" data-points="W3sieCI6MjI0LjY1NzY2MjUyOTM0Njc3LCJ5IjozNTAuOTg1Nzg3NTI5MzQ2OH0seyJ4Ijo3OS41MDc4MTI1LCJ5Ijo0MjYuOTg0Mzc1fSx7IngiOjc5LjUwNzgxMjUsInkiOjQ2Mi40ODQzNzV9XQ==" data-look="classic" marker-end="url(#dbe0a90558388_flowchart-v2-pointEnd)"></path><path d="M265.156,391.484L265.156,397.401C265.156,403.318,265.156,415.151,265.156,426.318C265.156,437.484,265.156,447.984,265.156,453.234L265.156,458.484" id="dbe0a90558388-L_F_I_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_F_I_0" data-points="W3sieCI6MjY1LjE1NjI1LCJ5IjozOTEuNDg0Mzc1fSx7IngiOjI2NS4xNTYyNSwieSI6NDI2Ljk4NDM3NX0seyJ4IjoyNjUuMTU2MjUsInkiOjQ2Mi40ODQzNzV9XQ==" data-look="classic" marker-end="url(#dbe0a90558388_flowchart-v2-pointEnd)"></path><path d="M303.321,353.32L323.227,365.597C343.133,377.875,382.945,402.43,402.852,419.957C422.758,437.484,422.758,447.984,422.758,453.234L422.758,458.484" id="dbe0a90558388-L_F_N_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_F_N_0" data-points="W3sieCI6MzAzLjMyMDgxMDQ5NzQ3MDQ2LCJ5IjozNTMuMzE5ODE0NTAyNTI5NTR9LHsieCI6NDIyLjc1NzgxMjUsInkiOjQyNi45ODQzNzV9LHsieCI6NDIyLjc1NzgxMjUsInkiOjQ2Mi40ODQzNzV9XQ==" data-look="classic" marker-end="url(#dbe0a90558388_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_R_A_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(94.75, 232.578125)"><g class="label" data-id="L_A_B_0" transform="translate(-11.578125, -10.5)"><foreignObject width="23.15625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>yes</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(265.15625, 232.578125)"><g class="label" data-id="L_A_F_0" transform="translate(-8.3359375, -10.5)"><foreignObject width="16.671875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>no</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(79.5078125, 426.984375)"><g class="label" data-id="L_F_S_0" transform="translate(-11.578125, -10.5)"><foreignObject width="23.15625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>yes</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(265.15625, 426.984375)"><g class="label" data-id="L_F_I_0" transform="translate(-34.8828125, -10.5)"><foreignObject width="69.765625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>no, a page</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(422.7578125, 426.984375)"><g class="label" data-id="L_F_N_0" transform="translate(-46.484375, -10.5)"><foreignObject width="92.96875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>no, in /assets/</p></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="dbe0a90558388-flowchart-R-0" data-look="classic" transform="translate(179.953125, 33.5)"><rect class="basic label-container" style="" x="-56.9765625" y="-25.5" width="113.953125" height="51"></rect><g class="label" style="" transform="translate(-26.9765625, -10.5)"><rect></rect><foreignObject width="53.953125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Request</p></span></div></foreignObject></g></g><g class="node default" id="dbe0a90558388-flowchart-A-1" data-look="classic" transform="translate(179.953125, 153.0390625)"><polygon points="44.0390625,0 88.078125,-44.0390625 44.0390625,-88.078125 0,-44.0390625" class="label-container" transform="translate(-43.5390625, 44.0390625)"></polygon><g class="label" style="" transform="translate(-18.5390625, -10.5)"><rect></rect><foreignObject width="37.078125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>/api/?</p></span></div></foreignObject></g></g><g class="node default" id="dbe0a90558388-flowchart-B-3" data-look="classic" transform="translate(94.75, 329.78125)"><rect class="basic label-container" style="" x="-58.703125" y="-25.5" width="117.40625" height="51"></rect><g class="label" style="" transform="translate(-28.703125, -10.5)"><rect></rect><foreignObject width="57.40625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Backend</p></span></div></foreignObject></g></g><g class="node default" id="dbe0a90558388-flowchart-F-5" data-look="classic" transform="translate(265.15625, 329.78125)"><polygon points="61.703125,0 123.40625,-61.703125 61.703125,-123.40625 0,-61.703125" class="label-container" transform="translate(-61.203125, 61.703125)"></polygon><g class="label" style="" transform="translate(-36.203125, -10.5)"><rect></rect><foreignObject width="72.40625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>File exists?</p></span></div></foreignObject></g></g><g class="node default" id="dbe0a90558388-flowchart-S-7" data-look="classic" transform="translate(79.5078125, 487.984375)"><rect class="basic label-container" style="" x="-71.5078125" y="-25.5" width="143.015625" height="51"></rect><g class="label" style="" transform="translate(-41.5078125, -10.5)"><rect></rect><foreignObject width="83.015625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Send the file</p></span></div></foreignObject></g></g><g class="node default" id="dbe0a90558388-flowchart-I-9" data-look="classic" transform="translate(265.15625, 487.984375)"><rect class="basic label-container" style="" x="-64.140625" y="-25.5" width="128.28125" height="51"></rect><g class="label" style="" transform="translate(-34.140625, -10.5)"><rect></rect><foreignObject width="68.28125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>index.html</p></span></div></foreignObject></g></g><g class="node default" id="dbe0a90558388-flowchart-N-11" data-look="classic" transform="translate(422.7578125, 487.984375)"><rect class="basic label-container" style="" x="-43.4609375" y="-25.5" width="86.921875" height="51"></rect><g class="label" style="" transform="translate(-13.4609375, -10.5)"><rect></rect><foreignObject width="26.921875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>404</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="dbe0a90558388-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="dbe0a90558388-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="dbe0a90558388-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

A **static host** needs: build command `npm run build`, folder `dist`, a supported Node version, and the `VITE_` values set **before** the build. CI runs `npm ci` (exactly the lockfile), type check, tests, build, publish. On Vercel use `rewrites` with the API rule first; on Netlify put `/* /index.html 200` in `public/_redirects`. Such catch-all rules also answer a missing `/assets/` file with HTML and status 200, so exclude `/assets/` where the host allows it; on Vercel: `"source": "/((?!assets/).*)"`.

**Docker and Nginx:** stage 1 uses Node to build; stage 2 is Nginx with only `dist`:

```nginx
server {
  listen 80;
  root /usr/share/nginx/html;
  location /api/    { proxy_pass http://api:8000; proxy_set_header Host $host; }
  location /assets/ { add_header Cache-Control "public, max-age=31536000, immutable"; }
  location /        { add_header Cache-Control no-cache; try_files $uri /index.html; }
}
```

Pass `VITE_` values with `ARG` at build time; `docker run -e VITE_X=...` cannot change a finished bundle. Put `node_modules` and `.env*` in `.dockerignore`.

**FastAPI can serve the frontend** with `app.frontend("/", directory="dist", fallback="index.html")` in recent versions (0.138+). API routes are matched first, and there is one origin. It sets no `Cache-Control` (tested), so add `no-cache` for `index.html` and the one-year header for `/assets/` yourself, for example in a middleware. Older code mounts `StaticFiles` and adds a catch-all route.

**Old tabs.** After a deploy, a tab from yesterday may ask for a chunk that no longer exists. Vite fires `vite:preloadError` on `window`. Handle it with one reload, guarded in `sessionStorage` against a loop, and keep the old assets on the host for a while.

## 6.15 Works in dev, fails live

| Symptom | Cause and fix |
|---|---|
| Blank page, 404 for `.js` files | Wrong `base` |
| Refresh on a route gives 404 | No SPA fallback |
| API fails only when live | The proxy was dev only: rewrites, or URL and CORS |
| Env value is `undefined` | No `VITE_` prefix, wrong mode, or missing at build time |
| Fails only in Linux CI | File name case (`./button` and `Button.tsx`), Node version, type errors |
| Chunk over 500 kB | Split it; raising the limit only hides the warning |

Run `npm run build && npm run preview` before each deploy; it catches the asset and env problems.

**Upgrading from Vite 7:** `rollupOptions` became `rolldownOptions`, and `esbuild` became `oxc`; the old names still work but are deprecated. The object form of `manualChunks` now fails the build; the function form still works but is deprecated. Use `codeSplitting.groups`. Also write local imports in the config with their extension, or Vite 8.4 warns.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [JavaScript](https://github.com/hiteshchoudhary/js-hindi-youtube) by Hitesh Choudhary, [TypeScript](https://github.com/hiteshchoudhary/typescript-youtube-22) by Hitesh Choudhary, and [React](https://github.com/hiteshchoudhary/chai-aur-react) by Hitesh Choudhary, with corrections and additions.

</div>
