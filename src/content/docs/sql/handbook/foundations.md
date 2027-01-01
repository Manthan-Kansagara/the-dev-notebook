---
title: "Foundations"
description: "Foundations: a chapter of the SQL handbook."
head: [{"tag":"title","content":"Foundations | SQL notes"},{"tag":"style","content":"html:root{--hue:165}"}]
sidebar: {"label":"1. Foundations","order":1}
---

<nav class="doc-tabs" aria-label="SQL documents" data-pagefind-ignore><a href="/sql/handbook/" aria-current="true">Handbook</a><a href="/sql/interview/">Interview</a><a href="/sql/visual/">Visual guide</a><a href="/sql/cheatsheet/">Cheat sheet</a><a href="/sql/practice/">Practice</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>PostgreSQL 18, with MySQL 8.4 notes</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/SQL_Learning_Handbook.pdf">Handbook PDF</a></p>

Primary dialect: **PostgreSQL 18**. Examples use the TechBazaar sample shop from the public `sql-cc` repository. Output figures come from a clean seed (8 employees, 6 categories, 30 products, 20 customers, 45 orders, 69 order items, 40 payments).

:::note[Sources]{icon="open-book"}
My own summary of the Chai aur Code SQL course (Hindi), the public `sql-cc` data and the MIT-licensed `Mysql-course` documents, plus added explanation. Parts marked **Bonus**, and sections 15–22, go beyond the video course.
:::

**Mental model:** Data must outlive the program. RAM is fast but volatile; SSD/HDD is persistent. A **DBMS** is the software between your app and the disk that stores, finds and protects the data, including under concurrent use.

| Term | Meaning |
|---|---|
| Data | Facts about things: products, customers, orders |
| Database | An organised collection of that data |
| DBMS | Software managing databases (PostgreSQL can host many) |
| RDBMS | DBMS that stores data as related tables (PostgreSQL, MySQL, Oracle, SQL Server) |
| SQL | The language you use to talk to an RDBMS |

**CRUD** maps to SQL: Create → `INSERT`, Read → `SELECT`, Update → `UPDATE`, Delete → `DELETE`.

## 1.1 Declarative vs imperative

In SQL you say **what** you want; the engine decides **how**.

```js
// JavaScript: you write the how
const result = [];
for (const u of users) {
  if (u.age > 20) result.push(u);
}
```

```sql
-- SQL: you write the what
SELECT * FROM users WHERE age > 20;
```

## 1.2 Anatomy of a query

```sql
SELECT first_name, email      -- keyword + identifiers
FROM customers                -- keyword + table identifier
WHERE loyalty_points > 100;   -- condition: identifier, operator, literal
```

- **Keywords** are reserved words. **Identifiers** name tables and columns. **Operators** compare or combine. **Literals** are fixed values.
- Strings use **single quotes** (`'USA'`). Double quotes are for identifiers (`"Product Name"`).
- `--` starts a comment. `;` ends a statement.

## 1.3 Dialects

| Need | PostgreSQL | MySQL |
|---|---|---|
| Auto-increment | `SERIAL` or `GENERATED ALWAYS AS IDENTITY` | `AUTO_INCREMENT` |
| Case-insensitive match | `ILIKE` | `LIKE` (usually case-insensitive by collation) |
| NULL fallback | `COALESCE` | `COALESCE` or `IFNULL` |
| Quote an identifier | `"name"` | `` `name` `` |

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [SQL course (Hindi)](https://www.youtube.com/@chaiaurcode) by Chai aur Code, [sql-cc course data](https://github.com/wajeshubham/sql-cc) by wajeshubham, and [Mysql-course (MIT licence)](https://github.com/vivekpandey76/Mysql-course) by Vivek Pandey, with corrections and additions.

</div>
