---
title: "SQL practice workbook"
description: "SQL practice workbook: Queries, joins, window functions, indexes and transactions."
sidebar: {"label":"Practice workbook","order":5}
head: [{"tag":"style","content":"html:root{--hue:165}"}]
---

<nav class="doc-tabs" aria-label="SQL documents" data-pagefind-ignore><a href="/sql/handbook/">Handbook</a><a href="/sql/interview/">Interview</a><a href="/sql/visual/">Visual guide</a><a href="/sql/cheatsheet/">Cheat sheet</a><a href="/sql/practice/" aria-current="true">Practice</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>PostgreSQL 18, with MySQL 8.4 notes</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/SQL_Practice_Workbook.pdf">Practice workbook PDF</a></p>

24 graded exercises and all 221 course problems, with ideas, traps and tested solutions.

Run against `chaicode_ecom_db` on a **clean seed** (without `union_setup.sql` or the `notes.sql` demo changes).

Part 1 is 24 graded exercises on TechBazaar. Part 2 is the problem bank: the problems from the MIT-licensed [Mysql-course repository](https://github.com/vivekpandey76/Mysql-course) by Vivek Pandey.

## Easy

### 1. All USA customers

Hint: `WHERE`. Expected: 15 rows.

**Solution:**

```sql
SELECT * FROM customers WHERE country = 'USA';
```

### 2. Customers with no phone

Hint: NULL test. Expected: 10 rows.

**Solution:**

```sql
SELECT first_name, last_name FROM customers WHERE phone IS NULL;
```

### 3. Five most expensive products

Hint: sort and limit. Expected: 5 rows, Monitor first.

**Solution:**

```sql
SELECT product_name, price FROM products ORDER BY price DESC, product_id LIMIT 5;
```

### 4. Distinct customer countries

Expected: 6 rows.

**Solution:**

```sql
SELECT DISTINCT country FROM customers ORDER BY country;
```

### 5. Products priced 20 to 40 inclusive

Hint: `BETWEEN`. Expected: 7 rows.

**Solution:**

```sql
SELECT product_name, price FROM products WHERE price BETWEEN 20 AND 40 ORDER BY price;
```

### 6. Page 3 of products, 10 per page

Expected: IDs 21–30.

**Solution:**

```sql
SELECT * FROM products ORDER BY product_id LIMIT 10 OFFSET 20;
```

## Medium

### 7. Orders per status

Expected: 4 rows (completed 39, cancelled 3, pending 2, refunded 1).

**Solution:**

```sql
SELECT status, COUNT(*) FROM orders GROUP BY status ORDER BY COUNT(*) DESC;
```

### 8. Every order with its handler, or 'Web'

Hint: `LEFT JOIN` + `COALESCE`. Expected: 45 rows, 15 'Web'.

**Solution:**

```sql
SELECT o.order_id, COALESCE(e.first_name, 'Web') AS handled_by
FROM orders o LEFT JOIN employees e USING (employee_id)
ORDER BY o.order_id;
```

### 9. Customers with no orders

Expected: 2 rows.

**Solution:**

```sql
SELECT first_name FROM customers c
WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id);
```

### 10. Orders with no payment

Expected: 5 rows (4, 8, 19, 26, 37).

**Solution:**

```sql
SELECT o.order_id, o.status FROM orders o
LEFT JOIN payments p USING (order_id)
WHERE p.payment_id IS NULL ORDER BY o.order_id;
```

### 11. Customers with 4 or more orders

Hint: `HAVING`. Expected: 3 rows (customers 1, 7, 9).

**Solution:**

```sql
SELECT customer_id, COUNT(*) FROM orders
GROUP BY customer_id HAVING COUNT(*) >= 4 ORDER BY 2 DESC, 1;
```

### 12. Who referred whom

Hint: self-join. Expected: 5 rows.

**Solution:**

```sql
SELECT c.first_name AS customer, r.first_name AS referrer
FROM customers c JOIN customers r ON r.customer_id = c.referred_by;
```

### 13. Products above the overall average price

Expected: 10 rows.

**Solution:**

```sql
SELECT product_name, price FROM products
WHERE price > (SELECT AVG(price) FROM products) ORDER BY price DESC;
```

### 14. Payment total and count per method

Expected: one row per method used, only successful payments.

**Solution:**

```sql
SELECT payment_method, COUNT(*), SUM(amount) FROM payments
WHERE status = 'success' GROUP BY payment_method ORDER BY SUM(amount) DESC;
```

## Hard

### 15. Products above their category average

Hint: window function in a CTE. Expected: 14 rows.

**Solution:**

```sql
WITH x AS (
  SELECT product_name, price, AVG(price) OVER (PARTITION BY category_id) AS cat_avg
  FROM products
)
SELECT product_name, price, ROUND(cat_avg,2) FROM x WHERE price > cat_avg;
```

### 16. Top 2 priced products per category

Expected: 12 rows (no ties inside a category's top two).

**Solution:**

```sql
WITH r AS (
  SELECT category_id, product_name, price,
         DENSE_RANK() OVER (PARTITION BY category_id ORDER BY price DESC) AS rnk
  FROM products
)
SELECT * FROM r WHERE rnk <= 2 ORDER BY category_id, rnk;
```

### 17. Running completed revenue by month

Expected: 6 rows, final total 3411.53.

**Solution:**

```sql
WITH m AS (
  SELECT date_trunc('month', order_date)::date AS month, SUM(quantity*unit_price) AS rev
  FROM orders JOIN order_items USING (order_id)
  WHERE status = 'completed' GROUP BY 1
)
SELECT month, rev, SUM(rev) OVER (ORDER BY month) AS running FROM m ORDER BY month;
```

### 18. Each customer's first order

Expected: 18 rows (one per customer who ordered).

**Solution:**

```sql
SELECT DISTINCT ON (customer_id) customer_id, order_id, order_date
FROM orders ORDER BY customer_id, order_date, order_id;
```

`DISTINCT ON` is PostgreSQL-only; elsewhere use `ROW_NUMBER`.

### 19. Days between a customer's consecutive orders

Hint: `LAG`. Expected: 45 rows, first per customer NULL.

**Solution:**

```sql
SELECT customer_id, order_id, order_date,
       order_date - LAG(order_date) OVER (PARTITION BY customer_id ORDER BY order_date, order_id) AS gap_days
FROM orders ORDER BY customer_id, order_date;
```

### 20. Each product's share of completed revenue

Hint: window over an aggregate. Expected: 28 rows; shares sum to about 100.

**Solution:**

```sql
SELECT p.product_name,
       SUM(oi.quantity*oi.unit_price) AS revenue,
       ROUND(100.0 * SUM(oi.quantity*oi.unit_price)
             / SUM(SUM(oi.quantity*oi.unit_price)) OVER (), 2) AS pct
FROM products p
JOIN order_items oi USING (product_id)
JOIN orders o USING (order_id)
WHERE o.status = 'completed'
GROUP BY p.product_id, p.product_name
ORDER BY revenue DESC;
```

## Interview boss

### 21. Org chart with levels

Hint: recursive CTE; Priya manages herself. Expected: 8 rows.

**Solution:**

```sql
WITH RECURSIVE org AS (
  SELECT employee_id, first_name, 1 AS level FROM employees
  WHERE manager_id IS NULL OR manager_id = employee_id
  UNION ALL
  SELECT e.employee_id, e.first_name, o.level + 1
  FROM employees e JOIN org o ON e.manager_id = o.employee_id
  WHERE e.employee_id <> e.manager_id
)
SELECT * FROM org ORDER BY level, employee_id;
```

### 22. Payment mismatches

Expected: 5 rows (15, 16, 17, 18, 20).

**Solution:**

See walkthrough W7 in `interview-prep.md`. Key point: aggregate both child tables before joining.

### 23. Days in January 2024 with no orders

Hint: `generate_series` anti-join. Expected: 23 rows.

**Solution:**

```sql
SELECT d::date
FROM generate_series(DATE '2024-01-01', DATE '2024-01-31', INTERVAL '1 day') d
WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.order_date = d::date);
```

### 24. Customers whose latest order value beat their previous one

Hint: totals per order, then `LAG`, keep the newest row. Expected: 4 rows.

**Solution:**

```sql
WITH t AS (
  SELECT o.customer_id, o.order_id, o.order_date, SUM(oi.quantity*oi.unit_price) AS total
  FROM orders o JOIN order_items oi USING (order_id)
  WHERE o.status = 'completed'
  GROUP BY o.customer_id, o.order_id, o.order_date
),
s AS (
  SELECT *,
         LAG(total) OVER (PARTITION BY customer_id ORDER BY order_date, order_id) AS prev,
         ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date DESC, order_id DESC) AS rn
  FROM t
)
SELECT customer_id, prev, total FROM s WHERE rn = 1 AND total > prev;
```

## Problem bank

All 221 problems from `Mysql-course`, grouped by pattern. Repeated problems share one entry and list every source tag. The SQL is PostgreSQL; each query was run on PostgreSQL and checked against the expected output (`100-Q`) or against the MySQL original (all others). MySQL notes show where the syntax differs.

| Tag | Source | Data to load |
|---|---|---|
| `100-Q` | `100-SQL-Problems/PostgreSQL_Solutions.md` | `PostgreSQL.sql` |
| `LC-set.question` | `leetcode-problems/` (LeetCode SQL 50) | schema in the set file |
| `ACC`, `DEL`, `TCS` | `company-based-questions/` | dataset under each question |
| `IQ-set-question` | `interview-questions/` | dataset under each question |
| `RS` | `bonus-problems/` (rolling sums) | dataset under each question |

## Bank 1: Filtering basics

### B1. Recyclable and Low Fat Products

`LC-1.1`

Find the IDs of products that are both **low fat** and **recyclable**.

Tables: `Products(product_id, low_fats, recyclable)`

**Idea:** Two equality filters joined with `AND`.

**Trap:** `OR` would return products that have only one of the two properties.

```sql
SELECT product_id
FROM Products
WHERE low_fats = 'Y' AND recyclable = 'Y';
```

### B2. Find Customer Referee

`LC-1.2`

Find the names of customers who were **not** referred by the customer with `id = 2`.

Tables: `Customer(id, name, referee_id)`

**Idea:** Keep rows where the referee differs **or** is missing.

**Trap:** `referee_id != 2` alone drops NULL rows, because `NULL != 2` is unknown.

```sql
SELECT name
FROM Customer
WHERE referee_id != 2 OR referee_id IS NULL;
```

### B3. Big Countries

`LC-1.3`

A country is **big** if it has an area of at least 3,000,000 km² **or** a population of at least 25,000,000. Return the name, population, and area of every big country.

Tables: `World(name, continent, area, population, gdp)`

**Idea:** Either condition qualifies, so use `OR`.

**Trap:** Both limits are inclusive: `>=`, not `>`.

```sql
SELECT name, population, area
FROM World
WHERE area >= 3000000 OR population >= 25000000;
```

### B4. Article Views I

`LC-1.4`

Find all the authors who viewed at least one of their **own** articles. Return the result sorted by `id` ascending.

Tables: `Views(article_id, author_id, viewer_id, view_date)`

**Idea:** Compare two columns of the same row, then `DISTINCT`.

**Trap:** One author can view their own article many times.

```sql
SELECT DISTINCT author_id AS id
FROM Views
WHERE author_id = viewer_id
ORDER BY author_id;
```

### B5. Not Boring Movies

`LC-2.5`

Report the movies with an **odd** `id` whose description is **not** "boring", ordered by rating descending.

Tables: `Cinema(id, movie, description, rating)`

**Idea:** Modulo for odd ids, plus an inequality.

**Trap:** `<>` also drops rows where the description is NULL.

```sql
SELECT *
FROM Cinema
WHERE id % 2 = 1 AND description <> 'boring'
ORDER BY rating DESC;
```

## Bank 2: Strings, dates and CASE

### B6. Find employees who joined in the last 30 days (today = 2024-12-31, so hire_date from 2024-12-01).

`100-Q19`

**Idea:** "Last 30 days" from 2024-12-31 means hire dates after 2024-12-01 minus 0 days, i.e. 2024-12-01 to 2024-12-31. Use the fixed reference date, not the clock.

**Trap:** "Today" is fixed at 2024-12-31 in this dataset.

```sql
SELECT emp_name, hire_date
FROM employees
WHERE hire_date >= DATE '2024-12-31' - 30   -- = 2024-12-01
  AND hire_date <= DATE '2024-12-31'
ORDER BY hire_date;
```

**From MySQL:** DATE_SUB('2024-12-31', INTERVAL 30 DAY) becomes DATE '2024-12-31' - 30.

### B7. Find employees whose names start with 'A' and end with 'n'.

`100-Q27`

**Idea:** `'A%n'` = starts with A, ends with n. `LIKE` is case-sensitive in PostgreSQL (use `ILIKE` to ignore case); MySQL's default collation ignores case.

**Trap:** `LIKE` is case-sensitive in PostgreSQL.

```sql
SELECT emp_id, emp_name
FROM employees
WHERE emp_name LIKE 'A%n'
ORDER BY emp_id;
```

### B8. Find the number of working days (Mon to Fri, both dates inclusive) between each employee's joining date and 2024-12-31. Show employees who joined in 2024.

`100-Q83`

**Idea:** Generate every date in 2024 with a recursive CTE, join it to each employee's range, and count the Monday-to-Friday dates.

**Trap:** Exclude Saturday and Sunday by day-of-week number.

```sql
WITH RECURSIVE calendar AS (
    SELECT DATE '2024-01-01' AS d
    UNION ALL
    SELECT (d + INTERVAL '1 day')::date FROM calendar WHERE d < '2024-12-31'
)
SELECT e.emp_name, e.hire_date,
       COUNT(c.d) AS working_days
FROM employees e
JOIN calendar c
  ON c.d BETWEEN e.hire_date AND '2024-12-31'
 AND EXTRACT(ISODOW FROM c.d) < 6     -- 1 = Monday ... 5 = Friday
WHERE e.hire_date >= '2024-01-01' AND e.hire_date < '2025-01-01'
GROUP BY e.emp_id, e.emp_name, e.hire_date
ORDER BY e.hire_date;
```

**From MySQL:** DATE('2024-01-01') becomes DATE '2024-01-01', + INTERVAL 1 DAY becomes + INTERVAL '1 day' cast to date, and WEEKDAY(d) < 5 becomes EXTRACT(ISODOW FROM d) < 6.

### B9. Calculate the average time (days from order_date to delivered_date) taken to complete orders for each month (Completed orders only, by order month).

`100-Q85`

**Idea:** Filter to completed orders, group by order month, and average the days from order to delivery.

**Trap:** Average only completed orders that have a delivery date.

```sql
SELECT TO_CHAR(order_date, 'YYYY-MM') AS month,
       COUNT(*) AS completed_orders,
       ROUND(AVG(delivered_date - order_date), 2) AS avg_days_to_complete
FROM orders
WHERE status = 'Completed' AND delivered_date IS NOT NULL
GROUP BY TO_CHAR(order_date, 'YYYY-MM')
ORDER BY month;
```

**From MySQL:** DATE_FORMAT becomes TO_CHAR(d,'YYYY-MM') and DATEDIFF becomes date subtraction.

### B10. Invalid Tweets

`LC-1.5`

A tweet is **invalid** if the number of characters in its content is **strictly greater than 15**. Return the IDs of all invalid tweets.

Tables: `Tweets(tweet_id, content)`

**Idea:** Filter on string length.

**Trap:** MySQL `LENGTH` counts bytes, so use `CHAR_LENGTH` there; PostgreSQL `LENGTH` counts characters.

```sql
SELECT tweet_id
FROM Tweets
WHERE LENGTH(content) > 15;
```

### B11. Triangle Judgement

`LC-4.2`

For each row of three side lengths, report whether they can form a triangle.

Tables: `Triangle(x, y, z)`

**Idea:** `CASE` checking all three triangle inequalities.

**Trap:** Checking one side is not enough.

```sql
SELECT *,
       CASE
           WHEN x + y > z AND y + z > x AND z + x > y
           THEN 'Yes'
           ELSE 'No'
       END AS triangle
FROM Triangle;
```

### B12. Exchange Seats

`LC-4.8`

Swap seats for every **pair of consecutive students**. If the number of students is **odd**, the last one keeps their seat. Order by `id`.

Tables: `Seat(id, student)`

**Idea:** `CASE` computes each student's new seat id.

**Trap:** The last odd id has no partner and keeps its seat.

```sql
SELECT CASE
           WHEN id % 2 = 1 AND id = (SELECT MAX(id) FROM Seat) THEN id
           WHEN id % 2 = 0 THEN id - 1
           ELSE id + 1
       END AS id,
       student
FROM Seat
ORDER BY id;
```

### B13. Fix Names in a Table

`LC-5.4`

Fix the names so that only the **first character is uppercase** and the rest are lowercase. Order by `user_id`.

Tables: `Users(user_id, name)`

**Idea:** Upper-case the first character, lower-case the rest.

**Trap:** `SUBSTRING` positions start at 1.

```sql
SELECT user_id,
       CONCAT(UPPER(SUBSTRING(name, 1, 1)), LOWER(SUBSTRING(name, 2))) AS name
FROM Users
ORDER BY user_id;
```

### B14. Patients With a Condition

`LC-5.5`

Find patients with **Type I Diabetes**, whose condition code starts with the prefix **`DIAB1`**. The `conditions` column holds space-separated codes.

Tables: `Patients(patient_id, patient_name, conditions)`

**Idea:** Match the code at the start or after a space.

**Trap:** `'%DIAB1%'` would also match codes such as `XDIAB1`.

```sql
SELECT *
FROM Patients
WHERE conditions LIKE 'DIAB1%' OR conditions LIKE '% DIAB1%';
```

### B15. Group Sold Products By The Date

`LC-5.8`

For each sell date, report **how many distinct products** were sold and a **comma-separated, alphabetically sorted list** of them. Order by date.

Tables: `Activities(sell_date, product)`

**Idea:** Aggregate names into one sorted, de-duplicated string.

**Trap:** Without `DISTINCT` and `ORDER BY` the list is unpredictable.

```sql
SELECT sell_date,
       COUNT(DISTINCT product) AS num_sold,
       STRING_AGG(DISTINCT product, ',' ORDER BY product) AS products
FROM Activities
GROUP BY sell_date
ORDER BY sell_date;
```

**MySQL:** `GROUP_CONCAT(DISTINCT x ORDER BY x)`.

### B16. Find Users With Valid E-Mails

`LC-5.10`

Find users with a **valid email**: a prefix that **starts with a letter**, contains only **letters, digits, underscore `_`, period `.`, and dash `-`**, followed by the domain **`@leetcode.com`**.

Tables: `Users(user_id, name, mail)`

**Idea:** Anchored regular expression on the whole address.

**Trap:** Escape the dot and anchor with `^...$`. The `~` operator is case-sensitive.

```sql
SELECT *
FROM Users
WHERE mail ~ '^[a-zA-Z][a-zA-Z0-9_.-]*@leetcode\.com$';
```

**MySQL:** `REGEXP`, with the backslash doubled in the string: `'...@leetcode\\.com$'`. A single `\.` loses its backslash and matches any character. Add `LIKE BINARY` to force case.

### B17. People Living in Delhi, Mumbai or Hubli

`DEL-Q1`

Return every person whose city is Delhi, Mumbai or Hubli. The `city` column is messy: mixed case (`'delhi'`, `'MUMBAI'`), leading and trailing spaces (`'  HUBLI'`, `'Mumbai  '`), `NULL`s and empty strings.

1. Match the city regardless of case and surrounding spaces.
2. Do **not** match cities that only contain the name (`'New Delhi'`, `'Navi Mumbai'`).
3. `NULL` and empty cities must not appear.
4. Return the city as stored. Order by `person_id`.

Tables: `people(person_id, person_name, city)`

**Idea:** Trim and lower-case before `IN`.

**Trap:** Stray spaces and capitals break exact matches.

```sql
SELECT person_id,
       person_name,
       city
FROM people
WHERE LOWER(TRIM(city)) IN ('delhi', 'mumbai', 'hubli')
ORDER BY person_id;
```

### B18. Average delivery time per restaurant

`IQ-1-Q2`

Find the average delivery time (in minutes) per restaurant.

Tables: `orders(order_id, restaurant_name, order_time, delivery_time)`

**Idea:** Subtract timestamps and convert to minutes.

**Trap:** A `WHERE` on undelivered orders is not needed for `AVG`, which skips NULL.

```sql
SELECT restaurant_name,
       ROUND(AVG(EXTRACT(EPOCH FROM delivery_time - order_time) / 60), 2) AS avg_delivery_minutes
FROM orders
GROUP BY restaurant_name
ORDER BY avg_delivery_minutes;
```

**MySQL:** `TIMESTAMPDIFF(SECOND, a, b) / 60`. `TIMESTAMPDIFF(MINUTE, a, b)` drops the seconds.

### B19. Extract name & email components

`IQ-5-Q1`

From free-text `full_name` and `email`, derive first name, last name, initials, the email username (before `@`), the domain (after `@`), and the top-level domain (after the last `.`).

Tables: `users6(id, full_name, email)`

**Idea:** Split on space and `@`; negative positions count from the end.

**Trap:** Middle names and several dots need care.

```sql
SELECT SPLIT_PART(full_name, ' ', 1) AS first_name,
       SPLIT_PART(full_name, ' ', -1) AS last_name,
       LEFT(SPLIT_PART(full_name, ' ', 1), 1) || LEFT(SPLIT_PART(full_name, ' ', -1), 1) AS initials,
       SPLIT_PART(email, '@', 1)  AS email_user,
       SPLIT_PART(email, '@', -1) AS email_domain,
       SPLIT_PART(email, '.', -1) AS tld
FROM users6
ORDER BY id;
```

**MySQL:** `SUBSTRING_INDEX(s, delim, n)` instead of `SPLIT_PART`.

## Bank 3: Joins and anti-joins

### B20. Find customers who have never placed an order.

`100-Q2` `100-Q38` `IQ-1-Q1`

**Idea:** Keep every customer and look for a matching order. Customers with no match are the answer. `LEFT JOIN` + `IS NULL` and `NOT EXISTS` are the two standard anti-join forms.

**Trap:** `NOT IN` breaks if `orders.customer_id` can be NULL.

```sql
SELECT c.customer_id, c.customer_name
FROM customers c
LEFT JOIN orders o
    ON c.customer_id = o.customer_id
WHERE o.order_id IS NULL
ORDER BY c.customer_id;
```

### B21. Find employees who earn more than their managers.

`100-Q6` `IQ-3-Q4`

**Idea:** Join `employees` to itself: one copy is the employee, the other is the manager (`e.manager_id = m.emp_id`), then compare salaries.

**Trap:** Employees with no manager drop out of the inner join, which is correct here.

```sql
SELECT e.emp_name AS employee, e.salary AS salary, m.emp_name AS manager, m.salary AS manager_salary
FROM employees e
JOIN employees m
    ON e.manager_id = m.emp_id
WHERE e.salary > m.salary
ORDER BY e.salary DESC;
```

### B22. Find products that have never been ordered.

`100-Q10` `ACC-Q3`

**Idea:** Products with no matching row in `order_items`. Same pattern as Q2.

**Trap:** `NOT IN` with a NULL in the list returns nothing.

```sql
SELECT p.product_id, p.product_name
FROM products p
LEFT JOIN order_items oi
    ON p.product_id = oi.product_id
WHERE oi.order_item_id IS NULL
ORDER BY p.product_id;
```

### B23. Find the number of orders placed by each customer, including customers with zero orders.

`100-Q14`

**Idea:** Keep all customers with `LEFT JOIN` and count `o.order_id`, not `*`. `COUNT(*)` would count the NULL row and give 1 instead of 0 for customers with no orders.

**Trap:** `COUNT(*)` gives 1 to customers with no orders.

```sql
SELECT c.customer_id, c.customer_name, COUNT(o.order_id) AS order_count
FROM customers c
LEFT JOIN orders o
    ON c.customer_id = o.customer_id
GROUP BY c.customer_id, c.customer_name
ORDER BY c.customer_id;
```

### B24. Find pairs of employees who have the same salary. Display both employee names (each pair once).

`100-Q25`

**Idea:** Join employees to themselves on equal salary. `e1.emp_id < e2.emp_id` removes self-pairs and keeps each pair once (A-B but not B-A).

**Trap:** `a.id < b.id` prints each pair once.

```sql
SELECT e1.emp_name AS employee_1, e2.emp_name AS employee_2, e1.salary
FROM employees e1
JOIN employees e2
    ON e1.salary = e2.salary AND e1.emp_id < e2.emp_id
ORDER BY e1.salary DESC, e1.emp_id, e2.emp_id;
```

### B25. Find employees who do not belong to any department.

`100-Q32`

**Idea:** Employees whose `dept_id` is NULL or points to no department.

**Trap:** Test with `IS NULL`.

```sql
SELECT e.emp_id, e.emp_name
FROM employees e
LEFT JOIN departments d
    ON e.dept_id = d.dept_id
WHERE d.dept_id IS NULL
ORDER BY e.emp_id;
```

### B26. Find departments that do not have any employees.

`100-Q45`

**Idea:** Departments with no matching employee.

**Trap:** Test the employee key, not a nullable employee column.

```sql
SELECT d.dept_id, d.dept_name
FROM departments d
LEFT JOIN employees e
    ON d.dept_id = e.dept_id
WHERE e.emp_id IS NULL
ORDER BY d.dept_id;
```

### B27. Find employees who have the same hire date.

`100-Q53`

**Idea:** Find hire dates shared by more than one employee and list those employees. `COUNT(*) OVER (PARTITION BY hire_date)` does it in one pass.

**Trap:** Use a self-join or `HAVING COUNT(*) > 1`.

```sql
SELECT emp_name, hire_date
FROM (
    SELECT emp_name, hire_date,
           COUNT(*) OVER (PARTITION BY hire_date) AS same_day_hires
    FROM employees
) t
WHERE same_day_hires > 1
ORDER BY hire_date, emp_name;
```

### B28. Find customers who have not made a purchase in the last 90 days (no order on or after 2024-10-02). Include customers who never ordered.

`100-Q54`

**Idea:** Group every customer's orders (with `LEFT JOIN`) and keep those whose last order is before 2024-10-02 or who never ordered.

**Trap:** Customers who never ordered must be included.

```sql
SELECT c.customer_id, c.customer_name, MAX(o.order_date) AS last_order_date
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.customer_id
GROUP BY c.customer_id, c.customer_name
HAVING MAX(o.order_date) IS NULL
    OR MAX(o.order_date) < '2024-10-02'
ORDER BY c.customer_id;
```

### B29. Find employees who joined before their managers.

`100-Q74`

**Idea:** Same self-join as Q6, comparing `hire_date` instead of salary.

**Trap:** Self-join employee to manager and compare dates.

```sql
SELECT e.emp_name AS employee, e.hire_date, m.emp_name AS manager, m.hire_date AS manager_hire_date
FROM employees e
JOIN employees m ON e.manager_id = m.emp_id
WHERE e.hire_date < m.hire_date
ORDER BY e.hire_date;
```

### B30. Find products that were not sold in the last 6 months (no sale on or after 2024-07-01) but were sold before that.

`100-Q90`

**Idea:** For products that have sold, keep those whose last sale is before 2024-07-01. The inner joins already exclude products that never sold.

**Trap:** "Not sold recently" still requires an earlier sale.

```sql
SELECT p.product_id, p.product_name, MAX(o.order_date) AS last_sold_date
FROM products p
JOIN order_items oi ON p.product_id = oi.product_id
JOIN orders o ON oi.order_id = o.order_id
GROUP BY p.product_id, p.product_name
HAVING MAX(o.order_date) < '2024-07-01';
```

**From MySQL:** The double-quoted date literal becomes single-quoted.

### B31. Replace Employee ID With The Unique Identifier

`LC-1.6`

Show each employee's `unique_id` and `name`. If an employee has **no** unique ID, show `null` for it.

Tables: `Employees(id, name)` · `EmployeeUNI(id, unique_id)`

**Idea:** `LEFT JOIN` so employees without a unique ID still appear.

**Trap:** An inner join silently drops them.

```sql
SELECT e1.unique_id AS unique_id,
       e.name       AS name
FROM Employees e
LEFT JOIN EmployeeUNI e1
    ON e.id = e1.id;
```

### B32. Product Sales Analysis I

`LC-1.7`

For each sale, report the `product_name`, `year`, and `price`.

Tables: `Sales(sale_id, product_id, year, quantity, price)` · `Product(product_id, product_name)`

**Idea:** Plain inner join from the fact table to its lookup.

**Trap:** Join on `product_id`, not on anything that can repeat.

```sql
SELECT p.product_name AS product_name,
       s.year         AS year,
       s.price        AS price
FROM Sales s
JOIN Product p
    ON s.product_id = p.product_id;
```

### B33. Customer Who Visited but Did Not Make Any Transactions

`LC-1.8`

For each customer, count how many times they visited without making a single transaction.

Tables: `Visits(visit_id, customer_id)` · `Transactions(transaction_id, visit_id, amount)`

**Idea:** Anti-join visits to transactions, then count per customer.

**Trap:** Filter `IS NULL` before counting; a visit with several transactions must not count.

```sql
SELECT v.customer_id       AS customer_id,
       COUNT(*)            AS count_no_trans
FROM Visits v
LEFT JOIN Transactions t
    ON v.visit_id = t.visit_id
WHERE t.transaction_id IS NULL
GROUP BY v.customer_id;
```

### B34. Employee Bonus

`LC-2.1`

Report the name and bonus of every employee whose bonus is **less than 1000**. Employees with **no bonus record** must also appear, with `null` as their bonus.

Tables: `Employee(empId, name, supervisor, salary)` · `Bonus(empId, bonus)`

**Idea:** `LEFT JOIN`, then keep low bonuses or no bonus.

**Trap:** `bonus < 1000` alone removes employees with no bonus row.

```sql
SELECT e.name  AS name,
       b.bonus AS bonus
FROM Employee e
LEFT JOIN Bonus b
    ON e.empId = b.empId
WHERE b.bonus IS NULL OR b.bonus < 1000;
```

### B35. Students and Examinations

`LC-2.2`

For **every student and every subject**, report how many times that student attended that subject's exam — including `0` when they never sat it. Order by `student_id`, then `subject_name`.

Tables: `Students(student_id, student_name)` · `Subjects(subject_name)` · `Examinations(student_id, subject_name)`

**Idea:** `CROSS JOIN` students with subjects to build every pair, then `LEFT JOIN` the exams.

**Trap:** `COUNT(e.subject_name)` gives 0 for no exam; `COUNT(*)` gives 1.

```sql
SELECT s.student_id           AS student_id,
       s.student_name         AS student_name,
       sub.subject_name       AS subject_name,
       COUNT(e.subject_name)  AS attended_exams
FROM Students s
CROSS JOIN Subjects sub
LEFT JOIN Examinations e
    ON  s.student_id   = e.student_id
    AND sub.subject_name = e.subject_name
GROUP BY s.student_id, sub.subject_name
ORDER BY s.student_id, sub.subject_name;
```

### B36. The Number of Employees Which Report to Each Employee

`LC-3.10`

For each employee who **has at least one direct report**, report their id, name, number of direct reports, and the **rounded average age** of those reports.

Tables: `Employees(employee_id, name, reports_to, age)`

**Idea:** Self-join report to manager, then count and average per manager.

**Trap:** Round the average age to a whole number.

```sql
SELECT m.employee_id        AS employee_id,
       m.name               AS name,
       COUNT(e.employee_id) AS reports_count,
       ROUND(AVG(e.age))    AS average_age
FROM Employees e
JOIN Employees m
    ON e.reports_to = m.employee_id
GROUP BY m.employee_id, m.name
ORDER BY m.employee_id;
```

### B37. Employees Whose Manager Left the Company

`LC-4.7`

Find employees with **salary under 30000** whose **manager has left the company** — the manager's `employee_id` no longer appears in the table. Order by `employee_id`.

Tables: `Employees(employee_id, name, manager_id, salary)`

**Idea:** Anti-join employees to their manager.

**Trap:** `manager_id IS NOT NULL` excludes people who never had one.

```sql
SELECT e.employee_id
FROM Employees e
LEFT JOIN Employees m
    ON e.manager_id = m.employee_id
WHERE e.salary < 30000
  AND e.manager_id IS NOT NULL
  AND m.employee_id IS NULL
ORDER BY e.employee_id;
```

### B38. Row Counts for Each Join Type on val

`ACC-Q9`

Two tables are joined on `val`. Both have duplicate values and `NULL`s. How many rows does each join type return? Write one query that shows all the counts.

Tables: `join_left_vals(id, val)` · `join_right_vals(id, val)`

**Idea:** Count rows for each join type on columns with duplicates and NULLs.

**Trap:** NULL never equals NULL; duplicates multiply (m × n).

```sql
SELECT 'INNER' AS join_type, COUNT(*) AS row_count
FROM join_left_vals l
JOIN join_right_vals r ON l.val = r.val

UNION ALL

SELECT 'LEFT', COUNT(*)
FROM join_left_vals l
LEFT JOIN join_right_vals r ON l.val = r.val

UNION ALL

SELECT 'RIGHT', COUNT(*)
FROM join_left_vals l
RIGHT JOIN join_right_vals r ON l.val = r.val

UNION ALL

-- MySQL has no FULL OUTER JOIN: LEFT JOIN rows + right rows with no match
SELECT 'FULL OUTER',
       (SELECT COUNT(*) FROM join_left_vals l LEFT JOIN join_right_vals r ON l.val = r.val)
     + (SELECT COUNT(*) FROM join_right_vals r
        WHERE NOT EXISTS (SELECT 1 FROM join_left_vals l WHERE l.val = r.val))

UNION ALL

SELECT 'CROSS', COUNT(*)
FROM join_left_vals l
CROSS JOIN join_right_vals r;
```

### B39. Employees and Their Managers

`TCS-Q2`

HR wants a reporting-line sheet for the org chart. Managers are employees too, stored in the same table and linked through `manager_id`. For every employee, return `emp_id`, `emp_name` and `manager_name`. The CEO has no manager and must still appear with `manager_name` as `NULL`. Order by `emp_id`.

Tables: `employees(emp_id, emp_name, salary, manager_id)`

**Idea:** Left self-join on `manager_id`.

**Trap:** The top boss has no manager and must still appear.

```sql
SELECT e.emp_id,
       e.emp_name,
       m.emp_name AS manager_name
FROM employees e
LEFT JOIN employees m
       ON e.manager_id = m.emp_id
ORDER BY e.emp_id;
```

### B40. Total Students in Each Department

`TCS-Q3`

Count the students in each department. Departments with **zero students** must still appear with a count of 0.

Tables: `departments(dept_id, dept_name)` · `students(student_id, student_name, dept_id)`

**Idea:** `LEFT JOIN` from departments and count the student key.

**Trap:** `COUNT(*)` reports 1 for an empty department.

```sql
SELECT d.dept_name,
       COUNT(s.student_id) AS total_students
FROM departments d
LEFT JOIN students s
       ON d.dept_id = s.dept_id
GROUP BY d.dept_id, d.dept_name
ORDER BY d.dept_id;
```

### B41. City Pairs with Routes in Both Directions

`TCS-Q8`

Return each city pair **once** where a route exists in **both directions** (A → B and B → A).

Tables: `routes(source_city, destination_city)`

**Idea:** Self-join a route to its reverse.

**Trap:** `source < destination` prints each pair once.

```sql
SELECT DISTINCT r1.source_city, r1.destination_city
FROM routes r1
JOIN routes r2
  ON r1.source_city      = r2.destination_city
 AND r1.destination_city = r2.source_city
WHERE r1.source_city < r1.destination_city
ORDER BY r1.source_city;
```

### B42. Product-wise Total Amount, Including Unsold Products

`TCS-Q10`

Return the total sales amount per product. Products with **no sales** must show `0`.

Tables: `products(product_id, product_name)` · `sales(sale_id, product_id, amount)`

**Idea:** Left join products to sales; `COALESCE` the sum.

**Trap:** Unsold products show NULL without it.

```sql
SELECT p.product_name,
       COALESCE(SUM(s.amount), 0) AS total_amount
FROM products p
LEFT JOIN sales s
       ON p.product_id = s.product_id
GROUP BY p.product_id, p.product_name
ORDER BY p.product_id;
```

### B43. Double-booked (overlapping) rooms

`IQ-2-Q1`

Find rooms that have overlapping (double-booked) bookings.

Tables: `bookings(booking_id, room_id, guest_name, check_in, check_out)`

**Idea:** Two bookings overlap when each starts before the other ends.

**Trap:** `a.booking_id < b.booking_id` avoids self-pairs and mirror pairs.

```sql
SELECT
    b.room_id,
    b.booking_id  AS booking_id_1,
    b.guest_name  AS guest_1,
    b1.booking_id AS booking_id_2,
    b1.guest_name AS guest_2
FROM bookings b
JOIN bookings b1
    ON  b.room_id = b1.room_id
    AND b.booking_id < b1.booking_id
    AND b.check_in  < b1.check_out
    AND b.check_out > b1.check_in;
```

### B44. Revenue per customer across four tables

`IQ-4-Q1`

Compute the **total revenue** (Σ quantity × unit price) for every customer, joining `customers → orders → order_items → products`. Customers with no orders must still appear, with revenue `0`.

Tables: `customers(id, name)` · `orders(order_id, customer_id)` · `order_items(order_id, product_id, qty)` · `products(product_id, price)`

**Idea:** Chain of left joins, sum quantity × price, `COALESCE` to 0.

**Trap:** Customers without orders disappear with inner joins.

```sql
SELECT c.name,
  COALESCE(SUM(oi.qty * p.price), 0) AS total_revenue
FROM customers c
LEFT JOIN orders o       ON c.id          = o.customer_id
LEFT JOIN order_items oi ON o.order_id    = oi.order_id
LEFT JOIN products p     ON oi.product_id = p.product_id
GROUP BY c.id, c.name
ORDER BY total_revenue DESC;
```

## Bank 4: Aggregation and conditional counts

### B45. Find duplicate email addresses in the Users table.

`100-Q4` `IQ-3-Q2`

**Idea:** Group by email and keep groups with more than one row. `HAVING` filters after grouping, `WHERE` filters before.

**Trap:** `WHERE` cannot test a count; use `HAVING`.

```sql
SELECT email, COUNT(*) AS occurrences
FROM users
GROUP BY email
HAVING COUNT(*) > 1
ORDER BY email;
```

### B46. Find the average salary of each department.

`100-Q7`

**Idea:** Join employees to departments, group by department, `ROUND(AVG(salary), 2)`. The inner join drops the 2 employees with no department, as the ground rules ask.

**Trap:** NULL department forms its own group unless filtered.

```sql
WITH employee_department AS (
    SELECT d.dept_name, d.dept_id, e.salary
    FROM employees e
    JOIN departments d
        ON e.dept_id = d.dept_id
)
SELECT dept_name, ROUND(AVG(salary), 2) AS avg_salary
FROM employee_department
GROUP BY dept_id, dept_name
ORDER BY dept_name;
```

### B47. Calculate the percentage contribution of each product to total revenue (revenue = quantity * unit_price from order_items).

`100-Q12`

**Idea:** Aggregate revenue per product, then divide by `SUM(revenue) OVER ()`, the grand total repeated on every row. This avoids a second scan or a cross join.

**Trap:** The share needs the grand total; multiply by `100.0`.

```sql
WITH product_revenue AS (
    SELECT p.product_id, p.product_name,
           SUM(oi.quantity * oi.unit_price) AS revenue
    FROM products p
    JOIN order_items oi
        ON p.product_id = oi.product_id
    GROUP BY p.product_id, p.product_name
)
SELECT product_name, revenue,
       ROUND(revenue / SUM(revenue) OVER () * 100.0, 2) AS pct_of_total
FROM product_revenue
ORDER BY revenue DESC, product_name;
```

### B48. Find departments having more than 5 employees.

`100-Q17`

**Idea:** Count employees per department and keep counts above 5.

**Trap:** "More than 5" excludes exactly 5.

```sql
SELECT d.dept_name, COUNT(*) AS employee_count
FROM employees e
JOIN departments d
    ON e.dept_id = d.dept_id
GROUP BY d.dept_id, d.dept_name
HAVING COUNT(*) > 5
ORDER BY employee_count DESC;
```

### B49. Find customers who placed more than 3 orders.

`100-Q23`

**Idea:** Count orders per customer and keep counts above 3.

**Trap:** "More than 3" is `> 3`.

```sql
SELECT c.customer_id, c.customer_name, COUNT(*) AS order_count
FROM customers c
JOIN orders o
    ON c.customer_id = o.customer_id
GROUP BY c.customer_id, c.customer_name
HAVING COUNT(*) > 3
ORDER BY order_count DESC, c.customer_id;
```

### B50. Find the total salary expenditure of each department.

`100-Q35`

**Idea:** Sum salaries per department.

**Trap:** The inner join leaves out departments with no employees, as in the expected output. To list every department, use `departments LEFT JOIN employees` with `COALESCE(SUM(e.salary), 0)`.

```sql
SELECT d.dept_name, SUM(e.salary) AS total_salary
FROM employees e
JOIN departments d
    ON e.dept_id = d.dept_id
GROUP BY d.dept_id, d.dept_name
ORDER BY total_salary DESC;
```

### B51. Find the percentage of successful (status = 'Completed') orders out of all orders.

`100-Q36`

**Idea:** Count all orders and count completed ones with `COUNT(CASE WHEN ... THEN 1 END)`. Divide and round.

**Trap:** Integer division returns 0 without `100.0`.

```sql
SELECT
    COUNT(*) AS total_orders,
    COUNT(CASE WHEN status = 'Completed' THEN 1 END) AS completed_orders,
    ROUND(COUNT(CASE WHEN status = 'Completed' THEN 1 END)::NUMERIC / COUNT(*) * 100.0, 2) AS success_pct
FROM orders;
```

### B52. Find the first and last order date for each customer.

`100-Q40` `IQ-5-Q5`

**Idea:** Group orders by customer and take `MIN` and `MAX` of `order_date`.

**Trap:** Customers with no orders are absent from an inner join.

```sql
SELECT c.customer_name, MIN(o.order_date) AS first_order_date, MAX(o.order_date) AS last_order_date
FROM customers c
JOIN orders o
    ON c.customer_id = o.customer_id
GROUP BY c.customer_id, c.customer_name
ORDER BY c.customer_name;
```

### B53. Find the top 5 customers based on their total purchase amount.

`100-Q42`

**Idea:** Sum spending per customer, sort descending, take 5.

**Trap:** Decide which order statuses count as purchases.

```sql
SELECT c.customer_name, SUM(o.amount) AS total_amount
FROM customers c
JOIN orders o
    ON c.customer_id = o.customer_id
GROUP BY c.customer_id, c.customer_name
ORDER BY total_amount DESC
LIMIT 5;
```

### B54. Find the percentage of employees belonging to each department (employees with no department shown as 'Unassigned').

`100-Q47`

**Idea:** Start from employees and `LEFT JOIN` departments so employees with no department stay. Label them with `COALESCE(dept_name, 'Unassigned')`, count, and divide by `SUM() OVER ()`.

**Trap:** `COALESCE` the NULL department to 'Unassigned' before grouping.

```sql
WITH employees_department_count AS (
    SELECT COALESCE(d.dept_name, 'Unassigned') AS department, COUNT(*) AS employees
    FROM employees e
    LEFT JOIN departments d
        ON e.dept_id = d.dept_id
    GROUP BY COALESCE(d.dept_name, 'Unassigned')
)
SELECT department, employees,
       ROUND(employees::NUMERIC / SUM(employees) OVER () * 100.0, 2) AS pct_of_employees
FROM employees_department_count
ORDER BY employees DESC, department;
```

### B55. Find the number of employees hired in each year.

`100-Q49`

**Idea:** Group employees by the year of `hire_date` and count.

**Trap:** `EXTRACT` the year from the date.

```sql
SELECT EXTRACT(YEAR FROM hire_date)::INT AS hire_year, COUNT(*) AS employees_hired
FROM employees
GROUP BY EXTRACT(YEAR FROM hire_date)
ORDER BY hire_year;
```

**From MySQL:** YEAR(hire_date) becomes EXTRACT(YEAR FROM hire_date)::INT.

### B56. Find the total number of unique customers who placed orders each month.

`100-Q52`

**Idea:** Group by month and count distinct customers.

**Trap:** `COUNT(DISTINCT customer_id)`, not orders.

```sql
SELECT TO_CHAR(order_date, 'YYYY-MM') AS month, COUNT(DISTINCT customer_id) AS unique_customers
FROM orders
GROUP BY TO_CHAR(order_date, 'YYYY-MM')
ORDER BY TO_CHAR(order_date, 'YYYY-MM');
```

**From MySQL:** DATE_FORMAT(order_date, '%Y-%m') becomes TO_CHAR(order_date, 'YYYY-MM').

### B57. Find the total revenue generated by each customer in each year.

`100-Q62`

**Idea:** Group by customer and year.

**Trap:** Group by customer and year.

```sql
WITH customer_orders AS (
    SELECT c.customer_name, c.customer_id, o.order_id, o.order_date, o.amount
    FROM customers c
    JOIN orders o ON c.customer_id = o.customer_id
)
SELECT customer_name, EXTRACT(YEAR FROM order_date)::int AS year, SUM(amount) AS revenue
FROM customer_orders
GROUP BY customer_id, customer_name, EXTRACT(YEAR FROM order_date)
ORDER BY customer_id, year;
```

**From MySQL:** YEAR(order_date) becomes EXTRACT(YEAR FROM order_date); customer_id is dropped from the output to match the expected columns and an ORDER BY is added.

### B58. Find duplicate orders based on customer_id and order_date.

`100-Q72`

**Idea:** Group by `customer_id, order_date`, keep groups with more than one order.

**Trap:** Group by both columns.

```sql
SELECT customer_id, order_date, COUNT(*) AS order_count
FROM orders
GROUP BY customer_id, order_date
HAVING COUNT(*) > 1
ORDER BY customer_id, order_date;
```

### B59. Find the cancellation rate of orders for each month.

`100-Q73`

**Idea:** Per month: count all orders, count cancelled ones, divide.

**Trap:** Rate is cancelled over all orders in the month.

```sql
WITH order_cancelled_rate AS (
    SELECT TO_CHAR(order_date, 'YYYY-MM') AS month,
           COUNT(*) AS total_orders,
           SUM(CASE WHEN status = 'Cancelled' THEN 1 ELSE 0 END) AS cancelled
    FROM orders
    GROUP BY TO_CHAR(order_date, 'YYYY-MM')
)
SELECT month, total_orders, cancelled,
       ROUND(cancelled * 100.0 / total_orders, 2) AS cancellation_rate_pct
FROM order_cancelled_rate
ORDER BY month;
```

**From MySQL:** DATE_FORMAT becomes TO_CHAR; the rate is computed as cancelled * 100.0 / total_orders to avoid integer division, and columns are renamed and reordered to match the expected output.

### B60. Find customers who made purchases in at least 3 different product categories.

`100-Q86`

**Idea:** Count distinct categories per customer across all their order lines.

**Trap:** Count distinct categories, not items. Group by the id too: two customers can share a name.

```sql
SELECT c.customer_name, COUNT(DISTINCT p.category) AS categories_bought
FROM customers c
JOIN orders o ON c.customer_id = o.customer_id
JOIN order_items oi ON o.order_id = oi.order_id
JOIN products p ON oi.product_id = p.product_id
GROUP BY c.customer_id, c.customer_name
HAVING COUNT(DISTINCT p.category) >= 3
ORDER BY categories_bought DESC, c.customer_name;
```

### B61. Find the percentage of Completed orders delivered on or before the expected delivery date.

`100-Q94`

**Idea:** Among completed orders, count those with `delivered_date <= expected_delivery_date`.

**Trap:** NULL delivery dates are not "on time".

```sql
SELECT COUNT(*) AS completed_orders,
       SUM(CASE WHEN delivered_date <= expected_delivery_date THEN 1 ELSE 0 END) AS on_time,
       ROUND(SUM(CASE WHEN delivered_date <= expected_delivery_date THEN 1 ELSE 0 END) * 100.0 / COUNT(*), 2) AS on_time_pct
FROM orders
WHERE status = 'Completed';
```

### B62. Find customers who purchased the same product more than once (in different orders).

`100-Q96`

**Idea:** Group by customer and product and count *distinct orders*, not rows or quantity. "More than once in different orders" means `COUNT(DISTINCT o.order_id) > 1`.

**Trap:** Count distinct orders, not lines.

```sql
SELECT c.customer_name, p.product_name,
       COUNT(DISTINCT o.order_id) AS times_purchased
FROM orders o
JOIN order_items oi ON oi.order_id   = o.order_id
JOIN products    p  ON p.product_id  = oi.product_id
JOIN customers   c  ON c.customer_id = o.customer_id
GROUP BY c.customer_id, c.customer_name, p.product_id, p.product_name
HAVING COUNT(DISTINCT o.order_id) > 1
ORDER BY c.customer_id, p.product_id;
```

### B63. Average Time of Process per Machine

`LC-1.10`

Each process has a `'start'` row and an `'end'` row. For each machine, compute the average processing time across its processes, rounded to **3 decimal places**.

Tables: `Activity(machine_id, process_id, activity_type, timestamp)`

**Idea:** Self-join the start row to the end row of the same process, then average the difference.

**Trap:** Join on machine **and** process.

```sql
SELECT a.machine_id,
       ROUND(AVG(a1.timestamp - a.timestamp)::numeric, 3) AS processing_time
FROM Activity a
JOIN Activity a1 ON a.machine_id = a1.machine_id AND a.process_id = a1.process_id
               AND a.activity_type = 'start' AND a1.activity_type = 'end'
GROUP BY a.machine_id;
```

**MySQL:** no cast needed. PostgreSQL has no `ROUND(double precision, n)`, hence `::numeric`.

### B64. Managers with at Least 5 Direct Reports

`LC-2.3`

Find the names of managers who have **at least five** direct reports.

Tables: `Employee(id, name, department, managerId)`

**Idea:** Self-join, group by manager, `HAVING COUNT(*) >= 5`.

**Trap:** Group by the manager's id, not name: two managers can share a name.

```sql
SELECT m.name AS name
FROM Employee e
JOIN Employee m
    ON e.managerId = m.id
GROUP BY m.id
HAVING COUNT(*) >= 5;
```

### B65. Confirmation Rate

`LC-2.4`

The confirmation rate of a user is the number of `'confirmed'` messages divided by the total number of requested confirmation messages. A user who requested **no** confirmations has a rate of **0**. Report the rate for every signed-up user, rounded to 2 decimals.

Tables: `Signups(user_id, time_stamp)` · `Confirmations(user_id, time_stamp, action)`

**Idea:** Average a 1/0 flag to get a rate.

**Trap:** Users with no requests must show 0, so start from `Signups`.

```sql
SELECT s.user_id,
       ROUND(AVG(CASE WHEN c.action = 'confirmed' THEN 1 ELSE 0 END), 2) AS confirmation_rate
FROM Signups s
LEFT JOIN Confirmations c ON s.user_id = c.user_id
GROUP BY s.user_id;
```

**MySQL:** `IFNULL` works; `SUM(condition)` counts true rows.

### B66. Average Selling Price

`LC-2.6`

The average selling price of a product is `total revenue ÷ total units sold`, where each sale is priced by whichever price period its `purchase_date` falls into. Report it per product, rounded to 2 decimals. A product with **no sales** has an average price of **0**.

Tables: `Prices(product_id, start_date, end_date, price)` · `UnitsSold(product_id, purchase_date, units)`

**Idea:** Range join each sale to its price period, then total revenue divided by total units.

**Trap:** Put the date condition in `ON`; cast before dividing integers.

```sql
SELECT p.product_id,
       COALESCE(ROUND(SUM(p.price * u.units)::numeric / SUM(u.units), 2), 0) AS average_price
FROM Prices p
LEFT JOIN UnitsSold u
    ON  p.product_id = u.product_id
    AND u.purchase_date BETWEEN p.start_date AND p.end_date
GROUP BY p.product_id;
```

**MySQL:** `/` returns a decimal even for integers, so no cast is needed.

### B67. Project Employees I

`LC-2.7`

Report the average experience years of all employees on each project, rounded to 2 decimals.

Tables: `Project(project_id, employee_id)` · `Employee(employee_id, name, experience_years)`

**Idea:** Join, then `AVG` per project.

**Trap:** Round the average, not each row.

```sql
SELECT p.project_id,
       ROUND(AVG(e.experience_years), 2) AS average_years
FROM Project p
JOIN Employee e
    ON p.employee_id = e.employee_id
GROUP BY p.project_id;
```

### B68. Percentage of Users Attended a Contest

`LC-2.8`

For each contest, report the percentage of all users who registered for it, rounded to 2 decimals. Order by percentage descending, then `contest_id` ascending.

Tables: `Users(user_id, user_name)` · `Register(contest_id, user_id)`

**Idea:** Count per contest divided by a scalar count of all users.

**Trap:** Multiply by `100.0`, or integer division truncates.

```sql
SELECT contest_id,
       ROUND(COUNT(*) * 100.0 / (SELECT COUNT(*) FROM Users), 2) AS percentage
FROM Register
GROUP BY contest_id
ORDER BY percentage DESC, contest_id;
```

**MySQL:** `/` returns a decimal even for integers, so no cast is needed.

### B69. Queries Quality and Percentage

`LC-2.9`

For each `query_name`, report **quality** (the average of `rating / position`) and **poor_query_percentage** (the percentage of queries with `rating < 3`), both rounded to 2 decimals.

Tables: `Queries(query_name, result, position, rating)`

**Idea:** Two conditional averages in one grouping.

**Trap:** `rating / position` truncates for integers; a NULL query name forms its own group.

```sql
SELECT query_name,
       ROUND(AVG(rating::numeric / position), 2) AS quality,
       ROUND(100.0 * COUNT(*) FILTER (WHERE rating < 3) / COUNT(*), 2) AS poor_query_percentage
FROM Queries
WHERE query_name IS NOT NULL
GROUP BY query_name;
```

**MySQL:** `SUM(condition)` counts true rows.

### B70. Monthly Transactions I

`LC-2.10`

For each **month and country**, report the total transaction count, the approved count, the total amount, and the total approved amount.

Tables: `Transactions(id, country, state, amount, trans_date)`

**Idea:** Group by month and country; `FILTER` or `CASE` for the approved figures.

**Trap:** A group with nothing approved must show 0, not NULL.

```sql
SELECT TO_CHAR(trans_date, 'YYYY-MM') AS month, country,
       COUNT(*) AS trans_count,
       COUNT(*) FILTER (WHERE state = 'approved') AS approved_count,
       SUM(amount) AS trans_total_amount,
       COALESCE(SUM(amount) FILTER (WHERE state = 'approved'), 0) AS approved_total_amount
FROM Transactions
GROUP BY country, TO_CHAR(trans_date, 'YYYY-MM');
```

**MySQL:** `DATE_FORMAT(d,'%Y-%m')` instead of `TO_CHAR`; `SUM(condition)` counts true rows.

### B71. Number of Unique Subjects Taught by Each Teacher

`LC-3.3`

Report how many **unique subjects** each teacher teaches.

Tables: `Teacher(teacher_id, subject_id, dept_id)`

**Idea:** `COUNT(DISTINCT subject_id)` per teacher.

**Trap:** The same subject in two departments counts once.

```sql
SELECT teacher_id,
       COUNT(DISTINCT subject_id) AS cnt
FROM Teacher
GROUP BY teacher_id;
```

### B72. User Activity for the Past 30 Days I

`LC-3.4`

Report the **daily active user count** for each day in a 30-day period **ending 2019-07-27 inclusive**. A user is active on a day if they made any activity that day. Days with zero users are omitted.

Tables: `Activity(user_id, session_id, activity_date, activity_type)`

**Idea:** Filter a 30-day window, then distinct users per day.

**Trap:** 30 days inclusive means end date minus **29**.

```sql
SELECT activity_date AS day, COUNT(DISTINCT user_id) AS active_users
FROM Activity
WHERE activity_date BETWEEN DATE '2019-07-27' - 29 AND DATE '2019-07-27'
GROUP BY activity_date;
```

**MySQL:** `DATE_SUB(d, INTERVAL n DAY)` for date arithmetic.

### B73. Classes With at Least 5 Students

`LC-3.6`

Find all classes that have **at least five students**.

Tables: `Courses(student, class)`

**Idea:** Group by class and filter groups.

**Trap:** "At least five" is `>= 5`.

```sql
SELECT class
FROM Courses
GROUP BY class
HAVING COUNT(*) >= 5;
```

### B74. Find Followers Count

`LC-3.7`

For each user, report the **number of followers** they have, ordered by `user_id`.

Tables: `Followers(user_id, follower_id)`

**Idea:** Count rows per user.

**Trap:** Add the requested `ORDER BY`.

```sql
SELECT user_id,
       COUNT(*) AS followers_count
FROM Followers
GROUP BY user_id
ORDER BY user_id;
```

### B75. List the Products Ordered in a Period

`LC-5.9`

Report products with **at least 100 units ordered in February 2020**, with their total units.

Tables: `Products(product_id, product_name, product_category)` · `Orders(product_id, order_date, unit)`

**Idea:** Half-open date range, then `HAVING` on the total.

**Trap:** PostgreSQL does not allow the alias `unit` in `HAVING`.

```sql
SELECT p.product_name, SUM(o.unit) AS unit
FROM Products p
JOIN Orders o ON p.product_id = o.product_id
WHERE o.order_date >= '2020-02-01' AND o.order_date < '2020-03-01'
GROUP BY p.product_id, p.product_name
HAVING SUM(o.unit) >= 100;
```

### B76. Total Age of People Older Than 30

`ACC-Q4`

Return the number of people older than 30 and the sum of their ages. Then show the same numbers **per country**, including countries with nobody over 30.

Tables: `people_profile(person_id, full_name, country, age)`

**Idea:** Count and sum the filtered rows; group by country for the breakdown.

**Trap:** To keep countries with no match, move the condition into `CASE` or `FILTER`.

```sql
SELECT COUNT(*) AS people_over_30,
       SUM(age) AS total_age
FROM people_profile
WHERE age > 30;

-- Per country, keeping countries with nobody over 30
SELECT country,
       COUNT(*) FILTER (WHERE age > 30)              AS people_over_30,
       COALESCE(SUM(age) FILTER (WHERE age > 30), 0) AS total_age
FROM people_profile
GROUP BY country
ORDER BY country;
```

### B77. Departments With More Than 5 Employees

`ACC-Q12`

Write a query to find the departments that have **more than 5 employees**.

**Idea:** `HAVING COUNT(*) > 5`.

**Trap:** NULL departments form a group unless filtered out.

```sql
SELECT department, COUNT(*) AS total_count
FROM employees
WHERE department IS NOT NULL
GROUP BY department
HAVING COUNT(*) > 5
ORDER BY total_count DESC;
```

### B78. Percentage of Successful Payments per Driver

`DEL-Q6`

Calculate the percentage of successful payments for each driver. A payment is successful if its status is `'Completed'`.

1. Every payment counts in the total, including `'Pending'`, `'Failed'` and `NULL` status.
2. Drivers with no successful payments must show `0.00`, not be dropped.
3. Round the percentage to 2 decimals. Watch out for integer division.
4. Order by `driver_id`.

Tables: `payments(payment_id, driver_id, amount, status)`

**Idea:** Conditional count over total count, times `100.0`.

**Trap:** Integer division returns 0.

```sql
SELECT driver_id,
       COUNT(*) AS total_payments,
       SUM(CASE WHEN status = 'Completed' THEN 1 ELSE 0 END) AS completed_payments,
       ROUND(100.0 * SUM(CASE WHEN status = 'Completed' THEN 1 ELSE 0 END) / COUNT(*), 2)
           AS success_percentage
FROM payments
GROUP BY driver_id
ORDER BY driver_id;
```

### B79. Latest Visit Date for Each Patient

`TCS-Q4`

Return each patient with their **most recent** visit date.

Tables: `patient_visits(visit_id, patient_id, patient_name, visit_date)`

**Idea:** `MAX(visit_date)` per patient.

**Trap:** Selecting other columns of that latest row needs a window function instead.

```sql
SELECT patient_id,
       patient_name,
       MAX(visit_date) AS latest_visit_date
FROM patient_visits
GROUP BY patient_id, patient_name
ORDER BY patient_id;
```

### B80. Distinct active users per month

`IQ-1-Q4`

Find the number of distinct active users per month.

Tables: `watch_history(watch_id, user_id, content_id, watch_date)`

**Idea:** Group by month, count distinct users.

**Trap:** Include the year in the month key.

```sql
SELECT
    TO_CHAR(watch_date, 'YYYY-MM') AS month,
    COUNT(DISTINCT user_id) AS active_users
FROM watch_history
GROUP BY TO_CHAR(watch_date, 'YYYY-MM')
ORDER BY month;
```

**MySQL:** `DATE_FORMAT(d,'%Y-%m')` instead of `TO_CHAR`.

### B81. Trip cancellation rate per city

`IQ-1-Q5`

Find the trip cancellation rate for each city.

Tables: `trips(trip_id, city, rider_id, driver_id, trip_status)`

**Idea:** Conditional count divided by total trips.

**Trap:** `LIKE 'CANCELLED%'` catches every cancellation status.

```sql
SELECT
    city,
    COUNT(*) AS total_trips,
    SUM(CASE WHEN trip_status LIKE 'CANCELLED%' THEN 1 ELSE 0 END) AS cancelled_trips,
    ROUND(
        SUM(CASE WHEN trip_status LIKE 'CANCELLED%' THEN 1 ELSE 0 END) * 100.0 / COUNT(*),
        2
    ) AS cancellation_rate_pct
FROM trips
GROUP BY city
ORDER BY cancellation_rate_pct DESC;
```

### B82. Patients with multiple same-day appointments

`IQ-2-Q3`

Find patients who booked more than one appointment on the same day.

Tables: `appointments(appointment_id, patient_id, doctor_id, appointment_date)`

**Idea:** Group by patient **and** date, `HAVING COUNT(*) > 1`.

**Trap:** Grouping by patient alone mixes different days.

```sql
SELECT
    patient_id,
    appointment_date,
    COUNT(*) AS appointment_count
FROM appointments
GROUP BY patient_id, appointment_date
HAVING COUNT(*) > 1;
```

## Bank 5: Subqueries and relational division

### B83. Find employees whose salary is greater than the company's average salary.

`100-Q13`

**Idea:** Compute the company average once in a subquery and compare each salary to it. You cannot write `WHERE salary > AVG(salary)` directly because aggregates are not allowed in `WHERE`.

**Trap:** The company average is one scalar subquery.

```sql
SELECT emp_name, salary
FROM employees
WHERE salary > (
    SELECT AVG(salary) AS company_average_salary
    FROM employees
)
ORDER BY salary DESC, emp_name;
```

### B84. Find customers who purchased 'Laptop' (Product A) but never purchased 'Mouse' (Product B).

`100-Q20` `IQ-6-Q4`

**Idea:** Group all purchases per customer, then demand at least one Laptop and zero Mouse, counting each with a conditional count.

**Trap:** `product <> 'B'` in `WHERE` does not mean "never bought B".

```sql
SELECT c.customer_id, c.customer_name
FROM customers c
JOIN orders o
    ON c.customer_id = o.customer_id
JOIN order_items oi
    ON o.order_id = oi.order_id
JOIN products p
    ON oi.product_id = p.product_id
GROUP BY c.customer_id, c.customer_name
HAVING SUM(CASE WHEN p.product_name = 'Laptop' THEN 1 ELSE 0 END) > 0
   AND SUM(CASE WHEN p.product_name = 'Mouse' THEN 1 ELSE 0 END) = 0
ORDER BY c.customer_id;
```

**From MySQL:** SUM(p.product_name = 'Laptop') becomes SUM(CASE WHEN p.product_name = 'Laptop' THEN 1 ELSE 0 END), same for Mouse.

### B85. Find customers who placed orders in every month of 2024.

`100-Q28`

**Idea:** Filter to 2024, group by customer and keep those with 12 distinct order months.

**Trap:** Count distinct months, not orders.

```sql
SELECT c.customer_id, c.customer_name
FROM customers c
JOIN orders o
    ON c.customer_id = o.customer_id
WHERE EXTRACT(YEAR FROM o.order_date) = 2024
GROUP BY c.customer_id, c.customer_name
HAVING COUNT(DISTINCT EXTRACT(MONTH FROM o.order_date)) = 12;
```

**From MySQL:** YEAR() and MONTH() become EXTRACT(YEAR/MONTH FROM order_date); the helper count column is dropped from the output.

### B86. Find employees whose salary is higher than their department's average salary.

`100-Q41` `IQ-3-Q5`

**Idea:** `AVG(salary) OVER (PARTITION BY dept_id)` puts the department average on every row, so you can compare without a self-join or correlated subquery.

**Trap:** The correlated average must use the same department. Round only for display: comparing with a rounded average can drop rows.

```sql
WITH employees_department AS (
    SELECT d.dept_name, d.dept_id, e.emp_name, e.salary
    FROM employees e
    JOIN departments d
        ON e.dept_id = d.dept_id
),
average_department_salary AS (
    SELECT *,
           AVG(salary) OVER (PARTITION BY dept_id) AS dept_avg_salary
    FROM employees_department
)
SELECT dept_name, emp_name, salary, ROUND(dept_avg_salary, 2) AS dept_avg_salary
FROM average_department_salary
WHERE salary > dept_avg_salary
ORDER BY dept_name, salary DESC, emp_name;
```

### B87. Find products whose price is higher than the average price of their category.

`100-Q48`

**Idea:** `AVG(price) OVER (PARTITION BY category)` then keep products above it.

**Trap:** Compare with the category average, not the overall one, and round only for display.

```sql
SELECT product_name, category, price, ROUND(category_avg_price, 2) AS category_avg_price
FROM (
    SELECT *,
           AVG(price) OVER (PARTITION BY category) AS category_avg_price
    FROM products
) t
WHERE price > category_avg_price
ORDER BY category, price DESC;
```

### B88. Find customers who purchased all products from the 'Books' category.

`100-Q50`

**Idea:** Count the distinct Books products each customer bought and compare to the total number of Books products.

**Trap:** Count distinct books, so repeat purchases do not inflate.

```sql
SELECT c.customer_id, c.customer_name
FROM customers c
JOIN orders o
    ON c.customer_id = o.customer_id
JOIN order_items oi
    ON o.order_id = oi.order_id
JOIN products p
    ON oi.product_id = p.product_id
WHERE p.category = 'Books'
GROUP BY c.customer_id, c.customer_name
HAVING COUNT(DISTINCT p.product_id) = (
    SELECT COUNT(*)
    FROM products
    WHERE category = 'Books'
)
ORDER BY c.customer_id;
```

### B89. Find orders where the order amount is greater than the average order amount of that customer.

`100-Q58`

**Idea:** `AVG(amount) OVER (PARTITION BY customer_id)`, then keep orders above it.

**Trap:** A customer with one order never exceeds their own average.

```sql
SELECT customer_id, order_id, order_date, amount, ROUND(customer_avg, 2) AS customer_avg
FROM (
    SELECT customer_id, order_id, order_date, amount,
           AVG(amount) OVER (PARTITION BY customer_id) AS customer_avg
    FROM orders
) t
WHERE amount > customer_avg
ORDER BY customer_id, order_date, order_id;
```

### B90. Find employees who earn the same salary as the highest-paid employee in their department.

`100-Q61`

**Idea:** Same result as Q11 with a different method: compare each salary to the department maximum.

**Trap:** Tied top earners must all appear.

```sql
WITH employees_department AS (
    SELECT d.dept_id, d.dept_name, e.emp_name, e.salary
    FROM employees e
    JOIN departments d ON e.dept_id = d.dept_id
)
SELECT dept_name, emp_name, salary
FROM (
    SELECT *,
           MAX(salary) OVER (PARTITION BY dept_id) AS highest_paid_salary
    FROM employees_department
) t
WHERE salary = highest_paid_salary
ORDER BY dept_name, emp_name;
```

### B91. Find "lost" customers: customers who placed orders in 2023 but did not place any order in 2024. Show how many orders they placed in 2023, how much they spent, and their last order date. Sort by amount spent (highest first).

`100-Q69`

**Idea:** Filter to 2023 orders, exclude customers with any 2024 order (`NOT EXISTS`), then group to get count, sum and last date.

**Trap:** Test 2024 with `NOT EXISTS`, not a date filter on the same rows.

```sql
SELECT c.customer_name, c.region, COUNT(*) AS orders_in_2023,
       SUM(o.amount) AS spent_in_2023, MAX(o.order_date) AS last_order_date
FROM customers c
INNER JOIN orders o ON c.customer_id = o.customer_id
WHERE o.order_date >= '2023-01-01' AND o.order_date < '2024-01-01'
  AND NOT EXISTS (
      SELECT 1
      FROM orders o2
      WHERE o2.customer_id = c.customer_id
        AND o2.order_date >= '2024-01-01' AND o2.order_date < '2025-01-01'
  )
GROUP BY c.customer_id, c.customer_name, c.region
ORDER BY spent_in_2023 DESC;
```

### B92. Find employees who earn more than every employee in the Sales department (use > ALL).

`100-Q79`

**Idea:** `salary > ALL (SELECT salary ... WHERE dept = 'Sales')` means greater than the highest Sales salary.

**Trap:** `> ALL` over an empty set is true for everyone.

```sql
WITH employee_departments AS (
    SELECT d.dept_name, d.dept_id, e.salary, e.emp_name
    FROM employees e
    JOIN departments d ON e.dept_id = d.dept_id
)
SELECT *
FROM (
    SELECT emp_name, salary
    FROM employee_departments
    WHERE salary > ALL (
        SELECT salary
        FROM employee_departments
        WHERE dept_name = 'Sales'
    )
) t
ORDER BY salary DESC, emp_name ASC;
```

### B93. Find employees who earn more than the average salary of their manager's department.

`100-Q88`

**Idea:** Join each employee to their manager, then compare the employee's salary to the average salary of the *manager's* department.

**Trap:** The benchmark is the **manager's** department.

```sql
WITH dept_avg AS (
    SELECT dept_id, AVG(salary) AS avg_salary
    FROM employees
    GROUP BY dept_id
)
SELECT e.emp_name, e.salary,
       m.emp_name  AS manager,
       d.dept_name AS manager_dept,
       ROUND(da.avg_salary, 2) AS manager_dept_avg
FROM employees e
JOIN employees   m  ON m.emp_id   = e.manager_id
JOIN departments d  ON d.dept_id  = m.dept_id
JOIN dept_avg    da ON da.dept_id = m.dept_id
WHERE e.salary > da.avg_salary
ORDER BY e.emp_id;
```

### B94. Find customers whose total spending is greater than the average total spending of all customers (who have ordered).

`100-Q92`

**Idea:** Total per customer first, then `AVG(total) OVER ()` across customers. The average is over customers who ordered, as the question says.

**Trap:** Average over customers who ordered, not all customers. Round only for display.

```sql
WITH customer_spending AS (
    SELECT customer_id, SUM(amount) AS total_spending
    FROM orders
    GROUP BY customer_id
),
average_customer_spending AS (
    SELECT c.customer_name, cs.total_spending,
           AVG(cs.total_spending) OVER () AS avg_customer_spending
    FROM customer_spending cs
    JOIN customers c ON cs.customer_id = c.customer_id
)
SELECT customer_name, total_spending, ROUND(avg_customer_spending, 2) AS avg_customer_spending
FROM average_customer_spending
WHERE total_spending > avg_customer_spending
ORDER BY total_spending DESC;
```

### B95. Find the highest-paid employee without using MAX(), ORDER BY, or LIMIT.

`100-Q97`

**Idea:** The highest-paid employee is the one for whom no other employee earns more. `NOT EXISTS (SELECT 1 FROM employees x WHERE x.salary > e.salary)` says exactly that and returns every person if there is a tie. An alternative is `salary >= ALL (SELECT salary FROM employees)`.

**Trap:** Anti-join on "someone earns more"; ties give several rows.

```sql
SELECT e.emp_name, e.salary
FROM employees e
WHERE NOT EXISTS (
    SELECT 1
    FROM employees x
    WHERE x.salary > e.salary
);
```

### B96. Biggest Single Number

`LC-3.8`

A **single number** appears exactly once in the table. Report the **largest** single number, or `null` if there isn't one.

Tables: `MyNumbers(num)`

**Idea:** Find values occurring once, then take `MAX` over that set.

**Trap:** `MAX` of an empty set returns NULL, which is exactly what is asked.

```sql
SELECT MAX(num) AS num
FROM (
    SELECT num
    FROM MyNumbers
    GROUP BY num
    HAVING COUNT(*) = 1
) t;
```

### B97. Customers Who Bought All Products

`LC-3.9` `IQ-6-Q2`

Report the customers who bought **all** the products in the `Product` table.

Tables: `Customer(customer_id, product_key)` · `Product(product_key)`

**Idea:** Relational division: a customer's distinct products equal the catalogue size.

**Trap:** Without `DISTINCT`, repeat purchases inflate the count.

```sql
SELECT customer_id
FROM Customer
GROUP BY customer_id
HAVING COUNT(DISTINCT product_key) = (
    SELECT COUNT(*)
    FROM Product
);
```

### B98. The Big Spenders

`ACC-Q15`

List the name and city of customers whose **total order amount** is greater than the **average total order amount across all customers**.

Tables: `customer(customer_id, name, city)` · `customer_orders(order_id, customer_id, amount)`

**Idea:** Customer totals compared with the average of those totals.

**Trap:** Average the per-customer totals, not the individual orders.

```sql
SELECT c.name, c.city
FROM customer c
JOIN customer_orders o
  ON c.customer_id = o.customer_id
GROUP BY c.customer_id, c.name, c.city
HAVING SUM(o.amount) > (
    SELECT AVG(total_amount)
    FROM (
        SELECT customer_id, SUM(amount) AS total_amount
        FROM customer_orders
        GROUP BY customer_id
    ) t
)
ORDER BY c.customer_id;
```

### B99. Employees Earning More Than Their Location Average

`DEL-Q3`

Find employees whose salary is greater than the average salary of employees in their own location.

1. Strictly greater than: an employee equal to the average is excluded.
2. A `NULL` salary is ignored when calculating the average.
3. Show the location average rounded to 2 decimals.
4. Order by `location`, `emp_id`.

Tables: `employees(emp_id, emp_name, location, salary)`

**Idea:** Window `AVG` per location, then filter outside.

**Trap:** A window result cannot be used in `WHERE` at the same level.

```sql
WITH location_avg AS (
    SELECT emp_id, emp_name, location, salary,
           AVG(salary) OVER (PARTITION BY location) AS avg_salary
    FROM employees
)
SELECT emp_id, emp_name, location, salary,
       ROUND(avg_salary, 2) AS location_avg_salary
FROM location_avg
WHERE salary > avg_salary
ORDER BY location, emp_id;
```

### B100. Employees with Maximum and Minimum Salary

`TCS-Q9`

Return **all** employees who earn the highest salary and **all** employees who earn the lowest salary.

Tables: `employees(emp_id, emp_name, department, salary)`

**Idea:** Match salary against the scalar max and min.

**Trap:** Ties mean several rows.

```sql
SELECT *
FROM employees
WHERE salary IN (
    (SELECT MAX(salary) FROM employees),
    (SELECT MIN(salary) FROM employees)
)
ORDER BY salary DESC, emp_id;
```

## Bank 6: Nth highest and top-N per group

### B101. Find the second-highest salary from the Employees table.

`100-Q1` `LC-5.7` `TCS-Q1` `IQ-3-Q1`

**Idea:** Sort salaries from high to low and pick the second *distinct* value. The word that matters is distinct: if two people share the top salary, the second-highest salary is still the next lower number.

**Trap:** "Second highest" means distinct value, so a tie at the top must not count twice.

```sql
SELECT MAX(salary) AS second_highest_salary
FROM employees
WHERE salary < (SELECT MAX(salary) FROM employees);
```

For the Nth highest, rank with `DENSE_RANK` and filter `rank = N`, or use `DISTINCT ... LIMIT 1 OFFSET N-1`.

### B102. Find the top 3 highest-paid employees in each department.

`100-Q3` `LC-5.3` `TCS-Q6`

**Idea:** Rank salaries inside each department with `DENSE_RANK()` (ties share a rank, no gaps) and keep ranks 1 to 3. Filter in an outer query because a window function cannot be used in `WHERE`.

**Trap:** `ROW_NUMBER` would cut tied employees.

```sql
WITH employees_department AS (
    SELECT d.dept_name, d.dept_id, e.emp_name, e.salary
    FROM employees e
    JOIN departments d
        ON e.dept_id = d.dept_id
),
salary_ranking AS (
    SELECT *,
           DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS salary_rank
    FROM employees_department
)
SELECT dept_name, emp_name, salary, salary_rank
FROM salary_ranking
WHERE salary_rank <= 3
ORDER BY dept_name, salary_rank, emp_name;
```

### B103. Retrieve the third-highest distinct salary without using LIMIT.

`100-Q9`

**Idea:** `DENSE_RANK()` gives the Nth distinct salary without `LIMIT`. Filter on rank 3 in an outer query.

**Trap:** Count distinct salaries, not rows.

```sql
SELECT DISTINCT salary AS third_highest_salary
FROM (
    SELECT salary,
           DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk
    FROM employees
) t
WHERE rnk = 3;
```

### B104. Find the highest-paid employee in each department (show all in case of a tie).

`100-Q11`

**Idea:** Use `DENSE_RANK()` (or `RANK()`) per department and keep rank 1. Both keep ties at the top; `ROW_NUMBER()` would not.

**Trap:** `LIMIT 1` loses ties.

```sql
WITH employees_department AS (
    SELECT d.dept_name, d.dept_id, e.emp_name, e.salary
    FROM employees e
    JOIN departments d
        ON e.dept_id = d.dept_id
)
SELECT dept_name, emp_name, salary
FROM (
    SELECT *,
           DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS ranking
    FROM employees_department
) t
WHERE ranking = 1
ORDER BY dept_name, emp_name;
```

### B105. Find the highest-selling product in each category based on quantity sold (show ties).

`100-Q18`

**Idea:** Sum quantity per product first, then `DENSE_RANK()` inside each category and keep rank 1. `DENSE_RANK` keeps the Furniture tie (Office Chair and Study Table both 5).

**Trap:** Use `RANK` so ties show.

```sql
WITH product_quantity AS (
    SELECT p.product_id, p.product_name, p.category, SUM(o.quantity) AS total_quantity
    FROM products p
    JOIN order_items o
        ON p.product_id = o.product_id
    GROUP BY p.product_id, p.product_name, p.category
)
SELECT category, product_name, total_quantity
FROM (
    SELECT *,
           DENSE_RANK() OVER (PARTITION BY category ORDER BY total_quantity DESC) AS ranking
    FROM product_quantity
) t
WHERE ranking = 1
ORDER BY category, product_name;
```

### B106. Find the second-highest salary in each department (DENSE_RANK; show every employee who has it).

`100-Q26`

**Idea:** `DENSE_RANK()` per department, keep rank 2. Departments with one distinct salary simply drop out.

**Trap:** `DENSE_RANK`, so everyone tied at second appears.

```sql
WITH employee_department AS (
    SELECT d.dept_id, d.dept_name, e.emp_name, e.salary
    FROM employees e
    JOIN departments d
        ON e.dept_id = d.dept_id
)
SELECT dept_name, emp_name, salary
FROM (
    SELECT *,
           DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS ranking
    FROM employee_department
) t
WHERE ranking = 2
ORDER BY dept_name, emp_name;
```

### B107. Find the top 2 highest-revenue products in each category.

`100-Q30`

**Idea:** Revenue per product, `DENSE_RANK()` inside each category, keep ranks 1 and 2.

**Trap:** Aggregate revenue before ranking.

```sql
WITH products_revenue AS (
    SELECT p.product_id, p.product_name, p.category,
           SUM(oi.quantity * oi.unit_price) AS revenue
    FROM products p
    JOIN order_items oi
        ON p.product_id = oi.product_id
    GROUP BY p.product_id, p.product_name, p.category
),
ranked_product AS (
    SELECT *,
           DENSE_RANK() OVER (PARTITION BY category ORDER BY revenue DESC) AS revenue_rank
    FROM products_revenue
)
SELECT category, product_name, revenue, revenue_rank
FROM ranked_product
WHERE revenue_rank <= 2
ORDER BY category, revenue_rank;
```

### B108. Find the Nth-highest distinct salary in the company (use N = 5).

`100-Q37`

**Idea:** Same idea as Q1 and Q9 with N = 5.

**Trap:** Fewer than N distinct salaries returns no row.

```sql
SELECT DISTINCT salary AS fifth_highest_salary
FROM (
    SELECT *,
           DENSE_RANK() OVER (ORDER BY salary DESC) AS ranking
    FROM employees
) t
WHERE ranking = 5;
```

### B109. Find the top 2 salaries in each department, including ties (use RANK).

`100-Q51`

**Idea:** The question says to use `RANK()`. With `RANK()`, ties share a rank and the next rank is skipped: Finance has two people at 130000 (rank 1, 1), so the next salary gets rank 3 and is excluded.

**Trap:** `RANK` skips numbers after ties.

```sql
SELECT dept_name, emp_name, salary, salary_rank
FROM (
    SELECT d.dept_name, e.emp_name, e.salary,
           RANK() OVER (PARTITION BY e.dept_id ORDER BY e.salary DESC) AS salary_rank
    FROM employees e
    JOIN departments d ON d.dept_id = e.dept_id
) t
WHERE salary_rank <= 2
ORDER BY dept_name, salary_rank, emp_name;
```

### B110. Find the top 3 products by revenue in each month of 2024 (DENSE_RANK).

`100-Q63`

**Idea:** Sum revenue per product per month first, then `DENSE_RANK()` per month and keep ranks 1 to 3.

**Trap:** `DENSE_RANK` can return more than 3 products.

```sql
WITH monthly AS (
    SELECT TO_CHAR(o.order_date, 'YYYY-MM') AS month,
           p.product_id, p.product_name,
           SUM(oi.quantity * oi.unit_price) AS revenue
    FROM order_items oi
    JOIN orders   o ON o.order_id   = oi.order_id
    JOIN products p ON p.product_id = oi.product_id
    WHERE o.order_date >= '2024-01-01' AND o.order_date < '2025-01-01'
    GROUP BY TO_CHAR(o.order_date, 'YYYY-MM'), p.product_id, p.product_name
),
ranked AS (
    SELECT *, DENSE_RANK() OVER (PARTITION BY month ORDER BY revenue DESC) AS revenue_rank
    FROM monthly
)
SELECT month, product_name, revenue, revenue_rank
FROM ranked
WHERE revenue_rank <= 3
ORDER BY month, revenue_rank, product_name;
```

**From MySQL:** DATE_FORMAT(order_date, '%Y-%m') becomes TO_CHAR(order_date, 'YYYY-MM').

### B111. Find the maximum number of orders placed by a customer in a single day (show the customer and date).

`100-Q75`

**Idea:** Count orders per customer per day and take the highest count.

**Trap:** Keep ties on the maximum: `LIMIT 1` would hide them.

```sql
WITH order_counts AS (
    SELECT order_date, customer_id, COUNT(*) AS order_count
    FROM orders
    GROUP BY order_date, customer_id
)
SELECT c.customer_name, o.order_date, o.order_count AS orders_in_day
FROM order_counts o
JOIN customers c ON o.customer_id = c.customer_id
WHERE o.order_count = (SELECT MAX(order_count) FROM order_counts)
ORDER BY o.order_date, c.customer_name;
```

### B112. Find the department with the second-highest average salary.

`100-Q78`

**Idea:** Average salary per department, rank the averages, keep rank 2.

**Trap:** `LIMIT 1 OFFSET 1` returns a joint first place when two departments tie at the top; `DENSE_RANK` does not.

```sql
WITH ranked AS (
    SELECT d.dept_name, AVG(e.salary) AS avg_salary,
           DENSE_RANK() OVER (ORDER BY AVG(e.salary) DESC) AS ranking
    FROM employees e
    JOIN departments d ON e.dept_id = d.dept_id
    GROUP BY d.dept_id, d.dept_name
)
SELECT dept_name, ROUND(avg_salary, 2) AS avg_salary
FROM ranked
WHERE ranking = 2;
```

### B113. Find the top 3 customers by revenue in every region (DENSE_RANK).

`100-Q84`

**Idea:** Revenue per customer, `DENSE_RANK()` per region, keep ranks 1 to 3.

**Trap:** Rank inside each region.

```sql
WITH customer_orders AS (
    SELECT c.customer_id, c.customer_name, c.region, SUM(o.amount) AS revenue
    FROM customers c
    JOIN orders o ON c.customer_id = o.customer_id
    GROUP BY c.customer_id, c.customer_name, c.region
),
customer_region_ranking AS (
    SELECT *,
           DENSE_RANK() OVER (PARTITION BY region ORDER BY revenue DESC) AS region_rank
    FROM customer_orders
)
SELECT region, customer_name, revenue, region_rank
FROM customer_region_ranking
WHERE region_rank <= 3
ORDER BY region, region_rank;
```

### B114. Find the highest and second-highest distinct order amount for each customer (NULL if there is no second).

`100-Q87`

**Idea:** `DENSE_RANK()` amounts per customer (so repeated amounts share a rank), then pivot ranks 1 and 2 with `MAX(CASE ...)`.

**Trap:** Customers with one distinct amount show NULL for second.

```sql
WITH customer_orders AS (
    SELECT c.customer_id, c.customer_name, o.order_date, o.amount, o.order_id
    FROM customers c
    JOIN orders o ON c.customer_id = o.customer_id
),
customer_order_ranking AS (
    SELECT *,
           DENSE_RANK() OVER (PARTITION BY customer_id ORDER BY amount DESC) AS highest
    FROM customer_orders
)
SELECT customer_name,
       MAX(CASE WHEN highest = 1 THEN amount END) AS highest_amount,
       MAX(CASE WHEN highest = 2 THEN amount END) AS second_highest_amount
FROM customer_order_ranking
GROUP BY customer_id, customer_name
ORDER BY customer_name;
```

### B115. Second Highest Salary in Each Department

`ACC-Q7`

Find the employee(s) with the **second highest salary** in each department.

Tables: `dept_salaries(emp_id, emp_name, department, salary)`

**Idea:** `DENSE_RANK` per department, keep rank 2.

**Trap:** Exclude NULL salaries: PostgreSQL sorts them first in `DESC`.

```sql
WITH ranked_dept AS (
    SELECT emp_name, department, salary,
           DENSE_RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS ranking
    FROM dept_salaries
    WHERE salary IS NOT NULL
)
SELECT emp_name, department, salary
FROM ranked_dept
WHERE ranking = 2
ORDER BY department, emp_name;
```

### B116. Top-selling product per category

`IQ-2-Q2`

Find the top-selling product (by quantity) in each category.

Tables: `products(product_id, product_name, category)` · `sales(sale_id, product_id, quantity_sold, sale_date)`

**Idea:** Aggregate quantity, then number products within each category.

**Trap:** Add a tie-breaker (or use `RANK` to show all tied winners).

```sql
WITH total_quantity_sold AS (
    SELECT
        p.category,
        p.product_id,
        p.product_name,
        SUM(s.quantity_sold) AS total_qty
    FROM products p
    JOIN sales s
        ON p.product_id = s.product_id
    GROUP BY p.category, p.product_id, p.product_name
)
SELECT category, product_name, total_qty
FROM (
    SELECT
        category,
        product_name,
        total_qty,
        ROW_NUMBER() OVER (PARTITION BY category ORDER BY total_qty DESC, product_name) AS ranking
    FROM total_quantity_sold
) t
WHERE ranking = 1
ORDER BY total_qty;
```

## Bank 7: First, latest and ranking per group

### B117. Find the first purchase made by every customer (earliest order_date, ties broken by lowest order_id).

`100-Q15`

**Idea:** Number each customer's orders by `order_date, order_id` and keep row 1. The `order_id` tie-breaker makes the result deterministic.

**Trap:** Two orders on one day need the id tie-breaker.

```sql
WITH employees_orders AS (
    SELECT c.customer_id, c.customer_name, o.order_id, o.order_date, o.amount
    FROM customers c
    JOIN orders o
        ON c.customer_id = o.customer_id
)
SELECT customer_id, customer_name, order_id, order_date, amount
FROM (
    SELECT *,
           DENSE_RANK() OVER (PARTITION BY customer_id ORDER BY order_date, order_id) AS ranking
    FROM employees_orders
) t
WHERE ranking = 1
ORDER BY customer_id;
```

### B118. Assign a unique row number to employees based on salary (highest first) within each department; break ties by emp_id.

`100-Q21`

**Idea:** `ROW_NUMBER()` per department ordered by `salary DESC, emp_id`. The question asks for ties to be broken by `emp_id`, so that column must be in the window `ORDER BY`.

**Trap:** Without a tie-breaker the numbering changes between runs.

```sql
SELECT d.dept_name, e.emp_name, e.salary,
       ROW_NUMBER() OVER (PARTITION BY e.dept_id
                          ORDER BY e.salary DESC, e.emp_id) AS row_num
FROM employees e
JOIN departments d ON d.dept_id = e.dept_id
ORDER BY d.dept_name, row_num;
```

### B119. Find the month with the highest revenue in each year.

`100-Q24`

**Idea:** Aggregate revenue per month, then rank months within each year and keep rank 1.

**Trap:** Rank inside each year, not across all months.

```sql
WITH monthly_revenue AS (
    SELECT EXTRACT(YEAR FROM order_date)::int AS year, TO_CHAR(order_date, 'YYYY-MM') AS month, SUM(amount) AS revenue
    FROM orders
    GROUP BY EXTRACT(YEAR FROM order_date), TO_CHAR(order_date, 'YYYY-MM')
)
SELECT year, month, revenue
FROM (
    SELECT *,
           DENSE_RANK() OVER (PARTITION BY year ORDER BY revenue DESC) AS ranking
    FROM monthly_revenue
) t
WHERE ranking = 1
ORDER BY year;
```

**From MySQL:** YEAR(order_date) becomes EXTRACT(YEAR FROM order_date)::int, and DATE_FORMAT(order_date, "%Y-%m") becomes TO_CHAR(order_date, 'YYYY-MM').

### B120. Find the difference between each employee's salary and the highest salary in their department.

`100-Q43`

**Idea:** `MAX(salary) OVER (PARTITION BY dept_id)` gives the top salary on every row. Subtract.

**Trap:** Window `MAX` keeps every row.

```sql
WITH employee_department AS (
    SELECT d.dept_id, d.dept_name, e.emp_name, e.salary
    FROM employees e
    JOIN departments d
        ON e.dept_id = d.dept_id
),
department_highest_salary AS (
    SELECT *,
           MAX(salary) OVER (PARTITION BY dept_id) AS dept_max_salary
    FROM employee_department
)
SELECT dept_name, emp_name, salary, dept_max_salary,
       (dept_max_salary - salary) AS diff_from_max
FROM department_highest_salary
ORDER BY dept_name, diff_from_max, emp_name;
```

### B121. Find the employee who has the longest tenure in each department (tenure as of 2024-12-31).

`100-Q57`

**Idea:** Tenure is the days from `hire_date` to 2024-12-31. The longest tenure is simply the earliest hire date in each department.

**Trap:** Ties in hire date need `RANK`.

```sql
WITH employee_tenure_days AS (
    SELECT d.dept_id, d.dept_name, e.emp_name, e.hire_date, DATE '2024-12-31' - e.hire_date AS tenure_days
    FROM employees e
    JOIN departments d ON e.dept_id = d.dept_id
),
employee_tenure_ranking AS (
    SELECT *,
           DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY tenure_days DESC) AS ranking
    FROM employee_tenure_days
)
SELECT dept_name, emp_name, hire_date, tenure_days
FROM employee_tenure_ranking
WHERE ranking = 1
ORDER BY dept_name;
```

**From MySQL:** DATEDIFF('2024-12-31', hire_date) becomes DATE '2024-12-31' - hire_date, and an ORDER BY is added.

### B122. Find the second order placed by every customer (by order_date, then order_id).

`100-Q60`

**Idea:** `ROW_NUMBER()` by `order_date, order_id`, keep row 2.

**Trap:** Order by date and then id.

```sql
WITH customer_orders AS (
    SELECT c.customer_name, c.customer_id, o.order_id, o.order_date, o.amount
    FROM customers c
    JOIN orders o ON c.customer_id = o.customer_id
)
SELECT customer_name, order_id, order_date, amount
FROM (
    SELECT *,
           ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date, order_id) AS ranking
    FROM customer_orders
) t
WHERE ranking = 2
ORDER BY customer_id;
```

### B123. Find the first non-NULL coupon_code in each customer's purchase history (customers who have ordered; NULL if they never used a coupon).

`100-Q66`

**Idea:** Rank only the orders that have a coupon, take rank 1, and `LEFT JOIN` it back to every customer who ordered so non-users show `NULL`.

**Trap:** Filter out NULL coupons **before** numbering, or row 1 may be a NULL.

```sql
WITH ranked_orders AS (
    SELECT customer_id, order_date, coupon_code, order_id,
           ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date, order_id) AS ranking
    FROM orders
    WHERE coupon_code IS NOT NULL
)
SELECT c.customer_id, c.customer_name, r.coupon_code AS first_coupon
FROM customers c
JOIN (
    SELECT DISTINCT customer_id
    FROM orders
) o ON c.customer_id = o.customer_id
LEFT JOIN ranked_orders r
    ON c.customer_id = r.customer_id AND r.ranking = 1
ORDER BY c.customer_id;
```

### B124. Find the last order amount for each customer.

`100-Q67`

**Idea:** `ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date DESC, ...)`, keep row 1.

**Trap:** For same-day orders the tie-breaker must also run backwards: `order_id DESC`.

```sql
WITH last_order_amount AS (
    SELECT customer_id, order_date, amount,
           ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date DESC, order_id DESC) AS ranking
    FROM orders
)
SELECT c.customer_name, l.order_date AS last_order_date, l.amount AS last_order_amount
FROM last_order_amount l
JOIN customers c ON c.customer_id = l.customer_id
WHERE ranking = 1
ORDER BY c.customer_id;
```

### B125. Find customers (with at least 2 orders) whose first and most recent purchases were made within 30 days of each other.

`100-Q80`

**Idea:** Group orders by customer, take first and last date, keep customers with at least 2 orders and a gap of 30 days or less.

**Trap:** At least two orders, or the gap is trivially 0.

```sql
SELECT c.customer_name,
       MIN(o.order_date) AS first_purchase,
       MAX(o.order_date) AS latest_purchase,
       MAX(o.order_date) - MIN(o.order_date) AS days_between
FROM orders o
JOIN customers c ON c.customer_id = o.customer_id
GROUP BY c.customer_id, c.customer_name
HAVING COUNT(*) >= 2
   AND MAX(o.order_date) - MIN(o.order_date) <= 30
ORDER BY c.customer_name;
```

**From MySQL:** DATEDIFF(MAX, MIN) becomes plain date subtraction MAX(order_date) - MIN(order_date).

### B126. Find the first purchase date, second purchase date, and days between them for every customer who has ordered.

`100-Q93`

**Idea:** Same as Q44 without the 7-day filter.

**Trap:** `MAX` of the second-order column gives NULL if there is none.

```sql
WITH orders_ranking AS (
    SELECT order_date, customer_id, order_id, amount,
           ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date, order_id) AS ranking
    FROM orders
),
order_purchase_date AS (
    SELECT customer_id,
           MAX(CASE WHEN ranking = 1 THEN order_date END) AS first_purchase,
           MAX(CASE WHEN ranking = 2 THEN order_date END) AS second_purchase
    FROM orders_ranking
    GROUP BY customer_id
)
SELECT c.customer_name, o.first_purchase, o.second_purchase,
       o.second_purchase - o.first_purchase AS days_between
FROM order_purchase_date o
JOIN customers c ON c.customer_id = o.customer_id
ORDER BY c.customer_name;
```

**From MySQL:** DATEDIFF(b, a) becomes date subtraction b - a.

### B127. For each customer, calculate their first purchase amount, latest purchase amount, total spending, and percentage change between first and latest purchase.

`100-Q100`

**Idea:** Number each customer's orders both ways (oldest first and newest first). Row 1 of each gives the first and latest amounts. Pivot them with `MAX(CASE ...)` alongside `SUM(amount)`, then compute `(latest - first) / first * 100`.

**Trap:** Guard the percentage against a zero first amount with `NULLIF`.

```sql
WITH ranked AS (
    SELECT customer_id, amount,
           ROW_NUMBER() OVER (PARTITION BY customer_id
                              ORDER BY order_date, order_id)           AS first_rn,
           ROW_NUMBER() OVER (PARTITION BY customer_id
                              ORDER BY order_date DESC, order_id DESC) AS last_rn
    FROM orders
),
summary AS (
    SELECT customer_id,
           MAX(CASE WHEN first_rn = 1 THEN amount END) AS first_amount,
           MAX(CASE WHEN last_rn  = 1 THEN amount END) AS latest_amount,
           SUM(amount)                                 AS total_spending
    FROM ranked
    GROUP BY customer_id
)
SELECT c.customer_name, s.first_amount, s.latest_amount, s.total_spending,
       ROUND((s.latest_amount - s.first_amount) / NULLIF(s.first_amount, 0) * 100, 2) AS pct_change
FROM summary s
JOIN customers c ON c.customer_id = s.customer_id
ORDER BY c.customer_name;
```

### B128. Immediate Food Delivery II

`LC-3.1`

An order is **immediate** if `order_date = customer_pref_delivery_date`, otherwise **scheduled**. Considering **only each customer's first order**, report the percentage of immediate orders, rounded to 2 decimals.

Tables: `Delivery(delivery_id, customer_id, order_date, customer_pref_delivery_date)`

**Idea:** Pick each customer's first order, then compute the share that is immediate.

**Trap:** Filter to first orders **before** taking the percentage.

```sql
SELECT ROUND(100.0 * COUNT(*) FILTER (WHERE order_date = customer_pref_delivery_date)
             / COUNT(*), 2) AS immediate_percentage
FROM (SELECT DISTINCT ON (customer_id) *
      FROM Delivery
      ORDER BY customer_id, order_date) t;
```

**MySQL:** `SUM(condition)` counts true rows.

### B129. Product Sales Analysis III

`LC-3.5`

For each product, report the **quantity and price from the first year it was sold**. Return every sale from that first year.

Tables: `Sales(sale_id, product_id, year, quantity, price)` · `Product(product_id, product_name)`

**Idea:** `DENSE_RANK` by year keeps every sale of the first year.

**Trap:** `ROW_NUMBER` would keep only one of them.

```sql
SELECT product_id,
       year AS first_year,
       quantity,
       price
FROM (
    SELECT product_id,
           year,
           quantity,
           price,
           DENSE_RANK() OVER (PARTITION BY product_id ORDER BY year) AS ranking
    FROM Sales
) t
WHERE ranking = 1;
```

### B130. Primary Department for Each Employee

`LC-4.1`

Employees can belong to multiple departments; the primary one is flagged `'Y'`. An employee belonging to **only one** department has that department as primary **even though it's flagged `'N'`**. Report each employee's primary department.

Tables: `Employee(employee_id, department_id, primary_flag)`

**Idea:** Count departments per employee; keep the only one, or the one flagged `'Y'`.

**Trap:** A single-department employee is flagged `'N'`.

```sql
WITH count_of_employee AS (
    SELECT *,
           COUNT(*) OVER (PARTITION BY employee_id) AS count
    FROM Employee
)
SELECT employee_id,
       department_id
FROM count_of_employee
WHERE count = 1
   OR (count > 1 AND primary_flag = 'Y');
```

### B131. Product Price at a Given Date

`LC-4.4`

Find the price of every product on **2019-08-16**. Products with no price change on or before that date have a price of **10**.

Tables: `Products(product_id, new_price, change_date)`

**Idea:** Latest change on or before the date per product; default 10.

**Trap:** Start from all products, or those without an early change vanish.

```sql
WITH ranking_price AS (
    SELECT *,
           ROW_NUMBER() OVER (PARTITION BY product_id ORDER BY change_date DESC) AS ranking
    FROM Products
    WHERE change_date <= '2019-08-16'
)
SELECT p.product_id,
       COALESCE(r.new_price, 10) AS price
FROM (SELECT DISTINCT product_id FROM Products) p
LEFT JOIN ranking_price r
    ON p.product_id = r.product_id
   AND r.ranking = 1;
```

### B132. Investments in 2016

`LC-5.2`

Sum `tiv_2016` for all policyholders who satisfy **both**: they have the **same `tiv_2015` value as at least one other** policyholder, and their **location `(lat, lon)` is unique** in the table. Round to 2 decimals.

Tables: `Insurance(pid, tiv_2015, tiv_2016, lat, lon)`

**Idea:** Window counts test "shared value" and "unique location".

**Trap:** Filtering with `WHERE` before counting changes the counts.

```sql
WITH policy_count AS (
    SELECT *,
           COUNT(*) OVER (PARTITION BY tiv_2015) AS tiv_2015_count,
           COUNT(*) OVER (PARTITION BY lat, lon) AS lat_lon_count
    FROM Insurance
)
SELECT ROUND(SUM(tiv_2016)::numeric, 2) AS tiv_2016
FROM policy_count
WHERE tiv_2015_count > 1
  AND lat_lon_count = 1;
```

**MySQL:** no cast needed. PostgreSQL has no `ROUND(double precision, n)`, hence `::numeric`.

### B133. Person Who Logged In Last in Each Country

`ACC-Q1`

From the `person_logins` table, find the person (or people) who logged in **most recently** in each country.

Tables: `person_logins(login_id, person_name, country, login_time)`

**Idea:** Rank logins per country by time and keep rank 1.

**Trap:** Exclude NULL times; `DENSE_RANK` keeps ties.

```sql
SELECT person_name, country, login_time
FROM (
    SELECT *,
           DENSE_RANK() OVER (PARTITION BY country ORDER BY login_time DESC) AS ranking
    FROM person_logins
    WHERE login_time IS NOT NULL
) t
WHERE ranking = 1
ORDER BY country, person_name;
```

### B134. 5 Most Recent Records Using Timestamps

`DEL-Q2`

Return the 5 most recent records from `activity_log`.

1. Rows with a `NULL` `created_at` must never appear.
2. Several rows share the same timestamp. Break ties with `log_id DESC` so the result is the same every time you run it.

Tables: `activity_log(log_id, user_id, action, created_at)`

**Idea:** Sort newest first, add an id tie-breaker, `LIMIT 5`.

**Trap:** NULL timestamps sort first in `DESC` on PostgreSQL.

```sql
SELECT log_id, user_id, action, created_at
FROM activity_log
WHERE created_at IS NOT NULL
ORDER BY created_at DESC, log_id DESC
LIMIT 5;
```

## Bank 8: Comparing rows with LAG and LEAD

### B135. Find the difference in days between consecutive purchases for every customer.

`100-Q16`

**Idea:** Use `LAG(order_date)` per customer to get the previous order date, then subtract the two dates. The first order per customer has no previous order, so both columns are `NULL`.

**Trap:** The first order has no previous row, so its gap is NULL.

```sql
SELECT customer_id, order_id, order_date,
       LAG(order_date) OVER w AS prev_order_date,
       order_date - LAG(order_date) OVER w AS days_since_prev
FROM orders
WINDOW w AS (PARTITION BY customer_id ORDER BY order_date, order_id)
ORDER BY customer_id, order_date, order_id;
```

**From MySQL:** DATEDIFF(order_date, prev) becomes order_date - prev (date minus date gives days).

### B136. Find customers whose latest order amount is greater than their previous order amount.

`100-Q34`

**Idea:** In one pass, compute the previous amount with `LAG()` and mark the latest order with `ROW_NUMBER() ... DESC`. Keep the latest row where `amount > previous_amount`.

**Trap:** Compare only the latest row with the one before it.

```sql
WITH ordered AS (
    SELECT customer_id, order_date, amount,
           LAG(amount) OVER (PARTITION BY customer_id ORDER BY order_date, order_id) AS previous_amount,
           ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date DESC, order_id DESC) AS rn
    FROM orders
)
SELECT c.customer_name, o.order_date AS latest_order_date,
       o.amount AS latest_amount, o.previous_amount
FROM ordered o
JOIN customers c ON c.customer_id = o.customer_id
WHERE o.rn = 1
  AND o.amount > o.previous_amount
ORDER BY c.customer_name;
```

### B137. Find customers who made their second purchase within 7 days of their first purchase.

`100-Q44`

**Idea:** Number orders per customer, pivot rows 1 and 2 into columns with `MAX(CASE ...)`, and keep gaps of 7 days or less.

**Trap:** "Second purchase" means second row, even on the same day.

```sql
WITH customers_orders AS (
    SELECT c.customer_id, c.customer_name, o.order_date
    FROM customers c
    JOIN orders o
        ON c.customer_id = o.customer_id
),
customer_ranking AS (
    SELECT *,
           ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date) AS ranking
    FROM customers_orders
),
customer_purchase AS (
    SELECT customer_id, customer_name,
           MAX(CASE WHEN ranking = 1 THEN order_date END) AS first_purchase,
           MAX(CASE WHEN ranking = 2 THEN order_date END) AS second_purchase
    FROM customer_ranking
    GROUP BY customer_id, customer_name
)
SELECT customer_name, first_purchase, second_purchase,
       (second_purchase - first_purchase) AS days_between
FROM customer_purchase
WHERE (second_purchase - first_purchase) <= 7
ORDER BY customer_name;
```

**From MySQL:** DATEDIFF(b, a) becomes b - a (date minus date gives days) and the column is named days_between.

### B138. Find the number of customers who made a repeat purchase within 30 days of their first purchase (another order 1 to 30 days after the first order date).

`100-Q59`

**Idea:** Put each customer's first order date on every row with `MIN() OVER`, then count distinct customers who have another order 1 to 30 days later.

**Trap:** Exclude same-day orders if the window is "1 to 30 days".

```sql
WITH customer_first_purchase AS (
    SELECT customer_id, order_date,
           MIN(order_date) OVER (PARTITION BY customer_id) AS first_purchase
    FROM orders
)
SELECT COUNT(DISTINCT customer_id) AS repeat_customers
FROM customer_first_purchase
WHERE order_date - first_purchase BETWEEN 1 AND 30;
```

**From MySQL:** DATEDIFF(order_date, first_purchase) becomes order_date - first_purchase.

### B139. For each employee, find the difference between their salary and the salary of the next employee below them in their department's salary ranking (LEAD; ties broken by emp_id).

`100-Q71`

**Idea:** `LEAD(salary)` per department, ordered by `salary DESC, emp_id`, then subtract.

**Trap:** The lowest earner has no next row.

```sql
SELECT d.dept_name, e.emp_name, e.salary,
       LEAD(e.salary) OVER w AS next_lower_salary,
       e.salary - LEAD(e.salary) OVER w AS difference
FROM employees e
JOIN departments d ON d.dept_id = e.dept_id
WINDOW w AS (PARTITION BY e.dept_id ORDER BY e.salary DESC, e.emp_id)
ORDER BY d.dept_name, e.salary DESC, e.emp_id;
```

### B140. Find customers whose purchase amount has strictly increased across their last 3 purchases.

`100-Q77`

**Idea:** Number orders from latest to oldest, pivot rows 1, 2 and 3 into columns, then require `third < second < last`.

**Trap:** "Strictly increased" needs both comparisons, and the tie-breaker must be `DESC` like the date.

```sql
WITH customer_last_purchase AS (
    SELECT *,
           ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date DESC, order_id DESC) AS ranking
    FROM orders
),
customer_orders AS (
    SELECT customer_id,
           MAX(CASE WHEN ranking = 1 THEN amount END) AS last,
           MAX(CASE WHEN ranking = 2 THEN amount END) AS second_last,
           MAX(CASE WHEN ranking = 3 THEN amount END) AS third_last
    FROM customer_last_purchase
    WHERE ranking <= 3
    GROUP BY customer_id
)
SELECT c.customer_name, co.third_last, co.second_last, co.last
FROM customer_orders co
JOIN customers c ON c.customer_id = co.customer_id
WHERE co.third_last < co.second_last AND co.second_last < co.last
ORDER BY c.customer_name;
```

### B141. Rising Temperature

`LC-1.9`

Find the IDs of all dates where the temperature was **higher than the previous day** — where "previous day" means the *immediately preceding calendar date*.

Tables: `Weather(id, recordDate, temperature)`

**Idea:** `LAG` both the temperature and the date, then require a gap of exactly one day.

**Trap:** The previous **row** is not the previous **day** when dates are missing.

```sql
SELECT id
FROM (
    SELECT id, temperature, recordDate,
        LAG(temperature) OVER (ORDER BY recordDate) AS previous_temperature,
        LAG(recordDate)  OVER (ORDER BY recordDate) AS previous_recordDate
    FROM Weather
) t
WHERE (recordDate::date - previous_recordDate::date) = 1
  AND temperature > previous_temperature;
```

**MySQL:** `DATEDIFF(a, b)` instead of `a - b`.

### B142. Game Play Analysis IV

`LC-3.2`

Report the **fraction of players that logged in again on the day immediately after their first login**, rounded to 2 decimals. The denominator is *all* players.

Tables: `Activity(player_id, device_id, event_date, games_played)`

**Idea:** Look at each player's first login and whether the next login is one day later.

**Trap:** The denominator is all players, not all logins.

```sql
SELECT COALESCE(ROUND(COUNT(*) FILTER (WHERE next_event_date - event_date = 1)::numeric
              / NULLIF(COUNT(*), 0), 2), 0) AS fraction
FROM (SELECT event_date,
             ROW_NUMBER() OVER (PARTITION BY player_id ORDER BY event_date) AS rn,
             LEAD(event_date) OVER (PARTITION BY player_id ORDER BY event_date) AS next_event_date
      FROM Activity) t
WHERE rn = 1;
```

**MySQL:** `IFNULL` works; `DATEDIFF(a, b)` instead of `a - b`.

### B143. Consecutive Numbers

`LC-4.3` `DEL-Q8`

Find all numbers that appear **at least three times consecutively**.

Tables: `Logs(id, num)`

**Idea:** `LEAD` by 1 and 2 rows and compare all three.

**Trap:** Needs `DISTINCT`: a run of four matches twice.

```sql
WITH logs_next_num AS (
    SELECT *,
           LEAD(num, 1) OVER (ORDER BY id) AS next_num,
           LEAD(num, 2) OVER (ORDER BY id) AS next_num2
    FROM Logs
)
SELECT DISTINCT num AS ConsecutiveNums
FROM logs_next_num
WHERE num = next_num
  AND num = next_num2;
```

### B144. Time to Next Order: First Order With an Offer vs Without

`DEL-Q7`

Compare how long clients take to place their next order, depending on whether their **first** order used an offer (`has_offer = 1`) or not (`has_offer = 0`).

1. Only each client's **first** order decides the group (With Offer / Without Offer).
2. Time = days between the first order and the second order.
3. Clients with only one order have no next order and are excluded.
4. Show the number of clients and the average days, rounded to 2 decimals.

Tables: `orders(order_id, client_id, order_date, has_offer)`

**Idea:** `LEAD` to the next order, keep only first orders, average by offer flag.

**Trap:** Clients with no second order have a NULL gap and drop out of the average.

```sql
WITH ranked_orders AS (
    SELECT client_id, order_date, has_offer,
           ROW_NUMBER() OVER (PARTITION BY client_id ORDER BY order_date, order_id) AS rn,
           LEAD(order_date) OVER (PARTITION BY client_id ORDER BY order_date, order_id) AS next_order_date
    FROM orders
)
SELECT CASE WHEN has_offer = 1 THEN 'With Offer' ELSE 'Without Offer' END AS first_order_type,
       COUNT(*) AS clients,
       ROUND(AVG((next_order_date::date - order_date::date)), 2) AS avg_days_to_next_order
FROM ranked_orders
WHERE rn = 1
  AND next_order_date IS NOT NULL
GROUP BY first_order_type
ORDER BY first_order_type;
```

**MySQL:** `DATEDIFF(a, b)` instead of `a - b`.

### B145. Customers who downgraded to free

`IQ-2-Q4`

Find customers who downgraded from a paid plan (`BASIC`/`PRO`) to the free plan.

Tables: `subscriptions(subscription_id, customer_id, plan_type, start_date, end_date)`

**Idea:** `LEAD` the next plan per customer and test the transition.

**Trap:** Order by start date.

```sql
SELECT
    customer_id,
    from_plan,
    next_plan AS to_plan,
    downgrade_date
FROM (
    SELECT
        customer_id,
        plan_type AS from_plan,
        LEAD(plan_type)  OVER (PARTITION BY customer_id ORDER BY start_date) AS next_plan,
        LEAD(start_date) OVER (PARTITION BY customer_id ORDER BY start_date) AS downgrade_date
    FROM subscriptions
) t
WHERE from_plan IN ('BASIC', 'PRO')
  AND next_plan = 'FREE';
```

## Bank 9: Running totals, moving windows and growth

### B146. Calculate monthly sales and the running total of sales across months.

`100-Q5`

**Idea:** First collapse orders to one row per month, then run `SUM() OVER (ORDER BY month)` on that result. Sorting on `'%Y-%m'` strings works because that format sorts in date order.

**Trap:** Group by month first; put the year in the month key.

```sql
WITH monthly_sales AS (
    SELECT TO_CHAR(order_date, 'YYYY-MM') AS month, SUM(amount) AS sales
    FROM orders
    GROUP BY TO_CHAR(order_date, 'YYYY-MM')
)
SELECT month, sales,
       SUM(sales) OVER (ORDER BY month ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_total
FROM monthly_sales
ORDER BY month;
```

**From MySQL:** DATE_FORMAT(order_date, '%Y-%m') becomes TO_CHAR(order_date, 'YYYY-MM').

### B147. Calculate the month-over-month revenue growth percentage.

`100-Q29` `IQ-3-Q6`

**Idea:** Monthly revenue, then `LAG(revenue)` for the previous month and `(cur - prev) / prev * 100`. The first month has no previous value, so the growth is `NULL`.

**Trap:** `NULLIF` guards division by zero; the first month is NULL. `LAG` reads the previous **row**, so a month with no sales would be skipped: join a month calendar first if months can be missing.

```sql
WITH monthly_revenue AS (
    SELECT TO_CHAR(order_date, 'YYYY-MM') AS month, SUM(amount) AS revenue
    FROM orders
    GROUP BY TO_CHAR(order_date, 'YYYY-MM')
),
previous_month_sales AS (
    SELECT *,
           LAG(revenue) OVER (ORDER BY month) AS prev_revenue
    FROM monthly_revenue
)
SELECT month, revenue, prev_revenue,
       ROUND((revenue - prev_revenue)::NUMERIC / NULLIF(prev_revenue, 0) * 100.0, 2) AS growth_pct
FROM previous_month_sales
ORDER BY month;
```

**From MySQL:** DATE_FORMAT(d,'%Y-%m') becomes TO_CHAR(d,'YYYY-MM') and the division is cast to NUMERIC so ROUND works.

### B148. Calculate the cumulative sales of each product over time (by order_date).

`100-Q33`

**Idea:** Aggregate sales per product per day, then `SUM() OVER (PARTITION BY product ORDER BY date)`.

**Trap:** Several sales on one date share a running value with the default frame.

```sql
WITH daily AS (
    SELECT p.product_id, p.product_name, o.order_date,
           SUM(oi.quantity * oi.unit_price) AS sales
    FROM order_items oi
    JOIN orders   o ON o.order_id   = oi.order_id
    JOIN products p ON p.product_id = oi.product_id
    GROUP BY p.product_id, p.product_name, o.order_date
)
SELECT product_name, order_date, sales,
       SUM(sales) OVER (PARTITION BY product_id ORDER BY order_date) AS cumulative_sales
FROM daily
ORDER BY product_name, order_date;
```

### B149. Calculate a 3-month moving average of monthly sales (current month + 2 previous months).

`100-Q46`

**Idea:** Monthly sales, then `AVG() OVER (ORDER BY month ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)`. The first two months average over fewer rows, which is what the expected output shows.

**Trap:** The first two months have a shorter window. `ROWS` counts rows, so if a month has no sales the window reaches further back: join a month calendar first.

```sql
WITH monthly_sales AS (
    SELECT TO_CHAR(order_date, 'YYYY-MM') AS month, SUM(amount) AS sales
    FROM orders
    GROUP BY TO_CHAR(order_date, 'YYYY-MM')
)
SELECT month, sales,
       ROUND(AVG(sales) OVER (ORDER BY month ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 2) AS moving_avg_3m
FROM monthly_sales
ORDER BY month;
```

**From MySQL:** DATE_FORMAT(d,'%Y-%m') becomes TO_CHAR(d,'YYYY-MM'); the alias is fixed to moving_avg_3m.

### B150. Calculate daily sales and a running total that resets at the start of every month.

`100-Q55`

**Idea:** Daily sales first, then `SUM() OVER (PARTITION BY month ORDER BY order_date)`. The partition is what makes the total reset each month.

**Trap:** Partition the running total by month.

```sql
WITH daily_sales AS (
    SELECT order_date::date AS order_date, SUM(amount) AS daily_sales
    FROM orders
    GROUP BY order_date::date
)
SELECT order_date, daily_sales,
       SUM(daily_sales) OVER (PARTITION BY TO_CHAR(order_date, 'YYYY-MM') ORDER BY order_date
                              ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS month_to_date_sales
FROM daily_sales
ORDER BY order_date;
```

**From MySQL:** DATE(order_date) becomes order_date::date, DATE_FORMAT becomes TO_CHAR(order_date, 'YYYY-MM'), double quotes become single quotes, and an ORDER BY is added.

### B151. Find the difference between the current month's sales and the previous month's sales.

`100-Q56`

**Idea:** Monthly sales, `LAG()` for the previous month, subtract.

**Trap:** `LAG` means previous row; a missing month would shift it.

```sql
WITH monthly_sales AS (
    SELECT TO_CHAR(order_date, 'YYYY-MM') AS month, SUM(amount) AS total_sales_month
    FROM orders
    GROUP BY TO_CHAR(order_date, 'YYYY-MM')
)
SELECT month, total_sales_month AS sales, prev_month_sales,
       (total_sales_month - prev_month_sales) AS difference
FROM (
    SELECT *,
           LAG(total_sales_month) OVER (ORDER BY month) AS prev_month_sales
    FROM monthly_sales
) t
ORDER BY month;
```

**From MySQL:** DATE_FORMAT becomes TO_CHAR(order_date, 'YYYY-MM'); the LAG column is named prev_month_sales to match the expected output and an ORDER BY is added.

### B152. Find the highest revenue-generating 7-day period (window starts on a date that has orders and covers start_date to start_date + 6).

`100-Q70`

**Idea:** Collapse to daily sales, then for each order date sum all days from that date to date + 6 with a range self-join. Take the largest.

**Trap:** The window is calendar days, not the next 7 rows.

```sql
WITH daily_sales AS (
    SELECT order_date, SUM(amount) AS sales
    FROM orders
    GROUP BY order_date
),
order_revenue_weekly AS (
    SELECT d1.order_date AS start_date, (d1.order_date + 6) AS end_date, SUM(d2.sales) AS revenue
    FROM daily_sales d1
    JOIN daily_sales d2
        ON d2.order_date BETWEEN d1.order_date AND d1.order_date + 6
    GROUP BY d1.order_date
)
SELECT start_date, end_date, revenue
FROM order_revenue_weekly
ORDER BY revenue DESC
LIMIT 1;
```

**From MySQL:** DATE_ADD(d, INTERVAL 6 DAY) becomes d + 6 (date plus integer stays a date); the extra order_date column is dropped to match the expected columns.

### B153. Calculate the percentage of revenue generated by each month compared to that year's annual revenue.

`100-Q89`

**Idea:** Monthly revenue, then divide by `SUM(revenue) OVER (PARTITION BY year)`.

**Trap:** The denominator is the year total, via a window.

```sql
WITH monthly_revenue AS (
    SELECT TO_CHAR(order_date, 'YYYY-MM') AS month, SUM(amount) AS revenue
    FROM orders
    GROUP BY TO_CHAR(order_date, 'YYYY-MM')
)
SELECT *,
       SUM(revenue) OVER (PARTITION BY LEFT(month, 4)) AS annual_revenue,
       ROUND(revenue / SUM(revenue) OVER (PARTITION BY LEFT(month, 4)) * 100.0, 2) AS pct_of_year
FROM monthly_revenue
ORDER BY month;
```

**From MySQL:** DATE_FORMAT(d,'%Y-%m') becomes TO_CHAR(d,'YYYY-MM').

### B154. Generate a monthly sales report showing revenue, previous month's revenue, revenue growth %, and cumulative revenue.

`100-Q95`

**Idea:** Aggregate to one row per month, then add three window columns on the same ordering: `LAG(revenue)` for the previous month, `(revenue - prev) / prev * 100` for growth, and a running `SUM()` for cumulative revenue. This combines Q5 and Q29.

**Trap:** Aggregate by month once, then apply windows. `LAG` reads the previous **row**, so a month with no sales would be skipped: join a month calendar first if months can be missing.

```sql
WITH monthly AS (
    SELECT TO_CHAR(order_date, 'YYYY-MM') AS month,
           SUM(amount) AS revenue
    FROM orders
    GROUP BY TO_CHAR(order_date, 'YYYY-MM')
)
SELECT month,
       revenue,
       LAG(revenue) OVER (ORDER BY month) AS prev_revenue,
       ROUND((revenue - LAG(revenue) OVER (ORDER BY month))
             / NULLIF(LAG(revenue) OVER (ORDER BY month), 0) * 100, 2) AS growth_pct,
       SUM(revenue) OVER (ORDER BY month
                          ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS cumulative_revenue
FROM monthly
ORDER BY month;
```

**From MySQL:** DATE_FORMAT(d,'%Y-%m') becomes TO_CHAR(d,'YYYY-MM').

### B155. Last Person to Fit in the Bus

`LC-4.5`

People board in `turn` order. The bus has a **1000 kg** weight limit. Find the **last person** who can board without exceeding it.

Tables: `Queue(person_id, person_name, weight, turn)`

**Idea:** Running total of weight by turn; take the last row within the limit.

**Trap:** Order the window by `turn`, not by id.

```sql
WITH bus_weight AS (
    SELECT *,
           SUM(weight) OVER (ORDER BY turn) AS running_weight
    FROM Queue
)
SELECT person_name
FROM bus_weight
WHERE running_weight <= 1000
ORDER BY running_weight DESC
LIMIT 1;
```

### B156. Restaurant Growth

`LC-4.10`

For every day from the **7th day onward**, report the **7-day rolling total** and **rolling average** of customer spend, rounded to 2 decimals. Order by `visited_on`.

Tables: `Customer(customer_id, name, visited_on, amount)`

**Idea:** Daily totals first, then a 7-row window from the 7th day on.

**Trap:** Aggregate per day before windowing.

```sql
WITH daily_sums AS (
    SELECT visited_on,
           SUM(amount) AS amount
    FROM Customer
    GROUP BY visited_on
)
SELECT visited_on,
       amount,
       ROUND(average_amount, 2) AS average_amount
FROM (
    SELECT visited_on,
           SUM(amount) OVER (ORDER BY visited_on ROWS BETWEEN 6 PRECEDING AND CURRENT ROW) AS amount,
           AVG(amount) OVER (ORDER BY visited_on ROWS BETWEEN 6 PRECEDING AND CURRENT ROW) AS average_amount,
           ROW_NUMBER() OVER (ORDER BY visited_on) AS ranking
    FROM daily_sums
) t
WHERE ranking >= 7;
```

### B157. Rolling 7-Day Average of Daily Orders

`ACC-Q10`

Calculate the **rolling 7-day average** of daily order amounts. Days with no orders must count as 0.

Tables: `daily_orders(order_id, customer_id, order_date, amount)`

**Idea:** Build a calendar, `LEFT JOIN` the daily totals, average a 7-row frame.

**Trap:** Missing days must count as 0, not disappear.

```sql
WITH RECURSIVE daily_sales AS (
    SELECT order_date, SUM(amount) AS total_amount
    FROM daily_orders
    GROUP BY order_date
),
calendar AS (
    SELECT MIN(order_date) AS order_date
    FROM daily_sales

    UNION ALL

    SELECT (order_date + INTERVAL '1 day')::date
    FROM calendar
    WHERE order_date < (SELECT MAX(order_date) FROM daily_sales)
)
SELECT c.order_date,
       COALESCE(d.total_amount, 0) AS total_amount,
       ROUND(AVG(COALESCE(d.total_amount, 0)) OVER (
           ORDER BY c.order_date
           RANGE BETWEEN INTERVAL '6 day' PRECEDING AND CURRENT ROW
       ), 2) AS rolling_7d_avg
FROM calendar c
LEFT JOIN daily_sales d
       ON c.order_date = d.order_date
ORDER BY c.order_date;
```

**MySQL:** `DATE_ADD(order_date, INTERVAL 1 DAY)` in the calendar step.

### B158. Running wallet balance per customer

`IQ-1-Q3`

Show each customer's running wallet balance after every transaction.

Tables: `wallet_transactions(txn_id, customer_id, txn_date, txn_type, amount)`

**Idea:** Signed amounts inside a running `SUM` per customer.

**Trap:** Debits must be negated; without `txn_id` in the window order, transactions on the same date all show the same end balance.

```sql
SELECT
    customer_id,
    txn_date,
    txn_type,
    amount,
    SUM(
        CASE
            WHEN txn_type = 'CREDIT' THEN amount
            WHEN txn_type = 'DEBIT'  THEN -amount
            ELSE 0
        END
    ) OVER (PARTITION BY customer_id ORDER BY txn_date, txn_id) AS running_balance
FROM wallet_transactions
ORDER BY customer_id, txn_date, txn_id;
```

### B159. 3-Day Rolling Sum of Sales For Each Day

`RS-Q1`

The `daily_sales` table records **one row per store per day**. For each calendar day, report the day's total sales and a **3-day rolling sum** covering that day and the two before it.

Tables: `daily_sales(sale_id, store, sale_date, sales)`

**Idea:** Aggregate to one row per day, then `ROWS 2 PRECEDING`.

**Trap:** Windowing raw rows counts store-days, not days.

```sql
WITH daily_rolling_sales AS (
    SELECT sale_date,
           SUM(sales) AS sales
    FROM daily_sales
    GROUP BY sale_date
)
SELECT *,
       SUM(sales) OVER (ORDER BY sale_date ROWS BETWEEN 2 PRECEDING AND CURRENT ROW) AS rolling_sum
FROM daily_rolling_sales;
```

### B160. 5-Day Rolling Purchase Amount Per Customer

`RS-Q2`

For each purchase, report a **rolling sum of the last five purchases for that customer**, including the current one. Customers must not affect each other's totals.

Tables: `customer_purchases(purchase_id, customer_id, purchase_date, purchase_amount)`

**Idea:** `PARTITION BY` customer with `ROWS 4 PRECEDING`.

**Trap:** This is the last five **purchases**, not five days.

```sql
SELECT *,
       SUM(purchase_amount) OVER (
           PARTITION BY customer_id
           ORDER BY purchase_date, purchase_id
           ROWS BETWEEN 4 PRECEDING AND CURRENT ROW
       ) AS rolling_sum
FROM customer_purchases;
```

### B161. 7-Day Calendar Rolling Sales With Missing Dates

`RS-Q3`

`sales_with_gaps` has **no row at all on days with no sales**. Report a **true 7-day calendar rolling sum** for **every** day between the first and last sale, including the days that are missing from the table.

Tables: `sales_with_gaps(sale_date, sales)`

**Idea:** Build the missing dates with a recursive CTE, then window over 7 rows.

**Trap:** Without the calendar, 7 rows can span far more than 7 days.

```sql
WITH RECURSIVE missing_sales_date AS (
    SELECT MIN(sale_date) AS sales_date
    FROM sales_with_gaps

    UNION ALL

    SELECT (sales_date + INTERVAL '1 day')::date
    FROM missing_sales_date
    WHERE sales_date < (SELECT MAX(sale_date) FROM sales_with_gaps)
)
SELECT m.sales_date,
       COALESCE(s.sales, 0) AS sales,
       SUM(COALESCE(s.sales, 0)) OVER (
           ORDER BY m.sales_date
           RANGE BETWEEN INTERVAL '6 day' PRECEDING AND CURRENT ROW
       ) AS rolling_sales
FROM missing_sales_date m
LEFT JOIN sales_with_gaps s
    ON m.sales_date = s.sale_date;
```

**MySQL:** `DATE_ADD(sales_date, INTERVAL 1 DAY)` in the calendar step.

## Bank 10: Gaps, islands and streaks

### B162. Find customers who made purchases on consecutive days.

`100-Q8` `IQ-6-Q1`

**Idea:** For every order, look at the same customer's next order date with `LEAD()`. If the gap is exactly 1 day, the customer bought on consecutive days. Group at the end so each customer appears once.

**Trap:** Two orders on the same day must not break the test.

```sql
WITH customer_orders AS (
    SELECT c.customer_id, c.customer_name, o.order_date
    FROM customers c
    JOIN orders o
        ON c.customer_id = o.customer_id
)
SELECT customer_id, customer_name
FROM (
    SELECT *,
           LEAD(order_date) OVER (PARTITION BY customer_id ORDER BY order_date) AS next_order_date
    FROM customer_orders
) t
WHERE next_order_date - order_date = 1
GROUP BY customer_id, customer_name
ORDER BY customer_id;
```

**From MySQL:** DATEDIFF(next_order_date, order_date) becomes next_order_date - order_date.

### B163. Find the longest streak of consecutive purchase days for each customer who has ordered.

`100-Q39`

**Idea:** Take distinct order dates per customer, number them with `ROW_NUMBER()`, and subtract that number (in days) from the date. Dates in an unbroken run all get the same anchor date. Count rows per anchor and take the longest run per customer.

**Trap:** Remove duplicate dates before numbering.

```sql
WITH customer_orders AS (
    SELECT c.customer_id, c.customer_name, o.order_date
    FROM customers c
    JOIN orders o
        ON c.customer_id = o.customer_id
),
customer_unique AS (
    SELECT DISTINCT customer_id, customer_name, order_date
    FROM customer_orders
),
customer_ranked AS (
    SELECT *,
           ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date) AS ranking
    FROM customer_unique
),
streak_groups AS (
    SELECT *,
           order_date - ranking::INT AS date_group
    FROM customer_ranked
),
customer_streaks AS (
    SELECT customer_id, customer_name, COUNT(*) AS longest_streak
    FROM streak_groups
    GROUP BY customer_id, customer_name, date_group
),
customer_longest_streak AS (
    SELECT customer_id, customer_name, MAX(longest_streak) AS longest_streak_days
    FROM customer_streaks
    GROUP BY customer_id, customer_name
)
SELECT customer_name, longest_streak_days
FROM customer_longest_streak
ORDER BY longest_streak_days DESC, customer_name;
```

**From MySQL:** DATE_SUB(order_date, INTERVAL ranking DAY) becomes order_date - ranking::INT (date minus integer).

### B164. Find customers who placed orders in at least 3 consecutive calendar months.

`100-Q64`

**Idea:** Reduce orders to distinct months per customer, number them, and subtract that number in months from the month start. Consecutive months share the same anchor. The longest run per customer must be 3 or more.

**Trap:** Consecutive months need a year-aware month number.

```sql
WITH order_monthly AS (
    SELECT DISTINCT customer_id,
           (EXTRACT(YEAR FROM order_date) * 12 + EXTRACT(MONTH FROM order_date))::int AS month_no
    FROM orders
),
grouped AS (
    SELECT customer_id, month_no,
           month_no - ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY month_no) AS grp
    FROM order_monthly
),
streaks AS (
    SELECT customer_id, grp, COUNT(*) AS streak_len
    FROM grouped
    GROUP BY customer_id, grp
)
SELECT s.customer_id, c.customer_name, MAX(s.streak_len) AS longest_month_streak
FROM streaks s
JOIN customers c ON c.customer_id = s.customer_id
GROUP BY s.customer_id, c.customer_name
HAVING MAX(s.streak_len) >= 3
ORDER BY s.customer_id;
```

### B165. Find missing numbers in the sequence of order IDs.

`100-Q82` `IQ-6-Q3` `TCS-Q7`

**Idea:** Generate every number from `MIN(order_id)` to `MAX(order_id)` with a recursive CTE, then anti-join to `orders`.

**Trap:** A recursive CTE or `generate_series`, then anti-join.

```sql
WITH RECURSIVE missing_orders_ids AS (
    SELECT MIN(order_id) AS order_id
    FROM orders

    UNION ALL

    SELECT order_id + 1
    FROM missing_orders_ids
    WHERE order_id < (SELECT MAX(order_id) FROM orders)
)
SELECT m.order_id AS missing_order_id
FROM missing_orders_ids m
LEFT JOIN orders o ON m.order_id = o.order_id
WHERE o.order_id IS NULL
ORDER BY m.order_id;
```

For a fixed range such as 1 to 100, anti-join against `generate_series(1, 100)`.

### B166. Find the longest period during which each product remained continuously in stock.

`100-Q91`

**Idea:** Keep only in-stock days, number them per product, subtract the number from the date to group consecutive days, then keep the longest run per product.

**Trap:** Group consecutive in-stock days, then take the longest.

```sql
WITH product_ranked AS (
    SELECT *,
           ROW_NUMBER() OVER (PARTITION BY product_id ORDER BY stock_date) AS ranking
    FROM product_stock
    WHERE in_stock <> 0
),
product_streak_group AS (
    SELECT *,
           stock_date - ranking::int AS streak_group
    FROM product_ranked
),
streak_groups AS (
    SELECT product_id, COUNT(*) AS days_in_stock, MIN(stock_date) AS start_date,
           MAX(stock_date) AS end_date
    FROM product_streak_group
    GROUP BY product_id, streak_group
),
longest_streak_groups AS (
    SELECT p.product_id, p.product_name, s.start_date, s.end_date, s.days_in_stock,
           DENSE_RANK() OVER (PARTITION BY p.product_id ORDER BY s.days_in_stock DESC) AS ranking
    FROM streak_groups s
    JOIN products p ON p.product_id = s.product_id
)
SELECT product_name, start_date, end_date, days_in_stock
FROM longest_streak_groups
WHERE ranking = 1
ORDER BY days_in_stock;
```

**From MySQL:** DATE_SUB(stock_date, INTERVAL ranking DAY) becomes stock_date - ranking::int, and the helper ranking column is dropped from the final SELECT.

### B167. Riders With a Trip Every Day for the Last 10 Days

`DEL-Q5`

Identify riders who have taken at least one trip **every day** for the last 10 days.

1. Assume today is `2024-03-10`, so the window is `2024-03-01` to `2024-03-10` (both included). Use this fixed date instead of `CURRENT_DATE` so the result does not change with the day you run it.
2. Several trips on the same day count as one day.
3. Trips outside the window do not count.

Tables: `trips(trip_id, rider_id, trip_date)`

**Idea:** Ten-day window; distinct dates must equal 10.

**Trap:** Count distinct **dates**, not trips.

```sql
SELECT rider_id
FROM trips
WHERE trip_date BETWEEN DATE '2024-03-10' - 9 AND DATE '2024-03-10'
GROUP BY rider_id
HAVING COUNT(DISTINCT trip_date) = 10
ORDER BY rider_id;
```

**MySQL:** `DATE_SUB(d, INTERVAL n DAY)` for date arithmetic.

### B168. Length of the Longest Sequence of Consecutive Numbers

`DEL-Q9`

Find the length of the longest sequence of consecutive numbers in the table.

1. The table is not sorted.
2. Duplicates exist (2 appears twice) and must not break or lengthen a sequence.

Sequences in the data: 1-4 (length 4), 100-104 (length 5), 50-51 (length 2), 10 and 200 (length 1).

Tables: `numbers(num)`

**Idea:** Distinct values minus `ROW_NUMBER` is constant inside a run.

**Trap:** Remove duplicates first.

```sql
WITH distinct_nums AS (
    SELECT DISTINCT num
    FROM numbers
),
islands AS (
    SELECT num,
           num - ROW_NUMBER() OVER (ORDER BY num) AS grp
    FROM distinct_nums
),
streaks AS (
    SELECT grp, COUNT(*) AS streak_length
    FROM islands
    GROUP BY grp
)
SELECT MAX(streak_length) AS longest_streak
FROM streaks;
```

### B169. Start and End Dates of Consecutive Runs of the Same Event

`DEL-Q10`

The table has one row per day, inserted out of order. Group consecutive days with the same `event_type` into one run and return its start date, end date and number of days.

1. A new run starts whenever `event_type` changes from the previous day.
2. The same `event_type` can appear in several separate runs.
3. Order by `start_date`.

Tables: `system_events(event_date, event_type)`

**Idea:** Difference of two row numbers identifies each run.

**Trap:** Group by the event type **and** that difference.

```sql
WITH numbered AS (
    SELECT event_date, event_type,
           ROW_NUMBER() OVER (ORDER BY event_date)
         - ROW_NUMBER() OVER (PARTITION BY event_type ORDER BY event_date) AS grp
    FROM system_events
)
SELECT event_type,
       MIN(event_date) AS start_date,
       MAX(event_date) AS end_date,
       COUNT(*)        AS total_days
FROM numbered
GROUP BY event_type, grp
ORDER BY start_date;
```

### B170. Collapse consecutive check-ins into streaks

`IQ-4-Q4`

A gym logs each member's visit dates. Collapse each run of **consecutive** calendar days into a single streak row: `streak_start`, `streak_end`, and `streak_length`. A one-day visit is a streak of length 1.

Tables: `member_checkins(member_id, visit_date)`

**Idea:** Date minus row number is constant within a streak.

**Trap:** Remove duplicate dates first, or two visits on one day split the streak.

```sql
WITH ranking AS (
  SELECT member_id, visit_date,
    ROW_NUMBER() OVER (PARTITION BY member_id ORDER BY visit_date) AS rn
  FROM (SELECT DISTINCT member_id, visit_date FROM member_checkins) d
),
grouped AS (
  SELECT member_id, visit_date,
    visit_date - rn::int AS grp
  FROM ranking
)
SELECT member_id,
  MIN(visit_date) AS streak_start,
  MAX(visit_date) AS streak_end,
  COUNT(*)        AS streak_length
FROM grouped
GROUP BY member_id, grp
ORDER BY member_id, streak_start;
```

**MySQL:** `DATE_SUB(d, INTERVAL n DAY)` for date arithmetic.

### B171. Longest win streak per player

`IQ-5-Q2`

For each player, find the length of their longest run of consecutive wins (matches ordered by match number).

Tables: `matches(player, match_no, result)`

**Idea:** Number each player's matches, and number them again per result. Inside a run both numbers rise together, so their difference labels the run.

**Trap:** `match_no - ROW_NUMBER()` over wins only breaks if a player's match numbers have gaps.

```sql
WITH numbered AS (
  SELECT player, result,
    ROW_NUMBER() OVER (PARTITION BY player ORDER BY match_no)
      - ROW_NUMBER() OVER (PARTITION BY player, result ORDER BY match_no) AS grp
  FROM matches
),
streaks AS (
  SELECT player, grp, COUNT(*) AS len
  FROM numbered
  WHERE result = 'W'
  GROUP BY player, grp
)
SELECT player, MAX(len) AS longest_win_streak
FROM streaks
GROUP BY player
ORDER BY player;
```

## Bank 11: Median, percentiles, Pareto and cohorts

### B172. Find the median salary of employees in each department.

`100-Q22` `IQ-4-Q3`

**Idea:** Number rows by salary inside each department and count the rows. The median is the middle row (odd count) or the average of the two middle rows (even count). `FLOOR((n+1)/2)` and `FLOOR((n+2)/2)` give both middle positions, and they are the same position when `n` is odd.

**Trap:** Partition both the numbering and the count by department.

```sql
WITH employee_department AS (
    SELECT d.dept_id, d.dept_name, e.salary
    FROM employees e
    JOIN departments d
        ON e.dept_id = d.dept_id
),
ranked_employees AS (
    SELECT *,
           ROW_NUMBER() OVER (PARTITION BY dept_id ORDER BY salary) AS ranking,
           COUNT(*) OVER (PARTITION BY dept_id) AS total
    FROM employee_department
)
SELECT dept_name, ROUND(AVG(salary), 2) AS median_salary
FROM ranked_employees
WHERE ranking IN (
    (total + 1) / 2,
    (total + 2) / 2
)
GROUP BY dept_id, dept_name
ORDER BY dept_name;
```

**From MySQL:** FLOOR((total + 1) / 2) becomes (total + 1) / 2, since integer division already floors. `PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY salary)` does this in one step on PostgreSQL; MySQL has no equivalent.

### B173. Find employees whose salary falls within the top 10% of company salaries (NTILE(10) by salary DESC, bucket 1).

`100-Q68`

**Idea:** `NTILE(10)` splits 30 rows into 10 buckets of 3. Bucket 1 is the top 10%.

**Trap:** `NTILE` splits by row count, so ties can straddle buckets.

```sql
SELECT emp_name, salary
FROM (
    SELECT *,
           NTILE(10) OVER (ORDER BY salary DESC) AS bucket
    FROM employees
) t
WHERE bucket = 1
ORDER BY salary DESC;
```

### B174. Find the products responsible for 80% of total revenue (Pareto): sort products by revenue DESC and keep products until the cumulative share reaches 80% (include the product that crosses 80%).

`100-Q76`

**Idea:** Sort products by revenue, compute the running revenue and the total. Keep a product if the running total *before* it is still under 80%. That includes the product that crosses 80%.

**Trap:** Include the product that crosses 80%.

```sql
WITH product_revenue AS (
    SELECT p.product_name, SUM(oi.quantity * oi.unit_price) AS revenue
    FROM order_items oi
    JOIN products p ON p.product_id = oi.product_id
    GROUP BY p.product_id, p.product_name
),
running AS (
    SELECT product_name, revenue,
           SUM(revenue) OVER (ORDER BY revenue DESC, product_name
                              ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_rev,
           SUM(revenue) OVER () AS total_rev
    FROM product_revenue
)
SELECT product_name, revenue,
       ROUND(running_rev / total_rev * 100, 2) AS cumulative_pct
FROM running
WHERE running_rev - revenue < 0.80 * total_rev
ORDER BY revenue DESC;
```

### B175. For each month of 2024 (Jan to Nov), find the percentage of that month's customers who purchased again in the following month.

`100-Q81`

**Idea:** Build a list of distinct (customer, month). Self-join each month to the same customer's next month. Active = customers in the month, returned = those found in month + 1.

**Trap:** The last month has no following month.

```sql
WITH active AS (
    SELECT DISTINCT customer_id,
           DATE_TRUNC('month', order_date)::date AS month_start
    FROM orders
    WHERE order_date >= '2024-01-01' AND order_date < '2025-01-01'   -- keep December: it is the "next month" for November
)
SELECT TO_CHAR(a.month_start, 'YYYY-MM') AS month,
       COUNT(*)              AS active_customers,
       COUNT(n.customer_id)  AS returned_next_month,
       ROUND(COUNT(n.customer_id)::numeric / COUNT(*) * 100, 2) AS retention_pct
FROM active a
LEFT JOIN active n
       ON n.customer_id = a.customer_id
      AND n.month_start = (a.month_start + INTERVAL '1 month')::date
WHERE a.month_start < '2024-12-01'
GROUP BY a.month_start
ORDER BY a.month_start;
```

**From MySQL:** DATE_FORMAT(d,'%Y-%m-01') becomes DATE_TRUNC('month', d)::date, DATE_ADD(.., INTERVAL 1 MONTH) becomes + INTERVAL '1 month' cast to date, and the count ratio is cast to NUMERIC.

### B176. Find the number of customers acquired (signup_date) in each month and how many of them made their first purchase within 30 days of signing up.

`100-Q98`

**Idea:** Find each customer's first order date, `LEFT JOIN` it to customers so non-buyers stay, group by signup month and count. Converted within 30 days means 0 to 30 days from signup to first order. Non-buyers have `NULL` and count as 0.

**Trap:** The 30-day window starts at signup.

```sql
WITH first_order AS (
    SELECT customer_id, MIN(order_date) AS first_order_date
    FROM orders
    GROUP BY customer_id
)
SELECT TO_CHAR(c.signup_date, 'YYYY-MM') AS signup_month,
       COUNT(*) AS customers_acquired,
       SUM(CASE WHEN f.first_order_date - c.signup_date BETWEEN 0 AND 30
                THEN 1 ELSE 0 END) AS first_purchase_within_30d
FROM customers c
LEFT JOIN first_order f ON f.customer_id = c.customer_id
GROUP BY TO_CHAR(c.signup_date, 'YYYY-MM')
ORDER BY signup_month;
```

**From MySQL:** DATE_FORMAT becomes TO_CHAR(d,'YYYY-MM') and DATEDIFF becomes date subtraction.

### B177. Perform cohort retention analysis: cohort = month of first purchase (2024-01 to 2024-09 cohorts). Show cohort size and the % of the cohort that purchased in month 0, 1, 2 and 3 after the first purchase.

`100-Q99`

**Idea:** 1) Reduce orders to distinct (customer, month). 2) The cohort is each customer's first month. 3) Count months between cohort and order month (0 = first month). 4) For each cohort, count distinct customers active at months 0 to 3 and divide by the cohort size. Month 0 is always 100%.

