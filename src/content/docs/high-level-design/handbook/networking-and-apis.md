---
title: "Networking and APIs"
description: "TCP is a registered courier who gets a signature for every parcel. UDP is dropping leaflets through letterboxes. HTTP and WebSocket are the languages written inside the parcels."
head: [{"tag":"title","content":"Networking and APIs | High Level Design notes"},{"tag":"style","content":"html:root{--hue:15}"}]
sidebar: {"label":"2. Networking and APIs","order":2}
---

<nav class="doc-tabs" aria-label="High Level Design documents" data-pagefind-ignore><a href="/high-level-design/handbook/" aria-current="true">Handbook</a><a href="/high-level-design/interview/">Interview</a><a href="/high-level-design/visual/">Visual guide</a><a href="/high-level-design/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>27 system designs</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/High_Level_Design_Learning_Handbook.pdf">Handbook PDF</a></p>

## 2.1 Protocols and layers

:::tip[In simple words]
TCP is a registered courier who gets a signature for every parcel. UDP is dropping leaflets through letterboxes. HTTP and WebSocket are the languages written inside the parcels.
:::

:::note[Technical definition]
A **protocol** is an agreed set of rules for how machines address, deliver and interpret data. Transport protocols (TCP, UDP) move data between processes; application protocols (HTTP, WebSocket) give it meaning.
:::

The network between two machines is unreliable: packets can be lost, duplicated, delayed or reordered. Applications want different answers to that. A bank transfer must arrive complete. A video call would rather skip a frame than wait for it.

| Layer | Job | Examples |
|---|---|---|
| Application | Meaning of the messages | HTTP, WebSocket, DNS, SMTP |
| Transport | Delivery between two processes (ports) | TCP, UDP, QUIC (runs over UDP) |
| Internet | Routing between hosts (IP addresses) | IPv4, IPv6 |
| Link | Frames on one local segment | Ethernet, Wi-Fi |

Each layer wraps the data of the layer above with its own header. In system design you mostly choose at the top two.

## 2.2 What happens when you enter a URL

:::tip[In simple words]
Look up the number, make the call, agree on a secret language, then talk.
:::

A URL such as `http://example.com/docs/page.html` has a **scheme** (`http`), a **domain** (`example.com`), a **path** (`/docs/`) and a **resource** (`page.html`). It may also have a port, a query string and a fragment.

1. **DNS lookup** turns the domain into an IP address. The browser cache is asked first, then the operating system, then a DNS **resolver**, which asks other DNS servers only if it does not know.
2. **TCP connection** to that address.
3. **TLS handshake**, for HTTPS only.
4. **HTTP request and response.**
5. **Render.** Scripts and images are fetched the same way, reusing DNS answers and open connections.

Setting up a connection is the expensive part. So browsers keep it open (**keep-alive**) and use **TLS session resumption** to shorten later handshakes. You can also use TLS 1.3 or HTTP/3, and end TLS close to the user, for example at a CDN.

## 2.3 TCP and UDP

:::tip[In simple words]
TCP makes sure everything arrives in order, and waits if it must. UDP sends and forgets.
:::

:::note[Technical definition]
**TCP** gives a connection-oriented, reliable, ordered **byte stream**. **UDP** sends independent **datagrams** with ports and a checksum, and little else.
:::

TCP works with these parts:

- **Three-way handshake** before data: SYN, SYN-ACK, ACK.
- **Sequence numbers and acknowledgements:** lost segments are sent again, duplicates are dropped.
- **Flow control:** the receiver says how much it can accept.
- **Congestion control:** the sender slows down when the network is overloaded.

The cost is one round trip for setup, and **head-of-line blocking**: one lost segment holds back everything behind it.

| | TCP | UDP |
|---|---|---|
| Connection | Yes | No |
| Delivery and order | Guaranteed while the connection lives | Best effort |
| Unit | Byte stream | Datagram |
| Header | 20 bytes or more | 8 bytes |
| One to many | No | Broadcast and multicast possible |
| Typical use | Web, databases, email, files | Calls, games, most DNS lookups, QUIC |

Use UDP when late data is worthless, when the exchange is one small question and answer, or as a base for a smarter protocol. UDP can be made reliable if the application adds acknowledgements, ordering and congestion control. QUIC does exactly that.

**Trap:** TCP has no message boundaries. Two sends can arrive as one block, so the application must **frame** its messages, for example with a length prefix. From `tcp_framing.py`:

```text
TCP, no framing:    b'pay 100pay 200'
TCP, length prefix: [b'pay 100', b'pay 200']
UDP datagrams:      [b'pay 100', b'pay 200']
```

**Trap:** TCP's guarantee ends with the connection. If it breaks, the sender may not know whether the server did the work. Retries therefore need idempotency (2.11).

## 2.4 HTTP and its versions

:::tip[In simple words]
The client asks, the server answers, and the server forgets.
:::

:::note[Technical definition]
**HTTP** is a **stateless request-response** protocol. Each request carries what the server needs, such as a cookie or a token.
:::

```http
GET /users/42 HTTP/1.1
Host: api.example.com
Authorization: Bearer <token>
```

| Version | Transport | What improved |
|---|---|---|
| HTTP/1.1 | TCP | Reused connections; in practice one outstanding request per connection |
| HTTP/2 | TCP | Many streams on one connection, binary frames, header compression; a lost TCP segment still stalls all streams |
| HTTP/3 | QUIC over UDP | A loss stalls only its own stream; faster setup; survives a change of IP address |

## 2.5 HTTPS and the TLS handshake

:::tip[In simple words]
Use a slow, strong padlock once to share a small key. Then use the small key for everything.
:::

:::note[Technical definition]
**HTTPS** is HTTP inside **TLS**, which encrypts, checks integrity, and proves the server's identity with a certificate. The handshake agrees on a **session key** before any data is sent.
:::

