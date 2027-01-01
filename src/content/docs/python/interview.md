---
title: "Python interview questions"
description: "Python interview questions: Data types, functions, classes, async, Pydantic and real projects."
sidebar: {"label":"Interview questions","order":2}
head: [{"tag":"style","content":"html:root{--hue:210}"}]
---

<nav class="doc-tabs" aria-label="Python documents" data-pagefind-ignore><a href="/python/handbook/">Handbook</a><a href="/python/interview/" aria-current="true">Interview</a><a href="/python/visual/">Visual guide</a><a href="/python/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python 3.13</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Python_Interview_Answer_Guide.pdf">Interview questions PDF</a></p>

How to approach a question, how deep to go, and a spoken answer for each one.

## Part 1: The method

### The one rule

Answer the question that was asked, first and briefly. Then offer more. An interviewer can always ask for more, but cannot get back the minutes spent on something they did not ask.

Every good answer is built in layers. Give the layers in order and stop as soon as the question is satisfied.

<div class="figure-wrap"><img class="figure" src="/img/python/layers.webp" width="1333" height="170" loading="lazy" decoding="async" alt="Answer layers"></div>

### The four depth levels

The times are a practical guide for spoken answers, not a rule. Follow the interviewer if they want something else.

| Level | Time | Layers | Use it for |
|---|---|---|---|
| Depth 1: quick fact | 10 to 20 seconds | 1 | yes or no, a single fact, a simple difference |
| Depth 2: explain | 30 to 60 seconds | 1 and 2 | most "what", "why" and "how" questions |
| Depth 3: discuss | 1 to 2 minutes | 1, 2 and 3 | comparisons with trade-offs, design choices, internals |
| Depth 4: work through | 2 to 5 minutes, as a conversation | clarify, approach, steps, trade-off, prevention | incidents, debugging, design, refactoring |

### Choosing the depth

<div class="figure-wrap"><img class="figure" src="/img/python/depth.webp" width="1208" height="604" loading="lazy" decoding="async" alt="Choosing the depth"></div>

Three things can move the level up or down by one:

- **The round.** A screening call wants short answers. A technical deep dive wants layers 3 and 4.
- **The role.** A fresher is expected to be correct and clear. A junior should add an example. A mid-level or senior candidate is expected to add trade-offs and failure cases without being asked.
- **The interviewer.** "Briefly" means Depth 1 or 2. "Walk me through" or "in detail" means go up.

### Where to stop

Stop when you have answered, given one reason and, at Depth 2 or above, one example. Then pause. If you want to show more, offer it in one sentence: "I can also explain how that works internally, if useful."

| What you notice | What to do |
|---|---|
| They nod and pick up the next question | Stop. It was enough. |
| "Why?" or "How does that work?" | Go one layer deeper on that point only |
| "Can you give an example?" | Show one short example, then stop |
| "In practice?" or "Where have you used it?" | Move to a real case from your work or project |
| They look away, check the time or start to interrupt | Finish your sentence and stop |
| You are repeating yourself or listing everything you know | Stop now |
| The next thing you want to say is something you are unsure of | Stop before it, or say clearly that you are not sure |

### Recognise the type of question

The first few words usually tell you the shape of answer that is wanted.

| Type | Signal words | Shape of the answer | Stop after |
|---|---|---|---|
| Definition | "What is ..." | one-line meaning, what it is for, tiny example | the example |
| Difference | "difference between", "X or Y" | the one difference that matters, then when to use each | when to use each |
| Mechanism | "How does ...", "What happens when ..." | the steps in order, then the consequence | the consequence |
| Choice | "When would you ...", "Why use ..." | your choice, the reason, when you would choose otherwise | the "otherwise" |
| Yes or no | "Does Python ...", "Can you ...", "Is ..." | yes or no first, then one sentence of precision | that sentence |
| Predict output | "What does this print?" | trace aloud, say the output, name the rule | the rule |
| Debugging | "... is slow / wrong / fails. Why?" | clarify, likely causes, how to check, fix, prevention | prevention |
| Design | "How would you build ..." | requirements, simple design, weak points, improvements | after trade-offs, then ask what to explore |
| Review | "This code is ... What do you do?" | what is wrong, why it matters, safe way to change it | how you keep behaviour the same |

### Weak, good and too much

**Question: What is the difference between a list and a tuple?**

| Answer | What the interviewer hears |
|---|---|
| Weak: "A list uses square brackets and a tuple uses round ones." | knows the syntax only |
| Good: "A list can change after creation and a tuple cannot. I use a list for a collection that grows and a tuple for a fixed record, and a tuple of hashable items can be a dictionary key." | correct, practical, finished |
| Too much: the above, then memory over-allocation, the history of tuples, named tuples and timing results | cannot tell what matters |

**Question: Does Python check type hints at runtime?**

| Answer | What the interviewer hears |
|---|---|
| Weak: "Type hints make Python statically typed." | wrong |
| Good: "No. Python stores them but does not enforce them. A type checker or a library such as Pydantic has to use them." | precise |
| Too much: a tour of the whole typing module | missed that this was a yes or no question |

### A worked debugging answer

**Question: An API endpoint became slow. What do you do?**

1. **Clarify** (one or two questions): "Is it slow for every request or only some? Did something change recently?"
2. **State the approach:** "I would measure before changing anything."
3. **Likely causes in order:** a missing index or many queries, a blocking call inside async code, a list scanned on every request, a slow external service without a timeout.
4. **How to check:** logs, timing of each step, a profiler.
5. **Fix and verify:** change one thing, measure again.
6. **Prevent:** a metric and an alert, or a test.

Stop there. Say which cause you would check first and let them steer.

### Output questions

- Read the whole snippet before saying anything.
- Say what each name refers to, and draw it if there is a board.
- Watch for shared mutable objects, defaults evaluated once, late binding in closures and used-up iterators.
- Give the output, then the rule behind it in one sentence.
- If unsure, trace line by line aloud. Careful reasoning earns credit even when the last step slips.

### Coding tasks

1. Repeat the task and ask about input size, empty input and invalid input.
2. Give a small example of input and expected output.
3. Say your approach and its cost before typing.
4. Write the simple correct version first.
5. Test it aloud with your example and one edge case.
6. Then, and only then, mention the improvement.

### When you do not know

Do not bluff. Say what you do know, say where your knowledge ends, and say how you would find out.

- "I have not used that directly. From how generators work, I would expect ... and I would confirm it in the documentation."
- "I am not sure of the exact name. The idea is ..."
- "Could you rephrase that? I want to make sure I answer the right thing."

It is fine to take a few seconds first: "Let me think about that for a moment."

### Practising

- Answer aloud, not in your head. Record yourself once a day.
- For each question below, say the first line from memory, then the addition.
- Time yourself against the depth level.
- Ask yourself the follow-up before looking at it.
- Change the answers into your own words. A memorised sentence is easy to notice and hard to defend.

## Chapter 1: Getting Started with Python and Its Environment

Each question shows its type and depth. **Say** is the direct answer; stop there if that satisfies them. **If interested** is the next layer. **Follow-up** is the likely follow-up. Numbers match the Python Learning Handbook, where the full explanation and code are.

Basics of the environment. Interviewers check that you know what happens when code runs and that you can work cleanly in a team. Keep definitions short; save detail for "works on my machine" questions.

### 1. Is Python a compiled language or an interpreted language?

*Q1.1 · Difference · Depth 2 (30 to 60 seconds)*

**Say:** It is both. CPython first compiles the source to bytecode, then its virtual machine runs that bytecode.

**If interested:** That is why a syntax error stops the whole file before any line runs.

**Follow-up:** What is the `__pycache__` folder? It is where CPython saves the compiled bytecode (`.pyc` files) of imported modules, so later runs start faster. It can be deleted safely and should not be committed.

### 2. Why do Python projects need dependency isolation?

*Q1.2 · Choice · Depth 2 (30 to 60 seconds)*

**Say:** Different projects need different versions of packages, and one shared install holds only one version of each.

**If interested:** An environment per project also makes the dependencies visible and keeps the system Python clean.

**Follow-up:** What does activating a virtual environment actually change? Mainly the `PATH`, so that `python` and `pip` refer to the environment's copies.

### 3. Two projects on one computer need different versions of the same package. What happens, and how do you solve it?

*Q1.3 · Debugging · Depth 3 (1 to 2 minutes)*

**Say:** In one shared environment the second install replaces the first, so one project can break. I give each project its own virtual environment.

**If interested:** I would also record the exact versions in a lockfile so the setup can be rebuilt.

**Follow-up:** Can one environment hold both versions? Not normally.

### 4. What is the difference between a module and a package in Python?

*Q1.4 · Difference · Depth 1 (10 to 20 seconds)*

**Say:** A module is a single Python file. A package is a folder of modules that can be imported.

**Stop:** Stop after the answer.

**Follow-up:** Is `__init__.py` required? Not since 3.3, but it is recommended.

### 5. What does the line `if __name__ == "__main__":` do, and why is it used?

*Q1.5 · Mechanism · Depth 2 (30 to 60 seconds)*

**Say:** It runs that block only when the file is executed directly, not when it is imported.

**If interested:** This works because `__name__` is "\_\_main\_\_" for the file you run and the module's name otherwise. It lets one file be both a script and a library.

**Follow-up:** What does it print when imported from `chai.py`? `chai`.

### 6. What is the difference between `venv` and `uv`?

*Q1.6 · Difference · Depth 2 (30 to 60 seconds)*

**Say:** `venv` only creates virtual environments and comes with Python. `uv` is a separate tool that also installs packages, locks versions and can manage Python itself.

**If interested:** I pick `uv` for new projects for speed and the lockfile.

**Follow-up:** When would you still use `venv`? When you cannot install extra tools.

### 7. What is the difference between a `requirements.txt` file and a `uv.lock` file?

*Q1.7 · Difference · Depth 2 (30 to 60 seconds)*

**Say:** `requirements.txt` is a list of packages that may or may not be fully pinned. `uv.lock` records the exact resolved version of every dependency, including indirect ones.

**If interested:** So the lockfile gives a repeatable install.

**Follow-up:** Should the lockfile be committed? Yes.

### 8. How do you make sure that development, CI and production use the same environment?

*Q1.8 · Design · Depth 3 (1 to 2 minutes)*

**Say:** Commit a lockfile and install from it everywhere, with the same Python version pinned.

**If interested:** CI should fail if the lockfile is out of date, and production should use the same artifact that CI tested.

**Follow-up:** How do you upgrade safely? Upgrade one package, run tests, review the lockfile change.

### 9. What is the difference between the `--locked` and `--frozen` options of `uv sync`?

*Q1.9 · Difference · Depth 2 (30 to 60 seconds)*

**Say:** `--locked` fails if the lockfile no longer matches `pyproject.toml`. `--frozen` installs from the lockfile without checking that.

**If interested:** So I use `--locked` in CI, because it catches a forgotten lock update.

**Follow-up:** Which for CI? `--locked`, so a stale lockfile is caught.

### 10. Why is `python -m pip` safer than calling `pip` directly?

