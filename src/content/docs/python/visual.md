---
title: "Python visual guide"
description: "Python visual guide: Data types, functions, classes, async, Pydantic and real projects."
sidebar: {"label":"Visual guide","order":3}
head: [{"tag":"style","content":"html:root{--hue:210}"}]
---

<nav class="doc-tabs" aria-label="Python documents" data-pagefind-ignore><a href="/python/handbook/">Handbook</a><a href="/python/interview/">Interview</a><a href="/python/visual/" aria-current="true">Visual guide</a><a href="/python/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python 3.13</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Python_Visual_Learning_Guide.pdf">Visual guide PDF</a></p>

Diagrams, flowcharts, mind maps and memory pictures for all 20 chapters.

## How to use this guide

Diagrams, flowcharts, mind maps and memory pictures for all 20 chapters, in the same order as the Python Learning Handbook.

### How to use each topic

1. Study the **diagram** first.
2. Read **How to read it**.
3. Run the **code example** and compare the output.
4. Open the same section number in the handbook for the code and the full explanation.

### What the shapes and colours mean

<div class="figure-wrap"><img class="figure" src="/img/python/legend.webp" width="1379" height="85" loading="lazy" decoding="async" alt="Diagram: What the shapes and colours mean"></div>

## Learning roadmap

<div class="figure-wrap"><img class="figure" src="/img/python/roadmap.webp" width="1373" height="792" loading="lazy" decoding="async" alt="Roadmap of the twenty chapters"></div>

The handbook chapters build on each other from left to right and top to bottom.

## Chapter 1: Getting Started with Python and its Environment

<div class="figure-wrap"><img class="figure" src="/img/python/map01.webp" width="724" height="974" loading="lazy" decoding="async" alt="Diagram: Chapter 1: Getting Started with Python and its Environment"></div>

### 1.1 What is Python?

<div class="figure-wrap"><img class="figure" src="/img/python/c01_1.webp" width="1015" height="462" loading="lazy" decoding="async" alt="What is Python?"></div>

**How to read it:** Start at the left and follow each branch to a feature and what it means in practice.

```python
name = "Python"
version = 3
print(name, version, type(version).__name__)
```

```text
Python 3 int
```

### 1.2 How Python runs your code

<div class="figure-wrap"><img class="figure" src="/img/python/c01_2.webp" width="1270" height="130" loading="lazy" decoding="async" alt="How Python runs your code"></div>

**How to read it:** CPython first translates the whole file into bytecode, then the virtual machine executes it line by line. A syntax error stops at the compile step, so nothing runs.

```python
import dis

code = compile("total = 2 + 3\nprint(total)", "demo", "exec")
exec(code)
print(len(list(dis.get_instructions(code))) > 0)
```

```text
5
True
```

### 1.3 Running Python

<div class="figure-wrap"><img class="figure" src="/img/python/c01_3.webp" width="1379" height="561" loading="lazy" decoding="async" alt="Running Python"></div>

**How to read it:** One interpreter, four ways to give it code.

```python
name = "Asha"
print(f"Hello, {name}")
```

```text
Hello, Asha
```

### 1.4 Basic syntax rules

<div class="figure-wrap"><img class="figure" src="/img/python/c01_4.webp" width="1031" height="392" loading="lazy" decoding="async" alt="Basic syntax rules"></div>

**How to read it:** Indentation is the structure of the program. The indented line runs only when the condition is true; the last line always runs.

```python
price = 30
if price > 20:
    print("premium")
print("done")
```

```text
premium
done
```

### 1.5 Thinking like a programmer

<div class="figure-wrap"><img class="figure" src="/img/python/c01_5.webp" width="1032" height="816" loading="lazy" decoding="async" alt="Thinking like a programmer"></div>

**How to read it:** Break a task into small ordered steps with decisions. Each box later becomes a function and each diamond an if.

```python
def boil_water():
    print("Boiling water")

def make_chai(has_leaves):
    boil_water()
    if not has_leaves:
        print("Buy tea leaves")
    print("Serve")

make_chai(False)
```

```text
Boiling water
Buy tea leaves
Serve
```

### 1.6 A first look at classes

<div class="figure-wrap"><img class="figure" src="/img/python/c01_6.webp" width="1180" height="352" loading="lazy" decoding="async" alt="A first look at classes"></div>

**How to read it:** One blueprint produces many objects, and each object keeps its own data.

```python
class Chai:
    def __init__(self, sweetness):
        self.sweetness = sweetness

masala, ginger = Chai(2), Chai(3)
print(masala.sweetness, ginger.sweetness)
```

```text
2 3
```

### 1.7 Organising code: modules and packages

<div class="figure-wrap"><img class="figure" src="/img/python/c01_7.webp" width="954" height="314" loading="lazy" decoding="async" alt="Organising code: modules and packages"></div>

**How to read it:** A module is one file and a package is a folder of modules. The arrows show what contains what.

```python
import math
from pathlib import Path

print(math.sqrt(16), Path("utils") / "math_utils.py" != "")
```

```text
4.0 True
```

### 1.8 Virtual environments

<div class="figure-wrap"><img class="figure" src="/img/python/c01_8.webp" width="1379" height="313" loading="lazy" decoding="async" alt="Virtual environments"></div>

**How to read it:** Each project gets a private package folder, so versions never collide.

```python
import sys

print("inside a venv:", sys.prefix != sys.base_prefix)
```

```text
inside a venv: False
```

### 1.9 pip and requirements.txt

<div class="figure-wrap"><img class="figure" src="/img/python/c01_9.webp" width="1177" height="310" loading="lazy" decoding="async" alt="pip and requirements.txt"></div>

**How to read it:** The requirements file carries the exact package versions from one computer to another.

```python
python -m venv .venv
.venv\Scripts\activate
python -m pip install -r requirements.txt
```

This example is shown only; it was not run.

### 1.10 Modern tools: the uv workflow

<div class="figure-wrap"><img class="figure" src="/img/python/c01_10.webp" width="1087" height="96" loading="lazy" decoding="async" alt="Modern tools: the uv workflow"></div>

**How to read it:** uv records what you asked for in pyproject.toml and what was installed in uv.lock, and creates the environment for you.

```python
uv init myapp
uv add requests
uv run main.py
```

This example is shown only; it was not run.

### 1.11 Code quality, testing and logging

<div class="figure-wrap"><img class="figure" src="/img/python/c01_11.webp" width="1304" height="264" loading="lazy" decoding="async" alt="Code quality, testing and logging"></div>

**How to read it:** Each tool catches a different kind of problem before users see it.

```python
import logging
import sys

logging.basicConfig(stream=sys.stdout, format="%(levelname)s: %(message)s", level=logging.INFO)
logging.info("order %s received", 42)
```

```text
INFO: order 42 received
```

### 1.12 Project hygiene

<div class="figure-wrap"><img class="figure" src="/img/python/c01_12.webp" width="866" height="462" loading="lazy" decoding="async" alt="Project hygiene"></div>

**How to read it:** The two branches separate what belongs in the repository from what must stay on your computer.

```python
ignored = {".venv", ".env", "__pycache__"}
for name in ["main.py", ".env", "README.md"]:
    print(name, "ignore" if name in ignored else "commit")
```

```text
main.py commit
.env ignore
README.md commit
```

## Chapter 2: Python Data Types

<div class="figure-wrap"><img class="figure" src="/img/python/map02.webp" width="705" height="684" loading="lazy" decoding="async" alt="Diagram: Chapter 2: Python Data Types"></div>

### 2.1 Objects, names and mutability

<div class="figure-wrap"><img class="figure" src="/img/python/c02_1.webp" width="1180" height="426" loading="lazy" decoding="async" alt="Objects, names and mutability"></div>

**How to read it:** A name is a label pointing at an object. a and b are two labels on one list, so a change through a is seen through b. c is a different list.

```python
a = ["ginger"]
b = a
c = a.copy()
a.append("clove")
print(b, c, a is b, a is c)
```

```text
['ginger', 'clove'] ['ginger'] True False
```

### 2.2 Numbers

<div class="figure-wrap"><img class="figure" src="/img/python/c02_2.webp" width="1030" height="388" loading="lazy" decoding="async" alt="Diagram: 2.2 Numbers"></div>

**How to read it:** Choose the branch by what must be exact.

```python
from decimal import Decimal

print(7 / 2, 7 // 2, 7 % 2, 2 ** 3)
print(0.1 + 0.2, Decimal("0.1") + Decimal("0.2"))
```

```text
3.5 3 1 8
0.30000000000000004 0.3
```

### 2.3 Strings

<div class="figure-wrap"><img class="figure" src="/img/python/c02_3.webp" width="770" height="240" loading="lazy" decoding="async" alt="Diagram: 2.3 Strings"></div>

**How to read it:** A string is a fixed row of characters. A slice takes from the start index up to, but not including, the stop index.

```python
text = "Chai tea"
print(text[0], text[-1], text[0:4], text[-3:], text[::-1])
```

```text
C a Chai tea aet iahC
```

### 2.4 Tuples

<div class="figure-wrap"><img class="figure" src="/img/python/c02_4.webp" width="643" height="450" loading="lazy" decoding="async" alt="Diagram: 2.4 Tuples"></div>

**How to read it:** A tuple groups values that stay together. Unpacking gives each position its own name.

```python
a, b = 1, 2
a, b = b, a
first, *rest = ("black", "milk", "sugar")
print(a, b, first, rest)
```

```text
2 1 black ['milk', 'sugar']
```

### 2.5 Lists

<div class="figure-wrap"><img class="figure" src="/img/python/c02_5.webp" width="957" height="340" loading="lazy" decoding="async" alt="Diagram: 2.5 Lists"></div>

**How to read it:** Lists can change in place. Indexes are reassigned when items move.

```python
items = ["water", "milk", "sugar"]
items.insert(1, "tea")
items.append("ginger")
print(items.pop(), items)
```

```text
ginger ['water', 'tea', 'milk', 'sugar']
```

### 2.6 Sets

<div class="figure-wrap"><img class="figure" src="/img/python/c02_6.webp" width="1100" height="500" loading="lazy" decoding="async" alt="Diagram: 2.6 Sets"></div>

**How to read it:** a | b is everything, a & b is the middle, a - b is only the left part and a ^ b is both outer parts.

```python
a = {"ginger", "milk", "tea", "sugar"}
b = {"lemon", "tea", "sugar"}
print(sorted(a & b), sorted(a - b), sorted(a ^ b))
```

```text
['sugar', 'tea'] ['ginger', 'milk'] ['ginger', 'lemon', 'milk']
```

### 2.7 Dictionaries

<div class="figure-wrap"><img class="figure" src="/img/python/c02_7.webp" width="1288" height="300" loading="lazy" decoding="async" alt="Diagram: 2.7 Dictionaries"></div>

**How to read it:** A dictionary finds a value from its key directly, without searching item by item.

```python
order = {"type": "masala", "size": "large"}
order["sugar"] = 2
print(order["type"], order.get("milk", "none"), list(order))
```

```text
masala none ['type', 'size', 'sugar']
```

### 2.8 Dates, time and collections

<div class="figure-wrap"><img class="figure" src="/img/python/c02_8.webp" width="941" height="536" loading="lazy" decoding="async" alt="Dates, time and collections"></div>

**How to read it:** Reach for these before writing your own counting or date arithmetic.

```python
from collections import Counter
from datetime import date, timedelta

print(date(2026, 1, 30) + timedelta(days=3))
print(Counter("chaha").most_common(1))
```

```text
2026-02-02
[('h', 2)]
```

### 2.9 Choosing a type

<div class="figure-wrap"><img class="figure" src="/img/python/c02_9.webp" width="904" height="604" loading="lazy" decoding="async" alt="Choosing a type"></div>

**How to read it:** Answer the questions from top to bottom; the first yes picks the container.

```python
print(type({}).__name__, type(set()).__name__, type((1,)).__name__, type([1]).__name__)
```

```text
dict set tuple list
```

## Chapter 3: Conditionals

<div class="figure-wrap"><img class="figure" src="/img/python/map03.webp" width="713" height="678" loading="lazy" decoding="async" alt="Diagram: Chapter 3: Conditionals"></div>

