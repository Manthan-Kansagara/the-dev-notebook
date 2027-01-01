---
title: "Getting Started with Python and Its Environment"
description: "Getting Started with Python and Its Environment: a chapter of the Python handbook."
head: [{"tag":"title","content":"Getting Started with Python and Its Environment | Python notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"1. Getting Started with Python and Its Environment","order":2}
---

<nav class="doc-tabs" aria-label="Python documents" data-pagefind-ignore><a href="/python/handbook/" aria-current="true">Handbook</a><a href="/python/interview/">Interview</a><a href="/python/visual/">Visual guide</a><a href="/python/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python 3.13</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Python_Learning_Handbook.pdf">Handbook PDF</a></p>

**Course files:** `00_python/`, `01_virtual/requirements.txt`, `readme.md`, and the course board

**Outputs checked with:** Python 3.13 on Windows  

**Tool research date:** 2026-12-24

## 1.1 What is Python?

**Concept.** Python is a high-level, general-purpose programming language. You write instructions that read almost like English, and the Python **interpreter** carries them out.

| Feature | Meaning |
|---|---|
| High-level | You do not manage memory by hand |
| Interpreted | You run the source file directly, with no separate build step |
| Dynamically typed | A name can refer to any type, and types are checked while the program runs |
| Strongly typed | `"2" + 2` is an error; Python does not guess what you meant |
| Multi-paradigm | Procedural, object-oriented and functional styles all work |
| Large ecosystem | Packages for almost everything are published on PyPI |

**Use cases.** Backend APIs (FastAPI, Django, Flask), GenAI applications (LLM SDKs, retrieval pipelines, agents), data analysis, automation and web scraping.

**The Zen of Python.** Run `import this` to read Python's design principles. Three to remember: *Explicit is better than implicit*, *Simple is better than complex*, *Readability counts*.

### Why Python? (from the course board)

| Point on the board | What it means in practice |
|---|---|
| Portable (Windows, Mac, Linux) | The same source usually runs everywhere. Paths and some libraries differ, so use `pathlib` for paths |
| Readable | Indentation and plain keywords make code easy to review |
| Productive | Less code for the same job, and no build step while developing |
| Standard library | `json`, `csv`, `logging`, `sqlite3`, `venv`, `asyncio` and more come built in |
| Multi-use | Web APIs, automation, data, AI |

**The trade-off.** Pure Python is slower than compiled languages for heavy CPU work. That is why numeric libraries do the heavy lifting in C, and why web and GenAI services (which mostly wait for databases and model APIs) do well with Python.

**Versions (checked 2026-12-24).** The newest release is Python 3.15.3. Versions 3.15 and 3.14 receive bug fixes; 3.13, 3.12 and 3.11 receive security fixes only. Your default `python` is 3.11.9, supported until October 2027. For a new project, 3.13 or 3.14 is a sensible choice, after checking that your libraries support it.

## 1.2 How Python runs your code

```text
your_file.py  -->  compiler  -->  bytecode  -->  Python Virtual Machine  -->  result
                   (automatic)    (.pyc, cached     (executes it)
                                   in __pycache__)
```

- "Python" is the language. **CPython** is the standard interpreter, the one from python.org.
- "Interpreted" does not mean there is no compiling. CPython compiles to bytecode first, then executes the bytecode.
- `__pycache__/` is generated automatically for **imported** modules. It is safe to delete and should not be committed.
- A **syntax error** stops the file before any line runs. A **runtime error** (such as `NameError`) happens only when execution reaches that line.

## 1.3 Running Python

### Syntax

```bash
python --version                 # check the installed version
python                           # open the interactive prompt (REPL); exit() to leave
python hello.py                  # run a file
python -c "print('hi')"          # run a one-liner
python -m pip --version          # run a module as a program
```

On Windows you can also use the launcher: `py hello.py` or `py -3.11 hello.py`. On macOS and Linux the command is often `python3`.

### Example

```python
# hello.py
name = "Chai"
print("Hello,", name)
print(f"Welcome to the {name} shop")
```

### Explanation

1. `name = "Chai"` creates a text value and gives it the label `name`.
2. `print()` writes to the screen. A comma between values adds a space.
3. `f"..."` is an **f-string**: whatever is inside `{}` is replaced by its value.

### Output

```text
Hello, Chai
Welcome to the Chai shop
```

## 1.4 Basic syntax rules

### Syntax

```python
# This is a comment
price = 20                      # no type declaration, no semicolon

if price > 10:                  # a colon opens a block
    print("premium")            # 4 spaces of indentation form the block
else:
    print("regular")

def total(cups):
    """Return the bill amount. This text is a docstring."""
    return cups * price

print(total(3))
```

### Output

```text
premium
60
```

### Important points

- **Indentation is part of the syntax.** Wrong indentation raises `IndentationError`. Use 4 spaces and do not mix tabs with spaces.
- Names are **case-sensitive**: `Chai` and `chai` are different.
- Names may contain letters, digits and `_`, cannot start with a digit, and cannot be keywords such as `class` or `for`.
- **PEP 8** naming: `snake_case` for variables, functions and files; `PascalCase` for classes; `UPPER_CASE` for constants.
- A function must be **defined before it is called** at the moment the call runs.

### PEP 8: the style guide (from the course board)

PEP 8 is Python's official style guide. The course board highlights three points.

| Board note | Rule | Bad | Good |
|---|---|---|---|
| 4 spaces, never tabs | Indent with 4 spaces | a tab character | 4 spaces |
| `chai`, not `c1` | Names should say what they hold | `c1 = 20` | `chai_price = 20` |
| formatters | Let a tool apply the style | arguing about spaces in review | `ruff format` |

Also remember: at most 79 characters per line in PEP 8 (teams often choose a longer limit; Ruff and Black default to 88), two blank lines around top-level functions and classes, imports at the top grouped as standard library, third-party, then your own code, and no `from module import *`.

## 1.5 Thinking like a programmer (`non_python_code.py`)

**Concept.** Before the syntax, learn the habit: break a task into small, ordered steps with decisions. Making chai is a good model. Each step becomes a function, and each "only if needed" step becomes an `if`.

### Course code

[See the course code: 00_python/non_python_code.py](https://github.com/hiteshchoudhary/python-udemy/blob/main/00_python/non_python_code.py)

### ⚠️ Issues found

This is **pseudocode written with Python syntax** (the folder's point, as the file name suggests). Running it gives:

```text
NameError: name 'kettle_has_water' is not defined
```

1. None of the helper functions are defined.
2. `stie("cup")` is a typo for `stir("cup")`.

The syntax is valid, so Python only complains when it reaches the first missing name.

### Corrected, runnable version

```python
def kettle_has_water():
    return False

def fill_kettle():
    print("Filling the kettle")

def plug_in_kettle():
    print("Plugging in the kettle")

def boil_water():
    print("Boiling water")

def is_cup_clean():
    return True

def wash_cup():
    print("Washing the cup")

def add_to_cup(item):
    print(f"Adding {item}")

def pour(liquid):
    print(f"Pouring {liquid}")

def stir(container):
    print(f"Stirring the {container}")

def serve(drink):
    print(f"Serving {drink}")

def make_chai():
    if not kettle_has_water():
        fill_kettle()
    plug_in_kettle()
    boil_water()
    if not is_cup_clean():
        wash_cup()
    add_to_cup("tea leaves")
    add_to_cup("sugar")
    pour("boiled water")
    stir("cup")
    serve("chai")

make_chai()
```

### Step by step

1. The `def` lines only *store* the functions. Nothing prints yet.
2. `make_chai()` starts the work.
3. `kettle_has_water()` returns `False`, so `not False` is `True` and the kettle is filled.
4. `is_cup_clean()` returns `True`, so washing is skipped.
5. The remaining steps run top to bottom.

### Output

```text
Filling the kettle
Plugging in the kettle
Boiling water
Adding tea leaves
Adding sugar
Pouring boiled water
Stirring the cup
Serving chai
```

**Real-world use.** A backend request has the same shape: validate the input, fetch the user if needed, call the model, save the result, return the response. A GenAI pipeline is another: load documents, split, embed, retrieve, generate.

## 1.6 A first look at classes (`non_python_shop.py`)

This is a preview. Object-oriented programming gets its own chapter.

**Concept.** A **class** is a blueprint. An **object** is one thing built from it. It keeps data (**attributes**) and actions (**methods**) together.

### Syntax

```python
class ClassName:
    def __init__(self, value):
        self.value = value

    def method(self):
        print(self.value)

ClassName("demo").method()
```

### Course code

[See the course code: 00_python/non_python_shop.py](https://github.com/hiteshchoudhary/python-udemy/blob/main/00_python/non_python_shop.py)

### Explanation

1. `class Chai:` declares the blueprint.
2. `__init__` runs automatically when an object is created and sets its starting data.
3. `self` is the object being worked on. Python passes it for you.
4. `Chai(sweetness=3, milk_level=2)` creates an object using **keyword arguments**.
5. `my_chai.add_sugar(3)` calls a method on that object.

### Output

```text
added the sugar
```

### ⚠️ Logic issue

`add_sugar` accepts `amount` but never uses it, so the sweetness does not change. `sip` is defined but never called.

### Improved version

```python
class Chai:
    def __init__(self, sweetness: int, milk_level: int):
        self.sweetness = sweetness
        self.milk_level = milk_level

    def sip(self) -> None:
        print(f"Sipping chai (sweetness {self.sweetness})")

    def add_sugar(self, amount: int) -> None:
        if amount < 0:
            raise ValueError("amount cannot be negative")
        self.sweetness += amount
        print(f"Added {amount} sugar")

my_chai = Chai(sweetness=3, milk_level=2)
my_chai.add_sugar(3)
my_chai.sip()
```

### Output

```text
Added 3 sugar
Sipping chai (sweetness 6)
```

`: int` and `-> None` are **type hints**. Python does not enforce them, but editors use them, and FastAPI and Pydantic rely on them to validate data.

### Object, properties, methods (from the course board)

| Term | Board example | In code |
|---|---|---|
| Object | cup, kettle, chai | `my_chai = Chai(3, 2)` |
| Properties (attributes) | cup colour, chai sweetness | `my_chai.sweetness` |
| Methods (actions) | stir, pour, drink | `my_chai.sip()` |

## 1.7 Organising code: modules and packages

### Concept.

- A **module** is one `.py` file.
- A **package** is a folder of modules, normally marked with an `__init__.py` file.
- `import` lets one module use another.

### Layout from the course board

```text
chai_shop/
    run.py              starts the app
    chai.py             a module
    processing/         a package
    utils/              a package
        __init__.py
```

The board shows `__init__.py` under `utils/`. Add one to `processing/` too. Python 3.3 and later can import a folder without it (a "namespace package"), but adding it makes your intent clear and avoids surprises with tools.

### Syntax

```text
import chai                       use as chai.make()
from chai import make             use as make()
from utils import prices          a module inside a package
import chai as c                  an alias
```

**Example** (three files)

```python
# file: modules_demo/utils/__init__.py
"""Small helpers for the chai shop."""
```

```python
# file: modules_demo/utils/prices.py
def bill(cups, price=20):
    return cups * price
```

```python
# file: modules_demo/run.py
from utils.prices import bill

def main():
    print(f"Total: {bill(3)}")

if __name__ == "__main__":
    main()
```

Run `python run.py` inside `modules_demo`.

```text
Total: 60
```

### Explanation

1. `from utils.prices import bill` finds the package `utils`, then the module `prices`, then the function.
2. `__name__` is `"__main__"` only when the file is run directly, so importing `run.py` does not start the program.
3. When you run a script, Python searches for imports starting in that script's folder.

### Which module may import which?

The course board has a small diagram with "ok" and "not ok" arrows between groups of files. My reading of it (the board has no explanation): two parts of the program may both use a shared helper, but one part should not reach into the other's internals. Please tell me if the instructor meant something else.

```text
orders  --->  utils   <---  billing        ok: both depend on shared code
orders  <-->  billing                      not ok: they depend on each other
```

Two modules that import each other cause a **circular import**, which often fails with `ImportError` or `AttributeError`. Fix it by moving the shared code into a third module.

**Where this is used.** Every backend project is split this way: routes, business logic, database code and configuration each get their own module.

## 1.8 Virtual environments

**Concept.** A virtual environment is a private package folder for one project. Project A can use one version of Flask and Project B another, without conflict.

### The picture on the course board

```text
Without virtual environments          With virtual environments
project A --+                         project A [its own packages]
project B --+--> one shared copy      project B [its own packages]
project C --+    of each package      project C [its own packages]
```

On the left, upgrading a package for one project changes it for all of them. On the right, each project is independent. The course board's conclusion: **always work in a virtual environment**.

### Syntax

```bash
python -m venv .venv                  # create it (once per project)
```

Activate it (every new terminal):

| Shell | Command |
|---|---|
| Windows PowerShell | `.\.venv\Scripts\Activate.ps1` |
| Windows Command Prompt | `.venv\Scripts\activate.bat` |
| Git Bash on Windows | `source .venv/Scripts/activate` |
| macOS / Linux | `source .venv/bin/activate` |

```bash
deactivate                            # leave the environment
```

### Explanation

- `-m venv` runs Python's built-in `venv` module.
- `.venv` is the folder name. `venv` is also common.
- Activation puts the environment's `python` and `pip` first on your `PATH`.

### Check which Python you are using

```python
import sys

print(sys.prefix != sys.base_prefix)   # True inside a virtual environment
```

### Important points

- Never commit the environment folder. Never copy it between computers; recreate it.
- If PowerShell blocks `Activate.ps1`, you can skip activation and call `.\.venv\Scripts\python.exe` directly. Changing the execution policy (`Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`) also works, but it loosens a Windows security setting for your account.
- Alternatives you will meet: `uv` (very fast), Poetry and Conda.

## 1.9 pip and requirements.txt

**Concept.** `pip` installs packages from PyPI. `requirements.txt` lists what a project needs so anyone can recreate the setup.

### Syntax

```bash
python -m pip install requests              # latest version
python -m pip install "requests==2.32.4"    # exact version
python -m pip list                          # show installed packages
python -m pip uninstall requests            # remove
python -m pip freeze > requirements.txt     # record current versions
python -m pip install -r requirements.txt   # install from the file
```

**Course code:** [`01_virtual/requirements.txt`](https://github.com/hiteshchoudhary/python-udemy/blob/main/01_virtual/requirements.txt)

| Package | Purpose | Where you use it later |
|---|---|---|
| `requests` | Send HTTP requests | API calls and web scraping |
| `flask` | Small web framework | URL shortener project |

### ⚠️ Outdated pin

`requests==2.31.0` has published security advisories (CVE-2024-35195 and CVE-2024-47081). Use `requests>=2.32.4` for new work, and check your pins with a tool such as `pip-audit`.

### Version specifiers

| Specifier | Meaning |
|---|---|
| `==3.0.0` | exactly this version |
| `>=3.0` | this version or newer |
| `>=3.0,<4` | any 3.x |
| `~=3.0.0` | 3.0.0 or a later 3.0.x |

**Backend / GenAI example.** A typical FastAPI project:

```bash
python -m venv .venv
# activate it, then:
python -m pip install fastapi "uvicorn[standard]" python-dotenv
python -m pip freeze > requirements.txt
```

```python
# main.py
from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def home():
    return {"message": "Chai API is running"}
```

Run with `uvicorn main:app --reload`, then open `http://127.0.0.1:8000`. The response is `{"message":"Chai API is running"}`. (This needs the packages above, and `--reload` is for development only.)

`python -m pip` is safer than plain `pip`: it guarantees the package goes into the Python you are actually running.

## 1.10 Modern tools: uv, Poetry and others

Learn `venv` and `pip` first (sections 1.8 and 1.9): every other tool builds on the same ideas. The course board puts it as "traditional way: venv" beside **uv**.

### Three words to know

- **Declared dependencies**: what you asked for, such as `fastapi>=0.160`. Stored in `pyproject.toml`, the standard project settings file.
- **Lockfile**: the exact version of every package, including dependencies of dependencies.
- **Sync**: make the environment match the lockfile.

### Comparison (versions checked 2026-12-24)

| Tool | Version | Job | Standing | Learn it? |
|---|---|---|---|---|
| `venv` + `pip` | pip 26.3.1 | Environments and installing | Established standard | Yes, first |
| `uv` | 0.14.0 | Environments, installs, lockfile, Python versions | Widely adopted, still 0.x | Yes, for new projects |
| Poetry | 2.5.3 | Dependencies, lockfile, publishing | Established | When a team already uses it |
| pip-tools | 7.7.0 | Adds pinning to pip workflows | Established | For existing `requirements.txt` projects |
| pipx | 1.22.0 | Installs command-line apps in isolation | Established | Useful, small |
| virtualenv | 21.19.0 | Like `venv`, with more options | Established | Rarely needed |
| `pip lock` | pip 26.3.1 | Writes `pylock.toml` | **Experimental** | Watch it |

| Tool | Advantage | Disadvantage |
|---|---|---|
| venv + pip | Nothing extra to install, works everywhere | `pip freeze` does not separate what you chose from what came with it |
| uv | Very fast, one tool, cross-platform lockfile | Extra install, and behaviour can still change between 0.x releases |
| Poetry | Mature project workflow and publishing | Does not provide Python by default; its own workflow to learn |
| pip-tools | Small step up from pip | Does not manage environments |

### uv

Install on Windows with `winget install --id=astral-sh.uv -e`, or `python -m pip install uv`. uv 0.13.3 is already installed with your Python 3.13; upgrade it with that interpreter: `python -m pip install --upgrade uv`.

```bash
uv init chai-api                 # new project
cd chai-api
uv python pin 3.13               # choose the Python version
uv add fastapi                   # add a dependency
uv add --dev pytest ruff         # development-only tools
uv remove fastapi                # remove one
uv lock                          # write or update uv.lock
uv sync                          # make .venv match the lockfile
uv run python -V                 # run inside the environment
uv sync --locked                 # CI: fail if the lockfile is out of date
uv lock --upgrade-package requests
uv add -r requirements.txt       # move an old project over
uv export --format pylock.toml   # export to the standard format
```

- Commit `pyproject.toml`, `uv.lock` and `.python-version`. Do not edit `uv.lock` by hand, and do not commit `.venv`.
- `uv run` checks the lockfile and environment before running, so you rarely need to activate.
- On uv 0.13.3, `uv init` creates a packaged layout with a `src/` folder, not a single `main.py`. Older tutorials show the latter.
- `--locked` fails if the lockfile is stale. `--frozen` uses the lockfile without checking.

### Poetry

```bash
poetry new chai-api        # or: poetry init, in an existing folder
poetry add requests
poetry lock                # resolve and write poetry.lock
poetry sync                # install exactly what is locked
poetry run python -V
```

### pip-tools

```bash
# requirements.in holds only what you chose, e.g.  requests>=2.32.4
pip-compile requirements.in        # writes a fully pinned requirements.txt
pip-sync requirements.txt          # makes the environment match it
```

### pipx, virtualenv and pip lock

```bash
pipx install ruff                  # a command-line tool, available everywhere
pipx run pycowsay chai             # run once without installing
virtualenv .venv                   # similar to python -m venv .venv
python -m pip lock -e .            # experimental: writes pylock.toml
```

`pylock.toml` is the standard lockfile format (PEP 751). It gives different tools a common file, but project tools such as uv still keep their own lockfile.

**Is the traditional way enough?** For learning and small scripts, yes. For a team service that must install identically on every machine and in CI, use a lockfile; uv is the tool I would pick for a new project.

## 1.11 Code quality, testing and logging

These are covered in depth later; set them up from day one.

| Need | Tool (version) | Notes |
|---|---|---|
| Format and lint | Ruff 0.17.8 | One fast tool for both |
| Type check | mypy 2.5.0, Pyright 1.1.414, ty 1.5.0 | mypy and Pyright are established; ty is newer |
| Test | pytest 9.2.0 | The usual choice; `unittest` is built in |
| Known vulnerabilities | pip-audit 2.10.1 | Run it in CI |
| Logging | `logging` (built in) | Use instead of `print` in services |

```bash
uv add --dev ruff pytest mypy
uv run ruff format          # rewrite layout
uv run ruff check --fix     # find and fix problems
uv run mypy src             # check type hints
uv run pytest               # run tests
uvx pip-audit               # run a tool without adding it to the project
```

### Logging syntax

```python
import logging

logging.basicConfig(level=logging.INFO, format="%(levelname)s %(name)s: %(message)s")
log = logging.getLogger("chai")

log.debug("hidden at INFO level")
log.info("order %s received", 42)
```

The log line goes to the error stream:

```text
INFO chai: order 42 received
```

## 1.12 Project hygiene

A starting `.gitignore`:

```text
.venv/
venv/
__pycache__/
*.pyc
.env
.DS_Store
```

- The course repository's `.gitignore` contains only `venv/`. Add the other lines, especially `.env`, before you store API keys for GenAI work.
- Keep secrets in environment variables, never in code:

```python
import os

api_key = os.getenv("API_KEY")
print("Key loaded" if api_key else "Key missing")
```

**Output** (when the variable is not set)

```text
Key missing
```

## 1.13 Real-world industry implementation

The code below is **illustrative**: I wrote it for these notes. It is not copied from any project.

### A. Basic

```python
def make_chai(cups):
    return f"{cups} cup(s) of chai"

print(make_chai(2))
```

```text
2 cup(s) of chai
```

### B. Practical: validate input and read settings

```python
import os

MAX_CUPS = int(os.getenv("MAX_CUPS", "10"))

def make_chai(cups: int) -> str:
    if not 1 <= cups <= MAX_CUPS:
        raise ValueError(f"cups must be between 1 and {MAX_CUPS}")
    return f"{cups} cup(s) of chai"

try:
    make_chai(99)
except ValueError as error:
    print(error)
```

```text
cups must be between 1 and 10
```

### C. Production style: a structured service

```text
chai-api/
    pyproject.toml          dependencies and tool settings
    uv.lock                 exact versions
    .env                    local secrets, never committed
    .env.example            the variable names, without values
    src/chai_api/
        __init__.py
        config.py           reads settings once
        service.py          business rules, no web code
        api.py              HTTP layer
    tests/
        test_service.py
```

```python
# file: chai-api/src/chai_api/__init__.py
"""Chai ordering service."""
```

```python
# file: chai-api/src/chai_api/config.py
import os
from dataclasses import dataclass
from functools import lru_cache

@dataclass(frozen=True)
class Settings:
    max_cups: int
    llm_api_key: str | None

@lru_cache
def get_settings() -> Settings:
    return Settings(
        max_cups=int(os.getenv("MAX_CUPS", "10")),
        llm_api_key=os.getenv("LLM_API_KEY"),
    )
```

```python
# file: chai-api/src/chai_api/service.py
import logging

from chai_api.config import Settings

log = logging.getLogger(__name__)

class OrderError(Exception):
    """An order that breaks a business rule."""

def place_order(cups: int, settings: Settings) -> str:
    if not 1 <= cups <= settings.max_cups:
        log.warning("rejected order for %s cups", cups)
        raise OrderError(f"cups must be between 1 and {settings.max_cups}")
    log.info("accepted order for %s cups", cups)
    return f"{cups} cup(s) of chai"
```

```python
# file: chai-api/src/chai_api/api.py
from typing import Annotated

from fastapi import Depends, FastAPI, HTTPException

from chai_api.config import Settings, get_settings
from chai_api.service import OrderError, place_order

app = FastAPI()

@app.post("/orders/{cups}")
def create_order(
    cups: int, settings: Annotated[Settings, Depends(get_settings)]
) -> dict[str, str]:
    try:
        return {"order": place_order(cups, settings)}
    except OrderError as error:
        raise HTTPException(status_code=422, detail=str(error)) from error
```

```python
# file: chai-api/tests/test_service.py
import pytest

from chai_api.config import Settings
from chai_api.service import OrderError, place_order

SETTINGS = Settings(max_cups=3, llm_api_key=None)

def test_accepts_a_valid_order():
    assert place_order(2, SETTINGS) == "2 cup(s) of chai"

def test_rejects_too_many_cups():
    with pytest.raises(OrderError):
        place_order(4, SETTINGS)
```

Run the tests with `uv run pytest`. Output:

```text
2 passed
```

The service and its tests were run for these notes. `api.py` was **not run**, because FastAPI is not installed on this machine. To try it: `uv add "fastapi[standard]"`, then `uv run fastapi dev src/chai_api/api.py`.

**pyproject.toml** (normally created by `uv init` and `uv add`)

```text
[project]
name = "chai-api"
version = "0.1.0"
requires-python = ">=3.13"
dependencies = ["fastapi[standard]"]

[dependency-groups]
dev = ["pytest", "ruff"]

[build-system]
requires = ["uv_build>=0.14,<0.15"]
build-backend = "uv_build"
```

### D. Why it is written this way

| Choice | Where | Problem it solves |
|---|---|---|
| `src/` layout | project root | Tests import the installed package, not stray files |
| `Settings` object | `config.py` | No values or secrets hard-coded; easy to replace in tests |
| `@lru_cache` | `config.py` | Settings are built once and reused |
| Service without web code | `service.py` | Testable without a server; reusable by a worker or CLI |
| Own exception class | `service.py` | Business errors stay separate from HTTP status codes |
| `Depends` | `api.py` | FastAPI supplies the settings, and tests can override them |
| Logging, not `print` | `service.py` | Levels and module names help in production |

**How the pieces talk:** request, then `api.py`, then `service.py` (with `Settings`), then a response. Only `api.py` knows about HTTP.

**Beginner to production:** hard-coded values become settings; `print` becomes logging; one file becomes layers; "it works on my machine" becomes a lockfile and tests.

**For real projects,** `pydantic-settings` is the usual way to load and validate settings (Pydantic chapter). **GenAI and RAG** apps follow the same shape: the model key lives in settings, and retrieval and model calls live in the service layer. **Not relevant yet:** database migrations, authentication, caching and task queues; later chapters cover them where they apply.

### Deployment (illustrative, not run)

```text
FROM python:3.13-slim
COPY --from=ghcr.io/astral-sh/uv:0.14.0 /uv /uvx /bin/
WORKDIR /app
COPY . /app
RUN uv sync --locked --no-dev
CMD ["uv", "run", "--no-sync", "fastapi", "run", "src/chai_api/api.py"]
```

Put `.venv` and `.env` in `.dockerignore`. In CI, run `uv sync --locked`, `uv run ruff check`, `uv run ruff format --check` and `uv run pytest`.

### A real open-source project to study

The [FastAPI full-stack template](https://github.com/fastapi/full-stack-fastapi-template) uses uv with a `pyproject.toml` and `uv.lock` at its root. See [its settings module](https://github.com/fastapi/full-stack-fastapi-template/blob/master/backend/app/core/config.py) (a pydantic-settings class that also rejects a default secret outside development) and [its backend Dockerfile](https://github.com/fastapi/full-stack-fastapi-template/blob/master/backend/Dockerfile) (which pins a specific uv version).

## 1.14 Practice questions with solutions

The repository has no exercises for this chapter, so these are **new** ones built on its code.

**Practice question 1.1:** When `non_python_code.py` is run, why does it fail, and at which function call does it stop?

### Solution

`NameError` at `kettle_has_water()`, the first undefined function reached. The `def make_chai` block itself is accepted because the syntax is valid.

**Practice question 1.2:** Write a function `brew(cups)` that prints one line for every cup it brews.

### Solution

```python
def brew(cups):
    for number in range(1, cups + 1):
        print(f"Cup {number} is ready")

brew(2)
```

```text
Cup 1 is ready
Cup 2 is ready
```

`range(1, cups + 1)` stops before its end value, hence the `+ 1`.

**Practice question 1.3:** Add a `describe` method to the `Chai` class that returns a sentence describing the chai.

### Solution

```python
class Chai:
    def __init__(self, sweetness, milk_level):
        self.sweetness = sweetness
        self.milk_level = milk_level

    def describe(self):
        return f"Chai with sweetness {self.sweetness} and milk {self.milk_level}"

print(Chai(3, 2).describe())
```

```text
Chai with sweetness 3 and milk 2
```

Returning the text, rather than printing inside the method, lets a web API or a test reuse it.

**Practice question 1.4:** A teammate has cloned your project onto a Windows computer. Which PowerShell commands set it up so that it runs?

### Solution

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
```

**Practice question 1.5:** What is wrong with the following code, and how do you fix it?

```python
def greet():
print("hi")
```

### Solution

The body is not indented, so Python raises `IndentationError`. Indent `print` by 4 spaces.

## 1.15 Interview preparation and FAQs

### Beginner

**Interview question 1.1:** Is Python a compiled language or an interpreted language?

### Answer

Both steps happen. CPython compiles source to bytecode, and a virtual machine runs that bytecode. **Why it matters:** it explains why a syntax error stops a file before any line runs.

```python
import dis

dis.dis("2 * 3")        # prints the bytecode instructions
```

The output is a list of instructions that varies between Python versions.

**Follow-up question:** What is the `__pycache__` folder?

**Follow-up answer:** It is where CPython saves the compiled bytecode (`.pyc` files) of imported modules, so later runs start faster. It can be deleted safely and should not be committed.

**Interview question 1.2:** Why do Python projects need dependency isolation?

### Answer

Different projects need different versions, and one shared install can hold only one version of a package. Isolation also keeps your system Python clean and makes dependencies visible.

**Follow-up question:** What does activating a virtual environment actually change?

**Follow-up answer:** Mainly the `PATH`, so that `python` and `pip` refer to the environment's copies.

**Interview question 1.3:** Two projects on one computer need different versions of the same package. What happens, and how do you solve it?

### Answer

In one shared environment, installing the second version replaces the first and may break that project. With one environment each, both work.

**Follow-up question:** Can one environment hold both versions?

**Follow-up answer:** Not normally.

**Interview question 1.4:** What is the difference between a module and a package in Python?

### Answer

A module is a file; a package is a folder of modules.

**Follow-up question:** Is `__init__.py` required?

**Follow-up answer:** Not since 3.3, but it is recommended.

**Interview question 1.5:** What does the line `if __name__ == "__main__":` do, and why is it used?

### Answer

The block runs only when the file is executed, not when it is imported. **Why:** `__name__` holds the module's name when imported.

```python
print(__name__)
```

```text
__main__
```

**Follow-up question:** What does it print when imported from `chai.py`?

**Follow-up answer:** `chai`.

**Interview question 1.6:** What is the difference between `venv` and `uv`?

### Answer

`venv` is a built-in module that only creates environments; you use `pip` to install. `uv` is a separate, much faster tool that creates environments, installs, locks versions and can download Python. Both produce a virtual environment.

**Follow-up question:** When would you still use `venv`?

**Follow-up answer:** When you cannot install extra tools.

### Intermediate

**Interview question 1.7:** What is the difference between a `requirements.txt` file and a `uv.lock` file?

### Answer

| | `requirements.txt` | `uv.lock` |
|---|---|---|
| Written by | you, or `pip freeze` | uv |
| Exact versions | only if pinned | always |
| All platforms in one file | not from `pip freeze` | yes |
| Direct and indirect dependencies | mixed together | relationships recorded |

**Follow-up question:** Should the lockfile be committed?

**Follow-up answer:** Yes.

**Interview question 1.8:** How do you make sure that development, CI and production use the same environment?

### Answer

Pin the Python version, commit a lockfile, install from it in CI and production (`uv sync --locked`), and pin the base image and tool versions. **Why:** a range such as `>=3` can resolve differently next month.

**Follow-up question:** How do you upgrade safely?

**Follow-up answer:** Upgrade one package, run tests, review the lockfile change.

**Interview question 1.9:** What is the difference between the `--locked` and `--frozen` options of `uv sync`?

### Answer

`--locked` fails if the lockfile no longer matches the project. `--frozen` installs from the lockfile without checking.

**Follow-up question:** Which for CI?

**Follow-up answer:** `--locked`, so a stale lockfile is caught.

**Interview question 1.10:** Why is `python -m pip` safer than calling `pip` directly?

### Answer

`pip` may belong to a different interpreter. `-m` guarantees the one you named.

**Follow-up question:** How do you find which Python is running?

**Follow-up answer:** `sys.executable`.

**Interview question 1.11:** Which information belongs in a `pyproject.toml` file?

### Answer

Project name, version, required Python, dependencies, the build system and tool settings. It is a standard file shared by many tools.

**Follow-up question:** Does it replace the lockfile?

**Follow-up answer:** No: it says what is allowed; the lockfile says what is used.

### Advanced

**Interview question 1.12:** How does Python find the module named in an `import` statement?

### Answer

It checks already-loaded modules in `sys.modules`, then built-ins, then the folders in `sys.path` in order.

```python
import sys
import math

print("math" in sys.modules)
```

```text
True
```

**Follow-up question:** Why is naming your file `random.py` risky?

**Follow-up answer:** It can hide the standard module.

**Interview question 1.13:** A module is imported twice by the same program. How many times does its code run?

### Answer

Once per process. Later imports reuse the cached module object.

```python
import json
import json as again

print(json is again)
```

```text
True
```

**Follow-up question:** When would it run twice?

**Follow-up answer:** Run as a script and also imported under its own name.

**Interview question 1.14:** What causes a circular import, and how do you fix one?

### Answer

Module A imports B while B imports A, so one of them is only half loaded when its names are requested. Move the shared code to a third module, or import inside the function that needs it.

**Follow-up question:** Why can `import a` work where `from a import x` fails?

**Follow-up answer:** The name `x` may not exist yet.

### Scenario-based

**Interview question 1.15:** A program works on your laptop but fails on the server. What do you check?

### Answer

Python version, installed package versions against the lockfile, environment variables, the working directory and operating system differences such as file-name case.

**Follow-up question:** How do you prevent it?

**Follow-up answer:** Lockfile, container image, CI.

**Interview question 1.16:** You get `ModuleNotFoundError` immediately after installing the package. Why can this happen, and what do you do?

### Answer

It was probably installed into another interpreter. Compare these, then install with `python -m pip`.

```python
import sys

print(sys.executable)
```

The output is the path of the running interpreter.

**Follow-up question:** What if the install name differs from the import name?

**Follow-up answer:** `beautifulsoup4` is imported as `bs4`.

**Interview question 1.17:** An API key has been committed to a Git repository. What do you do?

### Answer

Revoke and replace the key first, because deleting the file does not remove it from history. Then clean the history if needed, add `.env` to `.gitignore` and add secret scanning.

**Follow-up question:** Where should keys live in production?

**Follow-up answer:** A secret manager or platform environment variables.

### Tricky questions and FAQs

**Interview question 1.18:** What does the following code print, and why?

```python
def greet():
    print("hi")

result = greet()
print(result)
```

### Answer

```text
hi
None
```

**Why:** `print` shows text; without `return`, a function returns `None`.

**Follow-up question:** What is the difference between `print` and `return`?

**Follow-up answer:** `print` shows text on the screen; `return` hands a value back to the caller, which can store or reuse it.

**Interview question 1.19:** Does Python check type hints while the program is running?

### Answer

```python
def double(number: int) -> int:
    return number * 2

print(double("chai"))
```

```text
chaichai
```

No. Use a type checker, or a validation library such as Pydantic.

**Follow-up question:** Why does FastAPI then reject bad input?

**Follow-up answer:** It validates using the hints, through Pydantic.

**FAQ 1.1:** Should I delete and recreate a broken environment?

**Answer:** Yes. It is disposable if your dependency file is correct.

**FAQ 1.2:** Do I need Conda?

**Answer:** Usually not for backend work. It helps when you need non-Python scientific libraries.

**FAQ 1.3:** Can I use `uv` with an existing `requirements.txt`?

**Answer:** Yes: `uv pip install -r requirements.txt`, or `uv add -r requirements.txt` inside a uv project.

## 1.16 Common mistakes and best practices

| Mistake | Do this instead |
|---|---|
| Installing into the system Python | One environment per project |
| Committing `.venv` or `.env` | Add both to `.gitignore` |
| Unpinned dependencies in production | Commit a lockfile |
| Naming your file like a library (`json.py`) | Choose a distinct name |
| Mixing tabs and spaces | 4 spaces, applied by a formatter |
| Names such as `c1` or `x2` | Names that say what they hold |
| Modules that import each other | Move shared code to a third module |
| `print` for diagnostics in services | `logging` |

## 1.17 Quick revision

- Python compiles to bytecode, then runs it on a virtual machine.
- Indentation defines blocks.
- Syntax errors stop the whole file; runtime errors appear when the line runs.
- Break tasks into small functions.
- A class is a blueprint; an object is an instance; `self` is that object.
- One virtual environment per project.
- Record dependencies in `requirements.txt` and keep them updated.
- Never commit `.venv` or `.env`.

## References and research notes

**Research date:** 2026-12-24. Versions change often; check before relying on them.

- [Python downloads and supported versions](https://www.python.org/downloads/)
- [PEP 8](https://peps.python.org/pep-0008/)
- [uv projects](https://docs.astral.sh/uv/guides/projects/) and [uv in Docker](https://docs.astral.sh/uv/guides/integration/docker/)
- [Poetry basic usage](https://python-poetry.org/docs/basic-usage/)
- [pip-tools](https://pip-tools.pypa.io/en/latest/)
- [pipx](https://pipx.pypa.io/stable/)
- [pylock.toml specification](https://packaging.python.org/en/latest/specifications/pylock-toml/) and [pip lock](https://pip.pypa.io/en/stable/cli/pip_lock/)
- [Ruff](https://docs.astral.sh/ruff/) and [ty](https://docs.astral.sh/ty/)
- [FastAPI settings](https://fastapi.tiangolo.com/advanced/settings/)

**How far to trust the commands:** the Python examples were run except where marked. A few uv commands (`init`, `run`, `export`) were tried offline with uv 0.13.3. The other tool commands come from documentation and general knowledge and were not run here.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Python course code](https://github.com/hiteshchoudhary/python-udemy) by Hitesh Choudhary, with corrections and additions.

</div>
