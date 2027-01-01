---
title: "Object storage"
description: "A container's disk is a whiteboard. Restart or redeploy, and it is wiped."
head: [{"tag":"title","content":"Object storage | Backend Concepts notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"10. Object storage","order":10}
---

<nav class="doc-tabs" aria-label="Backend Concepts documents" data-pagefind-ignore><a href="/backend-concepts/handbook/" aria-current="true">Handbook</a><a href="/backend-concepts/interview/">Interview</a><a href="/backend-concepts/visual/">Visual guide</a><a href="/backend-concepts/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python, SQL and Go examples</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Backend_Concepts_Learning_Handbook.pdf">Handbook PDF</a></p>

## 10.1 Why not the server's disk

:::tip[In simple words]
A container's disk is a whiteboard. Restart or redeploy, and it is wiped.
:::

:::note[Technical definition]
The naive upload sends the file as multipart form data, writes it to the server's **local file system** and stores the path in the database. It works on a laptop and fails in production, because the disk is **ephemeral** and belongs to one instance.
:::

Before the disk is even used there is a memory problem. Many frameworks **buffer** the whole body in RAM. A 4 GB video sent to an instance with 4 GB of memory gets the container killed (**OOM**, out of memory).

| Problem | What happens |
|---|---|
| 1. Ephemeral disk | A new deployment starts a new container without the files |
| 2. Several servers | A file on one of N instances is found with a chance of about 1/N |
| 3. Fixed size | Adding instances does not grow a disk; uploads only accumulate |
| 4. Durability | One disk means one copy, and disks die |
| 5. Slow downloads | 50 MB at 2 Mbit/s keeps a connection busy for 200 seconds |
| 6. No shared transaction | The file and the database row can disagree |

A **persistent volume** solves problem 1 only.

**Availability** asks "can I get it now?", and waiting can fix it. **Durability** asks "does it still exist?", and waiting cannot. It needs several copies, checksums and repair: too much to build yourself.

Problem 6 stays even with object storage. File first, then a failed insert, leaves an **orphan file** that costs money. Row first, then a failed write, leaves a row that points nowhere. The two-phase flow in 10.8 handles this.

## 10.2 Block, file and object storage

:::tip[In simple words]
Block storage is a row of numbered boxes. File storage is a cupboard with labelled folders. Object storage is a cloakroom: hand in an item, get a tag.
:::

:::note[Technical definition]
**Block** storage exposes fixed-size blocks by number. **File** storage adds directories, paths, permissions and locks on top. **Object** storage keeps whole objects under a name and is used over HTTP.
:::

| | Block | File | Object |
|---|---|---|---|
| Example | SSD, Amazon EBS | ext4, NFS | Amazon S3, Cloudflare R2 |
| Unit | Block, often 512 bytes or 4 KB | File | Whole object |
| Edit in the middle | Yes | Yes | **No**, replace all of it |
| Latency | Lowest | Low | Milliseconds and up |
| Attached to | Normally one machine | One machine, or a network share | Anything that speaks HTTP |
| Good for | Databases | Ordinary programs | User files, backups, media |

File systems follow **POSIX**, a standard set of operations: seek, overwrite 4 bytes, append, atomic rename, lock. These need coordination, which scales badly across networks.

Object storage offers only **put, get, delete and list**. You give up editing in place, real folders, cheap rename and locks. In return nothing needs coordinating, so it scales out over thousands of servers, with practically unlimited capacity. To change 1 byte of a 1 GB object you download 1 GB, edit it and upload 1 GB again.

:::caution[Good to know]{icon="add-document"}
You can **read** a part with a Range request; you cannot write a part. EBS Multi-Attach is an exception to the one-machine rule.
:::

## 10.3 Objects, buckets and keys

:::tip[In simple words]
A labelled parcel: the label (key), the contents (bytes) and a card with details (metadata).
:::

:::note[Technical definition]
An **object** is a **key**, a blob of **bytes**, **system metadata** (size, content type, last modified, `ETag`) and optional **user metadata**. A **bucket** is a named, flat container of objects.
:::

**There are no folders.** `uploads/2026/cat.png` is one long key. A list request with a prefix and the delimiter `/` groups keys that share text, and the console draws those groups as folders. So "moving a folder" of 40,000 objects means 40,000 copies and 40,000 deletes.

:::caution[Good to know]{icon="add-document"}
Bucket names on AWS are normally unique across all accounts. A single S3 `PUT` is limited to 5 GB. An object can be up to 50 TB since December 2025 (older guides say 5 TB).
:::

**Three rules for keys**

1. **Generate the key yourself**, for example with a UUID. If two users upload `resume.pdf`, the second silently replaces the first. User file names also bring path traversal and strange characters. Keep the original name in the database.
2. **Put something random early.** Keys that all start with a timestamp hit one **hot partition**, which can answer 503 Slow Down.
3. **Let the key show the owner**, such as `tenant/user/uuid`. An access check can then be a string comparison, and a policy can cover one prefix.

:::caution[Good to know]{icon="add-document"}
Rule 2 matters less than it did: AWS dropped its advice to randomise prefixes in 2018, and S3 splits busy partitions automatically. A sudden spike can still get 503, so retry with backoff. For rule 3, take the prefix from the verified login and include the last `/`, or `u4` also matches `u42`.
:::

## 10.4 Inside the store

:::tip[In simple words]
One team keeps the catalogue, another runs the warehouse.
:::

:::note[Technical definition]
Stateless front-end nodes check the signature. The **data plane** stores the bytes durably. The **metadata plane** is a huge sorted index from bucket and key to the place of the bytes, and it must be strongly consistent.
:::

**Replication** keeps full copies in different failure domains. Three copies of 1 PB need 3 PB of drives. **Erasure coding** cuts the object into data shards and computes **parity** shards, classically with Reed-Solomon. With 14 data and 6 parity shards, **any 14 of the 20** rebuild the object.

| | 3 copies | 14 + 6 erasure coding |
|---|---|---|
| Drives for 1 PB | 3 PB | 1.43 PB |
| Losses survived | 2 | 6 |
| Price | Many drives | More CPU, more reads during repair |

S3 is designed for **eleven nines** of durability: with 10 million objects, expect to lose one about every 10,000 years.

**Trap:** Durability is not backup. The store protects you from dead drives, not from your own wrong delete, a bug or stolen credentials. Turn on **versioning**, and replicate to a bucket in a second account.

**Listing is expensive.** A `GET` jumps to one index entry. A `LIST` walks a range, 1,000 keys per page. Never list a bucket to answer "show my files": **your database is the index**, and the bucket only holds bytes.

**Consistency.** In a **strongly consistent** system a read after a successful write returns the new data. With **eventual** consistency there can be a gap. S3 has been strongly consistent since December 2020, so old advice to sleep after an upload is outdated.

## 10.5 Conditional writes

:::tip[In simple words]
"Save this only if nobody has saved one already", or "only if it has not changed since I read it".
:::

:::note[Technical definition]
A **conditional write** is a `PUT` with a precondition. If the condition is false, the store answers **412 Precondition Failed** and changes nothing.
:::

| Header | Writes only if | Use |
|---|---|---|
| `If-None-Match: *` | The key does not exist | Exactly one winner: locks, leader election, no accidental overwrite |
| `If-Match: <ETag>` | The object is still the version you read | **Optimistic concurrency**: the loser reads again and retries |

Without a condition both writers get 200, and the later one silently wins. S3 added conditional writes in 2024.

**Trap:** "S3 compatible" means a similar protocol, not every feature. Check conditional writes and presigned POST for your provider before you depend on them.

## 10.6 Uploading through your server

:::tip[In simple words]
Pass the water through a pipe instead of filling a tank first.
:::

:::note[Technical definition]
In a proxied upload every byte passes through your API. **Buffering** needs memory of file size times concurrent uploads. **Streaming** forwards chunks as they arrive, so memory stays small and does not grow with the file.
:::

Twenty uploads of 100 MB, buffered, need about 2 GB of RAM. In a 500 MB demo both took about 6.5 seconds, but only the buffered one used 500 MB of memory.

This route is fine for small files: your code can check, scan and reject. Always set a **body size limit** before reading. Large files still use your bandwidth and meet the timeouts and size limits of the load balancer, Nginx (413) and serverless gateways.

:::caution[Good to know]{icon="add-document"}
Nginx's default `client_max_body_size` is 1 MB. Go's `ParseMultipartForm` writes what exceeds `maxMemory` to temporary files, so it can fill the disk instead.
:::

## 10.7 Presigned URLs

:::tip[In simple words]
Give the user a ticket that opens one locker, for one item, for a minute. Your keys stay with you.
:::

:::note[Technical definition]
A **presigned URL** contains the expiry and a **signature**: an HMAC over the method, bucket, key and expiry, made with your secret key. The store recomputes it. It allows **one operation on one key for a short time**, and the bucket stays private.
:::

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 10.7 Presigned URLs" style="--w:722px"><svg id="d221aff5379cd" width="100%" xmlns="http://www.w3.org/2000/svg" style="max-width: 721.5px;" viewBox="-50 -10 721.5 531" role="graphics-document document" aria-roledescription="sequence"><g><rect x="453" y="445" fill="#eaeaea" stroke="#666" width="150" height="65" name="S" rx="3" ry="3" class="actor actor-bottom"></rect><text x="528" y="477.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box" style="text-anchor: middle; font-size: 16px; font-weight: 400;"><tspan x="528" dy="0">Bucket</tspan></text></g><g><rect x="253" y="445" fill="#eaeaea" stroke="#666" width="150" height="65" name="A" rx="3" ry="3" class="actor actor-bottom"></rect><text x="328" y="477.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box" style="text-anchor: middle; font-size: 16px; font-weight: 400;"><tspan x="328" dy="0">Your API</tspan></text></g><g><rect x="0" y="445" fill="#eaeaea" stroke="#666" width="150" height="65" name="B" rx="3" ry="3" class="actor actor-bottom"></rect><text x="75" y="477.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box" style="text-anchor: middle; font-size: 16px; font-weight: 400;"><tspan x="75" dy="0">Browser</tspan></text></g><g><line id="actor21" x1="528" y1="65" x2="528" y2="445" class="actor-line 200" stroke-width="0.5px" stroke="#999" name="S" data-et="life-line" data-id="S"></line><g id="root-21" data-et="participant" data-type="participant" data-id="S"><rect x="453" y="0" fill="#eaeaea" stroke="#666" width="150" height="65" name="S" rx="3" ry="3" class="actor actor-top"></rect><text x="528" y="32.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box" style="text-anchor: middle; font-size: 16px; font-weight: 400;"><tspan x="528" dy="0">Bucket</tspan></text></g></g><g><line id="actor20" x1="328" y1="65" x2="328" y2="445" class="actor-line 200" stroke-width="0.5px" stroke="#999" name="A" data-et="life-line" data-id="A"></line><g id="root-20" data-et="participant" data-type="participant" data-id="A"><rect x="253" y="0" fill="#eaeaea" stroke="#666" width="150" height="65" name="A" rx="3" ry="3" class="actor actor-top"></rect><text x="328" y="32.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box" style="text-anchor: middle; font-size: 16px; font-weight: 400;"><tspan x="328" dy="0">Your API</tspan></text></g></g><g><line id="actor19" x1="75" y1="65" x2="75" y2="445" class="actor-line 200" stroke-width="0.5px" stroke="#999" name="B" data-et="life-line" data-id="B"></line><g id="root-19" data-et="participant" data-type="participant" data-id="B"><rect x="0" y="0" fill="#eaeaea" stroke="#666" width="150" height="65" name="B" rx="3" ry="3" class="actor actor-top"></rect><text x="75" y="32.5" dominant-baseline="central" alignment-baseline="central" class="actor actor-box" style="text-anchor: middle; font-size: 16px; font-weight: 400;"><tspan x="75" dy="0">Browser</tspan></text></g></g><style>#d221aff5379cd{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d221aff5379cd .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d221aff5379cd .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d221aff5379cd .error-icon{fill:var(--d-fill-3);}#d221aff5379cd .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d221aff5379cd .edge-thickness-normal{stroke-width:1px;}#d221aff5379cd .edge-thickness-thick{stroke-width:3.5px;}#d221aff5379cd .edge-pattern-solid{stroke-dasharray:0;}#d221aff5379cd .edge-thickness-invisible{stroke-width:0;fill:none;}#d221aff5379cd .edge-pattern-dashed{stroke-dasharray:3;}#d221aff5379cd .edge-pattern-dotted{stroke-dasharray:2;}#d221aff5379cd .marker{fill:var(--d-line);stroke:var(--d-line);}#d221aff5379cd .marker.cross{stroke:var(--d-line);}#d221aff5379cd svg{font-family:Inter Variable;font-size:14px;}#d221aff5379cd p{margin:0;}#d221aff5379cd .actor{stroke:var(--d-border);fill:var(--d-fill);stroke-width:1;}#d221aff5379cd rect.actor.outer-path[data-look="neo"]{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d221aff5379cd rect.note[data-look="neo"]{stroke:var(--d-border);fill:var(--d-fill-2);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d221aff5379cd text.actor&gt;tspan{fill:var(--d-text);stroke:none;}#d221aff5379cd .actor-line{stroke:var(--d-line);}#d221aff5379cd .innerArc{stroke-width:1.5;stroke-dasharray:none;}#d221aff5379cd .messageLine0{stroke-width:1.5;stroke-dasharray:none;stroke:var(--d-text);}#d221aff5379cd .messageLine1{stroke-width:1.5;stroke-dasharray:2,2;stroke:var(--d-text);}#d221aff5379cd [id$="-arrowhead"] path{fill:var(--d-text);stroke:var(--d-text);}#d221aff5379cd .sequenceNumber{fill:#7e7d7c;}#d221aff5379cd [id$="-sequencenumber"]{fill:var(--d-text);}#d221aff5379cd [id$="-crosshead"] path{fill:var(--d-text);stroke:var(--d-text);}#d221aff5379cd .messageText{fill:var(--d-text);stroke:none;}#d221aff5379cd .labelBox{stroke:var(--d-border);fill:var(--d-fill-2);filter:none;}#d221aff5379cd .labelText,#d221aff5379cd .labelText&gt;tspan{fill:var(--d-text);stroke:none;}#d221aff5379cd .loopText,#d221aff5379cd .loopText&gt;tspan{fill:var(--d-text);stroke:none;}#d221aff5379cd .sectionTitle,#d221aff5379cd .sectionTitle&gt;tspan{fill:var(--d-text);stroke:none;}#d221aff5379cd .loopLine{stroke-width:2px;stroke-dasharray:2,2;stroke:var(--d-border);fill:var(--d-border);}#d221aff5379cd .note{stroke:var(--d-border);fill:var(--d-fill-2);}#d221aff5379cd .noteText,#d221aff5379cd .noteText&gt;tspan{fill:var(--d-text);stroke:none;font-weight:normal;}#d221aff5379cd .activation0{fill:var(--d-fill-2);stroke:hsl(210, 2.2222222222%, 72.3529411765%);}#d221aff5379cd .activation1{fill:var(--d-fill-2);stroke:hsl(210, 2.2222222222%, 72.3529411765%);}#d221aff5379cd .activation2{fill:var(--d-fill-2);stroke:hsl(210, 2.2222222222%, 72.3529411765%);}#d221aff5379cd .actorPopupMenu{position:absolute;}#d221aff5379cd .actorPopupMenuPanel{position:absolute;fill:var(--d-fill);box-shadow:0px 8px 16px 0px rgba(0,0,0,0.2);filter:drop-shadow(3px 5px 2px rgb(0 0 0 / 0.4));}#d221aff5379cd .actor-man circle,#d221aff5379cd line{fill:var(--d-fill);stroke-width:2px;}#d221aff5379cd g rect.rect{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));stroke:var(--d-border);}#d221aff5379cd .node .neo-node{stroke:var(--d-border);}#d221aff5379cd [data-look="neo"].node rect,#d221aff5379cd [data-look="neo"].cluster rect,#d221aff5379cd [data-look="neo"].node polygon{stroke:url(#d221aff5379cd-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d221aff5379cd [data-look="neo"].swimlane.cluster rect{filter:none;}#d221aff5379cd [data-look="neo"].node path{stroke:url(#d221aff5379cd-gradient);stroke-width:1px;}#d221aff5379cd [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d221aff5379cd [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d221aff5379cd [data-look="neo"].node circle{stroke:url(#d221aff5379cd-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d221aff5379cd [data-look="neo"].node circle .state-start{fill:#000000;}#d221aff5379cd [data-look="neo"].icon-shape .icon{fill:url(#d221aff5379cd-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d221aff5379cd [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d221aff5379cd-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d221aff5379cd :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g></g><defs><symbol id="d221aff5379cd-computer" width="24" height="24"><path transform="scale(.5)" d="M2 2v13h20v-13h-20zm18 11h-16v-9h16v9zm-10.228 6l.466-1h3.524l.467 1h-4.457zm14.228 3h-24l2-6h2.104l-1.33 4h18.45l-1.297-4h2.073l2 6zm-5-10h-14v-7h14v7z"></path></symbol></defs><defs><symbol id="d221aff5379cd-database" fill-rule="evenodd" clip-rule="evenodd"><path transform="scale(.5)" d="M12.258.001l.256.004.255.005.253.008.251.01.249.012.247.015.246.016.242.019.241.02.239.023.236.024.233.027.231.028.229.031.225.032.223.034.22.036.217.038.214.04.211.041.208.043.205.045.201.046.198.048.194.05.191.051.187.053.183.054.18.056.175.057.172.059.168.06.163.061.16.063.155.064.15.066.074.033.073.033.071.034.07.034.069.035.068.035.067.035.066.035.064.036.064.036.062.036.06.036.06.037.058.037.058.037.055.038.055.038.053.038.052.038.051.039.05.039.048.039.047.039.045.04.044.04.043.04.041.04.04.041.039.041.037.041.036.041.034.041.033.042.032.042.03.042.029.042.027.042.026.043.024.043.023.043.021.043.02.043.018.044.017.043.015.044.013.044.012.044.011.045.009.044.007.045.006.045.004.045.002.045.001.045v17l-.001.045-.002.045-.004.045-.006.045-.007.045-.009.044-.011.045-.012.044-.013.044-.015.044-.017.043-.018.044-.02.043-.021.043-.023.043-.024.043-.026.043-.027.042-.029.042-.03.042-.032.042-.033.042-.034.041-.036.041-.037.041-.039.041-.04.041-.041.04-.043.04-.044.04-.045.04-.047.039-.048.039-.05.039-.051.039-.052.038-.053.038-.055.038-.055.038-.058.037-.058.037-.06.037-.06.036-.062.036-.064.036-.064.036-.066.035-.067.035-.068.035-.069.035-.07.034-.071.034-.073.033-.074.033-.15.066-.155.064-.16.063-.163.061-.168.06-.172.059-.175.057-.18.056-.183.054-.187.053-.191.051-.194.05-.198.048-.201.046-.205.045-.208.043-.211.041-.214.04-.217.038-.22.036-.223.034-.225.032-.229.031-.231.028-.233.027-.236.024-.239.023-.241.02-.242.019-.246.016-.247.015-.249.012-.251.01-.253.008-.255.005-.256.004-.258.001-.258-.001-.256-.004-.255-.005-.253-.008-.251-.01-.249-.012-.247-.015-.245-.016-.243-.019-.241-.02-.238-.023-.236-.024-.234-.027-.231-.028-.228-.031-.226-.032-.223-.034-.22-.036-.217-.038-.214-.04-.211-.041-.208-.043-.204-.045-.201-.046-.198-.048-.195-.05-.19-.051-.187-.053-.184-.054-.179-.056-.176-.057-.172-.059-.167-.06-.164-.061-.159-.063-.155-.064-.151-.066-.074-.033-.072-.033-.072-.034-.07-.034-.069-.035-.068-.035-.067-.035-.066-.035-.064-.036-.063-.036-.062-.036-.061-.036-.06-.037-.058-.037-.057-.037-.056-.038-.055-.038-.053-.038-.052-.038-.051-.039-.049-.039-.049-.039-.046-.039-.046-.04-.044-.04-.043-.04-.041-.04-.04-.041-.039-.041-.037-.041-.036-.041-.034-.041-.033-.042-.032-.042-.03-.042-.029-.042-.027-.042-.026-.043-.024-.043-.023-.043-.021-.043-.02-.043-.018-.044-.017-.043-.015-.044-.013-.044-.012-.044-.011-.045-.009-.044-.007-.045-.006-.045-.004-.045-.002-.045-.001-.045v-17l.001-.045.002-.045.004-.045.006-.045.007-.045.009-.044.011-.045.012-.044.013-.044.015-.044.017-.043.018-.044.02-.043.021-.043.023-.043.024-.043.026-.043.027-.042.029-.042.03-.042.032-.042.033-.042.034-.041.036-.041.037-.041.039-.041.04-.041.041-.04.043-.04.044-.04.046-.04.046-.039.049-.039.049-.039.051-.039.052-.038.053-.038.055-.038.056-.038.057-.037.058-.037.06-.037.061-.036.062-.036.063-.036.064-.036.066-.035.067-.035.068-.035.069-.035.07-.034.072-.034.072-.033.074-.033.151-.066.155-.064.159-.063.164-.061.167-.06.172-.059.176-.057.179-.056.184-.054.187-.053.19-.051.195-.05.198-.048.201-.046.204-.045.208-.043.211-.041.214-.04.217-.038.22-.036.223-.034.226-.032.228-.031.231-.028.234-.027.236-.024.238-.023.241-.02.243-.019.245-.016.247-.015.249-.012.251-.01.253-.008.255-.005.256-.004.258-.001.258.001zm-9.258 20.499v.01l.001.021.003.021.004.022.005.021.006.022.007.022.009.023.01.022.011.023.012.023.013.023.015.023.016.024.017.023.018.024.019.024.021.024.022.025.023.024.024.025.052.049.056.05.061.051.066.051.07.051.075.051.079.052.084.052.088.052.092.052.097.052.102.051.105.052.11.052.114.051.119.051.123.051.127.05.131.05.135.05.139.048.144.049.147.047.152.047.155.047.16.045.163.045.167.043.171.043.176.041.178.041.183.039.187.039.19.037.194.035.197.035.202.033.204.031.209.03.212.029.216.027.219.025.222.024.226.021.23.02.233.018.236.016.24.015.243.012.246.01.249.008.253.005.256.004.259.001.26-.001.257-.004.254-.005.25-.008.247-.011.244-.012.241-.014.237-.016.233-.018.231-.021.226-.021.224-.024.22-.026.216-.027.212-.028.21-.031.205-.031.202-.034.198-.034.194-.036.191-.037.187-.039.183-.04.179-.04.175-.042.172-.043.168-.044.163-.045.16-.046.155-.046.152-.047.148-.048.143-.049.139-.049.136-.05.131-.05.126-.05.123-.051.118-.052.114-.051.11-.052.106-.052.101-.052.096-.052.092-.052.088-.053.083-.051.079-.052.074-.052.07-.051.065-.051.06-.051.056-.05.051-.05.023-.024.023-.025.021-.024.02-.024.019-.024.018-.024.017-.024.015-.023.014-.024.013-.023.012-.023.01-.023.01-.022.008-.022.006-.022.006-.022.004-.022.004-.021.001-.021.001-.021v-4.127l-.077.055-.08.053-.083.054-.085.053-.087.052-.09.052-.093.051-.095.05-.097.05-.1.049-.102.049-.105.048-.106.047-.109.047-.111.046-.114.045-.115.045-.118.044-.12.043-.122.042-.124.042-.126.041-.128.04-.13.04-.132.038-.134.038-.135.037-.138.037-.139.035-.142.035-.143.034-.144.033-.147.032-.148.031-.15.03-.151.03-.153.029-.154.027-.156.027-.158.026-.159.025-.161.024-.162.023-.163.022-.165.021-.166.02-.167.019-.169.018-.169.017-.171.016-.173.015-.173.014-.175.013-.175.012-.177.011-.178.01-.179.008-.179.008-.181.006-.182.005-.182.004-.184.003-.184.002h-.37l-.184-.002-.184-.003-.182-.004-.182-.005-.181-.006-.179-.008-.179-.008-.178-.01-.176-.011-.176-.012-.175-.013-.173-.014-.172-.015-.171-.016-.17-.017-.169-.018-.167-.019-.166-.02-.165-.021-.163-.022-.162-.023-.161-.024-.159-.025-.157-.026-.156-.027-.155-.027-.153-.029-.151-.03-.15-.03-.148-.031-.146-.032-.145-.033-.143-.034-.141-.035-.14-.035-.137-.037-.136-.037-.134-.038-.132-.038-.13-.04-.128-.04-.126-.041-.124-.042-.122-.042-.12-.044-.117-.043-.116-.045-.113-.045-.112-.046-.109-.047-.106-.047-.105-.048-.102-.049-.1-.049-.097-.05-.095-.05-.093-.052-.09-.051-.087-.052-.085-.053-.083-.054-.08-.054-.077-.054v4.127zm0-5.654v.011l.001.021.003.021.004.021.005.022.006.022.007.022.009.022.01.022.011.023.012.023.013.023.015.024.016.023.017.024.018.024.019.024.021.024.022.024.023.025.024.024.052.05.056.05.061.05.066.051.07.051.075.052.079.051.084.052.088.052.092.052.097.052.102.052.105.052.11.051.114.051.119.052.123.05.127.051.131.05.135.049.139.049.144.048.147.048.152.047.155.046.16.045.163.045.167.044.171.042.176.042.178.04.183.04.187.038.19.037.194.036.197.034.202.033.204.032.209.03.212.028.216.027.219.025.222.024.226.022.23.02.233.018.236.016.24.014.243.012.246.01.249.008.253.006.256.003.259.001.26-.001.257-.003.254-.006.25-.008.247-.01.244-.012.241-.015.237-.016.233-.018.231-.02.226-.022.224-.024.22-.025.216-.027.212-.029.21-.03.205-.032.202-.033.198-.035.194-.036.191-.037.187-.039.183-.039.179-.041.175-.042.172-.043.168-.044.163-.045.16-.045.155-.047.152-.047.148-.048.143-.048.139-.05.136-.049.131-.05.126-.051.123-.051.118-.051.114-.052.11-.052.106-.052.101-.052.096-.052.092-.052.088-.052.083-.052.079-.052.074-.051.07-.052.065-.051.06-.05.056-.051.051-.049.023-.025.023-.024.021-.025.02-.024.019-.024.018-.024.017-.024.015-.023.014-.023.013-.024.012-.022.01-.023.01-.023.008-.022.006-.022.006-.022.004-.021.004-.022.001-.021.001-.021v-4.139l-.077.054-.08.054-.083.054-.085.052-.087.053-.09.051-.093.051-.095.051-.097.05-.1.049-.102.049-.105.048-.106.047-.109.047-.111.046-.114.045-.115.044-.118.044-.12.044-.122.042-.124.042-.126.041-.128.04-.13.039-.132.039-.134.038-.135.037-.138.036-.139.036-.142.035-.143.033-.144.033-.147.033-.148.031-.15.03-.151.03-.153.028-.154.028-.156.027-.158.026-.159.025-.161.024-.162.023-.163.022-.165.021-.166.02-.167.019-.169.018-.169.017-.171.016-.173.015-.173.014-.175.013-.175.012-.177.011-.178.009-.179.009-.179.007-.181.007-.182.005-.182.004-.184.003-.184.002h-.37l-.184-.002-.184-.003-.182-.004-.182-.005-.181-.007-.179-.007-.179-.009-.178-.009-.176-.011-.176-.012-.175-.013-.173-.014-.172-.015-.171-.016-.17-.017-.169-.018-.167-.019-.166-.02-.165-.021-.163-.022-.162-.023-.161-.024-.159-.025-.157-.026-.156-.027-.155-.028-.153-.028-.151-.03-.15-.03-.148-.031-.146-.033-.145-.033-.143-.033-.141-.035-.14-.036-.137-.036-.136-.037-.134-.038-.132-.039-.13-.039-.128-.04-.126-.041-.124-.042-.122-.043-.12-.043-.117-.044-.116-.044-.113-.046-.112-.046-.109-.046-.106-.047-.105-.048-.102-.049-.1-.049-.097-.05-.095-.051-.093-.051-.09-.051-.087-.053-.085-.052-.083-.054-.08-.054-.077-.054v4.139zm0-5.666v.011l.001.02.003.022.004.021.005.022.006.021.007.022.009.023.01.022.011.023.012.023.013.023.015.023.016.024.017.024.018.023.019.024.021.025.022.024.023.024.024.025.052.05.056.05.061.05.066.051.07.051.075.052.079.051.084.052.088.052.092.052.097.052.102.052.105.051.11.052.114.051.119.051.123.051.127.05.131.05.135.05.139.049.144.048.147.048.152.047.155.046.16.045.163.045.167.043.171.043.176.042.178.04.183.04.187.038.19.037.194.036.197.034.202.033.204.032.209.03.212.028.216.027.219.025.222.024.226.021.23.02.233.018.236.017.24.014.243.012.246.01.249.008.253.006.256.003.259.001.26-.001.257-.003.254-.006.25-.008.247-.01.244-.013.241-.014.237-.016.233-.018.231-.02.226-.022.224-.024.22-.025.216-.027.212-.029.21-.03.205-.032.202-.033.198-.035.194-.036.191-.037.187-.039.183-.039.179-.041.175-.042.172-.043.168-.044.163-.045.16-.045.155-.047.152-.047.148-.048.143-.049.139-.049.136-.049.131-.051.126-.05.123-.051.118-.052.114-.051.11-.052.106-.052.101-.052.096-.052.092-.052.088-.052.083-.052.079-.052.074-.052.07-.051.065-.051.06-.051.056-.05.051-.049.023-.025.023-.025.021-.024.02-.024.019-.024.018-.024.017-.024.015-.023.014-.024.013-.023.012-.023.01-.022.01-.023.008-.022.006-.022.006-.022.004-.022.004-.021.001-.021.001-.021v-4.153l-.077.054-.08.054-.083.053-.085.053-.087.053-.09.051-.093.051-.095.051-.097.05-.1.049-.102.048-.105.048-.106.048-.109.046-.111.046-.114.046-.115.044-.118.044-.12.043-.122.043-.124.042-.126.041-.128.04-.13.039-.132.039-.134.038-.135.037-.138.036-.139.036-.142.034-.143.034-.144.033-.147.032-.148.032-.15.03-.151.03-.153.028-.154.028-.156.027-.158.026-.159.024-.161.024-.162.023-.163.023-.165.021-.166.02-.167.019-.169.018-.169.017-.171.016-.173.015-.173.014-.175.013-.175.012-.177.01-.178.01-.179.009-.179.007-.181.006-.182.006-.182.004-.184.003-.184.001-.185.001-.185-.001-.184-.001-.184-.003-.182-.004-.182-.006-.181-.006-.179-.007-.179-.009-.178-.01-.176-.01-.176-.012-.175-.013-.173-.014-.172-.015-.171-.016-.17-.017-.169-.018-.167-.019-.166-.02-.165-.021-.163-.023-.162-.023-.161-.024-.159-.024-.157-.026-.156-.027-.155-.028-.153-.028-.151-.03-.15-.03-.148-.032-.146-.032-.145-.033-.143-.034-.141-.034-.14-.036-.137-.036-.136-.037-.134-.038-.132-.039-.13-.039-.128-.041-.126-.041-.124-.041-.122-.043-.12-.043-.117-.044-.116-.044-.113-.046-.112-.046-.109-.046-.106-.048-.105-.048-.102-.048-.1-.05-.097-.049-.095-.051-.093-.051-.09-.052-.087-.052-.085-.053-.083-.053-.08-.054-.077-.054v4.153zm8.74-8.179l-.257.004-.254.005-.25.008-.247.011-.244.012-.241.014-.237.016-.233.018-.231.021-.226.022-.224.023-.22.026-.216.027-.212.028-.21.031-.205.032-.202.033-.198.034-.194.036-.191.038-.187.038-.183.04-.179.041-.175.042-.172.043-.168.043-.163.045-.16.046-.155.046-.152.048-.148.048-.143.048-.139.049-.136.05-.131.05-.126.051-.123.051-.118.051-.114.052-.11.052-.106.052-.101.052-.096.052-.092.052-.088.052-.083.052-.079.052-.074.051-.07.052-.065.051-.06.05-.056.05-.051.05-.023.025-.023.024-.021.024-.02.025-.019.024-.018.024-.017.023-.015.024-.014.023-.013.023-.012.023-.01.023-.01.022-.008.022-.006.023-.006.021-.004.022-.004.021-.001.021-.001.021.001.021.001.021.004.021.004.022.006.021.006.023.008.022.01.022.01.023.012.023.013.023.014.023.015.024.017.023.018.024.019.024.02.025.021.024.023.024.023.025.051.05.056.05.06.05.065.051.07.052.074.051.079.052.083.052.088.052.092.052.096.052.101.052.106.052.11.052.114.052.118.051.123.051.126.051.131.05.136.05.139.049.143.048.148.048.152.048.155.046.16.046.163.045.168.043.172.043.175.042.179.041.183.04.187.038.191.038.194.036.198.034.202.033.205.032.21.031.212.028.216.027.22.026.224.023.226.022.231.021.233.018.237.016.241.014.244.012.247.011.25.008.254.005.257.004.26.001.26-.001.257-.004.254-.005.25-.008.247-.011.244-.012.241-.014.237-.016.233-.018.231-.021.226-.022.224-.023.22-.026.216-.027.212-.028.21-.031.205-.032.202-.033.198-.034.194-.036.191-.038.187-.038.183-.04.179-.041.175-.042.172-.043.168-.043.163-.045.16-.046.155-.046.152-.048.148-.048.143-.048.139-.049.136-.05.131-.05.126-.051.123-.051.118-.051.114-.052.11-.052.106-.052.101-.052.096-.052.092-.052.088-.052.083-.052.079-.052.074-.051.07-.052.065-.051.06-.05.056-.05.051-.05.023-.025.023-.024.021-.024.02-.025.019-.024.018-.024.017-.023.015-.024.014-.023.013-.023.012-.023.01-.023.01-.022.008-.022.006-.023.006-.021.004-.022.004-.021.001-.021.001-.021-.001-.021-.001-.021-.004-.021-.004-.022-.006-.021-.006-.023-.008-.022-.01-.022-.01-.023-.012-.023-.013-.023-.014-.023-.015-.024-.017-.023-.018-.024-.019-.024-.02-.025-.021-.024-.023-.024-.023-.025-.051-.05-.056-.05-.06-.05-.065-.051-.07-.052-.074-.051-.079-.052-.083-.052-.088-.052-.092-.052-.096-.052-.101-.052-.106-.052-.11-.052-.114-.052-.118-.051-.123-.051-.126-.051-.131-.05-.136-.05-.139-.049-.143-.048-.148-.048-.152-.048-.155-.046-.16-.046-.163-.045-.168-.043-.172-.043-.175-.042-.179-.041-.183-.04-.187-.038-.191-.038-.194-.036-.198-.034-.202-.033-.205-.032-.21-.031-.212-.028-.216-.027-.22-.026-.224-.023-.226-.022-.231-.021-.233-.018-.237-.016-.241-.014-.244-.012-.247-.011-.25-.008-.254-.005-.257-.004-.26-.001-.26.001z"></path></symbol></defs><defs><symbol id="d221aff5379cd-clock" width="24" height="24"><path transform="scale(.5)" d="M12 2c5.514 0 10 4.486 10 10s-4.486 10-10 10-10-4.486-10-10 4.486-10 10-10zm0-2c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm5.848 12.459c.202.038.202.333.001.372-1.907.361-6.045 1.111-6.547 1.111-.719 0-1.301-.582-1.301-1.301 0-.512.77-5.447 1.125-7.445.034-.192.312-.181.343.014l.985 6.238 5.394 1.011z"></path></symbol></defs><defs><marker id="d221aff5379cd-arrowhead" refX="7.9" refY="5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path d="M -1 0 L 10 5 L 0 10 z"></path></marker></defs><defs><marker id="d221aff5379cd-crosshead" markerWidth="15" markerHeight="8" orient="auto" refX="4" refY="4.5"><path fill="none" stroke="#000000" stroke-width="1pt" d="M 1,2 L 6,7 M 6,2 L 1,7" style="stroke-dasharray: 0, 0;"></path></marker></defs><defs><marker id="d221aff5379cd-filled-head" refX="15.5" refY="7" markerWidth="20" markerHeight="28" orient="auto"><path d="M 18,7 L9,13 L14,7 L9,1 Z"></path></marker></defs><defs><marker id="d221aff5379cd-sequencenumber" refX="15" refY="15" markerWidth="60" markerHeight="40" orient="auto"><circle cx="15" cy="15" r="6"></circle></marker></defs><defs><marker id="d221aff5379cd-solidTopArrowHead" refX="7.9" refY="7.25" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path d="M 0 0 L 10 8 L 0 8 z"></path></marker></defs><defs><marker id="d221aff5379cd-solidBottomArrowHead" refX="7.9" refY="0.75" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path d="M 0 0 L 10 0 L 0 8 z"></path></marker></defs><defs><marker id="d221aff5379cd-stickTopArrowHead" refX="7.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path d="M 0 0 L 7 7" stroke="black" stroke-width="1.5" fill="none"></path></marker></defs><defs><marker id="d221aff5379cd-stickBottomArrowHead" refX="7.5" refY="0" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path d="M 0 7 L 7 0" stroke="black" stroke-width="1.5" fill="none"></path></marker></defs><text x="200" y="80" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">I want to upload a photo</text><line x1="76" y1="115" x2="324" y2="115" class="messageLine0" data-et="message" data-id="i0" data-from="B" data-to="A" stroke-width="2" stroke="none" marker-end="url(#d221aff5379cd-arrowhead)" style="fill: none;"></line><text x="329" y="130" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">authorize, make the key, sign</text><path d="M 329,165 C 389,155 389,195 329,185" class="messageLine0" data-et="message" data-id="i1" data-from="A" data-to="A" stroke-width="2" stroke="none" marker-end="url(#d221aff5379cd-arrowhead)" style="fill: none;"></path><text x="203" y="210" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">presigned URL, 60 s</text><line x1="327" y1="245" x2="79" y2="245" class="messageLine1" data-et="message" data-id="i2" data-from="A" data-to="B" stroke-width="2" stroke="none" marker-end="url(#d221aff5379cd-arrowhead)" style="stroke-dasharray: 3, 3; fill: none;"></line><text x="300" y="260" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">PUT the file directly</text><line x1="76" y1="295" x2="524" y2="295" class="messageLine0" data-et="message" data-id="i3" data-from="B" data-to="S" stroke-width="2" stroke="none" marker-end="url(#d221aff5379cd-arrowhead)" style="fill: none;"></line><text x="529" y="310" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">recompute the signature</text><path d="M 529,345 C 589,335 589,375 529,365" class="messageLine0" data-et="message" data-id="i4" data-from="S" data-to="S" stroke-width="2" stroke="none" marker-end="url(#d221aff5379cd-arrowhead)" style="fill: none;"></path><text x="303" y="390" text-anchor="middle" dominant-baseline="middle" alignment-baseline="middle" class="messageText" dy="1em" style="font-size: 16px; font-weight: 400;">200, or 403 if expired or changed</text><line x1="527" y1="425" x2="79" y2="425" class="messageLine1" data-et="message" data-id="i5" data-from="S" data-to="B" stroke-width="2" stroke="none" marker-end="url(#d221aff5379cd-arrowhead)" style="stroke-dasharray: 3, 3; fill: none;"></line></svg></div>

The example builds a toy store that behaves this way:

```text
PUT with a valid URL               200 "89e6495a"
same URL, one character changed    403
same URL used for GET              403
expired URL                        403
```

:::caution[Good to know]{icon="add-document"}
A presigned URL is a **bearer token**: whoever holds it can use it. Keep it short-lived and do not log it. Signing is local maths, with no call to the store.
:::

**The missing size limit.** A basic presigned `PUT` does not limit the body, so a "profile picture" URL accepts 300 MB. A **presigned POST** signs a **policy** that the store itself enforces: a size range (`content-length-range`), a content type prefix and a key prefix. Too large gives 400 `EntityTooLarge`; a wrong prefix gives 403. In the form, append the file last and let the browser set `Content-Type`.

:::caution[Good to know]{icon="add-document"}
The policy checks only the type the client claims, so verify the real bytes later. Cloudflare R2 does not support presigned POST; there, sign an exact `Content-Length` on a `PUT` and check afterwards.
:::

**CORS on the bucket.** A direct upload is cross-origin. The bucket must allow your origin and the method, and **expose the `ETag` header**. Works in curl but fails in the browser? Check this first (CORS is in chapter 2).

## 10.8 The two-phase upload

:::tip[In simple words]
Write "parcel expected" in the register. Mark it "received" only after you have looked in the locker.
:::

:::note[Technical definition]
The server records intent as a **pending** row, returns the presigned request, and marks the row **ready** only after `HeadObject` confirms existence, size and type.
:::

1. The client asks to upload. The server authorizes, generates the key and inserts the row as `pending`.
2. The client uploads directly to the bucket.
3. The client calls "complete" with the **upload ID**, not the key.
4. The server checks that this user owns the row, calls `HeadObject`, and sets `ready`.

Some users close the tab. A background job marks old pending rows as `expired`, and a bucket **lifecycle rule** deletes old objects under a pending prefix, for example after 24 hours.

:::caution[Good to know]{icon="add-document"}
With a `pending/` prefix, copy finished files to a permanent key, or the rule deletes good files too. Storage events can also report an upload when the browser never calls "complete".
:::

## 10.9 Multipart upload

:::tip[In simple words]
Move house in many boxes, in any order. If one box is lost, resend that box. At the end hand over the packing list.
:::

:::note[Technical definition]
**Multipart upload** splits one object into numbered parts sent as independent requests. The calls are **Create** (returns an upload ID), **UploadPart** (returns an ETag for each part) and **Complete** (sends the list of parts and ETags). **Abort** throws the parts away.
:::

A single `PUT` fails for big files for four reasons:

- **Hard limit** of 5 GB per request.
- **All or nothing**: a network blink at 4.8 GB means starting again.
- **One TCP connection** is limited to about window size ÷ round-trip time. A 1 MB window with 200 ms gives 40 Mbit/s, whatever your plan. Parallel parts each have their own window.
- **Poor experience**: no pause and no resume.

Until Complete, no object exists and `GET` returns 404. Complete is mainly a metadata operation, so it is usually quick, but a very large object can take minutes to finish.

:::caution[Good to know]{icon="add-document"}
Complete can return 200 with an error in the body. An SDK handles this.
:::

**Part size.** At most **10,000 parts** are allowed, and each must be at least 5 MiB except the last. A fixed 5 MiB part size stops at about 52 GB, so a 60 GB file fails after 52 GB has been sent. Compute it: **part size = max(16 MiB, file size ÷ 10,000)**. Keep parts near 16 to 64 MB, because a failed part is resent in full.

```text
Part plans (floor 16 MiB)
    2 GiB:  16.0 MiB x 128 parts
  100 GiB:  16.0 MiB x 6,400 parts
  500 GiB:  51.2 MiB x 10,000 parts
```

**The ETag trap.** For a multipart object the ETag is the MD5 of the parts' MD5 hashes plus `-N`, not the MD5 of the file. For integrity use the checksum feature of the store, or your own SHA-256 verified by a background job. A stored hash also helps find duplicates.

**The hidden bill.** If neither Complete nor Abort is called, the parts stay, do not appear in a normal listing, and are billed forever. Add this lifecycle rule to every bucket on day one:

```json
{
  "Rules": [{
    "ID": "abort-incomplete-uploads",
    "Status": "Enabled",
    "Filter": {},
    "AbortIncompleteMultipartUpload": { "DaysAfterInitiation": 7 }
  }]
}
```

## 10.10 Multipart from the browser

:::tip[In simple words]
Your backend is the ticket office, not the doorway. It hands out one ticket per box, and the boxes go straight to the warehouse.
:::

:::note[Technical definition]
The API creates the upload and presigns one URL per part. The browser sends parts directly and in parallel, then the API completes, verifies and marks the row.
:::

- **Presign in batches** of about 100, or the first response grows to megabytes.
- Upload **4 to 6 parts at once**. More only compete for the same bandwidth.
- `file.slice()` is lazy, so memory is about part size × concurrency: 16 MB × 5 = 80 MB, even for a huge file.
- **Resume:** find the pending row, call `ListParts`, and presign only the missing parts.
- The client works out progress from finished parts. In the demo a 2 GB file is 125 parts of 16 MB.
- After verification, emit an event such as `file.uploaded` for workers (chapter 7).

## 10.11 Downloads

:::tip[In simple words]
Do not make a shop assistant carry every purchase home. Let customers collect from the warehouse.
:::

:::note[Technical definition]
Do not relay file bytes through your backend. Send clients to a **CDN** (cache servers near users) or to the bucket.
:::

| Method | Who checks access | Cacheable | Use for |
|---|---|---|---|
| Public through a CDN | Nobody | Very well | CSS, product images |
| Presigned GET, 5 to 15 minutes | Your backend | Poorly | Private, single files |
| CDN signed URL or cookie | CDN edge | Yes | Private content at scale, video |

For public files keep the bucket private, let only the CDN read it, and use **content-addressed keys** (a hash of the content) with a long `Cache-Control`. New content gets a new URL, so no copy is ever stale.

**Trap:** Each presigned URL has a new timestamp and signature, so a CDN sees a new file every time and the hit rate drops to zero. A cheap fix is to sign as if from the start of the hour with a two-hour lifetime, so everyone in that hour gets the same URL. The CDN must be set to cache these query strings. The proper fix is the CDN's own signed URLs or cookies.

## 10.12 Range requests and video

:::tip[In simple words]
Ask the librarian for pages 30 to 45, not the whole book.
:::

:::note[Technical definition]
A `Range` header asks for some bytes. The reply is **206 Partial Content** with `Content-Range`. A range outside the file gets **416**.
:::

Ranges allow video **seeking**, **resuming** a download, **parallel** downloads and **peeking**: the first 8 bytes prove that a file is really a PNG (its magic number).

```bash
curl -s -r 0-7 "$URL" | xxd      # 8950 4e47 0d0a 1a0a means PNG
curl -C - -o big.bin "$URL"      # resume a partial download
```

**Streaming video** goes further. The original is **transcoded** into several qualities, each cut into **segments** of a few seconds, and a **manifest** lists them. **HLS** and **DASH** are the formats. With **adaptive bitrate** the player measures its speed and picks the quality of the next segment. Segments and manifests are ordinary objects behind a CDN. The hard part is the transcoding pipeline: buy it (Mux, Bunny) if video is a small feature, and build it if video is your product.

## 10.13 Cost

:::tip[In simple words]
Rent for the shelf, a small fee for each touch, and a delivery fee when goods leave.
:::

:::note[Technical definition]
You pay for **storage** (GB per month), **operations** (per request; writes cost roughly 10 times more than reads) and **egress** (data leaving the provider).
:::

Egress often dominates in download-heavy apps. Cloudflare R2 charges nothing for egress, only for storage and operations. Tiny parts cost more, since each part is one billed write.

:::caution[Good to know]{icon="add-document"}
The video counts deletes as expensive, but `DELETE` is free on S3 and R2. `PUT`, `COPY`, `POST` and `LIST` are the costly ones. Prices change, so check the pricing page.
:::

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Backend from First Principles](https://www.youtube.com/watch?v=0Rwb4Xmlcwc) by Sriniously and [API Design and Architecture](https://www.youtube.com/watch?v=XvFmUE-36Kc) by Caleb Curry, with corrections and additions.

</div>