**Trap:** Divide each month's actives by the cohort size.

```sql
WITH customer_months AS (
    SELECT DISTINCT customer_id,
           DATE_TRUNC('month', order_date)::date AS order_month
    FROM orders
),
cohorts AS (
    SELECT customer_id, MIN(order_month) AS cohort_month
    FROM customer_months
    GROUP BY customer_id
),
activity AS (
    SELECT co.cohort_month, co.customer_id,
           (EXTRACT(YEAR FROM AGE(cm.order_month, co.cohort_month)) * 12
            + EXTRACT(MONTH FROM AGE(cm.order_month, co.cohort_month)))::int AS month_number
    FROM cohorts co
    JOIN customer_months cm ON cm.customer_id = co.customer_id
)
SELECT TO_CHAR(cohort_month, 'YYYY-MM') AS cohort_month,
       COUNT(DISTINCT customer_id) AS cohort_size,
       ROUND(COUNT(DISTINCT CASE WHEN month_number = 0 THEN customer_id END) * 100.0 / COUNT(DISTINCT customer_id), 2) AS month_0_pct,
       ROUND(COUNT(DISTINCT CASE WHEN month_number = 1 THEN customer_id END) * 100.0 / COUNT(DISTINCT customer_id), 2) AS month_1_pct,
       ROUND(COUNT(DISTINCT CASE WHEN month_number = 2 THEN customer_id END) * 100.0 / COUNT(DISTINCT customer_id), 2) AS month_2_pct,
       ROUND(COUNT(DISTINCT CASE WHEN month_number = 3 THEN customer_id END) * 100.0 / COUNT(DISTINCT customer_id), 2) AS month_3_pct
FROM activity
WHERE cohort_month BETWEEN '2024-01-01' AND '2024-09-01'
GROUP BY activity.cohort_month
ORDER BY activity.cohort_month;
```

