---
title: "Low Level Design cheat sheet"
description: "Low Level Design cheat sheet: OOP, UML, SOLID, design patterns and 12 complete projects."
sidebar: {"label":"Cheat sheet","order":4}
head: [{"tag":"style","content":"html:root{--hue:15}"}]
---

<nav class="doc-tabs" aria-label="Low Level Design documents" data-pagefind-ignore><a href="/low-level-design/handbook/">Handbook</a><a href="/low-level-design/interview/">Interview</a><a href="/low-level-design/visual/">Visual guide</a><a href="/low-level-design/cheatsheet/" aria-current="true">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python 3.11</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Low_Level_Design_Revision_Cheat_Sheet.pdf">Cheat sheet PDF</a></p>

Everything on a few pages for the night before.

## OOP and UML foundations

| Pillar | One line |
|---|---|
| Abstraction | Show what, hide how |
| Encapsulation | Data and methods together, state protected |
| Inheritance | is-a, reuse from a parent |
| Polymorphism | Overriding: run time. Overloading: compile time |

| Relationship | Line | Mermaid |
|---|---|---|
| Inheritance / realisation | solid / dashed, hollow triangle | `<\|--` / `<\|..` |
| Association / dependency | solid / dashed, arrow | `-->` / `..>` |
| Aggregation (part can live alone) | hollow diamond at the whole | `o--` |
| Composition (owned) | filled diamond at the whole | `*--` |

| Symbol | Meaning |
|---|---|
| `+` `#` `-` `~` | public, protected, private, package |
| Filled / open arrowhead | synchronous / asynchronous |
| `alt` / `opt` / `loop` | if-else / if / loop |

**Order:** requirements, objects, relationships, flow, algorithms.

**Traps:** a setter for every field; Java `protected` also opens the package; Python has no overloading and no real private; C++ needs `virtual`, and a virtual destructor; check and debit must be one atomic step.

## SOLID principles

| | Rule | Smell | Too strict when |
|---|---|---|---|
| S | One reason to change | Class prints, saves and calculates | Tiny classes that always change together |
| O | New class, not an edit | Growing `if` on a type | One implementation forever |
| L | Child works as the parent | Override throws or is empty | Splitting for every small difference |
| I | Small interfaces | Fake methods | One interface per method |
| D | Depend on abstractions | Service creates its own database | Interface over `str` or `list` |

| LSP rule | In the child |
|---|---|
| Arguments / precondition | same or broader / same or weaker |
| Return / postcondition | same or narrower / same or stronger |
| Exceptions | same, narrower or none |
| Invariant / history | keep / no new kinds of change |

**Remember:** require no more, promise no less. OCP is the target, DIP is the way.

**Traps:** SRP is not one method per class; a type check in the client breaks OCP; an interface alone is not DIP; DIP is the principle, injection the technique; code that compiles can still break LSP.

## Creational patterns

| Pattern | Remember |
|---|---|
| Simple Factory | One class picks the type; idiom, not GoF |
| Factory Method | Subclass picks the product |
| Abstract Factory | One factory = one matching family |
| Singleton | Private constructor, static instance, static getter |
| Builder | Chain `with...()`, validate in `build()` |
| Prototype | Clone a template, change a few fields |

| Singleton in | Best answer |
|---|---|
| Java | Holder class or `enum`; double-checked needs `volatile` |
| C++11+ | Function-local static |
| Python | Module-level object; lazy version needs a lock |

| Copy | Inner objects |
|---|---|
| Shallow, `copy.copy` | Shared |
| Deep, `copy.deepcopy` | Copied |

**Breaks a Java singleton:** reflection, serialisation, cloning. Enum stops all three.

**Traps:** the GIL does not protect "check, then create"; `lru_cache` can run the function more than once; `__new__` singletons run `__init__` on every call; `build()` must not return an object the builder still holds; a new product changes every abstract factory.

## Structural patterns

| Pattern | Remember | Real example |
|---|---|---|
| Decorator | Same interface, adds behaviour, stackable | `BufferedReader` |
| Adapter | Converts to the expected interface | `InputStreamReader` |
| Facade | New simple door to many classes | `subprocess.run` |
| Composite | Leaf and group share one interface | `unittest.TestSuite` |
| Proxy | Same interface, controls access | Spring `@Transactional` |
| Bridge | Two hierarchies, one reference | `logging` handler and formatter |
| Flyweight | Share intrinsic, pass extrinsic | `Integer.valueOf` |

**Proxy types:** virtual (create late), protection (check first), remote (hide the network).

**Law of Demeter:** call only itself, parameters, created objects, fields.

| Number | Value |
|---|---|
| Subclasses, 3 / 4 features | 7 / 15 |
| 3 cars, 3 engines | 9; with Bridge 6 |
| Java `Integer` cache | -128 to 127 |