*Q1.10 · Choice · Depth 2 (30 to 60 seconds)*

**Say:** `python -m pip` installs into exactly the interpreter you name. A bare `pip` may belong to a different Python on the `PATH`.

**Follow-up:** How do you find which Python is running? `sys.executable`.

### 11. Which information belongs in a `pyproject.toml` file?

*Q1.11 · Definition · Depth 2 (30 to 60 seconds)*

**Say:** The project's name and version, the required Python version, its dependencies, the build system and tool settings.

**If interested:** It states what you need; the lockfile states what you got.

**Follow-up:** Does it replace the lockfile? No: it says what is allowed; the lockfile says what is used.

### 12. How does Python find the module named in an `import` statement?

*Q1.12 · Mechanism · Depth 2 (30 to 60 seconds)*

**Say:** It first checks `sys.modules` for an already imported module, then built-ins, then searches the folders on `sys.path` in order.

**If interested:** The first match wins, so a local file can hide a library.

**Follow-up:** Why is naming your file `random.py` risky? It can hide the standard module.

### 13. A module is imported twice by the same program. How many times does its code run?

*Q1.13 · Mechanism · Depth 1 (10 to 20 seconds)*

**Say:** Once. The module object is cached in `sys.modules` and reused.

**Stop:** Stop after the answer.

**Follow-up:** When would it run twice? Run as a script and also imported under its own name.

### 14. What causes a circular import, and how do you fix one?

*Q1.14 · Debugging · Depth 3 (1 to 2 minutes)*

**Say:** Two modules import each other, so one sees the other half-loaded. The fix is usually to move the shared code into a third module.

**If interested:** Other options are importing the module instead of a name, or importing inside the function, but I treat those as workarounds.

**Follow-up:** Why can `import a` work where `from a import x` fails? The name `x` may not exist yet.

### 15. A program works on your laptop but fails on the server. What do you check?

*Q1.15 · Debugging · Depth 4 (2 to 5 minutes)*

**Say:** I compare the environments: Python version, package versions, environment variables and configuration, file paths, operating system, and data.

**If interested:** I start from the exact error and logs, reproduce it in a clean environment or container, fix the cause, then lock versions so it cannot drift again.

**Stop:** Start by asking one clarifying question, then pause between steps.

**Follow-up:** How do you prevent it? Lockfile, container image, CI.

### 16. You get `ModuleNotFoundError` immediately after installing the package. Why can this happen, and what do you do?

*Q1.16 · Debugging · Depth 3 (1 to 2 minutes)*

**Say:** Usually the package was installed into a different interpreter from the one running the code. I check `sys.executable` and install with `python -m pip`.

**If interested:** It can also be that the install name and import name differ, or a local file shadows the package.

**Follow-up:** What if the install name differs from the import name? `beautifulsoup4` is imported as `bs4`.

### 17. An API key has been committed to a Git repository. What do you do?

*Q1.17 · Debugging · Depth 4 (2 to 5 minutes)*

**Say:** First revoke and replace the key, because it must be treated as leaked. Then remove it from the code and history, and check the usage logs.

**If interested:** To prevent it: keep secrets out of the repository, use a secret manager, and add secret scanning.

**Stop:** Start by asking one clarifying question, then pause between steps.

**Follow-up:** Where should keys live in production? A secret manager or platform environment variables.

### 18. What does the following code print, and why?

*Q1.18 · Predict output · Depth 2 (30 to 60 seconds)*

```python
def greet():
    print("hi")

result = greet()
print(result)
```

```text
hi
None
```

**Why:** `print` shows text; without `return`, a function returns `None`.

**Follow-up:** What is the difference between `print` and `return`? `print` shows text on the screen; `return` hands a value back to the caller, which can store or reuse it.

### 19. Does Python check type hints while the program is running?

*Q1.19 · Yes or no · Depth 2 (30 to 60 seconds)*

**Say:** No. Python stores type hints but does not enforce them while running.

**If interested:** A type checker such as mypy reads them before running, and libraries such as Pydantic choose to validate with them.

**Follow-up:** Why does FastAPI then reject bad input? It validates using the hints, through Pydantic.

### 20. Should I delete and recreate a broken environment?

*Depth 1*

**Say:** Yes. It is disposable if your dependency file is correct.

### 21. Do I need Conda?

*Depth 1*

**Say:** Usually not for backend work. It helps when you need non-Python scientific libraries.

### 22. Can I use `uv` with an existing `requirements.txt`?

*Depth 1*

**Say:** Yes: `uv pip install -r requirements.txt`, or `uv add -r requirements.txt` inside a uv project.

## Chapter 2: Python Data Types

Data types. The favourite area for output questions and follow-ups. State the rule in one sentence, then prove it with a two-line example.

### 23. What is the difference between a mutable object and an immutable object?

*Q2.1 · Difference · Depth 2 (30 to 60 seconds)*

**Say:** A mutable object can change in place and keep the same identity, like a list or dictionary. An immutable one cannot; "changing" it makes a new object, like with a string or tuple.

**If interested:** This matters when two names refer to one list: a change shows through both.

**Follow-up:** Name two mutable types and two immutable types. Mutable: `list` and `dict`. Immutable: `str` and `tuple`.

### 24. When should you use a list, a tuple, a set or a dictionary?

*Q2.2 · Choice · Depth 2 (30 to 60 seconds)*

**Say:** A list for an ordered collection that changes, a tuple for a fixed group, a set for unique items and fast membership, a dictionary to look values up by key.

**Follow-up:** Which gives the fastest membership test? `set` and `dict`.

### 25. What is the difference between the `==` operator and the `is` operator?

*Q2.3 · Difference · Depth 1 (10 to 20 seconds)*

**Say:** `==` compares values. `is` checks whether both names refer to the same object.

**Stop:** Stop after the answer.

**Follow-up:** When should you use `is`? With `None` and other singletons.

### 26. Why does `0.1 + 0.2 != 0.3` evaluate to `True`?

*Q2.4 · Mechanism · Depth 2 (30 to 60 seconds)*

**Say:** Floats are stored as binary fractions, so 0.1 and 0.2 are approximations and their sum is slightly off 0.3.

**If interested:** I compare with `math.isclose`, and use `Decimal` for money.

**Follow-up:** How would you store amounts of money? As `Decimal` values built from strings, or as whole numbers of the smallest unit, such as paise.

### 27. What is wrong with using a mutable object as a default argument?

*Q2.5 · Mechanism · Depth 2 (30 to 60 seconds)*

**Say:** The default is created once, when the function is defined, so every call shares the same object.

**If interested:** The fix is `None` as the default and creating the list inside.

**Follow-up:** How do dataclasses handle this? `field(default_factory=list)`.

### 28. What is the difference between a shallow copy and a deep copy?

*Q2.6 · Difference · Depth 2 (30 to 60 seconds)*

**Say:** A shallow copy makes a new outer object but keeps references to the same inner objects. A deep copy copies the inner objects too.

**If interested:** It only matters when there is nesting, such as a list of lists.

**Follow-up:** Does slicing `a[:]` copy deeply? No.

### 29. Which objects can be used as dictionary keys?

*Q2.7 · Definition · Depth 2 (30 to 60 seconds)*

**Say:** Any hashable object: its hash never changes during its life. Strings, numbers and tuples of hashable items work; lists, sets and dictionaries do not.

**Follow-up:** Is `([1], 2)` hashable? No, it contains a list.

### 30. What is the difference between the list methods `append` and `extend`?

*Q2.8 · Difference · Depth 1 (10 to 20 seconds)*

**Say:** `append` adds its argument as one item. `extend` adds each item of an iterable.

**Stop:** Stop after the answer.

**Follow-up:** What do they return? `None`.

### 31. What is the difference between `str` and `bytes`?

*Q2.9 · Difference · Depth 2 (30 to 60 seconds)*

**Say:** `str` is text made of Unicode characters; `bytes` is raw data. You encode text to send or save it and decode what you receive.

**If interested:** UTF-8 is the usual encoding, and I name it explicitly.

**Follow-up:** What is UTF-8? The most widely used way of encoding Unicode characters as bytes. It uses one to four bytes per character and matches ASCII for the basic characters.

### 32. How does a dictionary find a key so quickly?

*Q2.10 · Mechanism · Depth 2 (30 to 60 seconds)*

**Say:** It uses a hash table: the key's hash picks a slot and equality confirms the match, so lookup is constant time on average.

**If interested:** Keys with colliding hashes are handled by probing other slots, which is why the worst case is slower.

**Follow-up:** Why must dictionary keys be immutable in practice? The dictionary places a key according to its hash. If the key changed, its hash would change and the entry could no longer be found.

### 33. Why can `a is b` sometimes be `True` for two equal integers?

*Q2.11 · Mechanism · Depth 2 (30 to 60 seconds)*

**Say:** CPython reuses some objects, such as small integers, so two names can point to the same one.

**If interested:** It is an implementation detail, so I compare values with `==`.

**Follow-up:** What should you use instead? `==`.

### 34. How does CPython free memory that is no longer used?

*Q2.12 · Mechanism · Depth 3 (1 to 2 minutes)*

**Say:** Mainly by reference counting: when an object's count drops to zero it is freed. A garbage collector also finds cycles that counting cannot.

**Follow-up:** Can two lists refer to each other? Yes, that is a cycle.

### 35. An API endpoint that checks each request against a blocklist is slow. What would you change?

*Q2.13 · Debugging · Depth 3 (1 to 2 minutes)*

**Say:** I would check what holds the blocklist. If it is a list, every request scans it, so I would load it into a set once.

**If interested:** If it is too big for memory, use an indexed database or Redis. I would measure before and after.

**Follow-up:** And if it does not fit in memory? A database index or Redis.

### 36. Invoice totals are wrong by one paisa. What is the likely cause, and how do you fix it?

*Q2.14 · Debugging · Depth 3 (1 to 2 minutes)*

**Say:** Most likely floats were used for money. I would use `Decimal` built from strings, or store integer paise.

**If interested:** I would also agree where rounding happens and add a test with the failing amounts.

**Follow-up:** At which point should rounding happen? At clearly defined business points, such as each invoice line or the final total, using one agreed rounding rule. Do not round intermediate values arbitrarily.

### 37. What does the following code print, and why?

*Q2.15 · Predict output · Depth 2 (30 to 60 seconds)*

```python
t = ([1], 2)
t[0].append(3)
print(t)
```

```text
([1, 3], 2)
```

The tuple still refers to the same list; the list changed.

### 38. What does the following code print, and why?

*Q2.16 · Predict output · Depth 2 (30 to 60 seconds)*

```python
print(True + True, {1: "a", True: "b"})
```

```text
2 {1: 'b'}
```

`True == 1` with the same hash, so they are one key.

### 39. Are Python strings arrays of characters?

*Depth 1*

**Say:** They are sequences, but there is no separate character type: `s[0]` is a string of length 1.

### 40. Is a `tuple` faster than a `list`?

*Depth 1*

**Say:** Slightly to create. Choose by meaning, not speed.

## Chapter 3: Conditionals

