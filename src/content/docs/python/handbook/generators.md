---
title: "Generators"
description: "Generators: a chapter of the Python handbook."
head: [{"tag":"title","content":"Generators | Python notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"8. Generators","order":9}
---

<nav class="doc-tabs" aria-label="Python documents" data-pagefind-ignore><a href="/python/handbook/" aria-current="true">Handbook</a><a href="/python/interview/">Interview</a><a href="/python/visual/">Visual guide</a><a href="/python/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python 3.13</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Python_Learning_Handbook.pdf">Handbook PDF</a></p>

**Course files:** `08_generators/` (4 files), and the course board

**Outputs checked with:** Python 3.13 on Windows

**Research date:** 2026-12-24

## 8.1 What a generator is

**Concept.** A generator produces values **one at a time**, pausing between them. The course board gives the reasons: you save memory, you do not want all results immediately, and you get **lazy evaluation**.

A function becomes a **generator function** when its body contains `yield`.

### Syntax

```text
def name():
    yield value          pause here and hand out value

gen = name()             creates the generator; no body code runs yet
next(gen)                run until the next yield
for item in gen: ...     take every remaining value
```

| `return` | `yield` |
|---|---|
| ends the function | pauses the function |
| one result | a stream of results |
| local variables are lost | local variables are kept |

## 8.2 `yield` and `next`

**Course code:** [`08_generators/01_basics.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/08_generators/01_basics.py)

### Output

```text
Cup 1
Cup 2
Cup 3
```

### Explanation

1. `serve_chai()` only creates a generator. Its loop is commented out, so it prints nothing.
2. `get_chai_list` builds the whole list; `get_chai_gen` hands out one item per request.
3. A fourth `next(chai)` would raise `StopIteration`. A `for` loop handles that for you.

### Avoiding the error

```python
gen = (n for n in [1])
print(next(gen), next(gen, "finished"))
```

```text
1 finished
```

### When the body runs

```python
def steps():
    print("start")
    yield 1
    print("resumed")
    yield 2

g = steps()
print("created")
print(next(g))
print(next(g))
```

```text
created
start
1
resumed
2
```

## 8.3 Infinite generators

**Course code:** [`08_generators/02_infinite_generators.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/08_generators/02_infinite_generators.py)

### Output

```text
Refil #1
Refil #2
Refil #3
Refil #4
Refil #5
Refil #1
Refil #2
Refil #3
Refil #4
Refil #5
Refil #6
```

**Explanation.** `while True` is safe because the function pauses at every `yield`. `refill` and `user2` are **separate** generators, each with its own `count`. ("Refil" should be "Refill".)

**⚠️ Never** call `list()` or `sum()` on an infinite generator. Take a slice:

```python
from itertools import count, islice

print(list(islice((n * n for n in count(1)), 4)))
```

```text
[1, 4, 9, 16]
```

## 8.4 Sending values in with `send`

The course board draws `yield` with an arrow back: **send data**.

**Course code:** [`08_generators/03_send_generators.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/08_generators/03_send_generators.py)

### Output

```text
Welcome ! What chai would you like ?
Preparing: Masala Chai
Preparing: Lemon Chai
```

### Explanation

1. `order = yield` has two jobs: pause, then receive the value passed to `send`.
2. `next(stall)` **primes** the generator: it runs to the first `yield`. Sending a real value before that raises `TypeError`.
3. Each `send` resumes, prints, and pauses again.

## 8.5 `yield from` and `close`

**Course code:** [`08_generators/04_close_generator.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/08_generators/04_close_generator.py)

### Output

```text
Masala Chai
Ginger Chai
Matcha
Oolong
Waiting for chai order
Stall closed, No more chai
```

### Explanation

- `yield from other()` passes on every value of another generator.
- `close()` raises `GeneratorExit` inside the generator at the paused `yield`, so it can clean up.

**⚠️ Issue.** A bare `except:` catches `GeneratorExit`, `KeyboardInterrupt` and everything else, and would hide real bugs. If the generator then yields again, you get `RuntimeError`.

### Corrected version

```python
def chai_stall():
    try:
        while True:
            yield "Waiting for chai order"
    finally:
        print("Stall closed, no more chai")

stall = chai_stall()
print(next(stall))
stall.close()
```

```text
Waiting for chai order
Stall closed, no more chai
```

## 8.6 A generator's return value

`return value` ends the generator and becomes the result of `yield from`.

```python
def cups():
    yield "cup"
    return "done"

def shop():
    result = yield from cups()
    yield result

print(list(shop()))
```

```text
['cup', 'done']
```

## 8.7 Pipelines

Generators can be chained so that one item at a time flows through every step.

```python
lines = ["masala,40", "", "lemon,30"]

present = (line for line in lines if line)
rows = (line.split(",") for line in present)
prices = (int(price) for _, price in rows)

print(sum(prices))
```

```text
70
```

## 8.8 Modern tools and alternatives

| Need | Tool |
|---|---|
| Slice, chain, group, batch | `itertools` (`islice`, `chain`, `groupby`, `batched` since 3.12) |
| Async stream | `async def` with `yield`, used with `async for` |
| Context manager from a generator | `contextlib.contextmanager` |
| Type hint | `Iterator[str]` or `Generator[Yield, Send, Return]` |

```python
from itertools import batched

print(list(batched(range(5), 2)))
```

```text
[(0, 1), (2, 3), (4,)]
```

**Recent change (3.15).** `threading` adds helpers for sharing iterators between threads. A plain generator is not safe to advance from two threads at once.

**Not relevant here:** package managers, databases, deployment.

## 8.9 Real-world industry implementation

The code here is **illustrative**, written for these notes.

### A. Basic

```python
def countdown(n):
    while n:
        yield n
        n -= 1

print(*countdown(3))
```

```text
3 2 1
```

### B. Practical: paging through results

```python
def fetch_all(get_page):
    page = 1
    while rows := get_page(page):
        yield from rows
        page += 1

DATA = {1: ["a", "b"], 2: ["c"]}
print(list(fetch_all(lambda p: DATA.get(p, []))))
```

```text
['a', 'b', 'c']
```

### C. Production style: chunking and streaming for a RAG or chat service

```text
stream/
    src/stream/
        chunks.py    splits long text
        api.py       streams the answer
    tests/test_chunks.py
```

```python
# file: stream/src/stream/__init__.py
"""Streaming helpers."""
```

```python
# file: stream/src/stream/chunks.py
from collections.abc import Iterator

def chunk_text(text: str, size: int = 200, overlap: int = 20) -> Iterator[str]:
    if size <= 0 or not 0 <= overlap < size:
        raise ValueError("need size > overlap >= 0")
    step = size - overlap
    for start in range(0, len(text), step):
        yield text[start:start + size]
        if start + size >= len(text):
            return
```

```python
# file: stream/tests/test_chunks.py
import pytest

from stream.chunks import chunk_text

def test_chunks_overlap():
    assert list(chunk_text("abcdefgh", size=4, overlap=1)) == ["abcd", "defg", "gh"]

def test_bad_overlap():
    with pytest.raises(ValueError):
        next(chunk_text("abc", size=2, overlap=2))
```

```python
# file: stream/src/stream/api.py
import asyncio
from collections.abc import AsyncIterator

from fastapi import FastAPI
from fastapi.responses import StreamingResponse

app = FastAPI()

async def fake_model(question: str) -> AsyncIterator[str]:
    for word in f"You asked about {question}".split():
        await asyncio.sleep(0.1)
        yield word + " "

@app.get("/ask")
async def ask(q: str) -> StreamingResponse:
    return StreamingResponse(fake_model(q), media_type="text/plain")
```

The chunker and its tests were run. `api.py` was **not run**, and `fake_model` stands in for a real model.

### D. Why it is written this way

| Choice | Problem it solves |
|---|---|
| Generator chunker | A large document is not copied into a list of pieces |
| Overlap between chunks | A sentence cut at a boundary still appears whole somewhere |
| `StreamingResponse` | The user sees words as they arrive |

**In production:** stop work when the client disconnects, set timeouts, and remember that once streaming starts you can no longer change the status code. FastAPI dependencies with `yield` use the same idea to open and close a database session.

**Real project to study:** [FastAPI](https://github.com/fastapi/fastapi) itself; see its documentation on dependencies with `yield`.

## 8.10 Practice questions with solutions

The folder has no set exercises, so these are **new**.

**Practice question 8.1:** Write a generator that yields the even numbers from 0 up to `n`.

### Solution

```python
def evens(n):
    yield from range(0, n + 1, 2)

print(list(evens(6)))
```

```text
[0, 2, 4, 6]
```

**Practice question 8.2:** Write an endless Fibonacci generator and print its first seven values.

### Solution

```python
from itertools import islice

def fib():
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b

print(list(islice(fib(), 7)))
```

```text
[0, 1, 1, 2, 3, 5, 8]
```

**Practice question 8.3:** Write a generator that keeps a running total of the values passed to it with `send`.

### Solution

```python
def total():
    amount = 0
    while True:
        amount += yield amount

t = total()
next(t)
print(t.send(10), t.send(5))
```

```text
10 15
```

## 8.11 Interview preparation and FAQs

### Beginner

**Interview question 8.1:** What is a generator?

### Answer

A function with `yield` that returns values lazily.

**Follow-up question:** What does calling it return?

**Follow-up answer:** A generator object.

**Interview question 8.2:** What is the difference between `yield` and `return`?

### Answer

Pause versus end.

**Follow-up question:** Can a function have both?

**Follow-up answer:** Yes, section 8.6.

### Intermediate

**Interview question 8.3:** What is the difference between an iterable and an iterator?

### Answer

An iterable can give an iterator (`iter`); an iterator has `__next__`. A generator is both.

**Follow-up question:** Can a list be passed to `next`?

**Follow-up answer:** No.

**Interview question 8.4:** Why must a generator be primed before you call `send` with a value?

### Answer

The generator must be paused at a `yield` to receive a value.

**Follow-up question:** What does `send(None)` equal?

**Follow-up answer:** `next`.

**Interview question 8.5:** What does `yield from` do that a `for` loop with `yield` does not?

### Answer

It also forwards `send`, `throw`, `close` and returns the sub-generator's value.

### Advanced

**Interview question 8.6:** What happens when you call `close()` on a generator?

### Answer

`GeneratorExit` is raised at the `yield`; `finally` blocks run.

**Follow-up question:** May it yield again?

**Follow-up answer:** No, `RuntimeError`.

**Interview question 8.7:** When are the errors inside a generator raised?

### Answer

When it is consumed, not when it is created.

**Follow-up question:** How does this affect validation?

**Follow-up answer:** Validate in a normal function that returns the generator.

### Scenario-based

**Interview question 8.8:** How would you export a million database rows to a CSV file?

### Answer

Fetch in batches and yield rows into a streaming response.

**Follow-up question:** What must stay open meanwhile?

**Follow-up answer:** The database connection.

**Interview question 8.9:** A report is empty the second time it is read from the same generator. Why?

### Answer

The generator was already used up. Create it again or store a list.

### Tricky

**Interview question 8.10:** What does the following code print, and why?

```python
g = (n for n in range(4))
print(2 in g, list(g))
```

### Answer

```text
True [3]
```

`in` consumes items until it finds a match.

**FAQ 8.1:** Is a generator faster than a list?

**Answer:** Not necessarily; its advantage is memory and early results.

## 8.12 Common mistakes, best practices and revision

| Mistake | Do this instead |
|---|---|
| Reusing a used-up generator | Create a new one |
| Bare `except:` around `yield` | `finally` |
| `list()` on an infinite generator | `islice` |
| Forgetting to prime before `send` | `next(gen)` first |

**Revision:** `yield` pauses; `next` resumes; `send` passes a value in; `yield from` delegates; `close` ends; one pass only.

## References

- [Generators (tutorial)](https://docs.python.org/3/tutorial/classes.html#generators)
- [Yield expressions](https://docs.python.org/3/reference/expressions.html#yield-expressions)
- [itertools](https://docs.python.org/3/library/itertools.html)
- [FastAPI: dependencies with yield](https://fastapi.tiangolo.com/tutorial/dependencies/dependencies-with-yield/)
- [What's new in Python 3.15](https://docs.python.org/3.15/whatsnew/3.15.html)

The 3.15 page was checked today; the other links are standard pages that were not re-read.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Python course code](https://github.com/hiteshchoudhary/python-udemy) by Hitesh Choudhary, with corrections and additions.

</div>
