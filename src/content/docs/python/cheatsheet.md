---
title: "Python cheat sheet"
description: "Python cheat sheet: Data types, functions, classes, async, Pydantic and real projects."
sidebar: {"label":"Cheat sheet","order":4}
head: [{"tag":"style","content":"html:root{--hue:210}"}]
---

<nav class="doc-tabs" aria-label="Python documents" data-pagefind-ignore><a href="/python/handbook/">Handbook</a><a href="/python/interview/">Interview</a><a href="/python/visual/">Visual guide</a><a href="/python/cheatsheet/" aria-current="true">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python 3.13</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Python_Revision_Cheat_Sheet.pdf">Cheat sheet PDF</a></p>

All 20 chapters on a few pages.

All 20 chapters of the Python Learning Handbook on a few pages. In code, `# ->` shows the value of the expression on that line.

**How to answer:** direct answer first, then why with one example, then pause. For problems: clarify, measure or check, fix, prevent.

## 1. Basics and environment

```python
import sys
name = "Asha"
f"{name!r} has {len(name)} letters"   # -> "'Asha' has 4 letters"
f"{3.14159:.2f} {1000000:,}"          # -> '3.14 1,000,000'
if __name__ == "__main__":            # runs only when executed, not imported
    print(sys.version_info.major)
```

```bash
python -m venv .venv          # then .venv\Scripts\activate  or  source .venv/bin/activate
python -m pip install requests
python -m pip freeze > requirements.txt
uv init app && cd app && uv add requests && uv run main.py
uv sync --locked              # CI: fail if the lockfile is out of date
ruff check . && ruff format . && mypy . && pytest
```

- CPython compiles to bytecode, then a virtual machine runs it.
- One environment per project. Commit the lockfile, never `.venv` or `.env`.
- Type hints are not enforced at runtime.

## 2. Data types

| Type | Mutable | Ordered | Use for | Lookup |
|---|---|---|---|---|
| `int`, `float`, `bool` | no | - | numbers | - |
| `str`, `bytes` | no | yes | text, raw data | O(n) |
| `list` | yes | yes | changing sequence | O(n) |
| `tuple` | no | yes | fixed record | O(n) |
| `set` | yes | no | unique items | O(1) average |
| `dict` | yes | insertion order | key to value | O(1) average |

```python
s = "Masala Chai"
s[0], s[-4:], s[::-1][:4]             # -> ('M', 'Chai', 'iahC')
s.lower().split()                     # -> ['masala', 'chai']
"-".join(["a", "b"])                  # -> 'a-b'
a = [3, 1, 2]
sorted(a), a                          # -> ([1, 2, 3], [3, 1, 2])
a.append(4); a.extend([5, 6]); a.insert(0, 0)
a.pop(), a                            # -> (6, [0, 3, 1, 2, 4, 5])
d = {"size": "large"}
d.get("milk", "none")                 # -> 'none'
{**d, "sugar": 2}                     # -> {'size': 'large', 'sugar': 2}
x, y = {1, 2, 3}, {3, 4}
x | y, x & y, x - y, x ^ y            # -> ({1, 2, 3, 4}, {3}, {1, 2}, {1, 2, 4})
first, *rest = (1, 2, 3)
rest                                  # -> [2, 3]
7 / 2, 7 // 2, -7 // 2, 7 % 2         # -> (3.5, 3, -4, 1)
0.1 + 0.2 == 0.3                      # -> False
from decimal import Decimal
Decimal("0.1") + Decimal("0.2")       # -> Decimal('0.3')
```

- `==` compares values, `is` compares identity. Use `is` for `None`.
- `b = a` copies the name, not the list. `a.copy()` is shallow; `copy.deepcopy(a)` is deep.
- Dictionary keys and set items must be hashable.

## 3. Conditionals

```python
age = 20
"adult" if age >= 18 else "minor"     # -> 'adult'
1 < age < 30                          # -> True
"" or "guest", "a" and "b"            # -> ('guest', 'b')
if (n := len("chai")) > 3:            # walrus: assign and test
    print(n)

def seat(kind):
    match kind:
        case "sleeper" | "general":
            return "no AC"
        case "ac":
            return "AC"
        case _:
            return "invalid"

seat("ac")                            # -> 'AC'
```

- False values: `False`, `None`, `0`, `0.0`, `""`, `[]`, `{}`, `set()`, `()`.
- `x or default` is a bug when `0` or `""` is valid.
- Prefer guard clauses over deep nesting.

## 4. Loops

```python
list(range(2, 10, 3))                 # -> [2, 5, 8]
list(range(3, 0, -1))                 # -> [3, 2, 1]
list(enumerate("ab", start=1))        # -> [(1, 'a'), (2, 'b')]
list(zip([1, 2, 3], ["a", "b"]))      # -> [(1, 'a'), (2, 'b')]
for n in [2, 4]:
    if n % 2:
        break
else:
    print("no odd number")            # else runs when there was no break
while (value := 3) < 2:
    pass
```

