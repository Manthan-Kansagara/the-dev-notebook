---
title: "Conditionals"
description: "Conditionals: a chapter of the Python handbook."
head: [{"tag":"title","content":"Conditionals | Python notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"3. Conditionals","order":4}
---

<nav class="doc-tabs" aria-label="Python documents" data-pagefind-ignore><a href="/python/handbook/" aria-current="true">Handbook</a><a href="/python/interview/">Interview</a><a href="/python/visual/">Visual guide</a><a href="/python/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python 3.13</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Python_Learning_Handbook.pdf">Handbook PDF</a></p>

**Course files:** `03_conditionals/` (6 files), and the course board

**Outputs checked with:** Python 3.13 on Windows (typed values shown after each prompt are sample input)

**Research date:** 2026-12-24

## 3.1 Making decisions with `if`

**Concept.** A conditional runs code only when something is true. The course board's flowchart shows the idea: **are there tea leaves?** If yes, carry on and make the tea; if no, buy some first.

```text
      tea leaves?
     /           \
   no             yes
   |               |
buy tea leaves   do nothing extra
     \           /
       make tea
```

### Syntax

```text
if condition:
    ...
elif other_condition:       any number of these
    ...
else:                       optional
    ...
```

**Comparison operators:** `==` `!=` `<` `<=` `>` `>=` `in` `not in` `is` `is not`.

**Logical operators:** `and`, `or`, `not`.

**Task from the course board (smart kettle):** remind the user only when the kettle has finished boiling. Variable `kettle_boiled = True`; message `"Kettle done! Time to make chai!"`.

**Course code:** [`03_conditionals/mini_story_1.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/03_conditionals/mini_story_1.py)

### Output

```text
(no output)
```

### ⚠️ Issues

1. The file sets `kettle_boiled = False`, so it prints nothing. The board asks for `True`.
2. "Kellle" is a typo for "Kettle".

### Corrected version

```python
kettle_boiled = True

if kettle_boiled:
    print("Kettle done! Time to make chai!")
```

```text
Kettle done! Time to make chai!
```

**Important points.** Write `if kettle_boiled:`, not `if kettle_boiled == True:`. A condition can be any object: empty values and zero count as false (Chapter 2).

## 3.2 `or` / `and`: combining conditions

**Task from the course board (snack suggestion):** take a snack as input. Confirm cookies or samosa; otherwise say it is unavailable.

**Course code:** [`03_conditionals/snak_suggestion.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/03_conditionals/snak_suggestion.py)

### Output

```text
Enter your preferred snack: Samosa
Great Choice! We'll serve you samosa
```

### Explanation

1. `input()` always returns a **string**.
2. `.lower()` makes `Samosa` and `samosa` equal.
3. `or` is true when either comparison is true.

**⚠️ Common trap.** This is always true, because a non-empty string counts as true:

```python
snack = "pizza"
print(bool(snack == "cookies" or "samosa"))
print(snack in {"cookies", "samosa"})
```

```text
True
False
```

**Better version** (also ignores stray spaces; the file name `snak_suggestion.py` should be `snack_suggestion.py`):

```python
# input:  Cookies 
snack = input("Enter your preferred snack: ").strip().lower()

if snack in {"cookies", "samosa"}:
    print(f"Great choice! We'll serve you {snack}")
else:
    print("Sorry, we only serve cookies or samosa with tea")
```

```text
Enter your preferred snack: Cookies
Great choice! We'll serve you cookies
```

## 3.3 `if` / `elif` / `else` chains

**Task from the course board (tea stall):** input `small`, `medium` or `large`; prices ₹10, ₹15, ₹20; otherwise `"Unknown cup size"`.

**Course code:** [`03_conditionals/chai_price_calculator.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/03_conditionals/chai_price_calculator.py)

### Output

```text
Choose your cup size (small/medium/large): medium
Price is 15 rupees
```

**Explanation.** Python checks the conditions from the top and runs only the **first** true block. `else` catches everything else.

**Small inconsistency:** the large branch prints `price` with a lower-case `p`.

### Data-driven version

```python
# input: large
PRICES = {"small": 10, "medium": 15, "large": 20}

size = input("Choose your cup size: ").strip().lower()
price = PRICES.get(size)

if price is None:
    print("Unknown cup size")
else:
    print(f"Price is {price} rupees")
```

```text
Choose your cup size: large
Price is 20 rupees
```

Adding a size now means adding data, not another branch.

## 3.4 Nested conditions

**Task from the course board (thermostat):** if the device is active and the temperature is above 35, warn; if active otherwise, report normal; if off, report offline.

**Course code:** [`03_conditionals/smart_thermostat.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/03_conditionals/smart_thermostat.py)

### Output

```text
High temperature alert!
```

**Explanation.** The outer `if` checks the device; only then does the inner one check the temperature. With `38`, the warning is printed.

### Flatter version with guard clauses

```python
def thermostat_message(status: str, temperature: float) -> str:
    if status != "active":
        return "Device is offline"
    if temperature > 35:
        return "High temperature alert!"
    return "Temperature is normal"

for case in [("active", 38), ("active", 35), ("off", 50)]:
    print(thermostat_message(*case))
```

```text
High temperature alert!
Temperature is normal
Device is offline
```

A **guard clause** handles the exceptional case first and returns, so the main path is not indented. Note that exactly `35` is normal, because the test is `> 35`.

## 3.5 The conditional (ternary) expression

### Syntax

```text
value_if_true if condition else value_if_false
```

**Task from the course board (online tea store):** delivery is free above ₹300, otherwise ₹30; use the ternary operator.

**Course code:** [`03_conditionals/delivery_fees_waiver.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/03_conditionals/delivery_fees_waiver.py)

### Output

```text
Enter the order amount: 350
Delivery fees is : 0
```

**Explanation.** `int()` converts the typed text to a number. `> 300` means exactly 300 still pays ₹30.

**⚠️ Issue.** Input such as `abc` or `350.50` crashes with `ValueError`.

### Safer version

```python
# input: abc
from decimal import Decimal, InvalidOperation

text = input("Enter the order amount: ")
try:
    amount = Decimal(text)
except InvalidOperation:
    print("Please enter a number")
else:
    fee = 0 if amount > 300 else 30
    print(f"Delivery fee is {fee}")
```

```text
Enter the order amount: abc
Please enter a number
```

(`try` is covered in the exceptions chapter.)

**Important point.** Use a ternary to **choose a value**. If you need several actions or nested ternaries, write a normal `if`.

## 3.6 `match` / `case`

**Concept.** Structural pattern matching (Python 3.10 and later) compares one value against several **patterns**.

### Syntax

```text
match value:
    case "a":                 literal
    case "b" | "c":           either
    case int(n) if n > 0:     type plus guard
    case [first, *rest]:      sequence
    case {"type": kind}:      mapping with this key
    case _:                   anything else
```

**Task from the course board (railway app):** input `sleeper`, `AC`, `general` or `luxury`; use `match`; unknown shows `"Invalid seat type"`.

**Course code:** [`03_conditionals/train_seat.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/03_conditionals/train_seat.py)

### Output

```text
Enter seat type (sleeper/AC/general/luxury)AC
AC - Air conditioned, comfy ride
```

**Explanation.** The input is lowered, so `AC` matches `case "ac"`. `case _` is the fallback. There is no fall-through: only one case runs. (The prompt would read better ending in `: `.)

### What `match` can do beyond `if`

```python
def handle(event):
    match event:
        case {"type": "order", "cups": int(cups)} if cups > 0:
            return f"order for {cups}"
        case {"type": "cancel", "id": order_id}:
            return f"cancel {order_id}"
        case ["ping" | "health"]:
            return "ok"
        case _:
            return "unknown"

print(handle({"type": "order", "cups": 2}))
print(handle({"type": "cancel", "id": "A7"}))
print(handle(["ping"]))
print(handle({"type": "order", "cups": 0}))
```

```text
order for 2
cancel A7
ok
unknown
```

**⚠️ Trap.** A bare name in a pattern **captures** the value; it does not compare. Use a dotted name such as `Size.SMALL` to compare with a constant.

## 3.7 The walrus operator in conditions

`:=` assigns a value inside an expression. The course board and `04_loops/09_walrus.py` cover it; see Chapter 4.

```python
order = [1, 2, 3, 4]
if (count := len(order)) > 3:
    print(f"Large order: {count} items")
```

```text
Large order: 4 items
```

## 3.8 Choosing the right form

| Situation | Use |
|---|---|
| Yes/no decision | `if` |
| Ranges or unrelated conditions | `if` / `elif` |
| Choose one of two values | ternary |
| One value, several shapes or patterns | `match` |
| Fixed key to value or action | dictionary |

## 3.9 Modern tools and alternatives

Conditionals are core syntax, so no library replaces them. These help you write them well.

| Need | Option | Worth learning? |
|---|---|---|
| Fixed choices | `Enum` / `Literal` instead of loose strings | Yes |
| Catch a forgotten case | a type checker with `typing.assert_never` | Yes |
| Find needless complexity | Ruff's `SIM` and complexity (`C90`, `PLR`) rules | Yes |
| Input validation | Pydantic instead of long `if` chains | Yes, for APIs |
| Pattern matching | `match` (3.10+) | Yes; `if` stays fine for simple tests |

```bash
ruff check --select SIM,C90,PLR .
```

```python
from enum import StrEnum
from typing import assert_never

class Seat(StrEnum):
    SLEEPER = "sleeper"
    AC = "ac"

def describe(seat: Seat) -> str:
    match seat:
        case Seat.SLEEPER:
            return "beds"
        case Seat.AC:
            return "air conditioned"
        case _:
            assert_never(seat)

print(describe(Seat("ac")))
```

```text
air conditioned
```

If someone adds `Seat.GENERAL` and forgets a case, a type checker reports it.

**Recent changes:** Python 3.14 gives a clearer error when `elif` follows `else`. **Not relevant here:** databases, task queues, deployment.

## 3.10 Real-world industry implementation

The code here is **illustrative**, written for these notes.

### A. Basic

```python
role = "admin"
print("allowed" if role == "admin" else "denied")
```

```text
allowed
```

### B. Practical: validate an upload

```python
def check_upload(name: str, size_bytes: int) -> str:
    if not name.lower().endswith((".pdf", ".txt")):
        return "unsupported type"
    if size_bytes == 0:
        return "empty file"
    if size_bytes > 5 * 1024 * 1024:
        return "file too large"
    return "accepted"

print(check_upload("Menu.PDF", 1200))
print(check_upload("menu.exe", 1200))
```

```text
accepted
unsupported type
```

Checking the extension is only a first filter; a real service also inspects the content.

### C. Production style: authorisation

```text
shop/
    src/shop/
        permissions.py   decisions, no web code
        api.py           turns decisions into HTTP responses
    tests/test_permissions.py
```

```python
# file: shop/src/shop/__init__.py
"""Order permissions."""
```

```python
# file: shop/src/shop/permissions.py
from dataclasses import dataclass
from enum import StrEnum

class Role(StrEnum):
    CUSTOMER = "customer"
    STAFF = "staff"

class Decision(StrEnum):
    ALLOW = "allow"
    UNAUTHENTICATED = "unauthenticated"
    FORBIDDEN = "forbidden"
    NOT_FOUND = "not_found"

@dataclass(frozen=True)
class User:
    id: int
    role: Role
    active: bool = True

def can_cancel(user: User | None, owner_id: int | None) -> Decision:
    if user is None:
        return Decision.UNAUTHENTICATED
    if not user.active:
        return Decision.FORBIDDEN
    if owner_id is None:
        return Decision.NOT_FOUND
    if user.role is Role.STAFF or user.id == owner_id:
        return Decision.ALLOW
    return Decision.FORBIDDEN
```

```python
# file: shop/tests/test_permissions.py
import pytest

from shop.permissions import Decision, Role, User, can_cancel

CUSTOMER = User(1, Role.CUSTOMER)

@pytest.mark.parametrize(
    ("user", "owner_id", "expected"),
    [
        (None, 1, Decision.UNAUTHENTICATED),
        (CUSTOMER, None, Decision.NOT_FOUND),
        (CUSTOMER, 1, Decision.ALLOW),
        (CUSTOMER, 2, Decision.FORBIDDEN),
        (User(9, Role.STAFF), 2, Decision.ALLOW),
        (User(9, Role.STAFF, active=False), 2, Decision.FORBIDDEN),
    ],
)
def test_can_cancel(user, owner_id, expected):
    assert can_cancel(user, owner_id) is expected
```

```python
# file: shop/src/shop/api.py
from fastapi import HTTPException

from shop.permissions import Decision

STATUS = {Decision.UNAUTHENTICATED: 401, Decision.FORBIDDEN: 403, Decision.NOT_FOUND: 404}

def enforce(decision: Decision) -> None:
    if (status := STATUS.get(decision)) is not None:
        raise HTTPException(status_code=status, detail=decision.value)
```

The permission logic and its six test cases were run. `api.py` was **not run** (FastAPI is not installed here).

### D. Why it is written this way

| Choice | Problem it solves |
|---|---|
| Guard clauses in a fixed order | Each rejection is explicit and easy to review |
| Deny as the last line | Anything not explicitly allowed is refused |
| Enums | No misspelt roles or statuses |
| Logic separate from HTTP | Testable and reusable |
| Parametrised test | Every branch is checked |
| Dictionary for status codes | Mapping is data, not an `if` chain |

**Best practice:** some APIs return 404 instead of 403 so outsiders cannot learn which records exist.

**GenAI and RAG:** conditionals route a request by intent, skip the model call when retrieval finds nothing, and check whether a model reply requested a tool.

```python
def route(chunks: list[str]) -> str:
    if not chunks:
        return "I could not find that in the documents."
    return f"ask the model with {len(chunks)} chunk(s)"

print(route([]))
```

```text
I could not find that in the documents.
```

**Real project to study:** the [FastAPI full-stack template](https://github.com/fastapi/full-stack-fastapi-template) performs permission checks in its backend routes.

## 3.11 Practice questions with solutions

The six board tasks are solved in sections 3.1 to 3.6. These are **additional**.

**Practice question 3.1:** Write code that grades a temperature: below 40 is cold, 40 to 79 is warm, and 80 or above is hot.

### Solution

```python
def grade(t):
    if t < 40:
        return "cold"
    if t < 80:
        return "warm"
    return "hot"

print(grade(39), grade(40), grade(80))
```

```text
cold warm hot
```

Test the boundaries: that is where mistakes hide.

**Practice question 3.2:** Write code that decides whether a given year is a leap year.

### Solution

```python
def is_leap(year):
    return year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)

print(is_leap(2024), is_leap(1900), is_leap(2000))
```

```text
True False True
```

## 3.12 Interview preparation and FAQs

### Beginner

**Interview question 3.1:** What is the difference between using `elif` and writing a second `if`?

### Answer

An `elif` chain runs at most one block; separate `if` statements are each tested.

**Follow-up question:** Which of the two do you use when the cases are mutually exclusive?

**Follow-up answer:** An `if`/`elif` chain, because at most one of its blocks can run.

**Interview question 3.2:** Which values does Python treat as false in a condition?

### Answer

`False`, `None`, numeric zero and empty containers.

**Follow-up question:** Is `"False"` true?

**Follow-up answer:** Yes, it is a non-empty string.

**Interview question 3.3:** Does Python have a `switch` statement?

### Answer

It has `match` since 3.10, which matches patterns as well as values.

**Follow-up question:** Is there fall-through?

**Follow-up answer:** No.

### Intermediate

**Interview question 3.4:** What values do the `and` and `or` operators return?

### Answer

One of their operands, not necessarily a boolean.

```python
print("" or "guest", "a" and "b", 0 or None)
```

```text
guest b None
```

**Follow-up question:** When is `x or default` a bug?

**Follow-up answer:** When `0` or `""` is a valid value; test `is None`.

**Interview question 3.5:** What is short-circuit evaluation?

### Answer

Python stops as soon as the result is known.

```python
user = None
print(user is not None and user.active)
```

```text
False
```

**Follow-up question:** Why does the order of conditions matter?

**Follow-up answer:** A cheap or protective test placed first can stop an expensive or unsafe one from running, for example `user is not None and user.is_active`.

**Interview question 3.6:** Should you write `x is None` or `x == None`?

### Answer

`is None`: it tests identity and cannot be overridden by a class.

**Follow-up question:** How should you test whether a flag is `True`?

**Follow-up answer:** Just use the value itself, as in `if flag:`.

**Interview question 3.7:** What is a chained comparison such as `1 < x < 10`?

### Answer

```python
x = 5
print(1 < x < 10, 1 < x > 3)
```

```text
True True
```

It means `1 < x and x < 10`, evaluating `x` once.

### Advanced

**Interview question 3.8:** How is a `match` statement different from a chain of `==` comparisons?

### Answer

It can check types and shapes and bind parts of the value to names. A bare name captures instead of comparing.

**Follow-up question:** How do you match a constant?

**Follow-up answer:** A dotted name.

**Interview question 3.9:** When would you replace a chain of `if` statements with a dictionary or with classes?

### Answer

A dictionary for key-to-value or key-to-function mappings; polymorphism when each type needs several behaviours.

```python
ACTIONS = {"brew": lambda: "brewing", "serve": lambda: "serving"}
print(ACTIONS.get("brew", lambda: "unknown")())
```

```text
brewing
```

**Follow-up question:** What is the Open/Closed principle?

**Follow-up answer:** Code should be open to extension but closed to modification: you add behaviour, for example a new class or dictionary entry, without rewriting tested code.

### Scenario-based

**Interview question 3.10:** A function has five levels of nested conditions. How do you improve it?

### Answer

Return early with guard clauses, extract functions, and combine related conditions into well-named variables.

**Follow-up question:** How do you make sure behaviour did not change?

**Follow-up answer:** Tests first.

**Interview question 3.11:** A new payment type was added and some requests silently did nothing. How do you prevent this?

### Answer

Always handle the fallback by raising or logging, and use enums with `assert_never`.

**Follow-up question:** Why is silently doing nothing dangerous?

**Follow-up answer:** The caller believes the work succeeded, so data is lost and the fault is found late with no log to explain it.

### Tricky

**Interview question 3.12:** What does the following code print, and why?

```python
x = 0
if x:
    print("yes")
elif x == False:
    print("zero equals False")
```

### Answer

```text
zero equals False
```

**Interview question 3.13:** What does the following code print, and why?

```python
print("apple" < "banana", "Zebra" < "apple")
```

### Answer

```text
True True
```

Strings compare by Unicode value; upper-case letters come first.

**FAQ 3.1:** Can I write an `if` on one line?

**Answer:** Python allows it, but two lines read better.

**FAQ 3.2:** Is `match` faster than `if`?

**Answer:** Do not choose it for speed; choose it for clarity.

## 3.13 Common mistakes, best practices and revision

| Mistake | Do this instead |
|---|---|
| `if x == "a" or "b":` | `if x in {"a", "b"}:` |
| `=` instead of `==` | Python reports a syntax error; fix it |
| Deep nesting | Guard clauses |
| Comparing raw input | `.strip().lower()` first |
| `int(input())` unguarded | Validate and handle `ValueError` |
| No fallback branch | Handle the unexpected explicitly |
| `if x == None` | `if x is None` |

**Revision:** first true branch wins; empty and zero are false; `input()` gives text; ternary chooses a value; `match` matches patterns.

## References

- [if statements and match (tutorial)](https://docs.python.org/3/tutorial/controlflow.html)
- [Boolean operations and comparisons](https://docs.python.org/3/reference/expressions.html)
- [PEP 636: pattern matching tutorial](https://peps.python.org/pep-0636/)
- [assert_never](https://docs.python.org/3/library/typing.html#typing.assert_never)
- [Ruff rules](https://docs.astral.sh/ruff/rules/)

These are standard documentation pages; they were not re-read for this chapter.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Python course code](https://github.com/hiteshchoudhary/python-udemy) by Hitesh Choudhary, with corrections and additions.

</div>
