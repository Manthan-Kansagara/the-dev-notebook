---
title: "Background Processing and Queues"
description: "Background Processing and Queues: a chapter of the Generative AI handbook."
head: [{"tag":"title","content":"Background Processing and Queues | Generative AI notes"},{"tag":"style","content":"html:root{--hue:290}"}]
sidebar: {"label":"12. Background Processing and Queues","order":13}
---

<nav class="doc-tabs" aria-label="Generative AI documents" data-pagefind-ignore><a href="/generative-ai/handbook/" aria-current="true">Handbook</a><a href="/generative-ai/interview/">Interview</a><a href="/generative-ai/visual/">Visual guide</a><a href="/generative-ai/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Generative_AI_Learning_Handbook.pdf">Handbook PDF</a></p>

*Part IV: Production Engineering starts with this chapter.*

## 12.1 Learning objectives

- Explain why slow AI work belongs in a queue.
- Describe producer, queue, worker and result.
- Use RQ with retries and failure tracking.
- Prevent duplicate work and report job status honestly.
- Scale and protect the system.

## 12.2 Conceptual explanation

A model call can take many seconds, and indexing a large PDF can take minutes. If the web request waits, connections time out and a traffic spike overwhelms the server and hits provider limits.

**Analogy:** a restaurant gives you a token. You do not stand at the kitchen door; the kitchen works through orders, and you collect yours when ready.

| Part | Job |
|---|---|
| Producer | The API that adds a job |
| Queue / broker | Holds waiting jobs (Redis or Valkey) |
| Worker | Separate process that does the work |
| Result store | Keeps the answer or error for a time |

A queue does not make one job faster. It gives **quick responses, controlled load, retries and independent scaling**. **[Board]** The course board links queues with scaling and rate limiting.

## 12.3 Technical fundamentals

- **Synchronous:** wait for the answer. **Asynchronous job:** get an ID, fetch later.
- **Job states:** queued, started, finished, failed (and scheduled or deferred).
- **Retry:** `Retry(max=3, interval=[10, 30, 60])`. With an interval, run the worker with `--with-scheduler`.
- **TTL:** `result_ttl` (RQ default 500 seconds) sets how long results are kept; `failure_ttl` defaults to about a year.
- **Delivery:** a job can run more than once (a retry after a partial success). Make tasks **idempotent**: running twice has the same effect as once.
- **Failed job registry:** where jobs go after the last retry. Someone must look at it.

**Important for Windows:** RQ's standard worker needs `fork()`, which Windows does not have. Run real workers in Linux, WSL or a container.

<div class="figure-wrap"><img class="figure" src="/img/generative-ai/handbook-21.webp" width="1129" height="738" loading="lazy" decoding="async" alt="Figure 12.1: Queue flow"></div>

*Figure 12.1: Queue flow*

## 12.4 Code walkthrough

### 12.4.1 rag_queue [Repo] (Original)