The classic TLS 1.2 form with RSA is the easiest to follow:

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 2.5 HTTPS and the TLS handshake" style="--w:679px"><svg id="d697122827e56" width="100%" xmlns="http://www.w3.org/2000/svg" style="max-width: 678.5px;" viewBox="-104.5 -10 678.5 681" role="graphics-document document" aria-roledescription="sequence"><g><rect x="357" y="595" fill="#eaeaea" stroke="#666" width="150" height="65" name="S" rx="3" ry="3" class="actor actor-bottom"></rect><text x="432" y="627.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box" style="text-anchor: middle; font-size: 16px; font-weight: 400;"><tspan x="432" dy="0">Server</tspan></text></g><g><rect x="0" y="595" fill="#eaeaea" stroke="#666" width="150" height="65" name="C" rx="3" ry="3" class="actor actor-bottom"></rect><text x="75" y="627.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box" style="text-anchor: middle; font-size: 16px; font-weight: 400;"><tspan x="75" dy="0">Client</tspan></text></g><g><line id="actor13" x1="432" y1="65" x2="432" y2="595" class="actor-line 200" stroke-width="0.5px" stroke="#999" name="S" data-et="life-line" data-id="S"></line><g id="root-13" data-et="participant" data-type="participant" data-id="S"><rect x="357" y="0" fill="#eaeaea" stroke="#666" width="150" height="65" name="S" rx="3" ry="3" class="actor actor-top"></rect><text x="432" y="32.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box" style="text-anchor: middle; font-size: 16px; font-weight: 400;"><tspan x="432" dy="0">Server</tspan></text></g></g><g><line id="actor12" x1="75" y1="65" x2="75" y2="595" class="actor-line 200" stroke-width="0.5px" stroke="#999" name="C" data-et="life-line" data-id="C"></line><g id="root-12" data-et="participant" data-type="participant" data-id="C"><rect x="0" y="0" fill="#eaeaea" stroke="#666" width="150" height="65" name="C" rx="3" ry="3" class="actor actor-top"></rect><text x="75" y="32.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box" style="text-anchor: middle; font-size: 16px; font-weight: 400;"><tspan x="75" dy="0">Client</tspan></text></g></g><style>#d697122827e56{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d697122827e56 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d697122827e56 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d697122827e56 .error-icon{fill:var(--d-fill-3);}#d697122827e56 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d697122827e56 .edge-thickness-normal{stroke-width:1px;}#d697122827e56 .edge-thickness-thick{stroke-width:3.5px;}#d697122827e56 .edge-pattern-solid{stroke-dasharray:0;}#d697122827e56 .edge-thickness-invisible{stroke-width:0;fill:none;}#d697122827e56 .edge-pattern-dashed{stroke-dasharray:3;}#d697122827e56 .edge-pattern-dotted{stroke-dasharray:2;}#d697122827e56 .marker{fill:var(--d-line);stroke:var(--d-line);}#d697122827e56 .marker.cross{stroke:var(--d-line);}#d697122827e56 svg{font-family:Inter Variable;font-size:14px;}#d697122827e56 p{margin:0;}#d697122827e56 .actor{stroke:var(--d-border);fill:var(--d-fill);stroke-width:1;}#d697122827e56 rect.actor.outer-path[data-look="neo"]{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d697122827e56 rect.note[data-look="neo"]{stroke:var(--d-border);fill:var(--d-fill-2);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d697122827e56 text.actor&gt;tspan{fill:var(--d-text);stroke:none;}#d697122827e56 .actor-line{stroke:var(--d-line);}#d697122827e56 .innerArc{stroke-width:1.5;stroke-dasharray:none;}#d697122827e56 .messageLine0{stroke-width:1.5;stroke-dasharray:none;stroke:var(--d-text);}#d697122827e56 .messageLine1{stroke-width:1.5;stroke-dasharray:2,2;stroke:var(--d-text);}#d697122827e56 [id$="-arrowhead"] path{fill:var(--d-text);stroke:var(--d-text);}#d697122827e56 .sequenceNumber{fill:#7e7d7c;}#d697122827e56 [id$="-sequencenumber"]{fill:var(--d-text);}#d697122827e56 [id$="-crosshead"] path{fill:var(--d-text);stroke:var(--d-text);}#d697122827e56 .messageText{fill:var(--d-text);stroke:none;}#d697122827e56 .labelBox{stroke:var(--d-border);fill:var(--d-fill-2);filter:none;}#d697122827e56 .labelText,#d697122827e56 .labelText&gt;tspan{fill:var(--d-text);stroke:none;}#d697122827e56 .loopText,#d697122827e56 .loopText&gt;tspan{fill:var(--d-text);stroke:none;}#d697122827e56 .sectionTitle,#d697122827e56 .sectionTitle&gt;tspan{fill:var(--d-text);stroke:none;}#d697122827e56 .loopLine{stroke-width:2px;stroke-dasharray:2,2;stroke:var(--d-border);fill:var(--d-border);}#d697122827e56 .note{stroke:var(--d-border);fill:var(--d-fill-2);}#d697122827e56 .noteText,#d697122827e56 .noteText&gt;tspan{fill:var(--d-text);stroke:none;font-weight:normal;}#d697122827e56 .activation0{fill:var(--d-fill-2);stroke:hsl(210, 2.2222222222%, 72.3529411765%);}#d697122827e56 .activation1{fill:var(--d-fill-2);stroke:hsl(210, 2.2222222222%, 72.3529411765%);}#d697122827e56 .activation2{fill:var(--d-fill-2);stroke:hsl(210, 2.2222222222%, 72.3529411765%);}#d697122827e56 .actorPopupMenu{position:absolute;}#d697122827e56 .actorPopupMenuPanel{position:absolute;fill:var(--d-fill);box-shadow:0px 8px 16px 0px rgba(0,0,0,0.2);filter:drop-shadow(3px 5px 2px rgb(0 0 0 / 0.4));}#d697122827e56 .actor-man circle,#d697122827e56 line{fill:var(--d-fill);stroke-width:2px;}#d697122827e56 g rect.rect{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));stroke:var(--d-border);}#d697122827e56 .node .neo-node{stroke:var(--d-border);}#d697122827e56 [data-look="neo"].node rect,#d697122827e56 [data-look="neo"].cluster rect,#d697122827e56 [data-look="neo"].node polygon{stroke:url(#d697122827e56-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d697122827e56 [data-look="neo"].swimlane.cluster rect{filter:none;}#d697122827e56 [data-look="neo"].node path{stroke:url(#d697122827e56-gradient);stroke-width:1px;}#d697122827e56 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d697122827e56 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d697122827e56 [data-look="neo"].node circle{stroke:url(#d697122827e56-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d697122827e56 [data-look="neo"].node circle .state-start{fill:#000000;}#d697122827e56 [data-look="neo"].icon-shape .icon{fill:url(#d697122827e56-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d697122827e56 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d697122827e56-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d697122827e56 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g></g><defs><symbol id="d697122827e56-computer" width="24" height="24"><path transform="scale(.5)" d="M2 2v13h20v-13h-20zm18 11h-16v-9h16v9zm-10.228 6l.466-1h3.524l.467 1h-4.457zm14.228 3h-24l2-6h2.104l-1.33 4h18.45l-1.297-4h2.073l2 6zm-5-10h-14v-7h14v7z"></path></symbol></defs><defs><symbol id="d697122827e56-database" fill-rule="evenodd" clip-rule="evenodd"><path transform="scale(.5)" d="M12.258.001l.256.004.255.005.253.008.251.01.249.012.247.015.246.016.242.019.241.02.239.023.236.024.233.027.231.028.229.031.225.032.223.034.22.036.217.038.214.04.211.041.208.043.205.045.201.046.198.048.194.05.191.051.187.053.183.054.18.056.175.057.172.059.168.06.163.061.16.063.155.064.15.066.074.033.073.033.071.034.07.034.069.035.068.035.067.035.066.035.064.036.064.036.062.036.06.036.06.037.058.037.058.037.055.038.055.038.053.038.052.038.051.039.05.039.048.039.047.039.045.04.044.04.043.04.041.04.04.041.039.041.037.041.036.041.034.041.033.042.032.042.03.042.029.042.027.042.026.043.024.043.023.043.021.043.02.043.018.044.017.043.015.044.013.044.012.044.011.045.009.044.007.045.006.045.004.045.002.045.001.045v17l-.001.045-.002.045-.004.045-.006.045-.007.045-.009.044-.011.045-.012.044-.013.044-.015.044-.017.043-.018.044-.02.043-.021.043-.023.043-.024.043-.026.043-.027.042-.029.042-.03.042-.032.042-.033.042-.034.041-.036.041-.037.041-.039.041-.04.041-.041.04-.043.04-.044.04-.045.04-.047.039-.048.039-.05.039-.051.039-.052.038-.053.038-.055.038-.055.038-.058.037-.058.037-.06.037-.06.036-.062.036-.064.036-.064.036-.066.035-.067.035-.068.035-.069.035-.07.034-.071.034-.073.033-.074.033-.15.066-.155.064-.16.063-.163.061-.168.06-.172.059-.175.057-.18.056-.183.054-.187.053-.191.051-.194.05-.198.048-.201.046-.205.045-.208.043-.211.041-.214.04-.217.038-.22.036-.223.034-.225.032-.229.031-.231.028-.233.027-.236.024-.239.023-.241.02-.242.019-.246.016-.247.015-.249.012-.251.01-.253.008-.255.005-.256.004-.258.001-.258-.001-.256-.004-.255-.005-.253-.008-.251-.01-.249-.012-.247-.015-.245-.016-.243-.019-.241-.02-.238-.023-.236-.024-.234-.027-.231-.028-.228-.031-.226-.032-.223-.034-.22-.036-.217-.038-.214-.04-.211-.041-.208-.043-.204-.045-.201-.046-.198-.048-.195-.05-.19-.051-.187-.053-.184-.054-.179-.056-.176-.057-.172-.059-.167-.06-.164-.061-.159-.063-.155-.064-.151-.066-.074-.033-.072-.033-.072-.034-.07-.034-.069-.035-.068-.035-.067-.035-.066-.035-.064-.036-.063-.036-.062-.036-.061-.036-.06-.037-.058-.037-.057-.037-.056-.038-.055-.038-.053-.038-.052-.038-.051-.039-.049-.039-.049-.039-.046-.039-.046-.04-.044-.04-.043-.04-.041-.04-.04-.041-.039-.041-.037-.041-.036-.041-.034-.041-.033-.042-.032-.042-.03-.042-.029-.042-.027-.042-.026-.043-.024-.043-.023-.043-.021-.043-.02-.043-.018-.044-.017-.043-.015-.044-.013-.044-.012-.044-.011-.045-.009-.044-.007-.045-.006-.045-.004-.045-.002-.045-.001-.045v-17l.001-.045.002-.045.004-.045.006-.045.007-.045.009-.044.011-.045.012-.044.013-.044.015-.044.017-.043.018-.044.02-.043.021-.043.023-.043.024-.043.026-.043.027-.042.029-.042.03-.042.032-.042.033-.042.034-.041.036-.041.037-.041.039-.041.04-.041.041-.04.043-.04.044-.04.046-.04.046-.039.049-.039.049-.039.051-.039.052-.038.053-.038.055-.038.056-.038.057-.037.058-.037.06-.037.061-.036.062-.036.063-.036.064-.036.066-.035.067-.035.068-.035.069-.035.07-.034.072-.034.072-.033.074-.033.151-.066.155-.064.159-.063.164-.061.167-.06.172-.059.176-.057.179-.056.184-.054.187-.053.19-.051.195-.05.198-.048.201-.046.204-.045.208-.043.211-.041.214-.04.217-.038.22-.036.223-.034.226-.032.228-.031.231-.028.234-.027.236-.024.238-.023.241-.02.243-.019.245-.016.247-.015.249-.012.251-.01.253-.008.255-.005.256-.004.258-.001.258.001zm-9.258 20.499v.01l.001.021.003.021.004.022.005.021.006.022.007.022.009.023.01.022.011.023.012.023.013.023.015.023.016.024.017.023.018.024.019.024.021.024.022.025.023.024.024.025.052.049.056.05.061.051.066.051.07.051.075.051.079.052.084.052.088.052.092.052.097.052.102.051.105.052.11.052.114.051.119.051.123.051.127.05.131.05.135.05.139.048.144.049.147.047.152.047.155.047.16.045.163.045.167.043.171.043.176.041.178.041.183.039.187.039.19.037.194.035.197.035.202.033.204.031.209.03.212.029.216.027.219.025.222.024.226.021.23.02.233.018.236.016.24.015.243.012.246.01.249.008.253.005.256.004.259.001.26-.001.257-.004.254-.005.25-.008.247-.011.244-.012.241-.014.237-.016.233-.018.231-.021.226-.021.224-.024.22-.026.216-.027.212-.028.21-.031.205-.031.202-.034.198-.034.194-.036.191-.037.187-.039.183-.04.179-.04.175-.042.172-.043.168-.044.163-.045.16-.046.155-.046.152-.047.148-.048.143-.049.139-.049.136-.05.131-.05.126-.05.123-.051.118-.052.114-.051.11-.052.106-.052.101-.052.096-.052.092-.052.088-.053.083-.051.079-.052.074-.052.07-.051.065-.051.06-.051.056-.05.051-.05.023-.024.023-.025.021-.024.02-.024.019-.024.018-.024.017-.024.015-.023.014-.024.013-.023.012-.023.01-.023.01-.022.008-.022.006-.022.006-.022.004-.022.004-.021.001-.021.001-.021v-4.127l-.077.055-.08.053-.083.054-.085.053-.087.052-.09.052-.093.051-.095.05-.097.05-.1.049-.102.049-.105.048-.106.047-.109.047-.111.046-.114.045-.115.045-.118.044-.12.043-.122.042-.124.042-.126.041-.128.04-.13.04-.132.038-.134.038-.135.037-.138.037-.139.035-.142.035-.143.034-.144.033-.147.032-.148.031-.15.03-.151.03-.153.029-.154.027-.156.027-.158.026-.159.025-.161.024-.162.023-.163.022-.165.021-.166.02-.167.019-.169.018-.169.017-.171.016-.173.015-.173.014-.175.013-.175.012-.177.011-.178.01-.179.008-.179.008-.181.006-.182.005-.182.004-.184.003-.184.002h-.37l-.184-.002-.184-.003-.182-.004-.182-.005-.181-.006-.179-.008-.179-.008-.178-.01-.176-.011-.176-.012-.175-.013-.173-.014-.172-.015-.171-.016-.17-.017-.169-.018-.167-.019-.166-.02-.165-.021-.163-.022-.162-.023-.161-.024-.159-.025-.157-.026-.156-.027-.155-.027-.153-.029-.151-.03-.15-.03-.148-.031-.146-.032-.145-.033-.143-.034-.141-.035-.14-.035-.137-.037-.136-.037-.134-.038-.132-.038-.13-.04-.128-.04-.126-.041-.124-.042-.122-.042-.12-.044-.117-.043-.116-.045-.113-.045-.112-.046-.109-.047-.106-.047-.105-.048-.102-.049-.1-.049-.097-.05-.095-.05-.093-.052-.09-.051-.087-.052-.085-.053-.083-.054-.08-.054-.077-.054v4.127zm0-5.654v.011l.001.021.003.021.004.021.005.022.006.022.007.022.009.022.01.022.011.023.012.023.013.023.015.024.016.023.017.024.018.024.019.024.021.024.022.024.023.025.024.024.052.05.056.05.061.05.066.051.07.051.075.052.079.051.084.052.088.052.092.052.097.052.102.052.105.052.11.051.114.051.119.052.123.05.127.051.131.05.135.049.139.049.144.048.147.048.152.047.155.046.16.045.163.045.167.044.171.042.176.042.178.04.183.04.187.038.19.037.194.036.197.034.202.033.204.032.209.03.212.028.216.027.219.025.222.024.226.022.23.02.233.018.236.016.24.014.243.012.246.01.249.008.253.006.256.003.259.001.26-.001.257-.003.254-.006.25-.008.247-.01.244-.012.241-.015.237-.016.233-.018.231-.02.226-.022.224-.024.22-.025.216-.027.212-.029.21-.03.205-.032.202-.033.198-.035.194-.036.191-.037.187-.039.183-.039.179-.041.175-.042.172-.043.168-.044.163-.045.16-.045.155-.047.152-.047.148-.048.143-.048.139-.05.136-.049.131-.05.126-.051.123-.051.118-.051.114-.052.11-.052.106-.052.101-.052.096-.052.092-.052.088-.052.083-.052.079-.052.074-.051.07-.052.065-.051.06-.05.056-.051.051-.049.023-.025.023-.024.021-.025.02-.024.019-.024.018-.024.017-.024.015-.023.014-.023.013-.024.012-.022.01-.023.01-.023.008-.022.006-.022.006-.022.004-.021.004-.022.001-.021.001-.021v-4.139l-.077.054-.08.054-.083.054-.085.052-.087.053-.09.051-.093.051-.095.051-.097.05-.1.049-.102.049-.105.048-.106.047-.109.047-.111.046-.114.045-.115.044-.118.044-.12.044-.122.042-.124.042-.126.041-.128.04-.13.039-.132.039-.134.038-.135.037-.138.036-.139.036-.142.035-.143.033-.144.033-.147.033-.148.031-.15.03-.151.03-.153.028-.154.028-.156.027-.158.026-.159.025-.161.024-.162.023-.163.022-.165.021-.166.02-.167.019-.169.018-.169.017-.171.016-.173.015-.173.014-.175.013-.175.012-.177.011-.178.009-.179.009-.179.007-.181.007-.182.005-.182.004-.184.003-.184.002h-.37l-.184-.002-.184-.003-.182-.004-.182-.005-.181-.007-.179-.007-.179-.009-.178-.009-.176-.011-.176-.012-.175-.013-.173-.014-.172-.015-.171-.016-.17-.017-.169-.018-.167-.019-.166-.02-.165-.021-.163-.022-.162-.023-.161-.024-.159-.025-.157-.026-.156-.027-.155-.028-.153-.028-.151-.03-.15-.03-.148-.031-.146-.033-.145-.033-.143-.033-.141-.035-.14-.036-.137-.036-.136-.037-.134-.038-.132-.039-.13-.039-.128-.04-.126-.041-.124-.042-.122-.043-.12-.043-.117-.044-.116-.044-.113-.046-.112-.046-.109-.046-.106-.047-.105-.048-.102-.049-.1-.049-.097-.05-.095-.051-.093-.051-.09-.051-.087-.053-.085-.052-.083-.054-.08-.054-.077-.054v4.139zm0-5.666v.011l.001.02.003.022.004.021.005.022.006.021.007.022.009.023.01.022.011.023.012.023.013.023.015.023.016.024.017.024.018.023.019.024.021.025.022.024.023.024.024.025.052.05.056.05.061.05.066.051.07.051.075.052.079.051.084.052.088.052.092.052.097.052.102.052.105.051.11.052.114.051.119.051.123.051.127.05.131.05.135.05.139.049.144.048.147.048.152.047.155.046.16.045.163.045.167.043.171.043.176.042.178.04.183.04.187.038.19.037.194.036.197.034.202.033.204.032.209.03.212.028.216.027.219.025.222.024.226.021.23.02.233.018.236.017.24.014.243.012.246.01.249.008.253.006.256.003.259.001.26-.001.257-.003.254-.006.25-.008.247-.01.244-.013.241-.014.237-.016.233-.018.231-.02.226-.022.224-.024.22-.025.216-.027.212-.029.21-.03.205-.032.202-.033.198-.035.194-.036.191-.037.187-.039.183-.039.179-.041.175-.042.172-.043.168-.044.163-.045.16-.045.155-.047.152-.047.148-.048.143-.049.139-.049.136-.049.131-.051.126-.05.123-.051.118-.052.114-.051.11-.052.106-.052.101-.052.096-.052.092-.052.088-.052.083-.052.079-.052.074-.052.07-.051.065-.051.06-.051.056-.05.051-.049.023-.025.023-.025.021-.024.02-.024.019-.024.018-.024.017-.024.015-.023.014-.024.013-.023.012-.023.01-.022.01-.023.008-.022.006-.022.006-.022.004-.022.004-.021.001-.021.001-.021v-4.153l-.077.054-.08.054-.083.053-.085.053-.087.053-.09.051-.093.051-.095.051-.097.05-.1.049-.102.048-.105.048-.106.048-.109.046-.111.046-.114.046-.115.044-.118.044-.12.043-.122.043-.124.042-.126.041-.128.04-.13.039-.132.039-.134.038-.135.037-.138.036-.139.036-.142.034-.143.034-.144.033-.147.032-.148.032-.15.03-.151.03-.153.028-.154.028-.156.027-.158.026-.159.024-.161.024-.162.023-.163.023-.165.021-.166.02-.167.019-.169.018-.169.017-.171.016-.173.015-.173.014-.175.013-.175.012-.177.01-.178.01-.179.009-.179.007-.181.006-.182.006-.182.004-.184.003-.184.001-.185.001-.185-.001-.184-.001-.184-.003-.182-.004-.182-.006-.181-.006-.179-.007-.179-.009-.178-.01-.176-.01-.176-.012-.175-.013-.173-.014-.172-.015-.171-.016-.17-.017-.169-.018-.167-.019-.166-.02-.165-.021-.163-.023-.162-.023-.161-.024-.159-.024-.157-.026-.156-.027-.155-.028-.153-.028-.151-.03-.15-.03-.148-.032-.146-.032-.145-.033-.143-.034-.141-.034-.14-.036-.137-.036-.136-.037-.134-.038-.132-.039-.13-.039-.128-.041-.126-.041-.124-.041-.122-.043-.12-.043-.117-.044-.116-.044-.113-.046-.112-.046-.109-.046-.106-.048-.105-.048-.102-.048-.1-.05-.097-.049-.095-.051-.093-.051-.09-.052-.087-.052-.085-.053-.083-.053-.08-.054-.077-.054v4.153zm8.74-8.179l-.257.004-.254.005-.25.008-.247.011-.244.012-.241.014-.237.016-.233.018-.231.021-.226.022-.224.023-.22.026-.216.027-.212.028-.21.031-.205.032-.202.033-.198.034-.194.036-.191.038-.187.038-.183.04-.179.041-.175.042-.172.043-.168.043-.163.045-.16.046-.155.046-.152.048-.148.048-.143.048-.139.049-.136.05-.131.05-.126.051-.123.051-.118.051-.114.052-.11.052-.106.052-.101.052-.096.052-.092.052-.088.052-.083.052-.079.052-.074.051-.07.052-.065.051-.06.05-.056.05-.051.05-.023.025-.023.024-.021.024-.02.025-.019.024-.018.024-.017.023-.015.024-.014.023-.013.023-.012.023-.01.023-.01.022-.008.022-.006.023-.006.021-.004.022-.004.021-.001.021-.001.021.001.021.001.021.004.021.004.022.006.021.006.023.008.022.01.022.01.023.012.023.013.023.014.023.015.024.017.023.018.024.019.024.02.025.021.024.023.024.023.025.051.05.056.05.06.05.065.051.07.052.074.051.079.052.083.052.088.052.092.052.096.052.101.052.106.052.11.052.114.052.118.051.123.051.126.051.131.05.136.05.139.049.143.048.148.048.152.048.155.046.16.046.163.045.168.043.172.043.175.042.179.041.183.04.187.038.191.038.194.036.198.034.202.033.205.032.21.031.212.028.216.027.22.026.224.023.226.022.231.021.233.018.237.016.241.014.244.012.247.011.25.008.254.005.257.004.26.001.26-.001.257-.004.254-.005.25-.008.247-.011.244-.012.241-.014.237-.016.233-.018.231-.021.226-.022.224-.023.22-.026.216-.027.212-.028.21-.031.205-.032.202-.033.198-.034.194-.036.191-.038.187-.038.183-.04.179-.041.175-.042.172-.043.168-.043.163-.045.16-.046.155-.046.152-.048.148-.048.143-.048.139-.049.136-.05.131-.05.126-.051.123-.051.118-.051.114-.052.11-.052.106-.052.101-.052.096-.052.092-.052.088-.052.083-.052.079-.052.074-.051.07-.052.065-.051.06-.05.056-.05.051-.05.023-.025.023-.024.021-.024.02-.025.019-.024.018-.024.017-.023.015-.024.014-.023.013-.023.012-.023.01-.023.01-.022.008-.022.006-.023.006-.021.004-.022.004-.021.001-.021.001-.021-.001-.021-.001-.021-.004-.021-.004-.022-.006-.021-.006-.023-.008-.022-.01-.022-.01-.023-.012-.023-.013-.023-.014-.023-.015-.024-.017-.023-.018-.024-.019-.024-.02-.025-.021-.024-.023-.024-.023-.025-.051-.05-.056-.05-.06-.05-.065-.051-.07-.052-.074-.051-.079-.052-.083-.052-.088-.052-.092-.052-.096-.052-.101-.052-.106-.052-.11-.052-.114-.052-.118-.051-.123-.051-.126-.051-.131-.05-.136-.05-.139-.049-.143-.048-.148-.048-.152-.048-.155-.046-.16-.046-.163-.045-.168-.043-.172-.043-.175-.042-.179-.041-.183-.04-.187-.038-.191-.038-.194-.036-.198-.034-.202-.033-.205-.032-.21-.031-.212-.028-.216-.027-.22-.026-.224-.023-.226-.022-.231-.021-.233-.018-.237-.016-.241-.014-.244-.012-.247-.011-.25-.008-.254-.005-.257-.004-.26-.001-.26.001z"></path></symbol></defs><defs><symbol id="d697122827e56-clock" width="24" height="24"><path transform="scale(.5)" d="M12 2c5.514 0 10 4.486 10 10s-4.486 10-10 10-10-4.486-10-10 4.486-10 10-10zm0-2c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm5.848 12.459c.202.038.202.333.001.372-1.907.361-6.045 1.111-6.547 1.111-.719 0-1.301-.582-1.301-1.301 0-.512.77-5.447 1.125-7.445.034-.192.312-.181.343.014l.985 6.238 5.394 1.011z"></path></symbol></defs><defs><marker id="d697122827e56-arrowhead" refX="7.9" refY="5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path d="M -1 0 L 10 5 L 0 10 z"></path></marker></defs><defs><marker id="d697122827e56-crosshead" markerWidth="15" markerHeight="8" orient="auto" refX="4" refY="4.5"><path fill="none" stroke="#000000" stroke-width="1pt" d="M 1,2 L 6,7 M 6,2 L 1,7" style="stroke-dasharray: 0, 0;"></path></marker></defs><defs><marker id="d697122827e56-filled-head" refX="15.5" refY="7" markerWidth="20" markerHeight="28" orient="auto"><path d="M 18,7 L9,13 L14,7 L9,1 Z"></path></marker></defs><defs><marker id="d697122827e56-sequencenumber" refX="15" refY="15" markerWidth="60" markerHeight="40" orient="auto"><circle cx="15" cy="15" r="6"></circle></marker></defs><defs><marker id="d697122827e56-solidTopArrowHead" refX="7.9" refY="7.25" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path d="M 0 0 L 10 8 L 0 8 z"></path></marker></defs><defs><marker id="d697122827e56-solidBottomArrowHead" refX="7.9" refY="0.75" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path d="M 0 0 L 10 0 L 0 8 z"></path></marker></defs><defs><marker id="d697122827e56-stickTopArrowHead" refX="7.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path d="M 0 0 L 7 7" stroke="black" stroke-width="1.5" fill="none"></path></marker></defs><defs><marker id="d697122827e56-stickBottomArrowHead" refX="7.5" refY="0" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path d="M 0 7 L 7 0" stroke="black" stroke-width="1.5" fill="none"></path></marker></defs><g data-et="note" data-id="i8"><rect x="50" y="535" fill="#EDF2AE" stroke="#666" width="407" height="40" class="note"></rect><text x="254" y="540" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="noteText" dy="1em" style="font-size: 16px; font-weight: 400;"><tspan x="254">data, symmetric encryption</tspan></text></g><text x="252" y="80" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">ClientHello: versions, cipher suites</text><line x1="76" y1="115" x2="428" y2="115" class="messageLine0" data-et="message" data-id="i0" data-from="C" data-to="S" stroke-width="2" stroke="none" marker-end="url(#d697122827e56-arrowhead)" style="fill: none;"></line><text x="255" y="130" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">ServerHello: chosen version and suite</text><line x1="431" y1="165" x2="79" y2="165" class="messageLine0" data-et="message" data-id="i1" data-from="S" data-to="C" stroke-width="2" stroke="none" marker-end="url(#d697122827e56-arrowhead)" style="fill: none;"></line><text x="255" y="180" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">Certificate with public key</text><line x1="431" y1="215" x2="79" y2="215" class="messageLine0" data-et="message" data-id="i2" data-from="S" data-to="C" stroke-width="2" stroke="none" marker-end="url(#d697122827e56-arrowhead)" style="fill: none;"></line><text x="76" y="230" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">check it against trusted authorities</text><path d="M 76,265 C 136,255 136,295 76,285" class="messageLine0" data-et="message" data-id="i3" data-from="C" data-to="C" stroke-width="2" stroke="none" marker-end="url(#d697122827e56-arrowhead)" style="fill: none;"></path><text x="252" y="310" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">secret, encrypted with public key</text><line x1="76" y1="345" x2="428" y2="345" class="messageLine0" data-et="message" data-id="i4" data-from="C" data-to="S" stroke-width="2" stroke="none" marker-end="url(#d697122827e56-arrowhead)" style="fill: none;"></line><text x="433" y="360" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">decrypt with private key</text><path d="M 433,395 C 493,385 493,425 433,415" class="messageLine0" data-et="message" data-id="i5" data-from="S" data-to="S" stroke-width="2" stroke="none" marker-end="url(#d697122827e56-arrowhead)" style="fill: none;"></path><text x="252" y="440" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">Finished</text><line x1="76" y1="475" x2="428" y2="475" class="messageLine0" data-et="message" data-id="i6" data-from="C" data-to="S" stroke-width="2" stroke="none" marker-end="url(#d697122827e56-arrowhead)" style="fill: none;"></line><text x="255" y="490" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">Finished</text><line x1="431" y1="525" x2="79" y2="525" class="messageLine0" data-et="message" data-id="i7" data-from="S" data-to="C" stroke-width="2" stroke="none" marker-end="url(#d697122827e56-arrowhead)" style="fill: none;"></line></svg></div>

