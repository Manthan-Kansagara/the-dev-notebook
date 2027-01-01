---
title: "SQL interview questions"
description: "SQL interview questions: Queries, joins, window functions, indexes and transactions."
sidebar: {"label":"Interview questions","order":2}
head: [{"tag":"style","content":"html:root{--hue:165}"}]
---

<nav class="doc-tabs" aria-label="SQL documents" data-pagefind-ignore><a href="/sql/handbook/">Handbook</a><a href="/sql/interview/" aria-current="true">Interview</a><a href="/sql/visual/">Visual guide</a><a href="/sql/cheatsheet/">Cheat sheet</a><a href="/sql/practice/">Practice</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>PostgreSQL 18, with MySQL 8.4 notes</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/SQL_Interview_Answer_Guide.pdf">Interview questions PDF</a></p>

Questions with short spoken answers, real-life examples and traps.

All queries run on the TechBazaar seed. File and question numbers refer to the public [Mysql-course repository](https://github.com/vivekpandey76/Mysql-course).

## Say this when asked: order of execution

`WITH → FROM → ON → JOIN → WHERE → GROUP BY → aggregates → HAVING → window functions → SELECT → DISTINCT → UNION/INTERSECT/EXCEPT → ORDER BY → OFFSET → LIMIT`

Then add: this is the logical order; the optimizer may run it differently but returns the same result.

## Study roadmap

| Week (4-week plan) | 2-week plan | Focus | Practice |
|---|---|---|---|
| 1 | days 1–3 | SELECT, WHERE, NULL, sorting | `leetcode-problems/set-01` |
| 2 | days 4–7 | joins, GROUP BY, HAVING | `set-02` |
| 3 | days 8–11 | subqueries, CTEs, windows | `set-03`, `set-04` |
| 4 | days 12–14 | timed mixed problems, theory | `set-05`, `company-based-questions/` |

Aim for 3–5 problems a day. Redo failed ones two days later without looking. External practice: LeetCode SQL 50, StrataScratch, Chai SQL Lab.

## The 7-step framework (say it out loud)

1. **Clarify.** Ties? NULLs? Duplicates? Inclusive dates? Discontinued products? What is "revenue": `order_items.unit_price` (price at sale), `products.price` (today's price) or `payments.amount` (money received)?
2. **Output grain.** "One row per \_\__."
3. **Tables and keys.** Name each relationship: 1:1, 1:N, N:M. Watch fan-out.
4. **Join type.** "Include those with zero" means `LEFT JOIN`.
5. **Filters.** Row conditions in `WHERE`, group conditions in `HAVING`.
6. **Structure.** CTEs for steps; `GROUP BY` to collapse, window to keep rows.
7. **Dry-run** on 4–5 rows including a NULL and a tie.

## Think-aloud walkthroughs

### 1. W1 (Easy): active products under 20

*Grain:* one product. *Filters:* active, price < 20 (strict). One table.

```sql
SELECT product_name, price
FROM products
WHERE is_active AND price < 20
ORDER BY price, product_id;
```

*Check:* ask whether exactly 20 should count.

### 2. W2 (Easy): order count per customer, including zero

*Grain:* one customer. Zero matters, so `LEFT JOIN` from `customers`.

```sql
SELECT c.customer_id, c.first_name, COUNT(o.order_id) AS orders
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.customer_id
GROUP BY c.customer_id, c.first_name
ORDER BY orders DESC, c.customer_id;
```

*Check:* `COUNT(*)` would report 1 for Sofia and Tomas. Do cancelled orders count? Here they do.

### 3. W3 (Medium): completed revenue per category

*Grain:* one category. *Path:* `categories → products → order_items → orders`. *Revenue:* `unit_price`.

Step 1, line values of completed orders:

```sql
SELECT oi.product_id, oi.quantity * oi.unit_price AS line_total
FROM order_items oi
JOIN orders o ON o.order_id = oi.order_id
WHERE o.status = 'completed';
```

Step 2, roll up:

```sql
SELECT c.category_name, SUM(oi.quantity * oi.unit_price) AS revenue
FROM categories c
JOIN products p     ON p.category_id = c.category_id
JOIN order_items oi ON oi.product_id = p.product_id
JOIN orders o       ON o.order_id    = oi.order_id
WHERE o.status = 'completed'
GROUP BY c.category_id, c.category_name
ORDER BY revenue DESC;
```

*Check:* Electronics is first with 850.92. A category with no sales would vanish; if it must appear, `LEFT JOIN` a pre-filtered CTE and `COALESCE` to 0.

### 4. W4 (Medium): customers who spent above average

*Grain:* one customer. Two aggregation levels, so use a CTE. Ask: is the average over customers who bought, or all 20?

```sql
WITH spend AS (
    SELECT o.customer_id, SUM(oi.quantity * oi.unit_price) AS total
    FROM orders o
    JOIN order_items oi USING (order_id)
    WHERE o.status = 'completed'
    GROUP BY o.customer_id
)
SELECT customer_id, total
FROM spend
WHERE total > (SELECT AVG(total) FROM spend)
ORDER BY total DESC;
```

*Check:* 17 buyers, average 200.68, 9 rows.

### 5. W5 (Hard): best-selling product(s) per category by quantity

*Grain:* one row per category, more if tied. Aggregate, then rank within category.

```sql
WITH sold AS (
    SELECT p.category_id, p.product_id, p.product_name, SUM(oi.quantity) AS units
    FROM products p
    JOIN order_items oi USING (product_id)
    JOIN orders o USING (order_id)
    WHERE o.status = 'completed'
    GROUP BY p.category_id, p.product_id, p.product_name
),
ranked AS (
    SELECT *, RANK() OVER (PARTITION BY category_id ORDER BY units DESC) AS rnk
    FROM sold
)
SELECT c.category_name, r.product_name, r.units
FROM ranked r
JOIN categories c USING (category_id)
WHERE r.rnk = 1
ORDER BY c.category_name, r.product_name;
```

*Check:* `ROW_NUMBER` would silently drop tied winners.

### 6. W6 (Hard): month-over-month revenue growth

*Grain:* one month. Bucket, then `LAG`.

```sql
WITH monthly AS (
    SELECT date_trunc('month', o.order_date)::date AS month,
           SUM(oi.quantity * oi.unit_price) AS revenue
    FROM orders o
    JOIN order_items oi USING (order_id)
    WHERE o.status = 'completed'
    GROUP BY 1
)
SELECT month, revenue,
       ROUND(100.0 * (revenue - LAG(revenue) OVER (ORDER BY month))
             / NULLIF(LAG(revenue) OVER (ORDER BY month), 0), 2) AS growth_pct
FROM monthly
ORDER BY month;
```

*Check:* first month is NULL. `LAG` means "previous row": if a month had no sales, build a date spine first.

### 7. W7 (Boss): orders whose payments do not match their items

*Grain:* one order. Two 1:N children, so aggregate each **before** joining.

```sql
WITH items AS (
    SELECT order_id, SUM(quantity * unit_price) AS item_total
    FROM order_items GROUP BY order_id
),
paid AS (
    SELECT order_id, SUM(amount) AS paid_total
    FROM payments WHERE status = 'success' GROUP BY order_id
)
SELECT o.order_id, o.status, i.item_total, COALESCE(p.paid_total, 0) AS paid_total
FROM orders o
JOIN items i USING (order_id)
LEFT JOIN paid p USING (order_id)
WHERE o.status = 'completed'
  AND i.item_total <> COALESCE(p.paid_total, 0)
ORDER BY o.order_id;
```

*Check:* returns orders 15, 16, 17, 18, 20.

## Pattern library

| Pattern | Core idea | Deeper practice |
|---|---|---|
| Top-N per group | rank in CTE, filter outside | 100-problems Q3, Q30; interview set-02 Q2 |
| Nth highest | `DENSE_RANK` | interview set-03 Q1; TCS Q1; Q37 |
| Anti-join | `NOT EXISTS` | interview set-01 Q1; Q10 |
| Self-join | two aliases | interview set-03 Q4; set-02 Q1 |
| Row vs aggregate | subquery or window | interview set-03 Q5; Q48 |
| Conditional aggregation | `FILTER` / `CASE` | interview set-06 Q4; Q65 |
| Running total, MoM | window + `LAG` | rolling-sum bonus; Q5, Q29, Q95 |
| Gaps and islands | `date - ROW_NUMBER()` | interview set-04 Q4; Q39 |
| Relational division | count distinct = total | interview set-06 Q2; Q50 |
| Duplicates | `ROW_NUMBER` per key | interview set-03 Q2–Q3; Q31 |
| Fan-out | pre-aggregate | interview set-02 Q5; set-04 Q1 |
| Pivot / unpivot | `CASE` / `VALUES` | interview set-05 Q3–Q4 |

**Say:** "Q\_\_" alone means `100-SQL-Problems/PostgreSQL_Solutions.md`.

### 8. Templates on TechBazaar

```sql
-- Second highest price (ties share a rank)
SELECT DISTINCT price FROM (
  SELECT price, DENSE_RANK() OVER (ORDER BY price DESC) AS r FROM products
) t WHERE r = 2;                                              -- 129.00

-- Active products never ordered
SELECT product_name FROM products p
WHERE p.is_active AND NOT EXISTS
  (SELECT 1 FROM order_items oi WHERE oi.product_id = p.product_id);   -- Hair Dryer

-- Conditional aggregation
SELECT customer_id,
       COUNT(*) FILTER (WHERE status = 'completed') AS completed,
       COUNT(*) FILTER (WHERE status = 'cancelled') AS cancelled
FROM orders GROUP BY customer_id;

-- Gaps and islands: consecutive order days per customer
WITH d AS (SELECT DISTINCT customer_id, order_date FROM orders),
g AS (
  SELECT *, order_date - (ROW_NUMBER() OVER
         (PARTITION BY customer_id ORDER BY order_date))::int AS grp
  FROM d
)
SELECT customer_id, MIN(order_date), MAX(order_date), COUNT(*) AS days
FROM g GROUP BY customer_id, grp ORDER BY days DESC;

-- Relational division: customers who bought from every category
SELECT o.customer_id
FROM orders o
JOIN order_items oi USING (order_id)
JOIN products p USING (product_id)
WHERE o.status = 'completed'
GROUP BY o.customer_id
HAVING COUNT(DISTINCT p.category_id) = (SELECT COUNT(*) FROM categories);

-- Duplicates: keep the lowest id (run inside a transaction)
DELETE FROM customers c
USING customers k
WHERE c.email = k.email AND c.customer_id > k.customer_id;

-- Missing order ids
SELECT g AS missing
FROM generate_series(1, (SELECT MAX(order_id) FROM orders)) g
WHERE NOT EXISTS (SELECT 1 FROM orders WHERE order_id = g);
```

On the clean seed the relational-division and missing-ID queries return no rows, and the duplicate delete removes nothing: no completed-order customer covers all 6 categories, there are no gaps, and emails are unique.

## Company map

| Company file | Recurring themes | Traps to rehearse |
|---|---|---|
| **Accenture** (15 Qs) | ranking functions, unsold products, pivot, 2nd highest per department, dedupe, 7-day rolling average, join row counts | `WHERE` vs `HAVING`; `DELETE`/`TRUNCATE`/`DROP`; NULL keys never match in joins |
| **Deloitte** (10 Qs) | location averages, `UNION` vs `UNION ALL`, daily streaks, success percentages, consecutive runs | integer division in percentages; duplicate dates breaking streaks; messy text values |
| **TCS** (10 Qs) | Nth highest, self-join manager, latest date per group, clone a table, top 3 per department, missing IDs, two-way city pairs | ties; employees without a manager; printing each pair once; unsold products needing `LEFT JOIN` + `COALESCE` |

These are themes from the repo's collections, not guaranteed current questions.

## Top 25 conceptual questions

### 9. DDL, DML, DQL?

**Say:** Define structure; change rows; read rows.

### 10. Declarative?

**Say:** You state the result; the planner chooses the method.

### 11. Primary key?

**Say:** Unique, non-null row identity.

### 12. Foreign key?

**Say:** A value that must exist in a referenced key.

### 13. PK vs UNIQUE?

**Say:** One PK, never null; many UNIQUE, NULLs allowed.

### 14. WHERE vs HAVING?

**Say:** Rows before grouping; groups after.

### 15. COUNT(*) vs COUNT(col) vs COUNT(DISTINCT col)?

**Say:** Rows; non-null values; distinct non-null values.

### 16. DELETE vs TRUNCATE vs DROP?

**Say:** Chosen rows; all rows; the table.

### 17. Why does NOT IN fail with NULL?

**Say:** `x <> NULL` is unknown, so nothing is true.

### 18. LEFT JOIN filter trap?

**Say:** `WHERE` on the right table removes unmatched rows.

### 19. UNION vs UNION ALL?

**Say:** Deduplicates vs keeps all.

### 20. CTE vs subquery vs view?

**Say:** Named within one statement; inline; saved in the database.

### 21. ROW_NUMBER, RANK, DENSE_RANK?

**Say:** 1-2-3; 1-1-3; 1-1-2.

### 22. COALESCE vs IFNULL?

**Say:** Standard, many arguments; MySQL, two.

### 23. Why store unit_price on order_items?

**Say:** Catalog prices change; history must not.

### 24. What is a join?

**Say:** Combining rows of tables on a condition.

### 25. INNER vs LEFT?

**Say:** Matches only vs all left rows.

### 26. What is a self-join?

**Say:** A table joined to itself under two aliases.

### 27. Correlated subquery?

**Say:** References the outer row.

### 28. EXISTS vs IN?

**Say:** Existence test vs value membership; `NOT EXISTS` is NULL-safe.

### 29. What is an index?

**Say:** A structure that speeds lookups at write and storage cost.

### 30. Why not index everything?

**Say:** Each index must be maintained on writes.

### 31. Normalisation?

**Say:** Organising data to remove redundancy and update anomalies.

### 32. ACID?

**Say:** Atomicity, consistency, isolation, durability.

### 33. GROUP BY vs window?

**Say:** Collapses rows vs preserves them.

## Common mistakes

```sql
-- NULL comparison
SELECT * FROM customers WHERE city = NULL;          -- bug: no rows
SELECT * FROM customers WHERE city IS NULL;         -- fix

-- Aggregate in WHERE
SELECT customer_id FROM orders WHERE COUNT(*) > 2 GROUP BY customer_id;    -- error
SELECT customer_id FROM orders GROUP BY customer_id HAVING COUNT(*) > 2;   -- fix

-- LEFT JOIN turned into INNER
SELECT c.first_name, o.order_id FROM customers c
LEFT JOIN orders o USING (customer_id) WHERE o.status = 'completed';       -- bug
SELECT c.first_name, o.order_id FROM customers c
LEFT JOIN orders o ON o.customer_id = c.customer_id
                  AND o.status = 'completed';                              -- fix

-- Integer division
SELECT COUNT(*) FILTER (WHERE status='completed') / COUNT(*) FROM orders;        -- 0
SELECT ROUND(100.0 * COUNT(*) FILTER (WHERE status='completed') / COUNT(*), 2)
FROM orders;                                                                     -- 86.67

-- Fan-out
SELECT SUM(p.amount) FROM payments p JOIN order_items oi USING (order_id);       -- inflated
SELECT SUM(amount) FROM payments;                                                -- fix
```

## Communication and follow-ups

- State assumptions early: "I'll count only completed orders and treat NULL city as unknown."
- Build in steps and narrate the grain after each.
- **Indexes:** "I'd index `orders(customer_id)` for this join, then confirm with `EXPLAIN ANALYZE`."
- **Scale:** mention pre-aggregation, keyset pagination, partitioning, only when asked or clearly relevant.
- **Transactions:** wrap multi-step writes (order, items, payment) so they succeed or fail together.
- If stuck, solve a smaller version and say what is missing.

## Pattern recipes

Each recipe is a shape to memorise. Full problems are in the practice workbook's problem bank.

```sql
-- Longest streak of order days per customer
WITH d AS (SELECT DISTINCT customer_id, order_date FROM orders),
g AS (SELECT customer_id, order_date - (ROW_NUMBER() OVER
             (PARTITION BY customer_id ORDER BY order_date))::int AS grp FROM d),
s AS (SELECT customer_id, COUNT(*) AS len FROM g GROUP BY customer_id, grp)
SELECT customer_id, MAX(len) AS longest FROM s GROUP BY customer_id ORDER BY longest DESC;

-- Median salary per department
SELECT department_id, PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY salary) AS median
FROM employees GROUP BY department_id;

-- Pareto: products that make up 80% of revenue
WITH r AS (SELECT product_id, SUM(quantity * unit_price) AS rev
           FROM order_items GROUP BY product_id),
c AS (SELECT *, SUM(rev) OVER (ORDER BY rev DESC, product_id) AS running,
             SUM(rev) OVER () AS total FROM r)
SELECT product_id, rev FROM c WHERE running - rev < 0.8 * total ORDER BY rev DESC;

-- Retention: share of first-month buyers who return the following month
WITH m AS (SELECT DISTINCT customer_id, date_trunc('month', order_date) AS month FROM orders),
f AS (SELECT customer_id, MIN(month) AS first_month FROM m GROUP BY customer_id)
SELECT f.first_month::date AS cohort, COUNT(*) AS size,
       ROUND(100.0 * COUNT(m.customer_id) / COUNT(*), 2) AS month_1_pct
FROM f
LEFT JOIN m ON m.customer_id = f.customer_id
           AND m.month = f.first_month + INTERVAL '1 month'
GROUP BY f.first_month ORDER BY cohort;

-- Overlaps: two ranges overlap when each starts before the other ends
--   a.start < b.end AND b.start < a.end AND a.id < b.id
```

## Company answers

### 34. Accenture

| They ask | Say |
|---|---|
| `RANK` vs `DENSE_RANK` | after a tie, `RANK` skips numbers, `DENSE_RANK` does not |
| `WHERE` vs `HAVING` | rows before grouping; groups after; only `HAVING` takes aggregates |
| `DELETE` / `TRUNCATE` / `DROP` | chosen rows; all rows; the table itself |
| `INNER` vs `LEFT JOIN` | matches only; every left row, NULLs where unmatched |
| speed up a query | plan first, index filter and join columns, select less, filter early, no functions on indexed columns |
| join row counts with duplicates | a key appearing m times and n times gives m × n rows; NULLs never match |

### 35. Deloitte

| Theme | Key move |
|---|---|
| messy text values | `LOWER(TRIM(city))` before comparing |
| success percentage | `100.0 * COUNT(*) FILTER (...) / COUNT(*)` |
| every day for N days | `COUNT(DISTINCT date) = N` over the window |
| consecutive runs | value or date minus `ROW_NUMBER()` |
| time to next order | `LEAD(order_date)` per client |
| `UNION` vs `UNION ALL` | removes duplicates (extra work) vs keeps everything |

### 36. TCS

| Theme | Key move |
|---|---|
| Nth highest | `DENSE_RANK() = N` |
| manager names | left self-join, so the top boss stays |
| zero counts | `LEFT JOIN` and count the right table's key |
| clone a table | `CREATE TABLE n (LIKE o INCLUDING ALL)` then `INSERT ... SELECT` |
| missing IDs | generate the series, then anti-join |
| two-way routes | self-join on reversed columns, keep `a < b` |

## More conceptual questions

### 37. View vs table?

**Say:** A view stores a query; a table stores rows.

### 38. When is a view updatable?

**Say:** One base table, and no grouping, `DISTINCT`, set operation or window function.

### 39. Procedure vs function?

**Say:** A procedure is run with `CALL`; a function returns a value used inside a query.

### 40. Trigger vs procedure?

**Say:** A trigger fires automatically on a data change; a procedure is called.

### 41. `BEFORE` vs `AFTER` trigger?

**Say:** Check or change the row first; react after it is written. Both are in the same transaction.

### 42. What is the left-prefix rule?

**Say:** An index on `(a, b)` serves `a` and `a, b` best, not `b` alone.

### 43. Why can an index be ignored?

**Say:** Small table, many matching rows, a function on the column, or stale statistics.

### 44. `EXPLAIN` vs `EXPLAIN ANALYZE`?

**Say:** Estimated plan vs actual run.

### 45. `ROWS` vs `RANGE`?

**Say:** Counts rows vs compares values, so ties and date gaps differ.

### 46. What stops a recursive CTE?

**Say:** A step that returns no rows.

### 47. `ANY` vs `ALL`?

**Say:** At least one comparison true vs every one true.

### 48. `COUNT(*)` vs `COUNT(1)`?

**Say:** The same.

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [SQL course (Hindi)](https://www.youtube.com/@chaiaurcode) by Chai aur Code, [sql-cc course data](https://github.com/wajeshubham/sql-cc) by wajeshubham, and [Mysql-course (MIT licence)](https://github.com/vivekpandey76/Mysql-course) by Vivek Pandey, with corrections and additions.

</div>
