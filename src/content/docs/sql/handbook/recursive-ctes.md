---
title: "Recursive CTEs"
description: "Recursive CTEs: a chapter of the SQL handbook."
head: [{"tag":"title","content":"Recursive CTEs | SQL notes"},{"tag":"style","content":"html:root{--hue:165}"}]
sidebar: {"label":"17. Recursive CTEs","order":17}
---

<nav class="doc-tabs" aria-label="SQL documents" data-pagefind-ignore><a href="/sql/handbook/" aria-current="true">Handbook</a><a href="/sql/interview/">Interview</a><a href="/sql/visual/">Visual guide</a><a href="/sql/cheatsheet/">Cheat sheet</a><a href="/sql/practice/">Practice</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>PostgreSQL 18, with MySQL 8.4 notes</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/SQL_Learning_Handbook.pdf">Handbook PDF</a></p>

A recursive CTE has an **anchor** (runs once) and a **recursive part** that reads only the rows from the previous step. It stops when a step returns nothing.

## 17.1 Org chart with a path

```sql
WITH RECURSIVE org AS (
    SELECT employee_id, first_name, 1 AS level, first_name::text AS path
    FROM employees
    WHERE manager_id IS NULL OR manager_id = employee_id   -- Priya manages herself
    UNION ALL
    SELECT e.employee_id, e.first_name, o.level + 1, o.path || ' > ' || e.first_name
    FROM employees e
    JOIN org o ON e.manager_id = o.employee_id
    WHERE e.employee_id <> e.manager_id                    -- prevents an endless loop
)
SELECT * FROM org ORDER BY path;                           -- 8 rows
```

Join `e.manager_id = o.employee_id` to walk **down** the tree; reverse it to walk **up**.

## 17.2 Number series and date spine

```sql
WITH RECURSIVE n AS (
    SELECT 1 AS num
    UNION ALL
    SELECT num + 1 FROM n WHERE num < 10
)
SELECT num FROM n;

SELECT d::date
FROM generate_series(DATE '2024-01-01', DATE '2024-01-31', INTERVAL '1 day') AS d;
```

**Depth limits:** MySQL stops at `cte_max_recursion_depth` (default 1000; raise it with `SET SESSION cte_max_recursion_depth = 5000;`). PostgreSQL has no such limit, so a missing stop condition runs until you cancel it. `generate_series` is PostgreSQL-only.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [SQL course (Hindi)](https://www.youtube.com/@chaiaurcode) by Chai aur Code, [sql-cc course data](https://github.com/wajeshubham/sql-cc) by wajeshubham, and [Mysql-course (MIT licence)](https://github.com/vivekpandey76/Mysql-course) by Vivek Pandey, with corrections and additions.

</div>
