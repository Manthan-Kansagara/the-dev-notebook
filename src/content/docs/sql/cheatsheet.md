---
title: "SQL cheat sheet"
description: "SQL cheat sheet: Queries, joins, window functions, indexes and transactions."
sidebar: {"label":"Cheat sheet","order":4}
head: [{"tag":"style","content":"html:root{--hue:165}"}]
---

<nav class="doc-tabs" aria-label="SQL documents" data-pagefind-ignore><a href="/sql/handbook/">Handbook</a><a href="/sql/interview/">Interview</a><a href="/sql/visual/">Visual guide</a><a href="/sql/cheatsheet/" aria-current="true">Cheat sheet</a><a href="/sql/practice/">Practice</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>PostgreSQL 18, with MySQL 8.4 notes</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/SQL_Revision_Cheat_Sheet.pdf">Cheat sheet PDF</a></p>

Everything on a few pages for the night before.

## Command families

| Family | Commands | Does |
|---|---|---|
| DDL | `CREATE` `ALTER` `DROP` `TRUNCATE` | structure |
| DML | `INSERT` `UPDATE` `DELETE` | rows |
| DQL | `SELECT` | read |
| DCL | `GRANT` `REVOKE` | permissions |
| TCL | `BEGIN` `COMMIT` `ROLLBACK` `SAVEPOINT` | transactions |

## Execution order

```text
 1. WITH (CTE)
 2. FROM
 3. ON
 4. JOIN               (repeat 3-4 for each join)
 5. WHERE
 6. GROUP BY
 7. Aggregates         (COUNT, SUM, AVG...)
 8. HAVING
 9. Window functions   (OVER)
10. SELECT
11. DISTINCT
12. UNION / INTERSECT / EXCEPT
13. ORDER BY
14. OFFSET
15. LIMIT
```

| `SELECT` alias visible in | PostgreSQL | MySQL |
|---|---|---|
| `WHERE` | no | no |
| `GROUP BY` | yes | yes |
| `HAVING` | no | yes |
| `ORDER BY` | yes | yes |

## Types and constraints

| Type | For | | Constraint | Rule |
|---|---|---|---|---|
| `SERIAL` / `IDENTITY` | ids | | `PRIMARY KEY` | unique + not null |
| `INT` | counts | | `REFERENCES` | parent must exist |
| `NUMERIC(10,2)` | money | | `UNIQUE` | no duplicates |
| `VARCHAR(n)` / `TEXT` | text | | `NOT NULL` | required |
| `BOOLEAN` | flags | | `CHECK (...)` | condition |
| `DATE` / `TIMESTAMP` | time | | `DEFAULT x` | fallback |

## Filtering

```sql
= <> < > <= >=        AND OR NOT          -- NOT > AND > OR, use parentheses
x BETWEEN a AND b     -- inclusive
x IN (1,2)            x NOT IN (...)      -- breaks if the list has NULL
name LIKE 'a%'        -- % any run, _ one char
name ILIKE '%A%'      -- ignore case
x IS NULL             x IS NOT NULL       -- never "= NULL"
COALESCE(x, 'n/a')    NULLIF(a, 0)        -- avoid divide by zero
```

## Three-valued logic (T, F, U = unknown)

| A | B | A AND B | A OR B | NOT A |
|---|---|---|---|---|
| T | U | U | T | F |
| F | U | F | U | T |
| U | U | U | U | U |

`WHERE` keeps only `TRUE`.

## Sorting and pages

```sql
ORDER BY price DESC, product_id NULLS LAST
LIMIT 10 OFFSET 20          -- offset = (page - 1) * limit
```

## Which join?

| I want | Use |
|---|---|
| only matching pairs | `INNER JOIN` |
| every X, with Y if any | `X LEFT JOIN Y` |
| everything from both | `FULL OUTER JOIN` |
| X with **no** Y | `NOT EXISTS`, or `LEFT JOIN ... WHERE y.id IS NULL` |
| X that has a Y, no duplicates | `EXISTS` |
| compare rows in one table | self-join |
| all combinations | `CROSS JOIN` |