**From MySQL:** DATE_FORMAT(d,'%Y-%m-01') becomes DATE_TRUNC('month', d)::date, TIMESTAMPDIFF(MONTH, ..) becomes years*12 + months from AGE(), and * 100 becomes * 100.0 to avoid integer division.

### B178. Median salary of all employees

`IQ-4-Q2`

Find the **median** salary across all employees. Handle both odd and even total counts (even → average of the two middle values). MySQL has no built-in `MEDIAN()`.

Tables: `emp2(name, dept, salary)`

**Idea:** Number the rows; average the middle one or two.

**Trap:** `FLOOR` handles both odd and even counts.

```sql
SELECT AVG(salary) AS median_salary
FROM (
  SELECT salary,
    ROW_NUMBER() OVER (ORDER BY salary) AS ranking,
    COUNT(*)     OVER ()                AS total
  FROM emp2
) t
WHERE ranking IN (FLOOR((total + 1) / 2),
                  FLOOR((total + 2) / 2));
```

## Bank 12: Pivot, unpivot and set operations

### B179. Find the number of orders by status (Pending, Completed, Cancelled) for each month.

`100-Q65`

**Idea:** One row per month, one column per status, each built with `SUM(CASE WHEN status = ... THEN 1 ELSE 0 END)`.

**Trap:** A `CASE` or `FILTER` per status.