### 3.1 Making decisions with `if`

<div class="figure-wrap"><img class="figure" src="/img/python/c03_1.webp" width="835" height="398" loading="lazy" decoding="async" alt="Making decisions with if"></div>

**How to read it:** The diamond is the condition. Only one path is taken to reach the next step.

```python
has_leaves = False
if not has_leaves:
    print("Buy leaves")
print("Make the tea")
```

```text
Buy leaves
Make the tea
```

### 3.2 `or` / `and`: combining conditions

<div class="figure-wrap"><img class="figure" src="/img/python/c03_2.webp" width="1379" height="238" loading="lazy" decoding="async" alt="or / and: combining conditions"></div>

**How to read it:** Python evaluates from the left and stops as soon as the answer is known (short-circuit).

```python
snack = "samosa"
print(snack == "cookies" or snack == "samosa")
print(snack in ("cookies", "samosa"), "" or "default", 0 and 1 / 0)
```

```text
True
True default 0
```

### 3.3 `if` / `elif` / `else` chains

<div class="figure-wrap"><img class="figure" src="/img/python/c03_3.webp" width="807" height="730" loading="lazy" decoding="async" alt="if / elif / else chains"></div>

**How to read it:** Conditions are tried from top to bottom. The first true one wins and the rest are skipped.

```python
def price(size):
    if size == "small":
        return 10
    elif size == "medium":
        return 15
    elif size == "large":
        return 20
    return "Unknown cup size"

print(price("medium"), price("huge"))
```

```text
15 Unknown cup size
```

### 3.4 Nested conditions

<div class="figure-wrap"><img class="figure" src="/img/python/c03_4.webp" width="1021" height="438" loading="lazy" decoding="async" alt="Nested conditions"></div>

**How to read it:** The inner question is asked only when the outer one is true.

```python
def report(active, temperature):
    if active:
        if temperature > 35:
            return "High temperature"
        return "Normal"
    return "Offline"

print(report(True, 38), report(True, 25), report(False, 99))
```

```text
High temperature Normal Offline
```

### 3.5 The conditional (ternary) expression

<div class="figure-wrap"><img class="figure" src="/img/python/c03_5.webp" width="1152" height="272" loading="lazy" decoding="async" alt="The conditional (ternary) expression"></div>

**How to read it:** One line that chooses between two values: value_if_true if condition else value_if_false.

```python
for amount in (450, 120):
    fee = 0 if amount > 300 else 30
    print(amount, fee)
```

```text
450 0
120 30
```

### 3.6 `match` / `case`

<div class="figure-wrap"><img class="figure" src="/img/python/c03_6.webp" width="897" height="610" loading="lazy" decoding="async" alt="match / case"></div>

**How to read it:** The value is compared with each pattern in order; case _ catches everything else. Needs Python 3.10 or later.

```python
for seat in ("AC", "roof"):
    match seat:
        case "sleeper":
            print("no AC")
        case "AC" | "luxury":
            print("comfortable")
        case _:
            print("invalid seat")
```

```text
comfortable
invalid seat
```

### 3.7 The walrus operator in conditions

<div class="figure-wrap"><img class="figure" src="/img/python/c03_7.webp" width="1117" height="130" loading="lazy" decoding="async" alt="The walrus operator in conditions"></div>

**How to read it:** The := operator saves the value and tests it in the same place, so it is computed once.

```python
items = [1, 2, 3, 4]
if (n := len(items)) > 3:
    print("too many:", n)
```

```text
too many: 4
```

### 3.8 Choosing the right form

<div class="figure-wrap"><img class="figure" src="/img/python/c03_8.webp" width="1131" height="706" loading="lazy" decoding="async" alt="Choosing the right form"></div>

**How to read it:** Use the simplest form that says what you mean.

```python
prices = {"small": 10, "large": 20}
print(prices.get("large", "unknown"))
```

```text
20
```

## Chapter 4: Loops

<div class="figure-wrap"><img class="figure" src="/img/python/map04.webp" width="707" height="934" loading="lazy" decoding="async" alt="Diagram: Chapter 4: Loops"></div>

### 4.1 What a loop is

<div class="figure-wrap"><img class="figure" src="/img/python/c04_1.webp" width="998" height="398" loading="lazy" decoding="async" alt="What a loop is"></div>

**How to read it:** The arrow going back up is what makes it a loop.

```python
for cup in ("first", "second"):
    print("serve", cup)
print("done")
```

```text
serve first
serve second
done
```

### 4.2 `for` with `range()`

<div class="figure-wrap"><img class="figure" src="/img/python/c04_2.webp" width="676" height="200" loading="lazy" decoding="async" alt="for with range()"></div>

**How to read it:** token takes each value in turn, one per pass of the loop.

```python
for token in range(1, 4):
    print(f"Serving chai to Token #{token}")
print(list(range(0, 10, 3)))
```

```text
Serving chai to Token #1
Serving chai to Token #2
Serving chai to Token #3
[0, 3, 6, 9]
```

### 4.3 Looping over a collection

<div class="figure-wrap"><img class="figure" src="/img/python/c04_3.webp" width="1332" height="130" loading="lazy" decoding="async" alt="Looping over a collection"></div>

**How to read it:** A for loop asks the collection for an iterator and takes items until it runs out. No indexes are needed.

```python
orders = iter(["Asha", "Ravi"])
print(next(orders))
print(next(orders))
print(next(orders, "no more"))
```

```text
Asha
Ravi
no more
```

### 4.4 `enumerate()`: item and number together

<div class="figure-wrap"><img class="figure" src="/img/python/c04_4.webp" width="792" height="200" loading="lazy" decoding="async" alt="enumerate(): item and number together"></div>

**How to read it:** enumerate pairs each item with a counter, so you never manage the number yourself.

```python
for number, item in enumerate(["Green", "Lemon"], start=1):
    print(number, item)
```

```text
1 Green
2 Lemon
```

### 4.5 `zip()`: several collections together

<div class="figure-wrap"><img class="figure" src="/img/python/c04_5.webp" width="1348" height="392" loading="lazy" decoding="async" alt="zip(): several collections together"></div>

**How to read it:** zip walks the lists side by side and stops at the shortest. Use strict=True to get an error instead.

```python
names, bills = ["Asha", "Ravi", "Meena"], [50, 70]
print(list(zip(names, bills)))
```

```text
[('Asha', 50), ('Ravi', 70)]
```

### 4.6 `while` loops

<div class="figure-wrap"><img class="figure" src="/img/python/c04_6.webp" width="1007" height="398" loading="lazy" decoding="async" alt="while loops"></div>

**How to read it:** The condition is checked before every pass. The body must change something, or the loop never ends.

```python
temperature = 40
while temperature < 100:
    temperature += 15
print(temperature)
```

```text
100
```

### 4.7 `break`, `continue` and `pass`

<div class="figure-wrap"><img class="figure" src="/img/python/c04_7.webp" width="1042" height="564" loading="lazy" decoding="async" alt="break, continue and pass"></div>

**How to read it:** continue skips the rest of this pass; break ends the whole loop; pass does nothing at all.

```python
for flavour in ["ginger", "out", "mint", "stop", "lemon"]:
    if flavour == "out":
        continue
    if flavour == "stop":
        break
    print(flavour)
```

```text
ginger
mint
```

### 4.8 `for ... else` and `while ... else`

<div class="figure-wrap"><img class="figure" src="/img/python/c04_8.webp" width="985" height="398" loading="lazy" decoding="async" alt="for ... else and while ... else"></div>

**How to read it:** Read else as "nothing broke out". It suits searches.

```python
for age in [15, 16]:
    if age >= 18:
        print("found an adult")
        break
else:
    print("no adult found")
```

```text
no adult found
```

### 4.9 The walrus operator `:=`

<div class="figure-wrap"><img class="figure" src="/img/python/c04_9.webp" width="1002" height="398" loading="lazy" decoding="async" alt="The walrus operator :="></div>

**How to read it:** The value is stored and tested in the loop header, avoiding a repeated read.

```python
queue = ["masala", "mint", "quit"]
while (order := queue.pop(0)) != "quit":
    print("make", order)
```

```text
make masala
make mint
```

### 4.10 Dictionaries instead of repeated cases

<div class="figure-wrap"><img class="figure" src="/img/python/c04_10.webp" width="1379" height="148" loading="lazy" decoding="async" alt="Dictionaries instead of repeated cases"></div>

**How to read it:** Data replaces a long if chain: adding a coupon means adding one line to the table.

```python
coupons = {"P20": (0.2, 0), "F10": (0, 10)}
for code in ("P20", "F10", "XX"):
    percent, fixed = coupons.get(code, (0, 0))
    print(code, 100 * percent + fixed)
```

```text
P20 20.0
F10 10
XX 0
```

### 4.11 Nested loops and complexity

<div class="figure-wrap"><img class="figure" src="/img/python/c04_11.webp" width="1379" height="119" loading="lazy" decoding="async" alt="Nested loops and complexity"></div>

**How to read it:** Work multiplies. Build a set or dictionary once instead of searching inside a loop.

```python
passes = sum(1 for _ in range(3) for _ in range(3))
print(passes)
```

```text
9
```

## Chapter 5: Functions

<div class="figure-wrap"><img class="figure" src="/img/python/map05.webp" width="708" height="906" loading="lazy" decoding="async" alt="Diagram: Chapter 5: Functions"></div>

### 5.1 Why functions

<div class="figure-wrap"><img class="figure" src="/img/python/c05_1.webp" width="1379" height="133" loading="lazy" decoding="async" alt="Why functions"></div>

**How to read it:** A function takes values in, does one job and hands a result back. Define it once, call it many times.

```python
def make_chai(kind):
    return f"{kind} chai ready"

print(make_chai("masala"))
print(make_chai("ginger"))
```

```text
masala chai ready
ginger chai ready
```

### 5.2 Reducing code duplication

<div class="figure-wrap"><img class="figure" src="/img/python/c05_2.webp" width="940" height="358" loading="lazy" decoding="async" alt="Reducing code duplication"></div>

**How to read it:** Three calls share one definition, so a change is made in one place.

```python
def print_order(name, chai):
    print(f"{name} ordered {chai}")

for name, chai in [("Asha", "masala"), ("Ravi", "lemon")]:
    print_order(name, chai)
```

```text
Asha ordered masala
Ravi ordered lemon
```

### 5.3 Splitting complex tasks

<div class="figure-wrap"><img class="figure" src="/img/python/c05_3.webp" width="894" height="240" loading="lazy" decoding="async" alt="Splitting complex tasks"></div>

**How to read it:** The top function reads like a table of contents; each branch does one job.

```python
def fetch_sales():
    return [100, -1, 250]

def filter_valid(rows):
    return [r for r in rows if r > 0]

def summarise(rows):
    return sum(rows)

print(summarise(filter_valid(fetch_sales())))
```

```text
350
```

### 5.4 Hiding implementation details

<div class="figure-wrap"><img class="figure" src="/img/python/c05_4.webp" width="1330" height="430" loading="lazy" decoding="async" alt="Hiding implementation details"></div>

**How to read it:** The caller sees one function. What happens inside can change without the caller noticing.

```python
def _validate(name):
    return bool(name.strip())

def register_user(name):
    return "saved" if _validate(name) else "rejected"

print(register_user("Asha"), register_user("  "))
```

```text
saved rejected
```

### 5.5 Improving readability

<div class="figure-wrap"><img class="figure" src="/img/python/c05_5.webp" width="1045" height="130" loading="lazy" decoding="async" alt="Improving readability"></div>

**How to read it:** A well named function says what the line means, and return gives the value back to the caller.

```python
def calculate_bill(cups, price_per_cup):
    return cups * price_per_cup

print(calculate_bill(3, 15))
```

```text
45
```

### 5.6 Improving traceability

<div class="figure-wrap"><img class="figure" src="/img/python/c05_6.webp" width="1285" height="426" loading="lazy" decoding="async" alt="Improving traceability"></div>

**How to read it:** When the tax rule is wrong, there is exactly one line to inspect.

