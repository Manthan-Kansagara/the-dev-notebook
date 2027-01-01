---
title: "Backend Concepts cheat sheet"
description: "Backend Concepts cheat sheet: HTTP, APIs, databases, caching, scaling, security and DevOps."
sidebar: {"label":"Cheat sheet","order":4}
head: [{"tag":"style","content":"html:root{--hue:210}"}]
---

<nav class="doc-tabs" aria-label="Backend Concepts documents" data-pagefind-ignore><a href="/backend-concepts/handbook/">Handbook</a><a href="/backend-concepts/interview/">Interview</a><a href="/backend-concepts/visual/">Visual guide</a><a href="/backend-concepts/cheatsheet/" aria-current="true">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python, SQL and Go examples</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Backend_Concepts_Revision_Cheat_Sheet.pdf">Cheat sheet PDF</a></p>

Everything on a few pages for the night before.

## The big picture

| Term | One line |
|---|---|
| Backend | Listens on a port; fetches, receives, persists and acts on data |
| A record / CNAME | Name to IP / name to another name |
| Security group | AWS firewall: which ports are open |
| Reverse proxy | In front of servers: TLS, redirects, routing by host |
| Forward proxy | In front of clients |
| PM2 | Keeps the app process running |
| Hydration | JavaScript attaches listeners to server-made HTML |
| Connection pool | Few open connections shared by many requests |

**Path:** browser (DNS lookup) → firewall → Nginx → app on localhost → database.

**Ports:** 22 SSH, 80 HTTP, 443 HTTPS.

**Why not in the browser:** sandbox, CORS, database connections, weak devices, and users can change the code.

**Debug from inside out:** localhost → Nginx → public IP → domain.

**Traps:** DNS is a lookup, not a hop; 502 means the proxy works and the app behind it does not; Next.js can run code on both sides.

## HTTP, routing and serialization

| Topic | Remember |
|---|---|
| Idempotent | GET, PUT, DELETE yes; POST no; PATCH not guaranteed |
| Origin | Scheme + host + port |
| Preflight | Unusual method, unusual header, or JSON |
| ETag | Sent back as `If-None-Match`; same gives 304 |
| `no-cache` / `no-store` | Revalidate each time / never save |
| HTTP/2 / HTTP/3 | Streams on one TCP / QUIC over UDP |
| Path / query | Which thing / how you want it |
| Protobuf | Field numbers, needs the schema |

| Code | Meaning |
|---|---|
| 201 / 204 | Created / success, no body |
| 301 / 302 / 304 | Permanent / temporary / use your copy |
| 400 / 401 / 403 | Bad data / not logged in / not allowed |
| 404 / 405 / 409 / 429 | Missing / wrong method / conflict / too many |
| 500 / 502 / 503 / 504 | Crash / bad upstream / overloaded / upstream timeout |

**Traps:** CORS is enforced by browsers only. It is not security for your API; Register `/users/me` before `/users/:id` in Express; Path and query values are strings; JSON integers above 2^53 - 1 lose precision in JavaScript.

## Validation, layers, middleware and context

| Layer | Job |
|---|---|
| Controller | Bind, validate, transform, status code |
| Service | Business rules, orchestration, transactions; no HTTP |
| Repository | One method, one query |

| Validation | Example that fails |
|---|---|
| Type | `"ten"` for a number |
| Syntactic | `test.com` as an email |
| Semantic | Birth date in the future |
| Cross-field | Passwords differ |

**Pipeline:** cast → validate → reshape → service.

**Onion order:** recovery, request ID, logging, security headers, CORS, rate limit, authentication, body parsing, authorization, handler.

**Context holds:** user and role, request ID, deadline.

**Codes:** 400 or 422 invalid, 401 no identity, 403 not allowed, 429 too many.

**Traps:** Query values are strings: cast first; `Number("")` is 0; `Boolean("false")` is true; Take the user ID from the context, never from the body; Express error handler goes last; onion error wrapper goes outermost; Frontend checks are UX, not security.

## API design, OpenAPI and webhooks

| Topic | Remember |
|---|---|
| URL | `/v1/books/{id}`: plural, lowercase, hyphens |
| Idempotent | GET, PUT, DELETE. Not POST; PATCH not guaranteed |
| Codes | create, clone 201; delete 204; archive 200; empty list 200 |
| Paging | `offset = (page - 1) * limit`; cap the limit |
| Data | path identifies, query filters, body carries content |
| Nest or filter | few access patterns / many |
| OpenAPI root | `openapi`, `info`, one of `paths`, `components`, `webhooks` |
| Names | OAS rules, OAD your file, Swagger tools |