Conditionals. Questions look easy, so the marks are for precision: truthiness, what `and`/`or` return, and readable code.

### 41. What is the difference between using `elif` and writing a second `if`?

*Q3.1 · Difference · Depth 1 (10 to 20 seconds)*

**Say:** With `elif`, only the first true branch runs. A second `if` is tested on its own.

**Stop:** Stop after the answer.

**Follow-up:** Which of the two do you use when the cases are mutually exclusive? An `if`/`elif` chain, because at most one of its blocks can run.

### 42. Which values does Python treat as false in a condition?

*Q3.2 · Definition · Depth 2 (30 to 60 seconds)*

**Say:** `False`, `None`, zero of any numeric type, and empty containers such as "", [], {} and set().

**If interested:** A custom class can define `__bool__` or `__len__`.

**Follow-up:** Is `"False"` true? Yes, it is a non-empty string.

### 43. Does Python have a `switch` statement?

*Q3.3 · Yes or no · Depth 1 (10 to 20 seconds)*

**Say:** Not by that name. Since 3.10 there is `match`, and a dictionary is often used for simple mapping.

**Stop:** Stop after the answer.

**Follow-up:** Is there fall-through? No.

### 44. What values do the `and` and `or` operators return?

*Q3.4 · Mechanism · Depth 2 (30 to 60 seconds)*

**Say:** They return one of the operands, not necessarily a boolean. `or` gives the first truthy value, `and` the first falsy one, otherwise the last.

**If interested:** So `x or default` is a bug when 0 or "" is a valid value.

**Follow-up:** When is `x or default` a bug? When `0` or `""` is a valid value; test `is None`.

### 45. What is short-circuit evaluation?

*Q3.5 · Mechanism · Depth 2 (30 to 60 seconds)*

**Say:** Python stops evaluating as soon as the result is known.

**If interested:** So I put the guard first, as in `user and user.name`.

**Follow-up:** Why does the order of conditions matter? A cheap or protective test placed first can stop an expensive or unsafe one from running, for example `user is not None and user.is_active`.

### 46. Should you write `x is None` or `x == None`?

*Q3.6 · Yes or no · Depth 1 (10 to 20 seconds)*

**Say:** `x is None`, because `None` is a single object and `==` can be overridden.

**Stop:** Stop after the answer.

**Follow-up:** How should you test whether a flag is `True`? Just use the value itself, as in `if flag:`.

### 47. What is a chained comparison such as `1 < x < 10`?

*Q3.7 · Definition · Depth 1 (10 to 20 seconds)*

**Say:** It means `1 < x and x < 10`, with `x` evaluated only once.

**Stop:** Stop after the answer.

### 48. How is a `match` statement different from a chain of `==` comparisons?

*Q3.8 · Difference · Depth 2 (30 to 60 seconds)*

**Say:** `match` compares structure: it can unpack sequences, mappings and objects and bind names, with guards.

**If interested:** A bare name in a case captures the value instead of comparing, which is the usual trap.

**Follow-up:** How do you match a constant? A dotted name.

### 49. When would you replace a chain of `if` statements with a dictionary or with classes?

*Q3.9 · Choice · Depth 3 (1 to 2 minutes)*

**Say:** A dictionary when I am only mapping a key to a value or function. Classes when each case has several behaviours or new cases keep arriving.

**If interested:** The aim is to add a case without editing the old code.

**Follow-up:** What is the Open/Closed principle? Code should be open to extension but closed to modification: you add behaviour, for example a new class or dictionary entry, without rewriting tested code.

### 50. A function has five levels of nested conditions. How do you improve it?

*Q3.10 · Review · Depth 3 (1 to 2 minutes)*

**Say:** I would use guard clauses that return early, combine related conditions, and move blocks into well-named functions.

**If interested:** First I would write tests, so I can prove behaviour did not change.

**Follow-up:** How do you make sure behaviour did not change? Tests first.

### 51. A new payment type was added and some requests silently did nothing. How do you prevent this?

*Q3.11 · Debugging · Depth 4 (2 to 5 minutes)*

**Say:** The code has no final branch, so an unknown type falls through. I would add an `else` that raises a clear error and log it.

**If interested:** Using an `Enum` or a dispatch table plus a test for every type stops it happening again.

**Stop:** Start by asking one clarifying question, then pause between steps.

**Follow-up:** Why is silently doing nothing dangerous? The caller believes the work succeeded, so data is lost and the fault is found late with no log to explain it.

### 52. What does the following code print, and why?

*Q3.12 · Predict output · Depth 2 (30 to 60 seconds)*

```python
x = 0
if x:
    print("yes")
elif x == False:
    print("zero equals False")
```

```text
zero equals False
```

### 53. What does the following code print, and why?

*Q3.13 · Predict output · Depth 2 (30 to 60 seconds)*

```python
print("apple" < "banana", "Zebra" < "apple")
```

```text
True True
```

Strings compare by Unicode value; upper-case letters come first.

### 54. Can I write an `if` on one line?

*Depth 1*

**Say:** Python allows it, but two lines read better.

### 55. Is `match` faster than `if`?

*Depth 1*

**Say:** Do not choose it for speed; choose it for clarity.

## Chapter 4: Loops

Loops. Expect output questions and one about performance. Say the complexity when a loop hides another loop.

### 56. When do you use a `for` loop and when a `while` loop?

*Q4.1 · Difference · Depth 1 (10 to 20 seconds)*

**Say:** `for` when I am going through a collection or a known range; `while` when I repeat until a condition changes.

**Stop:** Stop after the answer.

**Follow-up:** How do you avoid an infinite `while` loop? Make sure every pass moves towards making the condition false, and add a maximum number of attempts when the outcome depends on something outside the program.

### 57. What is the difference between `break` and `continue`?

*Q4.2 · Difference · Depth 1 (10 to 20 seconds)*

**Say:** `break` leaves the loop; `continue` skips to the next pass.

**Stop:** Stop after the answer.

**Follow-up:** What about nested loops? Only the innermost.

### 58. Is the stop value of `range` included in the sequence?

*Q4.3 · Yes or no · Depth 1 (10 to 20 seconds)*

**Say:** No, `range` stops before the stop value.

**Stop:** Stop after the answer.

**Follow-up:** How do you count down? A negative step.

### 59. When does the `else` block of a loop run?

*Q4.4 · Mechanism · Depth 1 (10 to 20 seconds)*

**Say:** When the loop finishes without hitting `break`.

**If interested:** A typical use is "searched everything and found nothing".

**Stop:** Stop after the answer.

### 60. What is the difference between an iterable and an iterator?

*Q4.5 · Difference · Depth 2 (30 to 60 seconds)*

**Say:** An iterable can give you an iterator. An iterator produces items one at a time with `next` and is used up once.

**If interested:** A list is iterable but not an iterator.

**Follow-up:** Why is the last list empty? The iterator is used up.

### 61. Why should you not modify a list while looping over it?

*Q4.6 · Mechanism · Depth 2 (30 to 60 seconds)*

**Say:** Items shift position while the loop keeps counting, so some are skipped.

**If interested:** I loop over a copy or build a new list.

**Follow-up:** What happens with a dictionary? Changing its size raises `RuntimeError`.

### 62. What does `zip` do when the sequences have unequal lengths?

*Q4.7 · Mechanism · Depth 1 (10 to 20 seconds)*

**Say:** It stops at the shortest one without any error.

**If interested:** `strict=True` makes it raise instead.

**Stop:** Stop after the answer.

**Follow-up:** What if you want the longest? `itertools.zip_longest`.

### 63. Why do all of the functions created in the following loop return 2?

*Q4.8 · Predict output · Depth 2 (30 to 60 seconds)*

```python
late = [lambda: i for i in range(3)]
bound = [lambda i=i: i for i in range(3)]
print([f() for f in late], [f() for f in bound])
```

```text
[2, 2, 2] [0, 1, 2]
```

The first set looks `i` up when called (late binding); a default argument captures the value.

**Follow-up:** Where does this appear? Creating callbacks or tasks in loops.

### 64. What is the time complexity of running a membership test inside a loop?

*Q4.9 · Mechanism · Depth 2 (30 to 60 seconds)*

**Say:** A list membership test is linear, so inside a loop the total is O(n times m).

**If interested:** Turning the list into a set first makes it about O(n plus m), at the cost of memory.

**Follow-up:** What does the set cost? Memory.

### 65. How do you process a file that is too large to fit in memory?

*Q4.10 · Design · Depth 3 (1 to 2 minutes)*

**Say:** Process it line by line or in chunks so only a small part is in memory.

**If interested:** Generators let me chain the steps; for heavy analysis I would use a tool built for it, such as DuckDB.

**Follow-up:** What are generators used for? Producing values one at a time, so a large or endless stream can be processed without holding it all in memory (Chapter 8).

### 66. A background job is stuck in a `while True` loop. What do you check?

*Q4.11 · Debugging · Depth 4 (2 to 5 minutes)*

**Say:** I check what should end the loop and whether that value ever changes, and whether an error is being swallowed inside it.

**If interested:** I would add a timeout or attempt limit, a sleep between tries, logging and a test that it stops.

**Stop:** Start by asking one clarifying question, then pause between steps.

**Follow-up:** How would you test that the loop stops? Replace the external check with a fake that succeeds, fails or never succeeds, and assert that the loop ends with the expected result and number of attempts.

### 67. A request that sends 10,000 emails times out. How do you fix it?

*Q4.12 · Design · Depth 4 (2 to 5 minutes)*

**Say:** Do not send inside the request. Put the job on a queue, reply at once, and let workers send in batches.

**If interested:** Retries need a record of what was sent, so nobody gets the email twice.

**Stop:** Start by asking one clarifying question, then pause between steps.

**Follow-up:** How do you avoid sending twice after a retry? Make the operation idempotent.

### 68. What does the following code print, and why?

*Q4.13 · Predict output · Depth 2 (30 to 60 seconds)*

```python
for i in range(3):
    i = 10
print(i)
```

```text
10
```

Reassigning `i` does not affect the iteration, and `i` still exists after the loop.

### 69. What does the following code print, and why?

*Q4.14 · Predict output · Depth 2 (30 to 60 seconds)*

```python
x = 0
while (x := x + 1) < 3:
    pass
print(x)
```

```text
3
```

### 70. Does Python have `do ... while`?

*Depth 1*

**Say:** No. Use `while True` with a `break`.

### 71. Are comprehensions always better than loops?

*Depth 1*

**Say:** Only for building a collection simply. Use a loop for side effects or complex logic.

## Chapter 5: Functions

Functions. Closures, defaults and argument passing are the usual probes. Draw the names and objects if you have a board.

### 72. What is the difference between a parameter and an argument?

*Q5.1 · Difference · Depth 1 (10 to 20 seconds)*

**Say:** A parameter is the name in the definition; an argument is the value passed in the call.

**Stop:** Stop after the answer.

**Follow-up:** What are keyword arguments? Arguments passed by naming the parameter, as in `f(size=2)`; their order then does not matter.

### 73. What is the difference between `print` and `return`?

*Q5.2 · Difference · Depth 1 (10 to 20 seconds)*

