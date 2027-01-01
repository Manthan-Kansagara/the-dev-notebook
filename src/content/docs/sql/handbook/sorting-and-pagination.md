---
title: "Sorting and pagination"
description: "Sorting and pagination: a chapter of the SQL handbook."
head: [{"tag":"title","content":"Sorting and pagination | SQL notes"},{"tag":"style","content":"html:root{--hue:165}"}]
sidebar: {"label":"6. Sorting and pagination","order":6}
---

<nav class="doc-tabs" aria-label="SQL documents" data-pagefind-ignore><a href="/sql/handbook/" aria-current="true">Handbook</a><a href="/sql/interview/">Interview</a><a href="/sql/visual/">Visual guide</a><a href="/sql/cheatsheet/">Cheat sheet</a><a href="/sql/practice/">Practice</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>PostgreSQL 18, with MySQL 8.4 notes</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/SQL_Learning_Handbook.pdf">Handbook PDF</a></p>

Without `ORDER BY`, row order is **not guaranteed**.

```sql
SELECT * FROM products ORDER BY category_id ASC, price DESC;
SELECT * FROM products ORDER BY price DESC LIMIT 10;
SELECT * FROM customers ORDER BY city NULLS LAST;
```

PostgreSQL puts NULLs **last** in `ASC` and **first** in `DESC`. MySQL does the opposite and lacks `NULLS FIRST/LAST`.

Several columns sort **left to right**: the second only orders rows that tie on the first. Each column has its own direction, and `ASC` is the default.

## 6.1 Pagination

`offset = (page - 1) * limit`

```sql
SELECT * FROM products
ORDER BY product_id
LIMIT 10 OFFSET 20;     -- page 3: products 21–30
```

Always order by something **unique** (add the ID as a tie-breaker), or pages can repeat or skip rows.

**Keyset pagination (Bonus):** large offsets still read and discard the skipped rows. Remember the last seen key instead:

```sql
SELECT * FROM products WHERE product_id > 20 ORDER BY product_id LIMIT 10;
```

It stays fast with an index but cannot jump to an arbitrary page.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [SQL course (Hindi)](https://www.youtube.com/@chaiaurcode) by Chai aur Code, [sql-cc course data](https://github.com/wajeshubham/sql-cc) by wajeshubham, and [Mysql-course (MIT licence)](https://github.com/vivekpandey76/Mysql-course) by Vivek Pandey, with corrections and additions.

</div>
