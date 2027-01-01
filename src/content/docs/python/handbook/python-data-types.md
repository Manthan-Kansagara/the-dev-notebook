---
title: "Python Data Types"
description: "Python Data Types: a chapter of the Python handbook."
head: [{"tag":"title","content":"Python Data Types | Python notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"2. Python Data Types","order":3}
---

<nav class="doc-tabs" aria-label="Python documents" data-pagefind-ignore><a href="/python/handbook/" aria-current="true">Handbook</a><a href="/python/interview/">Interview</a><a href="/python/visual/">Visual guide</a><a href="/python/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python 3.13</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Python_Learning_Handbook.pdf">Handbook PDF</a></p>

**Course files:** `02_datatypes/` (11 files), and the course board

**Outputs checked with:** Python 3.13 on Windows

**Research date:** 2026-12-24

## 2.1 Objects, names and mutability

**Concept.** The course board starts with "everything is an object in Python". Every object has three things:

| Part | Meaning | How to see it | Can it change? |
|---|---|---|---|
| Identity | which object it is | `id(x)` | never |
| Type | what kind it is | `type(x)` | practically never |
| Value | what it holds | `print(x)` | only if the object is **mutable** |

A variable is not a box. It is a **name that refers to an object**.

| Immutable (value cannot change) | Mutable (value can change) |
|---|---|
| `int`, `float`, `complex`, `bool`, `str`, `tuple`, `frozenset`, `bytes`, `None` | `list`, `dict`, `set`, `bytearray`, most class instances |

### Syntax

```python
name = 10              # bind a name to an object
other = name           # a second name for the same object
print(other is name, type(name).__name__)
```

```text
True int
```

**Course code:** [`02_datatypes/chapter_1.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/02_datatypes/chapter_1.py)

### Output

```text
Initial sugar: 2
Second Initial sugar: 12
ID of 2: 140717488174024
ID of 12: 140717488174344
```

### Explanation

1. `sugar_amount = 2` makes the name refer to the object `2`.
2. `sugar_amount = 12` does **not** change the `2`. It makes the same name refer to another object. The course board draws this as an arrow moving from `2` to `12`.
3. `id()` returns the identity. The numbers differ between computers and runs.

**Course code:** [`02_datatypes/chapter_2.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/02_datatypes/chapter_2.py)

### Output

```text
Initial spice mix id: 1929611696320
Initial spice mix id: set()
Initial spice mix id: {'lemon', 'Ginger', 'cardamom'}
After spice mix id: 1929611696320
```

**Explanation.** The set is filled with `add()`, and its `id` stays the same: the object itself changed, so a set is mutable. Set display order is not fixed.

**⚠️ Issue.** Two labels say "Initial spice mix id" but print the set, not its id. Better labels are `Initial spice mix:` and `Spice mix after adding:`.

### Important points

- `==` compares values; `is` compares identity. Use `is` for `None`.
- Assignment never copies.

```python
original = ["milk"]
alias = original
alias.append("sugar")
print(original)

safe = original.copy()
safe.append("ginger")
print(original, safe)
```

```text
['milk', 'sugar']
['milk', 'sugar'] ['milk', 'sugar', 'ginger']
```

`copy()` is **shallow**: inner lists are still shared. Use `copy.deepcopy()` for nested data.

## 2.2 Numbers

**Concept.** The course board lists integers, booleans, real numbers (floating and decimal), complex numbers and fractions.

### Syntax

```python
whole = 1_000_000          # int, unlimited size; underscores are for reading
real = 95.5                # float
wave = 2 + 3j              # complex
print(wave.real, wave.imag)
```

```text
2.0 3.0
```

### Integers

| Operator | Meaning | Example | Result |
|---|---|---|---|
| `+ - *` | add, subtract, multiply | `14 - 3` | `11` |
| `/` | true division, always a float | `7 / 4` | `1.75` |
| `//` | floor division | `7 // 4` | `1` |
| `%` | remainder | `10 % 3` | `1` |
| `**` | power | `2 ** 3` | `8` |

**Course code:** [`02_datatypes/chapter_3.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/02_datatypes/chapter_3.py)

### Output

```text
Total grams of base tea is 17
Total grams of remaining tea is 11
Milk per serving is 1.75
While tea bags per pot: 1
Leftover C pods 1
Scaled flavour strenght 8
tea leaves: 1000000000
```

**Explanation.** Each line uses one operator from the table. `1_000_000_000` is the same number as `1000000000`.

**Important point.** `//` rounds **down**, not towards zero: `-7 // 4` is `-2`. (The file has spelling slips such as `Interger`, `remaing` and `cadamom`; they do not affect the result.)

### Booleans and logical operations

`bool` is a kind of `int`: `True` behaves as `1` and `False` as `0`.

| Operator | Board example | Rule |
|---|---|---|
| `or` | tea or coffee | at least one must be true |
| `and` | tea and cookies | both must be true |
| `not` | | reverses the value |

**Course code:** [`02_datatypes/chapter_4.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/02_datatypes/chapter_4.py)

### Output

```text
Total actions: 6
Is there milk? False
Can serve chai? True
```

**Explanation.** `5 + True` is `6` (the file calls this upcasting). `bool(0)` is `False`. `and` is `True` only when both sides are.

**Truthiness.** These count as false: `False`, `None`, `0`, `0.0`, `""`, `[]`, `()`, `{}`, `set()`. Almost everything else is true.

```python
print(bool(""), bool("0"), bool([0]))
print("" or "guest")          # or returns one of its operands
print(0 and 1 / 0)            # short-circuit: the right side never runs
```

```text
False True True
guest
0
```

### Floats, Decimal and Fraction

**Course code:** [`02_datatypes/chapter_5.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/02_datatypes/chapter_5.py)

### Output

```text
Ideal temp 95.5
Current temp 95.49
Difference temp 0.010000000000005116
sys.float_info(max=1.7976931348623157e+308, max_exp=1024, max_10_exp=308, min=2.2250738585072014e-308, min_exp=-1021, min_10_exp=-307, dig=15, mant_dig=53, epsilon=2.220446049250313e-16, radix=2, rounds=1)
```

**Explanation.** The difference is `0.010000000000005116`, not `0.01`, because a float stores a binary approximation. `sys.float_info` describes its limits.

**⚠️ Incomplete.** The file imports `Fraction` and `Decimal` but never uses them. This is what they are for:

```python
import math
from decimal import Decimal
from fractions import Fraction

print(0.1 + 0.2 == 0.3, math.isclose(0.1 + 0.2, 0.3))
print(Decimal("0.1") + Decimal("0.2"))
print(Fraction(1, 3) + Fraction(1, 6))
```

```text
False True
0.3
1/2
```

**Use cases.** `Decimal` for money (build it from a string, not a float), `Fraction` for exact ratios, `float` for measurements and embeddings.

## 2.3 Strings

**Concept.** A string is an **immutable** sequence of characters.

### Syntax

```text
"text"  'text'  f"Hello {name}"  """several lines"""
s[i]                  one character, counting from 0
s[-1]                 the last character
s[start:stop:step]    a slice; stop is not included
```

The course board's picture: in `"Aromatic and Bold"`, `A` is at index 0 and `r` at index 1, and "the last number is not inclusive".

**Course code:** [`02_datatypes/chapter_6.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/02_datatypes/chapter_6.py)

### Output

```text
Order for Priya : Ginger chai please !
First word: Aromatic
Last word:  Bold
Last word: dloB dna citamorA
Non Encoded label: Chai Spécial
Encoded label: b'Chai Sp\xc3\xa9cial'
Decoded label: Chai Spécial
```

### Explanation

1. The f-string inserts both variables.
2. `[:8]` takes indexes 0 to 7: `Aromatic`.
3. `[12:]` starts at the space before `Bold`, so the result has a leading space. Use `[13:]` or `[-4:]` for exactly `Bold`.
4. `[::-1]` reverses the string.
5. `encode("utf-8")` turns text into **bytes**; `é` becomes two bytes, `\xc3\xa9`. `decode` turns bytes back into text.

**⚠️ Issue.** The third label says "Last word" but prints the reversed string.

### Useful methods

```python
raw = "  Masala,Ginger  "
clean = raw.strip().lower()
print(clean.split(","))
print(" + ".join(["milk", "tea"]))
print(clean.replace("masala", "mint"), clean.startswith("mas"))
```

```text
['masala', 'ginger']
milk + tea
mint,ginger True
```

**Use cases.** Cleaning user input, building messages and prompts, and encoding data for files and network calls.

**Important points.** Every "change" creates a new string. Build long text with `"".join(parts)`, not repeated `+=`. Always name the encoding (`utf-8`) when reading or writing files.

## 2.4 Tuples

**Concept.** An ordered, **immutable** sequence.

### Syntax

```text
spices = ("cardamom", "cloves")
single = ("cardamom",)        the comma makes the tuple
a, b = spices                 unpacking
first, *rest = spices
```

**Course code:** [`02_datatypes/chapter_7.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/02_datatypes/chapter_7.py)

### Output

```text
Main masala spices: cardamom, cloves, cinnamon
Ratio is G :2 and C: 1
Ratio is G :1 and C: 2
Is cinnamon in masala spices ? True
```

### Explanation

1. Unpacking gives each item its own name.
2. `a, b = b, a` swaps two values without a temporary variable.
3. `in` tests membership.

**Important points.** Parentheses alone do not make a tuple: `("a")` is a string. A tuple cannot change, but a list inside it can. Use tuples for fixed records and as dictionary keys (when all items are hashable).

## 2.5 Lists

**Concept.** An ordered, **mutable** sequence; the course board calls it Python's "array".

| Operation | Does | Returns |
|---|---|---|
| `append(x)` | add one item at the end | `None` |
| `extend(items)` | add every item | `None` |
| `insert(i, x)` | add before index `i` | `None` |
| `remove(x)` | delete the first `x` | `None` |
| `pop(i)` | delete by index, last by default | the item |
| `sort()`, `reverse()` | reorder in place | `None` |
| `+`, `*` | join, repeat | a new list |

The course board shows `insert(2, "black tea")`: the items from index 2 onwards move one place to the right.

**Course code:** [`02_datatypes/chapter_8.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/02_datatypes/chapter_8.py)

### Output

```text
Ingredients are: ['water', 'milk', 'black tea', 'sugar']
Ingredients are: ['milk', 'black tea', 'sugar']
chai: ['water', 'milk', 'ginger', 'cardamom']
chai: ['water', 'milk', 'black tea', 'ginger', 'cardamom']
cardamom
chai: ['water', 'milk', 'black tea', 'ginger']
chai: ['ginger', 'black tea', 'milk', 'water']
chai: ['black tea', 'ginger', 'milk', 'water']
Maximum sugar level: 5
Minimum sugar level: 1
Liquid mix: ['water', 'milk', 'ginger']
String brew: ['black tea', 'water', 'black tea', 'water', 'black tea', 'water']
Bytes: bytearray(b'CARDMON')
```

### Explanation

1. `append`, `remove`, `extend` and `insert` change the same list.
2. `pop()` removes and returns `cardamom`.
3. `reverse()` then `sort()`: the final order is alphabetical.
4. `+` and `*` create new lists.
5. A `bytearray` is a mutable sequence of bytes. `replace` returns a new one.

**⚠️ Issues.** Replacing `b"CINNA"` with `b"CARD"` in `CINNAMON` gives `CARDMON`, probably not the intended `CARDAMOM`; `replace(b"CINNAMON", b"CARDAMOM")` gives that. The label "String brew" should be "Strong brew".

### Important points

- `items = items.sort()` sets `items` to `None`. Use `sorted(items)` to get a new list.
- `[[0] * 2] * 3` repeats the **same** inner list three times:

```python
grid = [[0] * 2] * 3
grid[0][0] = 1
print(grid)

grid = [[0] * 2 for _ in range(3)]
grid[0][0] = 1
print(grid)
```

```text
[[1, 0], [1, 0], [1, 0]]
[[1, 0], [0, 0], [0, 0]]
```

- Appending and popping at the end is fast. `insert(0, x)` and `pop(0)` are slow on long lists; use `collections.deque`.

## 2.6 Sets

**Concept.** An unordered collection of **unique**, hashable items. The course board shows two overlapping circles, `a` and `b`.

| Operation | Operator | Meaning |
|---|---|---|
| union | `a \| b` | in either |
| intersection | `a & b` | in both |
| difference | `a - b` | in `a` only |
| symmetric difference | `a ^ b` | in exactly one |

### Syntax

```text
s = {"ginger", "clove"}
empty = set()                 {} is an empty dict, not a set
s.add(x)   s.discard(x)   x in s
```

**Course code:** [`02_datatypes/chapter_9.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/02_datatypes/chapter_9.py)

### Output

```text
All spices: {'cloves', 'ginger', 'cardamom', 'black pepper', 'cinnamon'}
common spices: {'ginger'}
Only in essential spices: {'cinnamon', 'cardamom'}
Is 'cloves' in optional spices? True
```

**Explanation.** `|`, `&` and `-` follow the table, and `in` is a membership test.

**Use cases.** Removing duplicates, checking permissions (`required <= granted`), and finding overlap between tags.

```python
required = {"orders:read"}
granted = {"orders:read", "orders:write"}
print(required <= granted)
print(list(dict.fromkeys(["b", "a", "b"])))   # de-duplicate, keeping order
```

```text
True
['b', 'a']
```

**Important point.** Membership in a set takes about the same time however large it is; a list must be scanned.

## 2.7 Dictionaries

**Concept.** A mutable mapping from **keys** to **values**. A list is looked up by position; a dictionary by key, such as `first_name` on the course board.

### Syntax

```text
d = {"key": value}
d = dict(key=value)
d["key"]               read; KeyError if missing
d.get("key", default)  read safely
d["key"] = value       add or replace
del d["key"]
d.keys()  d.values()  d.items()
d.update(other)   d | other   d.popitem()
```

**Course code:** [`02_datatypes/chapter_10.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/02_datatypes/chapter_10.py)

### Output

```text
Chai order: {'type': 'Masala Chai', 'size': 'Large', 'sugar': 2}
Recipe base: black tea
Recipe: {'base': 'black tea', 'liquid': 'milk'}
Recipe: {'base': 'black tea'}
Is sugar in the order? True
Removed last item: ('sugar', 1)
Updated chai recipe: {'base': 'black tea', 'cardamom': 'crushed', 'ginger': 'sliced'}
customer_note is: Medium
```

### Explanation

1. Two ways to create: `dict(...)` and `{}`.
2. `del` removes a key; `in` checks **keys**.
3. `popitem()` removes the last inserted pair, here `('sugar', 1)`.
4. `update` merges another dictionary in.
5. `get` returns the value, or the default when the key is missing.

**Important points.** Keys are unique and hashable. Dictionaries keep insertion order (Python 3.7 and later). The file has the `keys()`, `values()` and `items()` lines commented out; this is what they do:

```python
order = {"type": "Ginger Chai", "size": "Medium"}
print(list(order.keys()))
print(list(order.values()))
for key, value in order.items():
    print(f"{key}={value}")
print(order | {"size": "Large"})
```

```text
['type', 'size']
['Ginger Chai', 'Medium']
type=Ginger Chai
size=Medium
{'type': 'Ginger Chai', 'size': 'Large'}
```

**Use cases.** JSON request and response bodies, configuration, caches and lookup tables.

## 2.8 Dates, time and `collections`

**Concept.** The course board lists `datetime`, `time`, `calendar`, `timedelta`, the third-party `arrow` and `dateutil`, and `collections`.

| Tool | Use it for |
|---|---|
| `datetime` | dates and times |
| `timedelta` | a duration |
| `zoneinfo` | real time zones |
| `time` | timestamps, sleeping, measuring |
| `calendar` | calendar arithmetic |
| `collections` | `namedtuple`, `deque`, `Counter`, `defaultdict` |

**Course code:** [`02_datatypes/chapter_11.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/02_datatypes/chapter_11.py)

### Output

```text
ModuleNotFoundError: No module named 'arrow'
```

### ⚠️ Issues

1. It fails here because `arrow` is not installed: `python -m pip install arrow`.
2. `brewing_time.to("Europe/Rome")` returns a **new** object that is thrown away.
3. `chaiProfile` is defined but never used, and by convention a class name is `ChaiProfile`.
4. The imports belong together at the top.

### Corrected version using only the standard library

```python
from collections import namedtuple
from datetime import datetime, timedelta, timezone
from zoneinfo import ZoneInfo

brewed = datetime(2026, 12, 24, 8, 30, tzinfo=timezone.utc)
rome = brewed.astimezone(ZoneInfo("Europe/Rome"))
print(rome.isoformat())
print((brewed + timedelta(minutes=5)).strftime("%H:%M"))

ChaiProfile = namedtuple("ChaiProfile", ["flavor", "aroma"])
profile = ChaiProfile("masala", "strong")
print(profile.flavor, profile[1])
```

```text
2026-12-24T09:30:00+01:00
08:35
masala strong
```

On Windows, `zoneinfo` may also need `python -m pip install tzdata`.

```python
from collections import Counter, defaultdict, deque

print(Counter(["tea", "coffee", "tea"]).most_common(1))

by_size = defaultdict(list)
by_size["large"].append("Asha")
print(dict(by_size))

queue = deque(["first", "second"])
print(queue.popleft())
```

```text
[('tea', 2)]
{'large': ['Asha']}
first
```

**Important point.** Store and compare times in **UTC** with a time zone attached; convert only for display. `datetime.utcnow()` is deprecated: use `datetime.now(timezone.utc)`.

## 2.9 Choosing a type

| You need | Use |
|---|---|
| Ordered items that change | `list` |
| A fixed group of values | `tuple` |
| Unique items, fast membership | `set` |
| Lookup by name or ID | `dict` |
| Money | `Decimal` |
| Text / raw data | `str` / `bytes` |
| A fixed set of choices | `Enum` |
| A record with named fields | `dataclass` |

## 2.10 Modern tools and alternatives

The built-in types remain the foundation. These add structure and checking.

| Traditional | Modern or richer option | Worth learning? |
|---|---|---|
| Plain `dict` for records | `dataclass` (built in) | Yes |
| Plain `dict` for JSON shapes | `TypedDict` | Yes, with a type checker |
| `namedtuple` | `typing.NamedTuple` | Yes, it supports type hints |
| String constants | `Enum`, `StrEnum` (3.11) | Yes |
| Manual validation | Pydantic 2.14.4 | Yes, essential for FastAPI (Chapter 14) |
| `datetime` + `zoneinfo` | arrow 1.4.0, pendulum 3.3.0, python-dateutil, whenever 0.11.1 | Usually not needed; `whenever` is young (0.x) |
| `MappingProxyType` for read-only mappings | `frozendict` (**3.15 only**) | Know it exists |

```python
from dataclasses import dataclass, field
from enum import StrEnum
from typing import NamedTuple, TypedDict

class Size(StrEnum):
    SMALL = "small"
    LARGE = "large"

class Message(TypedDict):
    role: str
    content: str

class Price(NamedTuple):
    size: Size
    rupees: int

@dataclass
class Order:
    size: Size
    extras: list[str] = field(default_factory=list)

message: Message = {"role": "user", "content": "One chai"}
print(Order(Size("large")))
print(Price(Size.SMALL, 10).rupees, message["role"])
```

```text
Order(size=<Size.LARGE: 'large'>, extras=[])
10 user
```

**New in recent versions.** Python 3.15 adds the built-in `frozendict` (an immutable mapping, PEP 814) and a `sentinel` type (PEP 661). Not run here: this machine uses 3.13.

**Not relevant to this chapter:** deployment, task queues, migrations and authentication.

## 2.11 Real-world industry implementation

The code here is **illustrative**, written for these notes.

### A. Basic

```python
order = {"size": "small", "cups": 2}
print(order["cups"] * 10)
```

```text
20
```

### B. Practical: parse a JSON request

```python
import json
from decimal import Decimal

body = '{"items": [{"name": "chai", "price": "10.50", "qty": 2}]}'
data = json.loads(body)
total = sum(Decimal(item["price"]) * item["qty"] for item in data["items"])
print(total)
```

```text
21.00
```

### C. Production style

```text
shop/
    src/shop/
        models.py        types that describe the data
        pricing.py       business rules
        api.py           HTTP layer
    tests/test_pricing.py
```

```python
# file: shop/src/shop/models.py
from dataclasses import dataclass
from decimal import Decimal
from enum import StrEnum

class Size(StrEnum):
    SMALL = "small"
    MEDIUM = "medium"
    LARGE = "large"

@dataclass(frozen=True, slots=True)
class OrderLine:
    size: Size
    quantity: int
    tags: frozenset[str] = frozenset()

    def __post_init__(self) -> None:
        if self.quantity < 1:
            raise ValueError("quantity must be at least 1")
```

```python
# file: shop/src/shop/pricing.py
from collections.abc import Iterable, Mapping
from decimal import Decimal
from types import MappingProxyType

from shop.models import OrderLine, Size

PRICES: Mapping[Size, Decimal] = MappingProxyType(
    {Size.SMALL: Decimal("10"), Size.MEDIUM: Decimal("15"), Size.LARGE: Decimal("20")}
)

def total(lines: Iterable[OrderLine]) -> Decimal:
    return sum((PRICES[line.size] * line.quantity for line in lines), Decimal("0"))
```

```python
# file: shop/src/shop/__init__.py
"""Chai shop pricing."""
```

```python
# file: shop/tests/test_pricing.py
from decimal import Decimal

import pytest

from shop.models import OrderLine, Size
from shop.pricing import total

def test_total():
    assert total([OrderLine(Size.SMALL, 2), OrderLine(Size.LARGE, 1)]) == Decimal("40")

def test_quantity_must_be_positive():
    with pytest.raises(ValueError):
        OrderLine(Size.SMALL, 0)
```

```python
# file: shop/src/shop/api.py
from fastapi import FastAPI
from pydantic import BaseModel, Field

from shop.models import OrderLine, Size
from shop.pricing import total

app = FastAPI()

class LineIn(BaseModel):
    size: Size
    quantity: int = Field(ge=1, le=50)

@app.post("/quote")
def quote(lines: list[LineIn]) -> dict[str, str]:
    result = total(OrderLine(line.size, line.quantity) for line in lines)
    return {"total": str(result)}
```

The models, pricing and tests were run. `api.py` was **not run** (FastAPI is not installed here).

### D. Why it is written this way

| Choice | Problem it solves |
|---|---|
| `Size` enum | A typo such as `"lrage"` fails at the boundary, not deep inside |
| `Decimal` | No float rounding in money |
| `frozen=True` | An order line cannot be changed by accident |
| `slots=True` | Less memory, and no accidental new attributes |
| `MappingProxyType` | The price table is read-only |
| `frozenset` default | A safe, immutable default |
| Pydantic model in `api.py` | Untrusted input is validated once |

**Beginner to production:** loose dictionaries become typed models; strings become enums; floats become `Decimal`.

**GenAI and RAG:** chat history is a `list` of `{"role", "content"}` dictionaries, document metadata is a `dict`, retrieved chunk IDs are de-duplicated with a `set`, and embeddings are lists of floats.

**Databases:** `Decimal` maps to `NUMERIC` columns and UTC `datetime` to `timestamptz` (covered later).

**Further study:** the [FastAPI full-stack template](https://github.com/fastapi/full-stack-fastapi-template) is a real project that uses typed models throughout.

## 2.12 Practice questions with solutions

The folder contains demonstrations rather than set questions, so these are **new**, based on its code.

**Practice question 2.1:** Write code that removes duplicate spices from a list while keeping their original order.

### Solution

```python
spices = ["ginger", "clove", "ginger", "tulsi", "clove"]
print(list(dict.fromkeys(spices)))
```

```text
['ginger', 'clove', 'tulsi']
```

Dictionary keys are unique and keep insertion order.

**Practice question 2.2:** Write code that counts how many times each drink appears in a list of orders.

### Solution

```python
orders = ["chai", "coffee", "chai"]
counts = {}
for drink in orders:
    counts[drink] = counts.get(drink, 0) + 1
print(counts)
```

```text
{'chai': 2, 'coffee': 1}
```

`collections.Counter(orders)` does the same.

**Practice question 2.3:** Write code that checks whether a word is a palindrome (reads the same forwards and backwards).

### Solution

```python
word = "Level".lower()
print(word == word[::-1])
```

```text
True
```

**Practice question 2.4:** Write code that finds the spices common to two recipes and returns them in sorted order.

### Solution

```python
print(sorted({"ginger", "clove"} & {"ginger", "mint"}))
```

```text
['ginger']
```

## 2.13 Interview preparation and FAQs

### Beginner

**Interview question 2.1:** What is the difference between a mutable object and an immutable object?

### Answer

A mutable object can change its value while keeping its identity; an immutable one cannot.

**Follow-up question:** Name two mutable types and two immutable types.

**Follow-up answer:** Mutable: `list` and `dict`. Immutable: `str` and `tuple`.

**Interview question 2.2:** When should you use a list, a tuple, a set or a dictionary?

### Answer

Changing sequence, fixed group, unique items, key lookup.

**Follow-up question:** Which gives the fastest membership test?

**Follow-up answer:** `set` and `dict`.

**Interview question 2.3:** What is the difference between the `==` operator and the `is` operator?

### Answer

Value equality versus same object.

```python
a, b = [1], [1]
print(a == b, a is b)
```

```text
True False
```

**Follow-up question:** When should you use `is`?

**Follow-up answer:** With `None` and other singletons.

**Interview question 2.4:** Why does `0.1 + 0.2 != 0.3` evaluate to `True`?

### Answer

Floats are binary approximations. Use `math.isclose` or `Decimal`.

**Follow-up question:** How would you store amounts of money?

**Follow-up answer:** As `Decimal` values built from strings, or as whole numbers of the smallest unit, such as paise.

### Intermediate

**Interview question 2.5:** What is wrong with using a mutable object as a default argument?

### Answer

The default is created once, when the function is defined, and shared by all calls.

```python
def bad(item, box=[]):
    box.append(item)
    return box

def good(item, box=None):
    box = [] if box is None else box
    box.append(item)
    return box

bad(1)
print(bad(2))
good(1)
print(good(2))
```

```text
[1, 2]
[2]
```

**Follow-up question:** How do dataclasses handle this?

**Follow-up answer:** `field(default_factory=list)`.

**Interview question 2.6:** What is the difference between a shallow copy and a deep copy?

### Answer

```python
import copy

a = [[1]]
shallow, deep = a.copy(), copy.deepcopy(a)
a[0].append(2)
print(shallow, deep)
```

```text
[[1, 2]] [[1]]
```

**Follow-up question:** Does slicing `a[:]` copy deeply?

**Follow-up answer:** No.

**Interview question 2.7:** Which objects can be used as dictionary keys?

### Answer

Anything **hashable**: its hash never changes and equal objects hash equally. A list cannot; a tuple of strings can.

**Follow-up question:** Is `([1], 2)` hashable?

**Follow-up answer:** No, it contains a list.

**Interview question 2.8:** What is the difference between the list methods `append` and `extend`?

### Answer

```python
a, b = [1], [1]
a.append([2, 3])
b.extend([2, 3])
print(a, b)
```

```text
[1, [2, 3]] [1, 2, 3]
```

**Follow-up question:** What do they return?

**Follow-up answer:** `None`.

**Interview question 2.9:** What is the difference between `str` and `bytes`?

### Answer

`str` holds Unicode characters; `bytes` holds raw 8-bit values. Encode to go out, decode to come in.

**Follow-up question:** What is UTF-8?

**Follow-up answer:** The most widely used way of encoding Unicode characters as bytes. It uses one to four bytes per character and matches ASCII for the basic characters.

### Advanced

**Interview question 2.10:** How does a dictionary find a key so quickly?

### Answer

It hashes the key to choose a slot, then compares for equality. Average lookup takes constant time; many colliding hashes make it slower.

**Follow-up question:** Why must dictionary keys be immutable in practice?

**Follow-up answer:** The dictionary places a key according to its hash. If the key changed, its hash would change and the entry could no longer be found.

**Interview question 2.11:** Why can `a is b` sometimes be `True` for two equal integers?

### Answer

CPython reuses some objects, such as small integers. It is an implementation detail, so never rely on it.

**Follow-up question:** What should you use instead?

**Follow-up answer:** `==`.

**Interview question 2.12:** How does CPython free memory that is no longer used?

### Answer

CPython mainly counts references and frees an object when the count reaches zero; a garbage collector handles reference cycles.

**Follow-up question:** Can two lists refer to each other?

**Follow-up answer:** Yes, that is a cycle.

### Scenario-based

**Interview question 2.13:** An API endpoint that checks each request against a blocklist is slow. What would you change?

### Answer

Store the blocklist in a `set`, built once, instead of scanning a list on every request.

**Follow-up question:** And if it does not fit in memory?

**Follow-up answer:** A database index or Redis.

**Interview question 2.14:** Invoice totals are wrong by one paisa. What is the likely cause, and how do you fix it?

### Answer

Floats were used for money. Switch to `Decimal` built from strings, or store integer paise.

**Follow-up question:** At which point should rounding happen?

**Follow-up answer:** At clearly defined business points, such as each invoice line or the final total, using one agreed rounding rule. Do not round intermediate values arbitrarily.

### Tricky

**Interview question 2.15:** What does the following code print, and why?

```python
t = ([1], 2)
t[0].append(3)
print(t)
```

### Answer

```text
([1, 3], 2)
```

The tuple still refers to the same list; the list changed.

**Interview question 2.16:** What does the following code print, and why?

```python
print(True + True, {1: "a", True: "b"})
```

### Answer

```text
2 {1: 'b'}
```

`True == 1` with the same hash, so they are one key.

**FAQ 2.1:** Are Python strings arrays of characters?

**Answer:** They are sequences, but there is no separate character type: `s[0]` is a string of length 1.

**FAQ 2.2:** Is a `tuple` faster than a `list`?

**Answer:** Slightly to create. Choose by meaning, not speed.

## 2.14 Common mistakes and best practices

| Mistake | Do this instead |
|---|---|
| `x = items.sort()` | `x = sorted(items)` |
| `{}` for an empty set | `set()` |
| Mutable default argument | `None` or `default_factory` |
| `float` for money | `Decimal` or integer units |
| `d[key]` for optional data | `d.get(key)` |
| Naive `datetime` values | Time-zone aware UTC |
| `[[0] * n] * m` | A comprehension |
| Names such as `dict` or `list` | Do not shadow built-ins |

## 2.15 Quick revision

- Names refer to objects; assignment does not copy.
- Immutable: numbers, `str`, `tuple`, `bytes`. Mutable: `list`, `dict`, `set`.
- Slices include the start and exclude the stop.
- Sets hold unique items; dictionaries map keys to values.
- Floats are approximate; use `Decimal` for money.
- Keep times in UTC.

## 2.16 Summary of issues in the folder

| File | Issue |
|---|---|
| `chapter_2.py` | Labels say "id" but print the set |
| `chapter_5.py` | `Fraction` and `Decimal` imported, unused |
| `chapter_6.py` | Leading space in the "last word"; wrong label on the reversed string |
| `chapter_8.py` | `CARDMON`; "String brew" typo |
| `chapter_11.py` | Needs `arrow`; result of `.to()` discarded; unused `namedtuple` |

## References

- [Built-in types](https://docs.python.org/3/library/stdtypes.html)
- [Data model: objects, identity and mutability](https://docs.python.org/3/reference/datamodel.html)
- [decimal](https://docs.python.org/3/library/decimal.html), [datetime](https://docs.python.org/3/library/datetime.html), [zoneinfo](https://docs.python.org/3/library/zoneinfo.html), [collections](https://docs.python.org/3/library/collections.html)
- [dataclasses](https://docs.python.org/3/library/dataclasses.html) and [enum](https://docs.python.org/3/library/enum.html)
- [What's new in Python 3.15](https://docs.python.org/3.15/whatsnew/3.15.html)
- [Pydantic](https://docs.pydantic.dev/) and [Arrow](https://arrow.readthedocs.io/)

Only the "What's new" page was fetched for this chapter; the other links are standard documentation pages that were not re-read today.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Python course code](https://github.com/hiteshchoudhary/python-udemy) by Hitesh Choudhary, with corrections and additions.

</div>
