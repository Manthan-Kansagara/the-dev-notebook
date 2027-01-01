---
title: "Decorators"
description: "Decorators: a chapter of the Python handbook."
head: [{"tag":"title","content":"Decorators | Python notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"9. Decorators","order":10}
---

<nav class="doc-tabs" aria-label="Python documents" data-pagefind-ignore><a href="/python/handbook/" aria-current="true">Handbook</a><a href="/python/interview/">Interview</a><a href="/python/visual/">Visual guide</a><a href="/python/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python 3.13</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Python_Learning_Handbook.pdf">Handbook PDF</a></p>

**Course files:** `09_decorators/` (3 files), and the course board

**Outputs checked with:** Python 3.13 on Windows

**Research date:** 2026-12-24

## 9.1 What a decorator is

**Concept.** A decorator is a function that takes a function and returns a replacement, usually a **wrapper** that does something **before** and **after** the original. The course board draws exactly that: a box with "before", the function in the middle, "after", and `params` going in.

It relies on two ideas from Chapter 5: functions are objects, and inner functions remember outer names (closures).

### Syntax

```text
@decorator
def f(): ...

is the same as

def f(): ...
f = decorator(f)
```

## 9.2 A first decorator

**Course code:** [`09_decorators/01_basics.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/09_decorators/01_basics.py)

### Output

```text
Before function runs
Hello from decorators class from chaicode
After function runs
greet
```

### Explanation

1. `my_decorator` receives `greet` and returns `wrapper`.
2. The name `greet` now refers to `wrapper`.
3. `@wraps(func)` copies the name and docstring, so `greet.__name__` is still `greet`.

### What goes wrong without `wraps`

```python
def plain(func):
    def wrapper():
        return func()
    return wrapper

@plain
def greet():
    """Say hello."""

print(greet.__name__, greet.__doc__)
```

```text
wrapper None
```

## 9.3 A logging decorator with any arguments

**Course code:** [`09_decorators/02_logging_decorator.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/09_decorators/02_logging_decorator.py)

### Output

```text
🚀 Calling: brew_chai
Brewing Masala chai and milk status no
✅ Finished: brew_chai
```

**Explanation.** `*args, **kwargs` accept whatever the function needs and pass it on. Saving `result` and returning it is essential.

**Note.** The parameter name `type` hides the built-in `type`; use `tea_type`.

### ⚠️ A common bug: losing the return value

```python
def broken(func):
    def wrapper(*args):
        func(*args)
    return wrapper

@broken
def add(a, b):
    return a + b

print(add(1, 2))
```

```text
None
```

## 9.4 An authorisation decorator

**Course code:** [`09_decorators/03_auth_decorator.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/09_decorators/03_auth_decorator.py)

### Output

```text
Access denied: Admins only
Access granted to tea inventory
```

**Explanation.** The wrapper checks the role and either stops or calls the function.

### ⚠️ Issues

1. `acess_tea_inventory` should be `access_tea_inventory`.
2. Returning `None` on refusal is easy to ignore. Raise an exception.
3. The role comes from the caller. A real system must take it from a verified login, never from user input.

### Corrected version

```python
from functools import wraps

class AccessDenied(Exception):
    pass

def require_admin(func):
    @wraps(func)
    def wrapper(role, *args, **kwargs):
        if role != "admin":
            raise AccessDenied(f"{role} may not call {func.__name__}")
        return func(role, *args, **kwargs)

    return wrapper

@require_admin
def access_tea_inventory(role):
    return "inventory"

print(access_tea_inventory("admin"))
try:
    access_tea_inventory("user")
except AccessDenied as error:
    print(error)
```

```text
inventory
user may not call access_tea_inventory
```

## 9.5 Decorators with arguments

Three layers: the first takes the settings, the second takes the function, the third runs the call.

```python
from functools import wraps

def repeat(times):
    def decorate(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            for _ in range(times):
                result = func(*args, **kwargs)
            return result
        return wrapper
    return decorate

@repeat(3)
def shout():
    print("chai!")

shout()
```

```text
chai!
chai!
chai!
```

## 9.6 Stacking

Decorators apply **from the bottom up** and run from the top down.

```python
def tag(name):
    def decorate(func):
        def wrapper():
            return f"<{name}>{func()}</{name}>"
        return wrapper
    return decorate

@tag("b")
@tag("i")
def word():
    return "chai"

print(word())
```

```text
<b><i>chai</i></b>
```

## 9.7 Built-in and standard decorators

| Decorator | Purpose |
|---|---|
| `@property`, `@classmethod`, `@staticmethod` | class members (Chapter 10) |
| `@functools.cache`, `@lru_cache` | remember results |
| `@dataclasses.dataclass` | generate class methods |
| `@contextlib.contextmanager` | make a `with` block from a generator |

```python
from contextlib import contextmanager

@contextmanager
def section(name):
    print("start", name)
    try:
        yield
    finally:
        print("end", name)

with section("brew"):
    print("working")
```

```text
start brew
working
end brew
```

## 9.8 Async functions need async wrappers

A normal wrapper around an `async def` only times the creation of the coroutine.

```python
import asyncio
from functools import wraps

def traced(func):
    @wraps(func)
    async def wrapper(*args, **kwargs):
        print("before")
        result = await func(*args, **kwargs)
        print("after")
        return result
    return wrapper

@traced
async def fetch():
    await asyncio.sleep(0)
    return "data"

print(asyncio.run(fetch()))
```

```text
before
after
data
```

## 9.9 Modern tools and alternatives

| Need | Option |
|---|---|
| Typed decorators that keep the signature | `ParamSpec`, or `def f[**P, R]` (3.12) |
| Retries with back-off | [tenacity](https://github.com/jd/tenacity) |
| Authentication in FastAPI | dependencies (`Depends`), not decorators |
| Logging | the `logging` module rather than `print` |

```python
from collections.abc import Callable
from functools import wraps

def logged[**P, R](func: Callable[P, R]) -> Callable[P, R]:
    @wraps(func)
    def wrapper(*args: P.args, **kwargs: P.kwargs) -> R:
        print("call", func.__name__)
        return func(*args, **kwargs)
    return wrapper

@logged
def double(n: int) -> int:
    return n * 2

print(double(4))
```

```text
call double
8
```

**Recent change (3.15):** `contextmanager` and `asynccontextmanager`, used as decorators on generator or coroutine functions, keep the context open while they run.

**Not relevant here:** databases, migrations, packaging.

## 9.10 Real-world industry implementation

The code here is **illustrative**, written for these notes.

### A. Basic

```python
registry = {}

def command(func):
    registry[func.__name__] = func
    return func

@command
def menu():
    return "masala, lemon"

print(registry["menu"]())
```

```text
masala, lemon
```

A decorator need not wrap; it can just **register**. Web routes such as `@app.get` work this way.

### B. Practical: timing with logging

```python
import logging
import time
from functools import wraps

log = logging.getLogger(__name__)

def timed(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        try:
            return func(*args, **kwargs)
        finally:
            log.info("%s took %.3fs", func.__name__, time.perf_counter() - start)
    return wrapper

print(timed(sum)([1, 2, 3]))
```

```text
6
```

### C. Production style: retrying an unreliable service

```text
reliable/
    src/reliable/retry.py
    tests/test_retry.py
```

```python
# file: reliable/src/reliable/__init__.py
"""Reliability helpers."""
```

```python
# file: reliable/src/reliable/retry.py
import time
from functools import wraps

def retry(*errors: type[Exception], attempts: int = 3, delay: float = 0.5, sleep=time.sleep):
    def decorate(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            for attempt in range(1, attempts + 1):
                try:
                    return func(*args, **kwargs)
                except errors:
                    if attempt == attempts:
                        raise
                    sleep(delay * 2 ** (attempt - 1))
        return wrapper
    return decorate
```

```python
# file: reliable/tests/test_retry.py
import pytest

from reliable.retry import retry

def test_retries_then_succeeds():
    calls, waits = [], []

    @retry(ConnectionError, sleep=waits.append)
    def flaky():
        calls.append(1)
        if len(calls) < 3:
            raise ConnectionError
        return "ok"

    assert flaky() == "ok"
    assert waits == [0.5, 1.0]

def test_gives_up():
    @retry(ConnectionError, attempts=2, sleep=lambda s: None)
    def broken():
        raise ConnectionError

    with pytest.raises(ConnectionError):
        broken()
```

Both tests were run.

### D. Why it is written this way

| Choice | Problem it solves |
|---|---|
| Named exception types | Bugs are not retried |
| Exponential delay | A struggling service is not hammered |
| `sleep` passed in | Tests run instantly |
| `raise` on the last attempt | The caller still sees the real error |

**In production:** add random jitter, only retry operations that are safe to repeat (a payment may not be), and use an async version inside async code. LLM API calls are a typical place for this, although many SDKs already retry for you.

**Real project to study:** [tenacity](https://github.com/jd/tenacity).

## 9.11 Practice questions with solutions

The folder has no set exercises, so these are **new**.

**Practice question 9.1:** Write a decorator that counts how often a function has been called.

### Solution

```python
from functools import wraps

def counted(func):
    @wraps(func)
    def wrapper(*args):
        wrapper.calls += 1
        return func(*args)
    wrapper.calls = 0
    return wrapper

@counted
def hello():
    pass

hello()
hello()
print(hello.calls)
```

```text
2
```

**Practice question 9.2:** Write a decorator that rejects negative arguments.

### Solution

```python
def non_negative(func):
    def wrapper(n):
        if n < 0:
            raise ValueError("negative")
        return func(n)
    return wrapper

@non_negative
def square(n):
    return n * n

print(square(3))
```

```text
9
```

## 9.12 Interview preparation and FAQs

### Beginner

**Interview question 9.1:** What is a decorator?

### Answer

A callable that takes a function and returns a new or registered one.

**Follow-up question:** What is the `@decorator` syntax short for?

**Follow-up answer:** `f = decorator(f)`, applied straight after the function is defined.

**Interview question 9.2:** Why would you use a decorator?

### Answer

To add the same behaviour, such as logging, to many functions without editing them.

### Intermediate

**Interview question 9.3:** Why should a decorator use `functools.wraps`?

### Answer

Keeps name, docstring and `__wrapped__`.

**Follow-up question:** Who relies on these?

**Follow-up answer:** Debuggers, documentation tools, FastAPI signature inspection.

**Interview question 9.4:** When does the decorator itself run, and when does the wrapper run?

### Answer

When the function is **defined**, usually at import; the wrapper runs on each call.

```python
def note(func):
    print("decorating")
    return func

@note
def f():
    print("running")

print("ready")
f()
```

```text
decorating
ready
running
```

**Interview question 9.5:** How do you write a decorator that accepts its own arguments?

### Answer

Add an outer factory function (section 9.5).

### Advanced

**Interview question 9.6:** Can a class be used as a decorator?

### Answer

Yes, if instances are callable (`__call__`).

**Follow-up question:** Can you decorate a class?

**Follow-up answer:** Yes, like `dataclass`.

**Interview question 9.7:** How do you test a decorated function without running the decorator's behaviour?

### Answer

Call `func.__wrapped__`.

### Scenario-based

**Interview question 9.8:** Twenty API endpoints repeat the same permission check. How do you remove the repetition?

### Answer

In FastAPI, write one dependency and attach it to a router.

**Follow-up question:** Why not a plain decorator?

**Follow-up answer:** Dependencies are part of the documented signature and easy to override in tests.

**Interview question 9.9:** A cached function returns out-of-date data. What do you do?

### Answer

Add expiry or invalidation, or do not cache it.

### Tricky

**Interview question 9.10:** What does the following code print, and why?

```python
def swap(func):
    return "not a function"

@swap
def f():
    pass

print(f)
```

### Answer

```text
not a function
```

The name is bound to whatever the decorator returns.

**FAQ 9.1:** Do decorators slow code down?

**Answer:** Each adds one function call; usually negligible.

## References

- [Function definitions and decorators](https://docs.python.org/3/reference/compound_stmts.html#function-definitions)
- [functools.wraps](https://docs.python.org/3/library/functools.html#functools.wraps)
- [contextlib](https://docs.python.org/3/library/contextlib.html)
- [PEP 612: ParamSpec](https://peps.python.org/pep-0612/)
- [What's new in Python 3.15](https://docs.python.org/3.15/whatsnew/3.15.html)

The 3.15 page was checked today; the other links are standard pages that were not re-read.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Python course code](https://github.com/hiteshchoudhary/python-udemy) by Hitesh Choudhary, with corrections and additions.

</div>
