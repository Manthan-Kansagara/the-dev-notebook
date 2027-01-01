---
title: "Modules and Packages"
description: "Modules and Packages: a chapter of the Python handbook."
head: [{"tag":"title","content":"Modules and Packages | Python notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"6. Modules and Packages","order":7}
---

<nav class="doc-tabs" aria-label="Python documents" data-pagefind-ignore><a href="/python/handbook/" aria-current="true">Handbook</a><a href="/python/interview/">Interview</a><a href="/python/visual/">Visual guide</a><a href="/python/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python 3.13</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Python_Learning_Handbook.pdf">Handbook PDF</a></p>

**Course files:** `06_chai_business/` (`main.py`, `recipes/`, `utils/`), and the course board

**Outputs checked with:** Python 3.13 on Windows

**Research date:** 2026-12-24

## 6.1 Modules, packages and libraries

Chapter 1 introduced these; here is the full picture.

| Term | Meaning | Example |
|---|---|---|
| Module | one `.py` file | `flavors.py` |
| Package | a folder of modules | `recipes/` |
| Standard library | modules shipped with Python | `datetime` |
| Third-party package | installed from PyPI | `requests` |

## 6.2 Ways to import

The course board shows one file, `masala_chai.py`, imported three ways.

### Syntax

```text
import masala_chai                              masala_chai.brew()
from masala_chai import brew                    brew()
from masala_chai import brew as start_brewing   start_brewing()
import masala_chai as mc                        mc.brew()
```

**⚠️ Correction to the board.** It writes `import masala_chai.py` and `from masala_chai.py import brew`. Leave out `.py`: Python would read the dot as "submodule `py`" and fail. (`masal_chai.brew()` is also a typo.)

### Example

```python
# file: import_demo/masala_chai.py
def brew():
    return "Brewing masala chai"
```

```python
# file: import_demo/run.py
import masala_chai
from masala_chai import brew
from masala_chai import brew as start_brewing

print(masala_chai.brew())
print(brew() == start_brewing())
```

```text
Brewing masala chai
True
```

The board also lists these:

```text
from datetime import datetime
import requests
from chai_shop.utils import discount, calculate_tax
from masala_chai import *
```

(`from requests` on the board is incomplete: use `import requests`.)

**Avoid `import *`.** It hides where names come from and can silently overwrite yours:

```python
from math import *

def pow(a, b):
    return "mine"

from math import *
print(pow(2, 3))
```

```text
8.0
```

The second star import replaced our `pow`.

## 6.3 The course package: `06_chai_business`

The course board's layout:

```text
chai_business/
    main.py
    recipes/
        __init__.py
        flavors.py
    utils/
        discounts.py
```

(The board writes `flavor.py`; the file is `flavors.py`.)

**Course code:** [`06_chai_business/recipes/flavors.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/06_chai_business/recipes/flavors.py)

### Output

```text
(no output)
```

**Course code:** [`06_chai_business/main.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/06_chai_business/main.py)

### Output

```text
(no output)
```

**Explanation.** Every line of `main.py` is commented out, so it prints nothing. It shows two styles: `import recipes.flavors` and `from recipes.flavors import ginger_chai`.

### ⚠️ Issues

1. `utils/discounts.py` is **empty**.
2. `utils/` has no `__init__.py`.
3. `elachai_chai` is usually spelled `elaichi`.

### Completed version

```python
# file: chai_business/recipes/__init__.py
"""Chai recipes."""
```

```python
# file: chai_business/recipes/flavors.py
def elaichi_chai():
    return "Elaichi chai is ready"

def ginger_chai():
    return "Ginger chai is ready"
```

```python
# file: chai_business/utils/__init__.py
"""Helpers."""
```

```python
# file: chai_business/utils/discounts.py
def apply_discount(amount: float, percent: float) -> float:
    if not 0 <= percent <= 100:
        raise ValueError("percent must be between 0 and 100")
    return round(amount * (100 - percent) / 100, 2)
```

```python
# file: chai_business/run.py
from recipes.flavors import elaichi_chai, ginger_chai
from utils.discounts import apply_discount

def main():
    print(ginger_chai())
    print(elaichi_chai())
    print(apply_discount(200, 10))

if __name__ == "__main__":
    main()
```

```text
Ginger chai is ready
Elaichi chai is ready
180.0
```

(The entry file is `run.py` here so that these notes can test it; `main.py` works the same way.)

## 6.4 `__init__.py` and `__name__`

The course board notes "`__init__.py`" and "Python 3.3": since 3.3 a folder can be imported without it, as a **namespace package**. Still add it for ordinary packages.

`__init__.py` runs when the package is first imported. It can expose a short public interface:

```text
# recipes/__init__.py
from .flavors import ginger_chai       relative import: "." is this package

__all__ = ["ginger_chai"]
```

`__name__` is `"__main__"` for the file you run and the module name when imported.

## 6.5 How Python finds modules

1. `sys.modules`: already imported, so reuse it.
2. Built-in modules.
3. Folders in `sys.path`, in order. It starts with the script's folder (or the current folder with `-m`), then the standard library and installed packages.

```python
import sys
import json

print("json" in sys.modules)
print(type(sys.path).__name__, len(sys.path) > 1)
```

```text
True
list True
```

### Run a module inside a package with `-m`

```bash
python -m recipes.flavors        # from the project folder
```

Running `python recipes/flavors.py` puts `recipes/` on the path instead, so relative and package imports can fail.

### Common errors

| Error | Usual cause |
|---|---|
| `ModuleNotFoundError` | wrong interpreter, not installed, or wrong working folder |
| `ImportError: cannot import name` | wrong name, or a circular import |
| `attempted relative import with no known parent package` | ran a package file directly |
| A standard module "has no attribute" | your file has the same name, such as `random.py` |

## 6.6 Circular imports

```text
orders.py:  from billing import price
billing.py: from orders import Order      each needs the other
```

Fix, in order of preference: move the shared code to a third module; import the module rather than the name; import inside the function. For type hints only, use `if TYPE_CHECKING:`.

## 6.7 Useful standard library modules

| Module | Use |
|---|---|
| `pathlib` | files and paths |
| `json`, `csv` | data formats |
| `logging` | logs |
| `datetime`, `zoneinfo` | time |
| `collections`, `itertools`, `functools` | data and iteration tools |
| `os`, `sys` | environment and interpreter |

```python
from pathlib import Path

path = Path("data") / "orders.json"
print(path.as_posix(), path.stem, path.suffix)
```

```text
data/orders.json orders .json
```

## 6.8 Modern tools and alternatives

| Need | Traditional | Modern | Worth learning? |
|---|---|---|---|
| Make a package installable | `setup.py` | `pyproject.toml` | Yes |
| Build backend | setuptools | `uv_build` 0.14.0, hatchling 1.33.0 | Yes, the default your tool creates |
| Sorting imports | by hand, isort | Ruff 0.17.8 (`I` rules) | Yes |
| Enforce which layer may import which | code review | import-linter 2.18 | Larger projects |
| Slow start-up | import inside functions | `lazy import` (**3.15**) | Know it exists |

```bash
uv init --package chai-shop      # src layout with pyproject.toml
uv build                         # wheel and source archive in dist/
ruff check --select I --fix .    # sort imports
```

**Lazy imports (Python 3.15, PEP 810).** The module is loaded when first used. Allowed only at module level. Not run here:

```text
lazy import json
lazy from json import dumps
```

**The `src/` layout** keeps the package in `src/name/`, so tests use the installed package rather than whatever sits in the current folder.

**Not relevant here:** databases, caching, authentication.

## 6.9 Real-world industry implementation

The code here is **illustrative**, written for these notes.

### A. Basic

```python
import math

print(math.ceil(7 / 2))
```

```text
4
```

### B. Practical: an optional dependency

```python
try:
    import orjson as json_library
except ImportError:
    import json as json_library

print(json_library.loads('{"cups": 2}'))
```

```text
{'cups': 2}
```

Use this only when the fallback behaves the same for your needs.

### C. Production style: layers with a public interface

```text
shop/
    src/shop/
        __init__.py
        domain/          business rules; imports nothing from outer layers
        services/        uses domain
        api/             HTTP; uses services
    tests/
```

```text
api  --->  services  --->  domain        allowed
domain  --->  api                        not allowed
```

```python
# file: shop/src/shop/__init__.py
"""Chai shop."""
```

```python
# file: shop/src/shop/domain/__init__.py
from shop.domain.pricing import line_total

__all__ = ["line_total"]
```

```python
# file: shop/src/shop/domain/pricing.py
def line_total(quantity: int, price: int) -> int:
    return quantity * price
```

```python
# file: shop/src/shop/services/__init__.py
"""Use cases."""
```

```python
# file: shop/src/shop/services/orders.py
from shop.domain import line_total

PRICES = {"small": 10, "large": 20}

def order_total(items: dict[str, int]) -> int:
    return sum(line_total(quantity, PRICES[size]) for size, quantity in items.items())
```

```python
# file: shop/tests/test_orders.py
from shop.services.orders import order_total

def test_order_total():
    assert order_total({"small": 2, "large": 1}) == 40
```

The test was run.

### D. Why it is written this way

| Choice | Problem it solves |
|---|---|
| Layers with one direction | No circular imports; rules testable alone |
| `__init__.py` exports | Callers need not know internal file names |
| Absolute imports | Clear when files move |
| `src/` layout | Import mistakes show up in tests |

In a FastAPI project each feature usually has a router module that the main app includes with `app.include_router(...)`. A RAG project is split the same way: `ingest`, `retrieval`, `generation`, `api`.

**Best practices:** no heavy work at import time (no network calls or model loading); no secrets in modules.

**Real project to study:** the [FastAPI full-stack template](https://github.com/fastapi/full-stack-fastapi-template) has a packaged backend with `core`, `api` and model modules.

## 6.10 Practice questions with solutions

The folder has no set exercises, so these are **new**.

**Practice question 6.1:** Write code that lists the names in the `math` module that start with `is`.

### Solution

```python
import math

print([name for name in dir(math) if name.startswith("is")])
```

```text
['isclose', 'isfinite', 'isinf', 'isnan', 'isqrt']
```

**Practice question 6.2:** Write code that imports a module when its name is only available as a string.

### Solution

```python
import importlib

module = importlib.import_module("math")
print(module.sqrt(16))
```

```text
4.0
```

Never pass untrusted user input to it.

**Practice question 6.3:** Add a working `apply_discount` helper to the chai business package.

### Solution

See the completed version in section 6.3.

## 6.11 Interview preparation and FAQs

### Beginner

**Interview question 6.1:** What is the difference between a module and a package?

### Answer

A file versus a folder of modules.

**Follow-up question:** What is a library?

**Follow-up answer:** A loose word for reusable code, which may be one module or several packages.

**Interview question 6.2:** What is the difference between `import x` and `from x import y`?

### Answer

The first binds the module name; the second binds one name from it. Both run the whole module once.

**Follow-up question:** Does `from` save memory?

**Follow-up answer:** No.

**Interview question 6.3:** Why do scripts use `if __name__ == "__main__":`?

### Answer

So importing the file does not run the program.

**Follow-up question:** Why does this matter for multiprocessing on Windows?

**Follow-up answer:** Child processes import the main module again.

### Intermediate

**Interview question 6.4:** What is the purpose of `__all__` in a module or package?

### Answer

The names exported by `from package import *`, and a statement of the public interface.

**Follow-up question:** Are other names private?

**Follow-up answer:** No, only by convention.

**Interview question 6.5:** What is the difference between absolute and relative imports?

### Answer

`from shop.domain import x` versus `from .domain import x`. Relative ones work only inside a package.

**Follow-up question:** Which does PEP 8 prefer?

**Follow-up answer:** Absolute.

**Interview question 6.6:** What is stored in the `__pycache__` folder?

### Answer

Compiled bytecode to speed up later imports.

**Follow-up question:** Should you commit it?

**Follow-up answer:** No.

**Interview question 6.7:** What is the difference between a wheel and a source distribution?

### Answer

A wheel is ready to install; a source archive must be built first.

**Follow-up question:** Which of the two installs faster?

**Follow-up answer:** The wheel, because it needs no build step.

### Advanced

**Interview question 6.8:** What happens, step by step, when Python executes an `import` statement?

### Answer

Look in `sys.modules`; otherwise find the module, create it, put it in `sys.modules`, execute its code, and bind the name.

**Follow-up question:** Why is it added before execution?

**Follow-up answer:** To stop endless recursion on cycles.

**Interview question 6.9:** Can a module be used as a singleton?

### Answer

Yes, it is created once per process.

**Follow-up question:** And with four web workers?

**Follow-up answer:** Four separate copies.

### Scenario-based

**Interview question 6.10:** An application takes 8 seconds to start. What do you check?

### Answer

Run `python -X importtime`, move heavy work out of import time, and import rarely used large libraries lazily.

**Follow-up question:** What is the risk of lazy loading?

**Follow-up answer:** Errors appear later.

**Interview question 6.11:** Tests pass on your computer but CI cannot import your package. Why, and how do you fix it?

### Answer

It was never installed; the tests relied on the current folder. Package it and install it in CI.

**Follow-up question:** How does a `src/` layout help?

**Follow-up answer:** Code under `src/` cannot be imported by accident from the current folder, so tests fail early unless the package is properly installed.

### Tricky

**Interview question 6.12:** What does the following code print, and why?

```python
import sys
import math

del math
print("math" in sys.modules)
```

### Answer

```text
True
```

`del` removes the name, not the loaded module.

**Interview question 6.13:** You created a file named `email.py` and a library stopped working. Why?

### Answer

It hides the standard `email` package. Rename it and delete its `__pycache__`.

**FAQ 6.1:** Should I edit `sys.path` in code?

**Answer:** Avoid it; install your project instead.

## 6.12 Common mistakes, best practices and revision

| Mistake | Do this instead |
|---|---|
| `import file.py` | `import file` |
| `from x import *` | Import names explicitly |
| Files named like libraries | Distinct names |
| Work at import time | Put it in a function |
| Circular imports | Shared module, one direction |

**Revision:** a module is a file, a package a folder; modules load once; `sys.path` decides where to look; use `-m` for package modules.

## 6.13 Where this leads

Chapter 1 covered installing third-party packages, virtual environments and lockfiles.

## References

- [Modules (tutorial)](https://docs.python.org/3/tutorial/modules.html)
- [The import system](https://docs.python.org/3/reference/import.html)
- [PEP 420: namespace packages](https://peps.python.org/pep-0420/)
- [PEP 810: lazy imports](https://peps.python.org/pep-0810/)
- [Packaging guide](https://packaging.python.org/)

PEP 810 was checked today; the other links are standard pages that were not re-read.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Python course code](https://github.com/hiteshchoudhary/python-udemy) by Hitesh Choudhary, with corrections and additions.

</div>