Filter on the right table of a `LEFT JOIN` goes in `ON`, not `WHERE`.

## Aggregates

```sql
COUNT(*)  COUNT(col)  COUNT(DISTINCT col)  SUM  AVG  MIN  MAX
ROUND(AVG(x), 2)
COUNT(*) FILTER (WHERE status = 'completed')
STRING_AGG(name, ', ' ORDER BY name)
```

| | `WHERE` | `HAVING` |
|---|---|---|
| filters | rows | groups |
| runs | before grouping | after |
| aggregates allowed | no | yes |

## Subquery, CTE or window?

| Situation | Choose |
|---|---|
| one value to compare against | scalar subquery |
| existence check | `EXISTS` |
| multi-step logic, or reuse | CTE |
| keep every row **and** add a group figure | window function |
| one row per group | `GROUP BY` |
| hierarchy or sequence generation | `WITH RECURSIVE` |

## Window patterns

```sql
ROW_NUMBER() OVER (PARTITION BY g ORDER BY v DESC, id)   -- 1,2,3,4  top-N, dedupe
RANK()       OVER (ORDER BY v DESC)                      -- 1,1,3,4
DENSE_RANK() OVER (ORDER BY v DESC)                      -- 1,1,2,3  Nth highest
LAG(v)  OVER (ORDER BY d)                                -- previous row
LEAD(v) OVER (ORDER BY d)                                -- next row
SUM(v)  OVER (ORDER BY d ROWS UNBOUNDED PRECEDING)       -- running total
AVG(v)  OVER (ORDER BY d ROWS 6 PRECEDING)               -- 7-row moving avg
```

## Set operations

Same column count, compatible types, one `ORDER BY` at the end. `UNION` dedupes · `UNION ALL` keeps all · `INTERSECT` in both · `EXCEPT` in first only.

## Strings

| Do | PostgreSQL | MySQL |
|---|---|---|
| case | `UPPER` `LOWER` | same |
| length in characters | `LENGTH(s)` | `CHAR_LENGTH(s)` |
| part | `SUBSTRING(s,1,3)` `LEFT` `RIGHT` | same |
| clean | `TRIM(s)` `REPLACE(s,a,b)` | same |
| n-th piece | `SPLIT_PART(s,'@',2)` | `SUBSTRING_INDEX(s,'@',-1)` |
| list per group | `STRING_AGG(x,', ' ORDER BY x)` | `GROUP_CONCAT(x ORDER BY x)` |

## Dates

| Do | PostgreSQL | MySQL |
|---|---|---|
| today | `CURRENT_DATE` | `CURDATE()` |
| difference in days | `a - b` | `DATEDIFF(a,b)` |
| add / subtract | `d + 7`, `d - INTERVAL '1 month'` | `DATE_ADD` / `DATE_SUB` |
| part | `EXTRACT(YEAR FROM d)` | `YEAR(d)` |
| day of week, Mon = 1 | `EXTRACT(ISODOW FROM d)` | `WEEKDAY(d) + 1` |
| format | `TO_CHAR(d,'YYYY-MM')` | `DATE_FORMAT(d,'%Y-%m')` |
| truncate to month | `date_trunc('month',d)::date` | `DATE_FORMAT(d,'%Y-%m-01')` |

## CASE

```sql
CASE WHEN x >= 100 THEN 'high' WHEN x >= 50 THEN 'mid' ELSE 'low' END   -- first match wins
```

## Frames

```sql
ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW      -- running total
ROWS BETWEEN 6 PRECEDING AND CURRENT ROW              -- last 7 rows
RANGE BETWEEN INTERVAL '6 days' PRECEDING AND CURRENT ROW   -- last 7 calendar days
ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING    -- whole partition
```

## Indexes, views, procedures, triggers