| Webhooks | Rule |
|---|---|
| Verify | HMAC on raw bytes, constant time |
| Replay | signed timestamp, 5 minutes |
| Duplicate | unique ID; mark done in the same transaction as the work |
| Order | not guaranteed: fetch current state |
| Send | outbox, backoff, jitter, queue per endpoint |
| SSRF | check resolved IP, no redirects |

**Traps:** secrets in URLs; HTML forms default to GET; parsing JSON before verifying; HTTPS does not prove the sender; `default` in OpenAPI only documents.

**Numbers:** response limits GitHub 10 s, Shopify 5 s, Slack 3 s. Stripe retries up to 3 days, GitHub never.

## Authentication, authorization and security

| Topic | Remember |
|---|---|
| 401 / 403 / 404 | who are you / not allowed / hide it |
| Password | Argon2id: 19 MiB, 2 iterations, parallelism 1 |
| Session | random ID, Redis, easy revoke |
| JWT | signed, readable, hard to revoke |
| Cookie | `HttpOnly; Secure; SameSite=Lax` |
| OAuth 2.0 / OIDC | access / identity (ID token) |
| Flow | authorization code + PKCE |
| API key | machines; store the hash |

| Attack | Fix |
|---|---|
| SQL injection | parameters; allow-list for columns |
| Command injection | argument array, no shell |
| BOLA, IDOR | owner in the query, 404 |
| BFLA | role check |
| XSS | escape, sanitize; CSP as backup |
| CSRF | `SameSite`, CSRF token |
| Password spraying | global limit, MFA |
| Clickjacking | `X-Frame-Options: DENY` |

**Traps:** JWT is not encrypted; tokens in local storage; UUID is not a permission check; CORS does not stop CSRF; a leaked secret must be rotated.

**Habits:** deny by default, generic login errors, equal timing, `info` logs in production.

## Databases and full text search

| Topic | Remember |
|---|---|
| Money | `numeric`, never float |
| Text / JSON | `text` / `jsonb` |
| Time | `timestamptz`: stored as UTC, zone is lost |
| One-to-one | child key is also the foreign key |
| Many-to-many | linking table, composite key |
| Delete rules | `RESTRICT`, `CASCADE`, `SET NULL` |
| Page | `OFFSET (page - 1) * limit` |
| Index for | `WHERE`, `JOIN`, `ORDER BY` |
| Automatic index | primary key, `UNIQUE`; **not** foreign keys |
| Trigger | keeps `updated_at` correct |

| Search | Remember |
|---|---|
| `ILIKE '%x%'` | full scan, no ranking |
| Inverted index | term to documents |
| BM25 | frequency, rarity, length |
| PostgreSQL | `tsvector` + GIN, `@@`, `ts_rank` |
| Elasticsearch | `text` analysed, `keyword` exact |

**Traps:** no `ORDER BY` means no fixed order; parameters cannot hold column names; `u.*` leaks `password_hash`; a down migration does not restore data; columns are nullable by default.

**Numbers:** `integer` 2.1 billion; `numeric(10,2)` max 99999999.99; fuzziness max 2 edits.

## Caching, task queues and real time

| Topic | Remember |
|---|---|
| Cache-aside | Fill on a miss; on write, delete the key |
| Write-through | Update database and cache together |
| LRU / LFU | Oldest use / fewest uses goes |
| Queue parts | Producer, broker, worker |
| Visibility timeout | No ack in time: task goes to another worker |
| Task types | One-off, recurring, chain, batch |
| SSE | One-way, `text/event-stream`, `Last-Event-ID` |
| WebSocket | Two-way, `101`, frames, ping and pong |
| Several servers | Pub/sub; sticky sessions do not help |

| Number | Value |
|---|---|
| Polling delay | Half the interval on average |
| Backoff | 1, 2, 4, 8, 16 minutes |
| SQS visibility | 30 s default, 12 h maximum |
| Rate limit status | 429 |
| Idle Go socket | About 10 KB of heap |

**Traps:** Expiry (TTL over) is not eviction (memory full); Redis pub/sub is at most once; Streams and Kafka store messages; A transaction cannot undo a sent email: use an idempotency key; "65,000 connections per server" is a myth; WebSocket masking is not encryption; use `wss://`.

## Errors, configuration, observability and shutdown

