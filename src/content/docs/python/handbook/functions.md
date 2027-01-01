---
title: "Functions"
description: "Functions: a chapter of the Python handbook."
head: [{"tag":"title","content":"Functions | Python notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"5. Functions","order":6}
---

<nav class="doc-tabs" aria-label="Python documents" data-pagefind-ignore><a href="/python/handbook/" aria-current="true">Handbook</a><a href="/python/interview/">Interview</a><a href="/python/visual/">Visual guide</a><a href="/python/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python 3.13</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Python_Learning_Handbook.pdf">Handbook PDF</a></p>

**Course files:** `05_functions/` (12 files), and the course board

**Outputs checked with:** Python 3.13 on Windows

**Research date:** 2026-12-24

## 5.1 Why functions

**Concept.** A function is a named block of code that you define once and call many times. The course board's goals: understand the benefits, write reusable code with `def`, improve readability and traceability, and break large tasks into well-named steps.

### Syntax

```text
def function_name(parameters):
    """What it does."""
    body
    return value
```

`def` only **creates** the function. The body runs when you **call** it with `()`.

The board gives five reasons, each with a task.

## 5.2 Reducing code duplication

**Task:** a busy tea stall prints each customer's name and chai type: write `print_order(name, chai_type)` and call it for several customers.

**Course code:** [`05_functions/01_duplication.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/05_functions/01_duplication.py)

### Output

```text
Aman orderded masala chai!
Hitesh orderded Ginger chai!
Jia orderded Tulsi chai!
```

**Explanation.** One definition, three calls. To change the message you edit one line. **Typo:** "orderded" should be "ordered".

## 5.3 Splitting complex tasks

**Task:** build a cafe's monthly sales report: `generate_report()` calls fetch, filter and summarise functions.

**Course code:** [`05_functions/02_complex.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/05_functions/02_complex.py)

### Output

```text
Fetching the sales data
Filtering valid sales data
Summarizing sales data
Report is ready
```

**Explanation.** `generate_report` reads like a table of contents. (The board names `filter_valid_orders()`; the file uses `filter_valid_sales()`.)

## 5.4 Hiding implementation details

**Task:** `register_user()` calls `get_input()`, `validate_input()` and `save_to_db()`.

**Course code:** [`05_functions/03_hiding.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/05_functions/03_hiding.py)

### Output

```text
Getting user input
Validating the user info
saving to database
User registration complete
```

**Explanation.** The caller only needs `register_user()`. How data is saved can change without affecting it.

**Real functions pass data** through parameters and return values:

```python
def validate(email: str) -> str:
    email = email.strip().lower()
    if "@" not in email:
        raise ValueError("invalid email")
    return email

def register(email: str, database: list[str]) -> str:
    clean = validate(email)
    database.append(clean)
    return clean

users: list[str] = []
print(register("  Asha@Example.com ", users), users)
```

```text
asha@example.com ['asha@example.com']
```

## 5.5 Improving readability

**Task:** you sell different chai sizes: write `calculate_bill(cups, price_per_cup)` and use it for several orders.

**Course code:** [`05_functions/04_readability.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/05_functions/04_readability.py)

### Output

```text
45
Order for table 2:  100
```

**Explanation.** The function **returns** the total, so the caller decides whether to print it, store it or send it.

## 5.6 Improving traceability

**Task:** your shop adds 10% VAT to every order: write `add_vat(price, vat_rate)` and apply it to three prices.

**Course code:** [`05_functions/05_trace.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/05_functions/05_trace.py)

### Output

```text
Original: 100, Final with VAT: 110.0
Original: 150, Final with VAT: 165.0
Original: 200, Final with VAT: 220.0
```

**Explanation.** The tax rule lives in one place, so a wrong total can be traced to one function. For real money use `Decimal`:

```python
from decimal import ROUND_HALF_UP, Decimal

def add_vat(price: Decimal, rate: Decimal) -> Decimal:
    total = price * (100 + rate) / 100
    return total.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)

print(add_vat(Decimal("99.99"), Decimal("10")))
```

```text
109.99
```

## 5.7 Scopes and name resolution

**Concept.** A scope is the region where a name is visible. The course board introduces it with a story: a shop ("Global Sip") where the owner has a notepad and each team has its own notepad. Each function likewise keeps its own names.

Python searches in the **LEGB** order:

| Letter | Scope | Board description |
|---|---|---|
| L | Local | inside the function |
| E | Enclosing | the outer function, if nested |
| G | Global | top level of the script |
| B | Built-in | `print`, `len` and so on |

**Course code:** [`05_functions/06_scopes.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/05_functions/06_scopes.py)

### Output

```text
Inside function Masala
Outside function: Lemon
Inner: Ginger
Outer:  lemon
Global : Tulsi
```

**Explanation.** Assigning inside a function creates a **new local** name. Neither the outer nor the global variable changes.

### `nonlocal`: rebind the enclosing name

**Course code:** [`05_functions/07_nonlocal.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/05_functions/07_nonlocal.py)

### Output

```text
After kitchen update Kesar
```

**Explanation.** `kitchen` changes `update_order`'s variable. The global `chai_type = "ginger"` is untouched.

### `global`: rebind the module name

**Course code:** [`05_functions/08_global_scope.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/05_functions/08_global_scope.py)

### Output

```text
Final global chai:  Irnai
```

**Explanation.** `global` skips the enclosing scopes and rebinds the module-level name. ("Irnai" looks like a typo for "Irani".)

### Important points

- Reading an outer name needs no keyword; **assigning** to it does.
- Prefer parameters and return values to `global`.
- Assigning anywhere in a function makes the name local for the whole function:

```python
count = 0

def increment():
    count = count + 1

try:
    increment()
except UnboundLocalError:
    print("count is local here, and not yet assigned")
```

```text
count is local here, and not yet assigned
```

## 5.8 Parameters and arguments

**Concept.** A **parameter** is the name in the definition; an **argument** is the value you pass. The course board shows that any object can be passed (`2`, `"hitesh"`, `[1, 2, 3]`) and lists `args` and `kwargs`.

### Syntax

```text
def f(a, b=2, *args, c, d=4, **kwargs):
def f(positional_only, /, either, *, keyword_only):
```

**Course code:** [`05_functions/09_input_params.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/05_functions/09_input_params.py)

### Output

```text
[1, 42, 3]
Darjeeling Yes Low
Green No Medium
Ingredients ('Cinnamon', 'Cardmom')
Extras {'sweetener': 'Honey', 'foam': 'yes'}
[]
[]
```

### Explanation

1. The list is passed as a **reference to the same object**, so `cup[1] = 42` changes the caller's list.
2. `make_chai` is called first by position, then by keyword (order no longer matters).
3. `*ingredients` collects extra positional arguments in a tuple; `**extras` collects extra keyword arguments in a dictionary.
4. `order=None` avoids a shared default list.

**⚠️ Notes.** The `append` line was dropped from the final `chai_order`, so it only prints `[]`. "Cardmom" should be "Cardamom".

### Rebinding does not affect the caller

```python
def change(items):
    items = [0]

data = [1]
change(data)
print(data)
```

```text
[1]
```

### Unpacking and keyword-only parameters

```python
def connect(host, port, *, timeout=5.0):
    return f"{host}:{port} timeout={timeout}"

print(connect(*["db", 5432], **{"timeout": 2.0}))
```

```text
db:5432 timeout=2.0
```

## 5.9 Return values

The course board: nothing returns `None` implicitly; you can return one value, several values, or leave early.

**Course code:** [`05_functions/10_return.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/05_functions/10_return.py)

### Output

```text
None
120
Sorry, chai over
Chai is ready
Sold:  100
Remaining:  20
```

### Explanation

1. `pass` does nothing, so the function returns `None`.
2. `return` ends the function immediately.
3. `return 100, 20, 10` returns **one tuple**, which is then unpacked.

**⚠️ Issue.** `print("chai")` after the final `return` can never run.

## 5.10 Types of functions

The course board lists **pure vs impure**, **recursive** and **lambda** (anonymous) functions.

**Course code:** [`05_functions/11_types_of_functions.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/05_functions/11_types_of_functions.py)

### Output

```text
3
2
1
0
All cups poured
['light', 'ginger']
```

### Explanation

- **Pure:** the result depends only on the arguments and nothing outside changes. `pure_chai` is pure; `impure_chai` changes a global.
- **Recursive:** `pour_chai` calls itself with `n - 1` until the **base case** `n == 0`. The course board traces 3, 2, 1, 0.
- **Lambda:** a one-expression function, here used to filter out `"kadak"`.

**⚠️ Issues.** `pour_chai(-1)` never reaches zero and raises `RecursionError`; test `n <= 0`. Python does not optimise tail calls, so use a loop for large `n`.

```python
orders = [("Asha", 40), ("Ravi", 25)]
print(sorted(orders, key=lambda order: order[1]))
```

```text
[('Ravi', 25), ('Asha', 40)]
```

Use `lambda` for short throwaway keys; give anything bigger a `def` and a name.

## 5.11 Docstrings and built-in help

The course board lists "built-in in Python" and `__doc__`.

**Course code:** [`05_functions/12_built_in.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/05_functions/12_built_in.py)

### Output

```text
Return the flavor of chai.
chai_flavor
Help on built-in function len in module builtins:

len(obj, /)
    Return the number of items in a container.
```

**Explanation.** The first string in a function is its **docstring**, stored in `__doc__`. `__name__` is the function's name, and `help()` prints documentation.

**⚠️ Notes.** `chai="ginger"` is unused. `generate_bill` is never called, and its docstring has small spelling slips.

```python
def generate_bill(chai: int = 0, samosa: int = 0) -> tuple[int, str]:
    """Return the total and a thank-you message.

    Args:
        chai: Number of cups at 10 rupees each.
        samosa: Number of samosas at 15 rupees each.
    """
    return chai * 10 + samosa * 15, "Thank you"

print(generate_bill(chai=2, samosa=1))
print(max([3, 9, 4]), sum([1, 2]), abs(-4), round(2.5), divmod(17, 5))
```

```text
(35, 'Thank you')
9 3 4 2 (3, 2)
```

`round(2.5)` is `2`: ties go to the even number.

## 5.12 Functions are objects

A function can be stored, passed and returned. This is the basis of callbacks and decorators (Chapter 9).

```python
def make_greeter(greeting):
    def greet(name):
        return f"{greeting}, {name}"

    return greet

hello = make_greeter("Namaste")
print(hello("Asha"))
```

```text
Namaste, Asha
```

`greet` remembers `greeting` after `make_greeter` has finished. This is a **closure**.

## 5.13 Modern tools and alternatives

| Need | Tool | Worth learning? |
|---|---|---|
| Describe inputs and outputs | type hints | Yes, essential for FastAPI |
| Check them | mypy 2.5.0 or Pyright | Yes |
| Cache results | `functools.cache` / `lru_cache` | Yes |
| Pre-fill arguments | `functools.partial` | Yes |
| Lint docstrings and unused code | Ruff 0.17.8 | Yes |
| Generic functions | `def fT -> T` (3.12) | Later |

```python
from functools import cache, partial

@cache
def fib(n: int) -> int:
    return n if n < 2 else fib(n - 1) + fib(n - 2)

def first[T](items: list[T]) -> T:
    return items[0]

price_with_vat = partial(lambda rate, price: price * (100 + rate) / 100, 10)
print(fib(60), first(["a", "b"]), price_with_vat(100))
```

```text
1548008755920 a 110.0
```

**Recent change:** since Python 3.14, annotations are no longer evaluated when the function is defined.

**Not relevant here:** package managers, migrations, deployment.

## 5.14 Real-world industry implementation

The code here is **illustrative**, written for these notes.

### A. Basic

```python
def total(cups, price):
    return cups * price

print(total(2, 15))
```

```text
30
```

### B. Practical: a reusable validator

```python
def clean_page(page: int = 1, size: int = 20, *, max_size: int = 100) -> tuple[int, int]:
    """Return (offset, limit) for a paginated query."""
    page = max(page, 1)
    size = min(max(size, 1), max_size)
    return (page - 1) * size, size

print(clean_page(3, 500))
```

```text
(200, 100)
```

### C. Production style: dependencies passed as arguments

```text
shop/
    src/shop/
        registration.py   business logic
        api.py            HTTP layer
    tests/test_registration.py
```

```python
# file: shop/src/shop/__init__.py
"""User registration."""
```

```python
# file: shop/src/shop/registration.py
from collections.abc import Callable

class AlreadyRegistered(Exception):
    pass

def register_user(
    email: str,
    *,
    exists: Callable[[str], bool],
    save: Callable[[str], int],
    notify: Callable[[str], None],
) -> int:
    email = email.strip().lower()
    if exists(email):
        raise AlreadyRegistered(email)
    user_id = save(email)
    notify(email)
    return user_id
```

```python
# file: shop/tests/test_registration.py
import pytest

from shop.registration import AlreadyRegistered, register_user

def test_registers_and_notifies():
    saved, sent = [], []
    user_id = register_user(
        " A@x.com ", exists=saved.__contains__,
        save=lambda e: saved.append(e) or len(saved), notify=sent.append,
    )
    assert (user_id, saved, sent) == (1, ["a@x.com"], ["a@x.com"])

def test_rejects_duplicate():
    with pytest.raises(AlreadyRegistered):
        register_user("a@x.com", exists=lambda e: True, save=lambda e: 1, notify=print)
```

```python
# file: shop/src/shop/api.py
from fastapi import BackgroundTasks, FastAPI, HTTPException

from shop.registration import AlreadyRegistered, register_user

app = FastAPI()
USERS: list[str] = []

def send_welcome(email: str) -> None:
    print("welcome", email)

@app.post("/users", status_code=201)
def create_user(email: str, tasks: BackgroundTasks) -> dict[str, int]:
    try:
        user_id = register_user(
            email,
            exists=USERS.__contains__,
            save=lambda e: USERS.append(e) or len(USERS),
            notify=lambda e: tasks.add_task(send_welcome, e),
        )
    except AlreadyRegistered as error:
        raise HTTPException(409, "already registered") from error
    return {"id": user_id}
```

The logic and tests were run. `api.py` was **not run**, and its in-memory list is only a stand-in for a database.

### D. Why it is written this way

| Choice | Problem it solves |
|---|---|
| Functions passed in | Tests need no database or mail server |
| Keyword-only parameters | Three callables cannot be mixed up |
| Own exception | Business code knows nothing about HTTP |
| Background task for email | The response does not wait for the mail server |

**In production:** `exists` then `save` can race between two requests, so add a unique constraint in the database. Use a task queue if the email must not be lost.

**GenAI and RAG:** "tool calling" means the model picks one of your functions and its arguments. Names, type hints and docstrings become the tool's description. Always validate the arguments and allow only listed functions.

```python
def get_price(size: str) -> int:
    """Return the price of a chai size."""
    return {"small": 10, "large": 20}[size]

TOOLS = {"get_price": get_price}
call = {"name": "get_price", "arguments": {"size": "large"}}
print(TOOLS[call["name"]](**call["arguments"]))
```

```text
20
```

**Real project to study:** the [FastAPI full-stack template](https://github.com/fastapi/full-stack-fastapi-template) keeps database operations in separate functions.

## 5.15 Practice questions with solutions

The five board tasks are solved in sections 5.2 to 5.6. These are **additional**.

**Practice question 5.1:** Write a function that accepts any number of prices and returns their total.

### Solution

```python
def total(*prices: float) -> float:
    return sum(prices)

print(total(10, 15, 20), total())
```

```text
45 0
```

**Practice question 5.2:** Write a recursive function that reverses a string.

### Solution

```python
def reverse(text: str) -> str:
    return text if len(text) < 2 else reverse(text[1:]) + text[0]

print(reverse("chai"))
```

```text
iahc
```

**Practice question 5.3:** Write a counter using a closure, so that each call returns the next number.

### Solution

```python
def counter():
    count = 0

    def tick():
        nonlocal count
        count += 1
        return count

    return tick

tick = counter()
print(tick(), tick(), tick())
```

```text
1 2 3
```

## 5.16 Interview preparation and FAQs

### Beginner

**Interview question 5.1:** What is the difference between a parameter and an argument?

### Answer

The name in the definition versus the value passed.

**Follow-up question:** What are keyword arguments?

**Follow-up answer:** Arguments passed by naming the parameter, as in `f(size=2)`; their order then does not matter.

**Interview question 5.2:** What is the difference between `print` and `return`?

### Answer

`print` shows text; `return` hands a value to the caller.

**Follow-up question:** What does a function without `return` give?

**Follow-up answer:** `None`.

**Interview question 5.3:** What are `*args` and `**kwargs` in a function definition?

### Answer

kwargs`?**

Extra positional arguments as a tuple, extra keyword arguments as a dictionary. The names are a convention.

**Follow-up question:** What do `*` and `**` do in a call?

**Follow-up answer:** Unpack.

### Intermediate

**Interview question 5.4:** Is Python pass-by-value or pass-by-reference?

### Answer

Neither exactly: the parameter is bound to the same object ("pass by assignment"). Mutation is visible to the caller; rebinding is not.

**Follow-up question:** Give an example of a change the caller sees and of one it does not.

**Follow-up answer:** Running `items.append(1)` inside the function changes the caller's list. Running `items = [0]` only rebinds the local name, so the caller sees nothing (section 5.8).

**Interview question 5.5:** What is wrong with the definition `def f(items=[])`?

### Answer

The default is evaluated once and shared between calls. Use `None`.

```python
import datetime

def stamp(at=datetime.datetime.now()):
    return at

print(stamp() is stamp())
```

```text
True
```

**Follow-up question:** When are defaults evaluated?

**Follow-up answer:** At definition.

**Interview question 5.6:** What is a closure?

### Answer

A function that remembers names from the enclosing scope.

**Follow-up question:** Where are they used?

**Follow-up answer:** Decorators, factories.

**Interview question 5.7:** What do `/` and `*` mean in a function signature?

### Answer

Parameters before `/` are positional-only; after `*`, keyword-only.

**Follow-up question:** Why make a flag keyword-only?

**Follow-up answer:** So the call is readable.

### Advanced

**Interview question 5.8:** When is it wrong to cache a function with `lru_cache`?

### Answer

When the function has side effects, depends on changing data, takes unhashable arguments, or returns a mutable object that callers change.

**Follow-up question:** How do you clear it?

**Follow-up answer:** `cache_clear()`.

**Interview question 5.9:** Why can deep recursion fail in Python?

### Answer

Each call adds a stack frame and Python limits the depth (about 1000 by default).

**Follow-up question:** How do you fix it?

**Follow-up answer:** Use a loop or an explicit stack.

**Interview question 5.10:** What effect does a type hint have while the program is running?

### Answer

Nothing by itself; tools and libraries read it.

**Follow-up question:** How does FastAPI use it?

**Follow-up answer:** Parsing and validating requests.

### Scenario-based

**Interview question 5.11:** A 300-line function is hard to test. How do you approach it?

### Answer

Add tests for current behaviour, then extract pure pieces one at a time and pass external services in as arguments.

**Follow-up question:** How do you name the extracted pieces?

**Follow-up answer:** With a verb and a noun that say what each does, such as `validate_order` or `calculate_total`.

**Interview question 5.12:** Data from one user's request appears in another user's response. Where do you look?

### Answer

Module globals, mutable defaults and caches.

**Follow-up question:** Why do globals break with several workers?

**Follow-up answer:** Each process has its own copy.

### Tricky

**Interview question 5.13:** What does the following code print, and why?

```python
def add(item, box=[]):
    box.append(item)
    return box

a = add(1)
b = add(2)
print(a, b, a is b)
```

### Answer

```text
[1, 2] [1, 2] True
```

**Interview question 5.14:** What does the following code print, and why?

```python
x = "global"

def outer():
    x = "outer"

    def inner():
        print(x)

    inner()
    x = "changed"
    inner()

outer()
```

### Answer

```text
outer
changed
```

Closures look the name up when the inner function **runs**.

**FAQ 5.1:** How long should a function be?

**Answer:** Long enough to do one thing that its name describes.

**FAQ 5.2:** Can a function return different types?

**Answer:** Yes, but it makes callers' lives harder; prefer one type, or `X | None`.

## 5.17 Common mistakes, best practices and revision

| Mistake | Do this instead |
|---|---|
| Mutable default | `None`, then create inside |
| Relying on `global` | Parameters and return values |
| Printing instead of returning | Return, and let the caller print |
| Forgetting `()` | `f` is the object, `f()` calls it |
| Missing base case | Handle every input, including negatives |
| Vague names such as `do_stuff` | Verb and noun: `calculate_bill` |

**Revision:** `def` defines, `()` calls; LEGB order; `nonlocal` and `global` rebind; `*args` and `**kwargs` collect; every function returns something; pure functions are easiest to test.

## References

- [Defining functions](https://docs.python.org/3/tutorial/controlflow.html#defining-functions)
- [Naming and binding (scopes)](https://docs.python.org/3/reference/executionmodel.html)
- [functools](https://docs.python.org/3/library/functools.html)
- [PEP 257: docstrings](https://peps.python.org/pep-0257/)
- [What's new in Python 3.14](https://docs.python.org/3.14/whatsnew/3.14.html)
- [FastAPI background tasks](https://fastapi.tiangolo.com/tutorial/background-tasks/)

The "What's new" page was checked today; the other links are standard pages that were not re-read.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Python course code](https://github.com/hiteshchoudhary/python-udemy) by Hitesh Choudhary, with corrections and additions.

</div>