A **cipher suite** is the set of algorithms to use. Both sides derive the session keys from the secret.

**Why two kinds of encryption?** **Asymmetric** encryption lets you share a secret over an open network, but it is slow. **Symmetric** encryption is fast, but both sides need the same key. TLS uses the first to set up the key and the second for the data.

| | TLS 1.2 | TLS 1.3 |
|---|---|---|
| Round trips after TCP | 2 | 1 |
| Key exchange | RSA or Diffie-Hellman | Diffie-Hellman (usually elliptic curve) |

In **Diffie-Hellman**, each side sends a public value and both compute the same secret, which never crosses the network. With fresh values for each session, a server key stolen later does not open old recorded traffic. This is **forward secrecy**. TLS 1.3 removed the RSA key exchange, but certificates may still use RSA signatures.

:::caution[Good to know]{icon="add-document"}
These round trips are for a new, full handshake. A resumed TLS 1.3 session can send early data with no extra round trip (0-RTT). That data can be replayed, so use it only for safe requests.
:::

## 2.6 Server push: polling, SSE and WebSocket

:::tip[In simple words]
Ask every minute, ask and wait on the line, listen to a radio, or have a phone call.
:::

Plain HTTP cannot start a message from the server. Chat, live scores and notifications need that.

| Technique | Direction | Server cost | Good for |
|---|---|---|---|
| Short polling | Client pulls | Many wasted requests | Rare updates, delay is fine |
| Long polling | Client pulls, server holds the reply | One open request per client | Fallback where WebSocket is blocked |
| Server-Sent Events (SSE) | Server to client, over HTTP | One open stream per client | Feeds, tickers, progress, token streaming |
| WebSocket | Both ways | One open connection per client | Chat, games, shared editing |
| WebRTC | Peer to peer, usually UDP | Low, unless media is relayed | Audio and video calls |

