---
title: "Pydantic"
description: "Pydantic: a chapter of the Python handbook."
head: [{"tag":"title","content":"Pydantic | Python notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"14. Pydantic","order":15}
---

<nav class="doc-tabs" aria-label="Python documents" data-pagefind-ignore><a href="/python/handbook/" aria-current="true">Handbook</a><a href="/python/interview/">Interview</a><a href="/python/visual/">Visual guide</a><a href="/python/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python 3.13</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Python_Learning_Handbook.pdf">Handbook PDF</a></p>

**Course files:** `14_pydantic/` (11 files), and the course board

**Outputs checked with:** Python 3.13 and Pydantic 2.14.1 on Windows

**Research date:** 2026-12-24 (latest Pydantic then: 2.14.4)

## 14.1 What Pydantic is for

**Concept.** Python does not check type hints. **Pydantic** does: it validates data and converts it to the declared types. The course board lists **data validation** (parsing, API development, configuration, serialisation) and **settings management**.

```bash
uv add pydantic            # or: pip install pydantic
```

**Board rules:** import `BaseModel`; always use type annotations; set sensible defaults; create the model by unpacking a dictionary; validation is automatic.

### Board conversions

```python
from pydantic import BaseModel

class M(BaseModel):
    a: int
    b: bool
    c: float

print(M(a="123", b="true", c=123))
```

```text
a=123 b=True c=123.0
```

This is **lax mode**. `ConfigDict(strict=True)` turns most conversion off.

## 14.2 A first model

**Course code:** [`14_pydantic/01_basics/first_model.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/14_pydantic/01_basics/first_model.py)

### Output

```text
pydantic_core._pydantic_core.ValidationError: 1 validation error for User
id
  Input should be a valid integer, unable to parse string as an integer [type=int_parsing, input_value='101a', input_type=str]
```

**Explanation.** The error is **intended**: `"101a"` is not an integer. `User(**data)` unpacks the dictionary into keyword arguments.

### Handling the error

```python
from pydantic import BaseModel, ValidationError

class User(BaseModel):
    id: int
    name: str

try:
    User.model_validate({"id": "101a"})
except ValidationError as error:
    for item in error.errors():
        print(item["loc"], item["type"])
```

```text
('id',) int_parsing
('name',) missing
```

All problems are reported together.

## 14.3 Defaults and required fields

**Course code:** [`14_pydantic/01_basics/product_model.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/14_pydantic/01_basics/product_model.py)

### Output

```text
pydantic_core._pydantic_core.ValidationError: 2 validation errors for Product
id
  Field required [type=missing, input_value={'name': 'keyboard'}, input_type=dict]
price
  Field required [type=missing, input_value={'name': 'keyboard'}, input_type=dict]
```

**Explanation.** `in_stock` has a default. `product_three` fails on purpose: `id` and `price` are required.

## 14.4 Lists, dictionaries and optional fields

The course board: `List[str]`, `Dict[str, int]`, `Optional[str]`. Modern spelling: `list[str]`, `dict[str, int]`, `str | None`.

**Course code:** [`14_pydantic/01_basics/field_example.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/14_pydantic/01_basics/field_example.py)

### Output

```text
(no output)
```

**Notes.** `items` uses "Laptop" but `quantities` uses "laptop": Pydantic checks types, not that keys match. `BlogPost` is never used.

**Important:** `Optional[str]` means "may be `None`". It is **optional to supply** only if it has a default.

## 14.5 Constraints with `Field`

Board list: `min_length`, `max_length`, `ge`, `gt`, `le`, `lt`, `regex`.

**Course code:** [`14_pydantic/01_basics/employee_model.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/14_pydantic/01_basics/employee_model.py)

### Output

```text
pydantic.errors.PydanticUserError: `regex` is removed. use `pattern` instead
```

**⚠️ Issue.** The file cannot even be imported: **`regex` was removed in Pydantic 2**; use `pattern`. Also, `r''` checks nothing, and `examples` should be a list. The board's `regex` should be updated too.

### Corrected version

```python
from pydantic import BaseModel, Field, ValidationError

class Employee(BaseModel):
    name: str = Field(min_length=3, max_length=50, examples=["Hitesh Choudhary"])
    salary: float = Field(ge=10000)
    phone: str = Field(pattern=r"^\d{10}$")

print(Employee(name="Asha", salary=50000, phone="5550100199"))
try:
    Employee(name="Al", salary=5, phone="12")
except ValidationError as error:
    print(error.error_count(), "errors")
```

```text
name='Asha' salary=50000.0 phone='5550100199'
3 errors
```

For email addresses use `EmailStr` (install `pydantic[email]`) rather than your own pattern.

## 14.6 Field validators

**Course code:** [`14_pydantic/01_basics/field_validation.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/14_pydantic/01_basics/field_validation.py)

### Output

```text
(no output)
```

**Explanation.** A **field validator** checks one value; a **model validator** checks values together. The file only defines classes.

**⚠️ Deprecation.** Writing an `after` model validator as `def f(cls, values)` is deprecated since Pydantic 2.12. Use an instance method:

```python
from typing import Self

from pydantic import BaseModel, ValidationError, model_validator

class SignupData(BaseModel):
    password: str
    confirm_password: str

    @model_validator(mode="after")
    def passwords_match(self) -> Self:
        if self.password != self.confirm_password:
            raise ValueError("passwords do not match")
        return self

try:
    SignupData(password="a", confirm_password="b")
except ValidationError as error:
    print(error.errors()[0]["msg"])
```

```text
Value error, passwords do not match
```

**Course code:** [`14_pydantic/01_basics/advance_validators.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/14_pydantic/01_basics/advance_validators.py)

### Output

```text
(no output)
```

**⚠️ Issue.** `Product.price` is declared `str`, but `parse_price` returns a `float`, so **every** `"$4.44"` is rejected. The same deprecation applies to `DateRange`.

### Corrected version

```python
from decimal import Decimal

from pydantic import BaseModel, field_validator

class Product(BaseModel):
    price: Decimal

    @field_validator("price", mode="before")
    @classmethod
    def strip_symbol(cls, value):
        return value.removeprefix("$") if isinstance(value, str) else value

print(Product(price="$4.44"))
```

```text
price=Decimal('4.44')
```

`before` runs on the raw input; `after` (the default) runs on the converted value. A validator must **return** the value.

## 14.7 Computed fields

**Course code:** [`14_pydantic/01_basics/computed_property.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/14_pydantic/01_basics/computed_property.py)

### Output

```text
300.0
{'user_id': 123, 'room_id': 456, 'nights': 3, 'rate_per_night': 100.0, 'total_amount': 300.0}
```

**Explanation.** `@computed_field` makes a property appear in `model_dump`. `...` in `Field(..., ge=1)` means required.

## 14.8 Nested models

**Course code:** [`14_pydantic/01_basics/nested_model.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/14_pydantic/01_basics/nested_model.py)

### Output

```text
id=1 name='Hitesh' address=Address(street='321 something', city='Paris', postal_code='20002')
```

**Explanation.** A model can be a field type. You may pass an object or a dictionary.

**Course code:** [`14_pydantic/01_basics/advance_nested_model.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/14_pydantic/01_basics/advance_nested_model.py)

**Explanation.** It shows optional nesting, a **union** of content types and deep nesting. It only defines classes, so there is no output.

**⚠️ Issues.** `Address` is defined twice, so the second replaces the first name. `TextConent` should be `TextContent`.

**Better unions use a discriminator**, so Pydantic knows which class to build:

```python
from typing import Annotated, Literal

from pydantic import BaseModel, Field

class Text(BaseModel):
    type: Literal["text"]
    content: str

class Image(BaseModel):
    type: Literal["image"]
    url: str

class Article(BaseModel):
    sections: list[Annotated[Text | Image, Field(discriminator="type")]]

article = Article(sections=[{"type": "image", "url": "a.png"}])
print(type(article.sections[0]).__name__)
```

```text
Image
```

### Self-referencing models

**Course code:** [`14_pydantic/01_basics/self_reference.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/14_pydantic/01_basics/self_reference.py)

**Explanation.** A comment contains comments. The name is quoted because the class does not exist yet; `model_rebuild()` resolves it.

### Board best practices

| Organisation | Performance | Modelling |
|---|---|---|
| Define leaf models first | Keep nesting shallow | Mirror the domain |
| Build upward | Paginate large lists | Use `Optional` where right |
| Clear names | Take care with circular references | Unions for variants |
| Group in modules | Compute expensive values only when needed | Model validators for cross-field rules |

## 14.9 Serialisation

The course board: a model becomes a Python dictionary or a JSON string (it also lists XML, which Pydantic does not produce).

**Course code:** [`14_pydantic/02_serialization/serial.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/14_pydantic/02_serialization/serial.py)

### Output

```text
id=1 name='Hitesh' email='h@hitesh.ai' is_active=False createdAt=datetime.datetime(2024, 3, 15, 14, 30) address=Address(street='Something', city='Jaipur', zip_code='009988') tags=['premium', 'subscriber']
==============================
{'id': 1, 'name': 'Hitesh', 'email': 'h@hitesh.ai', 'is_active': False, 'createdAt': datetime.datetime(2024, 3, 15, 14, 30), 'address': {'street': 'Something', 'city': 'Jaipur', 'zip_code': '009988'}, 'tags': ['premium', 'subscriber']}
==============================
{"id":1,"name":"Hitesh","email":"h@hitesh.ai","is_active":false,"createdAt":"15-03-2024 14:30:00","address":{"street":"Something","city":"Jaipur","zip_code":"009988"},"tags":["premium","subscriber"]}
```

**Explanation.** `model_dump()` gives a dictionary with real `datetime` objects; `model_dump_json()` gives a JSON string, formatted by `json_encoders`.

**⚠️** `json_encoders` is **deprecated**. Use `field_serializer`:

```python
from datetime import datetime

from pydantic import BaseModel, field_serializer

class Event(BaseModel):
    created_at: datetime

    @field_serializer("created_at", when_used="json")
    def format_date(self, value: datetime) -> str:
        return value.strftime("%d-%m-%Y %H:%M:%S")

event = Event(created_at=datetime(2024, 3, 15, 14, 30))
print(event.model_dump_json())
print(Event.model_validate({"created_at": "2024-03-15T14:30:00"}).model_dump())
```

```text
{"created_at":"15-03-2024 14:30:00"}
{'created_at': datetime.datetime(2024, 3, 15, 14, 30)}
```

Without a serialiser the JSON uses ISO format, `2024-03-15T14:30:00`, which the course board notes. Prefer ISO for APIs.

## 14.10 Settings management

The board lists it, but the folder has no file. Settings come from environment variables, through the separate `pydantic-settings` package. **Not run** (not installed here):

```python
from pydantic import SecretStr
from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env")

    database_url: str          # required: DATABASE_URL
    api_key: SecretStr         # hidden when printed
    debug: bool = False

settings = Settings()
```

Add `.env` to `.gitignore`; yours lists only `venv/`.

## 14.11 Modern tools and alternatives

| Tool | Use it for |
|---|---|
| Pydantic | untrusted input: APIs, config, model output |
| `dataclass` | internal data you already trust |
| `TypedDict` | typing plain dictionaries, no runtime check |
| msgspec, attrs | alternatives where speed or design matters |

```python
from pydantic import TypeAdapter

print(TypeAdapter(list[int]).validate_json('["1", 2]'))
```

```text
[1, 2]
```

## 14.12 Real-world industry implementation

The code here is **illustrative**, written for these notes.

### A. Basic

```python
from pydantic import BaseModel

class Item(BaseModel):
    name: str
    price: int

print(Item(name="tea", price=20).model_dump())
```

```text
{'name': 'tea', 'price': 20}
```

### B. Practical: reject unknown fields

```python
from pydantic import BaseModel, ConfigDict, ValidationError

class Update(BaseModel):
    model_config = ConfigDict(extra="forbid")
    name: str

try:
    Update(name="x", is_admin=True)
except ValidationError as error:
    print(error.errors()[0]["type"])
```

```text
extra_forbidden
```

By default extra fields are silently ignored.

### C. Production style: separate input and output models, and checked model output

```text
tickets/
    src/tickets/
        schemas.py
        api.py
    tests/test_schemas.py
```

```python
# file: tickets/src/tickets/__init__.py
"""Support tickets."""
```

```python
# file: tickets/src/tickets/schemas.py
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field

class TicketIn(BaseModel):
    model_config = ConfigDict(extra="forbid")
    message: str = Field(min_length=5, max_length=2000)

class Triage(BaseModel):
    """What we ask a language model to return."""
    category: Literal["billing", "bug", "other"]
    urgency: int = Field(ge=1, le=5)

class TicketOut(BaseModel):
    id: int
    category: str
    urgency: int

def parse_triage(raw: str) -> Triage:
    return Triage.model_validate_json(raw)
```

```python
# file: tickets/tests/test_schemas.py
import pytest
from pydantic import ValidationError

from tickets.schemas import TicketIn, parse_triage

def test_parses_model_output():
    assert parse_triage('{"category": "bug", "urgency": 4}').urgency == 4

@pytest.mark.parametrize("raw", ["not json", '{"category": "x", "urgency": 9}'])
def test_rejects_bad_output(raw):
    with pytest.raises(ValidationError):
        parse_triage(raw)

def test_short_message_rejected():
    with pytest.raises(ValidationError):
        TicketIn(message="hi")
```

```python
# file: tickets/src/tickets/api.py
from fastapi import FastAPI

from tickets.schemas import TicketIn, TicketOut

app = FastAPI()

@app.post("/tickets", response_model=TicketOut, status_code=201)
def create(ticket: TicketIn) -> TicketOut:
    return TicketOut(id=1, category="other", urgency=1)
```

The tests were run; `api.py` was **not run**.

### D. Why it is written this way

| Choice | Problem it solves |
|---|---|
| Separate input and output models | Clients cannot set server fields, and secrets are not returned |
| `extra="forbid"` | Typos and injected fields are rejected |
| Validating model output | A language model can return anything |
| `Literal` | Only known categories reach your code |

FastAPI turns a failed input model into a 422 response and builds the API documentation from these classes. `Triage.model_json_schema()` produces the schema that LLM "structured output" features ask for.

**Limits:** validation does not replace authorisation, database constraints or business rules.

**Real project to study:** the [FastAPI full-stack template](https://github.com/fastapi/full-stack-fastapi-template).

## 14.13 Practice, interview questions and FAQs

### Practice

**Practice question 14.1:** Define a `Book` model that has a title and a price greater than zero.

### Solution

```python
from pydantic import BaseModel, Field

class Book(BaseModel):
    title: str
    price: float = Field(gt=0)

print(Book(title="Python", price="299"))
```

```text
title='Python' price=299.0
```

**Practice question 14.2:** Define a model that removes surrounding spaces from every string field.

### Solution

```python
from pydantic import BaseModel, ConfigDict

class Form(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)
    name: str

print(Form(name="  Asha "))
```

```text
name='Asha'
```

### Beginner

**Interview question 14.3:** Why do you need Pydantic when Python already has type hints?

### Answer

Hints alone are not enforced.

**Follow-up question:** What exception on failure?

**Follow-up answer:** `ValidationError`.

**Interview question 14.4:** How do you create a model from a dictionary?

### Answer

`M(**data)` or `M.model_validate(data)`.

### Intermediate

**Interview question 14.5:** What is the difference between a field validator and a model validator?

### Answer

One value versus several.

**Interview question 14.6:** What is the difference between a `before` validator and an `after` validator?

### Answer

Raw input versus converted value.

**Interview question 14.7:** Which important names changed between Pydantic version 1 and version 2?

### Answer

`dict` became `model_dump`, `validator` became `field_validator`, `regex` became `pattern`, `Config` became `model_config`.

### Advanced

**Interview question 14.8:** Why would you use a discriminated union?

### Answer

Faster, clearer errors and no guessing.

**Interview question 14.9:** When is it acceptable to skip validation?

### Answer

`model_construct` for data already known to be valid; it checks nothing.

### Scenario-based

**Interview question 14.10:** An API response includes password hashes. What is wrong, and how do you fix it?

### Answer

It returns the database object; declare a response model without that field.

**Interview question 14.11:** A language model returns broken JSON. How do you handle it?

### Answer

Validate, retry a limited number of times with the error message, then fail safely.

### Tricky

**Interview question 14.12:** What does the following code print, and why?

```python
from pydantic import BaseModel

class M(BaseModel):
    tags: list[str] = []
    n: int = "5"

a, b = M(), M()
a.tags.append("x")
print(b.tags, type(a.n).__name__)
```

### Answer

```text
[] str
```

Pydantic copies mutable defaults, and it does **not** validate defaults unless `validate_default=True`.

**FAQ 14.1:** Is assignment validated?

**Answer:** Only with `validate_assignment=True`.

## 14.14 Common mistakes, best practices and revision

| Mistake | Do this instead |
|---|---|
| `regex=` | `pattern=` |
| Validator that returns nothing | Return the value |
| One model for input and output | Separate models |
| `.dict()`, `.json()` | `model_dump()`, `model_dump_json()` |
| `float` for money | `Decimal` |

**Revision:** `BaseModel` plus hints; `Field` for constraints; validators for rules; `model_dump` to serialise.

## References

- [Pydantic documentation](https://pydantic.dev/docs/validation/latest/get-started/)
- [Pydantic migration guide](https://pydantic.dev/docs/validation/latest/get-started/migration/)
- [pydantic-settings](https://github.com/pydantic/pydantic-settings)
- [FastAPI: response models](https://fastapi.tiangolo.com/tutorial/response-model/)

The migration guide was checked today; the other links were not re-read.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Python course code](https://github.com/hiteshchoudhary/python-udemy) by Hitesh Choudhary, with corrections and additions.

</div>
