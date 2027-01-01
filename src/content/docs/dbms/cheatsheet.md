---
title: "DBMS cheat sheet"
description: "DBMS cheat sheet: ER models, normal forms, transactions, locking and indexes."
sidebar: {"label":"Cheat sheet","order":4}
head: [{"tag":"style","content":"html:root{--hue:165}"}]
---

<nav class="doc-tabs" aria-label="DBMS documents" data-pagefind-ignore><a href="/dbms/handbook/">Handbook</a><a href="/dbms/interview/">Interview</a><a href="/dbms/visual/">Visual guide</a><a href="/dbms/cheatsheet/" aria-current="true">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>PostgreSQL 18, MySQL 8.4 and Oracle PL/SQL</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/DBMS_Revision_Cheat_Sheet.pdf">Cheat sheet PDF</a></p>

Everything on a few pages for the night before.

## Foundations

| Term | One line |
|---|---|
| DBMS | Software to define, store, query, secure and recover data |
| 2-tier / 3-tier | Client talks to the DB directly / an app server sits between |
| Schema / instance | Design (changes by DDL) / data right now (changes by DML) |
| Three levels | External (views), conceptual (tables), internal (files) |
| Physical independence | Add an index or move disks, queries unchanged |
| Logical independence | Change tables, views and apps unchanged (harder) |

## Keys and constraints

| Key | Remember |
|---|---|
| Super | Identifies a row, may have extra columns |
| Candidate | Minimal super key |
| Primary | Chosen candidate: unique, not null, one per table |
| Alternate | Candidate keys not chosen |
| Foreign | Must match a parent key, or be NULL |
| Surrogate | Generated id with no business meaning |

**Number of super keys** with `n` columns: one key `A1` gives `2^(n-1)`; keys `A1`, `A2` give `2^(n-1) + 2^(n-1) - 2^(n-2)`.

**Can break a foreign key:** insert into child, delete from parent, update of either key. **Actions:** `NO ACTION`, `RESTRICT`, `CASCADE`, `SET NULL`, `SET DEFAULT`.

## ER to tables

| ER item | Becomes | ER item | Becomes |
|---|---|---|---|
| 1:N | FK on the many side | Weak entity | Key = owner key + partial key |
| M:N | Junction table | Multivalued attribute | Separate table |
| 1:1 | Unique FK, or merge if both total | Derived attribute | Usually not stored |

## Normal forms

| Form | Rule | Fix |
|---|---|---|
| 1NF | One value per cell | One row per value, or a new table |
| 2NF | No non-prime column depends on part of a key | Move it to a table keyed by that part |
| 3NF | For `X → A`: X is a super key **or** A is prime | Move the transitive part out |
| BCNF | For `X → Y`: X is a super key | Split into `XY` and `R − Y` |
| 4NF | No two independent lists in one table | One table per list |
| 5NF | Every join dependency comes from the keys | Split into three or more |

**Candidate keys:** columns never on a right side are in every key. Take the closure, then add columns one at a time.

**Lossless (two tables):** the common columns are a key of at least one part. **3NF** can always be lossless and dependency preserving; **BCNF** promises only lossless.

## SQL order of execution

```text
FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT
```

| DDL | DML | DQL | DCL | TCL |
|---|---|---|---|---|
| CREATE ALTER DROP TRUNCATE | INSERT UPDATE DELETE | SELECT | GRANT REVOKE | COMMIT ROLLBACK SAVEPOINT |

| Join | Keeps |
|---|---|
| Inner | Matches only |
| Left / right | All rows of that side, NULL where no match |
| Full | All rows of both sides |
| Cross | m × n rows |
| Self | A table with itself, two aliases |

## SQL patterns