```sql
SELECT TO_CHAR(order_date, 'YYYY-MM') AS month,
       SUM(CASE WHEN status = 'Pending'   THEN 1 ELSE 0 END) AS pending,
       SUM(CASE WHEN status = 'Completed' THEN 1 ELSE 0 END) AS completed,
       SUM(CASE WHEN status = 'Cancelled' THEN 1 ELSE 0 END) AS cancelled
FROM orders
GROUP BY TO_CHAR(order_date, 'YYYY-MM')
ORDER BY month;
```

**From MySQL:** DATE_FORMAT(order_date, '%Y-%m') becomes TO_CHAR(order_date, 'YYYY-MM').

### B180. Count Salary Categories

`LC-4.6`

Count accounts in each salary category — **Low Salary** (`< 20000`), **Average Salary** (`20000`–`50000` inclusive), **High Salary** (`> 50000`). **Every category must appear, even with a count of zero.**

Tables: `Accounts(account_id, income)`

**Idea:** One `SELECT` per category joined with `UNION ALL`.

**Trap:** `GROUP BY` on a `CASE` would omit empty categories.

```sql
SELECT 'Low Salary' AS category, COUNT(*) FILTER (WHERE income < 20000) AS accounts_count FROM Accounts
UNION ALL
SELECT 'Average Salary', COUNT(*) FILTER (WHERE income BETWEEN 20000 AND 50000) FROM Accounts
UNION ALL
SELECT 'High Salary', COUNT(*) FILTER (WHERE income > 50000) FROM Accounts;
```