**Say:** `print` shows text on screen. `return` hands a value back to the caller.

**Stop:** Stop after the answer.

**Follow-up:** What does a function without `return` give? `None`.

### 74. What are `*args` and `**kwargs` in a function definition?

*Q5.3 · Definition · Depth 2 (30 to 60 seconds)*

**Say:** `*args` collects extra positional arguments into a tuple, and `**kwargs` collects extra keyword arguments into a dictionary.

**If interested:** In a call, the same symbols unpack a sequence or a dictionary.

**Follow-up:** What do `*` and `**` do in a call? Unpack.

### 75. Is Python pass-by-value or pass-by-reference?

*Q5.4 · Mechanism · Depth 2 (30 to 60 seconds)*

**Say:** Neither term fits exactly. Python passes a reference to the object, often called pass-by-assignment.

**If interested:** Mutating a list is seen by the caller; rebinding the parameter to a new list is not.

**Follow-up:** Give an example of a change the caller sees and of one it does not. Running `items.append(1)` inside the function changes the caller's list. Running `items = [0]` only rebinds the local name, so the caller sees nothing (section 5.8).

### 76. What is wrong with the definition `def f(items=[])`?

*Q5.5 · Mechanism · Depth 2 (30 to 60 seconds)*

**Say:** The list is created once at definition time and shared between calls.

**If interested:** Use `None` and create the list inside.

**Follow-up:** When are defaults evaluated? At definition.

### 77. What is a closure?

*Q5.6 · Definition · Depth 2 (30 to 60 seconds)*

**Say:** A function that remembers variables from the enclosing function, even after that function has returned.

**If interested:** Decorators and callbacks use this.

**Follow-up:** Where are they used? Decorators, factories.

### 78. What do `/` and `*` mean in a function signature?

*Q5.7 · Definition · Depth 2 (30 to 60 seconds)*

**Say:** Parameters before `/` can only be passed by position; parameters after `*` can only be passed by name.

**If interested:** Keyword-only flags keep calls readable.

**Follow-up:** Why make a flag keyword-only? So the call is readable.

### 79. When is it wrong to cache a function with `lru_cache`?

*Q5.8 · Choice · Depth 3 (1 to 2 minutes)*

**Say:** When the result can change over time, when the function has side effects, or when arguments are not hashable.

**If interested:** On methods it also keeps objects alive, and memory can grow if the size is unlimited.

**Follow-up:** How do you clear it? `cache_clear()`.

### 80. Why can deep recursion fail in Python?

*Q5.9 · Mechanism · Depth 2 (30 to 60 seconds)*

**Say:** Each call adds a stack frame and Python limits the depth, raising `RecursionError`.

**If interested:** I rewrite deep recursion as a loop with an explicit stack.

**Follow-up:** How do you fix it? Use a loop or an explicit stack.

### 81. What effect does a type hint have while the program is running?

*Q5.10 · Yes or no · Depth 2 (30 to 60 seconds)*

**Say:** None by itself. It is stored as information and not enforced.

**If interested:** Tools and frameworks such as FastAPI read it to check and convert data.

**Follow-up:** How does FastAPI use it? Parsing and validating requests.

### 82. A 300-line function is hard to test. How do you approach it?

*Q5.11 · Review · Depth 4 (2 to 5 minutes)*

**Say:** First I write tests around the current behaviour. Then I split it by responsibility: reading input, deciding, and doing the side effects.

**If interested:** I move one piece at a time and keep the pure logic free of I/O so it is easy to test.

**Stop:** Start by asking one clarifying question, then pause between steps.

**Follow-up:** How do you name the extracted pieces? With a verb and a noun that say what each does, such as `validate_order` or `calculate_total`.

### 83. Data from one user's request appears in another user's response. Where do you look?

*Q5.12 · Debugging · Depth 4 (2 to 5 minutes)*

**Say:** I look for shared state: module-level variables, mutable default arguments, class attributes and caches not keyed by user.

**If interested:** I would reproduce it with concurrent requests, fix by keeping data per request, and treat it as a security incident.

**Stop:** Start by asking one clarifying question, then pause between steps.

**Follow-up:** Why do globals break with several workers? Each process has its own copy.

### 84. What does the following code print, and why?

*Q5.13 · Predict output · Depth 2 (30 to 60 seconds)*

```python
def add(item, box=[]):
    box.append(item)
    return box

a = add(1)
b = add(2)
print(a, b, a is b)
```

```text
[1, 2] [1, 2] True
```

### 85. What does the following code print, and why?

*Q5.14 · Predict output · Depth 2 (30 to 60 seconds)*

```python
x = "global"

def outer():
    x = "outer"

    def inner():
        print(x)

    inner()
    x = "changed"
    inner()

outer()
```

```text
outer
changed
```

Closures look the name up when the inner function **runs**.

### 86. How long should a function be?

*Depth 1*

**Say:** Long enough to do one thing that its name describes.

### 87. Can a function return different types?

*Depth 1*

**Say:** Yes, but it makes callers' lives harder; prefer one type, or `X | None`.

## Chapter 6: Modules and Packages

Modules and packages. Practical questions. Show that you have debugged an import yourself.

### 88. What is the difference between a module and a package?

*Q6.1 · Difference · Depth 1 (10 to 20 seconds)*

**Say:** A module is one file; a package is a folder of modules.

**Stop:** Stop after the answer.

**Follow-up:** What is a library? A loose word for reusable code, which may be one module or several packages.

### 89. What is the difference between `import x` and `from x import y`?

*Q6.2 · Difference · Depth 2 (30 to 60 seconds)*

**Say:** `import x` binds the module name, so you write `x.y`. `from x import y` binds `y` directly.

**If interested:** Both run the whole module once.

**Follow-up:** Does `from` save memory? No.

### 90. Why do scripts use `if __name__ == "__main__":`?

*Q6.3 · Mechanism · Depth 1 (10 to 20 seconds)*

**Say:** So that code runs only when the file is executed, not when it is imported.

**Stop:** Stop after the answer.

**Follow-up:** Why does this matter for multiprocessing on Windows? Child processes import the main module again.

### 91. What is the purpose of `__all__` in a module or package?

*Q6.4 · Definition · Depth 1 (10 to 20 seconds)*

**Say:** It lists the names exported by `from module import *` and documents the public interface.

**Stop:** Stop after the answer.

**Follow-up:** Are other names private? No, only by convention.

### 92. What is the difference between absolute and relative imports?

*Q6.5 · Difference · Depth 2 (30 to 60 seconds)*

**Say:** An absolute import starts from the top-level package; a relative one starts with a dot from the current package.

**If interested:** I prefer absolute imports for clarity.

**Follow-up:** Which does PEP 8 prefer? Absolute.

### 93. What is stored in the `__pycache__` folder?

*Q6.6 · Definition · Depth 1 (10 to 20 seconds)*

**Say:** Compiled bytecode files that make later imports start faster. They are not committed.

**Stop:** Stop after the answer.

**Follow-up:** Should you commit it? No.

### 94. What is the difference between a wheel and a source distribution?

*Q6.7 · Difference · Depth 2 (30 to 60 seconds)*

**Say:** A wheel is already built and only needs to be copied into place. A source distribution must be built on your machine first.

**Follow-up:** Which of the two installs faster? The wheel, because it needs no build step.

### 95. What happens, step by step, when Python executes an `import` statement?

*Q6.8 · Mechanism · Depth 3 (1 to 2 minutes)*

**Say:** It checks `sys.modules`; if missing, it finds the module, creates the module object, adds it to `sys.modules`, then runs the code.

**If interested:** Adding it before running is what stops endless recursion in circular imports.

**Follow-up:** Why is it added before execution? To stop endless recursion on cycles.

### 96. Can a module be used as a singleton?

*Q6.9 · Choice · Depth 3 (1 to 2 minutes)*

**Say:** Yes, a module is cached, so everything importing it shares the same objects in one process.

**If interested:** Each worker process has its own copy, so shared state belongs in a database or cache.

**Follow-up:** And with four web workers? Four separate copies.

### 97. An application takes 8 seconds to start. What do you check?

*Q6.10 · Debugging · Depth 4 (2 to 5 minutes)*

**Say:** I measure first with `python -X importtime`, then look for heavy imports, network calls or data loading at module level.

**If interested:** I would load on demand or at a clear startup step, and watch that errors do not move to the first request.

**Stop:** Start by asking one clarifying question, then pause between steps.

**Follow-up:** What is the risk of lazy loading? Errors appear later.

### 98. Tests pass on your computer but CI cannot import your package. Why, and how do you fix it?

*Q6.11 · Debugging · Depth 3 (1 to 2 minutes)*

**Say:** CI installs only what is declared, while my machine may be importing from the current folder.

**If interested:** I package the project and install it; a `src/` layout makes this mistake show up early.

**Follow-up:** How does a `src/` layout help? Code under `src/` cannot be imported by accident from the current folder, so tests fail early unless the package is properly installed.

### 99. What does the following code print, and why?

*Q6.12 · Predict output · Depth 2 (30 to 60 seconds)*

```python
import sys
import math

del math
print("math" in sys.modules)
```

```text
True
```

`del` removes the name, not the loaded module.

### 100. You created a file named `email.py` and a library stopped working. Why?

*Q6.13 · Debugging · Depth 2 (30 to 60 seconds)*

**Say:** The file hides the standard library's `email` module, because my folder is searched first.

**If interested:** I rename it and delete the stale cache.

### 101. Should I edit `sys.path` in code?

*Depth 1*

**Say:** Avoid it; install your project instead.

## Chapter 7: Comprehensions

Comprehensions. Short answers. Readability is what is really being tested.

### 102. What is a list comprehension?

*Q7.1 · Definition · Depth 1 (10 to 20 seconds)*

**Say:** A short way to build a list from an iterable, with optional filtering.

**Stop:** Stop after the answer.

**Follow-up:** How would you write `[n * 2 for n in data if n > 0]` as a loop? Start with `result = []`, loop `for n in data:`, and inside `if n > 0:` call `result.append(n * 2)`.

### 103. How do you write each of the four kinds of comprehension?

*Q7.2 · Definition · Depth 2 (30 to 60 seconds)*

**Say:** Square brackets give a list, braces with one value a set, braces with key and value a dictionary, and round brackets a generator.

**Follow-up:** Is there a tuple comprehension? No; `tuple(...)` of a generator.

### 104. What is the difference between a list comprehension and a generator expression?

*Q7.3 · Difference · Depth 2 (30 to 60 seconds)*

**Say:** A list comprehension builds everything now. A generator expression produces items one at a time and can be read once.

**If interested:** I use the list when I need length, indexing or a second pass.

**Follow-up:** When do you need the list? Indexing, length, reuse.

### 105. How does a comprehension compare with `map` and `filter`?

*Q7.4 · Difference · Depth 2 (30 to 60 seconds)*

**Say:** They do the same job. A comprehension is usually easier to read, especially when it needs a lambda otherwise.

**If interested:** `map` is neat when a named function already exists.

**Follow-up:** What does `filter(None, ...)` do? Keeps truthy items.