```python
def add_vat(price, vat_rate):
    return price * (100 + vat_rate) / 100

print([add_vat(p, 10) for p in (100, 200, 350)])
```

```text
[110.0, 220.0, 385.0]
```

### 5.7 Scopes and name resolution

<div class="figure-wrap"><img class="figure" src="/img/python/c05_7.webp" width="1159" height="130" loading="lazy" decoding="async" alt="Scopes and name resolution"></div>

**How to read it:** Python searches for a name from left to right (the LEGB rule) and stops at the first match. global and nonlocal let you rebind an outer name.

```python
chai = "global"

def shop():
    chai = "enclosing"

    def team():
        chai = "local"
        return chai

    return team(), chai

print(shop(), chai)
```

```text
('local', 'enclosing') global
```

### 5.8 Parameters and arguments

<div class="figure-wrap"><img class="figure" src="/img/python/c05_8.webp" width="1167" height="388" loading="lazy" decoding="async" alt="Parameters and arguments"></div>

**How to read it:** Each branch is one kind of parameter and how a caller fills it.

```python
def order(chai, size="small", *extras, fast=False, **notes):
    print(chai, size, extras, fast, notes)

order("masala")
order("mint", "large", "honey", fast=True, table=4)
```

```text
masala small () False {}
mint large ('honey',) True {'table': 4}
```

### 5.9 Return values

<div class="figure-wrap"><img class="figure" src="/img/python/c05_9.webp" width="962" height="484" loading="lazy" decoding="async" alt="Return values"></div>

**How to read it:** Every call produces a value, even if it is None.

```python
def nothing():
    pass

def two():
    return 1, 2

a, b = two()
print(nothing(), a, b)
```

```text
None 1 2
```

### 5.10 Types of functions

<div class="figure-wrap"><img class="figure" src="/img/python/c05_10.webp" width="894" height="382" loading="lazy" decoding="async" alt="Types of functions"></div>

**How to read it:** The type describes how a function behaves, not how it is written.

```python
def factorial(n):
    return 1 if n <= 1 else n * factorial(n - 1)

print(factorial(4), sorted(["bbb", "a"], key=lambda s: len(s)))
```

```text
24 ['a', 'bbb']
```

### 5.11 Docstrings and built-in help

<div class="figure-wrap"><img class="figure" src="/img/python/c05_11.webp" width="945" height="130" loading="lazy" decoding="async" alt="Docstrings and built-in help"></div>

**How to read it:** The docstring travels with the function object.

```python
def brew():
    """Make one cup."""

print(brew.__name__, "-", brew.__doc__)
```

```text
brew - Make one cup.
```

### 5.12 Functions are objects

<div class="figure-wrap"><img class="figure" src="/img/python/c05_12.webp" width="1180" height="366" loading="lazy" decoding="async" alt="Functions are objects"></div>

**How to read it:** A function is a value: give it another name, pass it, or return it. A closure keeps the variables of the function that created it.

```python
def make_greeter(greeting):
    def greet(name):
        return f"{greeting}, {name}"

    return greet

hello = make_greeter("Hi")
print(hello("Asha"))
```

```text
Hi, Asha
```

## Chapter 6: Modules and Packages

<div class="figure-wrap"><img class="figure" src="/img/python/map06.webp" width="723" height="604" loading="lazy" decoding="async" alt="Diagram: Chapter 6: Modules and Packages"></div>

### 6.1 Modules, packages and libraries

<div class="figure-wrap"><img class="figure" src="/img/python/c06_1.webp" width="1329" height="314" loading="lazy" decoding="async" alt="Modules, packages and libraries"></div>

**How to read it:** Each level contains the next one.

```python
import json

print(json.__name__, hasattr(json, "__path__"))
```

```text
json True
```

### 6.2 Ways to import

<div class="figure-wrap"><img class="figure" src="/img/python/c06_2.webp" width="1379" height="305" loading="lazy" decoding="async" alt="Ways to import"></div>

**How to read it:** All three load the module once; they differ only in the name you get. Never write .py in an import.

```python
import math
import math as m
from math import sqrt

print(math.sqrt(9), m.sqrt(16), sqrt(25))
```

```text
3.0 4.0 5.0
```

### 6.3 The course package: `06_chai_business`

<div class="figure-wrap"><img class="figure" src="/img/python/c06_3.webp" width="854" height="240" loading="lazy" decoding="async" alt="The course package: 06_chai_business"></div>

**How to read it:** The entry script sits at the top and imports from the packages below it.

```python
from recipes.flavors import elaichi_chai
from utils.discounts import apply_discount
```

This example is shown only; it was not run.

### 6.4 `__init__.py` and `__name__`

<div class="figure-wrap"><img class="figure" src="/img/python/c06_4.webp" width="1127" height="524" loading="lazy" decoding="async" alt="__init__.py and __name__"></div>

**How to read it:** The main guard keeps test or start-up code from running on import.

```python
def main():
    print("running as a script")

if __name__ == "__main__":
    main()
```

```text
running as a script
```

### 6.5 How Python finds modules

<div class="figure-wrap"><img class="figure" src="/img/python/c06_5.webp" width="1118" height="730" loading="lazy" decoding="async" alt="How Python finds modules"></div>

**How to read it:** Python checks these places in order. A local file named like a standard module can be found first and hide it.

```python
import sys
import math

print("math" in sys.modules, "math" in sys.builtin_module_names or True)
```

```text
True True
```

### 6.6 Circular imports

<div class="figure-wrap"><img class="figure" src="/img/python/c06_6.webp" width="1379" height="246" loading="lazy" decoding="async" alt="Circular imports"></div>

**How to read it:** Two modules that need each other fail. Move what they share into a third module.

```python
# orders.py
from shared import Order

# billing.py
from shared import Order
```

This example is shown only; it was not run.

### 6.7 Useful standard library modules

<div class="figure-wrap"><img class="figure" src="/img/python/c06_7.webp" width="696" height="530" loading="lazy" decoding="async" alt="Useful standard library modules"></div>

**How to read it:** Already installed with Python, grouped by job.

```python
import itertools

print(list(itertools.combinations("ABC", 2)))
```

```text
[('A', 'B'), ('A', 'C'), ('B', 'C')]
```

## Chapter 7: Comprehensions

<div class="figure-wrap"><img class="figure" src="/img/python/map07.webp" width="669" height="496" loading="lazy" decoding="async" alt="Diagram: Chapter 7: Comprehensions"></div>

### 7.1 What a comprehension is

<div class="figure-wrap"><img class="figure" src="/img/python/c07_1.webp" width="921" height="170" loading="lazy" decoding="async" alt="What a comprehension is"></div>

**How to read it:** A comprehension is this loop written in one line: [transform for item in source if condition].

```python
loop = []
for n in range(5):
    if n % 2 == 0:
        loop.append(n * n)
print(loop, [n * n for n in range(5) if n % 2 == 0])
```

```text
[0, 4, 16] [0, 4, 16]
```

### 7.2 List comprehensions

<div class="figure-wrap"><img class="figure" src="/img/python/c07_2.webp" width="991" height="130" loading="lazy" decoding="async" alt="List comprehensions"></div>

**How to read it:** A condition at the end filters. A conditional expression at the front changes each value instead.

```python
menu = ["Iced Lemon", "Masala", "Iced Mint"]
print([n for n in menu if "Iced" in n])
print([n if "Iced" in n else n.upper() for n in menu])
```

```text
['Iced Lemon', 'Iced Mint']
['Iced Lemon', 'MASALA', 'Iced Mint']
```

### 7.3 Set comprehensions and flattening

<div class="figure-wrap"><img class="figure" src="/img/python/c07_3.webp" width="1331" height="310" loading="lazy" decoding="async" alt="Set comprehensions and flattening"></div>

**How to read it:** Braces give a set, so repeats disappear. Two for clauses read left to right like nested loops.

```python
recipes = [["milk", "tea"], ["tea", "ginger"]]
print(sorted({item for recipe in recipes for item in recipe}))
```

```text
['ginger', 'milk', 'tea']
```

### 7.4 Dictionary comprehensions

<div class="figure-wrap"><img class="figure" src="/img/python/c07_4.webp" width="1272" height="130" loading="lazy" decoding="async" alt="Dictionary comprehensions"></div>

**How to read it:** key: value in braces builds a new dictionary.

```python
inr = {"masala": 80, "mint": 160}
print({name: price / 80 for name, price in inr.items()})
```

```text
{'masala': 1.0, 'mint': 2.0}
```

### 7.5 Generator expressions

<div class="figure-wrap"><img class="figure" src="/img/python/c07_5.webp" width="1379" height="313" loading="lazy" decoding="async" alt="Generator expressions"></div>

**How to read it:** Square brackets build everything; round brackets make a stream.

```python
total = sum(x for x in [3, 7, 9] if x > 5)
stream = (x for x in [1, 2])
print(total, list(stream), list(stream))
```

```text
16 [1, 2] []
```

### 7.6 Scope and readability

<div class="figure-wrap"><img class="figure" src="/img/python/c07_6.webp" width="1132" height="438" loading="lazy" decoding="async" alt="Scope and readability"></div>

**How to read it:** The loop variable of a comprehension does not leak outside it.

```python
n = "outside"
squares = [n * n for n in range(3)]
print(squares, n)
```

```text
[0, 1, 4] outside
```

## Chapter 8: Generators

<div class="figure-wrap"><img class="figure" src="/img/python/map08.webp" width="675" height="536" loading="lazy" decoding="async" alt="Diagram: Chapter 8: Generators"></div>

### 8.1 What a generator is

<div class="figure-wrap"><img class="figure" src="/img/python/c08_1.webp" width="900" height="492" loading="lazy" decoding="async" alt="What a generator is"></div>

**How to read it:** The function pauses at each yield and resumes from the same place.

```python
def two():
    yield 1
    yield 2

print(list(two()))
```

```text
[1, 2]
```

### 8.2 `yield` and `next`

<div class="figure-wrap"><img class="figure" src="/img/python/c08_2.webp" width="610" height="552" loading="lazy" decoding="async" alt="yield and next"></div>

**How to read it:** Calling the function only creates the generator object; next() makes it run.

```python
def serve():
    print("started")
    yield "cup 1"
    yield "cup 2"

g = serve()
print("created")
print(next(g))
print(next(g))
```

```text
created
started
cup 1
cup 2
```

### 8.3 Infinite generators

<div class="figure-wrap"><img class="figure" src="/img/python/c08_3.webp" width="528" height="358" loading="lazy" decoding="async" alt="Infinite generators"></div>

**How to read it:** The loop never ends, but it only advances when asked. Each generator object has its own count.

```python
def refill():
    count = 1
    while True:
        yield f"refill {count}"
        count += 1

a, b = refill(), refill()
print(next(a), next(a), next(b))
```

```text
refill 1 refill 2 refill 1
```

### 8.4 Sending values in with `send`

<div class="figure-wrap"><img class="figure" src="/img/python/c08_4.webp" width="1004" height="462" loading="lazy" decoding="async" alt="Sending values in with send"></div>

**How to read it:** send resumes the generator and becomes the value of the yield expression.

```python
def stall():
    while True:
        order = yield
        print("making", order)

s = stall()
next(s)
s.send("masala")
s.send("lemon")
```

```text
making masala
making lemon
```

### 8.5 `yield from` and `close`

<div class="figure-wrap"><img class="figure" src="/img/python/c08_5.webp" width="1027" height="344" loading="lazy" decoding="async" alt="yield from and close"></div>

**How to read it:** yield from delegates to another generator; close stops one early.

```python
def inner():
    try:
        yield "a"
        yield "b"
    finally:
        print("cleanup")

def outer():
    yield from inner()

g = outer()
print(next(g))
g.close()
```

```text
a
cleanup
```

### 8.6 A generator's return value

<div class="figure-wrap"><img class="figure" src="/img/python/c08_6.webp" width="1222" height="130" loading="lazy" decoding="async" alt="A generator's return value"></div>

**How to read it:** return does not yield a value. It ends the generator and hands the result to yield from.

```python
def inner():
    yield 1
    return "done"

def outer():
    result = yield from inner()
    print("inner returned", result)

print(list(outer()))
```