**WebSocket** starts as an HTTP request with an `Upgrade` header. After the `101 Switching Protocols` reply, the same TCP connection carries messages both ways with little overhead. `wss://` is the TLS version.

A WebSocket server is **stateful**, because it holds the connection. So you need:

- a **registry** of which user is on which server;
- a **message bus** to forward between servers;
- **heartbeats** to detect dead clients, and reconnection with backoff.

The limits are memory, file descriptors and heartbeat traffic. If one connection takes 20 KB (an assumption), 1 million idle clients need about 20 GB, so spread them over several gateway servers. Chapter 8 uses this for chat.

| Situation | Usual choice |
|---|---|
| Public REST API | HTTPS |
| Calls between internal services | gRPC over HTTP/2, or REST |
| Database connections | TCP |
| Chat, live collaboration | WebSocket |
| One-way live updates | SSE |
| Voice and video calls | UDP (RTP, WebRTC) |
| Video on demand | HTTP segments over TCP or QUIC, cached on a CDN |

On-demand video buffers several seconds ahead, so reliability is worth the delay. A call cannot wait.

## 2.7 Client-server and peer-to-peer

:::tip[In simple words]
Client-server is a library with one counter. Peer-to-peer is a book club where members lend to each other, so more members also bring more books.
:::

:::note[Technical definition]
In **client-server**, dedicated servers provide a service to clients. In **peer-to-peer (P2P)**, each node both consumes and provides it.
:::

Client and server are **roles**, not machines: an app server is a server to the phone and a client to the database. In **two-tier**, the client talks straight to the database, which exposes it. **Three-tier** (client, app server, database) is the usual web design. A **thin client** keeps logic on the server; a **thick client** does more locally.

| Aspect | Client-server | Peer-to-peer |
|---|---|---|
| Control, moderation, updates | Easy, one place | Hard |
| Consistency | One source of truth | Copies diverge |
| Cost of scaling | The operator pays | Shared by users |
| Availability | The operator's redundancy | No central failure, but peers leave (**churn**) |
| Trust | The server can validate | Peers are untrusted; verify the data |
| Mobile | Good | Poor: battery, data limits, NAT |
| Used by | Web sites, banks, shops | BitTorrent, public blockchains (gossip), small calls |

**Why P2P scales.** Send 1 GB (8 Gbit) to N users. The server uploads at 1 Gbit/s; each peer downloads at 100 Mbit/s and uploads at 10 Mbit/s. In client-server the time is at least N × 8 / 1. No peer can finish faster than 80 seconds, its own download time, so that is the floor in both models. In P2P the shared upload capacity is 1 + N × 0.01, so every new user also brings capacity.