### 106. In what order do the `for` clauses of a nested comprehension run?

*Q7.5 · Mechanism · Depth 1 (10 to 20 seconds)*

**Say:** Left to right, the same order as nested `for` loops.

**Stop:** Stop after the answer.

**Follow-up:** How is `[[... ] for ...]` different? It builds a nested list.

### 107. When is each part of a generator expression evaluated?

*Q7.6 · Mechanism · Depth 3 (1 to 2 minutes)*

**Say:** The first iterable is evaluated at once; everything else runs when the generator is consumed.

**If interested:** So a variable changed in between changes the result.

**Follow-up:** Why can this surprise you? Late binding.

### 108. Does `any` stop early when it is given a generator expression?

*Q7.7 · Yes or no · Depth 1 (10 to 20 seconds)*

**Say:** Yes, `any` stops at the first true value.

**Stop:** Stop after the answer.

**Follow-up:** Does `all` also stop early? Yes, `all` stops at the first false value.

### 109. How would you count the error lines in a 5 GB log file?

*Q7.8 · Design · Depth 3 (1 to 2 minutes)*

**Say:** Sum a generator over the file's lines, so only one line is in memory.

**If interested:** For two counts I make one pass with a loop or a `Counter`.

**Follow-up:** What if you need two different counts? One loop, or read twice.

### 110. A colleague has written a three-level comprehension. What do you say in the code review?

*Q7.9 · Review · Depth 2 (30 to 60 seconds)*

**Say:** I would say it is hard to read and ask for a loop or a named helper function.

**If interested:** I would say it kindly and show the clearer version.

### 111. What does the following code print, and why?

*Q7.10 · Predict output · Depth 2 (30 to 60 seconds)*

```python
data = [1, 2, 3]
print([x for x in data if x > 1], {x % 2 for x in data}, {} == set())
```

```text
[2, 3] {0, 1} False
```

### 112. What is wrong with writing `[print(x) for x in data]`?

*Q7.11 · Review · Depth 2 (30 to 60 seconds)*

**Say:** It builds a list of `None` just to print. A plain `for` loop says what is meant.

### 113. Can a comprehension use `break`?

*Depth 1*

**Say:** No. Use `itertools.takewhile` or a loop.

### 114. Can it handle exceptions?

*Depth 1*

**Say:** Not with `try` inside; move that into a function.

## Chapter 8: Generators

Generators. Explain "pause and resume" first. `send` and `close` only if asked.

### 115. What is a generator?

*Q8.1 · Definition · Depth 2 (30 to 60 seconds)*

**Say:** A function that uses `yield` to produce values one at a time, pausing between them.

**If interested:** It saves memory because nothing is built in advance.

**Follow-up:** What does calling it return? A generator object.

### 116. What is the difference between `yield` and `return`?

*Q8.2 · Difference · Depth 1 (10 to 20 seconds)*

**Say:** `yield` hands out a value and pauses; `return` ends the function.

**Stop:** Stop after the answer.

**Follow-up:** Can a function have both? Yes, section 8.6.

### 117. What is the difference between an iterable and an iterator?

*Q8.3 · Difference · Depth 2 (30 to 60 seconds)*

**Say:** An iterable can give an iterator; an iterator has `__next__`. A generator is both.

**Follow-up:** Can a list be passed to `next`? No.

### 118. Why must a generator be primed before you call `send` with a value?

*Q8.4 · Mechanism · Depth 2 (30 to 60 seconds)*

**Say:** `send` delivers a value to the `yield` where the generator is paused, so it must reach one first.

**Follow-up:** What does `send(None)` equal? `next`.

### 119. What does `yield from` do that a `for` loop with `yield` does not?

*Q8.5 · Mechanism · Depth 3 (1 to 2 minutes)*

**Say:** It also passes `send`, `throw` and `close` through, and gives back the inner generator's return value.

### 120. What happens when you call `close()` on a generator?

*Q8.6 · Mechanism · Depth 2 (30 to 60 seconds)*

**Say:** `GeneratorExit` is raised at the paused `yield`, so `finally` blocks can clean up.

**Follow-up:** May it yield again? No, `RuntimeError`.

### 121. When are the errors inside a generator raised?

*Q8.7 · Mechanism · Depth 2 (30 to 60 seconds)*

**Say:** When the generator is consumed, not when it is created.

**If interested:** So I validate in a normal function that then returns the generator.

**Follow-up:** How does this affect validation? Validate in a normal function that returns the generator.

### 122. How would you export a million database rows to a CSV file?

*Q8.8 · Design · Depth 4 (2 to 5 minutes)*

**Say:** Read rows from the database in batches and yield them into the CSV writer or a streaming response.

**If interested:** Mention keeping the connection open, handling a failure part way, and running very large exports as a background job.

**Stop:** Start by asking one clarifying question, then pause between steps.

**Follow-up:** What must stay open meanwhile? The database connection.

### 123. A report is empty the second time it is read from the same generator. Why?

*Q8.9 · Debugging · Depth 2 (30 to 60 seconds)*

**Say:** The generator was already used up. I create it again or keep a list.

### 124. What does the following code print, and why?

*Q8.10 · Predict output · Depth 2 (30 to 60 seconds)*

```python
g = (n for n in range(4))
print(2 in g, list(g))
```

```text
True [3]
```

`in` consumes items until it finds a match.

### 125. Is a generator faster than a list?

*Depth 1*

**Say:** Not necessarily; its advantage is memory and early results.

## Chapter 9: Decorators

Decorators. Start with "a function that wraps a function", then write the small skeleton if asked.

### 126. What is a decorator?

*Q9.1 · Definition · Depth 2 (30 to 60 seconds)*

**Say:** A function that takes a function and returns a new one that adds behaviour, without editing the original.

**If interested:** `@name` is short for `func = name(func)`.

**Follow-up:** What is the `@decorator` syntax short for? `f = decorator(f)`, applied straight after the function is defined.

### 127. Why would you use a decorator?

*Q9.2 · Choice · Depth 2 (30 to 60 seconds)*

**Say:** To keep one shared concern, such as logging, timing, permission checks or retries, in one place.

### 128. Why should a decorator use `functools.wraps`?

*Q9.3 · Mechanism · Depth 2 (30 to 60 seconds)*

**Say:** Without it the wrapper's name and docstring replace the original's.

**If interested:** Debuggers, documentation tools and frameworks rely on them.

**Follow-up:** Who relies on these? Debuggers, documentation tools, FastAPI signature inspection.

### 129. When does the decorator itself run, and when does the wrapper run?

*Q9.4 · Mechanism · Depth 2 (30 to 60 seconds)*

**Say:** The decorator runs once, when the function is defined. The wrapper runs on every call.

### 130. How do you write a decorator that accepts its own arguments?

*Q9.5 · Mechanism · Depth 3 (1 to 2 minutes)*

**Say:** Three layers: a function takes the arguments and returns a decorator, which returns the wrapper.

### 131. Can a class be used as a decorator?

*Q9.6 · Yes or no · Depth 2 (30 to 60 seconds)*

**Say:** Yes, any callable can be a decorator, so a class with `__call__` works. Classes can also be decorated.

**Follow-up:** Can you decorate a class? Yes, like `dataclass`.

### 132. How do you test a decorated function without running the decorator's behaviour?

*Q9.7 · Design · Depth 2 (30 to 60 seconds)*

**Say:** With `functools.wraps` I can call the original through `__wrapped__`.

**If interested:** Another way is to test the plain function before decorating it.

### 133. Twenty API endpoints repeat the same permission check. How do you remove the repetition?

*Q9.8 · Design · Depth 4 (2 to 5 minutes)*

**Say:** Put the check in one reusable place: a decorator, or in a web framework its dependency or middleware mechanism.

**If interested:** In FastAPI I prefer a dependency, because it can read the request and shows up in the documentation. Add tests that an unauthorised user is refused.

**Stop:** Start by asking one clarifying question, then pause between steps.

**Follow-up:** Why not a plain decorator? Dependencies are part of the documented signature and easy to override in tests.

### 134. A cached function returns out-of-date data. What do you do?

*Q9.9 · Debugging · Depth 3 (1 to 2 minutes)*

**Say:** Check what the cache key is and when entries expire. Then clear it on writes or add a time limit.

**If interested:** With several processes, a local cache differs per worker, so a shared cache may be needed.

### 135. What does the following code print, and why?

*Q9.10 · Predict output · Depth 2 (30 to 60 seconds)*

```python
def swap(func):
    return "not a function"

@swap
def f():
    pass

print(f)
```

```text
not a function
```

The name is bound to whatever the decorator returns.

### 136. Do decorators slow code down?

*Depth 1*

**Say:** Each adds one function call; usually negligible.

## Chapter 10: Object-Oriented Programming

Object-oriented programming. Give a small real example, not "a car is a vehicle" theory. Say when not to use inheritance.

### 137. What is the difference between a class and an object?

*Q10.3 · Difference · Depth 1 (10 to 20 seconds)*

**Say:** A class is the blueprint; an object is one instance made from it, with its own data.

**Stop:** Stop after the answer.

**Follow-up:** What is `self`? The instance on which the method was called; Python passes it as the first argument.

### 138. What does the `__init__` method do?

*Q10.4 · Mechanism · Depth 1 (10 to 20 seconds)*

**Say:** It sets up the attributes of an object that has just been created. It returns `None`.

**Stop:** Stop after the answer.

**Follow-up:** Can it return a value? Only `None`.

### 139. What is the difference between a class method and a static method?

*Q10.5 · Difference · Depth 2 (30 to 60 seconds)*

**Say:** A class method receives the class, so it is often an alternative constructor. A static method receives neither and is just a helper kept in the class.

**Follow-up:** Give one use for each. A class method suits an alternative constructor such as `from_string`; a static method suits a related helper such as `clean_ingredients`.

### 140. What is the difference between inheritance and composition?

*Q10.6 · Difference · Depth 3 (1 to 2 minutes)*

**Say:** Inheritance is "is a" and reuses a parent's behaviour. Composition is "has a" and builds from other objects.

**If interested:** I prefer composition because parts can be swapped and the classes stay loosely coupled.

**Follow-up:** Why favour composition? Looser coupling.

### 141. What is the difference between `__str__` and `__repr__`?

*Q10.7 · Difference · Depth 1 (10 to 20 seconds)*

**Say:** `__str__` is for users; `__repr__` is for developers and should be unambiguous.

**Stop:** Stop after the answer.

### 142. How does Python work out the Method Resolution Order (MRO)?

*Q10.8 · Mechanism · Depth 3 (1 to 2 minutes)*

**Say:** Python builds one consistent order: the class first, then parents left to right, with a shared base after its subclasses. This is C3 linearisation.

**If interested:** `super()` calls the next class in that order, not necessarily the direct parent.

**Follow-up:** What does `super()` call? The **next** class in the MRO, not necessarily the parent.

### 143. What does defining `__slots__` in a class do?

*Q10.9 · Mechanism · Depth 2 (30 to 60 seconds)*

