---
title: "Stored procedures and functions"
description: "Stored procedures and functions: a chapter of the SQL handbook."
head: [{"tag":"title","content":"Stored procedures and functions | SQL notes"},{"tag":"style","content":"html:root{--hue:165}"}]
sidebar: {"label":"20. Stored procedures and functions","order":20}
---

<nav class="doc-tabs" aria-label="SQL documents" data-pagefind-ignore><a href="/sql/handbook/" aria-current="true">Handbook</a><a href="/sql/interview/">Interview</a><a href="/sql/visual/">Visual guide</a><a href="/sql/cheatsheet/">Cheat sheet</a><a href="/sql/practice/">Practice</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>PostgreSQL 18, with MySQL 8.4 notes</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/SQL_Learning_Handbook.pdf">Handbook PDF</a></p>

**Why it exists.** Shared logic lives in one place instead of being repeated in every application, and several statements run in one call, with fewer network round trips.

A procedure is a saved program in the database, run with `CALL`. A function returns a value you can use inside a query.

```sql
CREATE PROCEDURE restock(p_id INT, p_qty INT)
LANGUAGE plpgsql AS $$
BEGIN
    UPDATE products SET stock_quantity = stock_quantity + p_qty
    WHERE product_id = p_id;
END $$;

CALL restock(3, 25);

CREATE PROCEDURE count_employees(OUT total INT)
LANGUAGE plpgsql AS $$
BEGIN
    SELECT COUNT(*) INTO total FROM employees;
END $$;

CALL count_employees(NULL);        -- returns one row: total = 8

CREATE FUNCTION employees_in(p_dept INT)
RETURNS SETOF employees
LANGUAGE sql AS $$
    SELECT * FROM employees WHERE department_id = p_dept;
$$;

SELECT first_name FROM employees_in(2);
```

| Parameter mode | Direction |
|---|---|
| `IN` (default) | caller to procedure |
| `OUT` | procedure to caller |
| `INOUT` | both |

**MySQL** needs a delimiter change so the `;` inside the body does not end the statement, and it may `SELECT` result sets directly:

```text
DELIMITER $$
CREATE PROCEDURE count_employees(OUT total INT)
BEGIN
    SELECT COUNT(*) INTO total FROM employees;
END $$
DELIMITER ;

CALL count_employees(@n);
SELECT @n;
```

Manage with `SHOW PROCEDURE STATUS` and `SHOW CREATE PROCEDURE` in MySQL, `\df` and `\sf` in `psql`. Remove with `DROP PROCEDURE name;`. `DROP ... IF EXISTS` skips the error when the object is not there, which makes scripts safe to run twice. In MySQL, `ALTER PROCEDURE` cannot change the body: drop and recreate. PostgreSQL has `CREATE OR REPLACE`.

**View or procedure?** A view is one `SELECT` you read from. A procedure can run several statements, use variables, `IF` and loops, and change data.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [SQL course (Hindi)](https://www.youtube.com/@chaiaurcode) by Chai aur Code, [sql-cc course data](https://github.com/wajeshubham/sql-cc) by wajeshubham, and [Mysql-course (MIT licence)](https://github.com/vivekpandey76/Mysql-course) by Vivek Pandey, with corrections and additions.

</div>