```text
N=100    client-server     800   P2P   400
N=1000   client-server   8,000   P2P   727
N=10000  client-server  80,000   P2P   792
```

The unit is seconds. These are ideal lower bounds, not measurements.

A leaderless database cluster such as Cassandra has equal nodes, but one operator owns and trusts them all, so it is not P2P in the usual sense.

## 2.8 Finding and reaching a peer

:::tip[In simple words]
First find out who has the book, then find a way to their door.
:::

| Discovery | How it works | Example | Weakness |
|---|---|---|---|
| Central index | A server lists who has what | Napster | The index is a single point of failure |
| Flooding | Ask neighbours, who ask theirs | Early Gnutella | Chatty; may miss rare items |
| Super-peers | Strong peers index weak ones | Early Skype | Needs enough good peers |
| **DHT** | Hash the key, route to the responsible peer | Kademlia, Chord | Exact-key lookup only |

A **distributed hash table (DHT)** finds the owner in about O(log N) hops. It is related to consistent hashing (chapter 3). A new peer needs some **bootstrap** information, such as a few known nodes.

**BitTorrent.** A tracker or DHT returns a list of peers. The file is cut into pieces with known hashes, so a peer cannot slip in bad data. **Rarest first** keeps scarce pieces alive. **Tit for tat** favours peers that upload.

**NAT.** Most devices sit behind NAT or a firewall and cannot be called directly. WebRTC solves this with four parts:

- a **signalling server** (your own) exchanges connection details;
- **STUN** tells a peer its public address;
- **TURN** relays the traffic when no direct path works;
- **ICE** tries the possible paths and picks one that works.

So "P2P" products almost always have servers. A **hybrid** is often best: servers for login, discovery and history, direct connections for heavy traffic. WhatsApp-style messaging needs servers, because recipients are often offline.

**Group calls** use a media server (**SFU**). In a full mesh of 10 people, each one uploads 9 streams, and there are 10 × 9 / 2 = 45 links. With an SFU, each person uploads once.

## 2.9 Designing an API contract

:::tip[In simple words]
An API is a restaurant menu. It says what you can order and what you get, not how the kitchen cooks it.
:::

:::note[Technical definition]
An **API** is a documented contract (name, parameters, response, errors) through which outside code uses your service without knowing how it works inside.
:::

The lecture's example fetches the administrators of a chat group:

```text
List<Admin> getAdmins(String groupId)
    Admin  : { userId, name }
    errors : GROUP_NOT_FOUND, GROUP_DELETED
```

| Rule | Example |
|---|---|
| Put it in the right service | Group data belongs to the group service |
| Name it for exactly what it does | Checking users against the admins is another call: `checkAdmins` |
| Take only the parameters you need | A caller may pass data it already has, to save expensive calls; never trust that data for security |
| Return only what was asked | Adding a field later is usually safe |
| Choose errors sensibly | Report expected ones (group missing); one general "invalid request" for misuse |
| No side effects | `setAdmins` must not create the group or add members silently |

Flags that change behaviour are a sign that the API should be split. If several changes must be **atomic**, offer one well-named operation for that action.

## 2.10 The HTTP form: REST conventions

:::tip[In simple words]
The method is the verb, so the URL should be a noun.
:::

```text
Weak    POST /chat-messaging/getAdmins    body { "groupId": 123 }
Better  GET  /chat-messaging/v1/groups/123/admins
```

Do not build one endpoint with an `action` field that then guesses what you want.

| Method | Meaning | Safe | Idempotent |
|---|---|---|---|
| `GET` | Read | Yes | Yes |
| `PUT` | Replace at a known URL | No | Yes |
| `PATCH` | Partial update | No | Not guaranteed |
| `POST` | Create or run an action | No | No |
| `DELETE` | Remove | No | Yes |

| Status | Use |
|---|---|
| 200, 201, 204 | OK, created, done with no body |
| 3xx | Redirection |
| 400, 404, 409 | Malformed, not found, conflict with current state |
| 401 / 403 | Not authenticated / not allowed |
| 429 | Too many requests |
| 500, 503 | Server error, temporarily unavailable |

Give errors a stable machine code and a readable message:

```json
{ "error": { "code": "GROUP_NOT_FOUND", "message": "No group 123" } }
```

**Compatibility.** Adding an optional field or an endpoint is safe. Removing or renaming a field, or changing its meaning, **breaks** clients: publish `/v2` and retire `/v1` on a schedule.

**Protection.** Use HTTPS, authenticate, then authorise the specific resource: is this user in group 123? Set rate limits (chapter 7) and a maximum page size.

## 2.11 Pagination, load and safe retries

:::tip[In simple words]
Serve one plate at a time, and make sure that asking twice does not charge twice.
:::

| | Offset | Cursor |
|---|---|---|
| Request | `?offset=40&limit=20` | `?after=<cursor>&limit=20` |
| Jump to a page | Yes | No |
| New items while paging | Can repeat or skip rows | Stable |
| Deep pages | Database scans and discards rows | Index seek, fast |

Both are stateless, because the client sends the position. Between services, a very large response can also be **fragmented** into numbered pieces with an end marker; streaming protocols usually do this for you. From `api_rules.py`, where post 7 arrives after page 1:

```text
page 1:          [6, 5, 4]
page 2, offset:  [4, 3, 2]
page 2, cursor:  [3, 2, 1]
```

**Consistency and load.** Someone may add an admin while you read the list. Slightly old, cached data is often fine. Under heavy load, **degrade gracefully**: return names without pictures instead of failing.