### B181. Movie Rating

`LC-4.9`

Report two things in one result set:

1. The **user who rated the most movies** — ties broken by lexicographically smaller name.
2. The **movie with the highest average rating in February 2020** — ties broken by lexicographically smaller title.

Tables: `Movies(movie_id, title)` · `Users(user_id, name)` · `MovieRating(movie_id, user_id, rating, created_at)`

**Idea:** Two top-1 queries glued with `UNION ALL`.

**Trap:** Each needs its own parentheses, `ORDER BY` and `LIMIT`; `UNION` would merge equal names.

```sql
(SELECT u.name AS results
 FROM Users u
 JOIN MovieRating m
     ON u.user_id = m.user_id
 GROUP BY u.user_id, u.name
 ORDER BY COUNT(*) DESC, u.name ASC
 LIMIT 1)

UNION ALL

(SELECT m.title
 FROM Movies m
 JOIN MovieRating mr
     ON m.movie_id = mr.movie_id
 WHERE created_at >= '2020-02-01'
   AND created_at <  '2020-03-01'
 GROUP BY m.movie_id, m.title
 ORDER BY AVG(mr.rating) DESC, m.title ASC
 LIMIT 1);
```

### B182. Friend Requests II: Who Has the Most Friends

`LC-5.1`

Find the person with the **most friends**, and how many they have. Friendship is mutual: an accepted request makes both people friends.

