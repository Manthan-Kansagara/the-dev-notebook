---
title: "Strings, dates and CASE"
description: "Strings, dates and CASE: a chapter of the SQL handbook."
head: [{"tag":"title","content":"Strings, dates and CASE | SQL notes"},{"tag":"style","content":"html:root{--hue:165}"}]
sidebar: {"label":"15. Strings, dates and CASE","order":15}
---

<nav class="doc-tabs" aria-label="SQL documents" data-pagefind-ignore><a href="/sql/handbook/" aria-current="true">Handbook</a><a href="/sql/interview/">Interview</a><a href="/sql/visual/">Visual guide</a><a href="/sql/cheatsheet/">Cheat sheet</a><a href="/sql/practice/">Practice</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>PostgreSQL 18, with MySQL 8.4 notes</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/SQL_Learning_Handbook.pdf">Handbook PDF</a></p>

Sections 15–22 go beyond the video course. They cover the `Mysql-course` topics in PostgreSQL, with MySQL differences noted.

## 15.1 String functions

```sql
SELECT UPPER(first_name)                     AS upper_name,
       LENGTH(email)                         AS email_length,
       first_name || ' ' || last_name        AS full_name,
       SUBSTRING(first_name, 1, 3)           AS first_three,
       LEFT(last_name, 1)                    AS initial,
       RIGHT(email, 4)                       AS ending,
       REPLACE(email, 'email.com', 'x.com')  AS new_email,
       TRIM('   padded   ')                  AS trimmed,
       SPLIT_PART(email, '@', 2)             AS domain
FROM customers;
```

| Task | PostgreSQL | MySQL |
|---|---|---|
| join strings | `a \|\| b`, `CONCAT(a,b)` | `CONCAT(a,b)` (`\|\|` means `OR`) |
| count characters | `LENGTH` / `CHAR_LENGTH` | `CHAR_LENGTH` (`LENGTH` counts bytes) |
| n-th piece | `SPLIT_PART(s,'.',2)` | `SUBSTRING_INDEX(SUBSTRING_INDEX(s,'.',2),'.',-1)` |
| list per group | `STRING_AGG(x, ', ' ORDER BY x)` | `GROUP_CONCAT(x ORDER BY x SEPARATOR ', ')` |

`||` returns NULL if either side is NULL; PostgreSQL's `CONCAT` skips NULLs. MySQL's `CONCAT` returns NULL.

**`SUBSTRING_INDEX` is not `SPLIT_PART`.** MySQL's function returns everything on one side of the n-th delimiter; `SPLIT_PART` returns one piece.

| On `'a.b.c'` | Result |
|---|---|
| `SUBSTRING_INDEX(s, '.', 2)` | `a.b` (before the 2nd dot from the left) |
| `SUBSTRING_INDEX(s, '.', -2)` | `b.c` (after the 2nd dot from the right) |
| `SPLIT_PART(s, '.', 2)` | `b` |

**Match a domain exactly.** `email LIKE '%gmail.com'` also accepts `x@notgmail.com`. Compare the part after the `@`: `SPLIT_PART(email, '@', 2) = 'gmail.com'`.

## 15.2 Dates

```sql
SELECT order_date,
       EXTRACT(YEAR FROM order_date)        AS yr,
       TO_CHAR(order_date, 'DD-Mon-YYYY')   AS shown,
       TO_CHAR(order_date, 'FMDay')         AS weekday,
       order_date - 30                      AS thirty_days_before,
       order_date + INTERVAL '1 month'      AS a_month_later,
       DATE '2024-12-31' - order_date       AS days_old,
       EXTRACT(YEAR FROM AGE(DATE '2024-12-31', order_date)) AS full_years,
       date_trunc('month', order_date)::date AS month_start
FROM orders;
```

| Task | PostgreSQL | MySQL |
|---|---|---|
| today | `CURRENT_DATE` | `CURDATE()` |
| days between | `a - b` | `DATEDIFF(a, b)` |
| whole years between | `EXTRACT(YEAR FROM AGE(b, a))` | `TIMESTAMPDIFF(YEAR, a, b)` |
| subtract 7 days | `d - 7` | `DATE_SUB(d, INTERVAL 7 DAY)` |
| format | `TO_CHAR(d,'DD-Mon-YYYY')` | `DATE_FORMAT(d,'%d-%b-%Y')` |
| month name / day name | `TO_CHAR(d,'FMMonth')` / `'FMDay'` | `MONTHNAME(d)` / `DAYNAME(d)` |

| Format code | PostgreSQL | MySQL |
|---|---|---|
| day, 2 digits | `DD` | `%d` |
| month: number, short, full | `MM`, `Mon`, `FMMonth` | `%m`, `%b`, `%M` |
| year: 4 digits, 2 digits | `YYYY`, `YY` | `%Y`, `%y` |
| hour (24), minute, second | `HH24`, `MI`, `SS` | `%H`, `%i`, `%s` |

**Index tip:** filter with a range, not a function: `order_date >= '2024-01-01' AND order_date < '2024-02-01'` can use an index; `EXTRACT(MONTH FROM order_date) = 1` normally cannot.

## 15.3 CASE

```sql
SELECT first_name,
       CASE WHEN loyalty_points >= 250 THEN 'gold'
            WHEN loyalty_points >= 50  THEN 'silver'
            ELSE 'basic' END AS tier
FROM customers;
```

- Conditions run top to bottom and the **first match wins**, so put the most specific first.
- Without `ELSE`, unmatched rows give NULL.
- `CASE` works in `SELECT`, `WHERE`, `ORDER BY` and inside aggregates:

```sql
SELECT SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) AS completed,   -- 39
       COUNT(*) FILTER (WHERE status = 'cancelled')          AS cancelled    -- 3
FROM orders;
```

`FILTER` is the shorter PostgreSQL form; MySQL uses `SUM(condition)` or `CASE`.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [SQL course (Hindi)](https://www.youtube.com/@chaiaurcode) by Chai aur Code, [sql-cc course data](https://github.com/wajeshubham/sql-cc) by wajeshubham, and [Mysql-course (MIT licence)](https://github.com/vivekpandey76/Mysql-course) by Vivek Pandey, with corrections and additions.

</div>
