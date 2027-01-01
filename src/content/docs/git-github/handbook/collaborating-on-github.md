---
title: "Collaborating on GitHub"
description: "\"My work is ready. Please check it before it goes into main.\""
head: [{"tag":"title","content":"Collaborating on GitHub | Git and GitHub notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"8. Collaborating on GitHub","order":8}
---

<nav class="doc-tabs" aria-label="Git and GitHub documents" data-pagefind-ignore><a href="/git-github/handbook/" aria-current="true">Handbook</a><a href="/git-github/interview/">Interview</a><a href="/git-github/visual/">Visual guide</a><a href="/git-github/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Git 2.56 and GitHub</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Git_and_GitHub_Learning_Handbook.pdf">Handbook PDF</a></p>

## 8.1 Pull request

:::tip[In simple words]
"My work is ready. Please check it before it goes into `main`."
:::

:::note[Technical definition]
A pull request (PR) proposes merging one branch (**compare**, or head) into another (**base**), with a discussion, a diff and automatic checks.
:::

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 8.1 Pull request" style="--w:857px"><svg id="ded06ba1e0255" width="100%" xmlns="http://www.w3.org/2000/svg" style="max-width: 857px;" viewBox="-50 -10 857 501" role="graphics-document document" aria-roledescription="sequence"><g><rect x="607" y="415" fill="#eaeaea" stroke="#666" width="150" height="65" name="M" rx="3" ry="3" class="actor actor-bottom"></rect><text x="682" y="447.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box" style="text-anchor: middle; font-size: 16px; font-weight: 400;"><tspan x="682" dy="0">Meera</tspan></text></g><g><rect x="352" y="415" fill="#eaeaea" stroke="#666" width="150" height="65" name="G" rx="3" ry="3" class="actor actor-bottom"></rect><text x="427" y="447.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box" style="text-anchor: middle; font-size: 16px; font-weight: 400;"><tspan x="427" dy="0">GitHub</tspan></text></g><g><rect x="0" y="415" fill="#eaeaea" stroke="#666" width="150" height="65" name="A" rx="3" ry="3" class="actor actor-bottom"></rect><text x="75" y="447.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box" style="text-anchor: middle; font-size: 16px; font-weight: 400;"><tspan x="75" dy="0">Asha</tspan></text></g><g><line id="actor211" x1="682" y1="65" x2="682" y2="415" class="actor-line 200" stroke-width="0.5px" stroke="#999" name="M" data-et="life-line" data-id="M"></line><g id="root-211" data-et="participant" data-type="participant" data-id="M"><rect x="607" y="0" fill="#eaeaea" stroke="#666" width="150" height="65" name="M" rx="3" ry="3" class="actor actor-top"></rect><text x="682" y="32.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box" style="text-anchor: middle; font-size: 16px; font-weight: 400;"><tspan x="682" dy="0">Meera</tspan></text></g></g><g><line id="actor210" x1="427" y1="65" x2="427" y2="415" class="actor-line 200" stroke-width="0.5px" stroke="#999" name="G" data-et="life-line" data-id="G"></line><g id="root-210" data-et="participant" data-type="participant" data-id="G"><rect x="352" y="0" fill="#eaeaea" stroke="#666" width="150" height="65" name="G" rx="3" ry="3" class="actor actor-top"></rect><text x="427" y="32.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box" style="text-anchor: middle; font-size: 16px; font-weight: 400;"><tspan x="427" dy="0">GitHub</tspan></text></g></g><g><line id="actor209" x1="75" y1="65" x2="75" y2="415" class="actor-line 200" stroke-width="0.5px" stroke="#999" name="A" data-et="life-line" data-id="A"></line><g id="root-209" data-et="participant" data-type="participant" data-id="A"><rect x="0" y="0" fill="#eaeaea" stroke="#666" width="150" height="65" name="A" rx="3" ry="3" class="actor actor-top"></rect><text x="75" y="32.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box" style="text-anchor: middle; font-size: 16px; font-weight: 400;"><tspan x="75" dy="0">Asha</tspan></text></g></g><style>#ded06ba1e0255{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#ded06ba1e0255 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#ded06ba1e0255 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#ded06ba1e0255 .error-icon{fill:var(--d-fill-3);}#ded06ba1e0255 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#ded06ba1e0255 .edge-thickness-normal{stroke-width:1px;}#ded06ba1e0255 .edge-thickness-thick{stroke-width:3.5px;}#ded06ba1e0255 .edge-pattern-solid{stroke-dasharray:0;}#ded06ba1e0255 .edge-thickness-invisible{stroke-width:0;fill:none;}#ded06ba1e0255 .edge-pattern-dashed{stroke-dasharray:3;}#ded06ba1e0255 .edge-pattern-dotted{stroke-dasharray:2;}#ded06ba1e0255 .marker{fill:var(--d-line);stroke:var(--d-line);}#ded06ba1e0255 .marker.cross{stroke:var(--d-line);}#ded06ba1e0255 svg{font-family:Inter Variable;font-size:14px;}#ded06ba1e0255 p{margin:0;}#ded06ba1e0255 .actor{stroke:var(--d-border);fill:var(--d-fill);stroke-width:1;}#ded06ba1e0255 rect.actor.outer-path[data-look="neo"]{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#ded06ba1e0255 rect.note[data-look="neo"]{stroke:var(--d-border);fill:var(--d-fill-2);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#ded06ba1e0255 text.actor&gt;tspan{fill:var(--d-text);stroke:none;}#ded06ba1e0255 .actor-line{stroke:var(--d-line);}#ded06ba1e0255 .innerArc{stroke-width:1.5;stroke-dasharray:none;}#ded06ba1e0255 .messageLine0{stroke-width:1.5;stroke-dasharray:none;stroke:var(--d-text);}#ded06ba1e0255 .messageLine1{stroke-width:1.5;stroke-dasharray:2,2;stroke:var(--d-text);}#ded06ba1e0255 [id$="-arrowhead"] path{fill:var(--d-text);stroke:var(--d-text);}#ded06ba1e0255 .sequenceNumber{fill:#7e7d7c;}#ded06ba1e0255 [id$="-sequencenumber"]{fill:var(--d-text);}#ded06ba1e0255 [id$="-crosshead"] path{fill:var(--d-text);stroke:var(--d-text);}#ded06ba1e0255 .messageText{fill:var(--d-text);stroke:none;}#ded06ba1e0255 .labelBox{stroke:var(--d-border);fill:var(--d-fill-2);filter:none;}#ded06ba1e0255 .labelText,#ded06ba1e0255 .labelText&gt;tspan{fill:var(--d-text);stroke:none;}#ded06ba1e0255 .loopText,#ded06ba1e0255 .loopText&gt;tspan{fill:var(--d-text);stroke:none;}#ded06ba1e0255 .sectionTitle,#ded06ba1e0255 .sectionTitle&gt;tspan{fill:var(--d-text);stroke:none;}#ded06ba1e0255 .loopLine{stroke-width:2px;stroke-dasharray:2,2;stroke:var(--d-border);fill:var(--d-border);}#ded06ba1e0255 .note{stroke:var(--d-border);fill:var(--d-fill-2);}#ded06ba1e0255 .noteText,#ded06ba1e0255 .noteText&gt;tspan{fill:var(--d-text);stroke:none;font-weight:normal;}#ded06ba1e0255 .activation0{fill:var(--d-fill-2);stroke:hsl(210, 2.2222222222%, 72.3529411765%);}#ded06ba1e0255 .activation1{fill:var(--d-fill-2);stroke:hsl(210, 2.2222222222%, 72.3529411765%);}#ded06ba1e0255 .activation2{fill:var(--d-fill-2);stroke:hsl(210, 2.2222222222%, 72.3529411765%);}#ded06ba1e0255 .actorPopupMenu{position:absolute;}#ded06ba1e0255 .actorPopupMenuPanel{position:absolute;fill:var(--d-fill);box-shadow:0px 8px 16px 0px rgba(0,0,0,0.2);filter:drop-shadow(3px 5px 2px rgb(0 0 0 / 0.4));}#ded06ba1e0255 .actor-man circle,#ded06ba1e0255 line{fill:var(--d-fill);stroke-width:2px;}#ded06ba1e0255 g rect.rect{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));stroke:var(--d-border);}#ded06ba1e0255 .node .neo-node{stroke:var(--d-border);}#ded06ba1e0255 [data-look="neo"].node rect,#ded06ba1e0255 [data-look="neo"].cluster rect,#ded06ba1e0255 [data-look="neo"].node polygon{stroke:url(#ded06ba1e0255-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#ded06ba1e0255 [data-look="neo"].swimlane.cluster rect{filter:none;}#ded06ba1e0255 [data-look="neo"].node path{stroke:url(#ded06ba1e0255-gradient);stroke-width:1px;}#ded06ba1e0255 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#ded06ba1e0255 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#ded06ba1e0255 [data-look="neo"].node circle{stroke:url(#ded06ba1e0255-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#ded06ba1e0255 [data-look="neo"].node circle .state-start{fill:#000000;}#ded06ba1e0255 [data-look="neo"].icon-shape .icon{fill:url(#ded06ba1e0255-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#ded06ba1e0255 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#ded06ba1e0255-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#ded06ba1e0255 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g></g><defs><symbol id="ded06ba1e0255-computer" width="24" height="24"><path transform="scale(.5)" d="M2 2v13h20v-13h-20zm18 11h-16v-9h16v9zm-10.228 6l.466-1h3.524l.467 1h-4.457zm14.228 3h-24l2-6h2.104l-1.33 4h18.45l-1.297-4h2.073l2 6zm-5-10h-14v-7h14v7z"></path></symbol></defs><defs><symbol id="ded06ba1e0255-database" fill-rule="evenodd" clip-rule="evenodd"><path transform="scale(.5)" d="M12.258.001l.256.004.255.005.253.008.251.01.249.012.247.015.246.016.242.019.241.02.239.023.236.024.233.027.231.028.229.031.225.032.223.034.22.036.217.038.214.04.211.041.208.043.205.045.201.046.198.048.194.05.191.051.187.053.183.054.18.056.175.057.172.059.168.06.163.061.16.063.155.064.15.066.074.033.073.033.071.034.07.034.069.035.068.035.067.035.066.035.064.036.064.036.062.036.06.036.06.037.058.037.058.037.055.038.055.038.053.038.052.038.051.039.05.039.048.039.047.039.045.04.044.04.043.04.041.04.04.041.039.041.037.041.036.041.034.041.033.042.032.042.03.042.029.042.027.042.026.043.024.043.023.043.021.043.02.043.018.044.017.043.015.044.013.044.012.044.011.045.009.044.007.045.006.045.004.045.002.045.001.045v17l-.001.045-.002.045-.004.045-.006.045-.007.045-.009.044-.011.045-.012.044-.013.044-.015.044-.017.043-.018.044-.02.043-.021.043-.023.043-.024.043-.026.043-.027.042-.029.042-.03.042-.032.042-.033.042-.034.041-.036.041-.037.041-.039.041-.04.041-.041.04-.043.04-.044.04-.045.04-.047.039-.048.039-.05.039-.051.039-.052.038-.053.038-.055.038-.055.038-.058.037-.058.037-.06.037-.06.036-.062.036-.064.036-.064.036-.066.035-.067.035-.068.035-.069.035-.07.034-.071.034-.073.033-.074.033-.15.066-.155.064-.16.063-.163.061-.168.06-.172.059-.175.057-.18.056-.183.054-.187.053-.191.051-.194.05-.198.048-.201.046-.205.045-.208.043-.211.041-.214.04-.217.038-.22.036-.223.034-.225.032-.229.031-.231.028-.233.027-.236.024-.239.023-.241.02-.242.019-.246.016-.247.015-.249.012-.251.01-.253.008-.255.005-.256.004-.258.001-.258-.001-.256-.004-.255-.005-.253-.008-.251-.01-.249-.012-.247-.015-.245-.016-.243-.019-.241-.02-.238-.023-.236-.024-.234-.027-.231-.028-.228-.031-.226-.032-.223-.034-.22-.036-.217-.038-.214-.04-.211-.041-.208-.043-.204-.045-.201-.046-.198-.048-.195-.05-.19-.051-.187-.053-.184-.054-.179-.056-.176-.057-.172-.059-.167-.06-.164-.061-.159-.063-.155-.064-.151-.066-.074-.033-.072-.033-.072-.034-.07-.034-.069-.035-.068-.035-.067-.035-.066-.035-.064-.036-.063-.036-.062-.036-.061-.036-.06-.037-.058-.037-.057-.037-.056-.038-.055-.038-.053-.038-.052-.038-.051-.039-.049-.039-.049-.039-.046-.039-.046-.04-.044-.04-.043-.04-.041-.04-.04-.041-.039-.041-.037-.041-.036-.041-.034-.041-.033-.042-.032-.042-.03-.042-.029-.042-.027-.042-.026-.043-.024-.043-.023-.043-.021-.043-.02-.043-.018-.044-.017-.043-.015-.044-.013-.044-.012-.044-.011-.045-.009-.044-.007-.045-.006-.045-.004-.045-.002-.045-.001-.045v-17l.001-.045.002-.045.004-.045.006-.045.007-.045.009-.044.011-.045.012-.044.013-.044.015-.044.017-.043.018-.044.02-.043.021-.043.023-.043.024-.043.026-.043.027-.042.029-.042.03-.042.032-.042.033-.042.034-.041.036-.041.037-.041.039-.041.04-.041.041-.04.043-.04.044-.04.046-.04.046-.039.049-.039.049-.039.051-.039.052-.038.053-.038.055-.038.056-.038.057-.037.058-.037.06-.037.061-.036.062-.036.063-.036.064-.036.066-.035.067-.035.068-.035.069-.035.07-.034.072-.034.072-.033.074-.033.151-.066.155-.064.159-.063.164-.061.167-.06.172-.059.176-.057.179-.056.184-.054.187-.053.19-.051.195-.05.198-.048.201-.046.204-.045.208-.043.211-.041.214-.04.217-.038.22-.036.223-.034.226-.032.228-.031.231-.028.234-.027.236-.024.238-.023.241-.02.243-.019.245-.016.247-.015.249-.012.251-.01.253-.008.255-.005.256-.004.258-.001.258.001zm-9.258 20.499v.01l.001.021.003.021.004.022.005.021.006.022.007.022.009.023.01.022.011.023.012.023.013.023.015.023.016.024.017.023.018.024.019.024.021.024.022.025.023.024.024.025.052.049.056.05.061.051.066.051.07.051.075.051.079.052.084.052.088.052.092.052.097.052.102.051.105.052.11.052.114.051.119.051.123.051.127.05.131.05.135.05.139.048.144.049.147.047.152.047.155.047.16.045.163.045.167.043.171.043.176.041.178.041.183.039.187.039.19.037.194.035.197.035.202.033.204.031.209.03.212.029.216.027.219.025.222.024.226.021.23.02.233.018.236.016.24.015.243.012.246.01.249.008.253.005.256.004.259.001.26-.001.257-.004.254-.005.25-.008.247-.011.244-.012.241-.014.237-.016.233-.018.231-.021.226-.021.224-.024.22-.026.216-.027.212-.028.21-.031.205-.031.202-.034.198-.034.194-.036.191-.037.187-.039.183-.04.179-.04.175-.042.172-.043.168-.044.163-.045.16-.046.155-.046.152-.047.148-.048.143-.049.139-.049.136-.05.131-.05.126-.05.123-.051.118-.052.114-.051.11-.052.106-.052.101-.052.096-.052.092-.052.088-.053.083-.051.079-.052.074-.052.07-.051.065-.051.06-.051.056-.05.051-.05.023-.024.023-.025.021-.024.02-.024.019-.024.018-.024.017-.024.015-.023.014-.024.013-.023.012-.023.01-.023.01-.022.008-.022.006-.022.006-.022.004-.022.004-.021.001-.021.001-.021v-4.127l-.077.055-.08.053-.083.054-.085.053-.087.052-.09.052-.093.051-.095.05-.097.05-.1.049-.102.049-.105.048-.106.047-.109.047-.111.046-.114.045-.115.045-.118.044-.12.043-.122.042-.124.042-.126.041-.128.04-.13.04-.132.038-.134.038-.135.037-.138.037-.139.035-.142.035-.143.034-.144.033-.147.032-.148.031-.15.03-.151.03-.153.029-.154.027-.156.027-.158.026-.159.025-.161.024-.162.023-.163.022-.165.021-.166.02-.167.019-.169.018-.169.017-.171.016-.173.015-.173.014-.175.013-.175.012-.177.011-.178.01-.179.008-.179.008-.181.006-.182.005-.182.004-.184.003-.184.002h-.37l-.184-.002-.184-.003-.182-.004-.182-.005-.181-.006-.179-.008-.179-.008-.178-.01-.176-.011-.176-.012-.175-.013-.173-.014-.172-.015-.171-.016-.17-.017-.169-.018-.167-.019-.166-.02-.165-.021-.163-.022-.162-.023-.161-.024-.159-.025-.157-.026-.156-.027-.155-.027-.153-.029-.151-.03-.15-.03-.148-.031-.146-.032-.145-.033-.143-.034-.141-.035-.14-.035-.137-.037-.136-.037-.134-.038-.132-.038-.13-.04-.128-.04-.126-.041-.124-.042-.122-.042-.12-.044-.117-.043-.116-.045-.113-.045-.112-.046-.109-.047-.106-.047-.105-.048-.102-.049-.1-.049-.097-.05-.095-.05-.093-.052-.09-.051-.087-.052-.085-.053-.083-.054-.08-.054-.077-.054v4.127zm0-5.654v.011l.001.021.003.021.004.021.005.022.006.022.007.022.009.022.01.022.011.023.012.023.013.023.015.024.016.023.017.024.018.024.019.024.021.024.022.024.023.025.024.024.052.05.056.05.061.05.066.051.07.051.075.052.079.051.084.052.088.052.092.052.097.052.102.052.105.052.11.051.114.051.119.052.123.05.127.051.131.05.135.049.139.049.144.048.147.048.152.047.155.046.16.045.163.045.167.044.171.042.176.042.178.04.183.04.187.038.19.037.194.036.197.034.202.033.204.032.209.03.212.028.216.027.219.025.222.024.226.022.23.02.233.018.236.016.24.014.243.012.246.01.249.008.253.006.256.003.259.001.26-.001.257-.003.254-.006.25-.008.247-.01.244-.012.241-.015.237-.016.233-.018.231-.02.226-.022.224-.024.22-.025.216-.027.212-.029.21-.03.205-.032.202-.033.198-.035.194-.036.191-.037.187-.039.183-.039.179-.041.175-.042.172-.043.168-.044.163-.045.16-.045.155-.047.152-.047.148-.048.143-.048.139-.05.136-.049.131-.05.126-.051.123-.051.118-.051.114-.052.11-.052.106-.052.101-.052.096-.052.092-.052.088-.052.083-.052.079-.052.074-.051.07-.052.065-.051.06-.05.056-.051.051-.049.023-.025.023-.024.021-.025.02-.024.019-.024.018-.024.017-.024.015-.023.014-.023.013-.024.012-.022.01-.023.01-.023.008-.022.006-.022.006-.022.004-.021.004-.022.001-.021.001-.021v-4.139l-.077.054-.08.054-.083.054-.085.052-.087.053-.09.051-.093.051-.095.051-.097.05-.1.049-.102.049-.105.048-.106.047-.109.047-.111.046-.114.045-.115.044-.118.044-.12.044-.122.042-.124.042-.126.041-.128.04-.13.039-.132.039-.134.038-.135.037-.138.036-.139.036-.142.035-.143.033-.144.033-.147.033-.148.031-.15.03-.151.03-.153.028-.154.028-.156.027-.158.026-.159.025-.161.024-.162.023-.163.022-.165.021-.166.02-.167.019-.169.018-.169.017-.171.016-.173.015-.173.014-.175.013-.175.012-.177.011-.178.009-.179.009-.179.007-.181.007-.182.005-.182.004-.184.003-.184.002h-.37l-.184-.002-.184-.003-.182-.004-.182-.005-.181-.007-.179-.007-.179-.009-.178-.009-.176-.011-.176-.012-.175-.013-.173-.014-.172-.015-.171-.016-.17-.017-.169-.018-.167-.019-.166-.02-.165-.021-.163-.022-.162-.023-.161-.024-.159-.025-.157-.026-.156-.027-.155-.028-.153-.028-.151-.03-.15-.03-.148-.031-.146-.033-.145-.033-.143-.033-.141-.035-.14-.036-.137-.036-.136-.037-.134-.038-.132-.039-.13-.039-.128-.04-.126-.041-.124-.042-.122-.043-.12-.043-.117-.044-.116-.044-.113-.046-.112-.046-.109-.046-.106-.047-.105-.048-.102-.049-.1-.049-.097-.05-.095-.051-.093-.051-.09-.051-.087-.053-.085-.052-.083-.054-.08-.054-.077-.054v4.139zm0-5.666v.011l.001.02.003.022.004.021.005.022.006.021.007.022.009.023.01.022.011.023.012.023.013.023.015.023.016.024.017.024.018.023.019.024.021.025.022.024.023.024.024.025.052.05.056.05.061.05.066.051.07.051.075.052.079.051.084.052.088.052.092.052.097.052.102.052.105.051.11.052.114.051.119.051.123.051.127.05.131.05.135.05.139.049.144.048.147.048.152.047.155.046.16.045.163.045.167.043.171.043.176.042.178.04.183.04.187.038.19.037.194.036.197.034.202.033.204.032.209.03.212.028.216.027.219.025.222.024.226.021.23.02.233.018.236.017.24.014.243.012.246.01.249.008.253.006.256.003.259.001.26-.001.257-.003.254-.006.25-.008.247-.01.244-.013.241-.014.237-.016.233-.018.231-.02.226-.022.224-.024.22-.025.216-.027.212-.029.21-.03.205-.032.202-.033.198-.035.194-.036.191-.037.187-.039.183-.039.179-.041.175-.042.172-.043.168-.044.163-.045.16-.045.155-.047.152-.047.148-.048.143-.049.139-.049.136-.049.131-.051.126-.05.123-.051.118-.052.114-.051.11-.052.106-.052.101-.052.096-.052.092-.052.088-.052.083-.052.079-.052.074-.052.07-.051.065-.051.06-.051.056-.05.051-.049.023-.025.023-.025.021-.024.02-.024.019-.024.018-.024.017-.024.015-.023.014-.024.013-.023.012-.023.01-.022.01-.023.008-.022.006-.022.006-.022.004-.022.004-.021.001-.021.001-.021v-4.153l-.077.054-.08.054-.083.053-.085.053-.087.053-.09.051-.093.051-.095.051-.097.05-.1.049-.102.048-.105.048-.106.048-.109.046-.111.046-.114.046-.115.044-.118.044-.12.043-.122.043-.124.042-.126.041-.128.04-.13.039-.132.039-.134.038-.135.037-.138.036-.139.036-.142.034-.143.034-.144.033-.147.032-.148.032-.15.03-.151.03-.153.028-.154.028-.156.027-.158.026-.159.024-.161.024-.162.023-.163.023-.165.021-.166.02-.167.019-.169.018-.169.017-.171.016-.173.015-.173.014-.175.013-.175.012-.177.01-.178.01-.179.009-.179.007-.181.006-.182.006-.182.004-.184.003-.184.001-.185.001-.185-.001-.184-.001-.184-.003-.182-.004-.182-.006-.181-.006-.179-.007-.179-.009-.178-.01-.176-.01-.176-.012-.175-.013-.173-.014-.172-.015-.171-.016-.17-.017-.169-.018-.167-.019-.166-.02-.165-.021-.163-.023-.162-.023-.161-.024-.159-.024-.157-.026-.156-.027-.155-.028-.153-.028-.151-.03-.15-.03-.148-.032-.146-.032-.145-.033-.143-.034-.141-.034-.14-.036-.137-.036-.136-.037-.134-.038-.132-.039-.13-.039-.128-.041-.126-.041-.124-.041-.122-.043-.12-.043-.117-.044-.116-.044-.113-.046-.112-.046-.109-.046-.106-.048-.105-.048-.102-.048-.1-.05-.097-.049-.095-.051-.093-.051-.09-.052-.087-.052-.085-.053-.083-.053-.08-.054-.077-.054v4.153zm8.74-8.179l-.257.004-.254.005-.25.008-.247.011-.244.012-.241.014-.237.016-.233.018-.231.021-.226.022-.224.023-.22.026-.216.027-.212.028-.21.031-.205.032-.202.033-.198.034-.194.036-.191.038-.187.038-.183.04-.179.041-.175.042-.172.043-.168.043-.163.045-.16.046-.155.046-.152.048-.148.048-.143.048-.139.049-.136.05-.131.05-.126.051-.123.051-.118.051-.114.052-.11.052-.106.052-.101.052-.096.052-.092.052-.088.052-.083.052-.079.052-.074.051-.07.052-.065.051-.06.05-.056.05-.051.05-.023.025-.023.024-.021.024-.02.025-.019.024-.018.024-.017.023-.015.024-.014.023-.013.023-.012.023-.01.023-.01.022-.008.022-.006.023-.006.021-.004.022-.004.021-.001.021-.001.021.001.021.001.021.004.021.004.022.006.021.006.023.008.022.01.022.01.023.012.023.013.023.014.023.015.024.017.023.018.024.019.024.02.025.021.024.023.024.023.025.051.05.056.05.06.05.065.051.07.052.074.051.079.052.083.052.088.052.092.052.096.052.101.052.106.052.11.052.114.052.118.051.123.051.126.051.131.05.136.05.139.049.143.048.148.048.152.048.155.046.16.046.163.045.168.043.172.043.175.042.179.041.183.04.187.038.191.038.194.036.198.034.202.033.205.032.21.031.212.028.216.027.22.026.224.023.226.022.231.021.233.018.237.016.241.014.244.012.247.011.25.008.254.005.257.004.26.001.26-.001.257-.004.254-.005.25-.008.247-.011.244-.012.241-.014.237-.016.233-.018.231-.021.226-.022.224-.023.22-.026.216-.027.212-.028.21-.031.205-.032.202-.033.198-.034.194-.036.191-.038.187-.038.183-.04.179-.041.175-.042.172-.043.168-.043.163-.045.16-.046.155-.046.152-.048.148-.048.143-.048.139-.049.136-.05.131-.05.126-.051.123-.051.118-.051.114-.052.11-.052.106-.052.101-.052.096-.052.092-.052.088-.052.083-.052.079-.052.074-.051.07-.052.065-.051.06-.05.056-.05.051-.05.023-.025.023-.024.021-.024.02-.025.019-.024.018-.024.017-.023.015-.024.014-.023.013-.023.012-.023.01-.023.01-.022.008-.022.006-.023.006-.021.004-.022.004-.021.001-.021.001-.021-.001-.021-.001-.021-.004-.021-.004-.022-.006-.021-.006-.023-.008-.022-.01-.022-.01-.023-.012-.023-.013-.023-.014-.023-.015-.024-.017-.023-.018-.024-.019-.024-.02-.025-.021-.024-.023-.024-.023-.025-.051-.05-.056-.05-.06-.05-.065-.051-.07-.052-.074-.051-.079-.052-.083-.052-.088-.052-.092-.052-.096-.052-.101-.052-.106-.052-.11-.052-.114-.052-.118-.051-.123-.051-.126-.051-.131-.05-.136-.05-.139-.049-.143-.048-.148-.048-.152-.048-.155-.046-.16-.046-.163-.045-.168-.043-.172-.043-.175-.042-.179-.041-.183-.04-.187-.038-.191-.038-.194-.036-.198-.034-.202-.033-.205-.032-.21-.031-.212-.028-.216-.027-.22-.026-.224-.023-.226-.022-.231-.021-.233-.018-.237-.016-.241-.014-.244-.012-.247-.011-.25-.008-.254-.005-.257-.004-.26-.001-.26.001z"></path></symbol></defs><defs><symbol id="ded06ba1e0255-clock" width="24" height="24"><path transform="scale(.5)" d="M12 2c5.514 0 10 4.486 10 10s-4.486 10-10 10-10-4.486-10-10 4.486-10 10-10zm0-2c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm5.848 12.459c.202.038.202.333.001.372-1.907.361-6.045 1.111-6.547 1.111-.719 0-1.301-.582-1.301-1.301 0-.512.77-5.447 1.125-7.445.034-.192.312-.181.343.014l.985 6.238 5.394 1.011z"></path></symbol></defs><defs><marker id="ded06ba1e0255-arrowhead" refX="7.9" refY="5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path d="M -1 0 L 10 5 L 0 10 z"></path></marker></defs><defs><marker id="ded06ba1e0255-crosshead" markerWidth="15" markerHeight="8" orient="auto" refX="4" refY="4.5"><path fill="none" stroke="#000000" stroke-width="1pt" d="M 1,2 L 6,7 M 6,2 L 1,7" style="stroke-dasharray: 0, 0;"></path></marker></defs><defs><marker id="ded06ba1e0255-filled-head" refX="15.5" refY="7" markerWidth="20" markerHeight="28" orient="auto"><path d="M 18,7 L9,13 L14,7 L9,1 Z"></path></marker></defs><defs><marker id="ded06ba1e0255-sequencenumber" refX="15" refY="15" markerWidth="60" markerHeight="40" orient="auto"><circle cx="15" cy="15" r="6"></circle></marker></defs><defs><marker id="ded06ba1e0255-solidTopArrowHead" refX="7.9" refY="7.25" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path d="M 0 0 L 10 8 L 0 8 z"></path></marker></defs><defs><marker id="ded06ba1e0255-solidBottomArrowHead" refX="7.9" refY="0.75" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path d="M 0 0 L 10 0 L 0 8 z"></path></marker></defs><defs><marker id="ded06ba1e0255-stickTopArrowHead" refX="7.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path d="M 0 0 L 7 7" stroke="black" stroke-width="1.5" fill="none"></path></marker></defs><defs><marker id="ded06ba1e0255-stickBottomArrowHead" refX="7.5" refY="0" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path d="M 0 7 L 7 0" stroke="black" stroke-width="1.5" fill="none"></path></marker></defs><text x="250" y="80" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">push feature/cart, open PR</text><line x1="76" y1="115" x2="423" y2="115" class="messageLine0" data-et="message" data-id="i0" data-from="A" data-to="G" stroke-width="2" stroke="none" marker-end="url(#ded06ba1e0255-arrowhead)" style="fill: none;"></line><text x="428" y="130" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">run tests</text><path d="M 428,165 C 488,155 488,195 428,185" class="messageLine0" data-et="message" data-id="i1" data-from="G" data-to="G" stroke-width="2" stroke="none" marker-end="url(#ded06ba1e0255-arrowhead)" style="fill: none;"></path><text x="556" y="210" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">review: request changes</text><line x1="681" y1="245" x2="431" y2="245" class="messageLine0" data-et="message" data-id="i2" data-from="M" data-to="G" stroke-width="2" stroke="none" marker-end="url(#ded06ba1e0255-arrowhead)" style="fill: none;"></line><text x="250" y="260" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">push new commits, same PR updates</text><line x1="76" y1="295" x2="423" y2="295" class="messageLine0" data-et="message" data-id="i3" data-from="A" data-to="G" stroke-width="2" stroke="none" marker-end="url(#ded06ba1e0255-arrowhead)" style="fill: none;"></line><text x="556" y="310" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">approve</text><line x1="681" y1="345" x2="431" y2="345" class="messageLine0" data-et="message" data-id="i4" data-from="M" data-to="G" stroke-width="2" stroke="none" marker-end="url(#ded06ba1e0255-arrowhead)" style="fill: none;"></line><text x="250" y="360" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">merge, delete branch</text><line x1="76" y1="395" x2="423" y2="395" class="messageLine0" data-et="message" data-id="i5" data-from="A" data-to="G" stroke-width="2" stroke="none" marker-end="url(#ded06ba1e0255-arrowhead)" style="fill: none;"></line></svg></div>

### A useful description

```text
What: applies the coupon before tax
Why: SHOP-214, customers were charged ₹18 extra
How to test: add 2 items, apply SAVE10, total must be ₹1,062
Screenshots: before / after
```

> **At work: a PR nobody reviews**
> 
> **Situation.** Asha's PR changes 62 files. Three days pass.
> 
> **Do this:** Split it: first the refactor, then the API, then the page. Small PRs get read properly.
> 
> **Not that:** Opening a second task on the same branch. One task, one branch, one PR; every new commit pushed to the branch joins the open PR.

> **At work: a wrong commit is inside your open PR**
> 
> **Situation.** The newest commit on Asha's own PR branch belongs to another task.
> 
> **Do this:** Save it first: `git branch other-task`. Then `git reset --hard HEAD~1` with a clean working directory, and `git push --force-with-lease --force-if-includes`. The PR updates itself.
> 
> **Not that:** Closing the PR and opening a new one, which loses the review comments. If others use the branch, use `git revert` instead of a force push.

> **At work: not finished, but you want early feedback**
> 
> **Situation.** Asha is unsure about the database design.
> 
> **Do this:** Open a **draft** PR and ask one specific question.
> 
> **Not that:** Two weeks of silent work in the wrong direction.

**How common it is:** GitHub's Octoverse 2025 report counts 518.7 million merged pull requests in public projects in the year to August 2025.

**Say:** "A pull request asks the team to review and merge my branch. It shows the diff, runs CI and records the discussion. I keep it small, explain why, and say how to test it."

**Real-life example:** submitting a leave form that a manager checks before it becomes official.

## 8.2 Code review

| As the author | As the reviewer |
|---|---|
| Review your own diff first | Look at correctness, security, tests, then style |
| Reply to every comment | Comment on the code, not the person |
| Push fixes as new commits | Say what is blocking and what is optional |

GitHub's three choices: **Comment**, **Approve**, **Request changes**.

> **At work: the diff is fine, the page is not**
> 
> **Situation.** Asha's PR adds a dark background, one line. Ravi opens the page and sees that the old teal heading is hard to read. The PR does not change that heading; at most it is a grey line in the diff.
> 
> **Do this:** As a reviewer, run the branch and look at what the change touches indirectly. Asha pushes a lighter colour to the same branch, and the open PR shows the new commit.
> 
> **Not that:** Reading only the red and green lines.

> **At work: you disagree with a comment**
> 
> **Situation.** Ravi asks Asha to use a library; Asha thinks plain code is simpler.
> 
> **Do this:** Explain with a reason. If two rounds do not settle it, have a five-minute call and write the decision in the PR.
> 
> **Not that:** A 30-comment fight, or merging without an answer.

> **At work: "LGTM" in ten seconds**
> 
> **Situation.** A 400-line payment change is waiting and everyone is busy.
> 
> **Do this:** Pull the branch, run it, read the risky parts, ask about missing tests.
> 
> **Not that:** Approving without reading. Your approval means you share the responsibility.

**Say:** "Review catches bugs, spreads knowledge and keeps the code consistent. I comment on the code, separate must-fix from nice-to-have, and as an author I answer every point."

**Real-life example:** a second pharmacist checking a prescription before it is handed over.

## 8.3 Three ways to merge a PR

| Button | Result on `main` | Good when |
|---|---|---|
| **Create a merge commit** | All commits plus one merge commit | History of the branch matters |
| **Squash and merge** | One new commit | Small PRs with messy commits |
| **Rebase and merge** | Each commit copied on top, no merge commit | Clean, meaningful commits |

**Trap:** The merge commit button uses `--no-ff`. GitHub makes a merge commit even when `main` has not moved, while a plain `git merge` on your laptop would fast-forward. After the merge your laptop knows nothing about it: `git switch main`, then `git pull`.

> **At work: choosing for the team**
> 
> **Situation.** `main` is full of "wip" and "fix typo".
> 
> **Do this:** Allow only squash merging in the settings. One PR becomes one commit, and one revert undoes it.
> 
> **Not that:** Letting each person choose differently, or continuing on a branch after it was squash merged.

**Say:** "Merge commit keeps everything, squash turns the PR into one commit, rebase keeps separate commits in a straight line. Many teams use squash for a readable main and easy reverts."

**Real-life example:** send the whole chat, a one-line summary, or the cleaned key points.

## 8.4 Fork and upstream

| | Branch | Fork |
|---|---|---|
| Where | Same repository | A copy under your account |
| Needs | Write access | Only read access |
| Used in | Company teams | Open source, outside contributors |

```bash
git clone git@github.com:asha/project.git        # your fork = origin
cd project
git remote add upstream https://github.com/org/project.git
# later, bring your fork up to date
git fetch upstream
git switch main
git merge --ff-only upstream/main
git push origin main
```

GitHub also has a **Sync fork** button.

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 8.4 Fork and upstream" style="--w:654px"><svg id="dc0a9fe37752f" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 653.5px;" viewBox="0 0 653.5 159" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#dc0a9fe37752f{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#dc0a9fe37752f .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#dc0a9fe37752f .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#dc0a9fe37752f .error-icon{fill:var(--d-fill-3);}#dc0a9fe37752f .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#dc0a9fe37752f .edge-thickness-normal{stroke-width:1px;}#dc0a9fe37752f .edge-thickness-thick{stroke-width:3.5px;}#dc0a9fe37752f .edge-pattern-solid{stroke-dasharray:0;}#dc0a9fe37752f .edge-thickness-invisible{stroke-width:0;fill:none;}#dc0a9fe37752f .edge-pattern-dashed{stroke-dasharray:3;}#dc0a9fe37752f .edge-pattern-dotted{stroke-dasharray:2;}#dc0a9fe37752f .marker{fill:var(--d-line);stroke:var(--d-line);}#dc0a9fe37752f .marker.cross{stroke:var(--d-line);}#dc0a9fe37752f svg{font-family:Inter Variable;font-size:14px;}#dc0a9fe37752f p{margin:0;}#dc0a9fe37752f .label{font-family:Inter Variable;color:var(--d-text);}#dc0a9fe37752f .cluster-label text{fill:var(--d-text);}#dc0a9fe37752f .cluster-label span{color:var(--d-text);}#dc0a9fe37752f .cluster-label span p{background-color:transparent;}#dc0a9fe37752f .label text,#dc0a9fe37752f span{fill:var(--d-text);color:var(--d-text);}#dc0a9fe37752f .node rect,#dc0a9fe37752f .node circle,#dc0a9fe37752f .node ellipse,#dc0a9fe37752f .node polygon,#dc0a9fe37752f .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#dc0a9fe37752f .rough-node .label text,#dc0a9fe37752f .node .label text,#dc0a9fe37752f .image-shape .label,#dc0a9fe37752f .icon-shape .label{text-anchor:middle;}#dc0a9fe37752f .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#dc0a9fe37752f .rough-node .label,#dc0a9fe37752f .node .label,#dc0a9fe37752f .image-shape .label,#dc0a9fe37752f .icon-shape .label{text-align:center;}#dc0a9fe37752f .node.clickable{cursor:pointer;}#dc0a9fe37752f .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#dc0a9fe37752f .arrowheadPath{fill:#0b0b0b;}#dc0a9fe37752f .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#dc0a9fe37752f .flowchart-link{stroke:var(--d-line);fill:none;}#dc0a9fe37752f .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#dc0a9fe37752f .edgeLabel p{background-color:var(--d-fill-3);}#dc0a9fe37752f .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#dc0a9fe37752f .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#dc0a9fe37752f .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#dc0a9fe37752f .cluster text{fill:var(--d-text);}#dc0a9fe37752f .cluster span{color:var(--d-text);}#dc0a9fe37752f .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#dc0a9fe37752f .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#dc0a9fe37752f div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#dc0a9fe37752f .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#dc0a9fe37752f rect.text{fill:none;stroke-width:0;}#dc0a9fe37752f .icon-shape,#dc0a9fe37752f .image-shape{background-color:var(--d-fill-3);text-align:center;}#dc0a9fe37752f .icon-shape p,#dc0a9fe37752f .image-shape p{background-color:var(--d-fill-3);padding:2px;}#dc0a9fe37752f .icon-shape .label rect,#dc0a9fe37752f .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#dc0a9fe37752f .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#dc0a9fe37752f .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#dc0a9fe37752f .node .neo-node{stroke:var(--d-border);}#dc0a9fe37752f [data-look="neo"].node rect,#dc0a9fe37752f [data-look="neo"].cluster rect,#dc0a9fe37752f [data-look="neo"].node polygon{stroke:url(#dc0a9fe37752f-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dc0a9fe37752f [data-look="neo"].swimlane.cluster rect{filter:none;}#dc0a9fe37752f [data-look="neo"].node path{stroke:url(#dc0a9fe37752f-gradient);stroke-width:1px;}#dc0a9fe37752f [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dc0a9fe37752f [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#dc0a9fe37752f [data-look="neo"].node circle{stroke:url(#dc0a9fe37752f-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dc0a9fe37752f [data-look="neo"].node circle .state-start{fill:#000000;}#dc0a9fe37752f [data-look="neo"].icon-shape .icon{fill:url(#dc0a9fe37752f-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dc0a9fe37752f [data-look="neo"].icon-shape .icon-neo path{stroke:url(#dc0a9fe37752f-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dc0a9fe37752f :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="dc0a9fe37752f_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="dc0a9fe37752f_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="dc0a9fe37752f_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="dc0a9fe37752f_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="dc0a9fe37752f_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="dc0a9fe37752f_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="dc0a9fe37752f_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="dc0a9fe37752f_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="dc0a9fe37752f_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="dc0a9fe37752f_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="dc0a9fe37752f_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="dc0a9fe37752f_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M141.203,46.021L151.85,42.267C162.497,38.514,183.792,31.007,204.427,28.768C225.062,26.53,245.038,29.559,255.026,31.074L265.014,32.589" id="dc0a9fe37752f-L_U_O_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_U_O_0" data-points="W3sieCI6MTQxLjIwMzEyNSwieSI6NDYuMDIwNzc1OTU0OTc1NDV9LHsieCI6MjA1LjA4NTkzNzUsInkiOjIzLjV9LHsieCI6MjY4Ljk2ODc1LCJ5IjozMy4xODgzODg2MjU1OTI0Mn1d" data-look="classic" marker-end="url(#dc0a9fe37752f_flowchart-v2-pointEnd)"></path><path d="M411.547,44L422.607,44C433.667,44,455.786,44,479.695,52.952C503.604,61.904,529.303,79.809,542.152,88.761L555.001,97.713" id="dc0a9fe37752f-L_O_L_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_O_L_0" data-points="W3sieCI6NDExLjU0Njg3NSwieSI6NDR9LHsieCI6NDc3LjkwNjI1LCJ5Ijo0NH0seyJ4Ijo1NTguMjgyNzgzNzQyMzMxMywieSI6MTAwfV0=" data-look="classic" marker-end="url(#dc0a9fe37752f_flowchart-v2-pointEnd)"></path><path d="M544.266,138.698L533.206,141.581C522.146,144.465,500.026,150.233,473.916,140.87C447.806,131.508,417.705,107.016,402.655,94.77L387.605,82.525" id="dc0a9fe37752f-L_L_O_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_L_O_0" data-points="W3sieCI6NTQ0LjI2NTYyNSwieSI6MTM4LjY5NzcyMjU2NzI4Nzh9LHsieCI6NDc3LjkwNjI1LCJ5IjoxNTZ9LHsieCI6Mzg0LjUwMTk1MzEyNSwieSI6ODB9XQ==" data-look="classic" marker-end="url(#dc0a9fe37752f_flowchart-v2-pointEnd)"></path><path d="M268.969,57.449L258.322,59.457C247.674,61.466,226.38,65.483,205.753,67.491C185.125,69.5,165.164,69.5,155.184,69.5L145.203,69.5" id="dc0a9fe37752f-L_O_U_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_O_U_0" data-points="W3sieCI6MjY4Ljk2ODc1LCJ5Ijo1Ny40NDg1ODk3NTg0MDk0M30seyJ4IjoyMDUuMDg1OTM3NSwieSI6NjkuNX0seyJ4IjoxNDEuMjAzMTI1LCJ5Ijo2OS41fV0=" data-look="classic" marker-end="url(#dc0a9fe37752f_flowchart-v2-pointEnd)"></path><path d="M141.203,98.083L151.85,102.653C162.497,107.222,183.792,116.361,216.967,120.931C250.143,125.5,295.201,125.5,340.671,125.5C386.141,125.5,432.023,125.5,465.358,125.5C498.693,125.5,519.479,125.5,529.872,125.5L540.266,125.5" id="dc0a9fe37752f-L_U_L_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_U_L_0" data-points="W3sieCI6MTQxLjIwMzEyNSwieSI6OTguMDgzNDAzMTg1MjQ3Mjh9LHsieCI6MjA1LjA4NTkzNzUsInkiOjEyNS41fSx7IngiOjM0MC4yNTc4MTI1LCJ5IjoxMjUuNX0seyJ4Ijo0NzcuOTA2MjUsInkiOjEyNS41fSx7IngiOjU0NC4yNjU2MjUsInkiOjEyNS41fV0=" data-look="classic" marker-end="url(#dc0a9fe37752f_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel" transform="translate(205.0859375, 23.5)"><g class="label" data-id="L_U_O_0" transform="translate(-13.171875, -10.5)"><foreignObject width="26.34375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>fork</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(477.90625, 44)"><g class="label" data-id="L_O_L_0" transform="translate(-18.109375, -10.5)"><foreignObject width="36.21875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>clone</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(457.80106, 139.64107)"><g class="label" data-id="L_L_O_0" transform="translate(-41.359375, -10.5)"><foreignObject width="82.71875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>push branch</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(205.0859375, 69.5)"><g class="label" data-id="L_O_U_0" transform="translate(-38.8828125, -10.5)"><foreignObject width="77.765625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>pull request</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(340.2578125, 125.5)"><g class="label" data-id="L_U_L_0" transform="translate(-49.9375, -10.5)"><foreignObject width="99.875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>fetch upstream</p></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="dc0a9fe37752f-flowchart-U-0" data-look="classic" transform="translate(74.6015625, 69.5)"><rect class="basic label-container" style="" x="-66.6015625" y="-36" width="133.203125" height="72"></rect><g class="label" style="" transform="translate(-36.6015625, -21)"><rect></rect><foreignObject width="73.203125" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>upstream<br>org/project</p></span></div></foreignObject></g></g><g class="node default" id="dc0a9fe37752f-flowchart-O-1" data-look="classic" transform="translate(340.2578125, 44)"><rect class="basic label-container" style="" x="-71.2890625" y="-36" width="142.578125" height="72"></rect><g class="label" style="" transform="translate(-41.2890625, -21)"><rect></rect><foreignObject width="82.578125" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>origin<br>asha/project</p></span></div></foreignObject></g></g><g class="node default" id="dc0a9fe37752f-flowchart-L-3" data-look="classic" transform="translate(594.8828125, 125.5)"><rect class="basic label-container" style="" x="-50.6171875" y="-25.5" width="101.234375" height="51"></rect><g class="label" style="" transform="translate(-20.6171875, -10.5)"><rect></rect><foreignObject width="41.234375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>laptop</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="dc0a9fe37752f-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="dc0a9fe37752f-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="dc0a9fe37752f-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

> **At work: your first open source contribution**
> 
> **Situation.** Asha found a wrong example in a library's documentation.
> 
> **Do this:** Read `CONTRIBUTING.md`, look for an existing issue, fork, create a branch, make one small change, open a PR to upstream.
> 
> **Not that:** Committing to your fork's `main`. Every later commit there joins the PR, and syncing with upstream becomes painful.

**Say:** "A fork is my own server-side copy, used when I have no write access. origin is my fork, upstream is the original. I branch in the fork and open a PR to upstream."

**Real-life example:** you cannot write in a library book, so you photocopy it, mark your corrections and send them to the author.

## 8.5 Issues and linking

An issue records a bug, task or idea. `Fixes #42` in the PR description closes issue 42 when the PR is merged into the **default** branch.

A useful bug report: steps, expected result, actual result, version, screenshot.

> **At work: "login not working"**
> 
> **Situation.** A tester writes only those three words.
> 
> **Do this:** Use an issue template asking for steps, browser, account type and time of failure. Link the fixing PR.
> 
> **Not that:** Fixing it from a hallway chat. Six months later nobody knows why the code changed.

**Say:** "Issues track the why, pull requests track the how. I link them, so from any line of code I can reach the commit, the PR and the original problem."

**Real-life example:** a complaint number at a service centre that joins the complaint, the visit and the repair.

## 8.6 Protecting main

Branch protection rules and the newer **rulesets** can demand:

- a pull request, with one or more approvals
- passing checks (tests, lint)
- approval from the owners in `CODEOWNERS`
- resolved conversations, signed commits, linear history
- no force push and no deletion

```text
# .github/CODEOWNERS   (the last matching line wins)
*            @shopkart/web-team
/payments/   @shopkart/payments-team
```

On free personal accounts these protections work for public repositories; private ones need a paid plan.

> **At work: someone pushed straight to main**
> 
> **Situation.** An untested change took the site down.
> 
> **Do this:** Revert, then turn on required PRs, one approval and passing tests, for administrators too.
> 
> **Not that:** Only announcing "please be careful". Rules that a tool can enforce should be enforced by the tool.

**Say:** "main is protected: no direct or force pushes, at least one approval, and green checks. CODEOWNERS automatically asks the right team for sensitive folders."

**Real-life example:** a bank locker needs two keys, whoever you are.

## 8.7 GitHub Actions

:::tip[In simple words]
GitHub runs your commands on its machines when something happens.
:::

| Word | Meaning |
|---|---|
| Workflow | A YAML file in `.github/workflows/` |
| Event | What starts it: `push`, `pull_request`, a schedule |
| Job | Runs on one machine (runner); jobs run in parallel by default |
| Step | One command or one ready-made action |

```yaml
name: tests
on:
  pull_request:
  push:
    branches: [main]
permissions:
  contents: read
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 24
      - run: npm ci
      - run: npm test
```

**CI** tests each change automatically. **CD** delivers or deploys what passed.

> **At work: green on the laptop, red in CI**
> 
> **Situation.** Tests pass for Asha and fail on GitHub.
> 
> **Do this:** Read the first error in the log. Usual causes: a file not committed, a different Node version, a missing secret, or letter case in file names (Linux treats `Cart.js` and `cart.js` as two files).
> 
> **Not that:** Re-running until it turns green, or disabling the test.

> **At work: a deployment needs a password**
> 
> **Situation.** The workflow must log in to the server.
> 
> **Do this:** Store it under **Secrets** and use `${{ secrets.DEPLOY_KEY }}`; where the cloud supports it, use short-lived OIDC login.
> 
> **Not that:** Writing it in the YAML file. Everyone with read access sees it.

**Say:** "Actions runs workflows on events. On each PR ours would install, lint and test, and branch protection blocks the merge until it passes. Secrets stay in GitHub's secret store."

**Real-life example:** airport security: every bag goes through the same scanner, no matter who owns it.

## 8.8 README, profile and repository files

| File | Purpose |
|---|---|
| `README.md` | What it is, how to run it |
| `LICENSE` | What others may do with it |
| `CONTRIBUTING.md` | How to contribute |
| `.github/PULL_REQUEST_TEMPLATE.md` | Reminds authors what to write |

Without a licence, people can read public code but have no general permission to reuse it.

> **At work: a new joiner needs two days to start the app**
> 
> **Situation.** Setup steps live in Ravi's memory.
> 
> **Do this:** Write them in the README, and let each new joiner correct whatever failed.
> 
> **Not that:** Explaining it again on a call for each person.

> **At work: a recruiter opens your GitHub**
> 
> **Situation.** You have 30 repositories, most of them empty.
> 
> **Do this:** Pin your best few. Each gets a README with the purpose, a screenshot, a live link and how to run it.
> 
> **Not that:** Pushing fake commits to make the graph green. One question about the project exposes it.

**Say:** "A good README lets a stranger run the project without asking me: purpose, setup, environment variables, commands and a screenshot."

**Real-life example:** the instruction sheet inside a furniture box.

## 8.9 Test yourself

1. Is a pull request part of Git? — No, it is a platform feature.
2. In a fork setup, what are `origin` and `upstream`? — Your fork and the original.
3. Which merge button gives one commit per PR? — Squash and merge.
4. How do you update an open PR? — Push more commits to the same branch.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Complete Git and GitHub Tutorial](https://youtu.be/apGV9Kg7ics) by Kunal Kushwaha, [Git and GitHub for Beginners](https://youtu.be/RGOj5yH7evk) by Gwen Faraday, freeCodeCamp.org, [Git & GitHub Crash Course](https://youtu.be/mAFoROnOfHs) by Sumit Saha, freeCodeCamp.org, and [Git Click Forever](https://www.youtube.com/watch?v=PlG2avF6nK8) by Zachary Huang, with corrections and additions.

</div>
