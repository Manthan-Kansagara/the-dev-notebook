---
title: "Object-Oriented Programming"
description: "Object-Oriented Programming: a chapter of the Python handbook."
head: [{"tag":"title","content":"Object-Oriented Programming | Python notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"10. Object-Oriented Programming","order":11}
---

<nav class="doc-tabs" aria-label="Python documents" data-pagefind-ignore><a href="/python/handbook/" aria-current="true">Handbook</a><a href="/python/interview/">Interview</a><a href="/python/visual/">Visual guide</a><a href="/python/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python 3.13</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Python_Learning_Handbook.pdf">Handbook PDF</a></p>

**Course files:** `10_oop/` (11 files), and the course board

**Outputs checked with:** Python 3.13 on Windows

**Research date:** 2026-12-24

## 10.1 Classes and objects

**Concept.** A **class** is a blueprint; an **object** (instance) is one thing built from it. An **attribute** is a variable belonging to either; a **method** is a function defined in the class.

### Syntax

```text
class Name(Base):
    class_attribute = value

    def __init__(self, x):
        self.x = x                instance attribute

    def method(self): ...

obj = Name(1)
```

**Course code:** [`10_oop/01_simple_class.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/10_oop/01_simple_class.py)

### Output

```text
<class 'type'>
<class '__main__.Chai'>
True
False
```

**Explanation.** A class is itself an object whose type is `type` (the course board shows `<class 'type'>`). Each call `Chai()` creates a new instance.

## 10.2 Namespaces: class and instance attributes

The course board connects one class to several objects, with `is_hot` as an attribute (a variable).

**Course code:** [`10_oop/02_namespace.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/10_oop/02_namespace.py)

### Output

```text
India
True
Masala India
Masala True
Class:  True
Masala False
Masala
```

### Explanation

1. Attributes can be added to a class after it is defined; existing instances see them.
2. `masala.is_hot = False` creates an attribute on **that instance only**.

## 10.3 Attribute shadowing

**Course code:** [`10_oop/03_attribute_shadowing.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/10_oop/03_attribute_shadowing.py)

### Output

```text
hot
After changing  Mild
cup size is   small
Direct look into the class  hot
hot
AttributeError: 'Chai' object has no attribute 'cup'
```

**Explanation.** Lookup goes **instance first, then class**. Deleting the instance attribute reveals the class value again. `cup` exists only on the instance, so after `del` the final line raises `AttributeError`. That error is deliberate.

### ⚠️ Shared mutable class attributes

```python
class Order:
    items = []          # one list for every instance

    def add(self, item):
        self.items.append(item)

a, b = Order(), Order()
a.add("masala")
print(b.items)
```

```text
['masala']
```

Create it in `__init__` with `self.items = []`.

## 10.4 `self`

**Course code:** [`10_oop/04_self_args.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/10_oop/04_self_args.py)

### Output

```text
A 150ml chai cup
A 150ml chai cup
A 100ml chai cup
```

**Explanation.** `cup.describe()` is shorthand for `Chaicup.describe(cup)`. `self` is simply the instance. The name is a convention, but always use it.

## 10.5 `__init__`

The course board labels `__init__` "constructor" and "initiate".

**Course code:** [`10_oop/05_init_objects.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/10_oop/05_init_objects.py)

### Output

```text
200ml of Masala chai
220ml of Ginger chai
```

**Explanation.** Precisely, `__new__` creates the object and `__init__` **initialises** it. `type_` avoids hiding the built-in `type`.

## 10.6 Inheritance and composition

**Inheritance** means "is a" (`MasalaChai` is a `BaseChai`). **Composition** means "has a" (`ChaiShop` has a chai).

**Course code:** [`10_oop/06_inheritance_composition.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/10_oop/06_inheritance_composition.py)

### Output

```text
Serving Regular chai in the shop
Preparing Regular chai....
Serving Regular chai in the shop
Preparing Regular chai....
Adding cardamom, ginger, cloves.
```

**Explanation.** `ChaiShop` creates whatever class `chai_cls` names, so `FancyChaiShop` only changes that attribute. This is a neat way to swap the part without rewriting the shop.

**Important point:** prefer composition; inherit only when the child truly can be used wherever the parent is.

## 10.7 Calling the base class

The course board lists three approaches: **code duplication**, **explicit call** and **`super()`**.

**Course code:** [`10_oop/07_base_class.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/10_oop/07_base_class.py)

### Output

```text
(no output)
```

**Explanation.** The two commented versions repeat the parent's code, or name the parent explicitly. `super().__init__(...)` is preferred: it follows the method resolution order. The file only defines classes, so it prints nothing.

```python
class Chai:
    def __init__(self, type_):
        self.type = type_

    def describe(self):
        return f"{self.type} chai"

class GingerChai(Chai):
    def __init__(self, spice):
        super().__init__("Ginger")
        self.spice = spice

    def describe(self):
        return f"{super().describe()}, spice {self.spice}"

print(GingerChai(3).describe())
```

```text
Ginger chai, spice 3
```

## 10.8 Method Resolution Order (MRO)

The course board draws the "diamond": A at the top, B and C below, D inheriting both.

**Course code:** [`10_oop/08_mro.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/10_oop/08_mro.py)

### Output

```text
C: Herbal blend
(<class '__main__.D'>, <class '__main__.C'>, <class '__main__.B'>, <class '__main__.A'>, <class 'object'>)
```

**Explanation.** For `class D(C, B)` the order is D, C, B, A, object. `label` is found first on C. Swap the bases and B wins.

## 10.9 Static methods

**Course code:** [`10_oop/09_static_methods.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/10_oop/09_static_methods.py)

### Output

```text
['water', 'milk', 'ginger', 'honey']
```

**Explanation.** A static method gets no `self` or `cls`. It is a plain function grouped with the class. If it does not belong to the class, a module-level function is simpler.

## 10.10 Class methods

**Course code:** [`10_oop/10_classmethod.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/10_oop/10_classmethod.py)

### Output

```text
True
{'tea_type': 'masala', 'sweetness': 'medium', 'size': 'Large'}
{'tea_type': 'Ginger', 'sweetness': 'Low', 'size': 'Small'}
{'tea_type': 'Large', 'sweetness': 'Low', 'size': 'Large'}
```

**Explanation.** `from_dict` and `from_string` are **alternative constructors**. Using `cls(...)` means subclasses get instances of their own type.

### The course board's comparison

| Feature | `@classmethod` | `@staticmethod` |
|---|---|---|
| First parameter | `cls`, the class | none |
| Use | work on the class | utility related to the class |
| Access to `cls` | yes | no |
| Access to `self` | no | no |

**Notes.** `order3` passes `"Large"` as the tea type, probably by mistake: keyword arguments would prevent it. `from_string` fails on text without exactly two dashes.

## 10.11 Properties

**Course code:** [`10_oop/11_propert_decorators.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/10_oop/11_propert_decorators.py)

### Output

```text
4
ValueError: Tea leaf age must be between 1 and 5 years
```

**Explanation.** `@property` makes a method read like an attribute; `@age.setter` runs on assignment. `leaf.age = 6` is rejected, so the last line never runs.

**⚠️ Issue.** The getter returns `_age + 2`, so after `leaf.age = 3` you read 5. A getter should normally return what was set. Also, `__init__` assigns `_age` directly and skips validation. (File name: "propert" should be "property".)

### Corrected version

```python
class TeaLeaf:
    def __init__(self, age):
        self.age = age          # goes through the setter

    @property
    def age(self):
        return self._age

    @age.setter
    def age(self, value):
        if not 1 <= value <= 5:
            raise ValueError("age must be between 1 and 5")
        self._age = value

leaf = TeaLeaf(2)
leaf.age = 3
print(leaf.age)
```

```text
3
```

## 10.12 The four ideas of OOP

| Idea | Meaning | In Python |
|---|---|---|
| Encapsulation | keep data and behaviour together | `_name` by convention, properties |
| Abstraction | expose what, hide how | `abc.ABC`, `Protocol` |
| Inheritance | reuse and specialise | `class B(A)` |
| Polymorphism | same call, different behaviour | overriding, duck typing |

Python has no truly private attributes. `__name` is only renamed to `_Class__name` to avoid clashes.

```python
from abc import ABC, abstractmethod

class Drink(ABC):
    @abstractmethod
    def price(self) -> int: ...

class Tea(Drink):
    def price(self):
        return 20

class Coffee(Drink):
    def price(self):
        return 40

print(sum(d.price() for d in [Tea(), Coffee()]))
try:
    Drink()
except TypeError:
    print("cannot create an abstract class")
```

```text
60
cannot create an abstract class
```

## 10.13 Special ("dunder") methods

These let your objects work with built-in syntax.

```python
class Cart:
    def __init__(self, *items):
        self.items = list(items)

    def __len__(self):
        return len(self.items)

    def __repr__(self):
        return f"Cart({self.items})"

    def __eq__(self, other):
        if not isinstance(other, Cart):
            return NotImplemented
        return self.items == other.items

c = Cart("tea")
print(len(c), c, c == Cart("tea"), bool(Cart()))
```

```text
1 Cart(['tea']) True False
```

Defining `__eq__` removes the default hash unless you also define `__hash__`.

## 10.14 Modern tools and alternatives

| Need | Option |
|---|---|
| Classes that mainly hold data | `@dataclass` |
| Validate external data | Pydantic (Chapter 14) |
| "Anything with this method" | `typing.Protocol` |
| Mark an override so checkers verify it | `@typing.override` (3.12) |
| Fewer bytes per object | `__slots__` or `dataclass(slots=True)` |

```python
from dataclasses import dataclass, field

@dataclass(frozen=True, slots=True)
class Item:
    name: str
    price: int = 0
    tags: tuple[str, ...] = field(default=())

print(Item("tea", 20))
```

```text
Item(name='tea', price=20, tags=())
```

**Recent change (3.15):** any class may declare `__dict__` or `__weakref__` in `__slots__`.

**Not relevant here:** task queues, caching, deployment.

## 10.15 Real-world industry implementation

The code here is **illustrative**, written for these notes.

### A. Basic

```python
class Counter:
    def __init__(self):
        self.value = 0

    def add(self):
        self.value += 1
        return self.value

c = Counter()
c.add()
print(c.add())
```

```text
2
```

### B. Practical: an exception-safe resource

```python
class Connection:
    def __enter__(self):
        print("open")
        return self

    def __exit__(self, exc_type, exc, traceback):
        print("close")
        return False

with Connection():
    print("query")
```

```text
open
query
close
```

### C. Production style: service and repository

```text
orders/
    src/orders/
        domain.py      Order data
        service.py     rules, depends on a Protocol
        memory.py      one implementation of storage
    tests/test_service.py
```

```python
# file: orders/src/orders/__init__.py
"""Orders."""
```

```python
# file: orders/src/orders/domain.py
from dataclasses import dataclass

@dataclass
class Order:
    item: str
    cups: int
    id: int | None = None
```

```python
# file: orders/src/orders/service.py
from typing import Protocol

from orders.domain import Order

class OrderRepository(Protocol):
    def add(self, order: Order) -> Order: ...

class OrderService:
    def __init__(self, repository: OrderRepository) -> None:
        self._repository = repository

    def place(self, item: str, cups: int) -> Order:
        if cups < 1:
            raise ValueError("cups must be at least 1")
        return self._repository.add(Order(item, cups))
```

```python
# file: orders/src/orders/memory.py
from orders.domain import Order

class InMemoryOrders:
    def __init__(self) -> None:
        self.saved: list[Order] = []

    def add(self, order: Order) -> Order:
        self.saved.append(order)
        order.id = len(self.saved)
        return order
```

```python
# file: orders/tests/test_service.py
import pytest

from orders.memory import InMemoryOrders
from orders.service import OrderService

def test_place_order():
    repo = InMemoryOrders()
    assert OrderService(repo).place("masala", 2).id == 1
    assert len(repo.saved) == 1

def test_zero_cups_rejected():
    with pytest.raises(ValueError):
        OrderService(InMemoryOrders()).place("masala", 0)
```

Both tests were run.

### D. Why it is written this way

| Choice | Problem it solves |
|---|---|
| Service takes a repository | Swap SQL for memory in tests |
| `Protocol` | Implementations need not inherit anything |
| Dataclass for the order | No hand-written boilerplate |
| Rules in the service | The same checks apply from API, script or job |

In FastAPI, a dependency builds the repository and service for each request. In GenAI code the same shape hides the model provider behind a small interface such as `generate(prompt) -> str`.

**Best practices:** small classes, few inheritance levels, and use a plain function when there is no state.

**Real project to study:** the [FastAPI full-stack template](https://github.com/fastapi/full-stack-fastapi-template) defines its data models as classes.

## 10.16 Practice, interview questions and FAQs

### Practice

**Practice question 10.1:** Write a `BankAccount` class that never allows the balance to go below zero.

### Solution

```python
class BankAccount:
    def __init__(self, balance=0):
        self._balance = balance

    @property
    def balance(self):
        return self._balance

    def withdraw(self, amount):
        if amount <= 0 or amount > self._balance:
            raise ValueError("invalid amount")
        self._balance -= amount

account = BankAccount(100)
account.withdraw(30)
print(account.balance)
```

```text
70
```

**Practice question 10.2:** Write a class that counts how many instances of it have been created.

### Solution

```python
class Cup:
    count = 0

    def __init__(self):
        type(self).count += 1

Cup(), Cup()
print(Cup.count)
```

```text
2
```

### Beginner

**Interview question 10.3:** What is the difference between a class and an object?

### Answer

Blueprint versus instance.

**Follow-up question:** What is `self`?

**Follow-up answer:** The instance on which the method was called; Python passes it as the first argument.

**Interview question 10.4:** What does the `__init__` method do?

### Answer

Sets up a new instance.

**Follow-up question:** Can it return a value?

**Follow-up answer:** Only `None`.

### Intermediate

**Interview question 10.5:** What is the difference between a class method and a static method?

### Answer

See section 10.10.

**Follow-up question:** Give one use for each.

**Follow-up answer:** A class method suits an alternative constructor such as `from_string`; a static method suits a related helper such as `clean_ingredients`.

**Interview question 10.6:** What is the difference between inheritance and composition?

### Answer

"Is a" versus "has a".

**Follow-up question:** Why favour composition?

**Follow-up answer:** Looser coupling.

**Interview question 10.7:** What is the difference between `__str__` and `__repr__`?

### Answer

Readable for users versus unambiguous for developers; `print` uses `__str__`, falling back to `__repr__`.

### Advanced

**Interview question 10.8:** How does Python work out the Method Resolution Order (MRO)?

### Answer

By C3 linearisation: children before parents, bases in the order written.

**Follow-up question:** What does `super()` call?

**Follow-up answer:** The **next** class in the MRO, not necessarily the parent.

**Interview question 10.9:** What does defining `__slots__` in a class do?

### Answer

Fix the attribute set and remove the per-instance `__dict__`.

**Follow-up question:** What does `__slots__` cost you?

**Follow-up answer:** You cannot add new attributes to an instance, and inheritance needs care.

### Scenario-based

**Interview question 10.10:** A class has 30 methods and 15 attributes. What do you do?

### Answer

Split by responsibility and compose.

**Follow-up question:** How do you find where to split it?

**Follow-up answer:** Look for groups of methods that use the same attributes, or that change for the same reason; each group is a candidate class.

**Interview question 10.11:** Two users appear to share one shopping cart. What is the likely cause?

### Answer

Look for a mutable class attribute or a single global instance.

### Tricky

**Interview question 10.12:** What does the following code print, and why?

```python
class A:
    n = 0

x, y = A(), A()
x.n += 1
A.n = 5
print(x.n, y.n, A.n)
```

### Answer

```text
1 5 5
```

`x.n += 1` created an instance attribute on `x`.

**FAQ 10.1:** Do I need OOP for everything?

**Answer:** No. Use classes for state with behaviour.

**FAQ 10.2:** Are there private members?

**Answer:** No; `_name` signals "internal".

## 10.18 Common mistakes, best practices and revision

| Mistake | Do this instead |
|---|---|
| Mutable class attribute | Create in `__init__` |
| Forgetting `self` | First parameter of every instance method |
| Not calling `super().__init__` | Call it |
| Deep inheritance | Composition |
| Getter that changes the value | Return what was stored |

**Revision:** instance then class lookup; `self` is the instance, `cls` the class; `super()` follows the MRO; `@property` controls access.

## References

- [Classes (tutorial)](https://docs.python.org/3/tutorial/classes.html)
- [Data model](https://docs.python.org/3/reference/datamodel.html)
- [dataclasses](https://docs.python.org/3/library/dataclasses.html)
- [PEP 544: Protocols](https://peps.python.org/pep-0544/)
- [What's new in Python 3.15](https://docs.python.org/3.15/whatsnew/3.15.html)

The 3.15 page was checked today; the other links are standard pages that were not re-read.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Python course code](https://github.com/hiteshchoudhary/python-udemy) by Hitesh Choudhary, with corrections and additions.

</div>