```sql
-- Nth highest salary (N = 2)
SELECT DISTINCT salary FROM (
  SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) r FROM emp) t WHERE r = 2;
-- Highest paid in each department
SELECT name FROM emp e WHERE salary = (SELECT MAX(salary) FROM emp x WHERE x.dept_id = e.dept_id);
-- Duplicates
SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1;
-- Rows with no match
SELECT d.name FROM dept d WHERE NOT EXISTS (SELECT 1 FROM emp e WHERE e.dept_id = d.id);
-- Earns more than the manager
SELECT e.name FROM emp e JOIN emp m ON m.id = e.manager_id WHERE e.salary > m.salary;
-- Running total
SELECT id, SUM(amount) OVER (ORDER BY id) FROM orders;
```

| Trap | Safe habit |
|---|---|
| `= NULL` is never true | `IS NULL` |
| `NOT IN` with a NULL returns nothing | `NOT EXISTS` |
| Filter on the right table in `WHERE` kills a left join | Put it in `ON` |
| `COUNT(col)` skips NULL | `COUNT(*)` counts rows |
| Alias in `WHERE` | Repeat the expression |
| `UNION` removes duplicates | `UNION ALL` when you do not need that |

## Transactions

| ACID | Meaning | Comes from |
|---|---|---|
| Atomicity | All or nothing | Undo log |
| Consistency | Valid state to valid state | Constraints and correct code |
| Isolation | No half-done work visible | Locks, MVCC |
| Durability | Commit survives a crash | Write-ahead log |

| Isolation level | Dirty read | Unrepeatable read | Phantom |
|---|---|---|---|
| Read uncommitted | possible | possible | possible |
| Read committed (PostgreSQL, Oracle, SQL Server default) | no | possible | possible |
| Repeatable read (MySQL InnoDB default) | no | no | possible by the standard |
| Serializable | no | no | no |

**Schedules:** strict ⊂ cascadeless ⊂ recoverable. **Conflict:** different transactions, same item, at least one write. **Precedence graph without a cycle** = conflict serializable.

**Recovery:** deferred = redo only. Immediate = undo uncommitted, redo committed.

## Concurrency control

| Protocol | Serializable | Deadlock-free | Cascadeless |
|---|---|---|---|
| Basic 2PL | yes | no | no |
| Strict / rigorous 2PL | yes | no | yes |
| Conservative 2PL | yes | yes | no |
| Timestamp ordering | yes | yes | no |

**Timestamp rules.** Read fails if `TS < WTS`. Write fails if `TS < RTS` or `TS < WTS`. **Locks:** S with S is fine; X with anything waits.

**Deadlock:** same lock order everywhere, short transactions, retry the victim.

## Indexing

| | B-tree | B+ tree |
|---|---|---|
| Record pointers | Every node | Leaves only |
| Leaves linked | No | Yes, so ranges are cheap |
| Fan-out | Lower | Higher |

| Index | File sorted on it? | How many |
|---|---|---|
| Primary (key) or clustering (non-key) | Yes | One in total |
| Secondary | No, so dense | Many |

**Order:** B-tree `p·Bp + (p−1)(K+Rp) ≤ B`. B+ internal `p·Bp + (p−1)K ≤ B`. B+ leaf `n(K+Rp) + Bp ≤ B`.

**Lookup cost:** `ceil(log2 index blocks) + 1`. **Composite index:** equality columns first, then range; think left prefix.

## Storage and scaling

| RAID | Method | Survives |
|---|---|---|
| 0 | Striping | nothing |
| 1 | Mirroring | 1 per pair |
| 5 | Distributed parity | 1 disk |
| 6 | Double parity | 2 disks |
| 10 | Mirror, then stripe | 1 per pair |

**Scaling order:** optimise queries → cache and pool → bigger machine → read replicas → shard.

**CAP:** during a network partition choose consistency or availability. **NoSQL:** key-value, document, wide-column, graph.

**OLTP** runs the business (normalized, small writes). **OLAP** analyses it (star schema, big reads).

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [DBMS playlist](https://www.youtube.com/playlist?list=PLxCzCOWd7aiFAN6I8CuViBuCdJgiOkT2Y) by Gate Smashers, with corrections and additions.

</div>
