---
title: "Threads and Multiprocessing"
description: "Threads and Multiprocessing: a chapter of the Python handbook."
head: [{"tag":"title","content":"Threads and Multiprocessing | Python notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"12. Threads and Multiprocessing","order":13}
---

<nav class="doc-tabs" aria-label="Python documents" data-pagefind-ignore><a href="/python/handbook/" aria-current="true">Handbook</a><a href="/python/interview/">Interview</a><a href="/python/visual/">Visual guide</a><a href="/python/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python 3.13</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Python_Learning_Handbook.pdf">Handbook PDF</a></p>

**Course files:** `12_threads_concurrency/` (12 files), and the course board

**Outputs checked with:** Python 3.13 on Windows. Times and the order of lines differ from run to run.

**Research date:** 2026-12-24

## 12.1 Concurrency and parallelism

**Concept.** The course board's two graphs:

| | Concurrency | Parallelism |
|---|---|---|
| Meaning | many tasks **in progress**, taking turns | many tasks **running at the same instant** |
| Board's tools | `threading.Thread`, `asyncio` | `multiprocessing.Process`, `ProcessPoolExecutor` |
| Good for | waiting (network, disk) | calculating (CPU) |

A **process** has its own memory and interpreter. A **thread** lives inside a process and shares its memory.

## 12.2 Threads

### Syntax

```text
t = threading.Thread(target=function, args=(a, b))
t.start()      begin
t.join()       wait for it to finish
```

**Course code:** [`12_threads_concurrency/01_threading.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/12_threads_concurrency/01_threading.py)

### Output

```text
Taking order for #1
Brewing chai for #1
Taking order for #2
Brewing chai for #2
Taking order for #3
Brewing chai for #3
All orders taken and chai brewed
```

**Explanation.** Both functions make progress together because `sleep` releases the processor. Run one after the other they would take 6 + 9 = 15 seconds; together about 9. (The `f` on the final string is not needed.)

**Course code:** [`12_threads_concurrency/05_thread_one.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/12_threads_concurrency/05_thread_one.py)

### Output

```text
Boiling milk...
Toasting bun...
Milk Boiled...
Done with bun toast...
Breakfast is ready in 3.00 seconds
```

**Explanation.** Total time is that of the **longest** task (about 3 seconds), not the sum.

**Course code:** [`12_threads_concurrency/06_thread_two.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/12_threads_concurrency/06_thread_two.py)

### Output

```text
Masala chai: brewing...
Ginger chai: brewing...
Masala chai: Ready.
Ginger chai: Ready.
```

**Explanation.** `args` is a tuple passed to the target.

**Course code:** [`12_threads_concurrency/07_thread_download.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/12_threads_concurrency/07_thread_download.py)

**Explanation.** One thread per download. It was **not run** for these notes because it calls an external site. `requests.get` has no timeout here, so a slow server can hang a thread for ever.

**Improved version with a pool** (the download is simulated):

```python
import time
from concurrent.futures import ThreadPoolExecutor

def download(name):
    time.sleep(0.2)          # real code: requests.get(url, timeout=10)
    return f"{name}: done"

with ThreadPoolExecutor(max_workers=5) as pool:
    for result in pool.map(download, ["jpeg", "png", "svg"]):
        print(result)
```

```text
jpeg: done
png: done
svg: done
```

A pool limits the number of threads, returns results in order and passes exceptions back to you. With a bare `Thread`, an exception is only printed and the main program carries on.

## 12.3 Processes

**Course code:** [`12_threads_concurrency/02_multiprocessing.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/12_threads_concurrency/02_multiprocessing.py)

### Output

```text
Start of Chai Maker #1 chai brewing
Start of Chai Maker #2 chai brewing
Start of Chai Maker #3 chai brewing
End of Chai Maker #1 chai brewing
End of Chai Maker #2 chai brewing
End of Chai Maker #3 chai brewing
All chai served
```

**Explanation.** Three processes each run `brew_chai`. The `if __name__ == "__main__":` guard is **required** on Windows and macOS: a new process imports your file, and without the guard it would start more processes.

## 12.4 The Global Interpreter Lock (GIL)

**Concept.** In the standard build of CPython only **one thread runs Python code at a time**. The course board says threads are "not effective" for this and shows a lock (**mutex**), with I/O-bound work (disk, web requests) as the good case.

**Course code:** [`12_threads_concurrency/03_gil_threading.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/12_threads_concurrency/03_gil_threading.py)

### Output

```text
Barista-1 started brewing...
Barista-2 started brewing...
Barista-1 finished brewing...
Barista-2 finished brewing...
total time taken: 4.81 seconds
```

**Course code:** [`12_threads_concurrency/04_gil_multiprocessing.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/12_threads_concurrency/04_gil_multiprocessing.py)

### Output

```text
Started the count process...
Started the count process...
Ended the count process...
Ended the count process...
Total time with multi-processing is 2.91 seconds
```

**Explanation.** Both count to 100 million twice. The threads take turns; the processes can use two cores, so they finish noticeably sooner (less than twice as fast, because starting processes costs time).

**Course code:** [`12_threads_concurrency/09_process_one.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/12_threads_concurrency/09_process_one.py)

### Output

```text
Crunching some numbers...
Crunching some numbers...
DONE ✅
DONE ✅
Time taken: 0.53 seconds
```

**Note.** Despite its name, this file uses **threads**.

**Course code:** [`12_threads_concurrency/10_process_two.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/12_threads_concurrency/10_process_two.py)

**Not run:** it counts to one billion twice and takes minutes. It also does 100 times more work than `09_process_one.py`, so their times cannot be compared.

**Free-threaded Python.** Since 3.14 a build **without the GIL** is officially supported. It is optional, not the default, and some libraries are not ready.

## 12.5 Sharing data: locks

**Course code:** [`12_threads_concurrency/08_thread_lock.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/12_threads_concurrency/08_thread_lock.py)

### Output

```text
Final counter: 1000000
```

**Explanation.** `counter += 1` is read, add, write. Another thread can slip in between. `with lock:` lets one thread at a time do all three. Chapter 13 covers race conditions and deadlocks.

```python
import threading

lock = threading.Lock()
print(lock.acquire(blocking=False), lock.acquire(blocking=False))
lock.release()
```

```text
True False
```

A plain `Lock` cannot be taken twice, even by the same thread; `RLock` can.

## 12.6 Communication between processes

Processes do not share ordinary variables.

**Course code:** [`12_threads_concurrency/11_process_queue.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/12_threads_concurrency/11_process_queue.py)

### Output

```text
Masala chai is ready
```

**Explanation.** A `Queue` sends objects between processes. For large items, call `get` **before** `join`, or the child can block while the parent waits.

**Course code:** [`12_threads_concurrency/12_process_value.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/12_threads_concurrency/12_process_value.py)

### Output

```text
Final counter value:  400000
```

**Explanation.** `Value('i', 0)` is an integer in shared memory; `get_lock()` protects the update. The result is 4 × 100,000.

```python
from concurrent.futures import ProcessPoolExecutor

def square(n):
    return n * n

if __name__ == "__main__":
    with ProcessPoolExecutor(max_workers=2) as pool:
        print(list(pool.map(square, range(5))))
```

```text
[0, 1, 4, 9, 16]
```

Returning results is usually simpler than sharing state. Arguments and results must be **picklable**, so lambdas will not work.

## 12.7 Choosing

| Work | Use |
|---|---|
| Waiting, with blocking libraries | threads |
| Waiting, with async libraries, many connections | `asyncio` |
| Heavy pure-Python calculation | processes |
| Heavy work inside NumPy and similar | threads often work, as these release the GIL |

## 12.8 Modern tools and alternatives

| Need | Option | Status |
|---|---|---|
| Pools | `concurrent.futures` | standard, preferred |
| Isolated interpreters in one process | `concurrent.interpreters`, `InterpreterPoolExecutor` (3.14) | new |
| No GIL | free-threaded build (3.14) | supported, optional |
| Jobs across machines | Celery, RQ, or a managed queue | established |

**Recent change (3.15):** `threading` adds helpers for sharing iterators between threads.

**Not relevant here:** authentication, migrations.

## 12.9 Real-world industry implementation

The code here is **illustrative**, written for these notes.

### A. Basic

```python
import threading

done = threading.Event()
worker = threading.Thread(target=done.set)
worker.start()
print(done.wait(timeout=1))
```

```text
True
```

### B. Practical: a worker queue

```python
import queue
import threading

jobs = queue.Queue()
results = []

def worker():
    while (job := jobs.get()) is not None:
        results.append(job * 2)

thread = threading.Thread(target=worker)
thread.start()
for n in [1, 2, 3, None]:        # None means stop
    jobs.put(n)
thread.join()
print(results)
```

```text
[2, 4, 6]
```

### C. Production style: parallel calls with failures handled

```text
fetcher/
    src/fetcher/core.py
    tests/test_core.py
```

```python
# file: fetcher/src/fetcher/__init__.py
"""Parallel fetching."""
```

```python
# file: fetcher/src/fetcher/core.py
from collections.abc import Callable
from concurrent.futures import ThreadPoolExecutor, as_completed

def fetch_all(urls: list[str], fetch: Callable[[str], bytes], workers: int = 8):
    ok: dict[str, bytes] = {}
    failed: dict[str, str] = {}
    with ThreadPoolExecutor(max_workers=workers) as pool:
        futures = {pool.submit(fetch, url): url for url in urls}
        for future in as_completed(futures):
            url = futures[future]
            try:
                ok[url] = future.result()
            except OSError as error:
                failed[url] = str(error)
    return ok, failed
```

```python
# file: fetcher/tests/test_core.py
from fetcher.core import fetch_all

def fake_fetch(url):
    if url == "bad":
        raise OSError("refused")
    return b"data"

def test_partial_failure():
    ok, failed = fetch_all(["a", "bad", "b"], fake_fetch)
    assert ok == {"a": b"data", "b": b"data"}
    assert failed == {"bad": "refused"}
```

The test was run.

### D. Why it is written this way

| Choice | Problem it solves |
|---|---|
| Bounded pool | Thousands of URLs do not create thousands of threads |
| `fetch` passed in | Testing without a network |
| Errors collected | One failure does not lose the other results |
| Only the main thread writes the dictionaries | No lock needed |

**In production:** set a timeout on every network call, and move long jobs out of web requests into a task queue. FastAPI already runs plain `def` endpoints in a thread pool. In GenAI work, document parsing or local model inference is usually CPU or GPU bound and belongs in worker processes.

**Real project to study:** [Celery](https://github.com/celery/celery).

## 12.10 Practice questions with solutions

The folder has no set exercises, so these are **new**.

**Practice question 12.1:** Write code that runs three threads and collects their results.

### Solution

[See the course code: 12_threads_concurrency/07_thread_download.py](https://github.com/hiteshchoudhary/python-udemy/blob/main/12_threads_concurrency/07_thread_download.py)

```text
[(0, 0), (1, 1), (2, 4)]
```

**Practice question 12.2:** Write code showing that two waits run together in threads take about as long as one.

### Solution

```python
import time
from concurrent.futures import ThreadPoolExecutor

start = time.perf_counter()
with ThreadPoolExecutor() as pool:
    list(pool.map(time.sleep, [0.3, 0.3]))
print(time.perf_counter() - start < 0.55)
```

```text
True
```

## 12.11 Interview preparation and FAQs

### Beginner

**Interview question 12.1:** What is the difference between a thread and a process?

### Answer

Shared memory and light, versus separate memory and heavier.

**Follow-up question:** Which of the two is safer if one of them crashes?

**Follow-up answer:** A process: its memory is separate, so a crash in one does not corrupt the others. A crashing thread can bring down its whole process.

**Interview question 12.2:** What does the `join` method do?

### Answer

Waits for completion.

### Intermediate

**Interview question 12.3:** What is the Global Interpreter Lock (GIL)?

### Answer

A lock letting one thread execute Python code at a time in standard CPython.

**Follow-up question:** Do threads help I/O?

**Follow-up answer:** Yes, it is released while waiting.

**Interview question 12.4:** Why does multiprocessing code need the `if __name__ == "__main__":` guard?

### Answer

New processes re-import the file when they are spawned.

**Interview question 12.5:** Does the GIL make your code thread safe?

### Answer

No. It can switch between the steps of a compound operation.

### Advanced

**Interview question 12.6:** What are the costs of using multiprocessing?

### Answer

Start-up time, memory and pickling.

**Follow-up question:** When is it slower than one process?

**Follow-up answer:** Many tiny tasks; use `chunksize`.

**Interview question 12.7:** What changes for your code in free-threaded Python, without the GIL?

### Answer

CPU threads can run in parallel, so hidden race conditions show up more.

### Scenario-based

**Interview question 12.8:** How would you fetch 500 web pages efficiently and politely?

### Answer

A bounded pool or `asyncio` with a limit, timeouts, retries and respect for rate limits.

**Interview question 12.9:** An API endpoint that resizes large images slows down the whole service. What do you do?

### Answer

Move the CPU work to a process pool or queue.

### Tricky

**Interview question 12.10:** What does the following code print, and why?

```python
from multiprocessing import Process

value = []

def add():
    value.append(1)

if __name__ == "__main__":
    p = Process(target=add)
    p.start()
    p.join()
    print(value)
```

### Answer

```text
[]
```

The child changed its own copy.

**FAQ 12.1:** How many workers?

**Answer:** For CPU work, about the number of cores. For I/O, more, limited by the other service.

## 12.12 Common mistakes, best practices and revision

| Mistake | Do this instead |
|---|---|
| `t.run()` | `t.start()` |
| `args=(x)` | `args=(x,)` |
| Threads for CPU work | Processes |
| Shared counter without a lock | `with lock:` |
| No `__main__` guard | Add it |
| No timeouts | Always set one |

**Revision:** threads for waiting, processes for computing; `start` then `join`; lock shared data; queues between processes.

## References

- [threading](https://docs.python.org/3/library/threading.html)
- [multiprocessing](https://docs.python.org/3/library/multiprocessing.html)
- [concurrent.futures](https://docs.python.org/3/library/concurrent.futures.html)
- [PEP 779: free-threaded Python supported](https://peps.python.org/pep-0779/)
- [PEP 734: multiple interpreters](https://peps.python.org/pep-0734/)
- [What's new in Python 3.14](https://docs.python.org/3.14/whatsnew/3.14.html)

PEP 779 and the "What's new" page were checked today; the other links were not re-read.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Python course code](https://github.com/hiteshchoudhary/python-udemy) by Hitesh Choudhary, with corrections and additions.

</div>