**Idempotency keys.** A client that times out on `POST /payments` does not know if it worked. It sends the same key with every retry.

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 2.11 Pagination, load and safe retries" style="--w:760px"><svg id="dde456377a394" width="100%" xmlns="http://www.w3.org/2000/svg" style="max-width: 760px;" viewBox="-50 -10 760 521" role="graphics-document document" aria-roledescription="sequence"><g><rect x="510" y="435" fill="#eaeaea" stroke="#666" width="150" height="65" name="D" rx="3" ry="3" class="actor actor-bottom"></rect><text x="585" y="467.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box" style="text-anchor: middle; font-size: 16px; font-weight: 400;"><tspan x="585" dy="0">Store</tspan></text></g><g><rect x="253" y="435" fill="#eaeaea" stroke="#666" width="150" height="65" name="A" rx="3" ry="3" class="actor actor-bottom"></rect><text x="328" y="467.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box" style="text-anchor: middle; font-size: 16px; font-weight: 400;"><tspan x="328" dy="0">API</tspan></text></g><g><rect x="0" y="435" fill="#eaeaea" stroke="#666" width="150" height="65" name="C" rx="3" ry="3" class="actor actor-bottom"></rect><text x="75" y="467.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box" style="text-anchor: middle; font-size: 16px; font-weight: 400;"><tspan x="75" dy="0">Client</tspan></text></g><g><line id="actor16" x1="585" y1="65" x2="585" y2="435" class="actor-line 200" stroke-width="0.5px" stroke="#999" name="D" data-et="life-line" data-id="D"></line><g id="root-16" data-et="participant" data-type="participant" data-id="D"><rect x="510" y="0" fill="#eaeaea" stroke="#666" width="150" height="65" name="D" rx="3" ry="3" class="actor actor-top"></rect><text x="585" y="32.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box" style="text-anchor: middle; font-size: 16px; font-weight: 400;"><tspan x="585" dy="0">Store</tspan></text></g></g><g><line id="actor15" x1="328" y1="65" x2="328" y2="435" class="actor-line 200" stroke-width="0.5px" stroke="#999" name="A" data-et="life-line" data-id="A"></line><g id="root-15" data-et="participant" data-type="participant" data-id="A"><rect x="253" y="0" fill="#eaeaea" stroke="#666" width="150" height="65" name="A" rx="3" ry="3" class="actor actor-top"></rect><text x="328" y="32.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box" style="text-anchor: middle; font-size: 16px; font-weight: 400;"><tspan x="328" dy="0">API</tspan></text></g></g><g><line id="actor14" x1="75" y1="65" x2="75" y2="435" class="actor-line 200" stroke-width="0.5px" stroke="#999" name="C" data-et="life-line" data-id="C"></line><g id="root-14" data-et="participant" data-type="participant" data-id="C"><rect x="0" y="0" fill="#eaeaea" stroke="#666" width="150" height="65" name="C" rx="3" ry="3" class="actor actor-top"></rect><text x="75" y="32.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box" style="text-anchor: middle; font-size: 16px; font-weight: 400;"><tspan x="75" dy="0">Client</tspan></text></g></g><style>#dde456377a394{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#dde456377a394 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#dde456377a394 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#dde456377a394 .error-icon{fill:var(--d-fill-3);}#dde456377a394 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#dde456377a394 .edge-thickness-normal{stroke-width:1px;}#dde456377a394 .edge-thickness-thick{stroke-width:3.5px;}#dde456377a394 .edge-pattern-solid{stroke-dasharray:0;}#dde456377a394 .edge-thickness-invisible{stroke-width:0;fill:none;}#dde456377a394 .edge-pattern-dashed{stroke-dasharray:3;}#dde456377a394 .edge-pattern-dotted{stroke-dasharray:2;}#dde456377a394 .marker{fill:var(--d-line);stroke:var(--d-line);}#dde456377a394 .marker.cross{stroke:var(--d-line);}#dde456377a394 svg{font-family:Inter Variable;font-size:14px;}#dde456377a394 p{margin:0;}#dde456377a394 .actor{stroke:var(--d-border);fill:var(--d-fill);stroke-width:1;}#dde456377a394 rect.actor.outer-path[data-look="neo"]{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dde456377a394 rect.note[data-look="neo"]{stroke:var(--d-border);fill:var(--d-fill-2);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dde456377a394 text.actor&gt;tspan{fill:var(--d-text);stroke:none;}#dde456377a394 .actor-line{stroke:var(--d-line);}#dde456377a394 .innerArc{stroke-width:1.5;stroke-dasharray:none;}#dde456377a394 .messageLine0{stroke-width:1.5;stroke-dasharray:none;stroke:var(--d-text);}#dde456377a394 .messageLine1{stroke-width:1.5;stroke-dasharray:2,2;stroke:var(--d-text);}#dde456377a394 [id$="-arrowhead"] path{fill:var(--d-text);stroke:var(--d-text);}#dde456377a394 .sequenceNumber{fill:#7e7d7c;}#dde456377a394 [id$="-sequencenumber"]{fill:var(--d-text);}#dde456377a394 [id$="-crosshead"] path{fill:var(--d-text);stroke:var(--d-text);}#dde456377a394 .messageText{fill:var(--d-text);stroke:none;}#dde456377a394 .labelBox{stroke:var(--d-border);fill:var(--d-fill-2);filter:none;}#dde456377a394 .labelText,#dde456377a394 .labelText&gt;tspan{fill:var(--d-text);stroke:none;}#dde456377a394 .loopText,#dde456377a394 .loopText&gt;tspan{fill:var(--d-text);stroke:none;}#dde456377a394 .sectionTitle,#dde456377a394 .sectionTitle&gt;tspan{fill:var(--d-text);stroke:none;}#dde456377a394 .loopLine{stroke-width:2px;stroke-dasharray:2,2;stroke:var(--d-border);fill:var(--d-border);}#dde456377a394 .note{stroke:var(--d-border);fill:var(--d-fill-2);}#dde456377a394 .noteText,#dde456377a394 .noteText&gt;tspan{fill:var(--d-text);stroke:none;font-weight:normal;}#dde456377a394 .activation0{fill:var(--d-fill-2);stroke:hsl(210, 2.2222222222%, 72.3529411765%);}#dde456377a394 .activation1{fill:var(--d-fill-2);stroke:hsl(210, 2.2222222222%, 72.3529411765%);}#dde456377a394 .activation2{fill:var(--d-fill-2);stroke:hsl(210, 2.2222222222%, 72.3529411765%);}#dde456377a394 .actorPopupMenu{position:absolute;}#dde456377a394 .actorPopupMenuPanel{position:absolute;fill:var(--d-fill);box-shadow:0px 8px 16px 0px rgba(0,0,0,0.2);filter:drop-shadow(3px 5px 2px rgb(0 0 0 / 0.4));}#dde456377a394 .actor-man circle,#dde456377a394 line{fill:var(--d-fill);stroke-width:2px;}#dde456377a394 g rect.rect{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));stroke:var(--d-border);}#dde456377a394 .node .neo-node{stroke:var(--d-border);}#dde456377a394 [data-look="neo"].node rect,#dde456377a394 [data-look="neo"].cluster rect,#dde456377a394 [data-look="neo"].node polygon{stroke:url(#dde456377a394-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dde456377a394 [data-look="neo"].swimlane.cluster rect{filter:none;}#dde456377a394 [data-look="neo"].node path{stroke:url(#dde456377a394-gradient);stroke-width:1px;}#dde456377a394 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dde456377a394 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#dde456377a394 [data-look="neo"].node circle{stroke:url(#dde456377a394-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dde456377a394 [data-look="neo"].node circle .state-start{fill:#000000;}#dde456377a394 [data-look="neo"].icon-shape .icon{fill:url(#dde456377a394-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dde456377a394 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#dde456377a394-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dde456377a394 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g></g><defs><symbol id="dde456377a394-computer" width="24" height="24"><path transform="scale(.5)" d="M2 2v13h20v-13h-20zm18 11h-16v-9h16v9zm-10.228 6l.466-1h3.524l.467 1h-4.457zm14.228 3h-24l2-6h2.104l-1.33 4h18.45l-1.297-4h2.073l2 6zm-5-10h-14v-7h14v7z"></path></symbol></defs><defs><symbol id="dde456377a394-database" fill-rule="evenodd" clip-rule="evenodd"><path transform="scale(.5)" d="M12.258.001l.256.004.255.005.253.008.251.01.249.012.247.015.246.016.242.019.241.02.239.023.236.024.233.027.231.028.229.031.225.032.223.034.22.036.217.038.214.04.211.041.208.043.205.045.201.046.198.048.194.05.191.051.187.053.183.054.18.056.175.057.172.059.168.06.163.061.16.063.155.064.15.066.074.033.073.033.071.034.07.034.069.035.068.035.067.035.066.035.064.036.064.036.062.036.06.036.06.037.058.037.058.037.055.038.055.038.053.038.052.038.051.039.05.039.048.039.047.039.045.04.044.04.043.04.041.04.04.041.039.041.037.041.036.041.034.041.033.042.032.042.03.042.029.042.027.042.026.043.024.043.023.043.021.043.02.043.018.044.017.043.015.044.013.044.012.044.011.045.009.044.007.045.006.045.004.045.002.045.001.045v17l-.001.045-.002.045-.004.045-.006.045-.007.045-.009.044-.011.045-.012.044-.013.044-.015.044-.017.043-.018.044-.02.043-.021.043-.023.043-.024.043-.026.043-.027.042-.029.042-.03.042-.032.042-.033.042-.034.041-.036.041-.037.041-.039.041-.04.041-.041.04-.043.04-.044.04-.045.04-.047.039-.048.039-.05.039-.051.039-.052.038-.053.038-.055.038-.055.038-.058.037-.058.037-.06.037-.06.036-.062.036-.064.036-.064.036-.066.035-.067.035-.068.035-.069.035-.07.034-.071.034-.073.033-.074.033-.15.066-.155.064-.16.063-.163.061-.168.06-.172.059-.175.057-.18.056-.183.054-.187.053-.191.051-.194.05-.198.048-.201.046-.205.045-.208.043-.211.041-.214.04-.217.038-.22.036-.223.034-.225.032-.229.031-.231.028-.233.027-.236.024-.239.023-.241.02-.242.019-.246.016-.247.015-.249.012-.251.01-.253.008-.255.005-.256.004-.258.001-.258-.001-.256-.004-.255-.005-.253-.008-.251-.01-.249-.012-.247-.015-.245-.016-.243-.019-.241-.02-.238-.023-.236-.024-.234-.027-.231-.028-.228-.031-.226-.032-.223-.034-.22-.036-.217-.038-.214-.04-.211-.041-.208-.043-.204-.045-.201-.046-.198-.048-.195-.05-.19-.051-.187-.053-.184-.054-.179-.056-.176-.057-.172-.059-.167-.06-.164-.061-.159-.063-.155-.064-.151-.066-.074-.033-.072-.033-.072-.034-.07-.034-.069-.035-.068-.035-.067-.035-.066-.035-.064-.036-.063-.036-.062-.036-.061-.036-.06-.037-.058-.037-.057-.037-.056-.038-.055-.038-.053-.038-.052-.038-.051-.039-.049-.039-.049-.039-.046-.039-.046-.04-.044-.04-.043-.04-.041-.04-.04-.041-.039-.041-.037-.041-.036-.041-.034-.041-.033-.042-.032-.042-.03-.042-.029-.042-.027-.042-.026-.043-.024-.043-.023-.043-.021-.043-.02-.043-.018-.044-.017-.043-.015-.044-.013-.044-.012-.044-.011-.045-.009-.044-.007-.045-.006-.045-.004-.045-.002-.045-.001-.045v-17l.001-.045.002-.045.004-.045.006-.045.007-.045.009-.044.011-.045.012-.044.013-.044.015-.044.017-.043.018-.044.02-.043.021-.043.023-.043.024-.043.026-.043.027-.042.029-.042.03-.042.032-.042.033-.042.034-.041.036-.041.037-.041.039-.041.04-.041.041-.04.043-.04.044-.04.046-.04.046-.039.049-.039.049-.039.051-.039.052-.038.053-.038.055-.038.056-.038.057-.037.058-.037.06-.037.061-.036.062-.036.063-.036.064-.036.066-.035.067-.035.068-.035.069-.035.07-.034.072-.034.072-.033.074-.033.151-.066.155-.064.159-.063.164-.061.167-.06.172-.059.176-.057.179-.056.184-.054.187-.053.19-.051.195-.05.198-.048.201-.046.204-.045.208-.043.211-.041.214-.04.217-.038.22-.036.223-.034.226-.032.228-.031.231-.028.234-.027.236-.024.238-.023.241-.02.243-.019.245-.016.247-.015.249-.012.251-.01.253-.008.255-.005.256-.004.258-.001.258.001zm-9.258 20.499v.01l.001.021.003.021.004.022.005.021.006.022.007.022.009.023.01.022.011.023.012.023.013.023.015.023.016.024.017.023.018.024.019.024.021.024.022.025.023.024.024.025.052.049.056.05.061.051.066.051.07.051.075.051.079.052.084.052.088.052.092.052.097.052.102.051.105.052.11.052.114.051.119.051.123.051.127.05.131.05.135.05.139.048.144.049.147.047.152.047.155.047.16.045.163.045.167.043.171.043.176.041.178.041.183.039.187.039.19.037.194.035.197.035.202.033.204.031.209.03.212.029.216.027.219.025.222.024.226.021.23.02.233.018.236.016.24.015.243.012.246.01.249.008.253.005.256.004.259.001.26-.001.257-.004.254-.005.25-.008.247-.011.244-.012.241-.014.237-.016.233-.018.231-.021.226-.021.224-.024.22-.026.216-.027.212-.028.21-.031.205-.031.202-.034.198-.034.194-.036.191-.037.187-.039.183-.04.179-.04.175-.042.172-.043.168-.044.163-.045.16-.046.155-.046.152-.047.148-.048.143-.049.139-.049.136-.05.131-.05.126-.05.123-.051.118-.052.114-.051.11-.052.106-.052.101-.052.096-.052.092-.052.088-.053.083-.051.079-.052.074-.052.07-.051.065-.051.06-.051.056-.05.051-.05.023-.024.023-.025.021-.024.02-.024.019-.024.018-.024.017-.024.015-.023.014-.024.013-.023.012-.023.01-.023.01-.022.008-.022.006-.022.006-.022.004-.022.004-.021.001-.021.001-.021v-4.127l-.077.055-.08.053-.083.054-.085.053-.087.052-.09.052-.093.051-.095.05-.097.05-.1.049-.102.049-.105.048-.106.047-.109.047-.111.046-.114.045-.115.045-.118.044-.12.043-.122.042-.124.042-.126.041-.128.04-.13.04-.132.038-.134.038-.135.037-.138.037-.139.035-.142.035-.143.034-.144.033-.147.032-.148.031-.15.03-.151.03-.153.029-.154.027-.156.027-.158.026-.159.025-.161.024-.162.023-.163.022-.165.021-.166.02-.167.019-.169.018-.169.017-.171.016-.173.015-.173.014-.175.013-.175.012-.177.011-.178.01-.179.008-.179.008-.181.006-.182.005-.182.004-.184.003-.184.002h-.37l-.184-.002-.184-.003-.182-.004-.182-.005-.181-.006-.179-.008-.179-.008-.178-.01-.176-.011-.176-.012-.175-.013-.173-.014-.172-.015-.171-.016-.17-.017-.169-.018-.167-.019-.166-.02-.165-.021-.163-.022-.162-.023-.161-.024-.159-.025-.157-.026-.156-.027-.155-.027-.153-.029-.151-.03-.15-.03-.148-.031-.146-.032-.145-.033-.143-.034-.141-.035-.14-.035-.137-.037-.136-.037-.134-.038-.132-.038-.13-.04-.128-.04-.126-.041-.124-.042-.122-.042-.12-.044-.117-.043-.116-.045-.113-.045-.112-.046-.109-.047-.106-.047-.105-.048-.102-.049-.1-.049-.097-.05-.095-.05-.093-.052-.09-.051-.087-.052-.085-.053-.083-.054-.08-.054-.077-.054v4.127zm0-5.654v.011l.001.021.003.021.004.021.005.022.006.022.007.022.009.022.01.022.011.023.012.023.013.023.015.024.016.023.017.024.018.024.019.024.021.024.022.024.023.025.024.024.052.05.056.05.061.05.066.051.07.051.075.052.079.051.084.052.088.052.092.052.097.052.102.052.105.052.11.051.114.051.119.052.123.05.127.051.131.05.135.049.139.049.144.048.147.048.152.047.155.046.16.045.163.045.167.044.171.042.176.042.178.04.183.04.187.038.19.037.194.036.197.034.202.033.204.032.209.03.212.028.216.027.219.025.222.024.226.022.23.02.233.018.236.016.24.014.243.012.246.01.249.008.253.006.256.003.259.001.26-.001.257-.003.254-.006.25-.008.247-.01.244-.012.241-.015.237-.016.233-.018.231-.02.226-.022.224-.024.22-.025.216-.027.212-.029.21-.03.205-.032.202-.033.198-.035.194-.036.191-.037.187-.039.183-.039.179-.041.175-.042.172-.043.168-.044.163-.045.16-.045.155-.047.152-.047.148-.048.143-.048.139-.05.136-.049.131-.05.126-.051.123-.051.118-.051.114-.052.11-.052.106-.052.101-.052.096-.052.092-.052.088-.052.083-.052.079-.052.074-.051.07-.052.065-.051.06-.05.056-.051.051-.049.023-.025.023-.024.021-.025.02-.024.019-.024.018-.024.017-.024.015-.023.014-.023.013-.024.012-.022.01-.023.01-.023.008-.022.006-.022.006-.022.004-.021.004-.022.001-.021.001-.021v-4.139l-.077.054-.08.054-.083.054-.085.052-.087.053-.09.051-.093.051-.095.051-.097.05-.1.049-.102.049-.105.048-.106.047-.109.047-.111.046-.114.045-.115.044-.118.044-.12.044-.122.042-.124.042-.126.041-.128.04-.13.039-.132.039-.134.038-.135.037-.138.036-.139.036-.142.035-.143.033-.144.033-.147.033-.148.031-.15.03-.151.03-.153.028-.154.028-.156.027-.158.026-.159.025-.161.024-.162.023-.163.022-.165.021-.166.02-.167.019-.169.018-.169.017-.171.016-.173.015-.173.014-.175.013-.175.012-.177.011-.178.009-.179.009-.179.007-.181.007-.182.005-.182.004-.184.003-.184.002h-.37l-.184-.002-.184-.003-.182-.004-.182-.005-.181-.007-.179-.007-.179-.009-.178-.009-.176-.011-.176-.012-.175-.013-.173-.014-.172-.015-.171-.016-.17-.017-.169-.018-.167-.019-.166-.02-.165-.021-.163-.022-.162-.023-.161-.024-.159-.025-.157-.026-.156-.027-.155-.028-.153-.028-.151-.03-.15-.03-.148-.031-.146-.033-.145-.033-.143-.033-.141-.035-.14-.036-.137-.036-.136-.037-.134-.038-.132-.039-.13-.039-.128-.04-.126-.041-.124-.042-.122-.043-.12-.043-.117-.044-.116-.044-.113-.046-.112-.046-.109-.046-.106-.047-.105-.048-.102-.049-.1-.049-.097-.05-.095-.051-.093-.051-.09-.051-.087-.053-.085-.052-.083-.054-.08-.054-.077-.054v4.139zm0-5.666v.011l.001.02.003.022.004.021.005.022.006.021.007.022.009.023.01.022.011.023.012.023.013.023.015.023.016.024.017.024.018.023.019.024.021.025.022.024.023.024.024.025.052.05.056.05.061.05.066.051.07.051.075.052.079.051.084.052.088.052.092.052.097.052.102.052.105.051.11.052.114.051.119.051.123.051.127.05.131.05.135.05.139.049.144.048.147.048.152.047.155.046.16.045.163.045.167.043.171.043.176.042.178.04.183.04.187.038.19.037.194.036.197.034.202.033.204.032.209.03.212.028.216.027.219.025.222.024.226.021.23.02.233.018.236.017.24.014.243.012.246.01.249.008.253.006.256.003.259.001.26-.001.257-.003.254-.006.25-.008.247-.01.244-.013.241-.014.237-.016.233-.018.231-.02.226-.022.224-.024.22-.025.216-.027.212-.029.21-.03.205-.032.202-.033.198-.035.194-.036.191-.037.187-.039.183-.039.179-.041.175-.042.172-.043.168-.044.163-.045.16-.045.155-.047.152-.047.148-.048.143-.049.139-.049.136-.049.131-.051.126-.05.123-.051.118-.052.114-.051.11-.052.106-.052.101-.052.096-.052.092-.052.088-.052.083-.052.079-.052.074-.052.07-.051.065-.051.06-.051.056-.05.051-.049.023-.025.023-.025.021-.024.02-.024.019-.024.018-.024.017-.024.015-.023.014-.024.013-.023.012-.023.01-.022.01-.023.008-.022.006-.022.006-.022.004-.022.004-.021.001-.021.001-.021v-4.153l-.077.054-.08.054-.083.053-.085.053-.087.053-.09.051-.093.051-.095.051-.097.05-.1.049-.102.048-.105.048-.106.048-.109.046-.111.046-.114.046-.115.044-.118.044-.12.043-.122.043-.124.042-.126.041-.128.04-.13.039-.132.039-.134.038-.135.037-.138.036-.139.036-.142.034-.143.034-.144.033-.147.032-.148.032-.15.03-.151.03-.153.028-.154.028-.156.027-.158.026-.159.024-.161.024-.162.023-.163.023-.165.021-.166.02-.167.019-.169.018-.169.017-.171.016-.173.015-.173.014-.175.013-.175.012-.177.01-.178.01-.179.009-.179.007-.181.006-.182.006-.182.004-.184.003-.184.001-.185.001-.185-.001-.184-.001-.184-.003-.182-.004-.182-.006-.181-.006-.179-.007-.179-.009-.178-.01-.176-.01-.176-.012-.175-.013-.173-.014-.172-.015-.171-.016-.17-.017-.169-.018-.167-.019-.166-.02-.165-.021-.163-.023-.162-.023-.161-.024-.159-.024-.157-.026-.156-.027-.155-.028-.153-.028-.151-.03-.15-.03-.148-.032-.146-.032-.145-.033-.143-.034-.141-.034-.14-.036-.137-.036-.136-.037-.134-.038-.132-.039-.13-.039-.128-.041-.126-.041-.124-.041-.122-.043-.12-.043-.117-.044-.116-.044-.113-.046-.112-.046-.109-.046-.106-.048-.105-.048-.102-.048-.1-.05-.097-.049-.095-.051-.093-.051-.09-.052-.087-.052-.085-.053-.083-.053-.08-.054-.077-.054v4.153zm8.74-8.179l-.257.004-.254.005-.25.008-.247.011-.244.012-.241.014-.237.016-.233.018-.231.021-.226.022-.224.023-.22.026-.216.027-.212.028-.21.031-.205.032-.202.033-.198.034-.194.036-.191.038-.187.038-.183.04-.179.041-.175.042-.172.043-.168.043-.163.045-.16.046-.155.046-.152.048-.148.048-.143.048-.139.049-.136.05-.131.05-.126.051-.123.051-.118.051-.114.052-.11.052-.106.052-.101.052-.096.052-.092.052-.088.052-.083.052-.079.052-.074.051-.07.052-.065.051-.06.05-.056.05-.051.05-.023.025-.023.024-.021.024-.02.025-.019.024-.018.024-.017.023-.015.024-.014.023-.013.023-.012.023-.01.023-.01.022-.008.022-.006.023-.006.021-.004.022-.004.021-.001.021-.001.021.001.021.001.021.004.021.004.022.006.021.006.023.008.022.01.022.01.023.012.023.013.023.014.023.015.024.017.023.018.024.019.024.02.025.021.024.023.024.023.025.051.05.056.05.06.05.065.051.07.052.074.051.079.052.083.052.088.052.092.052.096.052.101.052.106.052.11.052.114.052.118.051.123.051.126.051.131.05.136.05.139.049.143.048.148.048.152.048.155.046.16.046.163.045.168.043.172.043.175.042.179.041.183.04.187.038.191.038.194.036.198.034.202.033.205.032.21.031.212.028.216.027.22.026.224.023.226.022.231.021.233.018.237.016.241.014.244.012.247.011.25.008.254.005.257.004.26.001.26-.001.257-.004.254-.005.25-.008.247-.011.244-.012.241-.014.237-.016.233-.018.231-.021.226-.022.224-.023.22-.026.216-.027.212-.028.21-.031.205-.032.202-.033.198-.034.194-.036.191-.038.187-.038.183-.04.179-.041.175-.042.172-.043.168-.043.163-.045.16-.046.155-.046.152-.048.148-.048.143-.048.139-.049.136-.05.131-.05.126-.051.123-.051.118-.051.114-.052.11-.052.106-.052.101-.052.096-.052.092-.052.088-.052.083-.052.079-.052.074-.051.07-.052.065-.051.06-.05.056-.05.051-.05.023-.025.023-.024.021-.024.02-.025.019-.024.018-.024.017-.023.015-.024.014-.023.013-.023.012-.023.01-.023.01-.022.008-.022.006-.023.006-.021.004-.022.004-.021.001-.021.001-.021-.001-.021-.001-.021-.004-.021-.004-.022-.006-.021-.006-.023-.008-.022-.01-.022-.01-.023-.012-.023-.013-.023-.014-.023-.015-.024-.017-.023-.018-.024-.019-.024-.02-.025-.021-.024-.023-.024-.023-.025-.051-.05-.056-.05-.06-.05-.065-.051-.07-.052-.074-.051-.079-.052-.083-.052-.088-.052-.092-.052-.096-.052-.101-.052-.106-.052-.11-.052-.114-.052-.118-.051-.123-.051-.126-.051-.131-.05-.136-.05-.139-.049-.143-.048-.148-.048-.152-.048-.155-.046-.16-.046-.163-.045-.168-.043-.172-.043-.175-.042-.179-.041-.183-.04-.187-.038-.191-.038-.194-.036-.198-.034-.202-.033-.205-.032-.21-.031-.212-.028-.216-.027-.22-.026-.224-.023-.226-.022-.231-.021-.233-.018-.237-.016-.241-.014-.244-.012-.247-.011-.25-.008-.254-.005-.257-.004-.26-.001-.26.001z"></path></symbol></defs><defs><symbol id="dde456377a394-clock" width="24" height="24"><path transform="scale(.5)" d="M12 2c5.514 0 10 4.486 10 10s-4.486 10-10 10-10-4.486-10-10 4.486-10 10-10zm0-2c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm5.848 12.459c.202.038.202.333.001.372-1.907.361-6.045 1.111-6.547 1.111-.719 0-1.301-.582-1.301-1.301 0-.512.77-5.447 1.125-7.445.034-.192.312-.181.343.014l.985 6.238 5.394 1.011z"></path></symbol></defs><defs><marker id="dde456377a394-arrowhead" refX="7.9" refY="5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path d="M -1 0 L 10 5 L 0 10 z"></path></marker></defs><defs><marker id="dde456377a394-crosshead" markerWidth="15" markerHeight="8" orient="auto" refX="4" refY="4.5"><path fill="none" stroke="#000000" stroke-width="1pt" d="M 1,2 L 6,7 M 6,2 L 1,7" style="stroke-dasharray: 0, 0;"></path></marker></defs><defs><marker id="dde456377a394-filled-head" refX="15.5" refY="7" markerWidth="20" markerHeight="28" orient="auto"><path d="M 18,7 L9,13 L14,7 L9,1 Z"></path></marker></defs><defs><marker id="dde456377a394-sequencenumber" refX="15" refY="15" markerWidth="60" markerHeight="40" orient="auto"><circle cx="15" cy="15" r="6"></circle></marker></defs><defs><marker id="dde456377a394-solidTopArrowHead" refX="7.9" refY="7.25" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path d="M 0 0 L 10 8 L 0 8 z"></path></marker></defs><defs><marker id="dde456377a394-solidBottomArrowHead" refX="7.9" refY="0.75" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path d="M 0 0 L 10 0 L 0 8 z"></path></marker></defs><defs><marker id="dde456377a394-stickTopArrowHead" refX="7.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path d="M 0 0 L 7 7" stroke="black" stroke-width="1.5" fill="none"></path></marker></defs><defs><marker id="dde456377a394-stickBottomArrowHead" refX="7.5" refY="0" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path d="M 0 7 L 7 0" stroke="black" stroke-width="1.5" fill="none"></path></marker></defs><text x="200" y="80" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">POST /payments, key k1</text><line x1="76" y1="115" x2="324" y2="115" class="messageLine0" data-et="message" data-id="i0" data-from="C" data-to="A" stroke-width="2" stroke="none" marker-end="url(#dde456377a394-arrowhead)" style="fill: none;"></line><text x="455" y="130" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">save k1 and the payment</text><line x1="329" y1="165" x2="581" y2="165" class="messageLine0" data-et="message" data-id="i1" data-from="A" data-to="D" stroke-width="2" stroke="none" marker-end="url(#dde456377a394-arrowhead)" style="fill: none;"></line><text x="203" y="180" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">response lost</text><line x1="327" y1="215" x2="79" y2="215" class="messageLine1" data-et="message" data-id="i2" data-from="A" data-to="C" stroke-width="2" stroke="none" marker-end="url(#dde456377a394-crosshead)" style="stroke-dasharray: 3, 3; fill: none;"></line><text x="200" y="230" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">retry with k1</text><line x1="76" y1="265" x2="324" y2="265" class="messageLine0" data-et="message" data-id="i3" data-from="C" data-to="A" stroke-width="2" stroke="none" marker-end="url(#dde456377a394-arrowhead)" style="fill: none;"></line><text x="455" y="280" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">look up k1</text><line x1="329" y1="315" x2="581" y2="315" class="messageLine0" data-et="message" data-id="i4" data-from="A" data-to="D" stroke-width="2" stroke="none" marker-end="url(#dde456377a394-arrowhead)" style="fill: none;"></line><text x="458" y="330" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">saved result</text><line x1="584" y1="365" x2="332" y2="365" class="messageLine1" data-et="message" data-id="i5" data-from="D" data-to="A" stroke-width="2" stroke="none" marker-end="url(#dde456377a394-arrowhead)" style="stroke-dasharray: 3, 3; fill: none;"></line><text x="203" y="380" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">same payment</text><line x1="327" y1="415" x2="79" y2="415" class="messageLine1" data-et="message" data-id="i6" data-from="A" data-to="C" stroke-width="2" stroke="none" marker-end="url(#dde456377a394-arrowhead)" style="stroke-dasharray: 3, 3; fill: none;"></line></svg></div>