Tables: `RequestAccepted(requester_id, accepter_id, accept_date)`

**Idea:** Stack requester and accepter ids, then count.

**Trap:** `UNION ALL`, not `UNION`, or friendships are lost.

```sql
WITH all_freinds AS (
    SELECT requester_id AS id
    FROM RequestAccepted

    UNION ALL

    SELECT accepter_id AS id
    FROM RequestAccepted
)
SELECT id,
       COUNT(*) AS num
FROM all_freinds
GROUP BY id
ORDER BY COUNT(*) DESC
LIMIT 1;
```

### B183. PIVOT and UNPIVOT

`ACC-Q5`

Turn `quarterly_revenue` into one row per region with a column per quarter plus a total (**pivot**: rows to columns). Then turn that wide result back into one row per region per quarter (**unpivot**: columns to rows).

Tables: `quarterly_revenue(row_id, region, quarter, revenue)`

**Idea:** Pivot with one `SUM(CASE ...)` per column; unpivot with `UNION ALL` or `VALUES`.

**Trap:** Columns must be listed by hand.

```sql
SELECT region,
       SUM(CASE WHEN quarter = 'Q1' THEN revenue END) AS q1,
       SUM(CASE WHEN quarter = 'Q2' THEN revenue END) AS q2,
       SUM(CASE WHEN quarter = 'Q3' THEN revenue END) AS q3,
       SUM(CASE WHEN quarter = 'Q4' THEN revenue END) AS q4,
       SUM(revenue)                                   AS total
FROM quarterly_revenue
GROUP BY region
ORDER BY total DESC;
```