- `break` leaves the loop, `continue` skips a pass, `pass` does nothing.
- Do not remove items from a list while looping over it.
- Membership test on a list inside a loop is O(n*m); build a set first.
- `zip(..., strict=True)` raises on unequal lengths.

## 5. Functions

```python
def order(chai, /, size="small", *extras, fast=False, **notes):
    return chai, size, extras, fast, notes

order("mint", "large", "ginger", fast=True, table=4)   # -> ('mint', 'large', ('ginger',), True, {'table': 4})

def add(item, box=None):              # never use box=[]
    box = [] if box is None else box
    box.append(item)
    return box

def make_greeter(word):
    return lambda name: f"{word}, {name}"   # closure

make_greeter("Hi")("Asha")            # -> 'Hi, Asha'
[f() for f in [lambda: i for i in range(3)]]           # -> [2, 2, 2]
[f() for f in [lambda i=i: i for i in range(3)]]       # -> [0, 1, 2]
sorted(["bb", "a"], key=len)          # -> ['a', 'bb']
```

- Name lookup order (LEGB): Local, Enclosing, Global, Built-in.
- Arguments are passed by object reference: mutation is seen by the caller, rebinding is not.
- No `return` means `None`. `return a, b` returns a tuple.
- `global` and `nonlocal` let you rebind an outer name.

## 6. Modules and packages

```python
import math                           # use math.sqrt
from pathlib import Path              # use Path
import collections as col             # alias
math.sqrt(16), Path("a/b.txt").suffix # -> (4.0, '.txt')
col.Counter("aab").most_common(1)     # -> [('a', 2)]
```

- Module = one `.py` file. Package = folder of modules.
- Import search: `sys.modules`, built-ins, then `sys.path` in order.
- A module runs once, then is cached.
- Circular import: move the shared code to a third module.
- Do not name your file `random.py`, `email.py` and so on.

## 7. Comprehensions

```python
[n * n for n in range(6) if n % 2 == 0]        # -> [0, 4, 16]
["even" if n % 2 == 0 else "odd" for n in [1, 2]]  # -> ['odd', 'even']
{w[0] for w in ["tea", "toast"]}               # -> {'t'}
{w: len(w) for w in ["tea", "milk"]}           # -> {'tea': 3, 'milk': 4}
[c for w in ["ab", "cd"] for c in w]           # -> ['a', 'b', 'c', 'd']
sum(n for n in range(4))                       # -> 6
any(n > 1 for n in [1, 2]), all([])            # -> (True, True)
```

- Filter `if` goes at the end; `x if c else y` goes at the front.
- More than two `for` clauses: write a loop.

## 8. Generators

```python
def count():
    yield 1
    yield 2
    return "done"

g = count()
next(g), list(g), list(g)             # -> (1, [2], [])

def outer():
    result = yield from count()       # delegates, captures the return value
    yield result

list(outer())                         # -> [1, 2, 'done']

def stall():
    while True:
        order = yield
        print("making", order)

s = stall()
next(s)                               # prime before send
s.send("masala")
s.close()
```

- Lazy, low memory, read only once.
- Errors appear when consumed, not when created.
- Iterable has `__iter__`; iterator also has `__next__`.

## 9. Decorators

```python
from functools import wraps, lru_cache

def repeat(times):                    # decorator with arguments: 3 layers
    def decorator(func):
        @wraps(func)                  # keeps name and docstring
        def wrapper(*args, **kwargs):
            for _ in range(times):
                result = func(*args, **kwargs)
            return result
        return wrapper
    return decorator

@repeat(2)
def hello():
    print("hi")

hello()
hello.__name__                        # -> 'hello'

@lru_cache(maxsize=128)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

fib(30)                               # -> 832040
```

- `@d` means `func = d(func)`. Stacked decorators apply bottom up, run top down.
- An async function needs an `async def` wrapper that awaits it.

## 10. Object-oriented programming

```python
from dataclasses import dataclass, field

class Chai:
    shop = "Tea House"                # class attribute, shared

    def __init__(self, size):
        self.size = size              # instance attribute

    @property
    def price(self):
        return {"small": 10, "large": 20}[self.size]

    @classmethod
    def large(cls):                   # alternative constructor
        return cls("large")

    @staticmethod
    def is_hot():
        return True

    def __repr__(self):
        return f"Chai({self.size!r})"

class Masala(Chai):
    def __init__(self, size):
        super().__init__(size)
        self.spice = "masala"

Masala.large()                        # -> Chai('large')
Masala("small").price                 # -> 10
[c.__name__ for c in Masala.__mro__]  # -> ['Masala', 'Chai', 'object']

@dataclass
class Order:
    id: int
    items: list = field(default_factory=list)

Order(1)                              # -> Order(id=1, items=[])
```