**Say:** It fixes the set of attributes and removes the per-object `__dict__`, saving memory.

**If interested:** The cost is that you cannot add new attributes freely.

**Follow-up:** What does `__slots__` cost you? You cannot add new attributes to an instance, and inheritance needs care.

### 144. A class has 30 methods and 15 attributes. What do you do?

*Q10.10 · Review · Depth 4 (2 to 5 minutes)*

**Say:** It probably has several responsibilities. I group methods by the attributes they use and extract each group into its own class.

**If interested:** I add tests first, move one group at a time and keep the old interface while callers change.

**Stop:** Start by asking one clarifying question, then pause between steps.

**Follow-up:** How do you find where to split it? Look for groups of methods that use the same attributes, or that change for the same reason; each group is a candidate class.

### 145. Two users appear to share one shopping cart. What is the likely cause?

*Q10.11 · Debugging · Depth 3 (1 to 2 minutes)*

**Say:** A mutable object is shared: a list defined on the class, or a mutable default argument.

**If interested:** I create the cart inside `__init__` and add a test with two users.

### 146. What does the following code print, and why?

*Q10.12 · Predict output · Depth 2 (30 to 60 seconds)*

```python
class A:
    n = 0

x, y = A(), A()
x.n += 1
A.n = 5
print(x.n, y.n, A.n)
```

```text
1 5 5
```

`x.n += 1` created an instance attribute on `x`.

### 147. Do I need OOP for everything?

*Depth 1*

**Say:** No. Use classes for state with behaviour.

### 148. Are there private members?

*Depth 1*

**Say:** No; `_name` signals "internal".

## Chapter 11: Exceptions and File Handling

Exceptions and files. Show that you handle only what you can deal with and never hide errors.

### 149. What is the difference between a syntax error and an exception?

*Q11.3 · Difference · Depth 1 (10 to 20 seconds)*

**Say:** A syntax error stops the file from being compiled. An exception happens while the code is running.

**Stop:** Stop after the answer.

**Follow-up:** How do you read a traceback? Bottom line first.

### 150. When does a `finally` block run?

*Q11.4 · Mechanism · Depth 1 (10 to 20 seconds)*

**Say:** Always as the block is left, whether it succeeded, raised or returned.

**Stop:** Stop after the answer.

### 151. Why should you avoid a bare `except:`?

*Q11.5 · Choice · Depth 2 (30 to 60 seconds)*

**Say:** It also catches `KeyboardInterrupt` and `SystemExit` and hides real bugs.

**If interested:** I catch the specific exception I expect and let the rest surface.

**Follow-up:** What should you write instead? Name the exceptions you expect. If you must catch broadly, use `except Exception`, log it and re-raise.

### 152. What is the difference between the LBYL and EAFP styles?

*Q11.6 · Difference · Depth 2 (30 to 60 seconds)*

**Say:** LBYL checks first and then acts. EAFP just tries and handles the exception.

**If interested:** Python often prefers EAFP, which also avoids a gap between the check and the action.

### 153. How does the `with` statement work?

*Q11.7 · Mechanism · Depth 2 (30 to 60 seconds)*

**Say:** It calls `__enter__` at the start and `__exit__` at the end, even if an error occurs, so resources are released.

**If interested:** If `__exit__` returns `True`, the exception is suppressed.

**Follow-up:** What if `__exit__` returns `True`? The exception is suppressed.

### 154. What is the difference between `raise X from Y` and `raise X from None`?

*Q11.8 · Difference · Depth 2 (30 to 60 seconds)*

**Say:** `from Y` keeps the original error as the cause. `from None` hides it from the traceback.

### 155. When do you need an `ExceptionGroup`?

*Q11.9 · Choice · Depth 2 (30 to 60 seconds)*

**Say:** When several independent operations can fail together and I need to report all the errors, as with concurrent tasks.

### 156. An import job stops because of one bad row. How should it behave instead?

*Q11.10 · Design · Depth 4 (2 to 5 minutes)*

**Say:** Validate each row, process the good ones and record the bad ones with line number and reason.

**If interested:** Stop instead if the failure rate is high or partial data would be harmful; a transaction helps there.

**Stop:** Start by asking one clarifying question, then pause between steps.

**Follow-up:** When should the job stop instead of continuing? When the failure affects every row, such as a lost database connection or a wrong file format, or when partial data would be harmful.

### 157. Errors disappear without a trace in production. How do you find the cause?

*Q11.11 · Debugging · Depth 4 (2 to 5 minutes)*

**Say:** I look for bare or empty `except` blocks and unobserved background tasks, and make sure exceptions are logged with tracebacks.

**If interested:** I would add central error reporting and alerts, then a test for the failure path.

**Stop:** Start by asking one clarifying question, then pause between steps.

### 158. What does the following code print, and why?

*Q11.12 · Predict output · Depth 2 (30 to 60 seconds)*

```python
def f():
    try:
        return "try"
    finally:
        print("finally")

print(f())
```

```text
finally
try
```

### 159. Should every function have `try`?

*Depth 1*

**Say:** No. Catch where you can do something useful.

## Chapter 12: Threads and Multiprocessing

Threads and processes. First ask "waiting or calculating?". That one question shows judgement.

### 160. What is the difference between a thread and a process?

*Q12.1 · Difference · Depth 2 (30 to 60 seconds)*

**Say:** Threads share one process's memory and are light. Processes have separate memory and are heavier but isolated.

**If interested:** A crash in one process usually leaves the others running.

**Follow-up:** Which of the two is safer if one of them crashes? A process: its memory is separate, so a crash in one does not corrupt the others. A crashing thread can bring down its whole process.

### 161. What does the `join` method do?

*Q12.2 · Mechanism · Depth 1 (10 to 20 seconds)*

**Say:** It makes the caller wait until that thread or process finishes.

**Stop:** Stop after the answer.

### 162. What is the Global Interpreter Lock (GIL)?

*Q12.3 · Definition · Depth 3 (1 to 2 minutes)*

**Say:** A lock in standard CPython that lets only one thread run Python bytecode at a time.

**If interested:** Threads still help I/O-bound work because the lock is released while waiting. CPU-bound work needs processes.

**Follow-up:** Do threads help I/O? Yes, it is released while waiting.

### 163. Why does multiprocessing code need the `if __name__ == "__main__":` guard?

*Q12.4 · Mechanism · Depth 2 (30 to 60 seconds)*

**Say:** On Windows and macOS a new process imports the main module again, so without the guard it would start processes repeatedly.

### 164. Does the GIL make your code thread safe?

*Q12.5 · Yes or no · Depth 2 (30 to 60 seconds)*

**Say:** No. A thread can be switched between reading and writing, so shared data still needs a lock.

### 165. What are the costs of using multiprocessing?

*Q12.6 · Choice · Depth 2 (30 to 60 seconds)*

**Say:** Starting processes and copying data between them costs time and memory.

**If interested:** For small tasks this can be slower than one process.

**Follow-up:** When is it slower than one process? Many tiny tasks; use `chunksize`.

### 166. What changes for your code in free-threaded Python, without the GIL?

*Q12.7 · Choice · Depth 3 (1 to 2 minutes)*

**Say:** Threads can then run Python code on several cores, so race conditions that rarely showed may appear more often.

**If interested:** Shared data needs explicit locks, and C extensions must support the build.

### 167. How would you fetch 500 web pages efficiently and politely?

*Q12.8 · Design · Depth 4 (2 to 5 minutes)*

**Say:** Use async or a thread pool with a fixed concurrency limit, one shared session and timeouts.

**If interested:** Add rate limiting, retries with back-off, respect for robots.txt and the site's terms, and record failures.

**Stop:** Start by asking one clarifying question, then pause between steps.

### 168. An API endpoint that resizes large images slows down the whole service. What do you do?

*Q12.9 · Debugging · Depth 4 (2 to 5 minutes)*

**Say:** Resizing is CPU work, so I move it out of the request: a process pool or a task queue with workers.

**If interested:** I would limit upload size, measure before and after, and return the result later.

**Stop:** Start by asking one clarifying question, then pause between steps.

### 169. What does the following code print, and why?

*Q12.10 · Predict output · Depth 2 (30 to 60 seconds)*

```python
from multiprocessing import Process

value = []

def add():
    value.append(1)

if __name__ == "__main__":
    p = Process(target=add)
    p.start()
    p.join()
    print(value)
```

```text
[]
```

The child changed its own copy.

### 170. How many workers?

*Depth 1*

**Say:** For CPU work, about the number of cores. For I/O, more, limited by the other service.

## Chapter 13: Async Python

Async. Always mention that nothing happens until a coroutine is awaited, and that blocking calls freeze everything.

### 171. What is a coroutine?

*Q13.1 · Definition · Depth 1 (10 to 20 seconds)*

**Say:** A function declared with `async def` that can pause at `await` and resume later.

**Stop:** Stop after the answer.

### 172. What is the event loop?

*Q13.2 · Definition · Depth 2 (30 to 60 seconds)*

**Say:** The scheduler that runs coroutines and resumes each one when what it waits for is ready.

### 173. What is the difference between async code and threads?

*Q13.3 · Difference · Depth 2 (30 to 60 seconds)*

**Say:** Async switches tasks only at `await`, in one thread. Threads can be switched at any moment.

**If interested:** Neither speeds up pure CPU work in standard CPython.

**Follow-up:** Does async use several cores? No.

### 174. What is the difference between `asyncio.gather` and `asyncio.TaskGroup`?

*Q13.4 · Difference · Depth 3 (1 to 2 minutes)*

**Say:** Both run things concurrently. If one fails, `TaskGroup` cancels the others, while `gather` leaves them running.

**If interested:** So I use `TaskGroup` for related work.

### 175. What happens if you forget `await` when calling a coroutine?

*Q13.5 · Mechanism · Depth 2 (30 to 60 seconds)*

**Say:** The coroutine never runs, and Python warns that it was never awaited.

### 176. How does cancelling an asyncio task work?

*Q13.6 · Mechanism · Depth 3 (1 to 2 minutes)*

**Say:** `CancelledError` is raised inside the task at its next `await`. The task can clean up and should re-raise it.

### 177. Why should you keep a reference to a task made with `create_task`?

*Q13.7 · Mechanism · Depth 2 (30 to 60 seconds)*

**Say:** The event loop keeps only a weak reference, so an unreferenced task can be garbage collected before it finishes.

### 178. Under load, every endpoint of an async service becomes slow. What do you look for?

*Q13.8 · Debugging · Depth 4 (2 to 5 minutes)*

**Say:** A blocking call inside async code, such as `time.sleep`, `requests` or a sync database driver.

**If interested:** I find it with debug mode or profiling, replace it with an async library or move it to a thread, and load test again.

**Stop:** Start by asking one clarifying question, then pause between steps.

### 179. How would you process a hundred thousand URLs with asyncio?

*Q13.9 · Design · Depth 4 (2 to 5 minutes)*

**Say:** A queue with a fixed number of worker tasks, so only a limited number of requests run at once.

**If interested:** Add timeouts, limited retries, results written as they arrive and a way to resume.

