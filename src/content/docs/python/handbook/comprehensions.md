---
title: "Comprehensions"
description: "Comprehensions: a chapter of the Python handbook."
head: [{"tag":"title","content":"Comprehensions | Python notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"7. Comprehensions","order":8}
---

<nav class="doc-tabs" aria-label="Python documents" data-pagefind-ignore><a href="/python/handbook/" aria-current="true">Handbook</a><a href="/python/interview/">Interview</a><a href="/python/visual/">Visual guide</a><a href="/python/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python 3.13</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Python_Learning_Handbook.pdf">Handbook PDF</a></p>

**Course files:** `07_comprehensions/` (4 files), and the course board

**Outputs checked with:** Python 3.13 on Windows

**Research date:** 2026-12-24

## 7.1 What a comprehension is

**Concept.** The course board: a concise way to create **lists, sets, dictionaries or generators** in one line.

| Board: real-life uses | Board: purpose |
|---|---|
| filter items | cleaner code |
| transform items | faster execution |
| create a new collection | |
| flatten nested structures | |

### A loop and the same comprehension

```python
squares = []
for n in range(5):
    if n % 2 == 0:
        squares.append(n * n)

print(squares)
print([n * n for n in range(5) if n % 2 == 0])
```

```text
[0, 4, 16]
[0, 4, 16]
```

**"Faster" in context.** A comprehension is often somewhat faster than calling `append` in a loop, but the difference is small. Choose it for clarity.

| Type | Syntax | Result |
|---|---|---|
| List | `[expression for item in iterable if condition]` | `list` |
| Set | `{expression for item in iterable if condition}` | `set` |
| Dictionary | `{key: value for item in iterable if condition}` | `dict` |
| Generator | `(expression for item in iterable if condition)` | generator |

## 7.2 List comprehensions

The course board maps each part onto the repository line.

**Course code:** [`07_comprehensions/01_list_compre.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/07_comprehensions/01_list_compre.py)

### Output

```text
['Iced Lemon Tea', 'Iced Peach Tea']
```

### Explanation

| Part | In this code |
|---|---|
| expression | `my_tea` |
| item | `for my_tea` |
| iterable | `in menu` |
| condition | `if "Iced" in my_tea` |

The test is case-sensitive: `"iced tea"` would be missed. Use `.lower()`.

### Filter versus transform

```python
prices = [40, -5, 200]
print([p for p in prices if p > 0])                 # filter: fewer items
print([p if p > 0 else 0 for p in prices])          # transform: same count
```

```text
[40, 200]
[40, 0, 200]
```

An `if` **after** the `for` filters. An `if ... else` **before** the `for` chooses the value.

## 7.3 Set comprehensions and flattening

**Course code:** [`07_comprehensions/02_set_compre.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/07_comprehensions/02_set_compre.py)

### Output

```text
{'Masala Chai', 'Green Tea', 'Elaichi Chai', 'Lemon Tea'}
{'black pepper', 'clove', 'ginger', 'cardamom', 'milk'}
```

### Explanation

1. The first keeps each chai once. `set(favourite_chais)` does the same and is simpler.
2. The second has two `for` clauses, read **left to right** like nested loops: for each ingredient list, then for each spice.

Set order is not fixed, so your output order may differ.

```python
rows = [[1, 2], [3], []]
flat = [value for row in rows for value in row]
print(flat)
```

```text
[1, 2, 3]
```

## 7.4 Dictionary comprehensions

**Course code:** [`07_comprehensions/03_dict_compre.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/07_comprehensions/03_dict_compre.py)

### Output

```text
{'Masala Chai': 0.5, 'Green Tea': 0.625, 'Lemon Tea': 2.5}
```

**Explanation.** `.items()` gives key and value pairs; each price is divided by 80.

**Notes.** The exchange rate `80` is hard-coded and should be a named value taken from configuration. Real money needs `Decimal`.

```python
prices = {"masala": 40, "lemon": 200}
print({name: price for name, price in prices.items() if price < 100})
print({price: name for name, price in prices.items()})
print({k: v for k, v in zip(["a", "b"], [1, 2], strict=True)})
```

```text
{'masala': 40}
{40: 'masala', 200: 'lemon'}
{'a': 1, 'b': 2}
```

Inverting a dictionary loses entries when two keys share a value.

## 7.5 Generator expressions

The course board: `[x for x in items]` builds the **entire list in memory**, while `(x for x in items)` is **like a stream**.

**Course code:** [`07_comprehensions/04_genrator_compre.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/07_comprehensions/04_genrator_compre.py)

### Output

```text
61
```

**Explanation.** Sales above 5 are produced one at a time and added by `sum`. When a generator expression is the only argument, extra parentheses are not needed. (The file name should be `04_generator_compre.py`.)

```python
import sys

as_list = [n for n in range(100_000)]
as_generator = (n for n in range(100_000))
print(sys.getsizeof(as_list) > 100 * sys.getsizeof(as_generator))

numbers = (n for n in range(3))
print(sum(numbers), sum(numbers))
```

```text
True
3 0
```

A generator can be consumed **only once**. Chapter 8 covers generators.

## 7.6 Scope and readability

The loop variable stays inside the comprehension:

```python
n = 100
doubled = [n * 2 for n in range(3)]
print(n, doubled)
```

```text
100 [0, 2, 4]
```

### When not to use one

- For side effects (printing, saving): write a loop.
- With more than two `for` or `if` clauses, or when it needs comments: write a loop or a function.

## 7.7 Modern tools and alternatives

| Need | Option |
|---|---|
| Just convert | `list(x)`, `set(x)`, `dict(pairs)` |
| Test items | `any(...)`, `all(...)` |
| Flatten one level | `itertools.chain.from_iterable` |
| Group or count | `collections.Counter`, `defaultdict` |
| Large tables and numeric work | pandas or NumPy (data science chapter) |

```python
from collections import Counter
from itertools import chain

recipes = [["ginger", "clove"], ["ginger"]]
print(Counter(chain.from_iterable(recipes)))
```

```text
Counter({'ginger': 2, 'clove': 1})
```

**Version changes.** Python 3.12 made list, set and dictionary comprehensions faster by inlining them (PEP 709). Python 3.15 allows unpacking inside them (PEP 798), not run here:

```text
[*row for row in rows]
{**config for config in configs}
```

Ruff's `C4` rules suggest a comprehension or a simpler call where appropriate.

**Not relevant here:** deployment, authentication, task queues.

## 7.8 Real-world industry implementation

The code here is **illustrative**, written for these notes.

### A. Basic

```python
print([name.title() for name in ["asha", "ravi"]])
```

```text
['Asha', 'Ravi']
```

### B. Practical: shape a database result for an API

```python
rows = [(1, "Masala", 40, True), (2, "Lemon", 30, False)]
response = [
    {"id": id_, "name": name, "price": price}
    for id_, name, price, available in rows
    if available
]
print(response)
```

```text
[{'id': 1, 'name': 'Masala', 'price': 40}]
```

Filter in the database query when you can; do not load rows only to discard them.

### C. Production style: preparing RAG context

```text
rag/
    src/rag/context.py
    tests/test_context.py
```

```python
# file: rag/src/rag/__init__.py
"""Retrieval helpers."""
```

```python
# file: rag/src/rag/context.py
from dataclasses import dataclass

@dataclass(frozen=True)
class Chunk:
    source: str
    text: str
    score: float

def select(chunks: list[Chunk], min_score: float = 0.5, limit: int = 3) -> list[Chunk]:
    best = {c.text: c for c in sorted(chunks, key=lambda c: c.score)}  # keep best duplicate
    relevant = (c for c in best.values() if c.score >= min_score)
    return sorted(relevant, key=lambda c: c.score, reverse=True)[:limit]

def build_context(chunks: list[Chunk]) -> str:
    return "\n".join(f"[{i}] ({c.source}) {c.text}" for i, c in enumerate(chunks, 1))

def sources(chunks: list[Chunk]) -> list[str]:
    return sorted({c.source for c in chunks})
```

```python
# file: rag/tests/test_context.py
from rag.context import Chunk, build_context, select, sources

CHUNKS = [
    Chunk("menu.pdf", "Masala chai costs 40", 0.9),
    Chunk("old.pdf", "Masala chai costs 40", 0.6),
    Chunk("faq.md", "We open at 8", 0.7),
    Chunk("faq.md", "Unrelated", 0.1),
]

def test_select_and_format():
    chosen = select(CHUNKS)
    assert [c.score for c in chosen] == [0.9, 0.7]
    assert build_context(chosen).startswith("[1] (menu.pdf)")
    assert sources(chosen) == ["faq.md", "menu.pdf"]
```

The test was run. No model or vector database is called.

### D. Why it is written this way

| Choice | Problem it solves |
|---|---|
| Dictionary comprehension | Removes duplicate text, keeping the best score |
| Generator for filtering | No extra intermediate list |
| `join` over a generator | Builds the prompt text in one step |
| Set comprehension | Each source cited once |

**In production:** also limit by token count, and treat retrieved text as untrusted data in the prompt.

**Real project to study:** the [FastAPI full-stack template](https://github.com/fastapi/full-stack-fastapi-template) shows how query results become typed response models.

## 7.9 Practice questions with solutions

The folder shows one example of each type. These are **additional**.

**Practice question 7.1:** Write a comprehension that maps each word longer than 3 letters to its length.

### Solution

```python
words = ["tea", "masala", "mint"]
print({w: len(w) for w in words if len(w) > 3})
```

```text
{'masala': 6, 'mint': 4}
```

**Practice question 7.2:** Write code that transposes a matrix (turns its rows into columns).

### Solution

```python
matrix = [[1, 2, 3], [4, 5, 6]]
print([list(column) for column in zip(*matrix)])
```

```text
[[1, 4], [2, 5], [3, 6]]
```

**Practice question 7.3:** Write a nested comprehension that builds a 3 by 3 multiplication table.

### Solution

```python
print([[r * c for c in range(1, 4)] for r in range(1, 4)])
```

```text
[[1, 2, 3], [2, 4, 6], [3, 6, 9]]
```

## 7.10 Interview preparation and FAQs

### Beginner

**Interview question 7.1:** What is a list comprehension?

### Answer

A compact expression that builds a list from an iterable, with an optional filter.

**Follow-up question:** How would you write `[n * 2 for n in data if n > 0]` as a loop?

**Follow-up answer:** Start with `result = []`, loop `for n in data:`, and inside `if n > 0:` call `result.append(n * 2)`.

**Interview question 7.2:** How do you write each of the four kinds of comprehension?

### Answer

`[]`, `{}`, `{k: v}` and `()`.

**Follow-up question:** Is there a tuple comprehension?

**Follow-up answer:** No; `tuple(...)` of a generator.

### Intermediate

**Interview question 7.3:** What is the difference between a list comprehension and a generator expression?

### Answer

All items at once versus one at a time.

**Follow-up question:** When do you need the list?

**Follow-up answer:** Indexing, length, reuse.

**Interview question 7.4:** How does a comprehension compare with `map` and `filter`?

### Answer

```python
print(list(map(str, filter(None, [0, 1, 2]))))
print([str(n) for n in [0, 1, 2] if n])
```

```text
['1', '2']
['1', '2']
```

Both work; comprehensions usually read better.

**Follow-up question:** What does `filter(None, ...)` do?

**Follow-up answer:** Keeps truthy items.

**Interview question 7.5:** In what order do the `for` clauses of a nested comprehension run?

### Answer

Left to right, outermost first.

**Follow-up question:** How is `[[... ] for ...]` different?

**Follow-up answer:** It builds a nested list.

### Advanced

**Interview question 7.6:** When is each part of a generator expression evaluated?

### Answer

The outermost iterable immediately; the rest when consumed.

```python
limit = 1
numbers = (n for n in range(5) if n > limit)
limit = 3
print(list(numbers))
```

```text
[4]
```

**Follow-up question:** Why can this surprise you?

**Follow-up answer:** Late binding.

**Interview question 7.7:** Does `any` stop early when it is given a generator expression?

### Answer

Yes, at the first true value. A list comprehension inside it would compute everything first.

**Follow-up question:** Does `all` also stop early?

**Follow-up answer:** Yes, `all` stops at the first false value.

### Scenario-based

**Interview question 7.8:** How would you count the error lines in a 5 GB log file?

### Answer

Loop over the file with a generator expression.

```python
import io

log = io.StringIO("ok\nERROR a\nok\nERROR b\n")
print(sum(1 for line in log if line.startswith("ERROR")))
```

```text
2
```

**Follow-up question:** What if you need two different counts?

**Follow-up answer:** One loop, or read twice.

**Interview question 7.9:** A colleague has written a three-level comprehension. What do you say in the code review?

### Answer

Ask for named functions or loops, so each step can be read and tested.

### Tricky

**Interview question 7.10:** What does the following code print, and why?

```python
data = [1, 2, 3]
print([x for x in data if x > 1], {x % 2 for x in data}, {} == set())
```

### Answer

```text
[2, 3] {0, 1} False
```

**Interview question 7.11:** What is wrong with writing `[print(x) for x in data]`?

### Answer

It builds a useless list of `None`. Use a `for` loop.

**FAQ 7.1:** Can a comprehension use `break`?

**Answer:** No. Use `itertools.takewhile` or a loop.

**FAQ 7.2:** Can it handle exceptions?

**Answer:** Not with `try` inside; move that into a function.

## 7.11 Common mistakes, best practices and revision

| Mistake | Do this instead |
|---|---|
| Comprehension for side effects | `for` loop |
| Deep nesting | Named functions |
| `else` after the filter `if` | Put `x if c else y` before `for` |
| Reusing a generator | Make a new one or a list |
| `[...]` inside `sum`, `any` | A generator expression |

**Revision:** `[]` list, `{}` set, `{k: v}` dict, `()` generator; filter after `for`, choose before it; clauses read left to right.

## 7.12 Summary of issues in the folder

| File | Note |
|---|---|
| `01_list_compre.py` | Case-sensitive match |
| `03_dict_compre.py` | Hard-coded exchange rate |
| `04_genrator_compre.py` | File name typo |

## 7.13 Where this leads

Chapter 8 builds on generator expressions with generator functions and `yield`, which the course board introduces next.

## References

- [List comprehensions (tutorial)](https://docs.python.org/3/tutorial/datastructures.html#list-comprehensions)
- [Displays and generator expressions](https://docs.python.org/3/reference/expressions.html)
- [PEP 709: inlined comprehensions](https://peps.python.org/pep-0709/)
- [PEP 798: unpacking in comprehensions](https://peps.python.org/pep-0798/)

PEP 798's addition to Python 3.15 was confirmed from the "What's new" page today; the other links were not re-read.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Python course code](https://github.com/hiteshchoudhary/python-udemy) by Hitesh Choudhary, with corrections and additions.

</div>