- Four ideas: encapsulation, abstraction, inheritance, polymorphism.
- Inheritance is "is a"; composition is "has a" (prefer it).
- `_name` is private by convention; `__name` is name-mangled.
- `__str__` for users, `__repr__` for developers. `__eq__`, `__len__`, `__enter__` hook into syntax.

## 11. Exceptions and files

```python
class OutOfStock(Exception):
    pass

def buy(stock):
    try:
        if stock == 0:
            raise OutOfStock("no chai")
    except OutOfStock as error:
        return f"sorry: {error}"
    else:
        return "sold"                 # only when no error
    finally:
        print("thank you")            # always

buy(0), buy(1)                        # -> ('sorry: no chai', 'sold')

with open("menu.txt", "w", encoding="utf-8") as f:
    f.write("masala\n")
with open("menu.txt", encoding="utf-8") as f:
    lines = [line.strip() for line in f]
lines                                 # -> ['masala']
```

- Catch specific exceptions; never bare `except:`.
- Keep the cause: `raise AppError("...") from error`.
- `except*` handles an `ExceptionGroup` (3.11+).
- Modes: `r` read, `w` overwrite, `a` append, `x` create only, `b` binary.

## 12. Threads and processes

```python
import threading
from concurrent.futures import ThreadPoolExecutor

total, lock = 0, threading.Lock()

def add_one(_):
    global total
    with lock:                        # += is not atomic
        total += 1

with ThreadPoolExecutor(max_workers=4) as pool:
    list(pool.map(add_one, range(100)))
total                                 # -> 100
```

| Work | Use | Why |
|---|---|---|
| waiting (I/O), async libraries | `asyncio` | thousands of waits on one thread |
| waiting (I/O), blocking libraries | threads | the GIL is released while waiting |
| heavy calculation | processes | separate interpreter and GIL |

- The GIL does not make your code thread safe.
- Guard multiprocessing with `if __name__ == "__main__":`.
- Deadlock: take locks in the same order everywhere.
- A daemon thread is killed when the program exits.

## 13. Async

```python
import asyncio

async def brew(name, delay):
    await asyncio.sleep(delay)        # never time.sleep here
    return name

async def main():
    async with asyncio.timeout(1):
        async with asyncio.TaskGroup() as group:
            a = group.create_task(brew("mint", 0.02))
            b = group.create_task(brew("ginger", 0.01))
    together = await asyncio.gather(brew("a", 0), brew("b", 0))
    moved = await asyncio.to_thread(sum, [1, 2])   # blocking code off the loop
    return a.result(), b.result(), together, moved

asyncio.run(main())                   # -> ('mint', 'ginger', ['a', 'b'], 3)
```

- Calling a coroutine only creates it; `await` or a task runs it.
- `TaskGroup` cancels the others on failure; `gather` does not.
- Limit concurrency with `asyncio.Semaphore` or a fixed number of workers.

## 14. Pydantic (version 2)

```python
from pydantic import BaseModel, Field, ValidationError, field_validator, model_validator

class User(BaseModel):
    id: int
    name: str = Field(min_length=2)
    nickname: str | None = None

    @field_validator("name")
    @classmethod
    def tidy(cls, value):
        return value.title()

    @model_validator(mode="after")
    def check(self):
        return self

User(id="7", name="asha").model_dump()    # -> {'id': 7, 'name': 'Asha', 'nickname': None}
try:
    User.model_validate({"id": "x", "name": "a"})
except ValidationError as error:
    print(error.error_count())
```

- `model_dump`, `model_dump_json`, `model_validate`, `model_validate_json`.
- Settings from the environment: `pydantic-settings`.
- Use separate input and output models so secrets are not returned.

## 15. Command-line utilities

```python
from datetime import datetime
import secrets, string

int(" 42 "), "42".isdigit()           # -> (42, True)
divmod(10000, 3)                      # -> (3333, 1)
"".join(sorted("cab"))                # -> 'abc'
(ord("Z") - ord("A") + 1) % 26        # -> 0
stamp = datetime.now().strftime("%Y-%m-%d %H:%M")
password = "".join(secrets.choice(string.ascii_letters) for _ in range(12))
len(password)                         # -> 12
```

- `input()` returns `str`; convert inside `try`.
- Use `secrets`, not `random`, for passwords and tokens.
- A Caesar cipher and Base64 are not security.

## 16. Data handling