**Stop:** Start by asking one clarifying question, then pause between steps.

### 180. What does the following code print, and why?

*Q13.10 · Predict output · Depth 2 (30 to 60 seconds)*

```python
import asyncio

async def f():
    return 1

coroutine = f()
print(type(coroutine).__name__)
coroutine.close()
```

```text
coroutine
```

### 181. Is async faster?

*Depth 1*

**Say:** It improves waiting time with many operations. It does not speed up calculation.

## Chapter 14: Pydantic

Pydantic. Answer in terms of the boundary: validate data as it enters, trust it inside.

### 182. Why do you need Pydantic when Python already has type hints?

*Q14.3 · Choice · Depth 2 (30 to 60 seconds)*

**Say:** Type hints are not checked at runtime. Pydantic validates and converts incoming data using them and raises `ValidationError`.

**Follow-up:** What exception on failure? `ValidationError`.

### 183. How do you create a model from a dictionary?

*Q14.4 · Definition · Depth 1 (10 to 20 seconds)*

**Say:** `Model(**data)`, or `Model.model_validate(data)`.

**Stop:** Stop after the answer.

### 184. What is the difference between a field validator and a model validator?

*Q14.5 · Difference · Depth 2 (30 to 60 seconds)*

**Say:** A field validator checks one field. A model validator sees several together, such as password and confirmation.

### 185. What is the difference between a `before` validator and an `after` validator?

*Q14.6 · Difference · Depth 2 (30 to 60 seconds)*

**Say:** A `before` validator receives the raw input; an `after` validator receives the already typed value.

### 186. Which important names changed between Pydantic version 1 and version 2?

*Q14.7 · Definition · Depth 2 (30 to 60 seconds)*

**Say:** `dict()` became `model_dump()`, `parse_obj` became `model_validate`, `@validator` became `@field_validator`, and `Config` became `model_config`.

**If interested:** Naming two or three is enough.

### 187. Why would you use a discriminated union?

*Q14.8 · Choice · Depth 3 (1 to 2 minutes)*

**Say:** When a field can be one of several models, a tag field picks the right one directly.

**If interested:** Errors are clearer and validation is faster.

### 188. When is it acceptable to skip validation?

*Q14.9 · Choice · Depth 3 (1 to 2 minutes)*

**Say:** Only for data the program has already validated itself, for example when performance is proven to matter.

**If interested:** Never for external input.

### 189. An API response includes password hashes. What is wrong, and how do you fix it?

*Q14.10 · Debugging · Depth 3 (1 to 2 minutes)*

**Say:** The response model includes the hash. I define a separate output model with only the safe fields.

**If interested:** I add a test on the response body and review whether it was exposed.

### 190. A language model returns broken JSON. How do you handle it?

*Q14.11 · Design · Depth 4 (2 to 5 minutes)*

**Say:** Validate the output against a schema, and on failure retry a limited number of times with the error message.

**If interested:** Use the provider's structured output feature where there is one, and have a fallback and logging.

**Stop:** Start by asking one clarifying question, then pause between steps.

### 191. What does the following code print, and why?

*Q14.12 · Predict output · Depth 2 (30 to 60 seconds)*

```python
from pydantic import BaseModel

class M(BaseModel):
    tags: list[str] = []
    n: int = "5"

a, b = M(), M()
a.tags.append("x")
print(b.tags, type(a.n).__name__)
```

```text
[] str
```

Pydantic copies mutable defaults, and it does **not** validate defaults unless `validate_default=True`.

### 192. Is assignment validated?

*Depth 1*

**Say:** Only with `validate_assignment=True`.

## Chapter 15: Challenges: Command-Line Utilities

Command-line exercises. Interviewers use them to hear about input checking, files and safety.

### 193. What type does `input()` return?

*Q15.1 · Yes or no · Depth 1 (10 to 20 seconds)*

**Say:** Always a string. I convert it and handle `ValueError`.

**Stop:** Stop after the answer.

**Follow-up:** How do you read a number safely? Convert inside `try` and catch `ValueError`, repeating until it works.

### 194. What is the difference between the file modes `"w"` and `"a"`?

*Q15.2 · Difference · Depth 1 (10 to 20 seconds)*

**Say:** `"w"` replaces the file's content; `"a"` adds to the end.

**Stop:** Stop after the answer.

### 195. Why should a bare `except:` be avoided?

*Q15.3 · Choice · Depth 2 (30 to 60 seconds)*

**Say:** It hides bugs and even catches Ctrl+C.

**If interested:** Catch the specific exception.

**Follow-up:** What should you write instead? Name the exceptions you expect, such as `except ValueError:`.

### 196. Why is `random` unsuitable for passwords and tokens?

*Q15.4 · Yes or no · Depth 2 (30 to 60 seconds)*

**Say:** Its output can be predicted. For secrets I use the `secrets` module.

### 197. How should a service store user passwords?

*Q15.5 · Design · Depth 3 (1 to 2 minutes)*

**Say:** Never store the password. Store a salted hash made with a slow algorithm such as Argon2id or bcrypt.

**If interested:** Slow hashing makes guessing expensive. Use a maintained library.

**Follow-up:** Why slow? It makes guessing many passwords expensive for an attacker who steals the hashes.

### 198. A bill-splitting feature loses one paisa on some bills. What is wrong and how do you fix it?

*Q15.6 · Debugging · Depth 3 (1 to 2 minutes)*

**Say:** Rounding each share loses the remainder. I work in paise with `divmod` and give the extra paise to some people.

**If interested:** A test should check that the shares add up to the total.

### 199. A script that asks questions must now run every night without a person. What do you change?

*Q15.7 · Design · Depth 4 (2 to 5 minutes)*

**Say:** Take inputs from arguments or configuration instead of `input()`, and log instead of print.

**If interested:** Return a non-zero exit code on failure, use absolute paths, and make a re-run safe.

**Stop:** Start by asking one clarifying question, then pause between steps.

### 200. What does the following code print, and why?

*Q15.8 · Predict output · Depth 2 (30 to 60 seconds)*

```python
print(round(2.5), round(3.5), round(2.675, 2))
```

It prints the line below. `round` sends exact halves to the even number, and 2.675 is stored as slightly less than 2.675.

```text
2 4 2.67
```

### 201. Why did my emoji crash when writing a file on Windows?

*Depth 1*

**Say:** The default encoding could not represent it; pass `encoding="utf-8"`.

### 202. Where is a relative file created?

*Depth 1*

**Say:** In the current working directory, which may not be the folder of the script.

## Chapter 16: Challenges: Data Handling (CSV, JSON, APIs, Encryption)

Data handling. Mention encoding, timeouts and what happens if the program stops half way.

### 203. What is the difference between `json.load` and `json.loads`?

*Q16.1 · Difference · Depth 1 (10 to 20 seconds)*

**Say:** `load` reads from a file object; `loads` parses a string.

**Stop:** Stop after the answer.

### 204. Why open CSV files with `newline=""`?

*Q16.2 · Mechanism · Depth 2 (30 to 60 seconds)*

**Say:** The `csv` module handles line endings itself; without it Windows can produce blank rows.

**If interested:** All values come back as strings.

**Follow-up:** Which value types does `csv.reader` return? Only strings.

### 205. What is the difference between encoding, encryption and hashing?

*Q16.3 · Difference · Depth 3 (1 to 2 minutes)*

**Say:** Encoding changes the format and anyone can reverse it. Encryption can be reversed with a key. Hashing is one-way.

**If interested:** Passwords are hashed, not encrypted.

**Follow-up:** Which one stores login passwords? Hashing, with a salt and a slow algorithm such as Argon2id.

### 206. What should every HTTP request in a program have?

*Q16.4 · Choice · Depth 2 (30 to 60 seconds)*

**Say:** A timeout, a status check and handling for network errors.

**If interested:** `requests` has no default timeout.

**Follow-up:** Does `requests` set a timeout by default? No, it can wait indefinitely.

### 207. How do you write a file so that a crash cannot corrupt it?

*Q16.5 · Design · Depth 3 (1 to 2 minutes)*

**Say:** Write to a temporary file in the same folder, then swap it in with `os.replace`.

**If interested:** That does not protect against two writers; that needs a lock or a database.

**Follow-up:** Does that also prevent two writers from overwriting each other? No. That needs a lock or a database.

### 208. How would you process a 10 GB CSV file?

*Q16.6 · Design · Depth 3 (1 to 2 minutes)*

**Say:** Stream it row by row or in chunks and never load it all.

**If interested:** For analysis, Polars or DuckDB.

### 209. An API key was pushed to a public repository. What do you do?

*Q16.7 · Debugging · Depth 4 (2 to 5 minutes)*

**Say:** Revoke and rotate the key first, then clean the code and history and check usage logs.

**If interested:** Deleting the commit alone is not enough. Add secret scanning.

**Stop:** Start by asking one clarifying question, then pause between steps.

### 210. A nightly import fails because one row is bad. How should it behave?

*Q16.8 · Design · Depth 4 (2 to 5 minutes)*

**Say:** Keep the good rows, report the bad ones with line numbers, and fail the job past an error threshold.

**If interested:** Make the import safe to re-run without duplicates.

**Stop:** Start by asking one clarifying question, then pause between steps.

### 211. What does the following code print, and why?

*Q16.9 · Predict output · Depth 2 (30 to 60 seconds)*

```python
import json

data = {1: "a", "t": (1, 2), "n": None}
print(json.loads(json.dumps(data)))
```

It prints the line below. JSON object keys are always strings and JSON has no tuple, so a round trip does not give back the same types.

```text
{'1': 'a', 't': [1, 2], 'n': None}
```

### 212. Is Fernet suitable for huge files?

*Depth 1*

**Say:** No. It holds the whole message in memory.

### 213. Can a virtual environment protect my `.env` file?

*Depth 1*

**Say:** No. It only separates packages.

## Chapter 17: Challenges: Web Scraping and Web APIs

Web scraping and APIs. Say that you check for an official API and the site's rules before scraping.

### 214. What is the difference between `find` and `find_all`?

*Q17.1 · Difference · Depth 1 (10 to 20 seconds)*

**Say:** `find` returns the first match or `None`; `find_all` returns every match.

**Stop:** Stop after the answer.

**Follow-up:** Why check for `None`? Calling a method on it raises `AttributeError`.

### 215. What does `raise_for_status()` do?

*Q17.2 · Mechanism · Depth 1 (10 to 20 seconds)*

**Say:** It raises an exception for 4xx and 5xx responses.

**Stop:** Stop after the answer.

### 216. What is the difference between `response.text` and `response.content`?

*Q17.3 · Difference · Depth 2 (30 to 60 seconds)*

**Say:** `text` is the body decoded to a string; `content` is the raw bytes.

**If interested:** Bytes for images and files.

**Follow-up:** When do you prefer bytes? For binary files, and when the server does not declare the encoding.

### 217. How do you scrape several pages?

*Q17.4 · Design · Depth 2 (30 to 60 seconds)*

**Say:** Follow the next-page link until there is none, with a page limit and a pause.

### 218. The data is missing from the downloaded HTML. Why, and what do you do?