Store the key under a **unique constraint**, so two retries at the same moment cannot both charge.

:::caution[Good to know]{icon="add-document"}
If the charge happens at an outside provider, your database transaction cannot cover it. Save the key as "in progress" first, and pass the same key to the provider.
:::

## 2.12 REST, gRPC or GraphQL

:::tip[In simple words]
REST is the common language, gRPC is fast talk between colleagues, and GraphQL lets the guest write the order.
:::

| Style | Strength | Cost | Typical use |
|---|---|---|---|
| REST over HTTP | Simple, cacheable, universal | Too much or too little data per call | Public APIs |
| gRPC | Binary, typed, streaming | Harder to debug; browsers need a proxy | Service to service |
| GraphQL | The client picks the fields | Caching and query cost are harder | Varied front ends |

A common mix: web and mobile use REST or GraphQL, partners use REST, and services behind the gateway use gRPC.

## 2.13 Proxy servers

:::tip[In simple words]
A proxy is a receptionist. Visitors and staff talk through the desk, which can check, redirect or answer for someone.
:::

:::note[Technical definition]
A **proxy** sits between clients and servers and forwards traffic. It may also filter, cache, secure or balance it. A **forward proxy** stands in for clients; a **reverse proxy** stands in for servers.
:::

| | Forward proxy | Reverse proxy |
|---|---|---|
| Hides | The client from the server | The servers from the client |
| Set up by | The client or company network | The service owner |
| Uses | Content filtering, shared cache, outbound control | TLS, load balancing, caching, security |
| Examples | Squid | Nginx, HAProxy, Envoy |

