---
title: "Challenges: Automation"
description: "Challenges: Automation: a chapter of the Python handbook."
head: [{"tag":"title","content":"Challenges: Automation | Python notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"18. Challenges: Automation","order":19}
---

<nav class="doc-tabs" aria-label="Python documents" data-pagefind-ignore><a href="/python/handbook/" aria-current="true">Handbook</a><a href="/python/interview/">Interview</a><a href="/python/visual/">Visual guide</a><a href="/python/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python 3.13</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Python_Learning_Handbook.pdf">Handbook PDF</a></p>

**Course files:** `challenges/04_automation/` (4 programs, 3 images), and the course board

**Outputs checked with:** Python 3.13 on Windows

**Research date:** 2026-12-24

## 18.1 Working with files from code

**Concept.** Automation means letting a program do repetitive work: sorting, renaming, watching, monitoring. The course board lists `os`, `shutil`, "ignore folder" and a mapping from a destination folder to extensions.

| Task | Call |
|---|---|
| List a folder | `os.listdir(path)` or `Path(path).iterdir()` |
| Join paths | `os.path.join(a, b)` or `Path(a) / b` |
| File or folder? | `os.path.isfile`, `os.path.isdir` |
| Extension | `os.path.splitext(name)[1]` or `Path(name).suffix` |
| Create folders | `os.makedirs(path, exist_ok=True)` |
| Rename | `os.rename`, `os.replace` |
| Move or copy | `shutil.move`, `shutil.copy2` |

### ⚠️ Rules for any program that changes files

1. Try it on a **copy** of a folder first.
2. Offer a **dry run** that only prints what would happen.
3. Never overwrite without asking.
4. Keep a log so the change can be undone.

The programs below were run on copies of repository files inside a temporary folder. Nothing in your folders was moved or renamed.

## 18.2 File sorter (`day_01.py`)

The temporary folder held three images, a text file and a PDF. The folder typed is `.` (the current one).

**Course code:** [`challenges/04_automation/day_01.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/04_automation/day_01.py)

### Output

```text
Enter the folder path or leave blank: .
Moved : tasks.txt -> TextFiles/
Moved : test.pdf -> PDFs/
Moved : trip_1.jpg -> Images/
Moved : trip_2.jpg -> Images/
✅ sorting completed
```

**Explanation.** `EXTENSION_MAP` is the board's mapping. `get_destination_folder` lower-cases the extension, so `.JPG` also counts. `os.path.isfile` skips folders, which is the board's "ignore folder".

### Issues

- ⚠️ If the script sits in the folder it sorts, it moves itself to `Others/`. The comment in the code asks for this check.
- ⚠️ `shutil.move` onto an existing file **silently replaces it**:

```python
import shutil
from pathlib import Path

Path("docs").mkdir()
Path("docs/a.txt").write_text("old")
Path("a.txt").write_text("new")
shutil.move("a.txt", "docs/a.txt")
print(Path("docs/a.txt").read_text())
```

```text
new
```

- There is no preview and no undo. Section 18.9 has a safer version.

## 18.3 Batch renamer (`day_02.py`)

**Course code:** [`challenges/04_automation/day_02.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/04_automation/day_02.py)

### Output

```text
Enter folder path or learn blank for current folder: 
Enter base name for files: holiday
Enter extension name for files: .jpg
trip_1.jpg => holiday_1.jpg
trip_2.jpg => holiday_2.jpg
trip_3.jpg => holiday_3.jpg
Press (y) to confirm or (n) to rejecty
Renamed 3 files successfully
```

**Explanation.** The files with the chosen extension are sorted, the new names are **previewed**, and renaming happens only after `y`. This confirmation is good practice.

### Issues

- ⚠️ Sorting is alphabetical, so `img10` comes before `img2`. The code comment says sorting "will not do much".
- ⚠️ If a new name already exists, Windows raises `FileExistsError` half way through; Linux and macOS overwrite the file and it is lost.
- The extension filter is case-insensitive, but the new name uses the typed case.
- The optional undo is not written.

```python
import re

names = ["img1.jpg", "img10.jpg", "img2.jpg"]

def natural(name):
    return [int(part) if part.isdigit() else part.lower() for part in re.split(r"(\d+)", name)]

print(sorted(names))
print(sorted(names, key=natural))
```

```text
['img1.jpg', 'img10.jpg', 'img2.jpg']
['img1.jpg', 'img2.jpg', 'img10.jpg']
```

### Safer renaming with undo

```python
import json
from pathlib import Path

def rename_all(pairs, log):
    for old, new in pairs:
        if new.exists():
            raise FileExistsError(f"{new.name} already exists")
    for old, new in pairs:
        old.rename(new)
    log.write_text(json.dumps([[str(o), str(n)] for o, n in pairs]))

def undo(log):
    for old, new in reversed(json.loads(log.read_text())):
        Path(new).rename(old)

Path("a.jpg").write_text("A")
Path("b.jpg").write_text("B")
rename_all([(Path("a.jpg"), Path("x_1.jpg")), (Path("b.jpg"), Path("x_2.jpg"))], Path("undo.json"))
print(sorted(p.name for p in Path(".").glob("*.jpg")))
undo(Path("undo.json"))
print(sorted(p.name for p in Path(".").glob("*.jpg")))
```

```text
['x_1.jpg', 'x_2.jpg']
['a.jpg', 'b.jpg']
```

## 18.4 Folder watcher (`day_03.py`)

This program watches your real Downloads folder and moves files in it, so it was **not run**.

**Course code:** [`challenges/04_automation/day_03.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/04_automation/day_03.py)

**Concept.** `watchdog` reports file system **events**. You subclass `FileSystemEventHandler`, override `on_created`, and give the handler to an `Observer`, which runs in its own thread.

```bash
uv add watchdog        # or: pip install watchdog
```

### Issues

- ⚠️ `while True: pass` keeps one processor core 100% busy. Use `time.sleep(1)`.
- ⚠️ `on_created` fires when a download **starts**. Moving a half-written file can fail or break the download. Skip temporary names (`.crdownload`, `.part`) and wait until the size stops changing. Browsers usually rename the temporary file when done, so also handle `on_moved`.
- The task asks for ZIP files to go to `Archives/`; `.zip` and `.jpeg` are missing from `FILE_DESTS`.
- The message after a successful move is only a comment, and the bare `except` hides the reason for failure.

**The two missing pieces**, shown without watching anything:

```python
from pathlib import Path

DESTINATIONS = {".pdf": "PDFs", ".jpg": "Images", ".jpeg": "Images", ".png": "Images", ".zip": "Archives"}
PARTIAL = {".crdownload", ".part", ".tmp"}

def destination(name):
    suffix = Path(name).suffix.lower()
    return None if suffix in PARTIAL else DESTINATIONS.get(suffix, "Others")

for name in ("report.PDF", "photo.jpeg", "data.zip", "film.mp4.crdownload", "notes.md"):
    print(name, "->", destination(name))
```

```text
report.PDF -> PDFs
photo.jpeg -> Images
data.zip -> Archives
film.mp4.crdownload -> None
notes.md -> Others
```

## 18.5 System resource monitor (`day_04.py`)

This program loops until `Ctrl+C` and clears the screen, so it is shown without running.

**Course code:** [`challenges/04_automation/day_04.py`](https://github.com/hiteshchoudhary/python-udemy/blob/main/challenges/04_automation/day_04.py)

**Concept.** `psutil` reads processor, memory and disk figures in the same way on every operating system. `cpu_percent(interval=1)` measures for one second. `clear_screen` uses `os.name` to choose `cls` or `clear`.

**⚠️ Missing feature:** the task asks for a warning above 80%, and the code has none.

```python
def warnings(cpu, ram, limit=80):
    return [f"WARNING: {name} at {value}%" for name, value in (("CPU", cpu), ("RAM", ram)) if value > limit]

print(warnings(35.0, 91.2))
print(warnings(80, 50))
```

```text
['WARNING: RAM at 91.2%']
[]
```

**Other points:** `os.system` starts a shell every three seconds; printing `"\033[2J\033[H"` also clears most terminals. `disk_usage('/')` means the current drive on Windows.

## 18.6 Running automation on a schedule

| Method | Use it for |
|---|---|
| `while True` with `time.sleep` | experiments |
| `schedule` or APScheduler | timing inside a program that already runs |
| Task Scheduler (Windows), cron (Linux) | jobs that must survive a restart |
| A CI scheduled workflow | project tasks such as nightly tests |

A scheduled job should use absolute paths, log to a file, and exit with a non-zero code on failure.

## 18.7 Modern tools and alternatives

| Need | Standard library | Established |
|---|---|---|
| Paths and files | `pathlib`, `shutil`, `os` | |
| Watching folders | | `watchdog` 7.1; `watchfiles` 1.3 |
| System figures | `shutil.disk_usage` | `psutil` 7.2 |
| Command-line interface | `argparse` | `typer` |
| Logging | `logging` | `structlog` |
| Dashboards in the terminal | | `rich` 15 (live tables) |

`pathlib` is preferred for new path code. Desktop automation that moves the mouse is rarely needed by a backend developer and is not covered in the course repository. Versions are the latest on the research date.

## 18.8 Running other programs safely

Automation often calls other tools. Pass a **list** to `subprocess.run`, check the result, and set a timeout.

```python
import subprocess
import sys

result = subprocess.run([sys.executable, "-c", "print('done')"], capture_output=True,
                        text=True, timeout=30, check=True)
print(result.returncode, result.stdout.strip())
```

```text
0 done
```

⚠️ Do not use `shell=True` with text that a user supplied; it allows command injection.

## 18.9 Real-world industry implementation

### A. Basic: total size of each file type

```python
from collections import Counter
from pathlib import Path

for name, size in (("a.log", 10), ("b.log", 30), ("c.csv", 5)):
    Path(name).write_bytes(b"x" * size)

totals = Counter()
for path in Path(".").iterdir():
    if path.suffix in {".log", ".csv"}:
        totals[path.suffix] += path.stat().st_size
print(totals.most_common())
```

```text
[('.log', 40), ('.csv', 5)]
```

### B. Practical: logging instead of print

```python
import logging
import sys

logging.basicConfig(stream=sys.stdout, format="%(levelname)s %(name)s: %(message)s", level=logging.INFO)
log = logging.getLogger("sorter")
log.info("moved %s to %s", "a.pdf", "PDFs")
log.warning("skipped %s: already exists", "b.pdf")
```

```text
INFO sorter: moved a.pdf to PDFs
WARNING sorter: skipped b.pdf: already exists
```

### C. Production style: an organiser with dry run and no overwriting

```python
# file: organiser/src/organiser/__init__.py
```

```python
# file: organiser/src/organiser/core.py
import shutil
from pathlib import Path

FOLDERS = {".pdf": "PDFs", ".jpg": "Images", ".jpeg": "Images", ".png": "Images", ".txt": "TextFiles"}

def free_name(target: Path) -> Path:
    """Return target, or name_1, name_2 ... if it is taken."""
    candidate, number = target, 1
    while candidate.exists():
        candidate = target.with_stem(f"{target.stem}_{number}")
        number += 1
    return candidate

def plan(folder: Path):
    for path in sorted(folder.iterdir()):
        if path.is_file() and not path.name.startswith("."):
            destination = folder / FOLDERS.get(path.suffix.lower(), "Others") / path.name
            yield path, free_name(destination)

def organise(folder: Path, dry_run: bool = True):
    moves = list(plan(folder))
    if not dry_run:
        for source, target in moves:
            target.parent.mkdir(exist_ok=True)
            shutil.move(source, target)
    return moves
```

```python
# file: organiser/tests/test_core.py
from organiser.core import organise

def test_dry_run_changes_nothing(tmp_path):
    (tmp_path / "a.pdf").write_text("x")
    assert len(organise(tmp_path)) == 1
    assert (tmp_path / "a.pdf").exists()

def test_existing_file_is_not_overwritten(tmp_path):
    (tmp_path / "PDFs").mkdir()
    (tmp_path / "PDFs" / "a.pdf").write_text("old")
    (tmp_path / "a.pdf").write_text("new")
    organise(tmp_path, dry_run=False)
    assert (tmp_path / "PDFs" / "a.pdf").read_text() == "old"
    assert (tmp_path / "PDFs" / "a_1.pdf").read_text() == "new"
```

### D. Why it is written this way

| Choice | Reason |
|---|---|
| `plan` separate from `organise` | The same list drives the preview and the real run |
| Dry run by default | A mistake costs nothing |
| `free_name` | Nothing is ever replaced |
| `tmp_path` in tests | Tests never touch real folders |

**Behind an API:** file organising is normally not an HTTP endpoint. A backend uses the same pattern in background workers that process uploads.

**In GenAI/RAG work** a watcher can notice new documents and queue them for parsing and embedding. Treat file names and contents from outside as untrusted input.

**Real project to study:** [tfeldmann/organize](https://github.com/tfeldmann/organize), a file management automation tool written in Python.

## 18.10 Practice questions with solutions

**Practice question 18.1:** List only the files (not folders) in the current folder, sorted by name.

### Solution

```python
from pathlib import Path

Path("sub").mkdir()
for name in ("b.txt", "a.txt"):
    Path(name).touch()
print(sorted(p.name for p in Path(".").iterdir() if p.is_file() and p.suffix == ".txt"))
```

```text
['a.txt', 'b.txt']
```

**Practice question 18.2:** Add today's date in front of a file name without renaming anything.

### Solution

```python
from datetime import date
from pathlib import Path

def dated(path, day):
    return path.with_name(f"{day.isoformat()}_{path.name}")

print(dated(Path("report.pdf"), date(2026, 12, 24)))
```

```text
2026-12-24_report.pdf
```

**Practice question 18.3:** Find duplicate files by their content.

### Solution

```python
import hashlib
from collections import defaultdict
from pathlib import Path

for name, text in (("1.txt", "chai"), ("2.txt", "code"), ("3.txt", "chai")):
    Path(name).write_text(text)

groups = defaultdict(list)
for path in sorted(Path(".").glob("[0-9].txt")):
    groups[hashlib.sha256(path.read_bytes()).hexdigest()].append(path.name)
print([names for names in groups.values() if len(names) > 1])
```

```text
[['1.txt', '3.txt']]
```

## 18.11 Interview preparation and FAQs

### Beginner

**Interview question 18.1:** What is the difference between `os.rename` and `shutil.move`?

### Answer

`rename` renames within one drive; `move` also works across drives by copying and deleting.

**Follow-up question:** Which keeps file times when copying, `copy` or `copy2`?

**Follow-up answer:** `copy2`.

**Interview question 18.2:** What does `exist_ok=True` do in `os.makedirs`?

### Answer

It avoids an error when the folder already exists.

### Intermediate

**Interview question 18.3:** What is a dry run and why offer one?

### Answer

A run that reports the actions without doing them, so mistakes are seen before they cost anything.

**Interview question 18.4:** Why is a busy loop such as `while True: pass` a problem?

### Answer

It uses a whole processor core doing nothing.

**Follow-up question:** What should replace it?

**Follow-up answer:** `time.sleep`, or a blocking wait such as `observer.join()`.

### Advanced

**Interview question 18.5:** How do you know a file has finished being written?

### Answer

Have the writer create a temporary name and rename it when done; otherwise wait until size and modification time are stable.

**Follow-up question:** Why is the rename better?

**Follow-up answer:** A rename on one drive is atomic, so there is no guessing.

### Scenario-based

**Interview question 18.6:** A nightly job works when you run it but fails from the scheduler. What do you check?

### Answer

The working directory, relative paths, environment variables, the Python executable and the account permissions.

**Interview question 18.7:** A rename job stopped half way. How should it have been designed?

### Answer

Check all targets first, log every change, make it safe to run again, and provide undo.

### Tricky

**Interview question 18.8:** What does the following code print, and why?

```python
import os.path

print(os.path.splitext("archive.tar.gz"))
print(os.path.splitext(".env"))
```

### Answer

It prints the lines below. Only the last extension is split off, and a leading dot belongs to the name, so `.env` has no extension.

```text
('archive.tar', '.gz')
('.env', '')
```

**FAQ 18.1:** Does `os.listdir` return files in a fixed order?

**Answer:** No order is guaranteed; sort the result when order matters.

**FAQ 18.2:** Can a moved file be undone automatically?

**Answer:** Only if you recorded where it came from.

## 18.12 Common mistakes, best practices and revision

| Mistake | Do this instead |
|---|---|
| Testing on real folders | Use a temporary folder |
| Overwriting without noticing | Check the target first |
| `while True: pass` | `time.sleep(1)` |
| Moving files still being downloaded | Skip partial files and wait |
| Relative paths in scheduled jobs | Absolute paths |

**Revision:** list, decide, preview, act, log.

## References

- [`pathlib`](https://docs.python.org/3/library/pathlib.html), [`shutil`](https://docs.python.org/3/library/shutil.html), [`subprocess`](https://docs.python.org/3/library/subprocess.html), [`logging`](https://docs.python.org/3/library/logging.html)
- [watchdog](https://python-watchdog.readthedocs.io/)
- [psutil](https://psutil.readthedocs.io/)

These links were not re-opened for this chapter; library versions come from the package index on the research date.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Python course code](https://github.com/hiteshchoudhary/python-udemy) by Hitesh Choudhary, with corrections and additions.

</div>