*Q17.5 · Debugging · Depth 3 (1 to 2 minutes)*

**Say:** The page builds it with JavaScript. I look in the network tab for the data request it makes.

**If interested:** If there is none, a browser tool such as Playwright.

### 219. How do you make a crawler safe to restart?

*Q17.6 · Design · Depth 3 (1 to 2 minutes)*

**Say:** Save progress and the visited URLs, and write results so that repeating a page does not duplicate them.

### 220. A site starts answering 429. What should the scraper do?

*Q17.7 · Debugging · Depth 2 (30 to 60 seconds)*

**Say:** Slow down, wait as long as `Retry-After` says, and back off more each time.

### 221. A nightly scraper reports success but saves nothing. How do you prevent this?

*Q17.8 · Debugging · Depth 4 (2 to 5 minutes)*

**Say:** A changed page layout can give zero results without any error. I check the row count and fail loudly.

**If interested:** Add validation of fields, alerts and a saved sample page for tests.

**Stop:** Start by asking one clarifying question, then pause between steps.

### 222. What does the following code print, and why?

*Q17.9 · Predict output · Depth 2 (30 to 60 seconds)*

```python
from bs4 import BeautifulSoup

p = BeautifulSoup("<p>Hi <b>there</b></p>", "html.parser").p
print(p.string, "|", p.get_text())
```

It prints the line below. `.string` is `None` when a tag has more than one child, while `get_text()` joins all the text.

```text
None | Hi there
```

### 223. Is web scraping legal?

*Depth 1*

**Say:** It depends on the site's terms, the data and the country. Get advice for commercial or personal data.

### 224. Do `?` placeholders work for table names?

*Depth 1*

**Say:** No. They are only for values.

## Chapter 18: Challenges: Automation

Automation. Safety first: preview, log, and be able to undo or re-run.

### 225. What is the difference between `os.rename` and `shutil.move`?

*Q18.1 · Difference · Depth 2 (30 to 60 seconds)*

**Say:** `os.rename` is a plain rename and fails across drives. `shutil.move` also handles moving across drives.

**Follow-up:** Which keeps file times when copying, `copy` or `copy2`? `copy2`.

### 226. What does `exist_ok=True` do in `os.makedirs`?

*Q18.2 · Mechanism · Depth 1 (10 to 20 seconds)*

**Say:** It does not raise an error if the folder already exists.

**Stop:** Stop after the answer.

### 227. What is a dry run and why offer one?

*Q18.3 · Definition · Depth 2 (30 to 60 seconds)*

**Say:** A run that shows what would change without changing anything, so mistakes are caught early.

### 228. Why is a busy loop such as `while True: pass` a problem?

*Q18.4 · Mechanism · Depth 2 (30 to 60 seconds)*

**Say:** It uses a whole CPU core doing nothing.

**If interested:** Sleep, or better, wait for an event.

**Follow-up:** What should replace it? `time.sleep`, or a blocking wait such as `observer.join()`.

### 229. How do you know a file has finished being written?

*Q18.5 · Design · Depth 3 (1 to 2 minutes)*

**Say:** The safest way is for the writer to write under a temporary name and rename when done.

**If interested:** Waiting until the size stops changing is only a guess.

**Follow-up:** Why is the rename better? A rename on one drive is atomic, so there is no guessing.

### 230. A nightly job works when you run it but fails from the scheduler. What do you check?

*Q18.6 · Debugging · Depth 3 (1 to 2 minutes)*

**Say:** The scheduler's environment differs: working folder, `PATH`, user, permissions and environment variables.

**If interested:** I use absolute paths and log to a file.

### 231. A rename job stopped half way. How should it have been designed?

*Q18.7 · Design · Depth 4 (2 to 5 minutes)*

**Say:** Plan all renames first, check for clashes, and log each old and new name before doing it.

**If interested:** Then a re-run can continue or undo.

**Stop:** Start by asking one clarifying question, then pause between steps.

### 232. What does the following code print, and why?

*Q18.8 · Predict output · Depth 2 (30 to 60 seconds)*

```python
import os.path

print(os.path.splitext("archive.tar.gz"))
print(os.path.splitext(".env"))
```

It prints the lines below. Only the last extension is split off, and a leading dot belongs to the name, so `.env` has no extension.

```text
('archive.tar', '.gz')
('.env', '')
```

### 233. Does `os.listdir` return files in a fixed order?

*Depth 1*

**Say:** No order is guaranteed; sort the result when order matters.

### 234. Can a moved file be undone automatically?

*Depth 1*

**Say:** Only if you recorded where it came from.

## Chapter 19: Challenges: Data Science and Machine Learning

Data science. Say how you measured the result. Leakage is the favourite probe.

### 235. What is the difference between regression and classification?

*Q19.1 · Difference · Depth 1 (10 to 20 seconds)*

**Say:** Regression predicts a number; classification predicts a category.

**Stop:** Stop after the answer.

### 236. Why split data into training and test sets?

*Q19.2 · Choice · Depth 2 (30 to 60 seconds)*

**Say:** To measure how the model does on data it has not seen.

**If interested:** A fixed `random_state` makes the split repeatable.

**Follow-up:** What does `random_state` do? It makes the split the same on every run.

### 237. What is TF-IDF?

*Q19.3 · Definition · Depth 2 (30 to 60 seconds)*

**Say:** A score that is high for a word frequent in one document but rare across the collection.

**If interested:** Words unseen in training are ignored.

**Follow-up:** What happens to a word not seen in training? It is ignored.

### 238. Why use a scikit-learn `Pipeline`?

*Q19.4 · Choice · Depth 2 (30 to 60 seconds)*

**Say:** It keeps preprocessing and model together, so they are fitted only on training data and applied the same way later.

**If interested:** That prevents a common form of leakage.

### 239. What is data leakage? Give an example.

*Q19.5 · Definition · Depth 3 (1 to 2 minutes)*

**Say:** Information that will not be available at prediction time gets into training, so scores look too good.

**If interested:** Example: fitting a scaler on all the data before splitting, or duplicate rows in both sets.

**Follow-up:** Can you name another example? Fitting a scaler or vectoriser on the whole data set before splitting.

### 240. When is accuracy a poor measure?

*Q19.6 · Choice · Depth 2 (30 to 60 seconds)*

**Say:** When classes are unbalanced. Predicting "no fraud" every time can score very high.

**If interested:** I look at precision, recall and the confusion matrix.

### 241. A model is 99% accurate in the notebook and poor in production. What do you check?

*Q19.7 · Debugging · Depth 4 (2 to 5 minutes)*

**Say:** Leakage, duplicates between the sets, and whether production data looks like the training data.

**If interested:** Compare preprocessing in both places, then monitor inputs and results over time.

**Stop:** Start by asking one clarifying question, then pause between steps.

### 242. A recommender must handle a brand new book with no ratings. What works?

*Q19.8 · Design · Depth 3 (1 to 2 minutes)*

**Say:** Content-based recommendation from its description, genre and author.

**If interested:** Popular items are a fallback; switch to ratings as they arrive.

### 243. What does the following code print, and why?

*Q19.9 · Predict output · Depth 2 (30 to 60 seconds)*

```python
import pandas as pd

df = pd.DataFrame({"a": [1, 2]})
print(type(df["a"]).__name__, type(df[["a"]]).__name__, df[["a"]].shape)
```

It prints the line below. One pair of brackets selects a column as a `Series`; a list of names inside brackets returns a `DataFrame`.

```text
Series DataFrame (2, 1)
```

### 244. Is logistic regression a regression method?

*Depth 1*

**Say:** It is used for classification; the name comes from the model it fits.

### 245. Do I need a GPU for these examples?

*Depth 1*

**Say:** No. They run in seconds on an ordinary computer.

## Chapter 20: Project: URL Shortener

The URL shortener. This is your project story and a common design question. Lead with the flow, then the trade-offs.

### 246. What is the difference between `GET` and `POST`?

*Q20.1 · Difference · Depth 2 (30 to 60 seconds)*

**Say:** `GET` reads and should change nothing; `POST` sends data that creates or changes something.

### 247. What does a redirect response contain?

*Q20.2 · Definition · Depth 1 (10 to 20 seconds)*

**Say:** A 3xx status and a `Location` header with the new address.

**Stop:** Stop after the answer.

**Follow-up:** Which status does `redirect()` in Flask use by default? 302.

### 248. Why redirect after a form is submitted?

*Q20.3 · Choice · Depth 2 (30 to 60 seconds)*

**Say:** So that refreshing the page does not submit the form again. It is called Post/Redirect/Get.

### 249. How do `?` placeholders prevent SQL injection?

*Q20.4 · Mechanism · Depth 2 (30 to 60 seconds)*

**Say:** The SQL and the values are sent separately, so input is always treated as data.

**If interested:** An f-string with quotes is not safe.

**Follow-up:** Is an f-string with quotes around the value safe? No. A quote in the input ends the string and the rest becomes SQL.

### 250. Design a URL shortener for very many reads.

*Q20.5 · Design · Depth 4 (2 to 5 minutes)*

**Say:** First I ask about read and write volume, link lifetime and analytics. Then: a service that writes code-to-URL into a database, with a cache in front for reads.

**If interested:** Cover unique code generation (a counter in ranges, or random with a uniqueness check), indexing, counting visits asynchronously, abuse and expiry.

**Stop:** Start by asking one clarifying question, then pause between steps.

**Follow-up:** How do you create unique codes across servers? A unique constraint with retry, or ids from a central sequence or reserved ranges encoded in base 62.

### 251. 301 or 302?

*Q20.6 · Choice · Depth 2 (30 to 60 seconds)*

**Say:** 302 if I want every visit to reach my server, for counting or changing the target. 301 if the move is permanent and caching is welcome.

### 252. Visit counts are lower than expected after switching to 301. Why?

*Q20.7 · Debugging · Depth 2 (30 to 60 seconds)*

**Say:** Browsers cache a 301 and go straight to the target, so my server never sees the repeat visit.

### 253. Your shortener is being used to spread phishing links. What do you do?

*Q20.8 · Debugging · Depth 4 (2 to 5 minutes)*

**Say:** Disable the reported links at once, then check for more from the same source.

**If interested:** Add URL reputation checks, rate limits, accounts, a report button and logs.

**Stop:** Start by asking one clarifying question, then pause between steps.

### 254. What does the following code print, and why?

*Q20.9 · Predict output · Depth 2 (30 to 60 seconds)*

```python
from urllib.parse import urlsplit

parts = urlsplit("example.com/path")
print(repr(parts.netloc), repr(parts.path))
```

It prints the line below. Without `//` there is no host part, so the whole text is treated as a path.

```text
'' 'example.com/path'
```

### 255. Can two identical URLs get different codes here?

*Depth 1*

**Say:** Yes. Only `short_code` is unique in your table.

### 256. Is SQLite enough for this project?

*Depth 1*

**Say:** For learning and light use, yes. It allows one writer at a time.

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Python course code](https://github.com/hiteshchoudhary/python-udemy) by Hitesh Choudhary, with corrections and additions.

</div>