A **VPN** is different: it tunnels a device's network traffic, not only one application's requests.

A reverse proxy does shared work once:

- **TLS termination:** certificates live in one place. Encrypt again to the backend if you do not trust the internal network.
- **Load balancing and health checks** (chapter 3).
- **Caching and compression.** A CDN is many reverse proxies around the world.
- **Protection:** hides addresses, limits request rates and sizes.
- **Routing:** `/api` to one service, `/images` to another, a few users to a new version.

**Trap:** the backend sees the proxy's address, so the client address comes in `X-Forwarded-For`. Clients can fake this header; trust it only when your own proxy set it.

| | L4 (transport) | L7 (application) |
|---|---|---|
| Sees | IP addresses and ports | URL, headers, cookies |
| Decides | Per connection | Per request |
| Cost | Very cheap | More CPU |
| Can do | Forward TCP or UDP | Path routing, caching, auth, retries |

## 2.14 Gateways, sidecars and proxy failures

:::tip[In simple words]
One front desk for the building, and one assistant beside every worker.
:::

| Component | Main job |
|---|---|
| Load balancer | Spread traffic over identical servers |
| Reverse proxy | General front door: TLS, cache, routing |
| **API gateway** | Reverse proxy for APIs: auth, quotas, versioning, combining services |
| **Sidecar** | A proxy beside each service instance: retries, mutual TLS, metrics |
| **Service mesh** | All the sidecars plus a control plane that configures them |

These overlap, and one product often plays several roles. A load balancer is often a proxy, but some L4 balancers only route packets and never end the connection. A sidecar works with any programming language, unlike a library, but adds processes and latency.

:::caution[Good to know]{icon="add-document"}
Some newer meshes work without a sidecar per instance, for example Istio's ambient mode, which uses a small L4 proxy per node (encryption, identity) and an optional L7 proxy per namespace for retries and routing by path.
:::

What can go wrong:

- **Single point of failure:** run at least two, behind a floating IP, DNS or a cloud load balancer.
- **Extra hop:** a little latency, and a bottleneck if it is too small.
- **Retries multiply:** if the gateway, the sidecar and the code each try 3 times, one request can become 3 × 3 × 3 = 27. Retry in one place, with backoff, and only idempotent requests.
- **Timeouts** should shrink as you go deeper, so the outer layer does not give up while inner work continues.
- **Too much logic** in the gateway makes it a new monolith. Keep business rules in services.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [System Design Playlist](https://www.youtube.com/playlist?list=PLMCXHnjXnTnvo6alSjVkgxV-VH6EPyvoX) by Gaurav Sen, [System Design Interview Question](https://www.youtube.com/playlist?list=PLPtUyMfD0mNJDZg50fg2CptjLBavHot47) by InterviewWithBunny, and [System Design Interview](https://www.youtube.com/playlist?list=PLCRMIe5FDPseVvwzRiCQBmNOVUIZSSkP8) by ByteByteGo, with corrections and additions.

</div>
