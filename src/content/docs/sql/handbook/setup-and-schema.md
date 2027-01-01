---
title: "Setup and schema"
description: "Setup and schema: a chapter of the SQL handbook."
head: [{"tag":"title","content":"Setup and schema | SQL notes"},{"tag":"style","content":"html:root{--hue:165}"}]
sidebar: {"label":"2. Setup and schema","order":2}
---

<nav class="doc-tabs" aria-label="SQL documents" data-pagefind-ignore><a href="/sql/handbook/" aria-current="true">Handbook</a><a href="/sql/interview/">Interview</a><a href="/sql/visual/">Visual guide</a><a href="/sql/cheatsheet/">Cheat sheet</a><a href="/sql/practice/">Practice</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>PostgreSQL 18, with MySQL 8.4 notes</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/SQL_Learning_Handbook.pdf">Handbook PDF</a></p>

Start PostgreSQL in Docker and create the database:

```bash
docker run -d --name sql_cc -e POSTGRES_PASSWORD=postgres -p 5432:5432 postgres:18
docker exec -it sql_cc psql -U postgres -c "CREATE DATABASE chaicode_ecom_db;"
```

Then load the data. Order matters:

1. `notes.sql` lines 9–55 (`departments`, `employees`). First change Sara Osei's `department_id` from `5` to `3`: department 5 does not exist, so the whole `employees` insert would fail.
2. `dml_setup.sql` (the other six tables).
3. `union_setup.sql` only when you reach set operations.

## 2.1 Data model

| Table | One row is | Links |
|---|---|---|
| `departments` | a department | |
| `employees` | an employee | `department_id` → departments, `manager_id` → employees |
| `categories` | a product category | |
| `products` | a product | `category_id` → categories |
| `customers` | a customer | `referred_by` → customers |
| `orders` | an order | `customer_id` → customers, `employee_id` → employees (NULL = web order) |
| `order_items` | one product line in an order | `order_id` → orders (cascade), `product_id` → products |
| `payments` | a payment | `order_id` → orders (cascade) |

`order_items` is the **junction table** that turns orders ↔ products into many-to-many.

## 2.2 Seed quirks you should know

- Product 3 (USB-C Hub) has 0 stock. Product 20 (Rain Jacket) is discontinued. Product 28 (Hair Dryer) is the only product never ordered.
- Customers 19 (Sofia) and 20 (Tomas) have no orders. Customer 18 (Ravi) has one, cancelled.
- 10 of 20 customers have no phone; 2 have no city.
- Order status: 39 completed, 3 cancelled, 2 pending, 1 refunded. 15 orders are web orders (`employee_id IS NULL`).
- Orders 4, 8, 19, 26, 37 have no payment.
- `order_items.unit_price` is the price at sale time (order 1 keyboard 74.99 vs catalog 79.99; order 33 book 39.99 vs 42.00).
- **Payments do not match line totals for orders 15, 16, 17, 18 and 20** (e.g. order 15: items 59.99, paid 163.50). Treat it as dirty data. It is a useful reconciliation exercise, and it means "revenue" differs depending on which table you sum.
- Priya (employee 1) is her own manager. `notes.sql` also inserts employee 2 as first name `Fake`, last name `Robert`.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [SQL course (Hindi)](https://www.youtube.com/@chaiaurcode) by Chai aur Code, [sql-cc course data](https://github.com/wajeshubham/sql-cc) by wajeshubham, and [Mysql-course (MIT licence)](https://github.com/vivekpandey76/Mysql-course) by Vivek Pandey, with corrections and additions.

</div>