```text
inner returned done
[1]
```

### 8.7 Pipelines

<div class="figure-wrap"><img class="figure" src="/img/python/c08_7.webp" width="1035" height="96" loading="lazy" decoding="async" alt="Diagram: 8.7 Pipelines"></div>

**How to read it:** One item travels the whole pipeline before the next is read, so large files fit in memory.

```python
lines = (line for line in [" 10 ", "", " 20 "])
stripped = (line.strip() for line in lines)
numbers = (int(line) for line in stripped if line)
print(sum(numbers))
```

```text
30
```

## Chapter 9: Decorators

<div class="figure-wrap"><img class="figure" src="/img/python/map09.webp" width="693" height="712" loading="lazy" decoding="async" alt="Diagram: Chapter 9: Decorators"></div>

### 9.1 What a decorator is

<div class="figure-wrap"><img class="figure" src="/img/python/c09_1.webp" width="983" height="392" loading="lazy" decoding="async" alt="What a decorator is"></div>

**How to read it:** The wrapper surrounds the original function without editing its code.

```python
def shout(func):
    def wrapper():
        return func().upper()

    return wrapper

@shout
def greet():
    return "hello"

print(greet())
```

```text
HELLO
```

### 9.2 A first decorator

<div class="figure-wrap"><img class="figure" src="/img/python/c09_2.webp" width="1210" height="258" loading="lazy" decoding="async" alt="A first decorator"></div>

**How to read it:** After @my_decorator the name greet points at the wrapper. The wrapper still holds the original.

