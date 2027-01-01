---
title: "LLD Interview Problems cheat sheet"
description: "LLD Interview Problems cheat sheet: 30 machine coding problems, from a parking lot to a rate limiter."
sidebar: {"label":"Cheat sheet","order":4}
head: [{"tag":"style","content":"html:root{--hue:15}"}]
---

<nav class="doc-tabs" aria-label="LLD Interview Problems documents" data-pagefind-ignore><a href="/lld-problems/handbook/">Handbook</a><a href="/lld-problems/interview/">Interview</a><a href="/lld-problems/visual/">Visual guide</a><a href="/lld-problems/cheatsheet/" aria-current="true">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python 3.11</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/LLD_Interview_Problems_Revision_Cheat_Sheet.pdf">Cheat sheet PDF</a></p>

Everything on a few pages for the night before.

## Pattern-first problems

| Problem | Patterns | Answer to the hard part |
|---|---|---|
| Notify me | Observer (one-shot), Strategy | Move the list to an outbox under the lock; send outside; remove after success |
| Pizza bill | Decorator, Strategy | Whole paise; one rounding rule; bill stored per order ID |
| Logging | Chain, Observer, Decorator, Strategy | Queue with a limit: drop and count low levels, errors wait |
| Rule engine | Interpreter (tree is a Composite) | Parse once, check names on save, share the tree |

| Fact | Value |
|---|---|
| 8 optional toppings | 2⁸ = 256 combinations |
| Bill: ₹1,080 − ₹75 + 5% | ₹1,055.25 |
| 5% on 3 × ₹33.33: per line / on sum | 501 / 500 paise |
| 1 million logs per hour | about 278 per second |
| Lecture's log tiers | 14 days search, 45 days database, then archive |
| Terminal / non-terminal | Leaf / has children |
| Binding, strong to weak | `*`, then `+ -`, then `> ==`, `AND`, `OR` |

**Traps:** sending inside the lock; float money; second bill on reprint; endless queue; masking after a sink; alert before removing duplicates; `eval`; sharing one parser between threads.

## Machines and controllers

| Machine | Patterns | Answer to the hard part |
|---|---|---|
| Parking lot | Strategy (fee), Facade | Find and take under one lock; free the spot after payment |
| Elevator | Strategy (dispatch), later State | LOOK per car; check for a lit button first |
| ATM | State, Chain of Responsibility | Plan, debit, dispense; journal each step; reverse with the same ID |
| Traffic light | State, Observer | One stage + one active road, so two greens cannot exist |

| ATM problem | Action |
|---|---|
| Jam, no note out | Reverse |
| Bank does not answer | Pay nothing, reverse |
| Crash before `DISPENSING` | Reverse |
| Crash during `DISPENSING` | Staff count the notes |

| Number | Value |
|---|---|
| Parking 60 / 61 minutes | 1 / 2 hours charged |
| Car, 135 / 200 minutes at ₹30 | ₹90 / ₹120 |
| Dispatch penalty | 2 × top floor |
| Floor 9 with busy low floors | LOOK: tick 9; nearest first: not after 500 |
| ₹600 from 1 × 500, 3 × 200 | 3 × 200, greedy fails |
| Light demo | Yellow 2 s, all-red 1 s, hold at most 20 s |

**Traps:** -1 as a fee; second car leaves with a used ticket; nearest first starves; balance check in the ATM; automatic reversal while dispensing; green straight to red; one state per lamp.

## Booking and reservation

**Core:** hold (check and mark in one step), pay without the lock, confirm: earlier result, who holds it, then change.

| Problem | Patterns | Answer to the hard part |
|---|---|---|
| Car rental | Strategy, Facade | Overlap test and insert under one lock; refuse pickup while the car is out |
| Cinema | Strategy, Observer | Lock per show; `PAYING` and `UNKNOWN` never expire; same key |
| Ride | Strategy, Facade | Claim, then ask; check `MATCHING` again after the yes |
| Hotel | Strategy, Observer, Facade | Late payment: take the nights if free, else refund |
| Airline | Strategy, Facade | Lock flights in ID order; all legs or none |

| Number | Value |
|---|---|
| Overlap of `[a, b)` and `[c, d)` | `a < d and c < b` |
| Holds: cinema, airline / hotel | 10 min / 5 min |
| Late car: 3 days + 1 late, Rs 1,800 | Rs 8,100 |
| Offers in a minute | 60 / 10 = 6, use 5 |
| Car, 10 km / surge 150% | Rs 630 / Rs 945 |
| 300 rooms, one row per night | 109,500 a year |

**Traps:** a flag instead of dates; the gateway called under a lock; a timeout treated as failure; nearest five chosen before "free"; "failed" for a repeated payment message; seats on the flight number, not the date.

## Management systems

| Problem | Main idea | Hard part |
|---|---|---|
| Library | Title and copy are two classes; queue per title | Last copy: check and mark in one step; hold expires after 3 days |
| Meeting scheduler | Sorted diary per room and person | Lock covers room and all people; request ID |
| Learning platform | Access is its own record | Payment and outbox row in one transaction |
| Calendar | Store the rule, compute occurrences | Exceptions by original start; version per event |
| Restaurant | State per item, not per order | Cancel and cook use the same lock |