Unpivot the wide result again:

```sql
WITH wide AS (
    SELECT region,
           SUM(revenue) FILTER (WHERE quarter = 'Q1') AS q1,
           SUM(revenue) FILTER (WHERE quarter = 'Q2') AS q2,
           SUM(revenue) FILTER (WHERE quarter = 'Q3') AS q3,
           SUM(revenue) FILTER (WHERE quarter = 'Q4') AS q4
    FROM quarterly_revenue
    GROUP BY region
)
SELECT w.region, v.quarter, v.revenue
FROM wide w
CROSS JOIN LATERAL (VALUES ('Q1', w.q1), ('Q2', w.q2), ('Q3', w.q3), ('Q4', w.q4)) AS v(quarter, revenue)
WHERE v.revenue IS NOT NULL
ORDER BY w.region, v.quarter;
```

### B184. Likes, comments & shares per post

`IQ-2-Q5`

Find the number of likes, comments, and shares for each post.

Tables: `posts(post_id, user_id, post_date)` · `engagements(engagement_id, post_id, engagement_type)`

**Idea:** Conditional aggregation: one column per engagement type.

**Trap:** Start from posts with a left join so posts with none still show.

```sql
SELECT
    p.post_id,
    SUM(CASE WHEN e.engagement_type = 'LIKE'    THEN 1 ELSE 0 END) AS likes,
    SUM(CASE WHEN e.engagement_type = 'COMMENT' THEN 1 ELSE 0 END) AS comments,
    SUM(CASE WHEN e.engagement_type = 'SHARE'   THEN 1 ELSE 0 END) AS shares
FROM posts p
LEFT JOIN engagements e
    ON p.post_id = e.post_id
GROUP BY p.post_id;
```