[See the course code: 09_decorators/01_basics.py](https://github.com/hiteshchoudhary/python-udemy/blob/main/09_decorators/01_basics.py)

```text
before
hello
after
greet
```

### 9.3 A logging decorator with any arguments

<div class="figure-wrap"><img class="figure" src="/img/python/c09_3.webp" width="1330" height="556" loading="lazy" decoding="async" alt="A logging decorator with any arguments"></div>

**How to read it:** *args and **kwargs carry any arguments through. The return value must be passed back.

```python
def log(func):
    def wrapper(*args, **kwargs):
        print("calling", func.__name__, args, kwargs)
        result = func(*args, **kwargs)
        print("done")
        return result

    return wrapper

@log
def brew(kind, cups=1):
    return f"{cups} {kind}"

print(brew("masala", cups=2))
```

```text
calling brew ('masala',) {'cups': 2}
done
2 masala
```

### 9.4 An authorisation decorator

<div class="figure-wrap"><img class="figure" src="/img/python/c09_4.webp" width="879" height="398" loading="lazy" decoding="async" alt="An authorisation decorator"></div>

**How to read it:** The wrapper decides whether the original function runs at all.

```python
def require_admin(func):
    def wrapper(role):
        if role != "admin":
            print("access denied")
            return None
        return func(role)

    return wrapper

@require_admin
def open_inventory(role):
    print("inventory open")

open_inventory("guest")
open_inventory("admin")
```

```text
access denied
inventory open
```

### 9.5 Decorators with arguments

<div class="figure-wrap"><img class="figure" src="/img/python/c09_5.webp" width="1073" height="230" loading="lazy" decoding="async" alt="Decorators with arguments"></div>

**How to read it:** Three nested layers: settings, then function, then call.

```python
def repeat(times):
    def decorator(func):
        def wrapper(*args):
            for _ in range(times):
                func(*args)

        return wrapper

    return decorator

@repeat(2)
def hello(name):
    print("hi", name)

hello("Asha")
```

```text
hi Asha
hi Asha
```

### 9.6 Stacking

<div class="figure-wrap"><img class="figure" src="/img/python/c09_6.webp" width="917" height="276" loading="lazy" decoding="async" alt="Diagram: 9.6 Stacking"></div>

**How to read it:** The decorator nearest the function is applied first, so it is the innermost layer.

```python
def tag(name):
    def decorator(func):
        def wrapper():
            print(name, "before")
            func()
            print(name, "after")

        return wrapper

    return decorator

@tag("A")
@tag("B")
def work():
    print("work")

work()
```

```text
A before
B before
work
B after
A after
```

### 9.7 Built-in and standard decorators

<div class="figure-wrap"><img class="figure" src="/img/python/c09_7.webp" width="876" height="598" loading="lazy" decoding="async" alt="Built-in and standard decorators"></div>

**How to read it:** Use these before writing your own.

```python
from functools import cache

@cache
def square(n):
    print("computing", n)
    return n * n

print(square(4), square(4))
```

```text
computing 4
16 16
```

### 9.8 Async functions need async wrappers

<div class="figure-wrap"><img class="figure" src="/img/python/c09_8.webp" width="1379" height="313" loading="lazy" decoding="async" alt="Async functions need async wrappers"></div>

**How to read it:** A coroutine does its work only when awaited.

```python
import asyncio

def logged(func):
    async def wrapper():
        print("start")
        result = await func()
        print("end")
        return result

    return wrapper

@logged
async def fetch():
    await asyncio.sleep(0.01)
    return "data"

print(asyncio.run(fetch()))
```

```text
start
end
data
```

## Chapter 10: Object-Oriented Programming

<div class="figure-wrap"><img class="figure" src="/img/python/map10.webp" width="717" height="1048" loading="lazy" decoding="async" alt="Diagram: Chapter 10: Object-Oriented Programming"></div>

### 10.1 Classes and objects

<div class="figure-wrap"><img class="figure" src="/img/python/c10_1.webp" width="944" height="392" loading="lazy" decoding="async" alt="Classes and objects"></div>

**How to read it:** One class, many objects.

```python
class Chai:
    def describe(self):
        return "a cup of chai"

print(Chai().describe(), type(Chai()).__name__)
```

```text
a cup of chai Chai
```

### 10.2 Namespaces: class and instance attributes

<div class="figure-wrap"><img class="figure" src="/img/python/c10_2.webp" width="1180" height="258" loading="lazy" decoding="async" alt="Namespaces: class and instance attributes"></div>

**How to read it:** Class attributes are shared by all objects; instance attributes belong to one object.

```python
class Chai:
    is_hot = True

cup = Chai()
cup.flavor = "mint"
print(cup.__dict__, cup.is_hot)
```

```text
{'flavor': 'mint'} True
```

### 10.3 Attribute shadowing

<div class="figure-wrap"><img class="figure" src="/img/python/c10_3.webp" width="1051" height="564" loading="lazy" decoding="async" alt="Attribute shadowing"></div>

**How to read it:** An instance attribute hides the class attribute of the same name. Delete it and the class value returns.

```python
class Chai:
    size = "small"

cup = Chai()
cup.size = "large"
print(cup.size, Chai.size)
del cup.size
print(cup.size)
```

```text
large small
small
```

### 10.4 `self`

<div class="figure-wrap"><img class="figure" src="/img/python/c10_4.webp" width="805" height="96" loading="lazy" decoding="async" alt="Diagram: 10.4 self"></div>

**How to read it:** The object before the dot is passed as the first argument.

```python
class Chaicup:
    ml = 150

    def describe(self):
        return f"{self.ml} ml"

cup = Chaicup()
print(cup.describe(), Chaicup.describe(cup))
```

```text
150 ml 150 ml
```

### 10.5 `__init__`

<div class="figure-wrap"><img class="figure" src="/img/python/c10_5.webp" width="1260" height="130" loading="lazy" decoding="async" alt="Diagram: 10.5 __init__"></div>

**How to read it:** \_\_init\_\_ initialises an object that already exists.

```python
class Chai:
    def __init__(self, type_):
        self.type = type_

print(Chai("mint").type)
```

```text
mint
```

### 10.6 Inheritance and composition

<div class="figure-wrap"><img class="figure" src="/img/python/c10_6.webp" width="862" height="232" loading="lazy" decoding="async" alt="Inheritance and composition"></div>

**How to read it:** Inheritance reuses a parent's behaviour; composition builds an object out of other objects.

```python
class BaseChai:
    def prepare(self):
        return "boiling"

class MasalaChai(BaseChai):
    pass

class ChaiShop:
    def __init__(self):
        self.chai = MasalaChai()

print(ChaiShop().chai.prepare())
```

```text
boiling
```

### 10.7 Calling the base class

<div class="figure-wrap"><img class="figure" src="/img/python/c10_7.webp" width="1379" height="238" loading="lazy" decoding="async" alt="Calling the base class"></div>

**How to read it:** super() lets the parent do its part, then the child adds its own.

```python
class Chai:
    def __init__(self, kind):
        self.kind = kind

class Ginger(Chai):
    def __init__(self, kind, spice):
        super().__init__(kind)
        self.spice = spice

c = Ginger("hot", 3)
print(c.kind, c.spice)
```

```text
hot 3
```

### 10.8 Method Resolution Order (MRO)

<div class="figure-wrap"><img class="figure" src="/img/python/c10_8.webp" width="724" height="416" loading="lazy" decoding="async" alt="Method Resolution Order (MRO)"></div>

**How to read it:** Python searches the classes in one fixed order and uses the first match.

```python
class A:
    label = "A"

class B(A):
    label = "B"

class C(A):
    label = "C"

class D(C, B):
    pass

print(D.label, [k.__name__ for k in D.__mro__])
```

```text
C ['D', 'C', 'B', 'A', 'object']
```

### 10.9 Static methods

<div class="figure-wrap"><img class="figure" src="/img/python/c10_9.webp" width="1379" height="238" loading="lazy" decoding="async" alt="Static methods"></div>

**How to read it:** The first argument tells you which kind a method is.

```python
class Util:
    @staticmethod
    def clean(text):
        return text.strip().lower()

print(Util.clean("  Mint "))
```

```text
mint
```

### 10.10 Class methods

<div class="figure-wrap"><img class="figure" src="/img/python/c10_10.webp" width="1379" height="355" loading="lazy" decoding="async" alt="Class methods"></div>

**How to read it:** Class methods act as alternative constructors.

```python
class Chai:
    def __init__(self, kind, size):
        self.kind, self.size = kind, size

    @classmethod
    def from_string(cls, text):
        return cls(*text.split("-"))

c = Chai.from_string("mint-large")
print(c.kind, c.size)
```

```text
mint large
```

### 10.11 Properties

<div class="figure-wrap"><img class="figure" src="/img/python/c10_11.webp" width="1374" height="272" loading="lazy" decoding="async" alt="Diagram: 10.11 Properties"></div>

**How to read it:** A property looks like an attribute but runs your code when read or assigned.

```python
class Leaf:
    def __init__(self):
        self._age = 1

    @property
    def age(self):
        return self._age

    @age.setter
    def age(self, value):
        if not 1 <= value <= 5:
            raise ValueError("age must be 1 to 5")
        self._age = value

leaf = Leaf()
leaf.age = 4
print(leaf.age)
try:
    leaf.age = 6
except ValueError as error:
    print(error)
```

```text
4
age must be 1 to 5
```

### 10.12 The four ideas of OOP

<div class="figure-wrap"><img class="figure" src="/img/python/c10_12.webp" width="901" height="314" loading="lazy" decoding="async" alt="The four ideas of OOP"></div>

**How to read it:** Four ideas, each answering a different design problem.

```python
class Mint:
    def brew(self):
        return "mint"

class Lemon:
    def brew(self):
        return "lemon"

print([cup.brew() for cup in (Mint(), Lemon())])
```

```text
['mint', 'lemon']
```

### 10.13 Special ("dunder") methods

<div class="figure-wrap"><img class="figure" src="/img/python/c10_13.webp" width="1379" height="388" loading="lazy" decoding="async" alt="Special (&quot;dunder&quot;) methods"></div>

**How to read it:** Dunder methods connect your objects to built-in syntax.

```python
class Menu:
    def __init__(self, items):
        self.items = items

    def __len__(self):
        return len(self.items)

    def __str__(self):
        return ", ".join(self.items)

m = Menu(["mint", "lemon"])
print(len(m), m)
```

```text
2 mint, lemon
```

## Chapter 11: Exceptions and File Handling

<div class="figure-wrap"><img class="figure" src="/img/python/map11.webp" width="733" height="758" loading="lazy" decoding="async" alt="Diagram: Chapter 11: Exceptions and File Handling"></div>

### 11.1 What an exception is

<div class="figure-wrap"><img class="figure" src="/img/python/c11_1.webp" width="1379" height="376" loading="lazy" decoding="async" alt="What an exception is"></div>

**How to read it:** Catching a parent class also catches its children. Your own errors belong under Exception.

```python
try:
    int("abc")
except ValueError as error:
    print(type(error).__name__, "-", error)
```

```text
ValueError - invalid literal for int() with base 10: 'abc'
```

### 11.2 `try` and `except`

<div class="figure-wrap"><img class="figure" src="/img/python/c11_2.webp" width="1379" height="591" loading="lazy" decoding="async" alt="try and except"></div>

**How to read it:** Only the matching handler runs.

```python
menu = {"mint": 20}
try:
    print(menu["elaichi"])
except KeyError as error:
    print("not on the menu:", error)
```

```text
not on the menu: 'elaichi'
```

### 11.3 `else` and `finally`

<div class="figure-wrap"><img class="figure" src="/img/python/c11_3.webp" width="795" height="524" loading="lazy" decoding="async" alt="else and finally"></div>

**How to read it:** else runs only on success; finally runs either way.

```python
for kind in ("masala", "unknown"):
    try:
        print({"masala": 1}[kind])
    except KeyError:
        print("unknown chai")
    else:
        print("served")
    finally:
        print("next")
```

```text
1
served
next
unknown chai
next
```

### 11.4 Several exception types

<div class="figure-wrap"><img class="figure" src="/img/python/c11_4.webp" width="861" height="426" loading="lazy" decoding="async" alt="Several exception types"></div>

**How to read it:** Handlers are tried in order. Put specific classes before general ones.

```python
def total(item, quantity):
    try:
        return {"mint": 20}[item] + quantity
    except KeyError:
        return "unknown item"
    except TypeError:
        return "quantity must be a number"

print(total("x", 1), "|", total("mint", "two"), "|", total("mint", 2))
```

```text
unknown item | quantity must be a number | 22
```

### 11.5 Raising exceptions

<div class="figure-wrap"><img class="figure" src="/img/python/c11_5.webp" width="1379" height="95" loading="lazy" decoding="async" alt="Raising exceptions"></div>

**How to read it:** raise says "I cannot do my job", and the caller decides what to do.

```python
def brew(flavor):
    if flavor not in ("masala", "ginger"):
        raise ValueError(f"unsupported flavor: {flavor}")
    return f"brewing {flavor}"

try:
    brew("cola")
except ValueError as error:
    print(error)
```

```text
unsupported flavor: cola
```

### 11.6 Custom exceptions

<div class="figure-wrap"><img class="figure" src="/img/python/c11_6.webp" width="935" height="166" loading="lazy" decoding="async" alt="Custom exceptions"></div>

**How to read it:** A small family of your own errors lets callers catch exactly what they mean.

```python
class OutOfStockError(Exception):
    pass

try:
    raise OutOfStockError("no milk left")
except OutOfStockError as error:
    print("caught:", error)
```

```text
caught: no milk left
```

### 11.7 Putting it together

<div class="figure-wrap"><img class="figure" src="/img/python/c11_7.webp" width="1330" height="494" loading="lazy" decoding="async" alt="Putting it together"></div>

**How to read it:** Validation raises, the handler reports, finally always tidies up.

```python
def process(flavor, quantity):
    prices = {"masala": 20}
    try:
        print(prices[flavor] * int(quantity))
    except (KeyError, ValueError) as error:
        print("problem:", type(error).__name__)
    finally:
        print("thank you")

process("masala", 2)
process("cola", 2)
```

```text
40
thank you
problem: KeyError
thank you
```

### 11.8 Chaining, re-raising and notes

<div class="figure-wrap"><img class="figure" src="/img/python/c11_8.webp" width="984" height="130" loading="lazy" decoding="async" alt="Chaining, re-raising and notes"></div>

**How to read it:** from keeps the original cause; a bare raise re-throws the same error.

```python
class OrderError(Exception):
    pass

try:
    try:
        {}["mint"]
    except KeyError as error:
        raise OrderError("cannot order") from error
except OrderError as error:
    print(error, "| caused by", repr(error.__cause__))
```

```text
cannot order | caused by KeyError('mint')
```

### 11.9 Files and `with`

<div class="figure-wrap"><img class="figure" src="/img/python/c11_9.webp" width="1330" height="430" loading="lazy" decoding="async" alt="Files and with"></div>

**How to read it:** with closes the file in every case.

```python
with open("order.txt", "w", encoding="utf-8") as f:
    f.write("ginger tea - 4 cups")
with open("order.txt", encoding="utf-8") as f:
    print(f.read())
print(f.closed)
```

```text
ginger tea - 4 cups
True
```

### 11.10 Exception groups

<div class="figure-wrap"><img class="figure" src="/img/python/c11_10.webp" width="1223" height="358" loading="lazy" decoding="async" alt="Exception groups"></div>

**How to read it:** except* handles each kind separately, and more than one handler can run.

```python
try:
    raise ExceptionGroup("orders", [ValueError("bad size"), TypeError("bad type")])
except* ValueError as group:
    print("value:", group.exceptions[0])
except* TypeError as group:
    print("type:", group.exceptions[0])
```

```text
value: bad size
type: bad type
```

## Chapter 12: Threads and Multiprocessing

<div class="figure-wrap"><img class="figure" src="/img/python/map12.webp" width="712" height="604" loading="lazy" decoding="async" alt="Diagram: Chapter 12: Threads and Multiprocessing"></div>

### 12.1 Concurrency and parallelism

<div class="figure-wrap"><img class="figure" src="/img/python/c12_1.webp" width="1379" height="321" loading="lazy" decoding="async" alt="Concurrency and parallelism"></div>

**How to read it:** Concurrency takes turns on one worker; parallelism runs on several at the same time.

```python
import os

print(os.cpu_count() >= 1)
```

```text
True
```

### 12.2 Threads

<div class="figure-wrap"><img class="figure" src="/img/python/c12_2.webp" width="1379" height="321" loading="lazy" decoding="async" alt="Diagram: 12.2 Threads"></div>

**How to read it:** Waiting overlaps, so two threads finish in about 9 s instead of 15.

[See the course code: 12_threads_concurrency/07_thread_download.py](https://github.com/hiteshchoudhary/python-udemy/blob/main/12_threads_concurrency/07_thread_download.py)

```text
[1, 2]
```

### 12.3 Processes

<div class="figure-wrap"><img class="figure" src="/img/python/c12_3.webp" width="1209" height="460" loading="lazy" decoding="async" alt="Diagram: 12.3 Processes"></div>

**How to read it:** Each process is a separate Python. The main guard is required on Windows and macOS.

```python
from multiprocessing import Process

def brew(n):
    print("brewed", n)

if __name__ == "__main__":
    for n in (1, 2):
        p = Process(target=brew, args=(n,))
        p.start()
        p.join()
```

```text
brewed 1
brewed 2
```

### 12.4 The Global Interpreter Lock (GIL)

<div class="figure-wrap"><img class="figure" src="/img/python/c12_4.webp" width="1379" height="240" loading="lazy" decoding="async" alt="The Global Interpreter Lock (GIL)"></div>

**How to read it:** In the standard CPython build only the thread holding the lock runs Python code. Waiting on I/O releases it. An optional free-threaded build removes it.

```python
import sys

print(getattr(sys, "_is_gil_enabled", lambda: True)())
```

```text
True
```

### 12.5 Sharing data: locks

<div class="figure-wrap"><img class="figure" src="/img/python/c12_5.webp" width="1330" height="456" loading="lazy" decoding="async" alt="Sharing data: locks"></div>

**How to read it:** counter += 1 is three steps. A lock makes them one indivisible unit.

```python
import threading

counter, lock = 0, threading.Lock()

def add():
    global counter
    for _ in range(10000):
        with lock:
            counter += 1

threads = [threading.Thread(target=add) for _ in range(2)]
for t in threads:
    t.start()
for t in threads:
    t.join()
print(counter)
```

```text
20000
```

### 12.6 Communication between processes

<div class="figure-wrap"><img class="figure" src="/img/python/c12_6.webp" width="1034" height="96" loading="lazy" decoding="async" alt="Communication between processes"></div>

**How to read it:** Processes do not share variables, so they send messages.

```python
from multiprocessing import Process, Queue

def work(q):
    q.put("tea ready")

if __name__ == "__main__":
    q = Queue()
    p = Process(target=work, args=(q,))
    p.start()
    print(q.get())
    p.join()
```

```text
tea ready
```

### 12.7 Choosing

<div class="figure-wrap"><img class="figure" src="/img/python/c12_7.webp" width="1379" height="534" loading="lazy" decoding="async" alt="Diagram: 12.7 Choosing"></div>

**How to read it:** Pick by what the program spends its time doing.

```python
from concurrent.futures import ThreadPoolExecutor

with ThreadPoolExecutor() as pool:
    print(list(pool.map(len, ["ab", "abc"])))
```

```text
[2, 3]
```

## Chapter 13: Async Python

<div class="figure-wrap"><img class="figure" src="/img/python/map13.webp" width="724" height="678" loading="lazy" decoding="async" alt="Diagram: Chapter 13: Async Python"></div>

### 13.1 Why async

<div class="figure-wrap"><img class="figure" src="/img/python/c13_1.webp" width="1379" height="240" loading="lazy" decoding="async" alt="Diagram: 13.1 Why async"></div>

**How to read it:** When the time goes on waiting, one thread can start the next job while earlier ones are pending.

```python
import asyncio

async def main():
    print("start")
    await asyncio.sleep(0.01)
    print("end")

asyncio.run(main())
```

```text
start
end
```

### 13.2 Blocking and non-blocking

<div class="figure-wrap"><img class="figure" src="/img/python/c13_2.webp" width="1330" height="518" loading="lazy" decoding="async" alt="Blocking and non-blocking"></div>

**How to read it:** await is the point where a coroutine pauses and lets others run.

```python
import asyncio

async def brew(name):
    print("start", name)
    await asyncio.sleep(0.05)
    print("ready", name)

async def main():
    await asyncio.gather(brew("mint"), brew("masala"))

asyncio.run(main())
```

```text
start mint
start masala
ready mint
ready masala
```

### 13.3 Concurrent HTTP requests

<div class="figure-wrap"><img class="figure" src="/img/python/c13_3.webp" width="900" height="456" loading="lazy" decoding="async" alt="Concurrent HTTP requests"></div>

**How to read it:** All requests are sent before any answer is needed.

```python
async with aiohttp.ClientSession() as session:
    async with session.get(url) as response:
        print(response.status)
```

This example is shown only; it was not run.

### 13.4 Tasks, results, timeouts

<div class="figure-wrap"><img class="figure" src="/img/python/c13_4.webp" width="1140" height="392" loading="lazy" decoding="async" alt="Tasks, results, timeouts"></div>

**How to read it:** A TaskGroup cancels the other tasks when one fails. gather keeps results in the order given.

```python
import asyncio

async def work(n):
    await asyncio.sleep(0.01 * n)
    return n

async def main():
    async with asyncio.timeout(1):
        async with asyncio.TaskGroup() as group:
            tasks = [group.create_task(work(n)) for n in (3, 1)]
    print([t.result() for t in tasks])

asyncio.run(main())
```

```text
[3, 1]
```

### 13.5 Using blocking or CPU-heavy code from async

<div class="figure-wrap"><img class="figure" src="/img/python/c13_5.webp" width="1207" height="426" loading="lazy" decoding="async" alt="Using blocking or CPU-heavy code from async"></div>

**How to read it:** Move slow ordinary code off the event loop so other tasks keep running.

[See the course code: 13_async_python/04_thread_async.py](https://github.com/hiteshchoudhary/python-udemy/blob/main/13_async_python/04_thread_async.py)

```text
mint: 42
```

### 13.6 Daemon and background threads

<div class="figure-wrap"><img class="figure" src="/img/python/c13_6.webp" width="1379" height="238" loading="lazy" decoding="async" alt="Daemon and background threads"></div>

**How to read it:** Never give a daemon thread work that must not be lost.

```python
import threading

t = threading.Thread(target=lambda: None, daemon=True)
print(t.daemon)
t.start()
t.join()
```

```text
True
```

### 13.7 Race conditions

<div class="figure-wrap"><img class="figure" src="/img/python/c13_7.webp" width="1330" height="368" loading="lazy" decoding="async" alt="Race conditions"></div>

**How to read it:** The result depends on timing. A correct run does not prove the code is safe.

```python
import threading

stock, lock = 0, threading.Lock()

def restock():
    global stock
    for _ in range(5000):
        with lock:
            stock += 1

threads = [threading.Thread(target=restock) for _ in range(2)]
for t in threads:
    t.start()
for t in threads:
    t.join()
print(stock)
```

```text
10000
```

### 13.8 Deadlock

<div class="figure-wrap"><img class="figure" src="/img/python/c13_8.webp" width="904" height="232" loading="lazy" decoding="async" alt="Diagram: 13.8 Deadlock"></div>

**How to read it:** Each waits for what the other holds. Fix: every thread takes the locks in the same order.

```python
import threading

a, b = threading.Lock(), threading.Lock()

def task(name):
    with a:
        with b:
            print(name, "has both")

for n in ("task1", "task2"):
    task(n)
```

```text
task1 has both
task2 has both
```

## Chapter 14: Pydantic

<div class="figure-wrap"><img class="figure" src="/img/python/map14.webp" width="737" height="792" loading="lazy" decoding="async" alt="Diagram: Chapter 14: Pydantic"></div>

### 14.1 What Pydantic is for

<div class="figure-wrap"><img class="figure" src="/img/python/c14_1.webp" width="1244" height="130" loading="lazy" decoding="async" alt="What Pydantic is for"></div>

**How to read it:** Data is checked once at the boundary; the rest of the program can trust it.

```python
from pydantic import BaseModel

class M(BaseModel):
    a: int
    b: bool

print(M(a="123", b="true"))
```

```text
a=123 b=True
```

### 14.2 A first model

<div class="figure-wrap"><img class="figure" src="/img/python/c14_2.webp" width="1342" height="306" loading="lazy" decoding="async" alt="A first model"></div>

**How to read it:** The class declares the shape of the data.

```python
from pydantic import BaseModel, ValidationError

class User(BaseModel):
    id: int
    name: str

print(User(**{"id": 1, "name": "Asha"}))
try:
    User(id="101a", name="x")
except ValidationError as error:
    print(error.error_count(), "error")
```

```text
id=1 name='Asha'
1 error
```

### 14.3 Defaults and required fields

<div class="figure-wrap"><img class="figure" src="/img/python/c14_3.webp" width="943" height="398" loading="lazy" decoding="async" alt="Defaults and required fields"></div>

**How to read it:** Without a default, the caller must supply the value.

[See the course code: 14_pydantic/01_basics/product_model.py](https://github.com/hiteshchoudhary/python-udemy/blob/main/14_pydantic/01_basics/product_model.py)

```text
id=1 in_stock=True
```

### 14.4 Lists, dictionaries and optional fields

<div class="figure-wrap"><img class="figure" src="/img/python/c14_4.webp" width="992" height="240" loading="lazy" decoding="async" alt="Lists, dictionaries and optional fields"></div>

**How to read it:** The type inside the brackets is validated too.

```python
from pydantic import BaseModel

class Cart(BaseModel):
    items: list[str]
    quantities: dict[str, int]
    note: str | None = None

print(Cart(items=["pen"], quantities={"pen": "2"}))
```

```text
items=['pen'] quantities={'pen': 2} note=None
```

### 14.5 Constraints with `Field`

<div class="figure-wrap"><img class="figure" src="/img/python/c14_5.webp" width="1009" height="96" loading="lazy" decoding="async" alt="Constraints with Field"></div>

**How to read it:** Field adds rules such as min_length, ge, lt and pattern on top of the type.

```python
from pydantic import BaseModel, Field, ValidationError

class Book(BaseModel):
    price: float = Field(gt=0)

try:
    Book(price=-1)
except ValidationError as error:
    print(error.errors()[0]["msg"])
```

```text
Input should be greater than 0
```

### 14.6 Field validators

<div class="figure-wrap"><img class="figure" src="/img/python/c14_6.webp" width="1309" height="196" loading="lazy" decoding="async" alt="Field validators"></div>

**How to read it:** A field validator checks one value; a model validator checks several together.

```python
from pydantic import BaseModel, field_validator, model_validator

class Signup(BaseModel):
    name: str
    password: str
    confirm: str

    @field_validator("name")
    @classmethod
    def title(cls, value):
        return value.title()

    @model_validator(mode="after")
    def match(self):
        if self.password != self.confirm:
            raise ValueError("passwords differ")
        return self

print(Signup(name="asha", password="x", confirm="x").name)
```

```text
Asha
```

### 14.7 Computed fields

<div class="figure-wrap"><img class="figure" src="/img/python/c14_7.webp" width="1003" height="130" loading="lazy" decoding="async" alt="Computed fields"></div>

**How to read it:** A value derived from other fields, never passed in.

```python
from pydantic import BaseModel, computed_field

class Line(BaseModel):
    price: int
    quantity: int

    @computed_field
    @property
    def total(self) -> int:
        return self.price * self.quantity

print(Line(price=100, quantity=3).model_dump())
```

```text
{'price': 100, 'quantity': 3, 'total': 300}
```

### 14.8 Nested models

<div class="figure-wrap"><img class="figure" src="/img/python/c14_8.webp" width="1147" height="348" loading="lazy" decoding="async" alt="Nested models"></div>

**How to read it:** Models can contain models, to any depth.

[See the course code: 14_pydantic/01_basics/nested_model.py](https://github.com/hiteshchoudhary/python-udemy/blob/main/14_pydantic/01_basics/nested_model.py)

```text
name='Asha' address=Address(city='Pune')
```

### 14.9 Serialisation

<div class="figure-wrap"><img class="figure" src="/img/python/c14_9.webp" width="894" height="426" loading="lazy" decoding="async" alt="Serialisation"></div>

**How to read it:** The way back out of the model.

```python
from pydantic import BaseModel

class U(BaseModel):
    id: int

print(U(id=1).model_dump(), U(id=1).model_dump_json())
```

```text
{'id': 1} {"id":1}
```

### 14.10 Settings management

<div class="figure-wrap"><img class="figure" src="/img/python/c14_10.webp" width="1347" height="392" loading="lazy" decoding="async" alt="Settings management"></div>

**How to read it:** Configuration is read and validated once, at start-up. Needs the pydantic-settings package.

```python
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    api_key: str

settings = Settings()
```

This example is shown only; it was not run.

## Chapter 15: Challenges: Command-Line Utilities

<div class="figure-wrap"><img class="figure" src="/img/python/map15.webp" width="737" height="1076" loading="lazy" decoding="async" alt="Diagram: Chapter 15: Challenges: Command-Line Utilities"></div>

### 15.1 How to study these challenges

<div class="figure-wrap"><img class="figure" src="/img/python/c15_1.webp" width="1082" height="96" loading="lazy" decoding="async" alt="How to study these challenges"></div>

**How to read it:** Nearly every utility follows these four steps.

```python
def total(text):
    return sum(int(part) for part in text.split())

print(total(" 10 20 30 "))
```

```text
60
```

### 15.2 Self-introduction generator (`day_1.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c15_2.webp" width="1309" height="96" loading="lazy" decoding="async" alt="Self-introduction generator (day_1.py)"></div>

**How to read it:** The answers flow into one formatted paragraph.

```python
name, city = "Priya", "Jaipur"
border = "*" * 30
print(border)
print(f"I am {name} from {city}.")
print(border)
```

```text
******************************
I am Priya from Jaipur.
******************************
```

### 15.3 Social media bio generator (`day_2.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c15_3.webp" width="1365" height="398" loading="lazy" decoding="async" alt="Social media bio generator (day_2.py)"></div>

**How to read it:** The chosen number selects a layout. An unknown number needs a default, or the program crashes.

```python
layouts = {"1": "{name} | {job}", "2": "{name}\n{job}"}
print(layouts.get("9", layouts["1"]).format(name="Riya", job="Designer"))
```

```text
Riya | Designer
```

### 15.4 Bill splitter (`day_3.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c15_4.webp" width="1108" height="96" loading="lazy" decoding="async" alt="Bill splitter (day_3.py)"></div>

**How to read it:** Working in whole paise and handing out the remainder loses nothing.

```python
share, extra = divmod(10000, 3)
parts = [(share + (i < extra)) / 100 for i in range(3)]
print(parts, round(sum(parts), 2))
```

```text
[33.34, 33.33, 33.33] 100.0
```

### 15.5 Minutes-alive calculator (`day_4.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c15_5.webp" width="910" height="690" loading="lazy" decoding="async" alt="Minutes-alive calculator (day_4.py)"></div>

**How to read it:** A loop with a validated input and an exit question.

```python
age = 25
days = age * 365.25
print(f"{days:,.0f} days, {days * 24 * 60:,.0f} minutes")
```

```text
9,131 days, 13,149,000 minutes
```

### 15.6 Emoji enhancer (`day_5.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c15_6.webp" width="1314" height="130" loading="lazy" decoding="async" alt="Emoji enhancer (day_5.py)"></div>

**How to read it:** The cleaned word is used for matching, the original word for output.

```python
emoji = {"tea": "(cup)"}
words = [f"{w} {emoji[k]}" if (k := w.lower().strip(".,!?")) in emoji else w for w in "I love Tea.".split()]
print(" ".join(words))
```

```text
I love Tea. (cup)
```

### 15.7 Learning journal (`day_6.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c15_7.webp" width="1211" height="130" loading="lazy" decoding="async" alt="Learning journal (day_6.py)"></div>

**How to read it:** Append mode keeps every earlier entry.

```python
for note in ("lists", "files"):
    with open("journal.txt", "a", encoding="utf-8") as f:
        f.write(note + "\n")
print(open("journal.txt", encoding="utf-8").read())
```

```text
lists
files
```

### 15.8 Task list manager (`day_7.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c15_8.webp" width="1193" height="650" loading="lazy" decoding="async" alt="Task list manager (day_7.py)"></div>

**How to read it:** Every change is saved immediately, so the data survives a restart.

```python
line = "learn file || handling||not_done"
print(line.rsplit("||", 1))
```

```text
['learn file || handling', 'not_done']
```

### 15.9 Password strength checker (`day_8.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c15_9.webp" width="1270" height="130" loading="lazy" decoding="async" alt="Password strength checker (day_8.py)"></div>

**How to read it:** Each rule adds a message when it fails. Generate new passwords with secrets, not random.

```python
import string

password = "chai"
rules = {"length": len(password) >= 8, "digit": any(c.isdigit() for c in password),
         "symbol": any(c in string.punctuation for c in password)}
print([name for name, passed in rules.items() if not passed])
```

```text
['length', 'digit', 'symbol']
```

### 15.10 Countdown timer (`day_9.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c15_10.webp" width="896" height="398" loading="lazy" decoding="async" alt="Countdown timer (day_9.py)"></div>

**How to read it:** divmod splits seconds into minutes and seconds.

```python
for remaining in (65, 64):
    minutes, seconds = divmod(remaining, 60)
    print(f"{minutes:02}:{seconds:02}")
```

```text
01:05
01:04
```

### 15.11 Caesar cipher (`day_10.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c15_11.webp" width="610" height="340" loading="lazy" decoding="async" alt="Caesar cipher (day_10.py)"></div>

**How to read it:** Every letter moves the same number of places and wraps after Z. It is a puzzle, not security.

```python
def shift(text, key):
    return "".join(chr((ord(c) - 65 + key) % 26 + 65) for c in text)

print(shift("CHAI", 3), shift(shift("CHAI", 3), -3))
```

```text
FKDL CHAI
```

### 15.12 Friendship calculator (`day_11.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c15_12.webp" width="1100" height="500" loading="lazy" decoding="async" alt="Friendship calculator (day_11.py)"></div>

**How to read it:** Set intersection finds the shared letters; vowels score extra; the total is capped at 100.

```python
shared = set("asha") & set("ravi")
print(shared, min(len(shared) * 5 + len(shared & set("aeiou")) * 10, 100))
```

```text
{'a'} 15
```

## Chapter 16: Challenges: Data Handling

<div class="figure-wrap"><img class="figure" src="/img/python/map16.webp" width="701" height="1246" loading="lazy" decoding="async" alt="Diagram: Chapter 16: Challenges: Data Handling"></div>

### 16.1 Concepts you need first

<div class="figure-wrap"><img class="figure" src="/img/python/c16_1.webp" width="962" height="276" loading="lazy" decoding="async" alt="Concepts you need first"></div>

**How to read it:** Reading turns text into Python objects; writing turns them back into text.

```python
import json

text = json.dumps({"name": "hitesh", "age": 9, "ok": True})
print(text)
print(json.loads(text))
```

```text
{"name": "hitesh", "age": 9, "ok": true}
{'name': 'hitesh', 'age': 9, 'ok': True}
```

### 16.2 Contact book with CSV (`day_1.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c16_2.webp" width="989" height="344" loading="lazy" decoding="async" alt="Contact book with CSV (day_1.py)"></div>

**How to read it:** The csv module must control line endings itself.

```python
import csv

with open("c.csv", "w", newline="", encoding="utf-8") as f:
    csv.writer(f).writerow(["Asha", "123"])
with open("c.csv", newline="", encoding="utf-8") as f:
    print(list(csv.reader(f)))
```

```text
[['Asha', '123']]
```

### 16.3 Student marks analyser (`day_2.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c16_3.webp" width="1178" height="358" loading="lazy" decoding="async" alt="Student marks analyser (day_2.py)"></div>

**How to read it:** One dictionary feeds every statistic; comprehensions handle ties.

```python
marks = {"Asha": 91, "Ravi": 78, "Meena": 91}
top = max(marks.values())
print([n for n, m in marks.items() if m == top], round(sum(marks.values()) / len(marks), 2))
```

```text
['Asha', 'Meena'] 86.67
```

### 16.4 Movie tracker with JSON (`day_3.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c16_4.webp" width="1170" height="130" loading="lazy" decoding="async" alt="Movie tracker with JSON (day_3.py)"></div>

**How to read it:** Safer writing: write a temporary file first, then os.replace.

```python
movies = [{"title": "hera pheri", "genre": "comedy"}]
print([m["title"] for m in movies if "com" in m["genre"]])
```

```text
['hera pheri']
```

### 16.5 Weather logger with an API (`day_4.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c16_5.webp" width="1330" height="462" loading="lazy" decoding="async" alt="Weather logger with an API (day_4.py)"></div>

**How to read it:** Check for duplicates, call, check the answer, then save.

```python
response = requests.get(url, params={"q": city, "appid": key}, timeout=10)
response.raise_for_status()
```

This example is shown only; it was not run.

### 16.6 Plotting the weather log (`day_5.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c16_6.webp" width="787" height="310" loading="lazy" decoding="async" alt="Plotting the weather log (day_5.py)"></div>

**How to read it:** Everything read from a CSV file is text until you convert it.

```python
temps = ["9.5", "36.5"]
print(max(temps), max(map(float, temps)))
```

```text
9.5 36.5
```

### 16.7 JSON to CSV converter (`day_6.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c16_7.webp" width="1376" height="130" loading="lazy" decoding="async" alt="JSON to CSV converter (day_6.py)"></div>

**How to read it:** Collect keys from every record, not only the first.

```python
records = [{"id": 1, "name": "Riya"}, {"id": 2, "city": "Pune"}]
print(list(dict.fromkeys(k for r in records for k in r)))
```

```text
['id', 'name', 'city']
```

### 16.8 CSV to JSON converter (`day_7.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c16_8.webp" width="1311" height="96" loading="lazy" decoding="async" alt="CSV to JSON converter (day_7.py)"></div>

**How to read it:** Add the conversion step yourself: the string "False" counts as true.

```python
row = {"id": "202", "is_active": "False"}
print(bool(row["is_active"]), row["is_active"] == "True", int(row["id"]) + 1)
```

```text
True False 203
```

### 16.9 JSON flattener (`day_8.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c16_9.webp" width="1110" height="240" loading="lazy" decoding="async" alt="JSON flattener (day_8.py)"></div>

**How to read it:** Recursion walks the tree; each leaf becomes one key made of its path.

```python
def flatten(data, path=""):
    if not isinstance(data, dict):
        return {path: data}
    out = {}
    for key, value in data.items():
        out.update(flatten(value, f"{path}.{key}" if path else key))
    return out

print(flatten({"user": {"id": 1, "address": {"city": "Delhi"}}}))
```

```text
{'user.id': 1, 'user.address.city': 'Delhi'}
```

### 16.10 Credential manager with Base64 (`day_9.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c16_10.webp" width="1379" height="96" loading="lazy" decoding="async" alt="Credential manager with Base64 (day_9.py)"></div>

**How to read it:** Base64 is a way of writing bytes, not protection.

```python
import base64

secret = base64.b64encode(b"Demo@1234")
print(secret, base64.b64decode(secret))
```

```text
b'RGVtb0AxMjM0' b'Demo@1234'
```

### 16.11 Encrypted notes locker (`day_10.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c16_11.webp" width="1379" height="226" loading="lazy" decoding="async" alt="Encrypted notes locker (day_10.py)"></div>

**How to read it:** Only the key turns the stored text back. Lose it and the notes are gone.

```python
from cryptography.fernet import Fernet

box = Fernet(Fernet.generate_key())
token = box.encrypt(b"buy chai")
print(token != b"buy chai", box.decrypt(token))
```

```text
True b'buy chai'
```

### 16.12 Keys, `.env` files and requirements

<div class="figure-wrap"><img class="figure" src="/img/python/c16_12.webp" width="1102" height="130" loading="lazy" decoding="async" alt="Keys, .env files and requirements"></div>

**How to read it:** The secret stays on the machine; the code only knows its name.

```python
import os

os.environ["DEMO_KEY"] = "abc123"
print(len(os.environ["DEMO_KEY"]))
```

```text
6
```

## Chapter 17: Challenges: Web Scraping and Web APIs

<div class="figure-wrap"><img class="figure" src="/img/python/map17.webp" width="706" height="1178" loading="lazy" decoding="async" alt="Diagram: Chapter 17: Challenges: Web Scraping and Web APIs"></div>

### 17.1 How scraping works

<div class="figure-wrap"><img class="figure" src="/img/python/c17_1.webp" width="1247" height="96" loading="lazy" decoding="async" alt="How scraping works"></div>

**How to read it:** The same pipeline sits behind every scraper in this folder.

```python
from bs4 import BeautifulSoup

soup = BeautifulSoup('<h3><a title="Book" href="b.html">B...</a></h3>', "html.parser")
print(soup.select_one("h3 > a")["title"])
```

```text
Book
```

### 17.2 Wikipedia headings (`day_01.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c17_2.webp" width="662" height="314" loading="lazy" decoding="async" alt="Wikipedia headings (day_01.py)"></div>

**How to read it:** find_all("h2") walks the tag tree and picks every h2.

```python
from bs4 import BeautifulSoup

soup = BeautifulSoup("<h2>History</h2><p>x</p><h2>Design</h2>", "html.parser")
print([h.get_text() for h in soup.find_all("h2")])
```

```text
['History', 'Design']
```

### 17.3 Hacker News top 20 (`day_02.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c17_3.webp" width="1379" height="129" loading="lazy" decoding="async" alt="Hacker News top 20 (day_02.py)"></div>

**How to read it:** A CSS selector picks the title links.

```python
from urllib.parse import urljoin

print(urljoin("https://news.ycombinator.com/", "item?id=1"))
```

```text
https://news.ycombinator.com/item?id=1
```

### 17.4 70 books with pagination (`day_03.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c17_4.webp" width="1073" height="524" loading="lazy" decoding="async" alt="70 books with pagination (day_03.py)"></div>

**How to read it:** Follow the next link until a stop condition is met.

```python
pages = {1: (["a", "b"], 2), 2: (["c"], None)}
page, books = 1, []
while page and len(books) < 70:
    found, page = pages[page]
    books += found
print(books)
```

```text
['a', 'b', 'c']
```

### 17.5 Downloading cover images (`day_04.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c17_5.webp" width="1229" height="130" loading="lazy" decoding="async" alt="Downloading cover images (day_04.py)"></div>

**How to read it:** Images are bytes, so write in binary mode, piece by piece.

```python
import re

print(re.sub(r'[^\w\-_. ]', '', 'Sharp: "Objects"?').replace(" ", "_"))
```

```text
Sharp_Objects
```

### 17.6 The same with `wget` (`day_05.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c17_6.webp" width="1379" height="238" loading="lazy" decoding="async" alt="The same with wget (day_05.py)"></div>

**How to read it:** Same result, different reliability.

```python
wget.download(img_url, filepath)
```

This example is shown only; it was not run.

### 17.7 Quote images (`day_06.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c17_7.webp" width="1379" height="231" loading="lazy" decoding="async" alt="Quote images (day_06.py)"></div>

**How to read it:** Scraped text is drawn onto a new image.

```python
import textwrap

print(textwrap.fill("The world as we have created it is a process of our thinking.", width=30))
```

```text
The world as we have created
it is a process of our
thinking.
```

### 17.8 Crypto prices with a graph (`day_07.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c17_8.webp" width="1330" height="462" loading="lazy" decoding="async" alt="Crypto prices with a graph (day_07.py)"></div>

**How to read it:** A JSON API needs no HTML parsing, but its errors must be checked.

```python
data = [{"id": "bitcoin", "current_price": 104297}]
for coin in data:
    print(coin["id"], coin["current_price"])
```

```text
bitcoin 104297
```

### 17.9 Fetching every hour (`day_08.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c17_9.webp" width="910" height="398" loading="lazy" decoding="async" alt="Fetching every hour (day_08.py)"></div>

**How to read it:** An endless loop wakes regularly and runs what is due.

```python
def safe(task):
    try:
        task()
    except ZeroDivisionError as error:
        print("job failed:", error)

safe(lambda: 1 / 0)
print("scheduler still running")
```

```text
job failed: division by zero
scheduler still running
```

### 17.10 Storing prices in SQLite (`day_09.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c17_10.webp" width="821" height="314" loading="lazy" decoding="async" alt="Storing prices in SQLite (day_09.py)"></div>

**How to read it:** One row for each coin at each moment. The latest price is the newest row.

```python
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE p (t TEXT, coin TEXT, price REAL)")
db.executemany("INSERT INTO p VALUES (?, ?, ?)", [("1", "btc", 10), ("2", "btc", 12)])
print(db.execute("SELECT price FROM p WHERE coin = ? ORDER BY t DESC LIMIT 1", ("btc",)).fetchone())
db.close()
```

```text
(12.0,)
```

### 17.11 Reading a PDF (`day_10.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c17_11.webp" width="939" height="130" loading="lazy" decoding="async" alt="Reading a PDF (day_10.py)"></div>

**How to read it:** A scanned page has no text layer and needs OCR instead.

```python
import pymupdf

with pymupdf.open("test.pdf") as doc:
    print("".join(page.get_text() for page in doc))
```

This example is shown only; it was not run.

### 17.12 Reliable fetching

<div class="figure-wrap"><img class="figure" src="/img/python/c17_12.webp" width="914" height="564" loading="lazy" decoding="async" alt="Reliable fetching"></div>

**How to read it:** Retry a limited number of times, waiting longer each time.

```python
for attempt in range(1, 4):
    delay = 2 ** (attempt - 1)
    print("attempt", attempt, "then wait", delay)
```

```text
attempt 1 then wait 1
attempt 2 then wait 2
attempt 3 then wait 4
```

## Chapter 18: Challenges: Automation

<div class="figure-wrap"><img class="figure" src="/img/python/map18.webp" width="717" height="638" loading="lazy" decoding="async" alt="Diagram: Chapter 18: Challenges: Automation"></div>

### 18.1 Working with files from code

<div class="figure-wrap"><img class="figure" src="/img/python/c18_1.webp" width="1120" height="130" loading="lazy" decoding="async" alt="Working with files from code"></div>

**How to read it:** Never change files before you have seen what will happen.

```python
from pathlib import Path

p = Path("report.PDF")
print(p.suffix.lower(), p.stem)
```

```text
.pdf report
```

### 18.2 File sorter (`day_01.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c18_2.webp" width="813" height="524" loading="lazy" decoding="async" alt="File sorter (day_01.py)"></div>

**How to read it:** The extension chooses the folder. Moving onto an existing file replaces it silently.

```python
mapping = {".pdf": "PDFs", ".jpg": "Images", ".txt": "TextFiles"}
for name in ("a.pdf", "b.jpg", "c.zip"):
    print(name, "->", mapping.get(name[name.rfind("."):], "Others"))
```

```text
a.pdf -> PDFs
b.jpg -> Images
c.zip -> Others
```

### 18.3 Batch renamer (`day_02.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c18_3.webp" width="825" height="524" loading="lazy" decoding="async" alt="Batch renamer (day_02.py)"></div>

**How to read it:** Preview first. Alphabetical order puts img10 before img2.

```python
import re

names = ["img10.jpg", "img2.jpg"]
print(sorted(names), sorted(names, key=lambda n: int(re.search(r"\d+", n)[0])))
```

```text
['img10.jpg', 'img2.jpg'] ['img2.jpg', 'img10.jpg']
```

### 18.4 Folder watcher (`day_03.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c18_4.webp" width="1379" height="512" loading="lazy" decoding="async" alt="Folder watcher (day_03.py)"></div>

**How to read it:** The observer reports events; the handler reacts.

```python
observer = Observer()
observer.schedule(handler, path=folder, recursive=False)
observer.start()
```

This example is shown only; it was not run.

### 18.5 System resource monitor (`day_04.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c18_5.webp" width="797" height="524" loading="lazy" decoding="async" alt="System resource monitor (day_04.py)"></div>

**How to read it:** A live dashboard is read, check, show, wait, repeated.

```python
usage = {"CPU": 35.0, "RAM": 91.2}
print([name for name, value in usage.items() if value > 80])
```

```text
['RAM']
```

### 18.6 Running automation on a schedule

<div class="figure-wrap"><img class="figure" src="/img/python/c18_6.webp" width="1245" height="472" loading="lazy" decoding="async" alt="Running automation on a schedule"></div>

**How to read it:** Choose the scheduler by how reliable the job must be.

```python
import time

for run in range(2):
    print("run", run)
    time.sleep(0.01)
```

```text
run 0
run 1
```

### 18.8 Running other programs safely

<div class="figure-wrap"><img class="figure" src="/img/python/c18_8.webp" width="900" height="338" loading="lazy" decoding="async" alt="Running other programs safely"></div>

**How to read it:** A list of arguments avoids shell injection.

```python
import subprocess
import sys

r = subprocess.run([sys.executable, "-c", "print('done')"], capture_output=True, text=True, timeout=30, check=True)
print(r.returncode, r.stdout.strip())
```

```text
0 done
```

## Chapter 19: Challenges: Data Science and Machine Learning

<div class="figure-wrap"><img class="figure" src="/img/python/map19.webp" width="728" height="1070" loading="lazy" decoding="async" alt="Diagram: Chapter 19: Challenges: Data Science and Machine Learning"></div>

### 19.1 Scope and setup

<div class="figure-wrap"><img class="figure" src="/img/python/c19_1.webp" width="1228" height="130" loading="lazy" decoding="async" alt="Scope and setup"></div>

**How to read it:** The same life cycle for all three small projects.

```python
data = list(range(10))
print(data[:8], data[8:])
```

```text
[0, 1, 2, 3, 4, 5, 6, 7] [8, 9]
```

### 19.2 Notebooks (`day_01.ipynb`)

<div class="figure-wrap"><img class="figure" src="/img/python/c19_2.webp" width="1377" height="484" loading="lazy" decoding="async" alt="Notebooks (day_01.ipynb)"></div>

**How to read it:** Cells share one kernel, so the order you run them in matters.

```python
for i in range(3):
    print(f"this value is {i}")
```

```text
this value is 0
this value is 1
this value is 2
```

### 19.3 Creating the salary data (`day_02.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c19_3.webp" width="1301" height="130" loading="lazy" decoding="async" alt="Creating the salary data (day_02.py)"></div>

**How to read it:** A known rule plus noise lets you check what the model learns.

```python
import numpy as np

np.random.seed(42)
years = np.random.uniform(0.5, 10, 3).round(2)
print(years, (30000 + years * 6000).astype(int))
```

```text
[4.06 9.53 7.45] [54360 87180 74700]
```

### 19.4 Linear regression (`day_03.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c19_4.webp" width="1291" height="266" loading="lazy" decoding="async" alt="Linear regression (day_03.py)"></div>

**How to read it:** Training finds the line; prediction reads a point off it.

```python
from sklearn.linear_model import LinearRegression

model = LinearRegression().fit([[1], [2], [3]], [10, 20, 30])
print(model.coef_.round(1), model.predict([[4]]).round(1))
```

```text
[10.] [40.]
```

### 19.5 A web app with Streamlit (`day_04.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c19_5.webp" width="1330" height="462" loading="lazy" decoding="async" alt="A web app with Streamlit (day_04.py)"></div>

**How to read it:** Every interaction reruns the script, so cache expensive work.

```python
years = st.number_input("Years of experience")
st.success(model.predict([[years]])[0][0])
```

This example is shown only; it was not run.

### 19.6 Creating comment data (`day_05.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c19_6.webp" width="1379" height="344" loading="lazy" decoding="async" alt="Creating comment data (day_05.py)"></div>

**How to read it:** Each row is a sentence with its label. Repeats cause trouble later.

```python
rows = [("good", "support"), ("bad", "toxic")] * 3
print(len(rows), len(set(rows)))
```

```text
6 2
```

### 19.7 Text classification (`day_06.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c19_7.webp" width="1209" height="484" loading="lazy" decoding="async" alt="Text classification (day_06.py)"></div>

**How to read it:** Text becomes numbers, and the classifier learns which words go with which label.

```python
import math

print([round(1 / (1 + math.exp(-z)), 2) for z in (-2, 0, 2)])
```

```text
[0.12, 0.5, 0.88]
```

### 19.8 The classifier as an app (`day_07.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c19_8.webp" width="1315" height="130" loading="lazy" decoding="async" alt="The classifier as an app (day_07.py)"></div>

**How to read it:** The model is built once and reused for every comment.

```python
@st.cache_resource
def load_model():
    return model.fit(df["comment"], df["label"])
```

This example is shown only; it was not run.

### 19.9 Creating the book data (`day_08.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c19_9.webp" width="667" height="314" loading="lazy" decoding="async" alt="Creating the book data (day_08.py)"></div>

**How to read it:** Ten books, four columns.

```python
import pandas as pd

print(pd.DataFrame([{"title": "Dark Code", "genre": "Thriller"}]).to_dict("records"))
```

```text
[{'title': 'Dark Code', 'genre': 'Thriller'}]
```

### 19.10 Recommending books (`day_09.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c19_10.webp" width="1295" height="230" loading="lazy" decoding="async" alt="Recommending books (day_09.py)"></div>

**How to read it:** Books with similar words point in a similar direction. Drop zero scores.

```python
scores = [0.21, 1.0, 0.0, 0.78]
ranked = sorted(((i, s) for i, s in enumerate(scores) if i != 1 and s > 0), key=lambda p: -p[1])
print(ranked)
```

```text
[(3, 0.78), (0, 0.21)]
```

### 19.11 The recommender as an app (`day_10.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c19_11.webp" width="1379" height="267" loading="lazy" decoding="async" alt="The recommender as an app (day_10.py)"></div>

**How to read it:** Clean the input, check it exists, then recommend.

```python
titles = {"dark code": 0}
for text in ("  Dark Code ", "Unknown"):
    print(titles.get(text.strip().lower(), "not found"))
```

```text
0
not found
```

## Chapter 20: Project: URL Shortener

<div class="figure-wrap"><img class="figure" src="/img/python/map20.webp" width="707" height="638" loading="lazy" decoding="async" alt="Diagram: Chapter 20: Project: URL Shortener"></div>

### 20.1 What the project does

<div class="figure-wrap"><img class="figure" src="/img/python/c20_1.webp" width="1330" height="430" loading="lazy" decoding="async" alt="What the project does"></div>

**How to read it:** Create once, then every visit is a lookup, a count and a redirect.

```python
links = {"aB3xY9": "https://example.com"}
print(links.get("aB3xY9"))
```

```text
https://example.com
```

### 20.2 Web basics used here

<div class="figure-wrap"><img class="figure" src="/img/python/c20_2.webp" width="1173" height="272" loading="lazy" decoding="async" alt="Web basics used here"></div>

**How to read it:** A route connects a URL pattern to a function.

```python
from flask import Flask

app = Flask(__name__)

@app.route("/hello/<name>")
def hello(name):
    return f"Hello {name}"

print(app.test_client().get("/hello/Asha").text)
```

```text
Hello Asha
```

### 20.3 The database layer (`models.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c20_3.webp" width="666" height="314" loading="lazy" decoding="async" alt="The database layer (models.py)"></div>

**How to read it:** The data on the left is reached only through these functions.

```python
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE urls (short_code TEXT UNIQUE, visit_count INTEGER DEFAULT 0)")
db.execute("INSERT INTO urls (short_code) VALUES (?)", ("abc",))
db.execute("UPDATE urls SET visit_count = visit_count + 1 WHERE short_code = ?", ("abc",))
print(db.execute("SELECT * FROM urls").fetchone())
db.close()
```

```text
('abc', 1)
```

### 20.4 The web layer (`app.py`)

<div class="figure-wrap"><img class="figure" src="/img/python/c20_4.webp" width="1215" height="610" loading="lazy" decoding="async" alt="The web layer (app.py)"></div>

**How to read it:** Four jobs, all using the database layer.

```python
import random
import string

random.seed(1)
print("".join(random.choices(string.ascii_letters + string.digits, k=6)))
```

```text
i0VpEB
```

### 20.5 The templates (`index.html`, `404.html`)

<div class="figure-wrap"><img class="figure" src="/img/python/c20_5.webp" width="1124" height="130" loading="lazy" decoding="async" alt="The templates (index.html, 404.html)"></div>

**How to read it:** The template is HTML with placeholders that Python fills in.

```python
from flask import Flask, render_template_string

with Flask(__name__).app_context():
    print(render_template_string("{% for u in urls %}<li>{{ u }}</li>{% endfor %}", urls=["a", "<b>"]))
```

```text
<li>a</li><li>&lt;b&gt;</li>
```

### 20.6 Trying the application

<div class="figure-wrap"><img class="figure" src="/img/python/c20_6.webp" width="1345" height="130" loading="lazy" decoding="async" alt="Trying the application"></div>

**How to read it:** The test client drives the app without starting a server.

```python
from flask import Flask, redirect

app = Flask(__name__)

@app.get("/x")
def go():
    return redirect("https://example.com")

reply = app.test_client().get("/x")
print(reply.status_code, reply.headers["Location"])
```

```text
302 https://example.com
```

### 20.7 Problems found and how to fix them

<div class="figure-wrap"><img class="figure" src="/img/python/c20_7.webp" width="1379" height="388" loading="lazy" decoding="async" alt="Problems found and how to fix them"></div>

**How to read it:** Read across: each red risk has its fix beside it.

```python
from urllib.parse import urlsplit

for url in ("https://example.com", "example.com", "javascript:alert(1)"):
    parts = urlsplit(url)
    print(url, parts.scheme in ("http", "https") and bool(parts.netloc))
```

```text
https://example.com True
example.com False
javascript:alert(1) False
```

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Python course code](https://github.com/hiteshchoudhary/python-udemy) by Hitesh Choudhary, with corrections and additions.

</div>
