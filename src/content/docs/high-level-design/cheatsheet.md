---
title: "High Level Design cheat sheet"
description: "High Level Design cheat sheet: The building blocks of large systems, then 27 complete designs."
sidebar: {"label":"Cheat sheet","order":4}
head: [{"tag":"style","content":"html:root{--hue:15}"}]
---

<nav class="doc-tabs" aria-label="High Level Design documents" data-pagefind-ignore><a href="/high-level-design/handbook/">Handbook</a><a href="/high-level-design/interview/">Interview</a><a href="/high-level-design/visual/">Visual guide</a><a href="/high-level-design/cheatsheet/" aria-current="true">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>27 system designs</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/High_Level_Design_Revision_Cheat_Sheet.pdf">Cheat sheet PDF</a></p>

Everything on a few pages for the night before.

## Method and estimation

| Step | Minutes of 45 |
|---|---|
| Requirements, estimates, API, data model | 5 each |
| Architecture | 10 |
| Deep dive / wrap up | 12 / 3 |

| Quantity | Formula |
|---|---|
| QPS | per day / 86,400 |
| Peak | average × 2 to 5 |
| Storage | items × size × days × copies |
| Servers | peak / (per server × utilisation) |
| In flight | QPS × latency (Little's law) |
| In series / redundant | multiply availability / multiply failure |

| Number | Value |
|---|---|
| 1 million a day | about 12 per second |
| Memory / SSD read | 100 ns / 100 microseconds |
| Data centre / continents | 0.5 ms / 150 ms |
| Disk seek | 10 ms |
| 99.9% / 99.99% | 8.8 hours / 53 minutes a year |

**Traps:** detail too early; a fixed architecture; claims without a reason; bits mixed with bytes; designing for the average; a number with no conclusion.

## Networking and APIs

| Topic | Remember |
|---|---|
| Page load | DNS, TCP, TLS, HTTP, render |
| TCP / UDP | ordered stream / independent datagrams |
| HTTP/2 / HTTP/3 | streams on one TCP / QUIC, no shared stall |
| TLS | asymmetric for the key, symmetric for data |
| SSE / WebSocket | server to client / both ways, stateful |
| Peer connection | signalling, STUN, TURN relay, ICE |
| Proxy | forward for clients, reverse for servers |
| L4 / L7 | IP and port / URL and headers |

| API | Rule |
|---|---|
| Idempotent | GET, PUT, DELETE |
| 401 / 403 / 409 / 429 | not logged in / not allowed / conflict / too many |
| Feed | cursor, not offset |
| Retry a POST | idempotency key, unique constraint |
| Breaking change | new version |

**Traps:** TCP has no message boundaries; clients can fake `X-Forwarded-For`; retries multiply (3 × 3 × 3 = 27); business logic in the gateway.

**Numbers:** header TCP 20+ bytes, UDP 8; TLS 1.2 two round trips, TLS 1.3 one; mesh of 10 people: 45 links.

## Scaling, load balancing and caching

| Idea | One line |
|---|---|
| Stateless | Any server can take any request |
| L4 / L7 | IP and port / URL and headers |
| Least connections | Best for uneven requests |
| Consistent hashing | Key goes to next server clockwise |
| Virtual nodes | Many points: even load, spread failures |
| Cache-aside | Miss: load and fill. Write: DB, then delete key |
| Write-back | Fast; can lose data |
| Stampede / avalanche | One hot key / many keys expire |
| Penetration | Missing keys: cache "not found" |
| CDN pull / push | Fetch on miss / upload first |

| Number | Meaning |
|---|---|
| 4 to 5 servers | Modulo moves 80%, ring about 20% |
| 100 to 200 | Example points per server; tune it |
| Two 99% copies | 99.99%, if independent |
| Three 99.9% parts in a chain | 99.7% |
| 16,384 | Redis Cluster slots |

**Traps:** ring does not fix hot keys; retry only idempotent requests; LRU fails on scans; private pages must not enter shared caches; purge is second best to versioned names.

## Data, replication and consistency

| Idea | One line |
|---|---|
| Composite index | Works from the left column |
| Sharding | Rows split over servers |
| Good shard key | Many values, even load, in most queries |
| Async / sync copy | Fast, may lose writes / safe, slower |
| Replicas / shards | Scale reads / scale writes |
| Split brain | Two leaders; needs a majority |
| Fencing token | Higher number wins; old leader rejected |
| CAP | In a partition: C or A |
| PACELC | Else: latency or consistency |
| 2PC | Prepare, commit; blocks if coordinator dies |
| Tombstone | Marker for a delete |

| Number | Meaning |
|---|---|
| R + W > N | Read overlaps latest acknowledged write |
| 3 / 4 / 5 nodes | Survive 1 / 1 / 2 failures |
| 500³ | 125 million entries in 3 index levels |

**Traps:** a replica is not a backup; ACID's C is not CAP's C; quorum is not linearizable; `hash % n` moves most keys.

## Storage internals

| Idea | One line |
|---|---|
| Block / file / object | Block number / path / key over HTTP |
| Pre-signed URL | Client uploads directly |
| RAID 0, 1, 10 | Stripe, mirror, both |
| RAID 5 / 6 | Survives 1 / 2 disk failures |
| NameNode | Metadata only, in memory |
| LSM write | Log, memtable, SSTable, compaction |
| LSM read | Memtable, then newest to oldest |
| Bloom filter | "No" is certain, "yes" is maybe |
| Merkle tree | Finds differences with few hashes |
| Gossip | Random peers; O(log n) rounds |

| Number | Meaning |
|---|---|
| 128 MB × 3 | HDFS block and copies |
| 3.0 / 1.5 | Raw bytes: 3 copies / 6+3 coding |
| 4 / 2 | I/Os per small write: RAID 5 / RAID 10 |
| 10 bits, 7 hashes | Bloom filter at 1% |
| 2 log₂(n) | Hashes to find one difference |

**Traps:** RAID is no backup; Secondary NameNode is no standby; dropping tombstones early revives data; gossip is not consensus.

## Architecture, queues and processes

| Idea | One line |
|---|---|
| Modular monolith | One deployment, strict modules; good start |
| Microservice | One business capability, own data |
| CQRS | Separate write and read models; events optional |
| Strangler Fig | Router in front, move one capability at a time |
| Queue / pub/sub | One consumer / one copy per group |
| Kafka order | Only inside a partition; choose the key |
| Outbox | Event saved in the same transaction |
| Dead-letter queue | Messages that always fail |
| Saga / 2PC | Compensate, stays available / atomic, blocks |

| Delivery | Ack | Risk |
|---|---|---|
| At most once | before work | loss |
| At least once | after work | duplicates |

| | Process | Thread | Coroutine |
|---|---|---|---|
| Memory | own | shared | shared |
| Switch | highest | lower | lowest |

**Traps:** more consumers than partitions sit idle; adding partitions moves keys; replay must not resend emails; compensation is not a rollback; a blocking call stops the event loop.

## Designs: core building blocks

| Design | Key idea | Hard part |
|---|---|---|
| URL shortener | Number ranges + Base62; Redis; `302` to count clicks | Unique codes without a check |
| Key-value store | Consistent hashing, N copies, quorum, LSM tree | Concurrent writes: siblings |
| Rate limiter | At the gateway; counters in Redis; token bucket | Atomic step: Lua script |
| Autocomplete | Trie with top k at each node, built offline | Short prefixes; sharding by load |
| Notifications | Outbox, Kafka, workers per priority, DLQ | No loss, few duplicates |
| Pastebin | Metadata in DB, text in object storage | Random keys; burn once, atomically |

| Number | Meaning |
|---|---|
| 62^6 / 62^7 / 62^8 | 56.8 billion / 3.5 trillion / 2.2 × 10^14 |
| 41 + 10 + 12 bits | Snowflake: time, worker, sequence |
| N=3, W=2, R=2 | Usual quorum |
| 200 / 133 / 100 | Accepted at a window edge, limit 100: fixed / token bucket / log |
| 1 million a minute | About 16,700 per second |

| Failure of a replica | Fix |
|---|---|
| Down for a short time | Hinted handoff |
| Stale on read | Read repair |
| Silent difference | Merkle tree |
| Delete comes back | Tombstone |

**Traps:** a cut hash collides; aliases need their own space; never cache burn-after-read; `R + W > N` is not linearizable; separate topics need separate workers; "sent" is not "delivered"; unlisted is not private; check expiry on cache hits too.

## Designs: social, chat and media

| Design | Key idea | Hard part |
|---|---|---|
| WhatsApp | WebSocket, session registry, inbox per device | Persist, ack, deliver; dedupe by message id |
| Twitter | Ids pushed to cached timelines; one event, three consumers | Celebrities: pull and merge |
| Instagram | Moderate, store, fan out; 50 to 100 ids ready | Backfill from two caches |
| Video | Segments × qualities, DAG of tasks, CDN | Player picks the quality |
| Drive | Metadata rows, hashed chunks, signed URLs | Delta sync; conflicted copy |
| Crawler | BFS, frontier, Bloom filter | Priority and politeness per host |
| Tinder | Shard by geo cell; match table guards chat | Write like, then read reverse like |

| Number | Meaning |
|---|---|
| 100 billion × 1 KB | 100 TB of chat text a day |
| 100 million followers | 100 s of fan-out at 1 million writes per second |
| 30 s / 60 s | Heartbeat / mark offline |
| 2 to 10 s | Video segment |
| 10 to 30 s / 2 to 5 s / under 1 s | Live delay: HLS / low-latency / WebRTC |
| 4 to 8 MB | Drive chunk |
| 9.6 bits | Bloom filter per URL at 1% |

| Push | Pull | Hybrid |
|---|---|---|
| Fast read, costly write | Cheap write, slow read | Push ordinary, pull celebrities |

**Traps:** no server-side search with end-to-end encryption; check privacy at read time; video bytes never pass the API servers; fixed-size chunks break on an insert; hash crawlers by host, not URL; right swipes must reach the server.

## Designs: booking, commerce and location

| Design | Key number | Answer to the hard part |
|---|---|---|
| Ticket booking | 11,600 reads, 12 bookings per second | Hold in Redis (`NX`, 10 min), then conditional update; waiting room |
| Proximity | Index of 6.4 GB | Geohash: own cell + 8 neighbours, then haversine |
| Nearby friends | 330,000 updates per second | WebSocket, one pub/sub channel per user, TTL |
| E-commerce | 10 orders per second | Conditional stock update; release on failure; one event |
| Hotel | 18.25 billion room nights a year | Two-phase search; every night in one transaction |
| Food delivery | 10,000 locations per second | Kafka, Redis with TTL of 3 intervals; first acceptance wins |
| Ride sharing | 200,000 locations per second | Top 5 drivers, 10 s lock each, database as final check |

| Radius | Geohash length | Cell |
|---|---|---|
| 0.5 km | 6 | 1.2 × 0.6 km |
| 1 to 2 km | 5 | 4.9 × 4.9 km |
| 5 to 19 km | 4 | 39 × 20 km |

**One pattern:** hold with a TTL, pay, check the hold is not someone else's, `UPDATE ... WHERE still free`, check the row count, else refund.

**Consistent:** seats, stock, payment, assignment. **Eventually consistent:** search, ratings, map position.

**Traps:** a database lock during payment; user ID in the lock key; a price sent by the client; the checkout day counted as a night; TTL equal to the update interval; searching only one cell.

## Designs: platforms and infrastructure

| Design | Key number | Answer to the hard part |
|---|---|---|
| Job scheduler | 10,000 runs per second, start within 2 s | Watcher (5 min window, every 20 s), heartbeats, retries, dead letter |
| Editor | 4M operations per second | OT with one server per document, or a CRDT |
| Broker | 20M prices per second out | Block funds first; unknown result: ask, do not resend; conflation |
| Leaderboard | 1M events per second | Sorted set, daily buckets, shard by item, merge |
| Logging | 8.64 TB a day | Offset moves after the acknowledgement; dedupe by event ID; three tiers |
| Payment | 10,000 per second at peak | Idempotency key; `SENT` before the call; timeout = `UNKNOWN` |
| Learning | 2 PB of video | Payment + outbox in one transaction; signed CDN links |
| Email | 116,000 mails per second | Outbox, parallel checks, MX lookup, SMTP retries |

| Number | Meaning |
|---|---|
| 15 minutes | Longest Amazon SQS message delay |
| 14 / 45 days | Logs in Elasticsearch / Cassandra |
| 10 minutes | Payment session TTL |
| Port 25 | Mail server to mail server |
| 250, 4xx, 5xx | Accepted, retry later, bounce |

**Shared skeleton:** accept, outbox, Kafka, idempotent consumer, reconcile.

**Words:** gateway coordinates, processor moves money; broker takes orders, exchange matches them; authorise, capture, settle.

**Traps:** promising exactly once; a new key after a timeout; a TTL to slide a window; text search in Cassandra; pub/sub for order status; permanent video links.

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [System Design Playlist](https://www.youtube.com/playlist?list=PLMCXHnjXnTnvo6alSjVkgxV-VH6EPyvoX) by Gaurav Sen, [System Design Interview Question](https://www.youtube.com/playlist?list=PLPtUyMfD0mNJDZg50fg2CptjLBavHot47) by InterviewWithBunny, and [System Design Interview](https://www.youtube.com/playlist?list=PLCRMIe5FDPseVvwzRiCQBmNOVUIZSSkP8) by ByteByteGo, with corrections and additions.

</div>