**Traps:** a composite needs a cycle check; a lazy proxy needs a lock; flyweights must be immutable; the flyweight key needs every intrinsic field; self-calls skip the Spring proxy.

## Behavioural patterns, part 1

| Pattern | One line | Known from |
|---|---|---|
| Strategy | Swap the algorithm; caller chooses | `Comparator`, `sorted(key=)` |
| Observer | Subject calls its subscribers | `addEventListener` |
| Command | Request as object: queue, log, undo | Ctrl+Z, task queue |
| Template Method | Base class fixes the order | `HttpServlet`, `unittest` |
| Chain | Handle, pass on or stop | Middleware |

| Detail | Remember |
|---|---|
| Push / pull | Data in the call / observer reads it |
| Undo and redo | Two stacks; new action clears redo |
| Macro | Execute in order, undo in reverse |
| ATM | All or nothing: check the rest, then take notes |
| 3 behaviours, 2 variants | 2³ = 8 combinations |

**Traps:** loop over a copy of the observers; unsubscribe on close; catch errors per observer; new command object per press; decide the end of the chain; Python `@final` is not checked at run time.

## Behavioural patterns, part 2, and anti-patterns

| Pattern | One line |
|---|---|
| Iterator | Next element, storage hidden |
| State | One class per state; returns the next state |
| Mediator | Hub with rules; n links, not n(n-1)/2 |
| Visitor | Stable types, growing operations; `accept` then `visit` |
| Memento | Snapshot by originator, kept by caretaker |
| Null Object | Real object that does nothing |

| Vending machine | Result |
|---|---|
| Cancel in HasCoin | Full refund, NoCoin |
| Last bottle dropped | SoldOut |
| Coin in SoldOut or Dispensing | Returned |
| Jam | Full refund, NoCoin |

| Anti-pattern | Fix |
|---|---|
| God object | Split |
| Telescoping constructors | Builder |
| Deep inheritance | Composition |

**Traps:** never remove from a list while looping over it; `ConcurrentModificationException` needs only one thread; snapshot nested state with a deep copy; no Null Object where absence is an error; a new type breaks every visitor.

## Projects: apps and services

**45 minutes:** requirements 5, flow 3, entities 7, class diagram 10, core code 13, hard cases 7.

| Project | Patterns | Answer to the hard part |
|---|---|---|
| Document editor | Polymorphism, delegation, DIP | One ordered list; each element renders itself |
| Food delivery | Strategy, Factory Method, Singleton, Facade | Request ID: a second tap returns the same order |
| Notification | Decorator, Observer, Strategy | Channels fail separately; build the text once |
| Music player | Strategy, Adapter, Facade | History and replay stacks; one strategy per session |
| Payment | Template Method, Proxy, Factory | Retry only "unknown", with the same key |
| Coupon | Chain, Template Method, Strategy | Check and take a use in one step, per order ID |
| Zepto | Strategy, modified Bridge, Singleton | Atomic take; reservation with expiry |
| Tinder | Observer, Strategy, modified Chain | One lock and one key per pair |
| Splitwise | Strategy, Factory, Observer | Whole paise; net, then greedy |

| Number | Value |
|---|---|
| Greedy debt payments | At most n − 1, not always the minimum (NP-hard) |
| +3, +2, −2, −2, −1 | Greedy 4, best 3 |
| ₹100 by 3 | 3334 + 3333 + 3333 paise |
| Tinder score | 0.5 + 0.3 + 0.2 = 1.0 |
| ₹1,000: 10% then ₹100 / reversed | ₹800 / ₹810 |

**Traps:** float money; timeout treated as failure; cached render; shared "current notification"; global lock for all checkouts; a singleton inventory manager; one-way preferences.

## Projects: games

| Game | Key idea | Hard part |
|---|---|---|
| All | Dumb board, rules as strategy, deque for turns | Repeats: number each move |
| Tic tac toe | Counters per line: O(1) win check | Win before draw; K in a row from the last move |
| Snake and ladder | Map start to end, no grid | No chains; last cell reachable |
| Chess | Possible move, then "is my king attacked?" | Castling, en passant, promotion need state |

| Chess term | Legal move? | In check? |
|---|---|---|
| Checkmate | No | Yes |
| Stalemate (draw) | No | No |

**Castling:** king and rook never moved, path empty, king not in, through or into check.

**Not covered in the code:** repetition, fifty moves, insufficient material, clocks.

**Numbers:** legal sequences from the start 20, 400, 8,902; snake probability 0.3, 0.5, 0.7; score 1000, range 100, win +30, loss −20, quit −50.

**Traps:** `check_winner()` in the board; points for a stalemate; a third user treated as Black; pawn moves used as pawn attacks; six snakes in a row.

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Low Level Design course](https://www.youtube.com/playlist?list=PLQEaRBV9gAFvzp6XhcNFpk1WdOcyVo9qT) by Aditya Tandon, with corrections and additions.

</div>
