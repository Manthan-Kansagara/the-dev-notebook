---
title: "Challenges: Command-Line Utilities"
description: "Challenges: Command-Line Utilities: a chapter of the Python handbook."
head: [{"tag":"title","content":"Challenges: Command-Line Utilities | Python notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"15. Challenges: Command-Line Utilities","order":16}
---

<nav class="doc-tabs" aria-label="Python documents" data-pagefind-ignore><a href="/python/handbook/" aria-current="true">Handbook</a><a href="/python/interview/">Interview</a><a href="/python/visual/">Visual guide</a><a href="/python/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python 3.13</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Python_Learning_Handbook.pdf">Handbook PDF</a></p>

**Course files:** `challenges/01_utilities/` (11 programs, 3 data files), and the course board

**Outputs checked with:** Python 3.13 on Windows

**Research date:** 2026-12-24

## 15.1 How to study these challenges

Each program below combines ideas from Chapters 1 to 14. For every one you get the task (the docstring at the top of the file), the course repository code, the output of really running it, what to learn, and what to improve.

### The pattern behind a command-line utility

```text
input()  ->  clean and convert  ->  work it out in a function  ->  print or save
```

### Important points

- `input()` always returns a `str`; convert it before doing arithmetic.
- Call `.strip()` on typed text to remove stray spaces.
- Put the calculation in a function that takes arguments and returns a value. Then you can test it without typing anything.

The outputs show the typed values after each prompt. The programs ran in a temporary folder, so your own files were not changed.

## 15.2 Self-introduction generator (`day_1.py`)

**Course code:** [`challenges/01_utilities/day_1.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/01_utilities/day_1.py)

### Output

```text
What is your name ? Priya
How old are you ? 22
Which city do you live in? Jaipur
What is your profession? Software Developer
WHat is your favourite hobby? playing guitar

********************************************************************************
Hello! my name is Priya, I'm 22 years old and live in Jaipur. I work as a Software Developer and I absolutely enjoy playing guitar in my free time. Nice to meet you!

 Logged on: 2026-12-24
********************************************************************************
```

**Explanation.** Adjacent f-strings inside brackets are joined into one string. `datetime.date.today().isoformat()` gives the date as `YYYY-MM-DD`, and `"*" * 80` repeats a character to draw the border.

**Improvements.** The 80-star border does not match the text width, and the long line wraps in a narrow terminal. `textwrap.fill` wraps it properly:

```python
import textwrap

message = ("Hello! My name is Priya, I'm 22 years old and live in Jaipur. "
           "I work as a Software Developer. Nice to meet you!")
print("*" * 40)
print(textwrap.fill(message, width=40))
print("*" * 40)
```

```text
****************************************
Hello! My name is Priya, I'm 22 years
old and live in Jaipur. I work as a
Software Developer. Nice to meet you!
****************************************
```

## 15.3 Social media bio generator (`day_2.py`)

**Course code:** [`challenges/01_utilities/day_2.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/01_utilities/day_2.py)

### Output

```text
Enter your name: Hitesh
Enter your profession: youtuber
Enter your passion in one line: I love to make videos
Enter your favourite emoji: ✅
Enter your website: hitesh.ai

Choose your style: 
1. Simple lines 
2. Vertical flair 
3. Emoji sandwich 
Enter 1, 2 or 3: 2

Your stylish bio:

**************************************************
✅ Hitesh
 youtuber🔥
 I love to make videos 
 hitesh.ai🔥
**************************************************
Do you want to save this bio to a text file? (y/n): y
file saved
```

**Explanation.** `generate_bio` picks one of three layouts, the result is printed, and `open(..., "w", encoding="utf-8")` saves it. The encoding matters because emojis cannot be written with the old Windows default. `hitesh_bio.txt` in the folder is a saved result of this program.

### Issues

- ⚠️ If the user types anything except `1`, `2` or `3`, `generate_bio` returns `None` and `textwrap.dedent(None)` raises `TypeError`.
- The file name comes straight from the typed name. A name containing `/` or `:` breaks the save.

### Corrected version: a dictionary of layouts with a default

```python
import re

LAYOUTS = {
    "1": "{emoji} {name} | {job}\n{passion}",
    "2": "{emoji} {name}\n{job}\n{passion}",
}

def make_bio(style, **details):
    return LAYOUTS.get(style, LAYOUTS["1"]).format(**details)

def safe_filename(name):
    cleaned = re.sub(r"[^\w-]+", "_", name.strip().lower()).strip("_")
    return f"{cleaned or 'my'}_bio.txt"

print(make_bio("9", emoji="🎨", name="Riya", job="Designer", passion="Make things"))
print(safe_filename("Riya / Sharma"))
```

```text
🎨 Riya | Designer
Make things
riya_sharma_bio.txt
```

## 15.4 Bill splitter (`day_3.py`)

**Course code:** [`challenges/01_utilities/day_3.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/01_utilities/day_3.py)

### Output

```text
How many people are there in the group? 3
Enter the name of persion #1Aman
Enter the name of persion #2Neha
Enter the name of persion #3Ravi
Enter the bill amount in number only100

****************************************
Total bill: 100.0
Each person owes 33.33
Aman owes 33.33 rupees
Neha owes 33.33 rupees
Ravi owes 33.33 rupees

****************************************
```

**Explanation.** `get_float` loops until the input converts, a pattern worth reusing. The names are collected in a list and everyone gets the same rounded share.

### Issues

- ⚠️ Three people pay 33.33 each, which adds to 99.99. One paisa is lost.
- `int(input(...))` has no protection, and `0` people causes `ZeroDivisionError`.
- "persion" is a spelling mistake in the prompt.

### Corrected version: work in paise and share the remainder

```python
from decimal import Decimal

def split_bill(total, people):
    if not people:
        raise ValueError("at least one person is required")
    paise = int(Decimal(total) * 100)
    share, extra = divmod(paise, len(people))
    return {name: Decimal(share + (i < extra)) / 100 for i, name in enumerate(people)}

result = split_bill("100", ["Aman", "Neha", "Ravi"])
for name, amount in result.items():
    print(f"{name} owes {amount:.2f}")
print("total:", sum(result.values()))
```

```text
Aman owes 33.34
Neha owes 33.33
Ravi owes 33.33
total: 100.00
```

## 15.5 Minutes-alive calculator (`day_4.py`)

**Course code:** [`challenges/01_utilities/day_4.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/01_utilities/day_4.py)

### Output

```text
Enter your age in years: 25

 You are approx:
  -  9131 days old
  -  219150 hours old
  -  13149000 minutes old

Would you like to try again? (y/n)n
Good bye!
```

**Explanation.** Constants in capitals name the magic numbers. The function returns a tuple that is unpacked into three variables. `while True` with `break` gives the "try again" feature.

### Issues

- ⚠️ A bare `except:` also catches `Ctrl+C` (`KeyboardInterrupt`), so the user cannot quit easily. Use `except ValueError:`.
- The task asks for comma formatting; `f"{minutes:,}"` does it.
- Negative ages are accepted.

```python
minutes = 13149000
print(f"{minutes:,}")
```

```text
13,149,000
```

## 15.6 Emoji enhancer (`day_5.py`)

**Course code:** [`challenges/01_utilities/day_5.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/01_utilities/day_5.py)

### Output

```text
Enter your message: I love to code and drink tea when I am happy.

 Enhanced message:

I love ❤️ to code 💻 and drink tea 🍵 when I am happy. 😊
```

**Explanation.** A dictionary maps words to emojis. `word.lower().strip(".,!?")` makes matching ignore case and punctuation, while the original word is kept in the output.

**Issue.** The emoji goes after the punctuation: `happy. 😊`. A regular expression can place it directly after the word:

```python
import re

EMOJI = {"love": "❤️", "happy": "😊", "tea": "🍵"}

def enhance(message):
    return re.sub(r"[A-Za-z]+", lambda m: f"{m[0]} {EMOJI[m[0].lower()]}"
                  if m[0].lower() in EMOJI else m[0], message)

print(enhance("I love tea, and I am Happy."))
```

```text
I love ❤️ tea 🍵, and I am Happy 😊.
```

## 15.7 Learning journal (`day_6.py`)

**Course code:** [`challenges/01_utilities/day_6.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/01_utilities/day_6.py)

### Output

```text
What did you learn today ? I learned about list comprehensions
⭐️ rate your productivity today (1-5, optional)4

 your journal entry has been saved to 'learning_journal.txt' file.
```

**Explanation.** Mode `"a"` appends, so old entries stay. `strftime` formats the date and time. `learning_journal.txt` in the folder holds two earlier entries.

### Improvements

- The rating is not checked: `99` or `abc` is saved as typed.
- An empty entry is saved.
- `"learning_journal.txt"` is relative to the folder you run from, not to the script. `Path(__file__).with_name("learning_journal.txt")` keeps it beside the script.

## 15.8 Task list manager (`day_7.py`)

The program reads `tasks.txt`, so a copy of that file was used for this run: view, complete task 2, view again, exit.

**Course code:** [`challenges/01_utilities/day_7.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/01_utilities/day_7.py)

### Output

```text

------Task List Manager -------
1. Add task
2. View Tasks
3. Mark Task as complete
4. Delete task
5. Exit
Choose an option (1-5)2
1. [✅] learn python.
2. [ ] take challenges in python
3. [ ] learn file || handling in python

------Task List Manager -------
1. Add task
2. View Tasks
3. Mark Task as complete
4. Delete task
5. Exit
Choose an option (1-5)3
1. [✅] learn python.
2. [ ] take challenges in python
3. [ ] learn file || handling in python

Enter task number2
task marked as DONE

------Task List Manager -------
1. Add task
2. View Tasks
3. Mark Task as complete
4. Delete task
5. Exit
Choose an option (1-5)2
1. [✅] learn python.
2. [✅] take challenges in python
3. [ ] learn file || handling in python

------Task List Manager -------
1. Add task
2. View Tasks
3. Mark Task as complete
4. Delete task
5. Exit
Choose an option (1-5)5
Exiting task Manager
```

### Explanation

- Each line is `text||done` or `text||not_done`.
- `rsplit("||", 1)` splits from the right, only once, so the task "learn file || handling in python" stays whole. This is a good detail.
- `match` chooses the menu action. Every change is saved at once.

### Issues

- ⚠️ An empty line or a line without `||` in `tasks.txt` crashes `load_tasks` with `ValueError`.
- `display_tasks` prints an empty box for unfinished tasks and `✅` for done ones; the task text asked for `✔`.

A safer loader skips bad lines:

```python
lines = ["buy milk||done", "", "broken line", "a || b||not_done"]

def parse(line):
    text, separator, status = line.rpartition("||")
    return {"text": text, "done": status == "done"} if separator else None

print([task for line in lines if (task := parse(line))])
```

```text
[{'text': 'buy milk', 'done': True}, {'text': 'a || b', 'done': False}]
```

## 15.9 Password strength checker (`day_8.py`)

`getpass` reads directly from the terminal and hides what you type, so this program cannot be run automatically.

**Course code:** [`challenges/01_utilities/day_8.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/01_utilities/day_8.py)

**Explanation.** `any(c.islower() for c in password)` is `True` as soon as one character passes. The function returns a list of problems, so an empty list means "strong". `string.punctuation` supplies the special characters.

### Issues

- ⚠️ `random` is predictable and must not create passwords. Use `secrets`.
- The generated password is not guaranteed to contain all four kinds of character.
- A suggestion is printed even when the password is already strong, although the task says to suggest one only for weak input.

### Corrected version

```python
import secrets
import string

GROUPS = (string.ascii_lowercase, string.ascii_uppercase, string.digits, string.punctuation)

def generate_password(length=16):
    if length < len(GROUPS):
        raise ValueError("password too short")
    chars = [secrets.choice(group) for group in GROUPS]
    chars += [secrets.choice("".join(GROUPS)) for _ in range(length - len(GROUPS))]
    secrets.SystemRandom().shuffle(chars)
    return "".join(chars)

password = generate_password()
print(len(password), all(any(c in group for c in password) for group in GROUPS))
```

```text
16 True
```

**Note.** Current guidance (NIST SP 800-63B) puts length first and advises against forcing mixtures of character types; it also recommends rejecting passwords known from leaks.

## 15.10 Countdown timer (`day_9.py`)

**Course code:** [`challenges/01_utilities/day_9.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/01_utilities/day_9.py)

### Output

```text
⏰ Enter the time in seconds: 3

 🔔 Timer started...
🕰️ Time left: 00:03 
🕰️ Time left: 00:02 
🕰️ Time left: 00:01 

 Time's up! Take a break or move on to next task.
```

**Explanation.** `divmod(remaining, 60)` gives minutes and seconds together. `f"{mins:02}"` pads with a zero. `end="\r"` returns the cursor to the start of the line so the next print overwrites it; the captured output above shows each step on its own line.

**Improvement.** `time.sleep(1)` in a loop drifts slightly, because printing also takes time. For accuracy, compute the finish time once with `time.monotonic()` and show what remains.

## 15.11 Caesar cipher (`day_10.py`)

**Concept.** A Caesar cipher moves every letter a fixed number of places along the alphabet. The course board shows the alphabet numbered 1 to 26, the same alphabet shifted by 2 (`Y Z A B …`), and the character codes of `A` (65) and `Z` (90).

### The formula

```text
new = (ord(char) - base + key) % 26 + base      base is ord('A') = 65 or ord('a') = 97
```

```python
print(ord("A"), ord("Z"), ord("a"), chr(67))
print((ord("Y") - 65 + 2) % 26, chr((ord("Y") - 65 + 2) % 26 + 65))
print((ord("A") - 65 - 2) % 26, chr((ord("A") - 65 - 2) % 26 + 65))
```

```text
65 90 97 C
0 A
24 Y
```

`% 26` makes the alphabet wrap around, also for negative keys.

**Course code:** [`challenges/01_utilities/day_10.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/01_utilities/day_10.py)

### Output

```text
Secret message program
Do you want to E or De
Enter your message: 
Hello World!
Enter a number between 1 and 25: 3
Encrypted message: 
Khoor Zruog!
```

**Course code:** [`challenges/01_utilities/day_10.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/01_utilities/day_10.py)

### Output

```text
Secret message program
Do you want to E or Dd
Enter your encrypted message: 
Khoor Zruog!
Enter a number between 1 and 25: 3
Decrypted message: 
Hello World!
```

**Explanation.** Decrypting is encrypting with the negative key, so there is only one algorithm to get right. Spaces and punctuation are left alone.

### Issues

- ⚠️ This is a puzzle, not security: there are only 25 keys to try. Real encryption is in Chapter 16.
- `char.isalpha()` is also true for letters such as `é`, which the formula turns into unrelated letters. Test `char in string.ascii_letters` instead.

```python
def shift(text, key):
    return "".join(chr((ord(c) - 97 + key) % 26 + 97) for c in text)

for key in range(1, 5):
    print(key, shift("khoor", -key))
```

```text
1 jgnnq
2 ifmmp
3 hello
4 gdkkn
```

## 15.12 Friendship calculator (`day_11.py`)

**Course code:** [`challenges/01_utilities/day_11.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/01_utilities/day_11.py)

### Output

```text
❤️ Friendship Compatibility calculator ❤️
Enter first name: Asha
Enter second name: Ravi

 15
```

**Explanation.** `set(name1) & set(name2)` is the set of shared letters. Shared vowels score extra, and `min(score, 100)` caps the result.

**Missing from the task:** the themed message, advice by score range, the framed box and the use of character positions.

### Completed version

```python
def friendship_score(a, b):
    a, b = a.lower().replace(" ", ""), b.lower().replace(" ", "")
    shared = set(a) & set(b)
    same_position = sum(x == y for x, y in zip(a, b))
    return min(len(shared) * 8 + len(shared & set("aeiou")) * 10 + same_position * 12, 100)

def message(score):
    if score >= 70:
        return "Chai and samosa: made for each other!"
    if score >= 30:
        return "A good blend. Share more cups."
    return "Well... opposites attract, maybe?"

score = friendship_score("Asha", "Ravi")
for line in (f"ASHA + RAVI: {score}%", message(score)):
    print(f"| {line:^40} |")
```

```text
|             ASHA + RAVI: 18%             |
|    Well... opposites attract, maybe?     |
```

## 15.13 Modern tools and alternatives

| Need | Standard library | Established | Common today |
|---|---|---|---|
| Command-line arguments | `argparse` | `click` | `typer` 0.29 |
| Colour, tables, progress bars | | `colorama` | `rich` 15 |
| Secrets and passwords | `secrets` | `keyring` | `argon2-cffi` for storing password hashes |
| Dates and time zones | `datetime`, `zoneinfo` | `python-dateutil` | `whenever`, `pendulum` |
| Files and paths | `pathlib` | | |

Learn the standard library first. Add `typer` when a script needs options and help text, and `rich` when people read its output all day. Versions are the latest on the research date.

## 15.14 Real-world industry implementation

Production services contain the same small utilities: generating tokens, splitting payments, checking password rules.

### A. Basic

```python
import secrets

print(len(secrets.token_urlsafe(16)), secrets.compare_digest("abc", "abc"))
```

```text
22 True
```

### B. Practical: one program, two ways to use it

`argparse` lets a script run without any prompts, which is what scheduled jobs and CI need.

```python
import argparse

def build_parser():
    parser = argparse.ArgumentParser(prog="split")
    parser.add_argument("total", type=float)
    parser.add_argument("people", nargs="+")
    return parser

args = build_parser().parse_args(["900", "Aman", "Neha", "Ravi"])
print(args.total / len(args.people), args.people)
```

```text
300.0 ['Aman', 'Neha', 'Ravi']
```

### C. Production style: a small tested package

```python
# file: toolbox/src/toolbox/__init__.py
```

```python
# file: toolbox/src/toolbox/money.py
from decimal import Decimal

def split(total: Decimal, parts: int) -> list[Decimal]:
    """Split an amount into parts that add up to it exactly (2 decimal places)."""
    if parts < 1:
        raise ValueError("parts must be at least 1")
    if total < 0 or total != total.quantize(Decimal("0.01")):
        raise ValueError("total must be positive with at most 2 decimals")
    share, extra = divmod(int(total * 100), parts)
    return [Decimal(share + (i < extra)) / 100 for i in range(parts)]
```

```python
# file: toolbox/tests/test_money.py
from decimal import Decimal

import pytest

from toolbox.money import split

@pytest.mark.parametrize("parts", [1, 3, 7])
def test_shares_add_up(parts):
    assert sum(split(Decimal("100.00"), parts)) == Decimal("100.00")

def test_rejects_zero_people():
    with pytest.raises(ValueError):
        split(Decimal("10"), 0)
```

**The same function behind an API** (illustrative, not run here because FastAPI is not installed):

```python
from decimal import Decimal

from fastapi import FastAPI, HTTPException

from toolbox.money import split

app = FastAPI()

@app.get("/split")
def split_endpoint(total: Decimal, parts: int):
    try:
        return {"shares": split(total, parts)}
    except ValueError as error:
        raise HTTPException(status_code=422, detail=str(error)) from error
```

### D. Why it is written this way

| Choice | Reason |
|---|---|
| Logic separate from `input()` and `print` | Testable and reusable by a CLI, a job or an API |
| `Decimal` | Money must not use binary floating point |
| Validation in the function | Every caller is protected |
| `secrets` for tokens | Unpredictable, unlike `random` |

**In GenAI/RAG work** the same style gives you small command-line tools: split documents, count tokens, re-run an evaluation.

**Real project to study:** [httpie/cli](https://github.com/httpie/cli), a widely used command-line tool written in Python.

## 15.15 Practice questions with solutions

**Practice question 15.1:** Write `is_strong(password)` that returns `True` when the password has at least 12 characters and is not all one repeated character.

### Solution

```python
def is_strong(password):
    return len(password) >= 12 and len(set(password)) > 1

print(is_strong("a" * 20), is_strong("correct horse battery"))
```

```text
False True
```

**Practice question 15.2:** Write `to_mm_ss(seconds)` that formats 125 as `02:05`.

### Solution

```python
def to_mm_ss(seconds):
    minutes, rest = divmod(seconds, 60)
    return f"{minutes:02}:{rest:02}"

print(to_mm_ss(125))
```

```text
02:05
```

**Practice question 15.3:** Count how often each vowel appears in "chai aur code".

### Solution

```python
from collections import Counter

print(Counter(c for c in "chai aur code" if c in "aeiou"))
```

```text
Counter({'a': 2, 'i': 1, 'u': 1, 'o': 1, 'e': 1})
```

## 15.16 Interview preparation and FAQs

### Beginner

**Interview question 15.1:** What type does `input()` return?

### Answer

Always `str`.

**Follow-up question:** How do you read a number safely?

**Follow-up answer:** Convert inside `try` and catch `ValueError`, repeating until it works.

**Interview question 15.2:** What is the difference between the file modes `"w"` and `"a"`?

### Answer

`"w"` empties the file before writing; `"a"` adds to the end.

### Intermediate

**Interview question 15.3:** Why should a bare `except:` be avoided?

### Answer

It also catches `KeyboardInterrupt` and `SystemExit`, and it hides programming errors.

**Follow-up question:** What should you write instead?

**Follow-up answer:** Name the exceptions you expect, such as `except ValueError:`.

**Interview question 15.4:** Why is `random` unsuitable for passwords and tokens?

### Answer

Its generator is deterministic and can be predicted; `secrets` uses the operating system's secure source.

### Advanced

**Interview question 15.5:** How should a service store user passwords?

### Answer

As a salted hash from a slow algorithm such as Argon2id, never as plain text or reversible encoding.

**Follow-up question:** Why slow?

**Follow-up answer:** It makes guessing many passwords expensive for an attacker who steals the hashes.

### Scenario-based

**Interview question 15.6:** A bill-splitting feature loses one paisa on some bills. What is wrong and how do you fix it?

### Answer

Every share is rounded separately. Work in the smallest unit as integers and give the remainder to the first few people.

**Interview question 15.7:** A script that asks questions must now run every night without a person. What do you change?

### Answer

Replace `input()` with command-line arguments or configuration, keep the logic in functions, and exit with a non-zero code on failure.

### Tricky

**Interview question 15.8:** What does the following code print, and why?

```python
print(round(2.5), round(3.5), round(2.675, 2))
```

### Answer

It prints the line below. `round` sends exact halves to the even number, and 2.675 is stored as slightly less than 2.675.

```text
2 4 2.67
```

**FAQ 15.1:** Why did my emoji crash when writing a file on Windows?

**Answer:** The default encoding could not represent it; pass `encoding="utf-8"`.

**FAQ 15.2:** Where is a relative file created?

**Answer:** In the current working directory, which may not be the folder of the script.

## 15.17 Common mistakes, best practices and revision

| Mistake | Do this instead |
|---|---|
| Arithmetic on the text from `input()` | Convert it first |
| Bare `except:` | Catch named exceptions |
| `random` for secrets | `secrets` |
| `float` for money | `Decimal` or integer paise |
| All logic at the top level | Functions plus `if __name__ == "__main__":` |

**Revision:** clean the input, validate it, compute in a function, save with an explicit encoding.

## References

- [`secrets`](https://docs.python.org/3/library/secrets.html), [`argparse`](https://docs.python.org/3/library/argparse.html), [`decimal`](https://docs.python.org/3/library/decimal.html), [`getpass`](https://docs.python.org/3/library/getpass.html)
- [NIST SP 800-63B, digital identity guidelines](https://pages.nist.gov/800-63-4/sp800-63b.html)
- [Typer](https://typer.tiangolo.com/) and [Rich](https://github.com/Textualize/rich)

These links were not re-opened for this chapter; library versions come from the package index on the research date.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Python course code](https://github.com/hiteshchoudhary/python-udemy) by Hitesh Choudhary, with corrections and additions.

</div>