[See the course code: rag_queue/queue/connection.py](https://github.com/piyushgarg-dev/genai-cohort-2.0/blob/main/rag_queue/queue/connection.py)

[See the course code: rag_queue/server.py](https://github.com/piyushgarg-dev/genai-cohort-2.0/blob/main/rag_queue/server.py)

`/chat` enqueues and returns a job ID. `/result/{job_id}` fetches the job and returns its value.

[See the course code: rag_queue/queue/worker.py](https://github.com/piyushgarg-dev/genai-cohort-2.0/blob/main/rag_queue/queue/worker.py)

The worker connects to an existing Qdrant collection (built by `05-rag-1`), retrieves chunks and asks the model. `worker.sh` loads `.env` and starts `rq worker --with-scheduler`.

| Finding | Effect |
|---|---|
| Unknown `job_id` | `job` is `None`, so **HTTP 500**. Checked |
| Pending and failed jobs | Both look like `{"result": null}` with HTTP 200. Pending case checked |
| `load_dotenv()` comes after `from .server import app` | The OpenAI client is created during import, before the key is loaded: import fails unless the variable is already set. Checked |
| No authentication, `host="0.0.0.0"` | Anyone on the network can spend your API budget |
| No input length limit, retry or timeout | Errors are lost; huge inputs cost money |
| `print` of questions and answers | User data in logs |
| `gpt-4.1` | Shut down on 14 January 2027 |

The behaviour was checked by running your unmodified `server.py` with a fake Redis and a stub worker:

```text
POST /chat: queued
pending job: 200 {'result': None}
unknown job: 500
```

**Corrected** result endpoint (**reviewed, not executed** in this file; the same logic is tested as `status()` below):

```python
from fastapi import HTTPException

@app.get("/result/{job_id}")
def get_result(job_id: str):
    job = queue.fetch_job(job_id)
    if job is None:
        raise HTTPException(404, "unknown job")
    state = job.get_status().value
    if state == "finished":
        return {"status": state, "result": job.return_value()}
    return {"status": state}
```

In production, also check that the job belongs to the caller.

## 12.5 Practical examples

my `queues` practice folder (**New, executed**). `fakeredis` replaces the server and a no-fork worker runs inside the script, so it works on Windows.

### 12.5.1 Basic: the work, in its own module

```python
"""Chapter 12 work functions. RQ workers import them, so they cannot live in the script you run."""

# ---- 1. the work
ATTEMPTS = {"count": 0}

def answer(question):
    return f"answer to: {question}"

def flaky_answer(question):
    ATTEMPTS["count"] += 1
    if ATTEMPTS["count"] < 3:
        raise ConnectionError("model API unavailable")
    return f"answer to: {question}"

def always_fails():
    raise ValueError("bad document")
```

Workers import task functions by name, so RQ refuses functions defined in the script you run directly.

### 12.5.2 Intermediate: submit once

```python
# ---- 2. submit once
def submit(user_id, question, func=answer):
    job_id = hashlib.sha256(f"{user_id}|{question}".encode()).hexdigest()[:24]
    try:
        return Job.fetch(job_id, connection=redis).id, False     # already known
    except NoSuchJobError:
        queue.enqueue(func, question, job_id=job_id, retry=Retry(max=3), result_ttl=3600)
        return job_id, True
```

### 12.5.3 Production-oriented: honest status

```python
# ---- 3. report status honestly
def status(job_id):
    try:
        job = Job.fetch(job_id, connection=redis)
    except NoSuchJobError:
        return {"status": "not_found"}
    state = job.get_status().value
    if state == "finished":
        return {"status": state, "result": job.return_value()}
    return {"status": state}

def work():
    InProcessWorker([queue], connection=redis).work(burst=True, logging_level="CRITICAL")

if __name__ == "__main__":
    first = submit("u1", "What is RAG?")
    again = submit("u1", "What is RAG?")
    print("submitted:", first[1], "| duplicate created:", again[1])
    print("before worker:", status(first[0]))
    work()
    print("after worker:", status(first[0]))
    flaky_id, _ = submit("u1", "flaky question", flaky_answer)
    work()
    print("flaky:", status(flaky_id), "after", ATTEMPTS["count"], "attempts")
    bad = queue.enqueue(always_fails, retry=Retry(max=2))
    work()
    print("permanent failure:", status(bad.id))
    print("failed registry holds it:", bad.id in FailedJobRegistry(queue=queue).get_job_ids())
    print("unknown id:", status("nope"))
```

### Real output

```text
submitted: True | duplicate created: False
before worker: {'status': 'queued'}
after worker: {'status': 'finished', 'result': 'answer to: What is RAG?'}
flaky: {'status': 'finished', 'result': 'answer to: flaky question'} after 3 attempts
permanent failure: {'status': 'failed'}
failed registry holds it: True
unknown id: {'status': 'not_found'}
```

The fetch-then-enqueue check can race if two requests arrive at the same instant. A real system needs an atomic step, such as a Redis `SET NX` lock or RQ's uniqueness option in recent versions.

Also note: **retry only temporary errors** where you can. `always_fails` was retried although it could never succeed.

## 12.6 Architecture and workflows

```text
client -> API (auth, limits) -> Redis queue -> workers (N copies) -> model, vector DB
client <- status or result <- API <- Redis
```

Instead of polling, you can push progress with server-sent events or a webhook.

**Scaling [Board]:** add workers when the queue grows, but never beyond what the model provider's rate limit allows. Use separate queues for urgent chat and slow indexing.

## 12.7 Modern tools and alternatives

| Tool | Notes |
|---|---|
| RQ | Simple, Redis or Valkey; the course repository |
| Celery | Feature-rich, several brokers |
| Dramatiq, arq | Smaller alternatives; arq is asyncio-based |
| Cloud queues (SQS, Pub/Sub) | Managed and durable |
| Temporal | Multi-step workflows that must survive failures |
| Kafka | Event streams at large scale |

FastAPI `BackgroundTasks` runs in the web process and is lost if it restarts; use it only for small, unimportant work.

## 12.8 Real-world industry use

A document service accepts uploads, returns at once, and indexes in the background.

- **Security:** authenticate, limit per user, keep Redis on a private network with a password. RQ job data is deserialised by workers, so write access to Redis can mean code execution.
- **Cost:** a retried job pays for the model again.
- **Monitoring:** queue length, oldest waiting job, failure rate, job duration.
- **Failure handling:** job timeout, limited retries with delay, a failed-job review.
- **Deployment:** graceful shutdown so running jobs finish; run workers as their own service.
- **Testing:** fake Redis for logic; a real Redis integration test before release.

## 12.9 Common mistakes and best practices

| Mistake | Best practice |
|---|---|
| Waiting for the job inside the request | Return the ID |
| `null` for every non-finished case | Explicit status, 404 for unknown |
| Assuming exactly-once execution | Idempotent tasks |
| Unlimited retries | Small maximum with backoff |
| Passing large files in the job | Store the file; pass its ID |

## 12.10 Interview preparation

**Q12.1 · Interview (beginner):** Why would you put slow AI work on a queue?

To answer quickly and process slow work separately.

**Q12.2 · Interview (intermediate):** What is idempotency?

Repeating an operation does not change the result.

**Q12.3 · Interview (intermediate):** What happens to a job when its retries are exhausted?

The job is marked failed and kept for inspection.

**Q12.4 · Interview (advanced):** How do you apply backpressure to a job queue?

Cap queue length and per-user jobs, return 429.

**Q12.5 · Interview (advanced):** How do you respect a model provider's rate limits when many workers are running?

A shared rate limiter and bounded concurrency.

**Q12.6 · Interview (scenario):** A job queue grows all afternoon. How would you diagnose and fix it?

Compare arrival rate with processing rate, check provider throttling and slow jobs, then add workers, shed low-priority work, or reduce tokens.

## 12.11 FAQs

**Q12.7 · FAQ:** Should I use Redis or Valkey?

Valkey is a fork of Redis that works with the same clients for this use. Your compose file uses Valkey.

**Q12.8 · FAQ:** Can I run an RQ worker on Windows?

Not the standard RQ worker; use WSL or a container.

**Q12.9 · FAQ:** Do queues replace async code?

No. Async handles many waiting connections; queues move work to another process.

## 12.12 Practice exercises

**P12.1 · Practice:** Add a queue named `indexing` whose jobs have a 10-minute timeout.

**P12.2 · Practice:** Refuse a new job when 100 jobs are already waiting.

**P12.3 · Practice: Debugging:** job results disappear after a few minutes. Why?

**P12.4 · Practice: Code correction:** how would you make a payment job safe to retry when it has no idempotency key?

**P12.5 · Practice:** Your browser client needs to show the progress of a background job. What would you use?

### 12.12.1 Solutions (New, reviewed but not executed)

*Numbers below refer to the practice questions above: 3 means P12.3.*

```python
# 1
indexing = Queue("indexing", connection=redis)
indexing.enqueue(index_pdf, pdf_id, job_timeout=600)
# 2
if len(queue) >= 100:
    raise HTTPException(429, "busy, try later")
# 4: record the key before acting
if not redis.set(f"paid:{order_id}", 1, nx=True):
    return "already processed"
```

**P12.3.** `result_ttl` expired (default 500 seconds). **P12.5.** Server-sent events fed by progress the worker writes to Redis. Note for 4: if the payment then fails, release the key, and prefer the payment provider's own idempotency key.

## 12.13 Chapter summary

- Queues separate fast requests from slow work.
- Give explicit status, retry carefully, and make tasks safe to repeat.
- Your `rag_queue` works as a demo but needs status handling, key loading, authentication and limits.

## 12.14 References

- https://python-rq.org/docs/
- https://python-rq.org/docs/exceptions/

## 12.15 Verification report

| Item | Status |
|---|---|
| `jobs.py` and `tasks.py` | **Executed and verified** with fakeredis |
| Original `server.py` behaviour | **Partially executed** (fake Redis, stub worker) |
| `worker.py`, `worker.sh`, real Redis and worker processes | **Environment-dependent; not executed** |
| Corrected endpoint, exercise solutions | **Reviewed but not executed** |
| Other queue tools, Valkey note | **General knowledge; not verified this run** |

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [GenAI Cohort 2.0 course code](https://github.com/piyushgarg-dev/genai-cohort-2.0) by Piyush Garg, with corrections and additions.

</div>
