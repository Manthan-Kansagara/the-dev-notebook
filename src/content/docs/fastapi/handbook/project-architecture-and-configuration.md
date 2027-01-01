---
title: "Project Architecture and Configuration"
description: "Project Architecture and Configuration: a chapter of the FastAPI handbook."
head: [{"tag":"title","content":"Project Architecture and Configuration | FastAPI notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"7. Project Architecture and Configuration","order":8}
---

<nav class="doc-tabs" aria-label="FastAPI documents" data-pagefind-ignore><a href="/fastapi/handbook/" aria-current="true">Handbook</a><a href="/fastapi/interview/">Interview</a><a href="/fastapi/visual/">Visual guide</a><a href="/fastapi/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>FastAPI 0.168 and Pydantic 2.14</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/FastAPI_Learning_Handbook.pdf">Handbook PDF</a></p>

> Research date: 24 December 2026. Verified with Python 3.11.9, FastAPI 0.168.4, pydantic-settings 2.16.4, SQLAlchemy 2.1.10. SQLAlchemy itself is taught in chapter 9; here it only fills the database layer.

## 7.1 Learning objectives

- Organise a FastAPI project into packages and routers.
- Separate HTTP, business rules and data access, and know when not to.
- Configure an application from the environment without committing secrets.
- Use an application factory and lifespan.
- Understand imports and working-directory problems.

## 7.2 Concepts

### 7.2.1 Why architecture

Architecture is **where code goes** and **what may depend on what**. It does not make a program work; it keeps it changeable. A single file is correct for a small service. Structure earns its cost when several people change the code, rules are reused, or tests need to replace parts.

### 7.2.2 Modules, packages and routers

A **module** is a `.py` file. A **package** is a folder of modules, marked by `__init__.py`. An **APIRouter** (slides 185 to 188) is a group of routes that is attached to the application.

```python
router = APIRouter(prefix="/products", tags=["products"])   # no trailing slash
app.include_router(router, prefix="/api/v1")
```

> Excerpt of the shop application, which was run by its tests (section 7.5).

A router can carry `prefix`, `tags`, `dependencies` and `responses`, either when created or when included.

### 7.2.3 Layers

```text
HTTP        api/            routes, status codes, request and response models
Business    services/       rules, transaction boundary
Data        repositories/   queries
Storage     models/, db/    tables, engine, sessions
Shared      core/           settings, security helpers
```

The rule is **dependencies point downwards**. A service never imports FastAPI; a repository never raises `HTTPException`. Then the same service can be called by a script, a worker or a test.

| Structure | Groups by | Good when |
|---|---|---|
| By layer (above) | Technical role | Small and medium services |
| By feature (`products/`, `orders/`) | Business area | Many areas, several teams |

**Do not add layers for their own sake.** A repository whose methods only rename `session.get` adds reading cost. Start with routers, schemas, models and dependencies; add services when rules appear.

### 7.2.4 Configuration

**Configuration** is what differs between your laptop, test and production: database address, keys, switches. Keep it out of the code and read it from **environment variables**. **pydantic-settings** validates them into a typed object.

| Source | Priority |
|---|---|
| Values passed to `Settings(...)` | Highest |
| Environment variables | |
| `.env` file | |
| Defaults in the class | Lowest |

Verified here: with `SHOP_APP_NAME` set both in the environment and in `.env`, the environment won.

A field **without a default** is required, so a missing secret stops the program at start instead of failing later. Commit `.env.example` with placeholders; never commit `.env`.

```powershell
$Env:SHOP_SECRET_KEY = "a-long-random-value"     # PowerShell
```

> **Not run:** shell command for your own machine.

```bash
export SHOP_SECRET_KEY="a-long-random-value"     # Linux, macOS
python -c "import secrets; print(secrets.token_urlsafe(48))"   # make one
```

> **Not run:** shell commands for your own machine.

### 7.2.5 Lifespan and the application factory

**Lifespan** is code that runs once at startup and once at shutdown (engine, clients, models). It replaces the older `on_event` hooks.

An **application factory** is a function that builds the app from settings. Tests can then build a fresh app with a temporary database, without overriding globals.

```bash
uvicorn app.main:create_app --factory
```

> **Not run:** needs a running server.

## 7.3 Syntax and basic examples

*Production-oriented example* · Executed and verified

```python title="shop/app/core/config.py"
from functools import lru_cache

from pydantic import SecretStr
from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_prefix="SHOP_",
                                      extra="ignore")

    app_name: str = "Shop"
    database_url: str = "sqlite:///./shop.db"
    secret_key: SecretStr                      # no default: must be provided
    debug: bool = False

@lru_cache
def get_settings() -> Settings:
    return Settings()
```

### Real requests sent to this file by the tests with TestClient (24 December 2026)

```text
POST /api/v1/products  ->  201
    {"name":"Pen","stock":3,"id":1}
GET /api/v1/products/1  ->  200
    {"name":"Pen","stock":3,"id":1}
POST /api/v1/products  ->  409
    {"detail":"Product already exists"}
GET /api/v1/products/99  ->  404
    {"detail":"Product not found"}
GET /healthy  ->  200
    {"status":"Healthy"}
```

| Line | Meaning |
|---|---|
| `env_prefix="SHOP_"` | `secret_key` is read from `SHOP_SECRET_KEY` |
| `env_file=".env"` | Also read a local file (`python-dotenv` comes with pydantic-settings) |
| `SecretStr` | Hidden when printed; `get_secret_value()` reveals it |
| `lru_cache` | Read once; call `get_settings.cache_clear()` in tests that change it |

Starting the app without the key gave: `ValidationError ... secret_key Field required`.

## 7.4 Repository code walkthrough

*Original repository implementation* · `Project 5/TodoApp/main.py`

[See the course code: Project 5/TodoApp/main.py](https://github.com/codingwithroby/fastapi-the-complete-course/blob/main/Project%205/TodoApp/main.py)

> Original repository code, shown for reading; not run on its own. The text of this section says what was verified.

The project is already split into `database.py`, `models.py` and `routers/`, which is a sound start. Line by line: `create_all` creates missing tables at import time; the static folder is mounted; `/` redirects to the page; four routers are included.

| Observation | Effect | Improvement |
|---|---|---|
| `directory="TodoApp/static"` | Works only when started from `Project 5` | Build the path from `Path(__file__).parent` |
| `sqlite:///./todosapp.db` | The file depends on the **current folder** | Put the URL in settings |
| `SECRET_KEY` written in `auth.py` | Anyone with the repository can forge tokens | Settings, and replace the key |
| `create_all` at import | Never changes existing tables; runs during tests | Alembic (chapter 11) |
| `get_db` in four routers | Duplication | One dependency (chapter 6) |
| Queries and rules inside routes | Hard to reuse and test | Services, when rules grow |

**Imports.** `from ..database import ...` is a **relative import** and works only when the file is loaded as part of a package. Running `import main` inside `TodoApp` failed with `ImportError: attempted relative import with no known parent package`. From the folder above, `import TodoApp.main` worked. So start it from `Project 4`:

```bash
uvicorn TodoApp.main:app --reload
```

> **Not run:** needs a running server.

The hard-coded secret is public, because the repository is public. Treat any copy of it as compromised.

**Slide note.** Slide 188 shows a `companyapis` router that is not in the course repository.

## 7.5 Practical implementation: a layered service

*Production-oriented example* · Executed and verified. This is new code, not from the course repository.

```text
shop/
  .env.example
  app/
    main.py              factory, lifespan, error handlers
    core/config.py       settings
    db/session.py        engine and session factory
    models/product.py    table
    schemas/product.py   API models
    repositories/        queries
    services/            rules and commit
    api/                 routes and dependencies
  tests/
```

Every folder under `app` has an `__init__.py`.

### Database session setup

```python title="shop/app/db/session.py"
from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, sessionmaker

class Base(DeclarativeBase):
    pass

def make_session_factory(url: str):
    args = {"check_same_thread": False} if url.startswith("sqlite") else {}
    engine = create_engine(url, connect_args=args, pool_pre_ping=True)
    return engine, sessionmaker(engine, expire_on_commit=False)
```

### Real requests sent to this file by the tests with TestClient (24 December 2026)

```text
POST /api/v1/products  ->  201
    {"name":"Pen","stock":3,"id":1}
GET /api/v1/products/1  ->  200
    {"name":"Pen","stock":3,"id":1}
POST /api/v1/products  ->  409
    {"detail":"Product already exists"}
GET /api/v1/products/99  ->  404
    {"detail":"Product not found"}
GET /healthy  ->  200
    {"status":"Healthy"}
```

### Repository

```python title="shop/app/repositories/products.py"
"""Database access only. No HTTP, no business rules, no commit."""
from sqlalchemy import select
from sqlalchemy.orm import Session

from ..models.product import Product

class ProductRepository:
    def __init__(self, db: Session):
        self.db = db

    def get(self, product_id: int) -> Product | None:
        return self.db.get(Product, product_id)

    def by_name(self, name: str) -> Product | None:
        return self.db.scalar(select(Product).where(Product.name == name))

    def add(self, product: Product) -> Product:
        self.db.add(product)
        return product
```

### Real requests sent to this file by the tests with TestClient (24 December 2026)

```text
POST /api/v1/products  ->  201
    {"name":"Pen","stock":3,"id":1}
GET /api/v1/products/1  ->  200
    {"name":"Pen","stock":3,"id":1}
POST /api/v1/products  ->  409
    {"detail":"Product already exists"}
GET /api/v1/products/99  ->  404
    {"detail":"Product not found"}
GET /healthy  ->  200
    {"status":"Healthy"}
```

### Service

```python title="shop/app/services/products.py"
"""Business rules and the transaction boundary. No HTTP."""
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from ..models.product import Product
from ..repositories.products import ProductRepository

class DuplicateProduct(Exception):
    pass

class ProductNotFound(Exception):
    pass

class ProductService:
    def __init__(self, db: Session):
        self.db = db
        self.products = ProductRepository(db)

    def create(self, name: str, stock: int) -> Product:
        if self.products.by_name(name):
            raise DuplicateProduct(name)
        product = self.products.add(Product(name=name, stock=stock))
        try:
            self.db.commit()
        except IntegrityError:                 # another request won the race
            self.db.rollback()
            raise DuplicateProduct(name)
        return product

    def get(self, product_id: int) -> Product:
        product = self.products.get(product_id)
        if product is None:
            raise ProductNotFound(product_id)
        return product
```

### Real requests sent to this file by the tests with TestClient (24 December 2026)

```text
POST /api/v1/products  ->  201
    {"name":"Pen","stock":3,"id":1}
GET /api/v1/products/1  ->  200
    {"name":"Pen","stock":3,"id":1}
POST /api/v1/products  ->  409
    {"detail":"Product already exists"}
GET /api/v1/products/99  ->  404
    {"detail":"Product not found"}
GET /healthy  ->  200
    {"status":"Healthy"}
```

### Wiring and routes

```python title="shop/app/api/deps.py"
from typing import Annotated

from fastapi import Depends, Request
from sqlalchemy.orm import Session

from ..services.products import ProductService

def get_db(request: Request):
    with request.app.state.session_factory() as db:
        yield db

def get_product_service(db: Annotated[Session, Depends(get_db)]) -> ProductService:
    return ProductService(db)

Products = Annotated[ProductService, Depends(get_product_service)]
```

### Real requests sent to this file by the tests with TestClient (24 December 2026)

```text
POST /api/v1/products  ->  201
    {"name":"Pen","stock":3,"id":1}
GET /api/v1/products/1  ->  200
    {"name":"Pen","stock":3,"id":1}
POST /api/v1/products  ->  409
    {"detail":"Product already exists"}
GET /api/v1/products/99  ->  404
    {"detail":"Product not found"}
GET /healthy  ->  200
    {"status":"Healthy"}
```

```python title="shop/app/api/products.py"
from fastapi import APIRouter

from ..schemas.product import ProductCreate, ProductOut
from .deps import Products

router = APIRouter(prefix="/products", tags=["products"])

@router.post("", status_code=201, response_model=ProductOut)
def create_product(data: ProductCreate, service: Products):
    return service.create(data.name, data.stock)

@router.get("/{product_id}", response_model=ProductOut)
def read_product(product_id: int, service: Products):
    return service.get(product_id)
```

### Real requests sent to this file by the tests with TestClient (24 December 2026)

```text
POST /api/v1/products  ->  201
    {"name":"Pen","stock":3,"id":1}
GET /api/v1/products/1  ->  200
    {"name":"Pen","stock":3,"id":1}
POST /api/v1/products  ->  409
    {"detail":"Product already exists"}
GET /api/v1/products/99  ->  404
    {"detail":"Product not found"}
GET /healthy  ->  200
    {"status":"Healthy"}
```

### Factory

```python title="shop/app/main.py"
"""Application factory: build the app from settings."""
from contextlib import asynccontextmanager

from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse

from .api import products
from .core.config import Settings, get_settings
from .db.session import Base, make_session_factory
from .services.products import DuplicateProduct, ProductNotFound

def create_app(settings: Settings | None = None) -> FastAPI:
    settings = settings or get_settings()

    @asynccontextmanager
    async def lifespan(app: FastAPI):
        engine, app.state.session_factory = make_session_factory(settings.database_url)
        Base.metadata.create_all(engine)       # teaching only; use Alembic (ch. 11)
        yield
        engine.dispose()

    app = FastAPI(title=settings.app_name, debug=settings.debug, lifespan=lifespan)
    app.include_router(products.router, prefix="/api/v1")

    @app.exception_handler(DuplicateProduct)
    def duplicate(request: Request, exc: DuplicateProduct):
        return JSONResponse({"detail": "Product already exists"}, status_code=409)

    @app.exception_handler(ProductNotFound)
    def missing(request: Request, exc: ProductNotFound):
        return JSONResponse({"detail": "Product not found"}, status_code=404)

    @app.get("/healthy")
    def healthy():
        return {"status": "Healthy"}

    return app
```

### Real requests sent to this file by the tests with TestClient (24 December 2026)

```text
POST /api/v1/products  ->  201
    {"name":"Pen","stock":3,"id":1}
GET /api/v1/products/1  ->  200
    {"name":"Pen","stock":3,"id":1}
POST /api/v1/products  ->  409
    {"detail":"Product already exists"}
GET /api/v1/products/99  ->  404
    {"detail":"Product not found"}
GET /healthy  ->  200
    {"status":"Healthy"}
```

### Tests

```python title="shop/tests/test_products.py"
import pytest
from fastapi.testclient import TestClient
from pydantic import ValidationError

from app.core.config import Settings
from app.main import create_app

@pytest.fixture
def client(tmp_path):
    settings = Settings(_env_file=None, secret_key="test-only",
                        database_url=f"sqlite:///{tmp_path / 't.db'}")
    with TestClient(create_app(settings)) as c:
        yield c

def test_create_read_duplicate(client):
    r = client.post("/api/v1/products", json={"name": " Pen ", "stock": 3})
    assert r.status_code == 201 and r.json() == {"name": "Pen", "stock": 3, "id": 1}
    assert client.get("/api/v1/products/1").json()["name"] == "Pen"
    assert client.post("/api/v1/products", json={"name": "Pen"}).status_code == 409
    assert client.get("/api/v1/products/99").status_code == 404
    assert client.get("/healthy").status_code == 200

def test_secret_is_required_and_hidden(monkeypatch):
    monkeypatch.delenv("SHOP_SECRET_KEY", raising=False)
    with pytest.raises(ValidationError):
        Settings(_env_file=None)
    monkeypatch.setenv("SHOP_SECRET_KEY", "s3cret")
    settings = Settings(_env_file=None)
    assert "s3cret" not in repr(settings)
    assert settings.secret_key.get_secret_value() == "s3cret"
```

### Real output (pytest -v, run on 24 December 2026; whole chapter: 2 passed in 0.94s)

```text
tests/test_products.py::test_create_read_duplicate PASSED
tests/test_products.py::test_secret_is_required_and_hidden PASSED
```

Run from the `shop` folder: `python -m pytest tests`. The model and schema files are in the code folder.

| Decision | Reason |
|---|---|
| Service commits | One business operation is one transaction |
| Unique constraint **and** a check | The check gives a friendly error; the constraint wins races |
| Domain exceptions translated in `main.py` | Services stay free of HTTP |
| Engine created in lifespan | Nothing connects at import time |

**Still missing:** migrations, authentication, logging, a production database (chapters 9 to 15).

## 7.6 Internal working

```text
start: create_app() -> read settings -> include routers -> register handlers
       server starts -> lifespan enter: engine, session factory
request: router -> get_db -> get_product_service -> route -> service -> repository
         -> commit -> response model -> session closed
stop:  lifespan exit: engine.dispose()
```

`include_router` copies the router's routes into the application, so add routes to a router **before** including it.

Lifespan runs only when a server, or `with TestClient(app)`, triggers it. Verified: the same request returned **500** with a plain `TestClient` and 404 (correct) inside `with`.

## 7.7 Common mistakes and best practices

| Mistake | Problem | Better |
|---|---|---|
| Circular imports between routers and `main` | Startup `ImportError` | Shared things go in lower modules |
| Running a file inside a package directly | Relative import error | `uvicorn package.module:app` |
| Secrets in code or in Git | Compromise | Environment or secret manager |
| `os.getenv` scattered around | Untyped, unvalidated | One `Settings` class |
| Paths relative to the current folder | Breaks in CI and containers | `Path(__file__)` |
| Work at import time | Slow, surprising tests | Lifespan |
| Layers that only forward calls | Noise | Add them when needed |

## 7.8 Tools and alternatives

| Tool | Solves | Use | Note |
|---|---|---|---|
| pydantic-settings | Typed configuration | `pip install pydantic-settings` | Used here |
| FastAPI CLI | One entry point | `[tool.fastapi] entrypoint = "app.main:app"` in `pyproject.toml` | Needs an `app` object, not a factory |
| Full Stack FastAPI Template | A complete starting project | GitHub `fastapi/full-stack-fastapi-template` | Read it for ideas |
| Cookiecutter or Copier | Project templates | `pipx install copier` | For many similar services |
| Secret managers | Store production secrets | cloud-specific | Chapter 20 |

The last four rows were not run.

## 7.9 Real-world engineering

- **Environments** differ only in configuration; the same build is promoted from test to production.
- **Security.** Rotate leaked keys. Removing a secret from the latest commit does not remove it from history.
- **Operations.** Fail fast on bad configuration; expose a health endpoint.
- **Testing.** Factory plus temporary database gives isolated tests.
- **Ownership.** By-feature packages map to teams.
- **GenAI link.** Put model calls behind a service (`services/llm.py`), with provider, model name, key and timeouts in settings, so providers can be swapped and faked.

## 7.10 Interview questions

### Beginner

**Interview question 7.I1.** What is an APIRouter?

*Answer:* A group of routes attached to the app.

**Interview question 7.I2.** Why should configuration be read from environment variables?

*Answer:* Configuration and secrets stay out of code.

**Interview question 7.I3.** What is the purpose of the \_\_init\_\_.py file?

*Answer:* It marks a regular package.

### Intermediate

**Interview question 7.I4.** What kind of code belongs in a service and not in a route?

*Answer:* Business rules and transactions. *Example:* duplicate-product check.

**Interview question 7.I5.** What is an application factory?

*Answer:* A function returning a configured app.

**Follow-up question to 7.I5.** Why is an application factory useful?

*Answer:* It creates independent application instances, for example one per test.

**Interview question 7.I6.** What is the lifespan function?

*Answer:* Startup and shutdown code.

**Follow-up question to 7.I6.** Does the lifespan function run once per process or once for the whole cluster?

*Answer:* Once per process.

**Interview question 7.I7.** If a setting exists both in the .env file and in the environment, which value wins?

*Answer:* The environment.

### Advanced and scenario

**Interview question 7.I8.** How would you structure a service that has twenty resources?

*Answer:* By feature, with shared `core` and `db`, and clear rules about which feature may import which.

**Interview question 7.I9.** Tests pass on your machine but fail in CI with "directory does not exist". Why?

*Answer:* A path relative to the current folder.

**Interview question 7.I10.** A secret key was pushed to GitHub. What do you do?

*Answer:* Revoke and replace it first, then clean history and check logs.

### Confusing and repository

**Interview question 7.I11.** What is the difference between a repository and a service?

*Answer:* Queries versus rules.

**Interview question 7.I12.** What is the difference between a schema and a model?

*Answer:* API shape versus table shape.

**Interview question 7.I13.** In the course repository, why can you not start TodoApp with "python main.py"?

*Answer:* Relative imports, and there is no code to start a server.

**Interview question 7.I14.** In the course repository, why does create_all not add the phone_number column to an existing table?

*Answer:* It only creates missing tables.

## 7.11 FAQs

**FAQ 7.F1.** Is it compulsory to use the repository pattern?

*Answer:* No.

**FAQ 7.F2.** Where should Pydantic models be placed in the project?

*Answer:* `schemas/`.

**FAQ 7.F3.** Is it safe to use a .env file in production?

*Answer:* It is a file holding secrets; prefer the platform's secret store.

## 7.12 Practice exercises

**Practice question 7.P1 (Basic).** Add an endpoint GET /api/v1/products that returns all products. In which three files do you need to work?

**Practice question 7.P2 (Basic).** Which environment variable sets the database_url setting in the shop application?

**Practice question 7.P3 (Debugging).** A test changes an environment variable, but get_settings() still returns the old value. Why?

**Practice question 7.P4 (Code correction).** Change the StaticFiles mount so that it works whatever the current folder is.

**Practice question 7.P5 (Implementation).** Add a business rule to the shop application: the stock of a product may not exceed 10,000.

**Practice question 7.P6 (Realistic task).** Plan how to move the repository's todos.py into layers without breaking its existing tests.

## 7.13 Solutions

**Solution to practice question 7.P1.** Repository (`select`), service (call it) and route (`response_model=list[ProductOut]`). Add pagination (chapter 5).

**Solution to practice question 7.P2.** `SHOP_DATABASE_URL`.

**Solution to practice question 7.P3.** `lru_cache`. Call `get_settings.cache_clear()`.

**Solution to practice question 7.P4.** `StaticFiles(directory=Path(__file__).parent / "static")`.

**Solution to practice question 7.P5.** A field limit `le=10_000` covers input; a rule that spans operations belongs in the service and a database `CHECK` (chapter 8).

**Solution to practice question 7.P6.** Keep paths and responses identical; move queries first, then rules; run the tests after each step; only then change behaviour.

These solutions were reviewed, not run.

## 7.14 Chapter summary

- Structure to keep code changeable, not to look professional.
- Dependencies point downwards; services do not know HTTP.
- Settings are typed, required where necessary and never committed.
- Factory plus lifespan gives clean startup and tests.

**Syntax to remember:** `APIRouter`, `include_router`, `BaseSettings`, `SettingsConfigDict`, `SecretStr`, `lifespan`, `--factory`.

## 7.15 Verification report

| Item | Status |
|---|---|
| Layered service | 2 tests passed; `/healthy` checked on Uvicorn with `--factory` |
| Settings precedence, missing secret, lifespan in tests | Executed |
| Relative-import failure and package import | Executed on a copy of Project 4 |
| Commands for keys, templates and secret managers; exercise solutions | Not run |

**Slides used:** 185 to 188. **Repository used:** `database.py`, `main.py` and routers of Projects 3 to 5.

## 7.16 References

- [FastAPI: bigger applications](https://fastapi.tiangolo.com/tutorial/bigger-applications/)
- [FastAPI: settings](https://fastapi.tiangolo.com/advanced/settings/)
- [FastAPI: lifespan events](https://fastapi.tiangolo.com/advanced/events/)
- [Python: modules and packages](https://docs.python.org/3/tutorial/modules.html)

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [FastAPI: The Complete Course](https://github.com/codingwithroby/fastapi-the-complete-course) by Eric Roby, with corrections and additions.

</div>
