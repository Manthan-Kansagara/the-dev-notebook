---
title: "Pydantic v2 and Data Validation"
description: "Pydantic v2 and Data Validation: a chapter of the FastAPI handbook."
head: [{"tag":"title","content":"Pydantic v2 and Data Validation | FastAPI notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"4. Pydantic v2 and Data Validation","order":5}
---

<nav class="doc-tabs" aria-label="FastAPI documents" data-pagefind-ignore><a href="/fastapi/handbook/" aria-current="true">Handbook</a><a href="/fastapi/interview/">Interview</a><a href="/fastapi/visual/">Visual guide</a><a href="/fastapi/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>FastAPI 0.168 and Pydantic 2.14</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/FastAPI_Learning_Handbook.pdf">Handbook PDF</a></p>

> Research date: 24 December 2026. Verified with Python 3.11.9, Pydantic 2.14.4, FastAPI 0.168.4.

## 4.1 Learning objectives

- Declare models and understand what validation and coercion do.
- Constrain fields and write field and model validators.
- Serialise models correctly.
- Separate input, update, storage and output models.
- Recognise Pydantic v1 code and convert it.

## 4.2 Concepts

### 4.2.1 Why validate

Data from outside your program cannot be trusted: it may be missing, of the wrong type, far too large, or hostile. **Validation** checks it at the boundary, so the rest of your code can rely on it. **Pydantic** (slides 57 and 58, where it is spelled "Pydantics") builds that check from type hints.

Pydantic **parses**: by default it converts compatible input to the declared type. The result is guaranteed to have the right type; it is not guaranteed that the input already had it.

| Input | Field type | Default (lax) mode | Strict mode |
|---|---|---|---|
| `"7"` | `int` | `7` | error |
| `3.0` | `int` | `3` | error |
| `3.5` | `int` | error | error |
| `"yes"` | `bool` | `True` | error |
| `5` | `str` | error | error |

Strict mode is set per call (`model_validate(data, strict=True)`), per field or in `model_config`.

### 4.2.2 Required, optional and nullable

These are three different ideas. Confusing them caused the `PATCH` bug in chapter 1.

| Declaration | May be omitted | May be `null` |
|---|---|---|
| `name: str` | No | No |
| `name: str = "x"` | Yes | No |
| `name: str \| None` | **No** | Yes |
| `name: str \| None = None` | Yes | Yes |

### 4.2.3 Fields and types

| Tool | Purpose |
|---|---|
| `Field(min_length=, max_length=, gt=, le=, pattern=)` | Constraints |
| `Field(default_factory=list)` | A fresh default for each instance |
| `Field(alias="userName")` | A different name on the wire |
| `Literal["web", "app"]`, `Enum` | A closed set of values |
| `list[Line]`, `dict[str, int]`, nested models | Structures |
| `Decimal`, `datetime`, `UUID`, `EmailStr`, `SecretStr` | Rich types |

Use `Literal` for a few fixed strings used in one place and `Enum` when code refers to the values by name. `EmailStr` needs the `email-validator` package, which `fastapi[standard]` installs.

### 4.2.4 Model configuration

`model_config = ConfigDict(...)` sets behaviour for a whole model.

| Setting | Effect |
|---|---|
| `extra="ignore"` | Default: unknown fields are **silently dropped** |
| `extra="forbid"` | Unknown fields are errors |
| `extra="allow"` | Unknown fields are kept |
| `str_strip_whitespace=True` | Trims strings |
| `from_attributes=True` | Reads attributes of objects, for database rows |
| `frozen=True` | Instances cannot be changed |

### 4.2.5 Validators

| Kind | Runs | Use for |
|---|---|---|
| `@field_validator("x")` (mode `after`, the default) | After type conversion | Rules on one clean value |
| `@field_validator("x", mode="before")` | On raw input | Tidying input before parsing |
| `@model_validator(mode="after")` | On the built model | Rules across fields |
| `@model_validator(mode="before")` | On raw data | Reshaping legacy payloads |

A validator **returns the value** (or the model). It signals failure by raising `ValueError`. Do not use `assert`: it is removed when Python runs with `-O`. Do not query the database inside a validator; that check belongs in the service layer, where it can be part of a transaction.

### 4.2.6 Serialisation

| Call | Result |
|---|---|
| `model_dump()` | A dict of Python objects |
| `model_dump(mode="json")` | A dict of JSON-compatible values |
| `model_dump_json()` | A JSON string |
| `exclude_unset=True` | Only fields the caller sent |
| `exclude_none=True` | Drops `None` values |
| `Model.model_validate(obj)` | Builds from a dict or object |
| `Model.model_json_schema()` | The JSON Schema used in OpenAPI |

A `@computed_field` adds a derived value to the output. A `Decimal` is written to JSON as a string, which preserves precision.

### 4.2.7 Pydantic v1 and v2

FastAPI no longer supports v1. Old tutorials will show these:

| v1 | v2 |
|---|---|
| `.dict()`, `.json()` | `model_dump()`, `model_dump_json()` |
| `parse_obj` | `model_validate` |
| `class Config:` | `model_config = ConfigDict(...)` |
| `@validator`, `@root_validator` | `@field_validator`, `@model_validator` |
| `orm_mode` | `from_attributes` |
| `regex=` | `pattern=` |

Running `@validator` and `.dict()` on 2.14.4 emits `PydanticDeprecatedSince20` warnings. Slide 60 still shows `.dict()`; the course repository correctly uses `model_dump()`.

### 4.2.8 Settings

`pydantic-settings` validates environment variables with the same model syntax. It is covered in chapter 7.

## 4.3 Syntax and basic examples

*Newly created teaching example* · Executed and verified

```python title="level1_basics.py"
from pydantic import BaseModel, ValidationError

class User(BaseModel):
    id: int
    name: str
    active: bool = True
    nickname: str | None = None

user = User(id="7", name="Asha")          # "7" is converted to 7
print(user)
print(user.model_dump())
print(user.model_dump_json(exclude_none=True))

try:
    User(id="seven", nickname=5)
except ValidationError as error:
    for item in error.errors():
        print(item["loc"], item["type"], "-", item["msg"])
```

### Real output (run on 24 December 2026)

```text
id=7 name='Asha' active=True nickname=None
{'id': 7, 'name': 'Asha', 'active': True, 'nickname': None}
{"id":7,"name":"Asha","active":true}
('id',) int_parsing - Input should be a valid integer, unable to parse string as an integer
('name',) missing - Field required
('nickname',) string_type - Input should be a valid string
```

Output:

```text
id=7 name='Asha' active=True nickname=None
{'id': 7, 'name': 'Asha', 'active': True, 'nickname': None}
{"id":7,"name":"Asha","active":true}
('id',) int_parsing - Input should be a valid integer, unable to parse string as an integer
('name',) missing - Field required
('nickname',) string_type - Input should be a valid string
```

All errors are reported together. Each has a `loc`, a stable `type` for programs and a `msg` for people.

## 4.4 Repository code walkthrough

*Original repository implementation* · `Project 2/books2.py` (slides 55, 59, 60)

[See the course code: Project 2/books2.py](https://github.com/codingwithroby/fastapi-the-complete-course/blob/main/Project%202/books2.py)

> Original repository code, shown for reading; not run on its own. The text of this section says what was verified.

| Line | Meaning |
|---|---|
| `id: Optional[int] = Field(..., default=None)` | May be omitted. `int \| None` is the current spelling |
| `title: str = Field(min_length=3)` | Required, at least 3 characters |
| `rating: int = Field(gt=0, lt=6)` | Integers 1 to 5 |
| `published_date: int = Field(gt=1999, lt=2031)` | Actually a **year** |
| `json_schema_extra` | The example shown in `/docs` |

Behaviour confirmed by running the original file:

| Input | Result | Comment |
|---|---|---|
| Extra field `"hack": 1` | 201 | Silently ignored |
| `"rating": 4.0` | 201 | Converted to 4 |
| `"rating": 4.5` | 422 | Not a whole number |
| `"id": 999` on create | 201, stored id is assigned by server | Accepted, then overwritten |
| After `PUT`, stored object type | `BookRequest`, not `Book` | Two types in one list |

**Improvements.** Use separate create and update models without a client `id`; forbid unknown fields; name the field `published_year`; replace the hard-coded `2031`, which will reject valid books later, with a validator that uses the current year.

**Slide corrections.** Slide 59 shows `rating: int = Field(gt=0, lt=5)`, which rejects 5; the repository's `lt=6` is right. Its `id: int` is required, unlike the repository.

In the Todo app, `CreateUserRequest` has **no constraints at all**, so an empty password was accepted (Phase 1 finding), and it lets the client choose `role`.

## 4.5 Practical implementation

### 4.5.1 Level 2: nested data and validators

*Newly created teaching example* · Executed and verified

```python title="level2_validators.py"
from datetime import date
from decimal import Decimal
from typing import Annotated, Literal

from pydantic import (BaseModel, ConfigDict, Field, computed_field,
                      field_validator, model_validator)

Sku = Annotated[str, Field(pattern=r"^[A-Z]{3}-\d{3}$")]

class Line(BaseModel):
    sku: Sku
    quantity: int = Field(ge=1, le=99)
    unit_price: Decimal = Field(gt=0, max_digits=8, decimal_places=2)

class Booking(BaseModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)

    customer: str = Field(min_length=2)
    channel: Literal["web", "app"] = "web"
    start: date
    end: date
    lines: list[Line] = Field(min_length=1)

    @field_validator("customer")
    @classmethod
    def title_case(cls, value: str) -> str:
        return value.title()

    @model_validator(mode="after")
    def check_dates(self):
        if self.end < self.start:
            raise ValueError("end must not be before start")
        return self

    @computed_field
    @property
    def total(self) -> Decimal:
        return sum(line.unit_price * line.quantity for line in self.lines)
```

> No output of its own: this file is used by other files in this chapter and is exercised by their tests.

`Sku` is a reusable constrained type. The `after` model validator sees real `date` objects, so comparing them is safe. `total` is exact: `0.10 × 3` is `0.30` with `Decimal`, which binary floating point cannot represent exactly.

### 4.5.2 Level 3: separate models

*Production-oriented example* · Executed and verified

```python title="level3_user_api.py"
"""Separate input, update, storage and output models."""
from datetime import datetime, timezone

from fastapi import FastAPI, HTTPException
from pydantic import (BaseModel, ConfigDict, EmailStr, Field, SecretStr,
                      field_validator)

class Base(BaseModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)

class UserCreate(Base):
    username: str = Field(min_length=3, max_length=30, pattern=r"^[a-z0-9_]+$")
    email: EmailStr
    password: SecretStr = Field(min_length=12, max_length=128)
    # no "role": the client must not choose it

    @field_validator("email")
    @classmethod
    def lower_email(cls, value: str) -> str:
        return value.lower()

class UserUpdate(Base):
    email: EmailStr | None = None

class UserOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    username: str
    email: EmailStr
    role: str
    created_at: datetime

class UserRecord:                      # stands in for a database row
    def __init__(self, id, username, email, password_hash):
        self.id, self.username, self.email = id, username, email
        self.password_hash, self.role = password_hash, "user"
        self.created_at = datetime.now(timezone.utc)

users: dict[int, UserRecord] = {}
app = FastAPI()

def fake_hash(password: str) -> str:
    return "hashed:" + str(len(password))      # real hashing: chapter 12

@app.post("/users", status_code=201, response_model=UserOut)
def create_user(data: UserCreate):
    if any(u.username == data.username for u in users.values()):
        raise HTTPException(409, "Username already taken")
    record = UserRecord(len(users) + 1, data.username, data.email,
                        fake_hash(data.password.get_secret_value()))
    users[record.id] = record
    return record

@app.patch("/users/{user_id}", response_model=UserOut)
def update_user(user_id: int, data: UserUpdate):
    if user_id not in users:
        raise HTTPException(404, "User not found")
    for name, value in data.model_dump(exclude_unset=True, exclude_none=True).items():
        setattr(users[user_id], name, value)
    return users[user_id]
```

### Real requests sent to this file by the tests with TestClient (24 December 2026)

```text
POST /users  ->  201
    {"id":1,"username":"asha","email":"asha@example.com","role":"user","created_at":"2026-12-24T05:49:26.819629Z"}
POST /users  ->  409
    {"detail":"Username already taken"}
POST /users  ->  422
    {"detail":[{"type":"extra_forbidden","loc":["body","role"],"msg":"Extra inputs are not permitted","input":"admin"}]}
PATCH /users/1  ->  200
    {"id":1,"username":"asha","email":"asha@example.com","role":"user","created_at":"2026-12-24T05:49:26.819629Z"}
```

| Model | Direction | Why separate |
|---|---|---|
| `UserCreate` | In | Has a password, has no `role` |
| `UserUpdate` | In, partial | Everything optional |
| `UserRecord` | Storage | Holds the hash |
| `UserOut` | Out | Cannot leak the hash |

The fake hash is **not** hashing. Uniqueness here is checked in memory; a database constraint must enforce it (chapter 8). The username is validated in lowercase, so case variants cannot create duplicates.

### 4.5.3 A leak to know about

A rejected value is included in the error. Posting a 7-character password to the Level 3 app returned:

```json
{"detail":[{"type":"too_short","loc":["body","password"],
  "msg":"Value should have at least 12 items after validation, not 7",
  "input":"Secret9","ctx":{"field_type":"Value","min_length":12,"actual_length":7}}]}
```

`SecretStr` hides the value in `repr` and dumps, **not** in this error. The password goes back to the caller and into any log or monitoring tool that records response bodies. Chapter 5 removes `input` from error responses.

## 4.6 Inside Pydantic and FastAPI

When a class is created, Pydantic turns the annotations into a schema and compiles it into a validator in **pydantic-core**, written in Rust. Per request FastAPI reads the JSON, runs that validator, and only then calls your function with a model instance.

```text
JSON -> before model validators -> per field: before validators
     -> type conversion and constraints -> field after validators
     -> model after validators -> your function
```

The same schema produces the JSON Schema in `/openapi.json`, so documentation and validation cannot drift apart. A custom validator's rule does **not** appear in the schema; describe it in the field's `description`.

## 4.7 Common mistakes and best practices

| Mistake | Problem | Better |
|---|---|---|
| One model for input, storage and output | Leaks and over-posting | Separate models |
| Client sets `role`, `owner_id`, `price` | Privilege and fraud bugs | Server sets them |
| Default `extra="ignore"` on write requests | Typos pass silently | `extra="forbid"` |
| `float` for money | Rounding errors | `Decimal` or integer cents |
| No `max_length` | Huge payloads | Bound everything |
| Validator returns nothing | Field becomes `None` | Return the value |
| `model_dump()` for partial update | Overwrites with defaults | `exclude_unset=True` |
| Very complex regular expressions | Slow on hostile input | Keep patterns simple |

## 4.8 Tools and alternatives

| Tool | What it is | Install | Compare | Learn it? |
|---|---|---|---|---|
| dataclasses | Standard-library data classes | built in | No validation | Yes, for internal data |
| TypedDict | Typed dictionaries | built in | Static checking only | Useful |
| attrs | Class building library | `pip install attrs` | Validation is opt-in | Optional |
| marshmallow | Schema serialisation | `pip install marshmallow` | Common with Flask | Know it exists |
| msgspec | Very fast validation and serialisation | `pip install msgspec` | Not FastAPI's native model | Optional |
| pydantic-settings | Typed configuration | `pip install pydantic-settings` | Chapter 7 | Yes |

The install commands for alternatives were not run.

## 4.9 Real-world engineering

- **Placement.** Request and response models live in `schemas`, separate from database models.
- **Compatibility.** Adding a required request field breaks clients. Add it as optional first.
- **Security.** Validation is not authorisation and not output encoding. A valid string may still be an attack if placed into SQL or HTML.
- **Debugging.** Read `loc` and `type`. Reproduce with `Model.model_validate(payload)` in a shell.
- **Testing.** Test models directly: fast, no server needed.
- **GenAI link.** Pydantic models describe the **structured output** you expect from an LLM, and validate tool-call arguments before an agent runs a tool. Treat model output as untrusted input.

## 4.10 Interview questions

### Beginner

**Interview question 4.I1.** What is Pydantic?

*Answer:* A library that validates and serialises data using type hints.

**Follow-up question to 4.I1.** Why does FastAPI use Pydantic?

*Answer:* To get parsing, error messages and documentation from a single declaration.

**Interview question 4.I2.** What is the difference between a required field and a nullable field?

*Answer:* Required means it must be present; nullable means `null` is allowed. See the table in section 4.2.2.

**Interview question 4.I3.** What does the model_dump method do?

*Answer:* Returns the model as a dict.

### Intermediate

**Interview question 4.I4.** What is the difference between a field validator and a model validator?

*Answer:* One value versus rules across values. *Example:* `check_dates`.

**Interview question 4.I5.** What is type coercion in Pydantic, and when can it cause problems?

*Answer:* Converting compatible input, such as `"7"` to `7`. It can hide client bugs; use strict mode where exactness matters.

**Interview question 4.I6.** Why should request models and response models be separate?

*Answer:* To control what clients can set and see.

**Follow-up question to 4.I6.** Which attack do separate request models prevent?

*Answer:* Mass assignment, also called over-posting.

**Interview question 4.I7.** How do you implement a partial update with Pydantic?

*Answer:* Optional fields and `model_dump(exclude_unset=True)`.

**Follow-up question to 4.I7.** How should an explicit null in a partial update be treated?

*Answer:* Decide deliberately whether it means "clear this field" or is rejected.

### Advanced

**Interview question 4.I8.** What is the difference between a "before" validator and an "after" validator?

*Answer:* Before receives raw, possibly any type; after receives the converted value and is type-safe.

**Interview question 4.I9.** How do you build a Pydantic model from an ORM object?

*Answer:* `from_attributes=True`.

**Follow-up question to 4.I9.** What can go wrong when a Pydantic model reads an ORM object?

*Answer:* Accessing a lazy relationship during validation triggers extra queries, or fails with an async session.

**Interview question 4.I10.** What changed in Pydantic version 2?

*Answer:* A Rust core, new method names, new validator decorators (the table in section 4.2.7).

### Scenario and confusing

**Interview question 4.I11.** Users managed to change their own role through a profile update endpoint. How can this happen?

*Answer:* The input model included `role`, or raw request data was assigned to the record.

**Interview question 4.I12.** Why can a price computed as 0.1 + 0.2 be wrong, and what type should you use for money?

*Answer:* Floating point. Use `Decimal`.

**Interview question 4.I13.** Does declaring a password as SecretStr stop it from appearing anywhere?

*Answer:* No. See section 4.5.3.

**Interview question 4.I14.** In the course repository, what would Optional[int] without a default value mean for a request field?

*Answer:* Required but nullable. `BookRequest` gives a default, so it is optional.

## 4.11 FAQs

**FAQ 4.F1.** Why was the string "3" accepted for an integer field?

*Answer:* Lax mode.

**FAQ 4.F2.** Why is an extra field that the client sent missing from my model?

*Answer:* It was ignored; set `extra="forbid"`.

**FAQ 4.F3.** Can Pydantic models be used outside FastAPI?

*Answer:* Yes, Pydantic is independent.

**FAQ 4.F4.** Should database models be Pydantic models?

*Answer:* Not necessarily. SQLModel combines them (chapter 9).

## 4.12 Practice exercises

**Practice question 4.P1 (Basic).** Declare a Pydantic model Product with a name of 2 to 80 characters and a positive price.

**Practice question 4.P2 (Basic).** Which of the four field declarations in section 4.2.2 means "the field is optional but can never be null"?

**Practice question 4.P3 (Debugging).** A field_validator strips surrounding spaces from a string, but the field becomes None afterwards. Why?

**Practice question 4.P4 (Code correction).** Convert the version 1 configuration class Config: orm_mode = True to Pydantic version 2.

**Practice question 4.P5 (Implementation).** Write a password change model that requires the new password to be typed twice identically and to differ from the old one.

**Practice question 4.P6 (Realistic task).** Change the repository's BookRequest model so that it rejects unknown fields and publication years in the future.

## 4.13 Solutions

**Solution to practice question 4.P1.** `name: str = Field(min_length=2, max_length=80)` and `price: Decimal = Field(gt=0)`.

**Solution to practice question 4.P2.** `name: str = "default"`; or `str | None = None` with a validator rejecting `None`, as in chapter 1.

**Solution to practice question 4.P3.** The validator forgot to `return`.

**Solution to practice question 4.P4.** `model_config = ConfigDict(from_attributes=True)`.

**Solution to practice question 4.P5.** *Executed and verified*

```python title="solution_password.py"
from pydantic import BaseModel, Field, model_validator

class ChangePassword(BaseModel):
    password: str
    new_password: str = Field(min_length=12)
    confirm: str

    @model_validator(mode="after")
    def rules(self):
        if self.new_password != self.confirm:
            raise ValueError("new passwords do not match")
        if self.new_password == self.password:
            raise ValueError("new password must differ from the old one")
        return self
```

> No output of its own: this file is used by other files in this chapter and is exercised by their tests.

**Solution to practice question 4.P6.** Add `model_config = ConfigDict(extra="forbid")` and a `field_validator` that compares with `date.today().year`. Note that your current example data contains years up to 2030, which such a rule would reject; fix the data too. *Not run.*

### Tests for this chapter

```python title="test_chapter.py"
from decimal import Decimal

import pytest
from fastapi.testclient import TestClient
from pydantic import ValidationError

import level2_validators as v
import level3_user_api as api
import solution_password as sp

GOOD = {"customer": "  asha rao ", "start": "2027-01-01", "end": "2027-01-03",
        "lines": [{"sku": "ABC-001", "quantity": 3, "unit_price": "0.10"}]}
client = TestClient(api.app)

def test_booking():
    b = v.Booking.model_validate(GOOD)
    assert b.customer == "Asha Rao" and b.total == Decimal("0.30")
    assert b.model_dump(mode="json")["total"] == "0.30"

@pytest.mark.parametrize("change", [
    {"end": "2026-12-31"}, {"extra": 1}, {"lines": []}, {"channel": "phone"},
    {"lines": [{"sku": "abc", "quantity": 1, "unit_price": "1"}]}])
def test_booking_rejects(change):
    with pytest.raises(ValidationError):
        v.Booking.model_validate({**GOOD, **change})

def test_strict_mode():
    with pytest.raises(ValidationError):
        v.Line.model_validate(
            {"sku": "ABC-001", "quantity": "3", "unit_price": Decimal("1")}, strict=True)

def test_user_api():
    body = {"username": "asha", "email": "Asha@Example.com", "password": "x" * 12}
    created = client.post("/users", json=body)
    assert created.status_code == 201
    assert set(created.json()) == {"id", "username", "email", "role", "created_at"}
    assert created.json()["email"] == "asha@example.com"
    assert client.post("/users", json=body).status_code == 409
    assert client.post("/users", json={**body, "role": "admin"}).status_code == 422
    assert client.patch("/users/1", json={"email": None}).status_code == 200

def test_change_password():
    with pytest.raises(ValidationError):
        sp.ChangePassword(password="a", new_password="b" * 12, confirm="c" * 12)
```

### Real output (pytest -v, run on 24 December 2026; whole chapter: 9 passed in 0.34s)

```text
test_chapter.py::test_booking PASSED
test_chapter.py::test_booking_rejects[change0] PASSED
test_chapter.py::test_booking_rejects[change1] PASSED
test_chapter.py::test_booking_rejects[change2] PASSED
test_chapter.py::test_booking_rejects[change3] PASSED
test_chapter.py::test_booking_rejects[change4] PASSED
test_chapter.py::test_strict_mode PASSED
test_chapter.py::test_user_api PASSED
test_chapter.py::test_change_password PASSED
```

## 4.14 Chapter summary

- Validate at the boundary; Pydantic converts by default.
- Required and nullable are different.
- Field validators for one value, model validators for relations.
- Separate input, storage and output models.
- Use `Decimal` for money, bound sizes, forbid unknown fields on writes.
- Validation errors echo input: sanitise them.

**Syntax to remember:** `BaseModel`, `Field`, `ConfigDict`, `Annotated`, `field_validator`, `model_validator`, `computed_field`, `model_dump`, `model_validate`.

## 4.15 Verification report

| Item | Status |
|---|---|
| Levels 1 to 3, password solution | Executed; 9 tests passed |
| Behaviour of `books2.py` | Executed against the original file |
| Deprecation warnings, password echo | Executed |
| Coercion table | `"yes"`, `3.0`, `3.5`, `5` checked in lax mode; `"3"` checked in strict mode; other strict cells follow the documented rule |
| Exercise 6 and alternative tools | Not run |
| Pydantic strict-mode documentation page | Not read |

**Slides used:** 57 to 60. **Repository used:** `Project 2/books2.py`, `routers/auth.py`.

## 4.16 References

- [Pydantic: models](https://pydantic.dev/docs/validation/latest/concepts/models/)
- [Pydantic: validators](https://pydantic.dev/docs/validation/latest/concepts/validators/)
- [FastAPI: response model](https://fastapi.tiangolo.com/tutorial/response-model/)
- [pydantic-settings via FastAPI](https://fastapi.tiangolo.com/advanced/settings/)

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [FastAPI: The Complete Course](https://github.com/codingwithroby/fastapi-the-complete-course) by Eric Roby, with corrections and additions.

</div>