| Topic | Remember |
|---|---|
| Logic error | No crash, wrong result: most dangerous |
| Status mapping | Invalid 400, duplicate 409, missing 404, unknown 500 |
| Retry | Backoff + jitter + limit, idempotent calls only |
| Not recoverable | Contain, degrade gracefully |
| Config | Validate at startup, fail fast |
| Secrets | Secret manager, least privilege, rotate |
| Logs / metrics / traces | What / how much / where |
| Levels | debug, info, warn, error, fatal |
| Shutdown | Stop new, drain, stop workers, close DB, exit |

| Number | Meaning |
|---|---|
| 429 / 503 / 504 | Rate limit / unavailable / gateway timeout |
| SIGTERM 15, SIGINT 2 | Can be caught |
| SIGKILL 9 | Cannot be caught |
| Exit 143 / 137 | SIGTERM / SIGKILL or out of memory |
| Grace period | Kubernetes 30 s, Docker 10 s, PM2 1.6 s |

**Traps:** Env values are strings: `"false"` is truthy; 201 and 204 are not failures; Same login message for wrong email and wrong password; Your drain timeout must be shorter than the platform's.

## Concurrency, performance and scaling

| Idea | One line |
|---|---|
| I/O bound / CPU bound | Waiting: concurrency / computing: parallelism |
| Event loop | One thread; never block it |
| Goroutine | Cheap, scheduled by the Go runtime |
| Race condition | Read, add, write; also across `await` |
| N+1 | Use a join or one `IN` query |
| Stateless | Sessions in Redis, files in object storage |
| Least connections | Better than round robin for mixed requests |
| Replica / shard | Scales reads / also writes and size |
| Serverless | Pay per use; cold starts |

| Number | Meaning |
|---|---|
| P99 = 2 s | About 1% take longer |
| work / (1 − utilization) | 100 ms becomes 1 s at 90% |
| 60 to 80% | Usual production load |
| 100 | PostgreSQL default `max_connections` |
| 200,000 km/s | Light in fibre |

**Order:** measure, queries and indexes, bigger server, cache, replicas, sharding.

**Traps:** Averages hide the slow tail; Each instance has its own connection pool; `EXPLAIN ANALYZE` runs the statement.

## Object storage

| Topic | Remember |
|---|---|
| Object | Key + bytes + metadata; replaced, never edited |
| Folders | Only prefixes; a "move" copies every object |
| Key | Generated, `tenant/user/uuid`; original name in the database |
| Presigned URL | One operation, one key, short time |
| Presigned POST | Adds size range, type and prefix rules |
| Two-phase | pending → upload → HeadObject → ready |
| `If-None-Match: *` / `If-Match` | Create once / update if unchanged; else 412 |
| Range | 206 partial, 416 outside the file |

| Number | Value |
|---|---|
| Single PUT limit | 5 GB |
| Parts | Max 10,000; min 5 MiB except the last |
| Part size | max(16 MiB, size ÷ 10,000) |
| Parallel parts | 4 to 6 |
| Abort rule | 7 days |
| Erasure coding 14 + 6 | Any 14 rebuild; 1.43 × space |

**Traps:** Durability is not backup: use versioning; Multipart ETag is not the file's MD5; Never LIST for a user request; ask the database; Works in curl, fails in the browser: bucket CORS, expose `ETag`; Presigned GET URLs defeat CDN caching.

## Testing, twelve-factor and DevOps

| Topic | Remember |
|---|---|
| Doubles | Dummy, stub, spy, mock (expects), fake (works) |
| Check | State first, calls only when they matter |
| Flaky causes | Async wait, concurrency, order |
| TDD | Red, green, refactor |
| Release | Build + config, immutable |
| Processes | Stateless; state in backing services |
| DORA | Lead time, frequency, failure rate, recovery time |
| Container | Namespaces see, cgroups limit, layers hold files |
| Readiness / liveness | Stop traffic / restart |
| Terraform state | Remote, encrypted, locked, not in Git |

| Number | Value |
|---|---|
| 99.9% over 30 days | 43 minutes down |
| 99.99% over 30 days | 4.3 minutes down |
| Rolling default | 25% surge, 25% unavailable |
| Cyclomatic limit | About 10 |
| Grace period | Kubernetes 30 s, `docker stop` 10 s |

**Traps:** Coverage shows what ran, not what was checked; Do not mock what you do not own; No database check in a liveness probe; Sticky sessions break statelessness; Tags move, digests do not; In an outage, restore first, find the cause later.

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Backend from First Principles](https://www.youtube.com/watch?v=0Rwb4Xmlcwc) by Sriniously and [API Design and Architecture](https://www.youtube.com/watch?v=XvFmUE-36Kc) by Caleb Curry, with corrections and additions.

</div>
