---
title: "Loops"
description: "Loops: a chapter of the Python handbook."
head: [{"tag":"title","content":"Loops | Python notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"4. Loops","order":5}
---

<nav class="doc-tabs" aria-label="Python documents" data-pagefind-ignore><a href="/python/handbook/" aria-current="true">Handbook</a><a href="/python/interview/">Interview</a><a href="/python/visual/">Visual guide</a><a href="/python/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python 3.13</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Python_Learning_Handbook.pdf">Handbook PDF</a></p>

**Course files:** `04_loops/` (10 files), and the course board

**Outputs checked with:** Python 3.13 on Windows (typed values shown after each prompt are sample input)

**Research date:** 2026-12-24

## 4.1 What a loop is

**Concept.** A loop repeats a block of code. The course board sets these goals: use `for` and `while`; loop with `range()`, `enumerate()` and `zip()`; control loops with `break`, `continue` and `else`; and know when to use which loop.

| Loop | Use when | Stops when |
|---|---|---|
| `for` | you have a collection or a known count | the items run out |
| `while` | you repeat until something changes | the condition becomes false |

### Syntax

```text
for item in iterable:
    ...

while condition:
    ...
```

## 4.2 `for` with `range()`

### Syntax

```text
range(stop)                 0 up to stop - 1
range(start, stop)          stop is excluded
range(start, stop, step)    step may be negative
```

```python
print(list(range(4)))
print(list(range(2, 11, 4)))
print(list(range(5, 0, -2)))
```

```text
[0, 1, 2, 3]
[2, 6, 10]
[5, 3, 1]
```

**Task from the course board (token display):** generate tokens 1 to 10 and print `Serving chai to Token #[number]`. The course board draws `token` taking each value in turn.

**Course code:** [`04_loops/01_token_dispneser.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/04_loops/01_token_dispneser.py)

### Output

```text
Serving chai to Token #1
Serving chai to Token #2
Serving chai to Token #3
Serving chai to Token #4
Serving chai to Token #5
Serving chai to Token #6
Serving chai to Token #7
Serving chai to Token #8
Serving chai to Token #9
Serving chai to Token #10
```

**Explanation.** `range(1, 11)` yields 1 to 10. Each pass binds `token` to the next number. (The file name should be `01_token_dispenser.py`.)

**Task (batches):** simulate 4 batches made every 15 minutes.

**Course code:** [`04_loops/02_batch_chai.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/04_loops/02_batch_chai.py)

### Output

```text
Preparing chai for batch #1
Preparing chai for batch #2
Preparing chai for batch #3
Preparing chai for batch #4
```

**Important points.** `range` produces numbers as needed, so `range(10**9)` uses very little memory. The 15-minute delay is not simulated; `time.sleep(900)` would block the program.

## 4.3 Looping over a collection

**Task (order queue):** print `Order ready for [name]` for each name.

**Course code:** [`04_loops/03_tea_orders.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/04_loops/03_tea_orders.py)

### Output

```text
Order ready for hitesh
Order ready for Aman
Order ready for Becky
Order ready for Carlos
```

**Explanation.** Loop over the items directly. You do not need indexes.

**Important point.** Strings, lists, tuples, sets, dictionaries and files are all **iterable**. A `for` loop asks the iterable for an iterator and calls `next()` until it is exhausted.

```python
for key, value in {"ginger": 2}.items():
    print(key, value)
for letter in "ab":
    print(letter)
```

```text
ginger 2
a
b
```

## 4.4 `enumerate()`: item and number together

### Syntax

```text
for index, item in enumerate(iterable, start=0):
```

**Task (menu board):** print menu items with numbers.

**Course code:** [`04_loops/04_tea_menu.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/04_loops/04_tea_menu.py)

### Output

```text
1 : Green chai
2 : Lemon chai
3 : Spiced chai
4 : Mint chai
```

**Explanation.** `start=1` begins numbering at 1. Prefer this to `range(len(menu))`.

## 4.5 `zip()`: several collections together

### Syntax

```text
for a, b in zip(first, second, strict=False):
```

**Task (order summary):** two lists, names and bills; print `[Name] paid ₹[amount]`.

**Course code:** [`04_loops/05_order_summary.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/04_loops/05_order_summary.py)

### Output

```text
Hitesh paid 50 rupees
Meera paid 70 rupees
Sam paid 100 rupees
Ali paid 55 rupees
```

**⚠️ Important.** `zip` stops at the **shortest** input without warning, so missing data disappears. Use `strict=True` (3.10+) when the lengths must match.

```python
names, bills = ["Asha", "Ravi"], [50]
print(list(zip(names, bills)))
try:
    list(zip(names, bills, strict=True))
except ValueError as error:
    print(error)
```

```text
[('Asha', 50)]
zip() argument 2 is shorter than argument 1
```

## 4.6 `while` loops

**Task (tea heating):** start at 40°C, add 15 until the temperature reaches or exceeds 100, printing each step.

**Course code:** [`04_loops/06_tea-temperature.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/04_loops/06_tea-temperature.py)

### Output

```text
Current temperature: 40
Current temperature: 55
Current temperature: 70
Current temperature: 85
Tea is ready to boil
```

### Explanation

1. The condition is checked before every pass.
2. `temperature += 15` moves towards the exit. Without it the loop never ends.
3. After 85 the value becomes 100, the condition is false, and the message prints.

**Notes.** "Tea is ready to boil" would be clearer as "Tea has reached boiling". A hyphen in `06_tea-temperature.py` means the file cannot be imported as a module; use `_`.

**`while True` with `break`** is used when the exit test is in the middle:

```python
attempts = 0
while True:
    attempts += 1
    if attempts == 3:
        break
print(attempts)
```

```text
3
```

## 4.7 `break`, `continue` and `pass`

| Statement | Effect |
|---|---|
| `continue` | skip to the next pass |
| `break` | leave the loop |
| `pass` | do nothing (a placeholder) |

**Task from the course board:** skip flavours that are `"Out of Stock"`, and stop entirely at `"Discontinued"`.

**Course code:** [`04_loops/07_put_of_order.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/04_loops/07_put_of_order.py)

### Output

```text
Ginger item found
Lemon item found
Discontinued item found
Out side of loop
```

**Explanation.** `Out of Stock` is skipped by `continue`. At `Discontinued` the loop prints and `break`s, so `Tulsi` is never reached.

**⚠️ Issues.** The file name should be `07_out_of_order.py`; "Discontinued item found" reads as if it is available, so "Stopping: discontinued item requested" is clearer; "Out side" should be "Outside".

**Important point.** `break` and `continue` affect only the **innermost** loop.

## 4.8 `for ... else` and `while ... else`

**Concept.** The `else` block runs when the loop finishes **without** `break`.

**Course code:** [`04_loops/08_for_else.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/04_loops/08_for_else.py)

### Output

```text
Amit is eligible to manage the staff
```

**⚠️ Logic error.** `age <= 18` declares a 16-year-old eligible to **manage** the staff. The test is almost certainly reversed.

### Corrected version

[See the course code: 04_loops/08_for_else.py](https://github.com/hiteshchoudhary/python-udemy/blob/main/04_loops/08_for_else.py)

```text
No one is eligible to manage the staff
```

**Important point.** Read `else` here as "no break". An empty collection also runs the `else` block.

## 4.9 The walrus operator `:=`

**Concept.** The course board contrasts `x = 5` (a statement) with `3 + 3`, which produces the value `6` (an expression). The walrus assigns **and** produces the value, so it can sit inside a condition (Python 3.8+).

**Course code:** [`04_loops/09_walrus.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/04_loops/09_walrus.py)

### Output

```text
Not divisible, remainder is 3
Available flavors:  ['masala', 'ginger', 'lemon', 'mint']
Choose your flavor: large
Sorry, large is not available
Choose your flavor: masala
You choose masala chai
```

### Explanation

1. `remainder := value % 5` stores `3`, and the `if` tests it.
2. The `while` asks for a flavour, stores it, and repeats until it is in the list.
3. The commented code at the top shows the longer form without `:=`.

**Important points.** Add parentheses when comparing: `(n := len(x)) > 3`. Without them, `n` receives the result of the comparison. Normalise input with `.strip().lower()`, or `Masala` is rejected.

### Reading a file in chunks

```python
import io

stream = io.BytesIO(b"chaichaich")
while chunk := stream.read(4):
    print(chunk)
```

```text
b'chai'
b'chai'
b'ch'
```

## 4.10 Dictionaries instead of repeated cases

The course board's note "Using Dictionaries Instead of Repeated Cases" (compared with `if` and `match`) matches this file.

**Course code:** [`04_loops/10_dictionary_case.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/04_loops/10_dictionary_case.py)

### Output

```text
1 paid 100 and got discount for next visit of rupees 20.0
2 paid 150 and got discount for next visit of rupees 75.0
3 paid 80 and got discount for next visit of rupees 10
```

**Explanation.** Each coupon maps to `(percent, fixed)`. `get` returns `(0, 0)` for unknown coupons. The discount is `total * percent + fixed`.

### ⚠️ Issues

1. **Python version.** The line with `f"{user["id"]}..."` reuses double quotes inside the f-string. That needs **Python 3.12 or later**. On your default Python 3.11 it is a `SyntaxError`; use single quotes inside.
2. **Data.** The names suggest `F10` is a flat 10 and `P50` is 50 percent, but the tuples are swapped.

**Corrected version** (works on 3.11 as well)

[See the course code: 04_loops/10_dictionary_case.py](https://github.com/hiteshchoudhary/python-udemy/blob/main/04_loops/10_dictionary_case.py)

```text
1 paid 100, next-visit discount: 20.0
2 paid 150, next-visit discount: 10
3 paid 80, next-visit discount: 40.0
```

## 4.11 Nested loops and complexity

```python
for size in ["S", "L"]:
    for flavour in ["ginger", "mint"]:
        print(size, flavour)
```

```text
S ginger
S mint
L ginger
L mint
```

The inner loop runs fully for every outer item: 1,000 × 1,000 items means a million passes. Replace a search inside a loop with a set or dictionary built once.

## 4.12 Modern tools and alternatives

Loops are core syntax. These standard tools often express a loop more clearly.

| Instead of | Use | Since |
|---|---|---|
| index arithmetic | `enumerate`, `zip` | long-standing |
| manual batching | `itertools.batched` | 3.12 |
| building a list with `append` | a comprehension (Chapter 7) | long-standing |
| flags and counters | `any`, `all`, `sum` | long-standing |
| `zip` or `map` that silently truncates | `strict=True` | `zip` 3.10, `map` 3.14 |

```python
from itertools import batched, chain, pairwise

print(list(batched("ABCDE", 2)))
print(list(chain([1, 2], [3])))
print(list(pairwise([10, 15, 25])))
print(any(t > 100 for t in [40, 120]), all(t > 0 for t in [40, 120]))
```

```text
[('A', 'B'), ('C', 'D'), ('E',)]
[1, 2, 3]
[(10, 15), (15, 25)]
True True
```

**Newer language changes.** Python 3.14 warns when `break`, `continue` or `return` leaves a `finally` block (PEP 765). Python 3.15 allows unpacking inside comprehensions, such as `[*row for row in rows]` (PEP 798); not run here.

**Third-party tools:** `tenacity` for retries and `tqdm` for progress bars are widely used; learn the plain loop first.

**Not relevant here:** package management, migrations, authentication.

## 4.13 Real-world industry implementation

The code here is **illustrative**, written for these notes.

### A. Basic

```python
total = 0
for amount in [50, 70, 100]:
    total += amount
print(total, sum([50, 70, 100]))
```

```text
220 220
```

### B. Practical: read every page of an API

```python
PAGES = {None: (["a", "b"], "p2"), "p2": (["c"], None)}

def fetch(cursor):
    return PAGES[cursor]        # stands in for an HTTP request

items, cursor = [], None
while True:
    batch, cursor = fetch(cursor)
    items.extend(batch)
    if cursor is None:
        break
print(items)
```

```text
['a', 'b', 'c']
```

In production, also set a maximum number of pages so a faulty server cannot loop forever.

### C. Production style: a RAG indexing step with retries

```text
indexer/
    src/indexer/
        chunking.py      split text
        embed.py         batch and retry calls to a model
    tests/test_indexer.py
```

```python
# file: indexer/src/indexer/__init__.py
"""Document indexing."""
```

```python
# file: indexer/src/indexer/chunking.py
from collections.abc import Iterator

def chunks(text: str, size: int = 500, overlap: int = 50) -> Iterator[str]:
    if not 0 <= overlap < size:
        raise ValueError("need 0 <= overlap < size")
    for start in range(0, len(text), size - overlap):
        yield text[start : start + size]
        if start + size >= len(text):
            break
```

```python
# file: indexer/src/indexer/embed.py
import logging
import time
from collections.abc import Callable, Iterable
from itertools import batched

log = logging.getLogger(__name__)
Embedder = Callable[[list[str]], list[list[float]]]

def embed_all(
    texts: Iterable[str],
    embed: Embedder,
    batch_size: int = 16,
    attempts: int = 3,
    sleep: Callable[[float], None] = time.sleep,
) -> list[list[float]]:
    vectors: list[list[float]] = []
    for batch in batched(texts, batch_size):
        for attempt in range(1, attempts + 1):
            try:
                result = embed(list(batch))
                break
            except ConnectionError:
                if attempt == attempts:
                    raise
                log.warning("attempt %s failed, retrying", attempt)
                sleep(2 ** (attempt - 1))
        vectors.extend(result)
    return vectors
```

```python
# file: indexer/tests/test_indexer.py
import pytest

from indexer.chunking import chunks
from indexer.embed import embed_all

def test_chunks_overlap():
    assert list(chunks("abcdefgh", size=4, overlap=1)) == ["abcd", "defg", "gh"]

def test_batches_and_retry():
    calls, waits = [], []

    def flaky(batch):
        calls.append(batch)
        if len(calls) == 1:
            raise ConnectionError
        return [[float(len(t))] for t in batch]

    assert embed_all(["a", "bb", "ccc"], flaky, batch_size=2, sleep=waits.append) == [[1.0], [2.0], [3.0]]
    assert len(calls) == 3 and waits == [1]

def test_gives_up():
    def down(batch):
        raise ConnectionError

    with pytest.raises(ConnectionError):
        embed_all(["a"], down, sleep=lambda s: None)
```

All three tests were run. The embedding function is a stand-in: no real model is called.

### D. Why it is written this way

| Choice | Problem it solves |
|---|---|
| `batched` | Fewer network calls; respects request limits |
| `yield` in `chunks` | Large documents are processed piece by piece (Chapter 8) |
| Bounded retries | No endless loop when a service is down |
| Growing delay | Gives a struggling service time to recover |
| Retry only `ConnectionError` | Real bugs are not retried |
| `embed` and `sleep` passed in | Tests run instantly without a network |

**Beginner to production:** add random jitter to delays, honour rate-limit headers, log failures, and in `async` code never call `time.sleep` (use `await asyncio.sleep`, Chapter 13). Long indexing jobs belong in a background worker.

**Database tip:** avoid one query per loop pass (the "N+1 problem"). Fetch the rows together.

**Further study:** the [tenacity project](https://github.com/jd/tenacity) is an established open-source retry library.

## 4.14 Practice questions with solutions

The eight board tasks are solved above. These are **additional**.

**Practice question 4.1:** Write a FizzBuzz program for the numbers 1 to 5.

### Solution

```python
for n in range(1, 6):
    print("Fizz" * (n % 3 == 0) + "Buzz" * (n % 5 == 0) or n)
```

```text
1
2
Fizz
4
Buzz
```

**Practice question 4.2:** Write code that finds the first order that appears more than once in a list.

### Solution

```python
seen = set()
for name in ["Ali", "Sam", "Ali", "Sam"]:
    if name in seen:
        print(name)
        break
    seen.add(name)
```

```text
Ali
```

**Practice question 4.3:** Write code that checks whether a number is prime.

### Solution

```python
n = 29
for d in range(2, int(n**0.5) + 1):
    if n % d == 0:
        print("not prime")
        break
else:
    print("prime")
```

```text
prime
```

## 4.15 Interview preparation and FAQs

### Beginner

**Interview question 4.1:** When do you use a `for` loop and when a `while` loop?

### Answer

`for` over items or a known count; `while` until a condition changes.

**Follow-up question:** How do you avoid an infinite `while` loop?

**Follow-up answer:** Make sure every pass moves towards making the condition false, and add a maximum number of attempts when the outcome depends on something outside the program.

**Interview question 4.2:** What is the difference between `break` and `continue`?

### Answer

`break` leaves the loop; `continue` skips to the next pass.

**Follow-up question:** What about nested loops?

**Follow-up answer:** Only the innermost.

**Interview question 4.3:** Is the stop value of `range` included in the sequence?

### Answer

No.

**Follow-up question:** How do you count down?

**Follow-up answer:** A negative step.

### Intermediate

**Interview question 4.4:** When does the `else` block of a loop run?

### Answer

When the loop ends without `break`, including when it never ran.

```python
for x in []:
    pass
else:
    print("else ran")
```

```text
else ran
```

**Interview question 4.5:** What is the difference between an iterable and an iterator?

### Answer

An iterable can give an iterator; an iterator returns the next item and remembers its position.

```python
numbers = iter([1, 2])
print(next(numbers), list(numbers), list(numbers))
```

```text
1 [2] []
```

**Follow-up question:** Why is the last list empty?

**Follow-up answer:** The iterator is used up.

**Interview question 4.6:** Why should you not modify a list while looping over it?

### Answer

Items shift and get skipped.

```python
nums = [2, 4, 5]
for n in nums:
    if n % 2 == 0:
        nums.remove(n)
print(nums)

nums = [2, 4, 5]
print([n for n in nums if n % 2])
```

```text
[4, 5]
[5]
```

**Follow-up question:** What happens with a dictionary?

**Follow-up answer:** Changing its size raises `RuntimeError`.

**Interview question 4.7:** What does `zip` do when the sequences have unequal lengths?

### Answer

It stops at the shortest; use `strict=True` to raise.

**Follow-up question:** What if you want the longest?

**Follow-up answer:** `itertools.zip_longest`.

### Advanced

**Interview question 4.8:** Why do all of the functions created in the following loop return 2?

```python
late = [lambda: i for i in range(3)]
bound = [lambda i=i: i for i in range(3)]
print([f() for f in late], [f() for f in bound])
```

### Answer

```text
[2, 2, 2] [0, 1, 2]
```

The first set looks `i` up when called (late binding); a default argument captures the value.

**Follow-up question:** Where does this appear?

**Follow-up answer:** Creating callbacks or tasks in loops.

**Interview question 4.9:** What is the time complexity of running a membership test inside a loop?

### Answer

With a list it is O(n × m); with a set it is about O(n + m).

**Follow-up question:** What does the set cost?

**Follow-up answer:** Memory.

**Interview question 4.10:** How do you process a file that is too large to fit in memory?

### Answer

Iterate over the file object, which reads line by line, or read fixed chunks with `:=`.

**Follow-up question:** What are generators used for?

**Follow-up answer:** Producing values one at a time, so a large or endless stream can be processed without holding it all in memory (Chapter 8).

### Scenario-based

**Interview question 4.11:** A background job is stuck in a `while True` loop. What do you check?

### Answer

Whether the exit condition can ever be met, plus a maximum iteration count, request timeouts and logging.

**Follow-up question:** How would you test that the loop stops?

**Follow-up answer:** Replace the external check with a fake that succeeds, fails or never succeeds, and assert that the loop ends with the expected result and number of attempts.

**Interview question 4.12:** A request that sends 10,000 emails times out. How do you fix it?

### Answer

Queue the work for a background worker and process it in batches with retries.

**Follow-up question:** How do you avoid sending twice after a retry?

**Follow-up answer:** Make the operation idempotent.

### Tricky

**Interview question 4.13:** What does the following code print, and why?

```python
for i in range(3):
    i = 10
print(i)
```

### Answer

```text
10
```

Reassigning `i` does not affect the iteration, and `i` still exists after the loop.

**Interview question 4.14:** What does the following code print, and why?

```python
x = 0
while (x := x + 1) < 3:
    pass
print(x)
```

### Answer

```text
3
```

**FAQ 4.1:** Does Python have `do ... while`?

**Answer:** No. Use `while True` with a `break`.

**FAQ 4.2:** Are comprehensions always better than loops?

**Answer:** Only for building a collection simply. Use a loop for side effects or complex logic.

## 4.16 Common mistakes, best practices and revision

| Mistake | Do this instead |
|---|---|
| `range(len(items))` | loop over items or `enumerate` |
| Forgetting to update a `while` condition | change it in every pass |
| Editing a list while looping | build a new list |
| Silent truncation by `zip` | `strict=True` |
| Unlimited retries | a maximum and a growing delay |
| Lookups in a list inside a loop | a set or dictionary |
| Same quotes inside an f-string | different quotes (needed before 3.12) |

**Revision:** `for` walks an iterable; `while` repeats on a condition; `break` leaves, `continue` skips; `else` means no break; `:=` assigns inside an expression.

## References

- [for, range, break, continue and else](https://docs.python.org/3/tutorial/controlflow.html)
- [itertools](https://docs.python.org/3/library/itertools.html)
- [PEP 572: assignment expressions](https://peps.python.org/pep-0572/)
- [PEP 618: zip strict](https://peps.python.org/pep-0618/)
- [What's new in Python 3.14](https://docs.python.org/3.14/whatsnew/3.14.html) and [3.15](https://docs.python.org/3.15/whatsnew/3.15.html)
- [tenacity](https://github.com/jd/tenacity)

The "What's new" pages were checked today; the other links are standard pages that were not re-read.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Python course code](https://github.com/hiteshchoudhary/python-udemy) by Hitesh Choudhary, with corrections and additions.

</div>
