---
title: "Exceptions and File Handling"
description: "Exceptions and File Handling: a chapter of the Python handbook."
head: [{"tag":"title","content":"Exceptions and File Handling | Python notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"11. Exceptions and File Handling","order":12}
---

<nav class="doc-tabs" aria-label="Python documents" data-pagefind-ignore><a href="/python/handbook/" aria-current="true">Handbook</a><a href="/python/interview/">Interview</a><a href="/python/visual/">Visual guide</a><a href="/python/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python 3.13</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Python_Learning_Handbook.pdf">Handbook PDF</a></p>

**Course files:** `11_exceptions/` (8 files and `order.txt`), and the course board

**Outputs checked with:** Python 3.13 on Windows

**Research date:** 2026-12-24

## 11.1 What an exception is

**Concept.** An exception is an error raised while a program runs. Unhandled, it stops the program and prints a **traceback**. The course board's images: spilt milk, a missing ingredient, a skipped brew step: things you should **handle**.

| Common exception (board) | Cause |
|---|---|
| `IndexError` | position outside a list |
| `KeyError` | missing dictionary key |
| `ZeroDivisionError` | dividing by zero |
| `TypeError` | wrong type for an operation |
| `NameError` | unknown name |

A **syntax error** is different: the program never starts.

**Course code:** [`11_exceptions/01_basic.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/11_exceptions/01_basic.py)

### Output

```text
IndexError: list index out of range
```

**Explanation.** The list has positions 0 and 1 only. This file crashes on purpose.

## 11.2 `try` and `except`

### Syntax

```text
try:
    code that may fail
except SomeError as error:
    handle it
else:
    runs only if nothing failed
finally:
    always runs
```

**Course code:** [`11_exceptions/02_try_except.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/11_exceptions/02_try_except.py)

### Output

```text
The key that you are tying to access does not exists
Hello chai code
```

**Explanation.** The `KeyError` is caught and the program continues. ("tying" should be "trying".) When a missing key is normal, `menu.get("elaichi")` is simpler.

## 11.3 `else` and `finally`

**Course code:** [`11_exceptions/03_complex_try.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/11_exceptions/03_complex_try.py)

### Output

```text
Preparing masala chai...
masala chai is served
Next customer please
Preparing unknown chai...
Error:  We don't know that flavor
Next customer please
```

**Explanation.** For `"masala"`: `try`, `else`, `finally`. For `"unknown"`: `try`, `except`, `finally`.

**⚠️** Do not `return` inside `finally`: it silently discards the exception. Python 3.14 warns about this.

## 11.4 Several exception types

**Course code:** [`11_exceptions/04_multiple_exception.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/11_exceptions/04_multiple_exception.py)

### Output

```text
Sorry that chai is not on menu
total cost is twotwotwotwotwotwotwotwotwotwotwotwotwotwotwotwotwotwotwotwo
```

**Explanation.** Each `except` handles one kind.

**⚠️ Hidden trap.** `price * quantity` with `quantity="two"` does **not** raise for an integer price: `20 * "two"` repeats the string 20 times. That is why the output shows a long string instead of the message.

### Corrected version

```python
def process_order(item, quantity):
    try:
        price = {"masala": 20}[item]
    except KeyError:
        print("Sorry, that chai is not on the menu")
        return
    if not isinstance(quantity, int) or quantity < 1:
        print("Quantity must be a positive whole number")
        return
    print(f"total cost is {price * quantity}")

process_order("ginger", 2)
process_order("masala", "two")
process_order("masala", 3)
```

```text
Sorry, that chai is not on the menu
Quantity must be a positive whole number
total cost is 60
```

One handler may catch several types: `except (KeyError, TypeError):`. Python 3.14 also allows `except KeyError, TypeError:` when there is no `as`.

## 11.5 Raising exceptions

**Course code:** [`11_exceptions/05_custom_exceptions.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/11_exceptions/05_custom_exceptions.py)

### Output

```text
ValueError: Unsupported chai flavor...
```

**Explanation.** `raise` signals that the function cannot do its job. "elaichai" looks like a typo for "elaichi", so correct spelling would be rejected. Despite the file name, `ValueError` is a built-in exception, not a custom one.

## 11.6 Custom exceptions

**Course code:** [`11_exceptions/06_custom_except_two.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/11_exceptions/06_custom_except_two.py)

### Output

```text
OutOfIngredientsError: Missing milk or sugar
```

**Explanation.** Subclass `Exception` (not `BaseException`). A clear name lets callers catch exactly this problem.

## 11.7 Putting it together

**Course code:** [`11_exceptions/07_complete_order.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/11_exceptions/07_complete_order.py)

### Output

```text
Error:  that chai is not available
Thank you for visiting chaicode!
Error:  Number of cups must be an integer
Thank you for visiting chaicode!
Your bill for 3 cups of ginger chai: rupees 120
Thank you for visiting chaicode!
```

**Explanation.** Three calls show a wrong flavour, a wrong type and success. `finally` runs every time.

**Note.** `except Exception` also catches your own programming bugs. Catch the errors you expect:

```python
class InvalidChaiError(Exception):
    pass

def bill(flavor: str, cups: int) -> int:
    menu = {"masala": 20, "ginger": 40}
    if flavor not in menu:
        raise InvalidChaiError(f"{flavor} is not available")
    return menu[flavor] * cups

for order in [("mint", 2), ("ginger", 3)]:
    try:
        print(bill(*order))
    except InvalidChaiError as error:
        print("Error:", error)
```

```text
Error: mint is not available
120
```

## 11.8 Chaining, re-raising and notes

```python
class ConfigError(Exception):
    pass

try:
    try:
        int("abc")
    except ValueError as error:
        raise ConfigError("PORT must be a number") from error
except ConfigError as error:
    print(error, "| caused by", type(error.__cause__).__name__)
```

```text
PORT must be a number | caused by ValueError
```

A bare `raise` inside `except` re-raises the current exception. `error.add_note("...")` (3.11) attaches extra context.

## 11.9 Files and `with`

**Course code:** [`11_exceptions/08_file_handling.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/11_exceptions/08_file_handling.py)

### Output

```text
(no output)
```

**Explanation.** The commented version closes the file in `finally`; `with` does the same automatically. The course board shows how: `__enter__` on entry and `__exit__` on the way out, even after an error.

| Mode | Meaning |
|---|---|
| `r` | read (default) |
| `w` | write, **erasing** old content |
| `a` | append |
| `x` | create; fail if it exists |
| `b` | binary, added to another mode |

**Always give the encoding** (before Python 3.15 the default depended on the system):

```python
from pathlib import Path
from tempfile import TemporaryDirectory

with TemporaryDirectory() as folder:
    path = Path(folder, "order.txt")
    path.write_text("masala - 2\n", encoding="utf-8")
    with path.open("a", encoding="utf-8") as file:
        file.write("ginger - 4\n")
    with path.open(encoding="utf-8") as file:
        for line in file:          # one line at a time
            print(line.rstrip())
```

```text
masala - 2
ginger - 4
```

### CSV and JSON

```python
import csv
import io
import json

buffer = io.StringIO()
writer = csv.writer(buffer, lineterminator="\n")
writer.writerows([["item", "cups"], ["masala", 2]])
print(buffer.getvalue().strip())
print(json.loads(json.dumps({"item": "masala", "cups": 2})))
```

```text
item,cups
masala,2
{'item': 'masala', 'cups': 2}
```

## 11.10 Exception groups

Since 3.11, several errors can travel together and be handled with `except*`.

```python
try:
    raise ExceptionGroup("orders", [ValueError("bad size"), KeyError("mint")])
except* ValueError as group:
    print("value errors:", len(group.exceptions))
except* KeyError as group:
    print("key errors:", len(group.exceptions))
```

```text
value errors: 1
key errors: 1
```

`asyncio.TaskGroup` uses them (Chapter 13).

## 11.11 Modern tools and alternatives

| Need | Option |
|---|---|
| Ignore one expected error | `contextlib.suppress` |
| Paths | `pathlib` |
| Logs with traceback | `logging.exception` |
| Track errors in production | a service such as Sentry |
| Catch bare `except` in review | Ruff rules `E722`, `BLE`, `B` |

**Recent change (3.15):** `AttributeError` messages give more helpful suggestions.

**Not relevant here:** package managers, databases.

## 11.12 Real-world industry implementation

The code here is **illustrative**, written for these notes.

### A. Basic

```python
try:
    print(int("12"))
except ValueError:
    print("not a number")
```

```text
12
```

### B. Practical: safe file write

```python
import json
import os
from pathlib import Path
from tempfile import TemporaryDirectory

def save_json(path: Path, data: dict) -> None:
    temporary = path.with_suffix(".tmp")
    temporary.write_text(json.dumps(data), encoding="utf-8")
    os.replace(temporary, path)          # swap in one step

with TemporaryDirectory() as folder:
    target = Path(folder, "menu.json")
    save_json(target, {"tea": 20})
    print(target.read_text(encoding="utf-8"))
```

```text
{"tea": 20}
```

A crash during writing leaves the old file intact.

### C. Production style: errors mapped at the edge

```text
shop/
    src/shop/
        errors.py     application errors
        orders.py     business logic
        api.py        turns errors into HTTP responses
    tests/test_orders.py
```

```python
# file: shop/src/shop/__init__.py
"""Chai shop."""
```

```python
# file: shop/src/shop/errors.py
class ShopError(Exception):
    """Base class for expected errors."""

class NotOnMenu(ShopError):
    pass
```

```python
# file: shop/src/shop/orders.py
from shop.errors import NotOnMenu

MENU = {"masala": 20}

def price_of(item: str, cups: int) -> int:
    try:
        return MENU[item] * cups
    except KeyError as error:
        raise NotOnMenu(f"{item} is not on the menu") from error
```

```python
# file: shop/tests/test_orders.py
import pytest

from shop.errors import NotOnMenu, ShopError
from shop.orders import price_of

def test_price():
    assert price_of("masala", 2) == 40

def test_unknown_item():
    with pytest.raises(NotOnMenu, match="mint"):
        price_of("mint", 1)
    assert issubclass(NotOnMenu, ShopError)
```

```python
# file: shop/src/shop/api.py
import logging

from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse

from shop.errors import NotOnMenu
from shop.orders import price_of

app = FastAPI()
log = logging.getLogger(__name__)

@app.exception_handler(NotOnMenu)
async def not_on_menu(request: Request, error: NotOnMenu) -> JSONResponse:
    return JSONResponse(status_code=404, content={"detail": str(error)})

@app.get("/price")
def price(item: str, cups: int = 1) -> dict[str, int]:
    return {"total": price_of(item, cups)}
```

The logic and tests were run; `api.py` was **not run**.

### D. Why it is written this way

| Choice | Problem it solves |
|---|---|
| Common base class | Catch all expected errors at once |
| `from error` | The original cause stays in the logs |
| One handler in the web layer | Endpoints stay free of `try` blocks |
| Unexpected errors not caught | They are logged as 500s and get fixed |

**In production:** never send tracebacks or secrets to clients; retry only temporary failures; validate uploaded file names, sizes and types, and never build a path directly from user input.

**Real project to study:** the [FastAPI full-stack template](https://github.com/fastapi/full-stack-fastapi-template) raises HTTP exceptions in its routes.

## 11.13 Practice, interview questions and FAQs

### Practice

**Practice question 11.1:** Write a function that divides two numbers and returns `None` when the divisor is zero.

### Solution

```python
def divide(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return None

print(divide(6, 3), divide(1, 0))
```

```text
2.0 None
```

**Practice question 11.2:** Write a loop that keeps asking the user until they type a whole number.

### Solution

```python
# input: abc, 7
while True:
    try:
        cups = int(input("Cups: "))
        break
    except ValueError:
        print("Enter a whole number")
print(cups)
```

```text
Cups: abc
Enter a whole number
Cups: 7
7
```

### Beginner

**Interview question 11.3:** What is the difference between a syntax error and an exception?

### Answer

Syntax errors stop the program before it runs; exceptions happen while running.

**Follow-up question:** How do you read a traceback?

**Follow-up answer:** Bottom line first.

**Interview question 11.4:** When does a `finally` block run?

### Answer

Always, including after `return` or an exception.

### Intermediate

**Interview question 11.5:** Why should you avoid a bare `except:`?

### Answer

It also catches `KeyboardInterrupt` and `SystemExit`.

**Follow-up question:** What should you write instead?

**Follow-up answer:** Name the exceptions you expect. If you must catch broadly, use `except Exception`, log it and re-raise.

**Interview question 11.6:** What is the difference between the LBYL and EAFP styles?

### Answer

"Look before you leap" checks first; "easier to ask forgiveness" tries and catches. Python favours EAFP, which also avoids check-then-use races with files.

**Interview question 11.7:** How does the `with` statement work?

### Answer

It calls `__enter__` and guarantees `__exit__`.

**Follow-up question:** What if `__exit__` returns `True`?

**Follow-up answer:** The exception is suppressed.

### Advanced

**Interview question 11.8:** What is the difference between `raise X from Y` and `raise X from None`?

### Answer

Records the cause, or hides the earlier context.

**Interview question 11.9:** When do you need an `ExceptionGroup`?

### Answer

When concurrent tasks can fail together.

### Scenario-based

**Interview question 11.10:** An import job stops because of one bad row. How should it behave instead?

### Answer

Catch per row, record the line number and reason, continue, and report a summary.

**Follow-up question:** When should the job stop instead of continuing?

**Follow-up answer:** When the failure affects every row, such as a lost database connection or a wrong file format, or when partial data would be harmful.

**Interview question 11.11:** Errors disappear without a trace in production. How do you find the cause?

### Answer

Search for `except: pass`; log with traceback and re-raise.

### Tricky

**Interview question 11.12:** What does the following code print, and why?

```python
def f():
    try:
        return "try"
    finally:
        print("finally")

print(f())
```

### Answer

```text
finally
try
```

**FAQ 11.1:** Should every function have `try`?

**Answer:** No. Catch where you can do something useful.

## 11.14 Common mistakes, best practices and revision

| Mistake | Do this instead |
|---|---|
| `except: pass` | Catch a named error and log it |
| Huge `try` block | Only the risky lines |
| No encoding | `encoding="utf-8"` |
| `w` when you meant append | `a` |
| Forgetting to close | `with` |

**Revision:** `try`, `except`, `else`, `finally`; `raise ... from`; custom classes from `Exception`; `with` closes resources.

## References

- [Errors and exceptions](https://docs.python.org/3/tutorial/errors.html)
- [Built-in exceptions](https://docs.python.org/3/library/exceptions.html)
- [open](https://docs.python.org/3/library/functions.html#open)
- [PEP 654: exception groups](https://peps.python.org/pep-0654/)
- [PEP 758: except without brackets](https://peps.python.org/pep-0758/)
- [PEP 686: UTF-8 mode by default](https://peps.python.org/pep-0686/)

Python 3.14 and 3.15 changes were checked against the "What's new" pages today, except PEP 686, which is from earlier knowledge; the other links were not re-read.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Python course code](https://github.com/hiteshchoudhary/python-udemy) by Hitesh Choudhary, with corrections and additions.

</div>
