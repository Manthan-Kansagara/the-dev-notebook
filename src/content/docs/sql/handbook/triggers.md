---
title: "Triggers"
description: "Triggers: a chapter of the SQL handbook."
head: [{"tag":"title","content":"Triggers | SQL notes"},{"tag":"style","content":"html:root{--hue:165}"}]
sidebar: {"label":"21. Triggers","order":21}
---

<nav class="doc-tabs" aria-label="SQL documents" data-pagefind-ignore><a href="/sql/handbook/" aria-current="true">Handbook</a><a href="/sql/interview/">Interview</a><a href="/sql/visual/">Visual guide</a><a href="/sql/cheatsheet/">Cheat sheet</a><a href="/sql/practice/">Practice</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>PostgreSQL 18, with MySQL 8.4 notes</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/SQL_Learning_Handbook.pdf">Handbook PDF</a></p>

A trigger runs **automatically** on `INSERT`, `UPDATE` or `DELETE`. PostgreSQL needs a trigger function plus the trigger; MySQL writes the body inside the trigger.

| | `OLD` | `NEW` |
|---|---|---|
| `INSERT` | none | the new row |
| `UPDATE` | row before | row after |
| `DELETE` | the removed row | none |

- **`BEFORE`** triggers can check or change the incoming row.
- **`AFTER`** triggers react to it, for example by writing a log.
- Both run **inside the same transaction** as the statement: if the trigger fails, the change is rolled back.

## 21.1 Salary audit log

```sql
CREATE TABLE salary_history (
    id            SERIAL PRIMARY KEY,
    employee_id   INT,
    old_salary    INT,
    new_salary    INT,
    changed_on    DATE,
    increment_pct NUMERIC(6,2)
);

CREATE FUNCTION log_salary_change() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
    INSERT INTO salary_history
        (employee_id, old_salary, new_salary, changed_on, increment_pct)
    VALUES (OLD.employee_id, OLD.salary, NEW.salary, CURRENT_DATE,
            ROUND(100.0 * (NEW.salary - OLD.salary) / OLD.salary, 2));
    RETURN NEW;
END $$;

CREATE TRIGGER trg_salary_change
AFTER UPDATE OF salary ON employees
FOR EACH ROW
WHEN (OLD.salary IS DISTINCT FROM NEW.salary)     -- only real changes
EXECUTE FUNCTION log_salary_change();

UPDATE employees SET salary = salary + 5000 WHERE employee_id = 3;
SELECT * FROM salary_history;                      -- one row
```

Without the `WHEN` guard, rewriting the same salary would log a 0% change. MySQL has no `WHEN` clause: wrap the insert in `IF OLD.salary <> NEW.salary THEN ... END IF;`.

## 21.2 Keeping stock in step

```sql
CREATE FUNCTION reduce_stock() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
    UPDATE products SET stock_quantity = stock_quantity - NEW.quantity
    WHERE product_id = NEW.product_id;
    RETURN NEW;
END $$;

CREATE TRIGGER trg_reduce_stock
AFTER INSERT ON order_items
FOR EACH ROW EXECUTE FUNCTION reduce_stock();
```

If stock would go negative, the `CHECK` fails and the insert is undone. `FOR EACH ROW` runs once per affected row.

Manage with `\dS tablename` (PostgreSQL) or `SHOW TRIGGERS` (MySQL). `DROP TRIGGER name ON table;` (MySQL: `DROP TRIGGER name;`). MySQL has no `ALTER TRIGGER`: to change one, drop it and create it again. Triggers are invisible in application code, so keep them few and documented.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [SQL course (Hindi)](https://www.youtube.com/@chaiaurcode) by Chai aur Code, [sql-cc course data](https://github.com/wajeshubham/sql-cc) by wajeshubham, and [Mysql-course (MIT licence)](https://github.com/vivekpandey76/Mysql-course) by Vivek Pandey, with corrections and additions.

</div>
