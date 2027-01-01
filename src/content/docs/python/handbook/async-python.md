---
title: "Async Python"
description: "Async Python: a chapter of the Python handbook."
head: [{"tag":"title","content":"Async Python | Python notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"13. Async Python","order":14}
---

<nav class="doc-tabs" aria-label="Python documents" data-pagefind-ignore><a href="/python/handbook/" aria-current="true">Handbook</a><a href="/python/interview/">Interview</a><a href="/python/visual/">Visual guide</a><a href="/python/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python 3.13</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Python_Learning_Handbook.pdf">Handbook PDF</a></p>

**Course files:** `13_async_python/` (10 files), and the course board

**Outputs checked with:** Python 3.13 on Windows. The order of some lines can differ.

**Research date:** 2026-12-24

## 13.1 Why async

The course board's examples: fetch 10 web pages, read 20 files, send 100 HTTP requests. The time goes on **waiting**, so one thread can start the next job while the previous one waits.

| Term (board) | Meaning |
|---|---|
| `async def` | declares a **coroutine**, a function that can be paused |
| `await` | pauses this coroutine until the result is ready |
| `asyncio` | the built-in library |
| Event loop | the engine that runs and schedules coroutines |

### Syntax

```text
async def job():
    result = await something()

asyncio.run(job())
```

Calling `job()` alone runs nothing; it only creates a coroutine object.

**Course code:** [`13_async_python/01_async_one.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/13_async_python/01_async_one.py)

### Output

```text
Brwing chai...
Chai is ready
```

**Explanation.** `asyncio.run` starts the loop, runs the coroutine and closes the loop. ("Brwing" should be "Brewing".)

## 13.2 Blocking and non-blocking

| Blocking | Non-blocking |
|---|---|
| `time.sleep(2)` | `await asyncio.sleep(2)` |

**Course code:** [`13_async_python/02_async_two.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/13_async_python/02_async_two.py)

### Output

```text
Brewing Masala chai...
Brewing Green chai...
Brewing Ginger chai...
 Masala chai is ready...
 Green chai is ready...
 Ginger chai is ready...
```

**Explanation.** `gather` runs the three together: about 3 seconds, not 9. If you use the commented `time.sleep(3)` instead, the whole loop stops and it takes 9.

```python
import asyncio
import time

async def good():
    await asyncio.sleep(0.2)

async def bad():
    time.sleep(0.2)          # blocks everything

async def measure(job):
    start = time.perf_counter()
    await asyncio.gather(job(), job(), job())
    return time.perf_counter() - start

print(asyncio.run(measure(good)) < 0.4)
print(asyncio.run(measure(bad)) > 0.55)
```

```text
True
True
```

## 13.3 Concurrent HTTP requests

**Course code:** [`13_async_python/03_async_three.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/13_async_python/03_async_three.py)

**Explanation.** One `ClientSession` is shared, so connections are reused. The three 2-second requests run together. It was **not run** here: `aiohttp` is not installed and it calls an external site.

**Note.** `aiohttp` is missing from `01_virtual/requirements.txt`, as is Pydantic, used in Chapter 14.

## 13.4 Tasks, results, timeouts

```python
import asyncio

async def fetch(name, delay):
    await asyncio.sleep(delay)
    return name

async def main():
    print(await asyncio.gather(fetch("slow", 0.2), fetch("fast", 0.1)))

    async with asyncio.TaskGroup() as group:
        first = group.create_task(fetch("a", 0.1))
        second = group.create_task(fetch("b", 0.1))
    print(first.result(), second.result())

    try:
        async with asyncio.timeout(0.1):
            await fetch("never", 5)
    except TimeoutError:
        print("timed out")

asyncio.run(main())
```

```text
['slow', 'fast']
a b
timed out
```

`gather` keeps the order you gave. `TaskGroup` (3.11) cancels the other tasks if one fails. Python 3.15 adds `TaskGroup.cancel`.

### Limit how many run at once

```python
import asyncio

async def main():
    limit = asyncio.Semaphore(2)
    running = peak = 0

    async def job():
        nonlocal running, peak
        async with limit:
            running += 1
            peak = max(peak, running)
            await asyncio.sleep(0.05)
            running -= 1

    await asyncio.gather(*(job() for _ in range(6)))
    print("peak:", peak)

asyncio.run(main())
```

```text
peak: 2
```

## 13.5 Using blocking or CPU-heavy code from async

**Course code:** [`13_async_python/04_thread_async.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/13_async_python/04_thread_async.py)

### Output

```text
Checking Masala chai in store...
Masala chai stock: 42
```

**Explanation.** `run_in_executor` runs the blocking function in a thread and lets the loop continue. Shorter form: `await asyncio.to_thread(check_stock, "Masala chai")`.

**Course code:** [`13_async_python/05_process_async.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/13_async_python/05_process_async.py)

### Output

```text
🔒 4321_drac_tiderc
```

**Explanation.** A process pool gives CPU work its own interpreter.

**⚠️** Reversing a string is **not encryption**. Never treat it as protection for card numbers.

## 13.6 Daemon and background threads

A **daemon** thread is stopped abruptly when the program ends.

**Course code:** [`13_async_python/06_bgworker.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/13_async_python/06_bgworker.py)

### Output

```text
Logging the system health 🕰️
Logging the system health 🕰️
Logging the system health 🕰️
🎁 order fetched
```

**Course code:** [`13_async_python/07_daemon.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/13_async_python/07_daemon.py)

### Output

```text
Monitoring tea temperature...
Main program done
```

**Explanation.** The daemon may print once or not finish its line before the program exits.

**Course code:** [`13_async_python/08_non_daemon.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/13_async_python/08_non_daemon.py)

**Explanation.** Without `daemon=True`, Python waits for the thread, which loops for ever: it prints "Monitoring tea temperature..." every 2 seconds until you press `Ctrl+C`.

**Important:** daemons skip cleanup. For real work, signal the thread with a `threading.Event` and `join` it.

## 13.7 Race conditions

**Course code:** [`13_async_python/09_race_condition.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/13_async_python/09_race_condition.py)

### Output

```text
Chai stock:  200000
```

**Explanation.** Two threads update `chai_stock` without a lock. Updates **can** be lost. A correct-looking result, as above, does not prove safety; it depends on the Python version and timing. Fix with `with lock:` (Chapter 12).

Async code can race too, across an `await`:

```python
import asyncio

stock = 1
sold = []

async def buy(name):
    global stock
    if stock > 0:
        await asyncio.sleep(0)      # e.g. payment call
        stock -= 1
        sold.append(name)

async def main():
    await asyncio.gather(buy("Asha"), buy("Ravi"))
    print(sold, stock)

asyncio.run(main())
```

```text
['Asha', 'Ravi'] -1
```

Use `async with asyncio.Lock():` around the check and the update, or let the database enforce it.

## 13.8 Deadlock

**Course code:** [`13_async_python/10_deadlock.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/13_async_python/10_deadlock.py)

### Output

```text
Task 1 acquired lock a
Task 1 acquired lock b
Task 2 acquired lock b
Task 2 acquired lock a
```

**Explanation.** A **deadlock** happens when each thread holds one lock and waits for the other. `task1` takes a then b; `task2` takes b then a. It often **appears to work**, because the first thread finishes before the second starts, but it can freeze at any time.

### Fix: always take locks in the same order.

```python
import threading

lock_a, lock_b = threading.Lock(), threading.Lock()
done = []

def task(name):
    with lock_a, lock_b:
        done.append(name)

threads = [threading.Thread(target=task, args=(n,)) for n in ("one", "two")]
for t in threads:
    t.start()
for t in threads:
    t.join()
print(len(done))
```

```text
2
```

## 13.9 Modern tools and alternatives

| Need | Option |
|---|---|
| HTTP client | `httpx` or `aiohttp` |
| PostgreSQL | `asyncpg`, or SQLAlchemy's async API |
| Faster event loop on Linux and macOS | `uvloop` |
| Structured concurrency across libraries | AnyIO, Trio |
| Testing | `pytest-asyncio` or AnyIO's plugin |
| Find blocking calls | `asyncio.run(main(), debug=True)` |

Learn `asyncio` first; add the others when a project needs them.

**Not relevant here:** packaging, migrations.

## 13.10 Real-world industry implementation

The code here is **illustrative**, written for these notes.

### A. Basic

```python
import asyncio

async def hello():
    return "namaste"

print(asyncio.run(hello()))
```

```text
namaste
```

### B. Practical: tolerate some failures

```python
import asyncio

async def check(n):
    if n == 2:
        raise ValueError("down")
    return "up"

async def main():
    results = await asyncio.gather(*(check(n) for n in (1, 2, 3)), return_exceptions=True)
    print([str(r) for r in results])

asyncio.run(main())
```

```text
['up', 'down', 'up']
```

### C. Production style: calling a model for many questions

```text
answers/
    src/answers/core.py
    tests/test_core.py
```

```python
# file: answers/src/answers/__init__.py
"""Concurrent answering."""
```

```python
# file: answers/src/answers/core.py
import asyncio
from collections.abc import Awaitable, Callable

async def answer_all(
    questions: list[str],
    ask: Callable[[str], Awaitable[str]],
    limit: int = 5,
    timeout: float = 30.0,
) -> list[str | None]:
    gate = asyncio.Semaphore(limit)

    async def one(question: str) -> str | None:
        async with gate:
            try:
                async with asyncio.timeout(timeout):
                    return await ask(question)
            except (TimeoutError, ConnectionError):
                return None

    return await asyncio.gather(*(one(q) for q in questions))
```

```python
# file: answers/tests/test_core.py
import asyncio

from answers.core import answer_all

async def fake(question):
    if question == "slow":
        await asyncio.sleep(1)
    return question.upper()

def test_timeout_gives_none():
    result = asyncio.run(answer_all(["a", "slow", "b"], fake, timeout=0.05))
    assert result == ["A", None, "B"]
```

The test was run. No real model is called.

### D. Why it is written this way

| Choice | Problem it solves |
|---|---|
| Semaphore | Provider rate limits |
| Timeout per call | One slow call cannot hang the batch |
| Catching two error types | Real bugs still surface |
| `ask` passed in | Test without a provider |

**In FastAPI:** use `async def` with async libraries; use plain `def` for blocking ones, which FastAPI runs in a thread pool. A blocking call inside `async def` stalls every request. Keep a shared HTTP client for the application's lifetime.

**Real project to study:** [HTTPX](https://github.com/encode/httpx).

## 13.11 Practice questions with solutions

The folder has no set exercises, so these are **new**.

**Practice question 13.1:** Write a coroutine that counts down from 3, pausing between numbers.

### Solution

```python
import asyncio

async def countdown(n):
    for i in range(n, 0, -1):
        print(i)
        await asyncio.sleep(0.01)

asyncio.run(countdown(3))
```

```text
3
2
1
```

**Practice question 13.2:** Write code that handles the results of several tasks in the order they finish.

### Solution

```python
import asyncio

async def job(delay):
    await asyncio.sleep(delay)
    return delay

async def main():
    for done in asyncio.as_completed([job(0.2), job(0.1)]):
        print(await done)

asyncio.run(main())
```

```text
0.1
0.2
```

## 13.12 Interview preparation and FAQs

### Beginner

**Interview question 13.1:** What is a coroutine?

### Answer

A function declared with `async def` that can pause at `await`.

**Interview question 13.2:** What is the event loop?

### Answer

The scheduler that resumes coroutines when they are ready.

### Intermediate

**Interview question 13.3:** What is the difference between async code and threads?

### Answer

Async switches only at `await`, in one thread; threads can be switched at any time.

**Follow-up question:** Does async use several cores?

**Follow-up answer:** No.

**Interview question 13.4:** What is the difference between `asyncio.gather` and `asyncio.TaskGroup`?

### Answer

`TaskGroup` cancels siblings on failure; `gather` does not.

**Interview question 13.5:** What happens if you forget `await` when calling a coroutine?

### Answer

The coroutine never runs and Python warns "was never awaited".

### Advanced

**Interview question 13.6:** How does cancelling an asyncio task work?

### Answer

`CancelledError` is raised at the next `await`; clean up and re-raise it.

**Interview question 13.7:** Why should you keep a reference to a task made with `create_task`?

### Answer

The loop holds only a weak reference.

### Scenario-based

**Interview question 13.8:** Under load, every endpoint of an async service becomes slow. What do you look for?

### Answer

Look for blocking calls inside `async def`: sync database drivers, `requests`, `time.sleep`.

**Interview question 13.9:** How would you process a hundred thousand URLs with asyncio?

### Answer

Use a fixed number of workers reading from an `asyncio.Queue`, not a hundred thousand tasks.

### Tricky

**Interview question 13.10:** What does the following code print, and why?

```python
import asyncio

async def f():
    return 1

coroutine = f()
print(type(coroutine).__name__)
coroutine.close()
```

### Answer

```text
coroutine
```

**FAQ 13.1:** Is async faster?

**Answer:** It improves waiting time with many operations. It does not speed up calculation.

## 13.13 Common mistakes, best practices and revision

| Mistake | Do this instead |
|---|---|
| `time.sleep` in async code | `asyncio.sleep` |
| Forgetting `await` | Await or create a task |
| Unlimited concurrency | Semaphore |
| No timeout | `asyncio.timeout` |
| Locks in different orders | One fixed order |

**Revision:** `async def`, `await`, event loop; `gather` or `TaskGroup` to run together; executors for blocking work; lock shared state.

## References

- [asyncio](https://docs.python.org/3/library/asyncio.html)
- [Tasks, TaskGroup and timeouts](https://docs.python.org/3/library/asyncio-task.html)
- [Developing with asyncio](https://docs.python.org/3/library/asyncio-dev.html)
- [FastAPI: concurrency and async](https://fastapi.tiangolo.com/async/)
- [What's new in Python 3.15](https://docs.python.org/3.15/whatsnew/3.15.html)

The 3.15 page was checked today; the other links are standard pages that were not re-read.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Python course code](https://github.com/hiteshchoudhary/python-udemy) by Hitesh Choudhary, with corrections and additions.

</div>
