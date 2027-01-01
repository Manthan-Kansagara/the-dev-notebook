---
title: "Background Jobs, Caching and Scaling"
description: "Background Jobs, Caching and Scaling: a chapter of the FastAPI handbook."
head: [{"tag":"title","content":"Background Jobs, Caching and Scaling | FastAPI notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"18. Background Jobs, Caching and Scaling","order":19}
---

<nav class="doc-tabs" aria-label="FastAPI documents" data-pagefind-ignore><a href="/fastapi/handbook/" aria-current="true">Handbook</a><a href="/fastapi/interview/">Interview</a><a href="/fastapi/visual/">Visual guide</a><a href="/fastapi/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>FastAPI 0.168 and Pydantic 2.14</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/FastAPI_Learning_Handbook.pdf">Handbook PDF</a></p>

> Research date: 24 December 2026. Executed with FastAPI 0.168.4; job queue on SQLite and PostgreSQL 18.6; cache and rate limit on **fakeredis** in the tests, and also against a real Redis 7.4 server in a container. The course slides and repository do not cover this topic.

## 18.1 Learning objectives

- Choose between in-request work, background tasks and a job queue.
- Make jobs safe to retry.
- Cache correctly.
- Scale an API and find the bottleneck.

## 18.2 Concepts

### 18.2.1 Where should work run?

| Option | Survives a restart | Retries | Use for |
|---|---|---|---|
| In the request | n/a | Client | Fast work the caller needs |
| `BackgroundTasks` | No | No | Small, losable follow-ups |
| Job queue with workers | Yes | Yes | Anything important or slow |
| Scheduler | Depends | Depends | Periodic work |

`BackgroundTasks` runs after the response **inside the same process**. If it restarts, the task is gone.

For long work answer **202 Accepted** with a job id and a status URL.

### 18.2.2 Delivery and idempotency

Most queues deliver **at least once**: a job can run twice if a worker dies after doing the work and before recording it. Make the effect **idempotent**: a unique key, or check before acting. "Exactly once" is rarely available end to end.

Retry with **exponential back-off** and a limit; keep failed jobs (**dead letter**) for inspection. A worker that dies leaves a job `running`, so reclaim jobs whose lease has expired.

### 18.2.3 Caching

```text
cache-aside: read cache -> miss -> load from database -> store with expiry
write:       update database -> delete the cached key
```

| Problem | Meaning | Defence |
|---|---|---|
| Staleness | Cache differs from source | Expiry and invalidation |
| Stampede | Many misses at once | One loader with a lock |
| Leak between users | Key omits user or tenant | Put identity in the key |

Also use HTTP caching (`Cache-Control`, `ETag`) for responses clients may reuse.

### 18.2.4 Scaling

| Step | Helps |
|---|---|
| Measure | Find the real limit first |
| Fix queries and indexes | Usually the largest gain |
| More workers or instances | CPU and concurrency |
| Cache | Repeated reads |
| Queue | Spikes and slow work |
| Read replicas | Read load |

To run several instances, keep the application **stateless**: sessions, rate limits, caches, files and socket rooms go to shared stores. Apply **back-pressure**: bound queues and concurrency, and reject with 429 or 503 rather than collapsing. Every outbound call needs a timeout.

## 18.3 Syntax

```python
tasks.add_task(function, argument)                 # BackgroundTasks
r.set(key, value, ex=60)                           # expiry
r.set(lock, "1", nx=True, ex=10)                   # lock
select(Job).with_for_update(skip_locked=True)      # claim a job
```

> **Not run:** syntax summary only.

## 18.4 Repository code walkthrough

The course repository does all work inside the request. That is right for a Todo app. Two things would matter under load:

- `async def` routes call a synchronous database, blocking the event loop (chapter 2).
- `GET /` and the admin listing return **every** row, with no pagination.

No queue or cache is needed until measurement says so.

## 18.5 Practical implementation

### 18.5.1 Cache and shared rate limit

*Production-oriented example* · Executed with fakeredis and Redis 7.4

```python title="cache.py"
"""Cache-aside with expiry, invalidation and stampede protection."""
import json
import time
from collections.abc import Callable

import redis

class Cache:
    def __init__(self, client: redis.Redis, ttl: int = 60):
        self.r, self.ttl = client, ttl

    def get_or_load(self, key: str, load: Callable[[], dict]) -> dict:
        if (hit := self.r.get(key)) is not None:
            return json.loads(hit)
        lock = f"lock:{key}"
        if self.r.set(lock, "1", nx=True, ex=10):        # one loader only
            try:
                value = load()
                self.r.set(key, json.dumps(value), ex=self.ttl)
                return value
            finally:
                self.r.delete(lock)
        for _ in range(50):                               # others wait briefly
            time.sleep(0.02)
            if (hit := self.r.get(key)) is not None:
                return json.loads(hit)
        return load()

    def invalidate(self, key: str) -> None:
        self.r.delete(key)

def allow(r: redis.Redis, client_id: str, limit: int, window: int) -> bool:
    """Fixed-window rate limit shared by all processes."""
    key = f"rate:{client_id}:{int(time.time() // window)}"
    with r.pipeline() as pipe:                            # sent as one transaction
        count, _ = pipe.incr(key).expire(key, window).execute()
    return count <= limit
```

> No output of its own: this file is used by other files in this chapter and is exercised by their tests.

The test started 10 threads on an empty cache and the loader ran **once**. This lock is simple: if loading takes more than 10 seconds it expires, and deleting it could remove another holder's lock. Store a unique token and compare it when releasing for stricter needs.

### 18.5.2 A durable queue

*Production-oriented example* · Executed and verified

```python title="jobs.py"
"""A durable job queue in a database table: claim, retry, give up."""
from datetime import datetime, timedelta, timezone

from sqlalchemy import String, select
from sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column

MAX_ATTEMPTS = 3

def now() -> datetime:
    return datetime.now(timezone.utc)

class Base(DeclarativeBase):
    pass

class Job(Base):
    __tablename__ = "jobs"
    id: Mapped[int] = mapped_column(primary_key=True)
    key: Mapped[str] = mapped_column(String(100), unique=True)   # idempotency
    payload: Mapped[str]
    status: Mapped[str] = mapped_column(default="queued", index=True)
    attempts: Mapped[int] = mapped_column(default=0)
    run_after: Mapped[datetime] = mapped_column(default=now)
    error: Mapped[str | None]

def claim(db: Session) -> Job | None:
    job = db.scalar(select(Job)
                    .where(Job.status == "queued", Job.run_after <= now())
                    .order_by(Job.id).limit(1)
                    .with_for_update(skip_locked=True))
    if job:
        job.status, job.attempts = "running", job.attempts + 1
    db.commit()                                  # release the lock quickly
    return job

def work_one(db: Session, handler) -> bool:
    job = claim(db)
    if job is None:
        return False
    try:
        handler(job.payload)
        job.status, job.error = "done", None
    except Exception as error:
        job.error = str(error)[:200]
        if job.attempts >= MAX_ATTEMPTS:
            job.status = "failed"                # dead letter: needs a person
        else:
            job.status = "queued"
            job.run_after = now() + timedelta(seconds=2 ** job.attempts)
    db.commit()
    return True
```

> No output of its own: this file is used by other files in this chapter and is exercised by their tests.

```python title="api.py"
"""Accept work, answer 202, let a worker do it."""
from typing import Annotated

from fastapi import BackgroundTasks, Depends, FastAPI, Header, Response
from sqlalchemy import create_engine, select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session
from sqlalchemy.pool import StaticPool

from jobs import Base, Job

engine = create_engine("sqlite://", poolclass=StaticPool,
                       connect_args={"check_same_thread": False})
Base.metadata.create_all(engine)
app = FastAPI()
audit: list[str] = []

def get_db():
    with Session(engine) as db:
        yield db

@app.post("/reports", status_code=202)
def request_report(name: str, idempotency_key: Annotated[str, Header()],
                   response: Response, tasks: BackgroundTasks,
                   db: Annotated[Session, Depends(get_db)]):
    job = Job(key=idempotency_key, payload=name)
    db.add(job)
    try:
        db.commit()
        tasks.add_task(audit.append, f"queued {job.id}")   # small, may be lost
    except IntegrityError:
        db.rollback()
        job = db.scalar(select(Job).where(Job.key == idempotency_key))
    response.headers["Location"] = f"/jobs/{job.id}"
    return {"job_id": job.id, "status": job.status}

@app.get("/jobs/{job_id}")
def job_status(job_id: int, db: Annotated[Session, Depends(get_db)]):
    job = db.get(Job, job_id)
    return {"status": job.status, "attempts": job.attempts}
```

### Real requests sent to this file by the tests with TestClient (24 December 2026)

```text
POST /reports?name=sales  ->  202
    {"job_id":1,"status":"queued"}
GET /jobs/1  ->  200
    {"status":"failed","attempts":3}
```

```python title="test_chapter.py"
import threading
import time

import fakeredis
from fastapi.testclient import TestClient
from sqlalchemy.orm import Session

import api
from cache import Cache, allow
from jobs import Job, now, work_one

def test_cache_and_stampede():
    cache, calls = Cache(fakeredis.FakeRedis()), []

    def load():
        calls.append(1)
        time.sleep(0.1)
        return {"v": 1}

    threads = [threading.Thread(target=cache.get_or_load, args=("k", load)) for _ in range(10)]
    for t in threads:
        t.start()
    for t in threads:
        t.join()
    assert len(calls) == 1
    cache.invalidate("k")
    cache.get_or_load("k", load)
    assert len(calls) == 2

def test_rate_limit():
    r = fakeredis.FakeRedis()
    assert [allow(r, "a", 3, 60) for _ in range(5)] == [True] * 3 + [False] * 2

def test_jobs():
    c = TestClient(api.app)
    head = {"Idempotency-Key": "k1"}
    first = c.post("/reports?name=sales", headers=head)
    again = c.post("/reports?name=sales", headers=head)
    assert first.status_code == 202 and first.json()["job_id"] == again.json()["job_id"]
    assert api.audit == ["queued 1"]

    def broken(payload):
        raise RuntimeError("smtp down")

    with Session(api.engine) as db:
        for _ in range(3):
            assert work_one(db, broken)
            db.get(Job, 1).run_after = now()          # skip the back-off in the test
            db.commit()
        assert not work_one(db, broken)
    assert c.get("/jobs/1").json() == {"status": "failed", "attempts": 3}
```

### Real output (pytest -v, run on 24 December 2026; whole chapter: 3 passed in 2.47s)

```text
test_chapter.py::test_cache_and_stampede PASSED
test_chapter.py::test_rate_limit PASSED
test_chapter.py::test_jobs PASSED
```

On PostgreSQL, 4 workers processed 200 jobs: **200 runs, 200 distinct**. This queue has no lease reclaim or heartbeat; add them, or use a queue library. The job is committed before the response, so it cannot be lost between them.

## 18.6 Internal working

A worker polls (or is notified), claims a job atomically, commits, works, records the result. Redis executes each command atomically on one thread; `MULTI` groups commands.

## 18.7 Common mistakes and best practices

| Mistake | Better |
|---|---|
| Important work in `BackgroundTasks` | Queue |
| Non-idempotent jobs with retries | Idempotency key |
| Passing ORM objects to a job | Pass ids |
| Cache with no expiry | TTL |
| Holding a transaction while working | Commit the claim first |
| Adding servers before measuring | Profile and load test |

## 18.8 Tools and alternatives

| Tool | Note |
|---|---|
| Celery | Mature, broker-based, many features; more setup |
| Dramatiq, RQ | Simpler task queues |
| ARQ | Async, Redis-based; check maintenance status |
| Temporal | Durable multi-step workflows |
| Cloud queues (SQS, Pub/Sub) | Managed |
| Redis or Valkey | Cache, limits, pub/sub |
| APScheduler, cron | Schedules; avoid running one per instance |

None was run.

## 18.9 Real-world engineering

- **Monitor:** queue depth, age of the oldest job, failure rate, cache hit ratio.
- **Deploy:** workers must finish or release jobs on shutdown.
- **Failure:** decide what happens when Redis is down; a cache should fail open, a payment limit perhaps not.
- **GenAI link:** document ingestion and embedding are queue jobs; limit concurrency to the provider's rate limit.

## 18.10 Interview questions

**Interview question 18.I1 (Beginner).** Why would you move work into a background job?

*Answer:* To answer quickly and process reliably.

**Interview question 18.I2 (Beginner).** What is the TTL of a cached value?

*Answer:* How long a cached value lives.

**Interview question 18.I3 (Intermediate).** What is the difference between FastAPI's BackgroundTasks and a task queue such as Celery?

*Answer:* In-process and losable versus durable and distributed.

**Interview question 18.I4 (Intermediate).** Why must jobs and retried requests be idempotent?

*Answer:* Jobs and requests are repeated.

**Interview question 18.I5 (Advanced).** What is a cache stampede?

*Answer:* Many simultaneous misses on one key.

**Interview question 18.I6 (Scenario).** The job queue keeps growing. What do you do?

*Answer:* Arrivals exceed processing: add workers, speed the job, limit intake.

**Interview question 18.I7 (Scenario).** After a cache was added, users see each other's data. Why?

*Answer:* The key lacks the user.

**Interview question 18.I8 (Confusing).** What is the difference between horizontal and vertical scaling?

*Answer:* More machines versus a bigger one.

**Interview question 18.I9 (Repository).** In the course repository, what would stop the Todo application from scaling?

*Answer:* A SQLite file and unbounded listings.

## 18.11 FAQs

**FAQ 18.F1.** Can a database table be used as a job queue?

*Answer:* For moderate volume, yes.

**FAQ 18.F2.** Can Redis be treated as a database?

*Answer:* It can persist, but do not assume the durability of your main store.

## 18.12 Practice exercises

**Practice question 18.P1 (Basic).** Which status code says that work has been accepted but not yet done?

**Practice question 18.P2 (Basic).** Propose a cache key for one user's todo list.

**Practice question 18.P3 (Debugging).** Some emails are sent twice by the worker. Why?

**Practice question 18.P4 (Code correction).** What is risky about tasks.add_task(charge_card, order), and what should you do instead?

**Practice question 18.P5 (Implementation).** Reclaim jobs that have been in the running state for more than 5 minutes.

**Practice question 18.P6 (Realistic task).** Plan how the Todo application would cope with 100 times more traffic.

## 18.13 Solutions

**Solution to practice question 18.P1.** 202.

**Solution to practice question 18.P2.** `todos:v1:user:42`

**Solution to practice question 18.P3.** A retry after a success that was not recorded.

**Solution to practice question 18.P4.** Put a payment job in a durable queue with an idempotency key.

**Solution to practice question 18.P5.** Add `claimed_at`; reset rows where it is older than 5 minutes, and increase attempts.

**Solution to practice question 18.P6.** Measure, paginate and index, PostgreSQL, several instances, shared stores, then caching.

These solutions were not run.

## 18.14 Chapter summary

- Lose-able work: background task. Important work: queue.
- Assume repeats.
- Cache with expiry, invalidation and identity in keys.
- Measure before scaling.

## 18.15 Verification report

| Item | Status |
|---|---|
| Cache, limit, job tests | 3 tests passed |
| Stampede lock and rate limit on real Redis 7.4 | Executed: 1 load, limit enforced |
| 4 workers, 200 jobs on PostgreSQL | Executed |
| Queue libraries, load test, solutions | Not run |

## 18.16 References

- [FastAPI: background tasks](https://fastapi.tiangolo.com/tutorial/background-tasks/)
- [redis-py](https://redis.readthedocs.io/)
- [Celery](https://docs.celeryq.dev/)
- [PostgreSQL: SELECT locking clause](https://www.postgresql.org/docs/current/sql-select.html)

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [FastAPI: The Complete Course](https://github.com/codingwithroby/fastapi-the-complete-course) by Eric Roby, with corrections and additions.

</div>