```sql
CREATE [UNIQUE] INDEX idx_t_a_b ON t (a, b);     -- serves a, and a + b
DROP INDEX idx_t_a_b;                            -- MySQL: ... ON t
EXPLAIN ANALYZE SELECT ...;                      -- runs the query

CREATE OR REPLACE VIEW v AS SELECT ...;          -- saved query, no data
DROP VIEW v;

CREATE PROCEDURE p(x INT) LANGUAGE plpgsql AS $$ BEGIN ... END $$;
CALL p(1);

CREATE FUNCTION f() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN ... RETURN NEW; END $$;
CREATE TRIGGER trg AFTER UPDATE ON t FOR EACH ROW EXECUTE FUNCTION f();
```

## Recursive CTE

```sql
WITH RECURSIVE n AS (
    SELECT 1 AS x                              -- anchor
    UNION ALL
    SELECT x + 1 FROM n WHERE x < 10           -- recursive part + stop condition
)
SELECT x FROM n;
```

## PostgreSQL vs MySQL

| Task | PostgreSQL | MySQL |
|---|---|---|
| auto id | `SERIAL` | `AUTO_INCREMENT` |
| ignore case | `ILIKE` | `LIKE` |
| concat | `a \|\| b` | `CONCAT(a,b)` |
| group concat | `STRING_AGG` | `GROUP_CONCAT` |
| date math | `d - INTERVAL '7 days'` | `DATE_SUB(d, INTERVAL 7 DAY)` |
| month bucket | `date_trunc('month', d)` | `DATE_FORMAT(d,'%Y-%m')` |
| regex, ignore case | `~*` (`~` is case-sensitive) | `REGEXP` (case follows collation) |
| upsert | `ON CONFLICT ... DO UPDATE` | `ON DUPLICATE KEY UPDATE` |
| full outer join | yes | no |
| integer `5/2` | `2` | `2.5000` |
| count true rows | `COUNT(*) FILTER (WHERE c)` | `SUM(c)` |
| first row per group | `DISTINCT ON (g)` | `ROW_NUMBER()` |
| median | `PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY x)` | number the rows |
| delete using a join | `DELETE FROM a USING b WHERE ...` | `DELETE a FROM a JOIN b ON ...` |
| copy table structure | `CREATE TABLE n (LIKE o INCLUDING ALL)` | `CREATE TABLE n LIKE o` |
| plan with timing | `EXPLAIN ANALYZE` | `EXPLAIN ANALYZE` (8.0.18+) |

## Top 15 bugs

| # | Symptom | Fix |
|---|---|---|
| 1 | every row updated or deleted | add `WHERE`; test in `BEGIN ... ROLLBACK` |
| 2 | `= NULL` returns nothing | `IS NULL` |
| 3 | `NOT IN` returns nothing | `NOT EXISTS` |
| 4 | `LEFT JOIN` loses rows | move filter into `ON` |
| 5 | sums too large after joins | aggregate before joining |
| 6 | zero-order customer shows count 1 | `COUNT(o.order_id)`, not `COUNT(*)` |
| 7 | wrong `AND`/`OR` results | parentheses |
| 8 | aggregate in `WHERE` errors | `HAVING` |
| 9 | "column must appear in GROUP BY" | group it or aggregate it |
| 10 | percentage shows 0 | multiply by `100.0` first |
| 11 | pages repeat rows | unique `ORDER BY` |
| 12 | last day missing with `BETWEEN` | `< next_day` |
| 13 | running total jumps on ties | use `ROWS` frame |
| 14 | ties lost in "highest" | `RANK`/`DENSE_RANK`, not `LIMIT 1` |
| 15 | duplicate key after manual id | `setval` the sequence |

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [SQL course (Hindi)](https://www.youtube.com/@chaiaurcode) by Chai aur Code, [sql-cc course data](https://github.com/wajeshubham/sql-cc) by wajeshubham, and [Mysql-course (MIT licence)](https://github.com/vivekpandey76/Mysql-course) by Vivek Pandey, with corrections and additions.

</div>
