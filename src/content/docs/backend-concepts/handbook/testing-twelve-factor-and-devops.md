---
title: "Testing, twelve-factor and DevOps"
description: "A small program that runs your program and complains if the answer is wrong."
head: [{"tag":"title","content":"Testing, twelve-factor and DevOps | Backend Concepts notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"11. Testing, twelve-factor and DevOps","order":11}
---

<nav class="doc-tabs" aria-label="Backend Concepts documents" data-pagefind-ignore><a href="/backend-concepts/handbook/" aria-current="true">Handbook</a><a href="/backend-concepts/interview/">Interview</a><a href="/backend-concepts/visual/">Visual guide</a><a href="/backend-concepts/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python, SQL and Go examples</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Backend_Concepts_Learning_Handbook.pdf">Handbook PDF</a></p>

Testing tells you a change is safe, the twelve factors make the app easy to run anywhere, and DevOps moves the change to users. Docker and Kubernetes have their own handbooks, so they stay short here.

## 11.1 What a test is

:::tip[In simple words]
A small program that runs your program and complains if the answer is wrong.
:::

:::note[Technical definition]
A **test** calls your code with chosen inputs and fails if the result is not what was expected. A **test runner** finds the tests, runs them and reports. An **assertion** is the check itself.
:::

`go test` writes a main function, compiles a test binary and runs it. Go has no built-in assert: `t.Errorf` marks a failure and continues, `t.Fatalf` stops that test. Messages should say what was wanted and what came back.

The main value is catching a **regression**: something that worked breaks again. **CI** runs the whole suite on each pull request before merge. A bad test can be worse than none: it gives false confidence.

## 11.2 Kinds of tests

:::tip[In simple words]
Many cheap, fast checks at the bottom, and a few slow, full journeys at the top.
:::

:::note[Technical definition]
The **test pyramid** has many **unit** tests, fewer **integration** tests and few **end-to-end** (E2E) tests. It is a statement about cost.
:::

| Kind | Checks | Speed |
|---|---|---|
| Unit | One piece in isolation; no single definition of "unit" exists | Fast |
| Integration | Two or more parts together, such as your code and Postgres | Medium |
| End-to-end | The full journey of a real user, starting from login | Slowest |

In the source's demo a test through a real local HTTP server was instant, while one needing a Postgres container took 10.5 seconds. What costs is **leaving the process**, not the amount of logic.

So some teams use **test sizes**, which a machine can check. **Small**: one process, no network, disk, database or sleep. **Medium**: this machine only. **Large**: anything.

Other names describe **purpose**, at any size: regression, functional (meets the requirements), performance, security.

## 11.3 Test doubles

:::tip[In simple words]
A stunt double stands in for the real actor.
:::

:::note[Technical definition]
A **test double** replaces a real dependency in a test, such as a payment provider or an email service.
:::

| Double | What it does |
|---|---|
| **Dummy** | Fills a parameter, never really used |
| **Stub** | Returns a fixed answer |
| **Spy** | A stub that also records calls |
| **Mock** | Has expectations set before, and fails if they are not met |
| **Fake** | A simple working version, such as a store in a dictionary |

**State verification** asks what the system is now: is the task in `doing`? **Interaction verification** asks which calls were made. Prefer state: an interaction test can fail after a harmless refactor (a **change-detector test**). Check calls only when the call is the behaviour, such as one email sent.

**Do not mock what you do not own.** A mock of a payment client only repeats your guess about it. Wrap the provider in your own small interface, double that in most tests, and check the real wrapper with a few tests against the provider's **sandbox**.

## 11.4 Code that is easy to test

:::tip[In simple words]
Do not let a function buy its own tools. Hand them over.
:::

:::note[Technical definition]
**Dependency injection** passes dependencies in as parameters. **Functional core, imperative shell** keeps rules in pure functions and puts input and output in a thin layer around them.
:::

```python
def can_move(old, new):
    """Functional core: a pure rule, nothing to mock."""
    return not (old == "todo" and new == "done")

class Board:
    """Thin shell: every dependency is passed in."""

    def __init__(self, store, bus, clock):
        self.store, self.bus, self.clock = store, bus, clock
```

`main` passes the real ones; a test passes a fake store, a spy bus and a fixed clock. Full version: `test_board.py`.

## 11.5 Databases, networks and time in tests

:::tip[In simple words]
A pretend database cannot make the same mistakes as the real one, so it cannot catch them.
:::

:::note[Technical definition]
Prefer a **real database** in tests of the data layer. An in-memory substitute loses **fidelity**: wrong column names, missing constraints, transaction and JSON behaviour are not checked.
:::

Two ways to keep it cheap:

| | Transaction per test | Template database |
|---|---|---|
| How | `BEGIN`, test, `ROLLBACK` | `CREATE DATABASE test_a TEMPLATE base;` |
| Good | Very fast | Each test has its own copy, so parallel is safe |
| Limit | Code must accept a transaction; commit-time checks never run | Nobody else may be connected to the template |

**Testcontainers** starts a real database in a container from test code and removes it later.

**Other people's APIs:** fake your wrapper. To test the HTTP client itself, use a local test server (`httptest` in Go) or **MSW** in Node.js, and return errors such as 429 on purpose.

**Time:** "sleep 100 ms, then check" fails on a busy CI machine. **Wait for a signal** with a safety limit, or **inject the clock**. A **hermetic** test starts everything it needs and cleans up, so it runs anywhere.

## 11.6 Test-driven development

:::tip[In simple words]
Write the question before the answer.
:::

:::note[Technical definition]
**TDD** is a workflow. **Red**: write a failing test. **Green**: write the smallest code that passes. **Refactor**: clean up and run again.
:::

Red improves the design, because you use the function before it exists, and proves the test can fail. Refactor pays back the rough code, so do not skip it. The `can_move` rule above grew this way: failing test, one `if`, then a pure function.

TDD is debated. Kent Beck defined the loop (*Canon TDD*); DHH wrote "TDD is dead", against designing around mocks. Ian Cooper says the unit is a **behaviour** behind a public interface, not a class. TDD suits a known result (a parser, a pricing rule), less so exploring.

## 11.7 Flaky tests

:::tip[In simple words]
Same code, run twice: one pass, one fail.
:::

:::note[Technical definition]
A **flaky test** is non-deterministic. People learn to click "run again", and then ignore a real failure.
:::

A 2014 study of 201 fixes found three main causes: **async wait**, **concurrency** and **test order dependency** (test B needs data left by test A).

| Response | Verdict |
|---|---|
| Fix: wait for a signal, synchronise, isolate state | Best |
| Quarantine: out of the blocking suite, with owner, date and reason | Good until fixed |
| Delete a test that helps little | Fine |
| Retry until it passes | Hides the problem |

:::caution[Good to know]{icon="add-document"}
Shuffle and repeat to find order problems: `go test -shuffle=on -count=10 ./...`. Go 1.25 adds `testing/synctest`, with a fake clock.
:::

## 11.8 Coverage, mutation testing and complexity

:::tip[In simple words]
Coverage says which lines ran, not whether anything was checked. Mutation testing breaks your code to see if the tests notice.
:::

:::note[Technical definition]
**Line coverage** counts lines executed; **branch coverage** counts each direction of each decision. **Mutation testing** makes small changes (**mutants**); a failing test **kills** a mutant, and the **mutation score** is the share killed.
:::

An `if` without `else`, tested only as true, has 100% line but 50% branch coverage. A 2014 study found only a low to moderate link between coverage and bugs caught once suite size was fixed. So read the **uncovered lines**; demanding 100% brings weak tests. Google calls 60% acceptable, 90% exemplary.

`mutation_demo.py` runs a weak test (a non-empty list came back), then an exact one:

```text
weak_test: passes on the original code
  SURVIVED  i >= offset  ->  i > offset
  SURVIVED  i < offset  ->  i <= offset
  killed    offset + limit  ->  offset - limit
  killed    out.append(items[i])  ->  pass
  killed    return out  ->  return []
  mutation score: 3/5 = 60%
```

The exact assertion kills all five. **Stryker** does this for JavaScript.

| Measure | Counts | Flat 20-case `switch` |
|---|---|---|
| **Cyclomatic complexity** | Paths: 1 + decision points; usual limit 10 | 21 |
| **Cognitive complexity** | How hard it is to read; nesting costs more | 1 |

On cognitive, three flat `if`s score 3, three nested ones 6. Treat both as hints.

Tools that check without running: a **formatter** (layout), a **linter** (suspicious patterns), a **type checker** (wrong types) and **static analysis** (follows values). Examples: Prettier, ESLint, `tsc`, Ruff, mypy, Semgrep.

## 11.9 The twelve-factor app

:::tip[In simple words]
A standard plug. If your backend has it, it fits any platform's socket.
:::

:::note[Technical definition]
A **twelve-factor app** follows a 12-rule **contract** between the app and the platform that runs it, so anyone can run, scale and update it without surprises.
:::

Adam Wiggins, co-founder of Heroku, an early **PaaS** (you push code, it builds and runs it), published the rules in 2011. They fix **snowflake servers**, set up by hand and impossible to repeat, and **software erosion**, where an app stops working although its code did not change. The text was open-sourced in 2024; a rewrite is still a draft (December 2026).

It covers apps that run as a **service over a network**, in any language. It is not about desktop or mobile apps, code style (DRY, KISS) or how to split microservices.

| # | Factor | Rule | Today |
|---|---|---|---|
| 1 | Codebase | One codebase in Git, many deploys | Monorepos are fine; copy-pasted code is not |
| 2 | Dependencies | Declare and isolate | Manifest, lock file, container image |
| 3 | Config | In the environment, not in code | Secrets in a secret manager (chapter 8) |
| 4 | Backing services | Attached by URL and credentials | Swap Postgres hosts with no code change |
| 5 | Build, release, run | Separate stages | Releases never change |
| 6 | Processes | Stateless, share nothing | WebSockets are a fair exception |
| 7 | Port binding | The app has its own HTTP server | Serverless exports a function instead |
| 8 | Concurrency | Scale by adding processes | `replicas` in Kubernetes |
| 9 | Disposability | Start fast, stop cleanly | Survive a sudden kill too |
| 10 | Dev/prod parity | Keep environments alike | Managed services reopen the gap |
| 11 | Logs | Stream to stdout | Metrics and traces added (chapter 8) |
| 12 | Admin processes | One-off tasks from the same release | Database migrations |

## 11.10 The factors that need explaining

**Codebase (1).** A deploy is "this repository at this commit, with this config". Code shared by two apps belongs in a library.

**Dependencies (2).** The machine may hold another version, so isolate with a virtual environment, or a container, which fixes system tools too.

**Config (3).** The test: could you open-source the code right now without leaking a credential? Set each variable on its own, not in groups such as "staging mode". Environment variables can leak through child processes and crash reports.

**Backing services (4).** The **resource handle** is the address: `postgres://user:pass@host:5432/tasker` holds scheme, credentials, host, port and database name.

**Build, release, run (5).** Build + config = release. Each release has an ID and is **immutable**, so if release 102 fails you run 101 again and debug later.

**Processes (6).** Any request may reach any process, so sessions and files go to Redis, a database or object storage; local disk is only scratch space. **Sticky sessions** break this: when an instance dies, its users are logged out. Test: can you kill any process without a user losing data?

**Port binding (7).** Older apps lived inside Apache or Tomcat. Now the app listens on a port, so it can also be a backing service for another app.

**Concurrency (8).** Use process types (`web`, `worker`, `scheduler`), listed in a **Procfile** or as Deployments. Each type scales alone, so you do not pay for idle copies. Run in the foreground; the platform restarts you.

**Disposability (9).** Every deploy stops and starts processes. A one-by-one deploy of 10 takes 10 minutes with a 60-second boot, but 20 seconds with a 2-second boot. Workers return their job to the queue, so jobs must be idempotent (chapter 7). Memory kills and hardware failures give no warning: this is **crash-only design**. Graceful shutdown is in chapter 8.

**Parity (10).** Close three gaps: **time**, **people** and **tools**. SQLite's `LIKE` ignores case for ASCII by default, Postgres's does not, so a search can change silently in production. Use the same database everywhere. DynamoDB can only be emulated locally; accept that when the benefit is large.

**Logs (11).** The app writes each event, unbuffered, to **standard output** and does nothing else: no log files, no rotation. The platform captures the stream and sends it to a terminal, a file or a log system.

**Admin (12).** A data fix is a reviewed script, not a query typed on the live server.

## 11.11 DevOps and the DORA metrics

:::tip[In simple words]
Make releasing so small and boring that nobody fears it.
:::

:::note[Technical definition]
**DevOps** merges development and operations: everything from a commit to a running, monitored service.
:::

Developers wanted to ship and operations wanted zero downtime. DevOps answers both with infrastructure as code, everything in Git, one-command builds and deploys, **feature flags** and shared logs and alerts.

| DORA metric | Asks | Top group, 2024 |
|---|---|---|
| Change lead time | Commit to live? | Under a day |
| Deployment frequency | How often? | On demand |
| Change failure rate | Share that cause a failure? | About 5% |
| Failed deployment recovery time | How fast to recover? | Under an hour |

Speed and stability usually go **together**: when one small change breaks something, the cause is obvious.

## 11.12 CI and the pipeline

:::tip[In simple words]
Everyone adds their work to the shared copy daily, and a robot checks it.
:::

:::note[Technical definition]
**Continuous integration** means merging to one shared branch at least daily, with automatic build and tests. **Continuous delivery** keeps every passing change ready to release. **Continuous deployment** releases it automatically.
:::

- **Trunk-based development** (one main branch, side branches that live a day or two) suits web backends. **Git-flow** (develop, release and hotfix branches) suits installed software with several live versions.
- **Feature flags** let unfinished work merge while switched off.
- A **build** turns source into an **artifact** with pinned versions and the commit hash stamped inside.
- The **pipeline** runs cheap checks first and stops at the first failure.

In **GitHub Actions** an **event** starts a **workflow** (YAML in `.github/workflows`) of **jobs**; each job runs its **steps** on a fresh **runner**. A job with `needs: test` is skipped if `test` fails.

For cloud access prefer **OIDC** over a stored key: GitHub signs a token naming the repository and branch, and the cloud returns short-lived credentials.

**Versions:** libraries use **semantic versioning**, major (breaking), minor (feature), patch (fix). A deployed service uses the **commit hash**, shown by its health endpoint.

## 11.13 Containers in brief

:::tip[In simple words]
A virtual machine is a separate house. A container is a locked room in a shared house.
:::

:::note[Technical definition]
A **container** is an ordinary process on the host's kernel, isolated by **namespaces** (what it sees), **cgroups** (how much it may use) and a **layered file system** (its files). A VM has its own kernel.
:::

Namespaces cover process IDs, mounts, network, host name, IPC, users, cgroups and time. The calls `clone`, `unshare` and `setns` manage them, so a toy container needs only a few lines of Go. Passing `memory.max` gets a process **OOMKilled**.

An **image** is read-only layers, a config and a **manifest**, all named by SHA-256 hash; containers share layers and add one writable layer, which is lost when the container is removed. A **registry** stores images, and only missing layers travel. `docker run` goes through `dockerd`, `containerd` and `runc`. The **OCI** standard lets the same image run without Docker.

In a Dockerfile, copy the dependency file and install **before** copying the source, so that layer stays cached. A **multi-stage build** compiles in one stage and copies only the binary into a tiny final image. A good image is **small**, runs **one process**, is **non-root**, **pinned** and **scanned** (Trivy). **Buildpacks**, Nixpacks and Railpack build images without a Dockerfile.

## 11.14 From one server to Kubernetes

:::tip[In simple words]
Do not buy a lorry to carry one box.
:::

:::note[Technical definition]
An **orchestrator** decides where containers run, replaces failed ones, scales them and rolls out versions, always moving the actual state towards the **desired state**.
:::

1. **One machine.** **systemd** restarts the service, logs go to the journal, and a **reverse proxy** such as Caddy handles HTTPS. Let's Encrypt issues certificates over **ACME**: you answer a challenge to prove you own the domain. Lifetimes are shrinking from 90 days, so automate renewal.
2. **Several machines.** **Kamal** connects over SSH, starts the new container, waits for its health check, switches traffic and stops the old one. Kamal replaces **containers**. **Immutable servers** take the idea further: a server is replaced, never patched.
3. **Kubernetes**, when you truly need it. A control plane decides; a **kubelet** on every node runs the Pods.

| Object | Job |
|---|---|
| Pod | One or more containers with one IP, selected by **labels** |
| ReplicaSet, Deployment | Keep N Pods; roll out and roll back versions |
| Service | Stable name and IP in front of Pods |
| Ingress, Gateway API | Host and path routing; prefer Gateway API for new work |
| ConfigMap, Secret | Settings; a Secret is only base64 by default |
| Requests, limits | Reserved amount, hard ceiling |
| HPA | Adds Pods when average CPU passes a target |

**Readiness** failing stops traffic to the Pod. **Liveness** failing restarts the container. **Startup** protects slow boots.

**Trap:** Never query the database in a liveness probe: a slow database would restart healthy Pods.

## 11.15 Releasing safely

:::tip[In simple words]
Taste one spoonful before eating the whole pot.
:::

:::note[Technical definition]
A **deployment strategy** decides how traffic moves from the old version to the new one.
:::

| Strategy | How | Downtime | Rollback |
|---|---|---|---|
| Recreate | Stop old, start new | Yes | Redeploy |
| Rolling | Replace a few at a time | No | Step by step |
| Blue-green | Two full environments, switch the router | No | Instant; about double cost |
| Canary | Send 10%, compare errors and latency, widen | No | Route back |

Kubernetes rolls by default with 25% surge and 25% unavailable. For 3 replicas that means 1 extra and 0 missing, so a broken image only stalls the rollout. **Progressive delivery** automates canaries.

:::caution[Good to know]{icon="add-document"}
Old and new versions overlap, so change schemas by **expand, then contract**: add the column, deploy code that works both ways, remove the old column later.
:::

**GitOps:** Git holds the desired state, and an agent in the cluster (Argo CD, Flux) pulls it and keeps reality matching. The pipeline never needs cluster credentials.

**Environments** run the same image with different config. A **preview environment** lives as long as its pull request. **Promotion** moves one artifact from staging to production.

## 11.16 Infrastructure as code

:::tip[In simple words]
Write the setup down so precisely that a program can rebuild it.
:::

:::note[Technical definition]
**IaC** describes machines, networks and permissions in versioned files that a tool applies.
:::

Tools: Terraform or OpenTofu (provisioning), Ansible (configuration management), Packer (machine images).

`terraform plan` shows the changes and `apply` makes them. The **state file** maps each block to a real resource. Lose it and Terraform plans to create everything again. It holds secrets, so use a remote, encrypted store **with locking**, never Git. **Drift** is a manual change to a managed resource; the next `apply` reverts it.

## 11.17 Running it: SLOs and incidents

:::tip[In simple words]
The thermometer reading, the temperature you aim for, and the promise with a refund.
:::

:::note[Technical definition]
An **SLI** measures something users feel. An **SLO** is a target for it over a window. An **SLA** is a contract with a penalty.
:::

| Availability | Allowed downtime in 30 days | In a year |
|---|---|---|
| 99% | 7.2 hours | 3.65 days |
| 99.9% | 43 minutes | 8.8 hours |
| 99.99% | 4.3 minutes | 53 minutes |

The allowed failure is the **error budget**. While some is left, ship; when it is spent, freeze releases and fix reliability.

- **On-call:** one engineer a week answers **pages**, with a backup.
- **Incident:** a **commander** coordinates, **responders** fix, a **communicator** updates the status page, and a document keeps the timeline. First **stop the damage** (roll back, flag off), then find the cause.
- **Blameless postmortem:** ask how the system allowed it, so people tell the truth. Cloudflare's November 2025 report names nobody.
- **Chaos engineering:** cause a small failure on purpose, such as killing a Pod, to check recovery.
- **Supply chain:** most of an image is other people's code. In 2024 **xz Utils** shipped a backdoor activated only from the release tarball. Pin by **digest** and scan.

The SQL and Go commands here were not run.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Backend from First Principles](https://www.youtube.com/watch?v=0Rwb4Xmlcwc) by Sriniously and [API Design and Architecture](https://www.youtube.com/watch?v=XvFmUE-36Kc) by Caleb Curry, with corrections and additions.

</div>