```python
import csv, json, os

with open("c.csv", "w", newline="", encoding="utf-8") as f:
    writer = csv.DictWriter(f, fieldnames=["name", "age"])
    writer.writeheader()
    writer.writerow({"name": "Asha", "age": 30})
with open("c.csv", newline="", encoding="utf-8") as f:
    rows = list(csv.DictReader(f))
rows                                  # -> [{'name': 'Asha', 'age': '30'}]
json.loads(json.dumps({1: (2, None)}))    # -> {'1': [2, None]}

with open("data.tmp", "w", encoding="utf-8") as f:
    json.dump(rows, f, indent=2)
os.replace("data.tmp", "data.json")   # crash-safe swap
```

- `load`/`dump` work with files; `loads`/`dumps` with strings.
- Encoding (anyone reverses), encryption (key reverses), hashing (one way).
- Every HTTP call: `requests.get(url, timeout=10)` then `raise_for_status()`.
- Secrets live in environment variables, not in code.

## 17. Web scraping and APIs

```python
from bs4 import BeautifulSoup
from urllib.parse import urljoin

soup = BeautifulSoup("<h2 class='t'><a href='/b/1'>Dune</a></h2>", "html.parser")
link = soup.select_one("h2.t a")
link.get_text(strip=True), link["href"]           # -> ('Dune', '/b/1')
soup.find("table"), soup.find_all("table")        # -> (None, [])
urljoin("https://example.com/list", link["href"]) # -> 'https://example.com/b/1'
```

- Look for an official API first; respect terms and `robots.txt`.
- Handle 429 with back-off and `Retry-After`.
- Zero results can mean the page layout changed: fail loudly.
- JavaScript pages: find the data request, or use Playwright.

## 18. Automation

```python
from pathlib import Path
import shutil, subprocess, sys

Path("out").mkdir(exist_ok=True)
Path("a.TXT").write_text("x")
for file in Path(".").glob("a.*"):
    target = Path("out") / file.name.lower()
    if not target.exists():           # never overwrite silently
        shutil.move(file, target)
[p.name for p in Path("out").iterdir()]           # -> ['a.txt']
done = subprocess.run([sys.executable, "-c", "print(1)"],
                      capture_output=True, text=True, check=True, timeout=30)
done.stdout                           # -> '1\n'
```

- Dry run first, log every change.
- Scheduled jobs: absolute paths, explicit environment, exit codes.
- Pass a list of arguments to `subprocess`; avoid `shell=True`.

## 19. Data science and machine learning

```python
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression

X, y = [[i] for i in range(10)], [2 * i + 1 for i in range(10)]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
model = LinearRegression().fit(X_train, y_train)
round(float(model.predict([[20]])[0]), 2)         # -> 41.0
round(float(model.score(X_test, y_test)), 2)      # -> 1.0
```

| Idea | Remember |
|---|---|
| regression / classification | number / category |
| data leakage | test or future information in training |
| Pipeline | preprocessing fitted on training data only |
| TF-IDF | frequent here, rare elsewhere = high score |
| imbalanced classes | precision, recall, F1, not accuracy |

- Streamlit reruns the whole script on every interaction; cache the model.

## 20. URL shortener project

```python
import secrets, sqlite3
from flask import Flask, redirect

db = sqlite3.connect(":memory:", check_same_thread=False)
db.execute("CREATE TABLE urls (code TEXT UNIQUE, url TEXT, visits INTEGER DEFAULT 0)")
code = secrets.token_urlsafe(4)
db.execute("INSERT INTO urls (code, url) VALUES (?, ?)", (code, "https://example.com"))

app = Flask(__name__)

@app.get("/<code>")
def go(code):
    row = db.execute("SELECT url FROM urls WHERE code = ?", (code,)).fetchone()
    if row is None:
        return "not found", 404
    db.execute("UPDATE urls SET visits = visits + 1 WHERE code = ?", (code,))
    return redirect(row[0])

client = app.test_client()
client.get(f"/{code}").status_code, client.get("/nope").status_code   # -> (302, 404)
```

- `GET` reads, `POST` changes. Redirect after a successful POST.
- `?` placeholders stop SQL injection; never build SQL with f-strings.
- 301 is cached by browsers (visits go uncounted); 302 is not by default.
- Before production: debug off, validate URLs, authentication, CSRF protection, real server.

## Last-minute list

| Question | One line |
|---|---|
| list or tuple | changes, or fixed record |
| `==` or `is` | equal value, or same object |
| mutable default | created once; use `None` |
| shallow or deep copy | shared inner objects, or copied |
| `*args`, `**kwargs` | extra positional tuple, extra keyword dict |
| generator | pauses at `yield`, lazy, used once |
| decorator | function that wraps a function |
| `@classmethod` or `@staticmethod` | gets `cls`, or gets nothing |
| MRO | class lookup order, `super()` follows it |
| GIL | one thread runs Python bytecode at a time |
| async or threads | switch at `await`, or at any time |
| process or thread | separate memory, or shared |

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Python course code](https://github.com/hiteshchoudhary/python-udemy) by Hitesh Choudhary, with corrections and additions.

</div>
