---
title: "DQL"
description: "DQL: a chapter of the SQL handbook."
head: [{"tag":"title","content":"DQL | SQL notes"},{"tag":"style","content":"html:root{--hue:165}"}]
sidebar: {"label":"5. DQL","order":5}
---

<nav class="doc-tabs" aria-label="SQL documents" data-pagefind-ignore><a href="/sql/handbook/" aria-current="true">Handbook</a><a href="/sql/interview/">Interview</a><a href="/sql/visual/">Visual guide</a><a href="/sql/cheatsheet/">Cheat sheet</a><a href="/sql/practice/">Practice</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>PostgreSQL 18, with MySQL 8.4 notes</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/SQL_Learning_Handbook.pdf">Handbook PDF</a></p>

**Why it exists.** DQL (Data Query Language) is `SELECT`: it reads and never changes data.

## 5.1 Columns, aliases, DISTINCT

```sql
SELECT product_id, product_name AS "Product Name", stock_quantity FROM products;
SELECT DISTINCT country FROM customers;          -- 6 rows
```

`SELECT *` is fine for exploring. In application code, list columns. `DISTINCT` applies to the whole selected row, not only the first column.

## 5.2 WHERE and logical operators

```sql
SELECT * FROM products WHERE price > 200;                              -- 1 row
SELECT * FROM products WHERE stock_quantity > 0 AND price > 150;       -- 1 row
SELECT * FROM products WHERE stock_quantity = 0 OR price < 150;        -- 29 rows
SELECT * FROM products WHERE NOT is_active;                            -- 1 row
```

### Precedence: `NOT` > `AND` > `OR`.

```sql
-- Means: category 1, OR (category 3 AND cheaper than 20)
WHERE category_id = 1 OR category_id = 3 AND price < 20
-- Almost always what you meant:
WHERE (category_id = 1 OR category_id = 3) AND price < 20
```

(`notes.sql` has the comment "price < 150" above a query using `price > 150`. Trust the query.)

## 5.3 BETWEEN, IN, LIKE

```sql
SELECT * FROM products WHERE price BETWEEN 120 AND 200;      -- inclusive both ends
SELECT * FROM products WHERE category_id IN (1, 3, 4);       -- 15 rows
SELECT * FROM products WHERE product_name LIKE '%less%';     -- contains "less"
SELECT * FROM products WHERE product_name ILIKE 'wireless%'; -- starts with, any case
```

`x IN (1, 3, 4)` means `x = 1 OR x = 3 OR x = 4`; prefer it to a long `OR` chain. `%` = any run of characters, `_` = exactly one. `BETWEEN` on timestamps misses most of the last day; use `>= start AND < next_day`.

## 5.4 NULL and three-valued logic

`NULL` means unknown. Comparisons with it give `UNKNOWN`, and `WHERE` keeps only `TRUE`.

```sql
WHERE phone = NULL        -- wrong: returns nothing
WHERE phone IS NULL       -- right: 10 customers
WHERE phone IS NOT NULL   -- 10 customers
```

**The `NOT IN` trap:** 15 orders have `employee_id` NULL.

```sql
-- Returns ZERO rows: "id <> NULL" is unknown
SELECT * FROM employees
WHERE employee_id NOT IN (SELECT employee_id FROM orders);

-- Correct: the 5 employees who never handled an order
SELECT * FROM employees e
WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.employee_id = e.employee_id);
```

## 5.5 COALESCE

Returns the first non-NULL argument.

```sql
SELECT first_name,
       COALESCE(phone, 'Phone number unavailable') AS phone_num,
       COALESCE(city,  'No city')                  AS city_name
FROM customers;
```

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [SQL course (Hindi)](https://www.youtube.com/@chaiaurcode) by Chai aur Code, [sql-cc course data](https://github.com/wajeshubham/sql-cc) by wajeshubham, and [Mysql-course (MIT licence)](https://github.com/vivekpandey76/Mysql-course) by Vivek Pandey, with corrections and additions.

</div>