### B185. Matches played & winning % per team

`IQ-4-Q5`

Each row of `cricket_matches` records `team1`, `team2`, and the `winner`. For **every** team, report matches played, matches won, and winning percentage — remembering that a team can appear in *either* column.

Tables: `cricket_matches(team1, team2, winner)`

**Idea:** Stack both team columns, then count wins.

**Trap:** A match appears once for each side.

```sql
WITH all_matches AS (
  SELECT team1 AS team, winner FROM cricket_matches
  UNION ALL
  SELECT team2 AS team, winner FROM cricket_matches
)
SELECT team,
  COUNT(*) AS matches_played,
  SUM(CASE WHEN team = winner THEN 1 ELSE 0 END) AS matches_won,
  ROUND(
    SUM(CASE WHEN team = winner THEN 1 ELSE 0 END) * 100.0 / COUNT(*),
    2
  ) AS winning_percentage
FROM all_matches
GROUP BY team
ORDER BY matches_played DESC, team;
```

**MySQL:** `/` returns a decimal even for integers, so no cast is needed.

### B186. Monthly sales pivot

`IQ-5-Q3`

Pivot the long sales table so each product is one row with a column per month (`jan`, `feb`, `mar`); months with no sales show `0`.

Tables: `monthly_sales(product, sale_month, amount)`

**Idea:** One `SUM(CASE ...)` per month.

**Trap:** Use `ELSE 0` so empty months show 0.

```sql
SELECT product,
  SUM(CASE WHEN sale_month = 'Jan' THEN amount ELSE 0 END) AS jan,
  SUM(CASE WHEN sale_month = 'Feb' THEN amount ELSE 0 END) AS feb,
  SUM(CASE WHEN sale_month = 'Mar' THEN amount ELSE 0 END) AS mar
FROM monthly_sales
GROUP BY product
ORDER BY product;
```

### B187. Student marks unpivot

`IQ-5-Q4`

The reverse of a pivot — turn a wide marks table (one column per subject) into tall `(student, subject, marks)` rows.

Tables: `student_marks(student, math, science, english)`

**Idea:** `CROSS JOIN LATERAL (VALUES ...)` turns columns into rows.

**Trap:** Alphabetical order is not subject order; keep an order column.

```sql
SELECT s.student, v.subject, v.marks
FROM student_marks s
CROSS JOIN LATERAL (VALUES (1, 'Math', s.math), (2, 'Science', s.science),
                           (3, 'English', s.english)) AS v(ord, subject, marks)
ORDER BY s.student, v.ord;
```

**MySQL:** write `VALUES ROW(1, ...), ROW(2, ...)`. `ORDER BY FIELD(col, ...)` is another way to get a custom order.

## Bank 13: Changing data

### B188. Delete duplicate records from Users while keeping the latest record (max created_at) for each email address. Expected output = the Users table after the delete.

`100-Q31`

**Idea:** Delete a row if a newer row with the same email exists; `user_id` breaks ties. (`ROW_NUMBER` per email, deleting ranks above 1, also works.)

**Trap:** Decide which copy survives, and test in a transaction first.

```sql
DELETE FROM users u
USING users newer
WHERE newer.email = u.email
  AND (newer.created_at > u.created_at
       OR (newer.created_at = u.created_at AND newer.user_id > u.user_id));

SELECT * FROM users ORDER BY user_id;
```

**From MySQL:** DELETE alias FROM t JOIN t becomes DELETE FROM users u USING users newer WHERE .

### B189. Delete Duplicate Emails

`LC-5.6` `IQ-3-Q3`

**Delete** all duplicate emails, keeping only the one with the **smallest `id`**. This problem modifies the table rather than returning a result set.

Tables: `Person(id, email)`

**Idea:** Delete the larger id of every matching email pair.

**Trap:** Run it in a transaction and check the row count first.

```sql
DELETE FROM Person p1
USING Person p2
WHERE p1.email = p2.email AND p1.id > p2.id;
```

**MySQL:** `DELETE p1 FROM t p1 JOIN t p2 ON ...` instead of `DELETE ... USING`.

### B190. Find and Remove Duplicate Rows By email

`ACC-Q8`

Find emails that appear more than once in `customer_signups`, then delete the duplicates while **keeping the earliest signup** (lowest `signup_id`) for each email.

Tables: `customer_signups(signup_id, email, full_name, signup_date)`

**Idea:** Normalise with `LOWER(TRIM())` before looking for duplicates.

**Trap:** Raw text hides duplicates that differ in case or spaces.

```sql
SELECT LOWER(TRIM(email)) AS clean_email,
       COUNT(*)           AS cnt
FROM customer_signups
WHERE email IS NOT NULL
GROUP BY LOWER(TRIM(email))
HAVING COUNT(*) > 1
ORDER BY clean_email;

DELETE FROM customer_signups c
USING customer_signups k
WHERE LOWER(TRIM(c.email)) = LOWER(TRIM(k.email))
  AND c.signup_id > k.signup_id;
```

### B191. Clone a Table

`TCS-Q5`

- (a) Create `employees_backup` with the same structure **and data** as `employees`.
- (b) Create `employees_empty` with the same structure but **no data**.

Tables: `employees(emp_id, emp_name, department, salary)`

**Idea:** `LIKE ... INCLUDING ALL` copies structure; `INSERT ... SELECT` copies data.

**Trap:** `CREATE TABLE AS` loses keys and indexes. With `SERIAL`, the copy still shares the original sequence.

```sql
CREATE TABLE employees_backup (LIKE employees INCLUDING ALL);
INSERT INTO employees_backup SELECT * FROM employees;
CREATE TABLE employees_empty (LIKE employees INCLUDING ALL);
```

**MySQL:** `CREATE TABLE new LIKE old`.

## Bank 14: Theory questions

### B192. RANK vs DENSE_RANK vs ROW_NUMBER

`ACC-Q2`

Explain the difference between `ROW_NUMBER()`, `RANK()` and `DENSE_RANK()`, and show all three on the same data.

Tables: `consultant_scores(consultant_id, consultant, utilisation_pct)`

**Idea:** `ROW_NUMBER` 1,2,3 · `RANK` 1,1,3 · `DENSE_RANK` 1,1,2.

**Trap:** Add a tie-breaker to `ROW_NUMBER` or its order is arbitrary.

```sql
SELECT consultant,
       utilisation_pct,
       ROW_NUMBER() OVER (ORDER BY utilisation_pct DESC, consultant_id) AS row_num,
       RANK()       OVER (ORDER BY utilisation_pct DESC)                AS rnk,
       DENSE_RANK() OVER (ORDER BY utilisation_pct DESC)                AS dense_rnk
FROM consultant_scores
WHERE utilisation_pct IS NOT NULL;
```

### B193. Difference Between WHERE VS HAVING

`ACC-Q11`

What is the difference between `WHERE` and `HAVING`? Show an example of each.

Tables: `employees(emp_id, emp_name, department)`

**Idea:** `WHERE` filters rows before grouping; `HAVING` filters groups after.

**Trap:** Aggregates are not allowed in `WHERE`.

```sql
-- WHERE filters rows
SELECT emp_id, emp_name, department
FROM employees
WHERE department = 'Sales';

-- HAVING filters groups
SELECT department, COUNT(*) AS total_count
FROM employees
WHERE department IS NOT NULL
GROUP BY department
HAVING COUNT(*) < 3;
```

### B194. Difference Between DELETE, TRUNCATE AND DROP

`ACC-Q13` `IQ-6-Q6`

What is the difference between `DELETE`, `TRUNCATE` and `DROP`?

Tables: `employees_demo(emp_id, emp_name, department)`

**Idea:** `DELETE` is row by row and filterable; `TRUNCATE` empties the table; `DROP` removes it.

**Trap:** `DELETE` without `WHERE` removes every row.

```sql
DELETE FROM employees_demo WHERE department = 'Sales';   -- chosen rows
TRUNCATE TABLE employees_demo RESTART IDENTITY;           -- all rows, ids restart
DROP TABLE employees_demo;                                -- the table itself
```

`DELETE` removes chosen rows, `TRUNCATE` removes all rows fast, `DROP` removes the table. PostgreSQL can roll all three back; MySQL commits `TRUNCATE` and `DROP` immediately.

### B195. Difference Between INNER JOIN VS LEFT JOIN

`ACC-Q14`

What is the difference between `INNER JOIN` and `LEFT JOIN`? Show both on departments and employees.

Tables: `dept_master(dept_id, dept_name)` · `emp_master(emp_id, emp_name, dept_id)`

**Idea:** Inner join keeps matches; left join keeps every left row.

**Trap:** A `WHERE` on the right table turns a left join into an inner join.

```sql
-- INNER JOIN: only departments that have employees
SELECT d.dept_id, d.dept_name, e.emp_id, e.emp_name
FROM dept_master d
JOIN emp_master e
  ON d.dept_id = e.dept_id
ORDER BY d.dept_id, e.emp_id;

-- LEFT JOIN: every department, with or without employees
SELECT d.dept_id, d.dept_name, e.emp_id, e.emp_name
FROM dept_master d
LEFT JOIN emp_master e
       ON d.dept_id = e.dept_id
ORDER BY d.dept_id, e.emp_id;
```

### B196. UNION vs UNION ALL

`DEL-Q4`

Combine customer names from `online_customers` and `store_customers`, first with `UNION`, then with `UNION ALL`. Explain the difference in row counts, how `NULL` is treated, and which is faster on large tables. `'Riya'` appears twice in `online_customers`, so duplicates exist inside a single table too, and both tables have one `NULL` name. Order both results by `customer_name`.

Tables: `online_customers(customer_id, customer_name)` · `store_customers(customer_id, customer_name)`

**Idea:** `UNION` removes duplicates; `UNION ALL` keeps them.

**Trap:** `ORDER BY` applies once, to the combined result.

```sql
-- UNION: duplicates removed
SELECT customer_name FROM online_customers
UNION
SELECT customer_name FROM store_customers
ORDER BY customer_name;

-- UNION ALL: every row kept
SELECT customer_name FROM online_customers
UNION ALL
SELECT customer_name FROM store_customers
ORDER BY customer_name;
```

### B197. Why can't we use `SELECT *` with `GROUP BY`?

`IQ-6-Q5`

Why does `SELECT * FROM employees GROUP BY dept` fail, and what's the correct way to write it?

Tables: `employees(dept, employee, salary)`

**Idea:** Every selected column must be grouped or aggregated. (PostgreSQL also accepts other columns of a table whose primary key is grouped.)

**Trap:** `SELECT *` with `GROUP BY` leaves columns with no single value.

```sql
SELECT dept, COUNT(*) AS total_count
FROM employees
GROUP BY dept
ORDER BY dept;
```

### B198. `IFNULL` vs `COALESCE`

`IQ-6-Q7`

Explain the difference between `IFNULL()` and `COALESCE()`, and use each to supply a default bonus.

Tables: `employee_bonus(id, name, bonus, incentive)`

**Idea:** `COALESCE` is standard and takes any number of arguments; `IFNULL` takes exactly two and is not standard SQL (MySQL and SQLite have it).

**Trap:** PostgreSQL has no `IFNULL`.

```sql
SELECT bonus, COALESCE(bonus, 10000) AS bonuses
FROM employee_bonus
ORDER BY id;

SELECT bonus, incentive, COALESCE(bonus, incentive, 10000) AS bonuses
FROM employee_bonus
ORDER BY id;
```

**MySQL:** `IFNULL` works.

### B199. How would you speed up a slow query?

`ACC-Q6`

1. Read the plan first (`EXPLAIN ANALYZE`), and measure again after each change.
2. Index the columns used in `WHERE`, `JOIN` and `ORDER BY`.
3. Select only the columns you need, and filter as early as possible.
4. Do not wrap an indexed column in a function: use `order_date >= '2025-01-01' AND order_date < '2026-01-01'`, not `EXTRACT(YEAR FROM order_date) = 2025`.
5. Prefer `NOT EXISTS` to `NOT IN` (NULL safety matters more than speed).
6. Remember that every index slows `INSERT`, `UPDATE` and `DELETE`.

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [SQL course (Hindi)](https://www.youtube.com/@chaiaurcode) by Chai aur Code, [sql-cc course data](https://github.com/wajeshubham/sql-cc) by wajeshubham, and [Mysql-course (MIT licence)](https://github.com/vivekpandey76/Mysql-course) by Vivek Pandey, with corrections and additions.

</div>
