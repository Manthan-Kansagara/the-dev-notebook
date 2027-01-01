---
title: "Challenges: Data Handling (CSV, JSON, APIs, Encryption)"
description: "Challenges: Data Handling (CSV, JSON, APIs, Encryption): a chapter of the Python handbook."
head: [{"tag":"title","content":"Challenges: Data Handling (CSV, JSON, APIs, Encryption) | Python notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"16. Challenges: Data Handling (CSV, JSON, APIs, Encryption)","order":17}
---

<nav class="doc-tabs" aria-label="Python documents" data-pagefind-ignore><a href="/python/handbook/" aria-current="true">Handbook</a><a href="/python/interview/">Interview</a><a href="/python/visual/">Visual guide</a><a href="/python/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python 3.13</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Python_Learning_Handbook.pdf">Handbook PDF</a></p>

**Course files:** `challenges/02_data_handling/` (10 programs plus data files), and the course board

**Outputs checked with:** Python 3.13 on Windows

**Research date:** 2026-12-24

## 16.1 Concepts you need first

**CSV** is a text table: one row per line, values separated by commas. **JSON** is text for nested data: objects `{}`, arrays `[]`, strings, numbers, `true`, `false`, `null`.

| JSON | Python |
|---|---|
| object | `dict` |
| array | `list` |
| string | `str` |
| number | `int` or `float` |
| `true`, `false`, `null` | `True`, `False`, `None` |

### The four JSON functions

| Function | Direction |
|---|---|
| `json.load(file)` | file to Python |
| `json.loads(text)` | string to Python |
| `json.dump(obj, file)` | Python to file |
| `json.dumps(obj)` | Python to string |

**The CSV tools:** `csv.reader` and `csv.writer` work with lists; `csv.DictReader` and `csv.DictWriter` work with dictionaries keyed by the header row. **Always open CSV files with `newline=""`** and an explicit encoding.

### Board sketches

- A JSON example: `{"name": "hitesh", "age": 9}`.
- A `client` sends `requests` to a `server` at a `url` and passes a `key`; the key is kept in a `.env` file and read with `load_env` (the function is `load_dotenv`).
- A virtual environment holds the packages listed in `requirements.txt`; the board names `venv` and `uv` (Chapter 1).

Several programs here use f-strings such as `f"{movie["title"]}"`, with the same quotes inside and outside. That is allowed only from **Python 3.12**; on 3.11 it is a `SyntaxError`.

## 16.2 Contact book with CSV (`day_1.py`)

The run uses a copy of your `contacts.csv`: search for "hit", then exit.

**Course code:** [`challenges/02_data_handling/day_1.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/02_data_handling/day_1.py)

### Output

```text

📒 Contact Book
1. Add Contact
2. View All Contacts
3. Search Contact
4. Exit
Choose an option (1-4)3
Enter the name to search: hit
hitesh | 📞 5550100101
rohit | 📞 5550100102

📒 Contact Book
1. Add Contact
2. View All Contacts
3. Search Contact
4. Exit
Choose an option (1-4)4
Thanks for using our software
```

**Explanation.** The file is created with a header if missing. Adding checks for a duplicate name first. Searching uses `term in row["Name"].lower()`, so partial names match.

**⚠️ A real bug: viewing crashes after adding a contact on Windows.** `add_contact` opens the file without `newline=""`. The `csv` module already ends rows with `\r\n`, and text mode turns the `\n` into another `\r\n`. The next read sees an empty row, and `row[0]` raises `IndexError`.

```python
import csv

with open("demo.csv", "w", newline="", encoding="utf-8") as f:
    csv.writer(f).writerow(["Name", "Phone"])
with open("demo.csv", "a", encoding="utf-8", newline="\r\n") as f:  # what Windows does without newline=""
    csv.writer(f).writerow(["Asha", "123"])

with open("demo.csv", "rb") as f:
    print(f.read())
with open("demo.csv", encoding="utf-8") as f:
    print(list(csv.reader(f)))
```

```text
b'Name,Phone\r\nAsha,123\r\r\n'
[['Name', 'Phone'], ['Asha', '123'], []]
```

**Fix:** `open(FILENAME, "a", newline="", encoding="utf-8")` in `add_contact`, and `newline=""` on every read too.

**Other points:** an empty name is accepted; "Exit" and the table view asked for in the bonus are basic.

## 16.3 Student marks analyser (`day_2.py`)

**Course code:** [`challenges/02_data_handling/day_2.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/02_data_handling/day_2.py)

### Output

```text
Enter the student name or done to exit: Asha
Enter marks for Asha: 91
Enter the student name or done to exit: Ravi
Enter marks for Ravi: 78
Enter the student name or done to exit: Meena
Enter marks for Meena: 91
Enter the student name or done to exit: done

 Students marks report 🗓️
------------------------------
Total students: 3
average marks for students: 86.67
Highest marks : 91.0 by Asha, Meena
lowest marks : 78.0 by Ravi
------------------------------
Detailed Marks 🗓️
 - Asha: 91.0
 - Ravi: 78.0
 - Meena: 91.0
```

**Explanation.** A dictionary keeps one mark per name. `max` and `min` find the extremes, and list comprehensions collect **every** student with that score, so ties are handled.

**Improvements:** `Asha` and `asha` count as two students (compare with `casefold()`); marks outside 0 to 100 are accepted; the standard library has `statistics.mean` and `statistics.median`.

```python
from statistics import mean, median

marks = [91, 78, 91]
print(f"{mean(marks):.2f}", median(marks))
```

```text
86.67 91
```

## 16.4 Movie tracker with JSON (`day_3.py`)

**Course code:** [`challenges/02_data_handling/day_3.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/02_data_handling/day_3.py)

### Output

```text

🍿 MyMovieDB
1. Add Movie
2. View All Movies
3. Search Movie
4. Exit
Choose an option (1-4): 2
------------------------------
hera pheri -- comedy -- 10.0
hera phere 2 -- comedy -- 10.0
toy story -- animation -- 9.0
------------------------------

🍿 MyMovieDB
1. Add Movie
2. View All Movies
3. Search Movie
4. Exit
Choose an option (1-4): 3
Enter the title or genre: comedy
 Found 2 result(s)
hera pheri -- comedy -- 10.0
hera phere 2 -- comedy -- 10.0

🍿 MyMovieDB
1. Add Movie
2. View All Movies
3. Search Movie
4. Exit
Choose an option (1-4): 4
```

**Explanation.** `load_movies` returns an empty list when the file does not exist. `any()` rejects duplicate titles. The whole list is written back after each change with `indent=2`.

### Issues

- ⚠️ An empty or damaged `movies.json` raises `json.JSONDecodeError` at start.
- ⚠️ Writing directly over the file means a crash in the middle leaves half a file. Write to a temporary file and then replace (section 16.13).
- Titles are stored in lower case, so the original capitals are lost. Compare in lower case but store what was typed.

## 16.5 Weather logger with an API (`day_4.py`)

This program calls OpenWeatherMap and needs your own API key, so it is shown without running.

**Course code:** [`challenges/02_data_handling/day_4.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/02_data_handling/day_4.py)

**Explanation.** It checks the CSV for today's entry, calls the API, checks the status code and appends one row. `units=metric` asks for °C.

### Issues

- ⚠️ `requests.get` has no `timeout`; it can wait for ever.
- The city is pasted into the URL. Pass `params=` so it is encoded.
- `response.json()` runs before the status check and fails on a non-JSON error page.
- `except Exception` prints a message that hides the reason.
- The key is written in the code. Read it from the environment, and keep `.env` out of Git.
- The task asks for average, highest, lowest and most frequent condition; these are not written.

**Corrected call** (not run: it needs the network and a key):

```python
import os

import requests

def fetch_weather(city):
    response = requests.get(
        "https://api.openweathermap.org/data/2.5/weather",
        params={"q": city, "appid": os.environ["OPENWEATHER_API_KEY"], "units": "metric"},
        timeout=10,
    )
    response.raise_for_status()
    data = response.json()
    return data["main"]["temp"], data["weather"][0]["main"]
```

**The missing statistics**, run on your sample rows:

```python
from collections import Counter

rows = [("2025-06-11", 36.5, "Clear"), ("2025-06-12", 37.8, "Sunny"),
        ("2025-06-13", 38.0, "Sunny"), ("2025-06-14", 34.2, "Rain")]
temps = [t for _, t, _ in rows]
print(f"average {sum(temps) / len(temps):.2f}, high {max(temps)}, low {min(temps)}")
print("most frequent:", Counter(c for *_, c in rows).most_common(1)[0][0])
```

```text
average 36.62, high 38.0, low 34.2
most frequent: Sunny
```

## 16.6 Plotting the weather log (`day_5.py`)

**Course code:** [`challenges/02_data_handling/day_5.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/02_data_handling/day_5.py)

**Explanation.** `defaultdict(int)` counts conditions. `plt.plot` draws temperature against date, and `plt.bar` draws days per condition. Each `plt.show()` opens a window and waits until you close it.

**⚠️ Bug: temperatures are not converted to numbers.** Everything read from CSV is a string. Matplotlib then treats each value as a label, so the y-axis is in order of appearance, not numeric order. Even comparisons are wrong:

```python
temps = ["9.5", "36.5", "4.0"]
print(max(temps), max(float(t) for t in temps))
```

```text
9.5 36.5
```

**Fix:** `temps.append(float(row["Temperature"]))`. The `try` will then skip bad rows, which is what it was meant for; use `except (KeyError, ValueError):`.

## 16.7 JSON to CSV converter (`day_6.py`)

**Course code:** [`challenges/02_data_handling/day_6.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/02_data_handling/day_6.py)

### Output

```text
Converting JSON to CSV....
Converted 3 records to converted_data.csv
```

**Explanation.** The keys of the first record become the header, and `DictWriter` writes one row per record.

### Issues

- ⚠️ A later record with an **extra** key raises `ValueError`. A missing key is left blank.
- `load_json_data` returns `None` for invalid JSON.
- Nested values are written as Python text, although the task asks to flatten or skip them.

### Corrected version: collect all keys first

```python
import csv
import io

records = [{"id": 1, "name": "Riya"}, {"id": 2, "city": "Pune"}]
fields = list(dict.fromkeys(key for record in records for key in record))
buffer = io.StringIO()
writer = csv.DictWriter(buffer, fieldnames=fields, restval="", lineterminator="\n")
writer.writeheader()
writer.writerows(records)
print(buffer.getvalue())
```

```text
id,name,city
1,Riya,
2,,Pune
```

## 16.8 CSV to JSON converter (`day_7.py`)

**Course code:** [`challenges/02_data_handling/day_7.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/02_data_handling/day_7.py)

### Output

```text
[{'id': '201', 'name': 'Meena', 'email': 'meena@example.com', 'location': 'Pune', 'is_active': 'True'}, {'id': '202', 'name': 'Rahul', 'email': 'rahul@example.com', 'location': 'Chennai', 'is_active': 'False'}, {'id': '203', 'name': 'Anu', 'email': 'anu@example.com', 'location': 'Hyderabad', 'is_active': 'True'}]
✅ Converted 3 records to converted_data.json
{
  "id": "201",
  "name": "Meena",
  "email": "meena@example.com",
  "location": "Pune",
  "is_active": "True"
}
{
  "id": "202",
  "name": "Rahul",
  "email": "rahul@example.com",
  "location": "Chennai",
  "is_active": "False"
}
{
  "id": "203",
  "name": "Anu",
  "email": "anu@example.com",
  "location": "Hyderabad",
  "is_active": "True"
}
.......
```

**Explanation.** `list(csv.DictReader(f))` gives one dictionary per row, and `json.dump` saves the list.

**⚠️ Every value stays a string**, such as `"id": "201"` and `"is_active": "False"`. Note that `bool("False")` is `True`. Convert each column deliberately, or validate with Pydantic (Chapter 14):

```python
row = {"id": "202", "is_active": "False"}
clean = {"id": int(row["id"]), "is_active": row["is_active"] == "True"}
print(clean, bool(row["is_active"]))
```

```text
{'id': 202, 'is_active': False} True
```

## 16.9 JSON flattener (`day_8.py`)

**Course code:** [`challenges/02_data_handling/day_8.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/02_data_handling/day_8.py)

### Output

```text
Enter your seperator like . or -: .
user
user.id
user.name
user.email
user.address
user.address.city
user.address.pincode
roles
is_active
Flattened JSON saved to flattened_data.json
```

**Explanation.** This is **recursion**. For a dictionary or a list, the function calls itself for each child with a longer key. A plain value ends the recursion and is stored.

**Small points:** the `print(full_key)` is left over from debugging; empty dictionaries and lists disappear from the result; keys that contain the separator become ambiguous.

## 16.10 Credential manager with Base64 (`day_9.py`)

The run adds a made-up entry and lists it. Your `vault.txt` was not used.

**Course code:** [`challenges/02_data_handling/day_9.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/02_data_handling/day_9.py)

### Output

```text

🔒 Credential Manager
1. Add credential
2. View credentials
3. Update password
4. Exit
Enter your choice: 1
Website: example.com
Username: asha
Password: Demo@1234
✅ Credential saved

🔒 Credential Manager
1. Add credential
2. View credentials
3. Update password
4. Exit
Enter your choice: 2
example.com | asha | Demo@1234

🔒 Credential Manager
1. Add credential
2. View credentials
3. Update password
4. Exit
Enter your choice: 4
```

**⚠️ Base64 is not encryption.** It only changes how bytes are written, and anyone can reverse it without a key:

```python
import base64

line = base64.b64encode(b"example.com||asha||Demo@1234").decode()
print(line)
print(base64.b64decode(line).decode())
```

```text
ZXhhbXBsZS5jb218fGFzaGF8fERlbW9AMTIzNA==
example.com||asha||Demo@1234
```

So treat every password in `vault.txt` as readable by anyone who has the file. Do not commit it.

### Other issues

- ⚠️ `hidden_password` is computed, but the real `password` is printed. Change the last line to print `hidden_password`.
- Menu option 3, "Update password", is the assignment and is not written.
- The strength function counts four conditions but has four labels for scores capped at 3.
- A password containing `||` breaks the `split`.

**Solution of the assignment** (the records are kept as a list of dictionaries):

```python
def update_password(vault, website, new_password):
    for entry in vault:
        if entry["website"].casefold() == website.casefold():
            entry["password"] = new_password
            return True
    return False

vault = [{"website": "example.com", "password": "old"}]
print(update_password(vault, "Example.com", "N3w!pass"), update_password(vault, "x.org", "y"))
print("*" * len(vault[0]["password"]))
```

```text
True False
********
```

## 16.11 Encrypted notes locker (`day_10.py`)

**Concept.** Encryption turns readable text into unreadable bytes with a **key**; only the key turns it back. The board draws `abcd` becoming scrambled text and returning to `abcd` with `1234`. **Fernet**, from the `cryptography` package, is a safe ready-made recipe: it encrypts with AES and detects any change to the data.

```bash
uv add cryptography        # or: pip install cryptography
```

```python
from cryptography.fernet import Fernet, InvalidToken

box = Fernet(Fernet.generate_key())
token = box.encrypt(b"abcd")
print(box.decrypt(token))
try:
    Fernet(Fernet.generate_key()).decrypt(token)
except InvalidToken:
    print("wrong key")
```

```text
b'abcd'
wrong key
```

The run creates a new key and vault in the temporary folder. Your `vault.key` and `notes_vault.json` were not used.

**Course code:** [`challenges/02_data_handling/day_10.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/02_data_handling/day_10.py)

### Output

```text

🔐 Offline Notes Locker
1. Add Note
2. List Notes
3. View Note
4. Search Notes
5. Exit
Enter an option: 1
Enter note title: groceries
Enter note content: buy chai leaves
✅ data saved

🔐 Offline Notes Locker
1. Add Note
2. List Notes
3. View Note
4. Search Notes
5. Exit
Enter an option: 2
1. groceries 2026-12-24 10:29:13

🔐 Offline Notes Locker
1. Add Note
2. List Notes
3. View Note
4. Search Notes
5. Exit
Enter an option: 3
1. groceries 2026-12-24 10:29:13
Enter note number to view: 1

 📝 groceries - 2026-12-24 10:29:13 

 buy chai leaves

🔐 Offline Notes Locker
1. Add Note
2. List Notes
3. View Note
4. Search Notes
5. Exit
Enter an option: 4
Enter the keyword to search: groc
groceries 2026-12-24 10:29:13

🔐 Offline Notes Locker
1. Add Note
2. List Notes
3. View Note
4. Search Notes
5. Exit
Enter an option: 5
```

**Explanation.** The key is created once and reused. Only the content is encrypted; titles and times stay readable, which is what makes search possible.

### Issues

- ⚠️ `vault.key` sits next to `notes_vault.json`. Anyone who copies the folder can read everything. Keep the key elsewhere (environment variable, operating system key store, or derived from a master password) and never commit it. If it has been shared, make a new key and encrypt the notes again.
- ⚠️ If the key is lost or overwritten, the notes cannot be recovered.
- `0 <= index <= len(data)` should be `index < len(data)`.
- The bare `except` also hides a wrong key.
- The task mentions searching by keyword, but only titles are searched.

**The optional master password:** derive the key with a slow function and a stored random salt.

```python
import base64
import hashlib

from cryptography.fernet import Fernet

def box_from_password(password, salt):
    key = hashlib.scrypt(password.encode(), salt=salt, n=2**14, r=8, p=1, dklen=32)
    return Fernet(base64.urlsafe_b64encode(key))

salt = b"0123456789abcdef"  # in real code: os.urandom(16), saved beside the vault
token = box_from_password("correct horse", salt).encrypt(b"buy chai")
print(box_from_password("correct horse", salt).decrypt(token))
```

```text
b'buy chai'
```

## 16.12 Keys, `.env` files and requirements

```text
.env (never committed)          OPENWEATHER_API_KEY=your-key
.env.example (committed)        OPENWEATHER_API_KEY=
```

`python-dotenv`'s `load_dotenv()` copies the file into `os.environ`; `pydantic-settings` (Chapter 14) also validates the values.

`requirements.txt` in this folder pins exact versions such as `requests==2.32.4` and `cryptography==45.0.4`. Pinning makes installs repeatable; updating the pins regularly brings security fixes. `pip-audit -r requirements.txt` reports known vulnerabilities.

## 16.13 Modern tools and alternatives

| Need | Standard library | Established | Newer or heavier |
|---|---|---|---|
| Tables of data | `csv` | `pandas` 3.1 | `polars` 2.2, `duckdb` |
| JSON with validation | `json` | `pydantic` 2 | `msgspec` |
| HTTP calls | `urllib` | `requests` 2.34 | `httpx` 0.29 (sync and async) |
| Encryption | `hashlib`, `secrets` | `cryptography` 51 | |
| Secrets on one computer | environment variables | `keyring` 25.7 | a cloud secret manager |
| Local database | `sqlite3` | SQLAlchemy 2.1 | |

Use `csv` and `json` for small jobs. Move to `pandas` or `polars` for analysis, and to a database when several users or processes write the same data. Versions are the latest on the research date.

## 16.14 Real-world industry implementation

### A. Basic: safe file replacement

```python
import json
import os
import tempfile
from pathlib import Path

def save_json(path, data):
    handle, temp = tempfile.mkstemp(dir=path.parent, suffix=".tmp")
    with os.fdopen(handle, "w", encoding="utf-8") as f:
        json.dump(data, f)
    os.replace(temp, path)  # atomic on the same drive

save_json(Path("movies.json"), [{"title": "Hera Pheri"}])
print(Path("movies.json").read_text(encoding="utf-8"), len(list(Path(".").glob("*.tmp"))))
```

```text
[{"title": "Hera Pheri"}] 0
```

### B. Practical: process a large CSV without loading it all

```python
import csv
import io

source = io.StringIO("city,temp\nDelhi,36.5\nDelhi,37.5\nPune,27.0\n")
totals = {}
for row in csv.DictReader(source):
    count, total = totals.get(row["city"], (0, 0.0))
    totals[row["city"]] = (count + 1, total + float(row["temp"]))
print({city: total / count for city, (count, total) in totals.items()})
```

```text
{'Delhi': 37.0, 'Pune': 27.0}
```

### C. Production style: validated import with an error report

```python
# file: importer/src/importer/__init__.py
```

```python
# file: importer/src/importer/users.py
import csv
from dataclasses import dataclass

@dataclass(frozen=True)
class User:
    id: int
    email: str
    is_active: bool

def read_users(lines):
    """Return (valid users, error messages). One bad row does not stop the import."""
    users, errors = [], []
    for number, row in enumerate(csv.DictReader(lines), start=2):
        try:
            flag = {"true": True, "false": False}[row["is_active"].strip().lower()]
            email = row["email"].strip()
            if "@" not in email:
                raise ValueError("bad email")
            users.append(User(int(row["id"]), email, flag))
        except (KeyError, ValueError, AttributeError) as error:
            errors.append(f"line {number}: {error!r}")
    return users, errors
```

```python
# file: importer/tests/test_users.py
from importer.users import read_users

def test_bad_rows_are_reported():
    lines = ["id,email,is_active", "1,a@x.com,True", "two,b@x.com,False", "3,nope,True", "4,c@x.com"]
    users, errors = read_users(lines)
    assert [u.id for u in users] == [1]
    assert len(errors) == 3

def test_false_is_false():
    users, _ = read_users(["id,email,is_active", "2,a@x.com,False"])
    assert users[0].is_active is False
```

### D. Why it is written this way

| Choice | Reason |
|---|---|
| Accepts any iterable of lines | Works with a file, an upload or a test list |
| Collects errors with line numbers | The sender can fix all problems at once |
| Explicit boolean mapping | `bool("False")` is `True` |
| Atomic replace | Readers never see half a file |

**In GenAI/RAG work** this is the ingestion step: read documents and metadata, validate them, report the bad ones, then embed the good ones.

**Production notes:** limit upload size; never build a file path from user input; treat cells starting with `=`, `+`, `-` or `@` as dangerous when the CSV will be opened in Excel (CSV injection).

**Real project to study:** [simonw/sqlite-utils](https://github.com/simonw/sqlite-utils), which loads CSV and JSON into SQLite.

## 16.15 Practice questions with solutions

**Practice question 16.1:** Convert `[{"a": 1}, {"a": 2}]` to JSON Lines (one object per line).

### Solution

```python
import json

print("\n".join(json.dumps(row) for row in [{"a": 1}, {"a": 2}]))
```

```text
{"a": 1}
{"a": 2}
```

**Practice question 16.2:** Write `unflatten` for dictionary keys such as `{"user.name": "Riya"}`.

### Solution

```python
def unflatten(flat):
    result = {}
    for key, value in flat.items():
        *parents, last = key.split(".")
        node = result
        for part in parents:
            node = node.setdefault(part, {})
        node[last] = value
    return result

print(unflatten({"user.name": "Riya", "user.address.city": "Delhi"}))
```

```text
{'user': {'name': 'Riya', 'address': {'city': 'Delhi'}}}
```

**Practice question 16.3:** Keep only the newest weather row for each city.

### Solution

```python
rows = [("2025-06-11", "Delhi"), ("2025-06-13", "Delhi"), ("2025-06-12", "Pune")]
latest = {city: date for date, city in sorted(rows)}
print(latest)
```

```text
{'Delhi': '2025-06-13', 'Pune': '2025-06-12'}
```

## 16.16 Interview preparation and FAQs

### Beginner

**Interview question 16.1:** What is the difference between `json.load` and `json.loads`?

### Answer

`load` reads from a file object; `loads` parses a string.

**Interview question 16.2:** Why open CSV files with `newline=""`?

### Answer

So the `csv` module controls line endings; otherwise Windows can produce blank rows.

**Follow-up question:** Which value types does `csv.reader` return?

**Follow-up answer:** Only strings.

### Intermediate

**Interview question 16.3:** What is the difference between encoding, encryption and hashing?

### Answer

Encoding (Base64) is reversible by anyone; encryption is reversible with the key; hashing is one-way.

**Follow-up question:** Which one stores login passwords?

**Follow-up answer:** Hashing, with a salt and a slow algorithm such as Argon2id.

**Interview question 16.4:** What should every HTTP request in a program have?

### Answer

A timeout, a status check and handling of network errors.

**Follow-up question:** Does `requests` set a timeout by default?

**Follow-up answer:** No, it can wait indefinitely.

### Advanced

**Interview question 16.5:** How do you write a file so that a crash cannot corrupt it?

### Answer

Write to a temporary file in the same folder and use `os.replace`.

**Follow-up question:** Does that also prevent two writers from overwriting each other?

**Follow-up answer:** No. That needs a lock or a database.

**Interview question 16.6:** How would you process a 10 GB CSV file?

### Answer

Stream it row by row or in chunks, or use a lazy engine such as Polars or DuckDB, and never call `list()` on the reader.

### Scenario-based

**Interview question 16.7:** An API key was pushed to a public repository. What do you do?

### Answer

Revoke and replace the key first, then remove it from the code and history, and check the usage logs. Deleting the commit alone is not enough.

**Interview question 16.8:** A nightly import fails because one row is bad. How should it behave?

### Answer

Validate row by row, load the good ones, report the bad ones with line numbers, and fail the job if the error rate passes a limit.

### Tricky

**Interview question 16.9:** What does the following code print, and why?

```python
import json

data = {1: "a", "t": (1, 2), "n": None}
print(json.loads(json.dumps(data)))
```

### Answer

It prints the line below. JSON object keys are always strings and JSON has no tuple, so a round trip does not give back the same types.

```text
{'1': 'a', 't': [1, 2], 'n': None}
```

**FAQ 16.1:** Is Fernet suitable for huge files?

**Answer:** No. It holds the whole message in memory.

**FAQ 16.2:** Can a virtual environment protect my `.env` file?

**Answer:** No. It only separates packages.

## 16.17 Common mistakes, best practices and revision

| Mistake | Do this instead |
|---|---|
| CSV without `newline=""` | Always pass it |
| Comparing numbers read as text | Convert first |
| Base64 used to hide passwords | Encrypt or hash |
| Key stored beside the data | Store it separately |
| HTTP call without timeout | `timeout=10` |
| Keys taken from the first record only | Collect all keys |

**Revision:** read, validate, convert, then write safely. Secrets live outside the code.

## References

- [`json`](https://docs.python.org/3/library/json.html), [`csv`](https://docs.python.org/3/library/csv.html), [`base64`](https://docs.python.org/3/library/base64.html), [`os.replace`](https://docs.python.org/3/library/os.html#os.replace)
- [Fernet](https://cryptography.io/en/latest/fernet/)
- [Requests: timeouts](https://requests.readthedocs.io/en/latest/user/quickstart/#timeouts)
- [OpenWeatherMap current weather](https://openweathermap.org/current)

These links were not re-opened for this chapter; library versions come from the package index on the research date.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Python course code](https://github.com/hiteshchoudhary/python-udemy) by Hitesh Choudhary, with corrections and additions.

</div>