| Rule | Formula |
|---|---|
| Overlap of `[start, end)` | `a.start < b.end and b.start < a.end` |
| Neighbour check | previous end ≤ start, end ≤ next start |
| Free slot | sort busy, `cursor = max(cursor, end)`, O(n log n) |
| Lesson complete | furthest ≥ 90% of its length |

**Repeat of a correct request:** same loan, same fine, same meeting, one charge.

**Timeout from the gateway:** "pending", then ask again with the same key.

**Patterns:** Strategy (fine, room, recurrence, charge); Observer (notices); Facade (service); enum for small state machines.

**Traps:** a quantity counter instead of copies; notifying inside the lock; the lock held during a payment; adding 7 days in UTC; a changed series start with old exceptions; overdue members who can still borrow; money as a float.

## Social, content and live data

| Problem | Truth | Derived | Hard part |
|---|---|---|---|
| Live score | List of balls | Score, by replay | Ball ID, version, corrections |
| Caller directory | Saved names, set of reporters | Display name, trie | Privacy; index in step with records |
| Voting | Voted list and ballot box, apart | Tally | Retry without linking voter and ballot |
| LinkedIn | Pairs of members | Degree, feed | Crossing requests; visibility |
| Forum | Vote per user and item | Score, karma, hot key | Repeated and late clicks |

| Number or rule | Value |
|---|---|
| T20 innings | 120 legal balls |
| Wide, no ball | +1 run, not counted in the over |
| Receipt | 128 random bits, 32 hex characters |
| Instant runoff | more than half of the remaining ballots wins |
| Degree | breadth first search, at most 3 levels |
| Hot | `score * 10 + created hour` |
| Up to down | score changes by 2 |

**Voting does not protect against:** administrators, database logs, a dishonest server, a hacked phone, pressure, vote selling, very small groups.

**Patterns:** Observer (score, notices); Strategy (counting, ranking); Chain of Responsibility (call rules); Composite (replies).

**Traps:** sending "+4" instead of the full score; a crowd name from one person; a plain hash of a phone number; a "toggle" vote; deleting a comment with replies; locking two members in different orders; trusting a community sent by the caller.

## Commerce and trading

| Problem | Patterns | Answer to the hard part |
|---|---|---|
| Shop | Strategy, Observer, Facade | Reserve all lines in one step, once, per order ID; key per user; unknown payment keeps the stock |
| Exchange, broker | Facade, Observer, short Chain | Price, then time; one matcher per symbol; block before sending |

| Fact | Value |
|---|---|
| Cart / order | No prices / price fixed |
| Trade price | The waiting order's price |
| Orders cross | Buy limit ≥ sell limit |
| Block for a buy | Quantity × limit |
| 70 at 1,500 against 40 at 1,490 and 60 at 1,500 | Pays Rs 104,600; Rs 400 freed |
| Rest of limit / market order | Waits / cancelled |
| Rs 100 off 3 equal lines | 3,334 + 3,333 + 3,333 paise |

**Check yourself:** total cash and total shares never change; blocked = open orders.

**Traps:** user ID in the stock lock; a timeout treated as a decline; releasing twice; float money; unblocking the whole order after a partial fill; order and trade in one class.

## Algorithms and infrastructure

| Problem | Patterns | Cost | Hard part |
|---|---|---|---|
| File system | Composite, Specification, Facade | Move O(path), `du` O(subtree) | Check all, then relink; one rename lock |
| Settlement | Strategy | Greedy O(n²), exact O(n × 2ⁿ) | Zero-sum groups; plan is a snapshot |
| Cache | Strategy | O(1) | `get` writes: map and order under one lock |
| Bowling | Strategy | At most 21 rolls | Store rolls; event ID; release by booking |
| Rate limiter | Strategy, Factory, Template Method | O(1) | Lock per client; clock read inside it |

| Limiter, 5 per 10 s | State | Most in any 10 s |
|---|---|---|
| Fixed window | 2 numbers | 10 |
| Sliding log | Up to 5 times | 5 |
| Sliding counter | 3 numbers | 9 |
| Token bucket (default) | 2 numbers | 9 |
| Leaky queue | 2 numbers + queue | 9 accepted, steady start |

| Remember | Value |
|---|---|
| LRU | Hash map + doubly linked list; node stores the key |
| LFU | Bucket per count + lowest count; tie: oldest leaves |
| Payments | Greedy ≤ n − 1; minimum = n − zero-sum groups |
| Strike / spare | 10 + next 2 / next 1 roll |
| Perfect game | 12 strikes, 300 |
| Drop idle client | After 2 windows |
| Refusal | 429 + `Retry-After` |

**Traps:** `/ab` is not inside `/a`; greedy is not optimal; −1 as a miss; LRU fails on scans; adding bonuses to stored scores; `float` money; token bucket is not "never more than N".

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [System Design Interview Question](https://www.youtube.com/playlist?list=PLPtUyMfD0mNJDZg50fg2CptjLBavHot47) by InterviewWithBunny, with corrections and additions.

</div>
