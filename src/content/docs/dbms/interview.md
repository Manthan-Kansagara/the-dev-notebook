---
title: "DBMS interview questions"
description: "DBMS interview questions: ER models, normal forms, transactions, locking and indexes."
sidebar: {"label":"Interview questions","order":2}
head: [{"tag":"style","content":"html:root{--hue:165}"}]
---

<nav class="doc-tabs" aria-label="DBMS documents" data-pagefind-ignore><a href="/dbms/handbook/">Handbook</a><a href="/dbms/interview/" aria-current="true">Interview</a><a href="/dbms/visual/">Visual guide</a><a href="/dbms/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>PostgreSQL 18, MySQL 8.4 and Oracle PL/SQL</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/DBMS_Interview_Answer_Guide.pdf">Interview questions PDF</a></p>

Questions with short spoken answers, real-life examples and traps.

Say each answer aloud before you read it.

## Part A: Foundations

### 1. What is a DBMS, and how is it different from a database?

**Say:** "A database is the organised collection of data. A DBMS is the software between the application and that data. It handles querying, concurrency, security and recovery, so the application does not have to."

**Real-life example:** in a food delivery app, the orders are the database and PostgreSQL is the DBMS. The app asks "show my last 5 orders" and the DBMS decides how to read the disk.

### 2. Why not just store data in files?

**Say:** "A file system only stores bytes. A DBMS adds querying, constraints, transactions, concurrency control, crash recovery and fine-grained security. For a small single-user config, a file is fine. For shared, changing, related data, I use a DBMS."

**Real-life example:** a ticket booking counter using a shared Excel file sells the same seat twice because two clerks saved at once. A DBMS locks the row, so the second booking fails.

### 3. Explain two-tier and three-tier architecture.

**Say:** "In 2-tier the client connects straight to the database. In 3-tier an application server holds the business logic and is the only thing allowed to reach the database. 3-tier gives security and scalability, which is why web apps use it."

**Real-life example:** React frontend → FastAPI backend → PostgreSQL is 3-tier. If the browser held the DB password, anyone could read it from DevTools and delete tables.

### 4. What is the difference between a schema and an instance?

**Say:** "Schema is the design and instance is the content at a point in time. Schema changes through DDL and is rare; the instance changes with every DML."

**Real-life example:** a blank admission form is the schema. The stack of filled forms today is the instance.

### 5. What are the three levels of abstraction?

**Say:** "There are three levels: external views, the conceptual schema and the internal schema. The goal is abstraction and data independence: many users share one copy of data while seeing different things."

**Real-life example:** in a college system a student sees their own marks, accounts sees fee status, and both come from the same tables. Neither knows which disk block holds the data.

### 6. What is data independence? Which kind is harder?

**Say:** "Physical independence means storage changes do not affect the logical schema. Logical independence means logical schema changes do not affect views or applications. Logical independence is harder, because applications depend on the structure; views help."

**Real-life example:** you add an index on `orders(customer_id)` and the order history page gets faster without a single code change. That is physical data independence.

### 7. What data models do you know, and how do you choose?

**Say:** "A data model defines how data, relationships and constraints are described. I default to relational for consistency and flexible querying, and pick a NoSQL model when the access pattern clearly needs it."

**Real-life example:** payments in relational tables, login sessions in Redis (key-value), "people you may know" in a graph database.

### 8. What are DDL, DML, DQL, DCL and TCL?

**Say:** "DDL defines structure, DML changes data, DQL reads it, DCL manages permissions and TCL controls transactions."

**Real-life example:** building shelves (DDL), putting books on them (DML), finding a book (DQL), deciding who may enter (DCL), and undoing a wrong shelving session (TCL).

### 9. What are Codd's rules?

**Say:** "Codd's rules describe what a fully relational DBMS should do. The ones I find most practical are: everything is stored in tables, any value is reachable by table, key and column, NULL is handled systematically, and constraints are enforced by the database. No product follows all of them completely."

**Real-life example:** rule 10 in action: even if a buggy script skips the app, a `CHECK (balance >= 0)` still blocks a negative balance.

## Part B: Keys and constraints

### 10. What are tuple, attribute, degree and cardinality?

**Say:** "A relation is a table, a tuple a row, an attribute a column. Degree counts columns and cardinality counts rows."

**Real-life example:** the student register: each line is a tuple, each heading an attribute. 60 students and 5 headings means cardinality 60, degree 5.

### 11. Super key and candidate key: what is the difference?

**Say:** "A super key uniquely identifies a row and may carry extra columns. A candidate key is a minimal super key. Every candidate key is a super key, not the other way round."

**Real-life example:** to find a citizen, "Aadhaar number" is enough (candidate key). "Aadhaar + name" also works but the name is extra (super key).

### 12. Primary key and unique key: what is the difference?

**Say:** "A primary key is the chosen candidate key: unique and not null, one per table. Unique keys also enforce uniqueness but allow NULLs and there can be several."

**Real-life example:** roll number is the primary key; email is unique too, but a student may not have one yet.

### 13. Would you use a natural key or a surrogate key?

**Say:** "I normally use a surrogate key as the primary key, because natural values can change, and add a unique constraint on the natural key so duplicates are still blocked."

**Real-life example:** a user changes their email. If email were the primary key, every table that references it would need updating. With `user_id`, nothing else changes.

### 14. What is a foreign key?

**Say:** "A foreign key links a child table to a key in the parent and enforces referential integrity: no orphan rows."

**Real-life example:** you cannot place an order for a customer who does not exist.

### 15. Which operations can break referential integrity?

**Say:** "Inserting into the parent and deleting from the child can never break it. Inserting or updating the child, and deleting or updating the parent key, can."

**Real-life example:** adding a new department is harmless. Deleting a department that still has employees is the problem.

### 16. What does ON DELETE CASCADE do, and when is it dangerous?

**Say:** "ON DELETE decides what happens to children: restrict, cascade or set null. Cascade is right for data that cannot exist alone, but it can remove far more than expected, so for business records I prefer restrict or soft delete."

**Real-life example:** deleting a post should delete its comments (cascade). Deleting a customer should not erase invoices (restrict).

### 17. Which integrity constraints do you know?

**Say:** "Domain constraints limit values, entity integrity says the primary key is not null, referential integrity governs foreign keys and key constraints enforce uniqueness. I put rules in the database because every writer must obey them, not only my application."

**Real-life example:** two API requests register the same email at the same moment. An "if exists" check in code lets both through; a `UNIQUE` constraint rejects one.

## Part C: ER model

### 18. What is an ER model used for?

**Say:** "The ER model is the conceptual design step. I identify entities, attributes, relationships and cardinalities, then map them to tables."

**Real-life example:** for a library: entities Book and Member, relationship Borrows with attributes issue date and due date.

### 19. What types of attributes are there?

**Say:** "Attributes can be simple or composite, single or multivalued, stored or derived. A multivalued attribute gets its own table, and I don't store derived values unless computing them is expensive."

**Real-life example:** on a profile page you store date of birth, not age, because age would be wrong after the next birthday.

### 20. What are cardinality and participation?

**Say:** "Cardinality gives the maximum number of links, participation gives the minimum: total means at least one, partial means zero is allowed."

**Real-life example:** every order belongs to a customer (total), a new customer may have no orders (partial). In SQL, total participation on the many side is a `NOT NULL` foreign key.

### 21. How do you implement a one-to-one relationship?

**Say:** "A 1:1 relationship needs a unique foreign key on one side. If both sides are total, the two tables can be merged."

**Real-life example:** `users` and `user_settings`: separate table, `user_id` unique.

### 22. Where does the foreign key go in one-to-many?

**Say:** "In 1:N the foreign key lives in the many-side table. No third table is needed."

**Real-life example:** one customer, many orders: `orders.customer_id`.

### 23. How do you implement many-to-many?

**Say:** "M:N is resolved with a junction table holding both foreign keys, usually as a composite primary key, plus any attributes of the relationship."

**Real-life example:** `order_items(order_id, product_id, quantity, price_at_purchase)`. The price is stored there because the product price changes later.

### 24. What is a weak entity?

**Say:** "A weak entity depends on a strong entity for identification. Its table key combines the owner's primary key with its partial key."

**Real-life example:** room number 101 exists in many hostels. `(hostel_id, room_no)` identifies a room.

### 25. Specialisation, generalisation and aggregation?

**Say:** "Specialisation splits top-down, generalisation combines bottom-up, both give is-a inheritance. Aggregation lets a relationship take part in another relationship."

**Real-life example:** a payment system has `payment` with subtypes `card_payment` and `upi_payment`, each with its own columns.

### 26. How do you find the minimum number of tables?

**Say:** "1:N merges into the many side, M:N needs its own table, 1:1 can merge into either side, and multivalued attributes get separate tables."

**Real-life example:** Customer, Order, Product: orders carry `customer_id`, and order–product needs `order_items`, so four tables.

### 27. Design a database for a bank.

**Say:** "First I clarify requirements. Then I list entities, their keys, the relationships with cardinality, then map to tables and check normal forms. Finally I add indexes for the main queries."

**Real-life example:** say the clarifying question aloud: "Can an account have more than one owner?" The answer changes the schema.

## Part D: Normalization

### 28. Why do we normalize?

**Say:** "Redundancy causes insertion, update and deletion anomalies. Normalization splits tables so each fact is stored once."

**Real-life example:** a shop writes the supplier's address on every product row. The supplier moves, half the rows get updated, and deliveries go to the old address.

### 29. What is a functional dependency?

**Say:** "A functional dependency X → Y means X uniquely determines Y. It comes from business rules, not from whatever data happens to be in the table today."

**Real-life example:** PAN → person's name. Knowing the name does not give you the PAN.

### 30. How do you find candidate keys?

**Say:** "I compute attribute closure. A set whose closure is all attributes is a super key; if no subset of it does that, it is a candidate key. Attributes that never appear on a right-hand side must be in every key."

**Real-life example:** from a booking number you can derive passenger, flight, seat and price, so booking number is a key. From flight number alone you cannot derive the passenger.

### 31. What is 1NF?

**Say:** "1NF means atomic values: one value per cell and no repeating columns like phone1, phone2, phone3."

**Real-life example:** storing `"9001,9002"` in one column makes "find who owns 9002" a string search that no normal index helps with.

### 32. What is 2NF?

**Say:** "2NF removes partial dependencies, where a non-key column depends on only part of a composite key."

**Real-life example:** in order lines keyed by (order, product), the product name depends only on the product, so it belongs in the products table.

### 33. What is 3NF?

**Say:** "3NF removes transitive dependencies: non-key columns must depend on the key, the whole key and nothing but the key."

**Real-life example:** storing city and state next to PIN code on every customer: PIN determines city and state, so they repeat.

### 34. BCNF and 3NF: what is the difference?

**Say:** "BCNF is stricter than 3NF: every determinant must be a super key. BCNF can force you to lose dependency preservation, so 3NF is often where real designs stop."

**Real-life example:** each coach trains only one sport; a table (player, sport, coach) repeats the coach-sport fact for every player.

### 35. What is 4NF?

**Say:** "4NF removes multivalued dependencies: two independent one-to-many facts must not share a table."

**Real-life example:** a restaurant's menu items and delivery areas: one table would need every item repeated for every area.

### 36. What is 5NF?

**Say:** "5NF handles join dependencies, where a table can be losslessly split into three or more parts. It is mostly theoretical; I normally design to 3NF or BCNF."

**Real-life example:** the agent, company, product rule above.

### 37. When would you denormalize?

**Say:** "I normalize the write model to 3NF or BCNF, then denormalize specific read paths if measurements show joins are the bottleneck."

**Real-life example:** an Instagram-style `likes_count` column, updated on each like, instead of counting millions of rows on every view.

### 38. What is a lossless decomposition?

**Say:** "A decomposition is lossless if the natural join of the parts returns exactly the original relation. For two tables, the shared columns must be a key in at least one of them. This property is mandatory."

**Real-life example:** splitting orders and customers on `customer_name` mixes up two people with the same name. Splitting on `customer_id` does not.

### 39. What is dependency preservation?

**Say:** "Lossless is compulsory; dependency preservation is desirable. Without it, enforcing a rule needs a join, usually via triggers or application code."

**Real-life example:** the rule "one teacher teaches one course" survives a split only if teacher and course stay together in some table.

### 40. Why do designers sometimes stop at 3NF?

**Say:** "3NF can always be reached with both lossless join and dependency preservation. BCNF guarantees lossless join only."

**Real-life example:** (city, street) → zip and zip → city: BCNF splits city and street apart, and the first rule becomes unenforceable by a key.

### 41. When are two sets of dependencies equivalent?

**Say:** "Two FD sets are equivalent when their closures are equal; I check by computing attribute closures in both directions."

**Real-life example:** two analysts write different rule lists; this test tells whether they describe the same business.

### 42. What is a minimal cover?

**Say:** "A minimal cover has single attributes on the right, no extra attributes on the left and no redundant FD. It is the starting point of 3NF synthesis."

**Real-life example:** removing duplicate validation rules before turning them into constraints.

### 43. How do you decompose into 3NF and BCNF?

**Say:** "For 3NF I build one table per determinant from the minimal cover and keep a key table. For BCNF I split on each violating dependency."

**Real-life example:** student-course data becomes `student`, `course` and a small `enrollment` table; `enrollment` is the "key table".

### 44. How do you find the highest normal form of a table?

**Say:** "First the candidate keys, then prime attributes, then I test each dependency against BCNF, 3NF and 2NF in that order." Speak each step: interviewers grade the method.

**Real-life example:** reviewing a teammate's migration: ask "what determines this column?" for every column.

## Part E: Joins and relational algebra

### 45. What is a join?

**Say:** "A join combines rows from tables based on a condition. Inner keeps matches only; outer joins also keep unmatched rows with NULLs."

**Real-life example:** an invoice screen joins orders, customers and products.

### 46. When is a cross join useful?

**Say:** "Cross join is the Cartesian product, m × n rows. It is useful to generate combinations, and a bug when it comes from a missing join condition."

**Real-life example:** all sizes × all colours to create product variants.

### 47. Equi, theta and natural join?

**Say:** "Equi join is a theta join using equality. Natural join is an equi join on all common column names with duplicates removed. I avoid natural join in production because adding a column like `created_at` to both tables silently changes the result."

**Real-life example:** matching payments to invoices by invoice number is an equi join; matching a salary to a salary band with `BETWEEN` is a theta join.

### 48. What is a self join?

**Say:** "A self join joins a table to itself using two aliases, for rows related to other rows of the same table."

**Real-life example:** employee-manager hierarchy, or comments and their parent comments.

### 49. Explain left, right and full outer join.

**Say:** "Left join keeps all left rows, filling NULL when there is no match; right is the mirror, full keeps both. To find rows without a match I left join and filter `IS NULL`."

**Real-life example:** "customers who never ordered" for a win-back email campaign.

### 50. What is relational algebra, and where is it used?

**Say:** "Relational algebra is procedural and is what a query optimizer works with: it rewrites the expression, for instance pushing selections down before joins."

**Real-life example:** filter to today's orders first, then join with customers, instead of joining everything and filtering at the end.

### 51. Selection and projection: what is the difference?

**Say:** "Selection filters rows, projection picks columns. In SQL the confusing part is that the `SELECT` clause is projection and `WHERE` is selection."

**Real-life example:** contacts app: filter to "Mumbai" (selection), show only name and number (projection).

### 52. What do set operators need?

**Say:** "Set operators combine rows vertically and need union-compatible inputs. Union and intersection are commutative; difference is not."

**Real-life example:** users who got the email minus users who opened it = the reminder list.

### 53. Why do we need rename?

**Say:** "Rename gives a relation or attribute a new name; it is what table aliases do in a self join."

**Real-life example:** reading the same staff table once as "employee" and once as "manager".

### 54. How do you write a "for all" query in SQL?

**Say:** "Division handles 'for all' queries. SQL has no divide operator, so I use GROUP BY with a count comparison, or double NOT EXISTS."

**Real-life example:** "candidates who have all the required skills for this job".

### 55. Relational algebra and tuple calculus: what is the difference?

**Say:** "Algebra is procedural, calculus is declarative, and safe calculus is equivalent in power to algebra. SQL is mostly declarative."

**Real-life example:** "a taxi to the airport" (calculus) versus turn-by-turn directions (algebra).

### 56. How many rows can a join return?

**Say:** "A join can return anything from zero to m × n rows; with a not-null foreign key to a primary key it returns exactly the referencing table's row count."

**Real-life example:** if a report's total suddenly doubles, a join has probably matched one row to two (fan-out).

## Part F: SQL basics

### 57. Is SQL procedural or declarative?

**Say:** "SQL is declarative: I state the result I want and the optimizer chooses how to get it."

**Real-life example:** ordering a dish rather than giving the chef the steps.

### 58. Can DDL be rolled back?

**Say:** "DDL changes structure and in Oracle and MySQL auto-commits; DML changes rows and can be rolled back. PostgreSQL also lets most DDL roll back."

**Real-life example:** an analytics account gets `SELECT` only, so a bad query cannot change data.

### 59. CHAR or VARCHAR? What type for money?

**Say:** "CHAR is fixed length and padded, VARCHAR stores only what is used. For money I use DECIMAL because floating point cannot represent 0.1 exactly."

**Real-life example:** with floats `0.1 + 0.2 = 0.30000000000000004`, which is unacceptable on a bill.

### 60. What does CREATE TABLE AS SELECT copy?

**Say:** "CREATE TABLE defines columns, types and constraints. CTAS copies the result of a query but not the constraints or indexes."

**Real-life example:** a quick backup table before a risky data fix.

### 61. What do you check before ALTER on a big table?

**Say:** "ALTER changes the structure. On large production tables I check whether it rewrites the table or takes a long lock."

**Real-life example:** adding a nullable column is cheap; changing a column type on 100 million rows can block the app.

### 62. ALTER and UPDATE: what is the difference?

**Say:** "ALTER changes the shape of the table, UPDATE changes the data inside it."

**Real-life example:** adding a "nickname" field to a form versus filling it in.

### 63. How do you run an UPDATE or DELETE safely?

**Say:** "I always run the WHERE clause as a SELECT first, because UPDATE or DELETE without WHERE hits every row."

**Real-life example:** forgetting `WHERE` gives every employee the same salary.

### 64. DELETE, TRUNCATE and DROP?

**Say:** "DELETE removes selected rows and is fully logged, TRUNCATE empties the table quickly, DROP removes the table itself. Rollback of TRUNCATE depends on the database."

**Real-life example:** removing some books from a shelf, emptying the shelf, or removing the shelf.

### 65. Why name your constraints?

**Say:** "I name constraints so that errors are readable and I can drop them by name."

**Real-life example:** the error says `uq_user_email`, so the API can answer "email already registered".

### 66. How does LIKE work, and why can it be slow?

**Say:** "`%` is any number of characters, `_` is exactly one. A leading wildcard cannot use a normal B-tree index, so large text search needs a full-text or trigram index."

**Real-life example:** a search box with `LIKE '%phone%'` on millions of products scans every row.

### 67. In what order does a query execute?

**Say:** "FROM, WHERE, GROUP BY, HAVING, SELECT, DISTINCT, ORDER BY, LIMIT. That explains why aggregates are not allowed in WHERE."

**Real-life example:** in a kitchen: collect ingredients, discard bad ones, sort into bowls, reject small bowls, plate, arrange.

### 68. How do aggregates treat NULL?

**Say:** "Aggregates ignore NULLs, except COUNT(*), which counts rows. That changes averages."

**Real-life example:** product rating average: unrated reviews stored as NULL are ignored; stored as 0 they drag the score down.

### 69. Single-row and multi-row functions?

**Say:** "Single-row functions work row by row; aggregate functions collapse many rows. Wrapping an indexed column in a function stops a plain index from being used."

**Real-life example:** `WHERE LOWER(email) = 'a@x.com'` needs an expression index on `LOWER(email)`.

### 70. How do you clean messy data in SQL?

**Say:** "I trim and standardise case, turn blanks into NULL, deduplicate with ROW_NUMBER, then add a constraint so bad data cannot come back."

**Real-life example:** `" Riya@X.com "` and `"riya@x.com"` are the same customer.

### 71. What is a sequence? Can it have gaps?

**Say:** "A sequence hands out unique numbers safely under concurrency. It does not promise gapless numbering."

**Real-life example:** token machine at a bank: if someone leaves, token 42 is simply skipped. Legal invoice numbers that must be gapless need a different design.

## Part G: SQL queries and views

### 72. What does GROUP BY do?

**Say:** "GROUP BY collapses rows with the same key into one row so aggregates apply per group."

**Real-life example:** total sales per city per month.

### 73. WHERE and HAVING: what is the difference?

**Say:** "WHERE filters rows before grouping, HAVING filters groups after aggregation. Filter in WHERE whenever possible so fewer rows are grouped."

**Real-life example:** "among this year's orders (WHERE), customers who spent over 10,000 (HAVING)".

### 74. What is a subquery?

**Say:** "A subquery is a query inside another, in WHERE, FROM or SELECT. Scalar subqueries must return at most one value."

**Real-life example:** "products priced above the average price".

### 75. Correlated and non-correlated subquery?

**Say:** "A correlated subquery references columns of the outer query, so logically it is evaluated per row. A non-correlated one is independent and evaluated once."

**Real-life example:** "students scoring above their **own class** average" (correlated) versus above the school average (non-correlated).

### 76. Join or subquery: which do you choose?

**Say:** "If I need columns from both tables I join. If I only need to test existence I use EXISTS. For performance I look at the execution plan rather than guess."

**Real-life example:** "customers who ordered" with a join repeats a customer per order; `EXISTS` lists each once.

### 77. Why can NOT IN return no rows?

**Say:** "NOT IN returns nothing if the subquery yields a NULL. I use NOT EXISTS, which is NULL-safe."

**Real-life example:** an "unused coupons" report comes back empty because one order has no coupon.

### 78. EXISTS and IN: what is the difference?

**Say:** "EXISTS checks for presence and can stop at the first match; IN compares a value with a list."

**Real-life example:** "does this user have any unpaid bill?" You stop at the first one.

### 79. What do ANY and ALL mean?

**Say:** "> ANY means greater than the minimum, > ALL greater than the maximum, when the list has no NULLs."

**Real-life example:** "price lower than all competitors".

### 80. What is a CTE?

**Say:** "A CTE is a named temporary result for one statement. It improves readability and can be recursive for trees."

**Real-life example:** all reportees under a manager at any depth.

### 81. How do you find the Nth highest salary?

**Say:** "First I ask whether ties count once. If they do, DENSE_RANK; I mention RANK would skip numbers and ROW_NUMBER would split ties."

**Real-life example:** exam ranks: two students tie for first, is the next one second or third?

### 82. COUNT(*) and COUNT(column)? UNION and UNION ALL?

**Say:** "A primary key is never NULL, a unique column can be. COUNT(*) counts rows, COUNT(column) skips NULLs. UNION removes duplicates, so I use UNION ALL when duplicates are impossible or wanted."

**Real-life example:** merging this year's and last year's orders: the ids never overlap, so UNION ALL skips the needless duplicate check.

### 83. View and materialized view?

**Say:** "A view stores only the query and gives security and simplicity. A materialized view stores the result for fast reads at the cost of staleness and refresh work."

**Real-life example:** an HR view hides salaries from team leads; a dashboard uses a materialized view refreshed every night.

### 84. What is a trigger, and when would you avoid it?

**Say:** "A trigger runs automatically before or after an insert, update or delete, inside the same transaction. Good for auditing; risky for business logic because it is hidden."

**Real-life example:** a bank logs every balance change no matter which program made it.

### 85. How do you approach a live SQL question?

**Say:** "Let me confirm the columns, ties and NULL handling first." Then write the simplest correct query and test it on two or three rows aloud.

**Real-life example:** "highest salary per department" must say what happens with ties and with employees who have no department.

## Part H: PL/SQL

### 86. What does PL/SQL add to SQL?

**Say:** "PL/SQL adds procedural logic to SQL and runs in the server, which saves network round trips."

**Real-life example:** month-end interest calculation over lakhs of accounts runs inside the database instead of pulling rows to the app.

### 87. What are the parts of a PL/SQL block?

**Say:** "A PL/SQL block has declare, begin, exception and end sections; only begin and end are required."

**Real-life example:** like a function body with local variables and try/except.

### 88. Which loops does PL/SQL have?

**Say:** "There are basic, WHILE and FOR loops. Where possible one set-based SQL statement beats a row-by-row loop."

**Real-life example:** `UPDATE emp SET salary = salary*1.1` instead of looping over each employee.

### 89. Stored procedure: what is it, and what are the downsides?

**Say:** "A stored procedure is named, precompiled logic kept in the database. It reduces round trips and centralises rules, but it is harder to version and test than application code."

**Real-life example:** `transfer_money(from, to, amount)` used by both the web app and the branch software.

### 90. What does SELECT INTO require?

**Say:** "SELECT INTO is for exactly one row; for many rows I use a cursor."

**Real-life example:** looking up one account by account number.

### 91. What are %TYPE and %ROWTYPE?

**Say:** "%TYPE anchors a variable to a column's type and %ROWTYPE to a row, so code survives schema changes."

**Real-life example:** the name column grows from 20 to 100 characters and no procedure needs editing.

### 92. What is a cursor?

**Say:** "A cursor processes a result set row by row: declare, open, fetch, close. It is slower than set-based SQL, so I use it only when each row needs separate logic."

**Real-life example:** generating a personalised statement for each customer.

## Part I: Transactions and recovery

### 93. What is a transaction?

**Say:** "A transaction is an all-or-nothing unit of work, ended by commit or rollback."

**Real-life example:** UPI transfer: debit and credit happen together or not at all.

### 94. Explain ACID.

**Say:** "Atomicity means all or nothing. Consistency means the data moves from one valid state to another. Isolation means concurrent transactions do not see each other's half-done work. Durability means a commit survives a crash. Atomicity and durability come from logging, isolation from concurrency control, and consistency from constraints plus correct code."

**Real-life example:** booking the last seat: atomic (seat and payment together), consistent (never more bookings than seats), isolated (one of two buyers wins), durable (ticket stays after a crash).

### 95. What are the states of a transaction?

**Say:** "Active, partially committed, committed; or failed, aborted; then terminated."

**Real-life example:** a wrong payment already committed is fixed by a refund, not a rollback.

### 96. Why not run all transactions one after another?

**Say:** "Serial schedules are safe but waste time while one transaction waits for disk. We interleave for throughput and then need the result to be equivalent to some serial order."

**Real-life example:** one billing counter versus many counters sharing one stock register.

### 97. Which problems does concurrency cause?

**Say:** "Dirty read: reading uncommitted data. Unrepeatable read: the same row changes between reads. Phantom: the set of matching rows changes. Lost update: one write overwrites another."

**Real-life example (lost update):** two cashiers add stock to the same item; only one addition remains. Fix: `SET qty = qty + 10` (atomic) or `SELECT ... FOR UPDATE`.

### 98. Explain isolation levels.

**Say:** "Higher isolation means fewer anomalies and less concurrency. I keep read committed and protect critical updates with row locks or a version column; with serializable I retry on serialization failures."

**Real-life example:** flash sale: `UPDATE stock SET qty = qty - 1 WHERE id = 1 AND qty > 0;` and check that one row was updated.

### 99. What is a recoverable schedule?

**Say:** "If a transaction reads another's uncommitted write, it must commit after it; otherwise the schedule is irrecoverable."

**Real-life example:** you ship goods based on a payment that is later reversed; the parcel is already gone.

### 100. Cascadeless and strict schedules?

**Say:** "Strict is stronger than cascadeless, which is stronger than recoverable. Real databases use strict schedules because undo is simple."

**Real-life example:** not forwarding an unconfirmed rumour avoids a chain of retractions.

### 101. What is serializability?

**Say:** "A schedule is serializable if it is equivalent to some serial schedule. That is the correctness standard for concurrency."

**Real-life example:** two people editing a ledger are fine if the final ledger equals "one did all their work, then the other".

### 102. How do you test for conflict serializability?

**Say:** "I draw the precedence graph from conflicting pairs. If it is acyclic the schedule is conflict serializable and its topological order is the equivalent serial order."

**Real-life example:** task dependencies: if A must be before B and B before A, no order works.

### 103. What is view serializability?

**Say:** "View serializability is broader than conflict serializability but NP-complete to test, so databases enforce conflict-based protocols."

**Real-life example:** three people overwrite a status field without reading it: only the last write matters.

### 104. What is write-ahead logging?

**Say:** "Write-ahead logging: the log record reaches disk before the changed page, so after a crash we can redo committed work and undo uncommitted work."

**Real-life example:** a shopkeeper writes "gave ₹500 to Ravi" in the daybook before updating the main ledger.

### 105. Deferred and immediate update?

**Say:** "Deferred update needs only redo; immediate update needs undo and redo. Checkpoints limit how much log is replayed."

**Real-life example:** a game autosave is a checkpoint.

## Part J: Concurrency control

### 106. Shared and exclusive locks?

**Say:** "Shared locks are compatible with each other; an exclusive lock is compatible with nothing."

**Real-life example:** a shared document: many viewers, one editor.

### 107. Why are locks alone not enough?

**Say:** "Locks alone do not give serializability; the protocol for when to release them matters."

**Real-life example:** you put the account book down between reading and writing, and a colleague changes it meanwhile.

### 108. What is two-phase locking?

**Say:** "2PL has a growing and a shrinking phase; no lock is taken after the first unlock. It guarantees conflict serializability."

**Real-life example:** a chef gathers all ingredients before putting any back.

### 109. What does basic 2PL not solve?

**Say:** "Basic 2PL gives serializability but not recoverability or freedom from deadlock."

**Real-life example:** two clerks each hold one file the other needs and both wait.

### 110. Strict, rigorous and conservative 2PL?

**Say:** "Strict 2PL holds write locks to commit, which is what gives recoverable, cascadeless behaviour. Conservative 2PL avoids deadlock by locking everything up front."

**Real-life example:** reserving every meeting room you might need before the day starts: no deadlock, much waste.

### 111. How do you avoid deadlocks in an application?

**Say:** "In applications I lock rows in a consistent order, keep transactions short, and retry the one that is chosen as deadlock victim."

**Real-life example:** in transfers, always lock the smaller account id first: A→B and B→A can no longer deadlock.

### 112. What is timestamp ordering?

**Say:** "Timestamp ordering fixes the serial order in advance. A conflicting operation that arrives too late aborts its transaction. It is deadlock-free but can starve."

**Real-life example:** an online form that says "this record changed since you opened it, reload".

### 113. How do you solve a timestamp question?

**Say:** "I make a table of RTS and WTS per item and apply the two rules to each operation."

**Real-life example:** a late answer sheet submitted after results are declared is rejected.

### 114. Optimistic or pessimistic locking?

**Say:** "For a web form edited by humans I use optimistic locking with a version column, because holding a database lock while a user thinks is not acceptable."

**Real-life example:** two admins editing the same product: the second is told to reload.

## Part K: Indexing and storage

### 115. What is an index, and what does it cost?

**Say:** "An index trades write speed and space for faster reads. I add them for frequent filters, joins and sorts, and check with EXPLAIN that they are used."

**Real-life example:** finding a contact by scrolling versus jumping to the letter.

### 116. Why is searching an index cheaper than searching the table?

**Say:** "Binary search on an index is cheaper than on the data file, because index entries are small, so fewer blocks."

**Real-life example:** searching a thin catalogue instead of walking through the whole warehouse.

### 117. Dense and sparse index?

**Say:** "Sparse indexes need the file to be physically ordered; dense ones do not."

**Real-life example:** dictionary guide words at the top of each page (sparse) versus a book index listing every mention (dense).

### 118. Clustered and non-clustered index?

**Say:** "A clustered index decides the physical order of rows, so there is only one. Non-clustered indexes are separate and point back to the row."

**Real-life example:** a phone book is clustered by surname. An index at the back by street is non-clustered.

### 119. What is multilevel indexing?

**Say:** "Multilevel indexing keeps lookups logarithmic with a large base, the fan-out."

**Real-life example:** library: floor sign → shelf sign → book label.

### 120. What is a B-tree?

**Say:** "A B-tree is a balanced multiway search tree. High fan-out keeps it shallow, so a lookup needs only a few disk reads."

**Real-life example:** with a fan-out of several hundred, three or four levels cover tens of millions of rows.

### 121. What happens on insertion into a full node?

**Say:** "Insert at the leaf, split on overflow, promote the median; splits can travel to the root, which keeps all leaves at one level."

**Real-life example:** a full drawer is split in two and a divider label is added to the cabinet front.

### 122. What decides the order of a B-tree?

**Say:** "The order is chosen so that one node fills one disk block."

**Real-life example:** pack as many labels on one page as fit, so one page turn gives many choices.

### 123. Why do databases use B+ trees?

**Say:** "Databases prefer B+ trees: internal nodes hold only keys so fan-out is higher, and linked leaves make range scans and ORDER BY cheap."

**Real-life example:** `WHERE order_date BETWEEN '2026-01-01' AND '2026-01-31'` finds the first leaf and reads sideways.

### 124. Why do leaf and internal nodes hold different numbers of keys?

**Say:** "Internal and leaf nodes have different capacities because only leaves carry record pointers."

**Real-life example:** signboards hold more entries than pages that also carry full addresses.

### 125. Leaf split and internal split in a B+ tree?

**Say:** "Leaf splits copy the key up because the data must remain in the leaf; internal splits move it up."

**Real-life example:** a chapter title appears on the contents page and still at the start of the chapter.

### 126. A query is slow. How do you choose an index?

**Say:** "For a slow query I read the plan, look for a sequential scan on a large table or a bad row estimate, then add or adjust a composite index: equality columns first, then the range column."

**Real-life example:** an order history API drops from seconds to milliseconds after indexing `(customer_id, created_at)`. Say you would measure to confirm.

### 127. Which RAID level for a database? Is RAID a backup?

**Say:** "RAID 0 is speed with no safety, 1 mirrors, 5 and 6 use parity, 10 combines mirroring and striping and is common for write-heavy databases. RAID is not a backup."

**Real-life example:** RAID copies an accidental `DELETE` to every disk instantly; only a backup brings the data back.

## Part L: NoSQL, scaling and analytics

### 128. What types of NoSQL database are there?

**Say:** "NoSQL covers key-value, document, wide-column and graph stores. You model around access patterns, and you usually trade joins and some guarantees for scale and flexibility. Several now support ACID transactions, including MongoDB."

**Real-life example:** session data in Redis with an expiry, instead of a table that is queried on every request.

### 129. SQL or NoSQL: how do you decide?

**Say:** "I start with a relational database unless there is a specific reason: very high write volume, a naturally nested or variable document, or graph traversal. PostgreSQL's JSONB covers many flexible-schema needs."

**Real-life example:** an e-commerce app: orders and payments in PostgreSQL, cart in Redis, product search in a search engine.

### 130. Vertical and horizontal scaling?

**Say:** "I first optimise queries and indexes, add a connection pool and caching, then scale up, then add read replicas, and shard last."

**Real-life example:** a bigger delivery truck versus a fleet of small ones.

### 131. What is replication, and what is replication lag?

**Say:** "Replication copies data for availability and read scaling. With async replicas a user may not see their own write, so I read from the primary right after a write."

**Real-life example:** you change your profile photo and the old one still shows for a second.

### 132. Partitioning and sharding?

**Say:** "Partitioning divides a table; sharding puts the pieces on separate servers. The shard key decides everything: high cardinality, even load and present in most queries."

**Real-life example:** a cab app sharded by city: easy until one city is ten times busier than the rest.

### 133. How would you scale a database?

**Say:** "I go in order of cost. First I fix slow queries and indexes and add caching and a connection pool. Then a bigger machine, then read replicas if reads are the problem, and sharding last if writes or data size are. I measure before each step, so I know which limit I am hitting."

**Real-life example:** 10 users need one small database; a city-wide cab service needs replicas; a multi-country one needs shards and regions.

### 134. Explain the CAP theorem.

**Say:** "Partition tolerance is mandatory, so during a partition I choose consistency or availability. Payments choose consistency; a like counter chooses availability."

**Real-life example:** an ATM that cannot reach the bank refuses the withdrawal (CP); a social feed shows slightly old posts (AP).

### 135. What is big data?

**Say:** "Big data is data too large, fast or varied for a single machine to handle well; the answer is distributed storage and processing."

**Real-life example:** clickstream of a large shopping site during a sale.

### 136. What is Hadoop?

**Say:** "Hadoop splits files across nodes with replication and moves computation to the data. It suits batch work, not low-latency lookups."

**Real-life example:** ten people each count words in one chapter, then add the totals.

### 137. OLTP and OLAP?

**Say:** "OLTP is for transactions, OLAP for analysis. I don't run heavy reports on the production database; I move the data to a warehouse."

**Real-life example:** the till records each sale (OLTP); head office asks which product sells most in December (OLAP).

## Part M: Scenario questions

### 138. Two users click "buy" on the last item at the same moment. What do you do?

**Say:** "I let the database decide, in one atomic statement: `UPDATE stock SET qty = qty - 1 WHERE id = 7 AND qty > 0`. If it changed one row, the buyer got it. If it changed none, it is sold out. Checking the quantity first and updating later leaves a gap where both succeed."

**Real-life example:** the last seat on a train during Tatkal booking.

### 139. A payment request is retried and arrives twice. How do you avoid charging twice?

**Say:** "The client sends an idempotency key with the request. I store it in a column with a unique constraint, in the same transaction as the payment. The second insert fails on the constraint, and I return the first result."

**Real-life example:** the user taps Pay again because the network was slow.

### 140. An API was fast last month and is slow today. Where do you look?

**Say:** "First I find which query is slow, then I read its plan with EXPLAIN ANALYZE. I look for a sequential scan on a table that has grown, a row estimate that is far off, or a loop that runs many times. Then I fix that one thing and measure again."

**Real-life example:** the orders table grew from thousands to millions of rows and never had an index on `customer_id`.

### 141. A page that lists 100 orders sends 101 queries. What is wrong?

**Say:** "That is the N+1 problem: one query for the list and one more per row. I load the related data with a join, or with a second query using IN, so the count is one or two whatever the page size."

**Real-life example:** an ORM loads `order.customer` lazily inside a loop.

### 142. A user asks you to delete their account, but they have orders. What do you do?

**Say:** "I would not cascade into financial records. I would remove or anonymise the personal data, mark the account as deleted, and keep the orders. The exact retention rule is a legal question, so I would ask."

**Real-life example:** the invoice must stay in the accounts, but the name and phone number need not.

### 143. Someone ran DELETE without WHERE in production. What now?

**Say:** "If the transaction is still open, roll back. If it is committed, stop further writes to that table if possible and restore from backup to the moment just before the delete, using point-in-time recovery. A replica does not help, because it has already copied the delete."

**Real-life example:** restore into a separate database, then copy back only the lost rows.

### 144. Two transfers, A to B and B to A, deadlock. How do you fix it?

**Say:** "Both transactions should lock accounts in the same order, for example the smaller id first. I also keep the transaction short, and retry if the database picks it as the victim."

**Real-life example:** two people in a narrow corridor agree that everyone keeps left.

### 145. A user changes their name and the old one still shows. Why?

**Say:** "Probably a stale read: a replica that has not caught up, or a cache that was not cleared. For a user's own data right after a write, I read from the primary, and I clear the cache key when the row changes."

**Real-life example:** a new profile photo that takes a few seconds to appear.

### 146. Would you store images in the database?

**Say:** "Usually not. I keep the file in object storage and save its key, size and type in the table. It keeps the database and its backups small. For small files that must commit together with a row, storing them inside can be reasonable."

**Real-life example:** product photos in S3, with `image_key` in the products table.

### 147. Design the tables for a food delivery app.

**Say:** "Main entities: users, restaurants, menu items, orders, delivery partners. A restaurant has many menu items, a user has many orders, and orders to items is many-to-many, so I need `order_items` with quantity and the price at that time. I index orders by user and date. I would first ask whether one order can include several restaurants."

**Real-life example:** the price is copied into `order_items`, so yesterday's bill does not change when the menu does.

## Part N: SQL coding round

All queries here use these tables. The outputs were checked on PostgreSQL and MySQL unless a question says otherwise.

```sql
CREATE TABLE dept (id INT PRIMARY KEY, name VARCHAR(20));
CREATE TABLE emp (id INT PRIMARY KEY, name VARCHAR(20), salary INT, dept_id INT, manager_id INT);
CREATE TABLE customers (id INT PRIMARY KEY, name VARCHAR(20));
CREATE TABLE orders (id INT PRIMARY KEY, customer_id INT, order_date DATE, amount INT);
INSERT INTO dept VALUES (1,'IT'),(2,'HR'),(3,'Sales');
INSERT INTO emp VALUES
 (1,'Aman',90000,1,NULL),(2,'Riya',80000,1,1),(3,'Sam',60000,2,4),
 (4,'Neha',90000,2,NULL),(5,'John',50000,NULL,1),(6,'Zoya',95000,1,1);
INSERT INTO customers VALUES (1,'Asha'),(2,'Vik'),(3,'Meera');
INSERT INTO orders VALUES
 (1,1,'2026-01-05',500),(2,1,'2026-01-20',700),(3,2,'2026-02-03',300),
 (4,1,'2026-02-10',400),(5,1,'2026-02-11',100);
```

### 148. Find the second highest salary.

```sql
SELECT MAX(salary) AS second_highest FROM emp
WHERE salary < (SELECT MAX(salary) FROM emp);
-- 90000
```

**Say:** "Two people earn 90,000, and I count that as one salary." With `LIMIT 1 OFFSET 1` you need `DISTINCT`, or ties give a wrong answer.

### 149. Find the top two salaries in each department.

```sql
SELECT dept, name, salary FROM (
  SELECT d.name AS dept, e.name, e.salary,
         DENSE_RANK() OVER (PARTITION BY e.dept_id ORDER BY e.salary DESC) AS rnk
  FROM emp e JOIN dept d ON d.id = e.dept_id
) t WHERE rnk <= 2
ORDER BY dept, salary DESC;
-- HR Neha 90000 | HR Sam 60000 | IT Zoya 95000 | IT Aman 90000
```

**Say:** "A window function cannot be used in WHERE, so I wrap it in a subquery."

### 150. Find employees who earn more than their manager.

```sql
SELECT e.name FROM emp e
JOIN emp m ON m.id = e.manager_id
WHERE e.salary > m.salary;
-- Zoya
```

**Say:** "One table, two roles: `e` is the employee and `m` the manager."

### 151. Count employees in every department, including empty ones.

```sql
SELECT d.name, COUNT(e.id) AS n
FROM dept d LEFT JOIN emp e ON e.dept_id = d.id
GROUP BY d.id, d.name ORDER BY d.id;
-- IT 3 | HR 2 | Sales 0
```

**Trap:** `COUNT(*)` gives Sales 1, because the left join still produces one row for it.

### 152. Find customers who never ordered.

```sql
SELECT c.name FROM customers c
WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id);
-- Meera
```

**Say:** "I use NOT EXISTS, not NOT IN, because one NULL in `customer_id` would empty the result."

### 153. Find duplicate salaries.

```sql
SELECT salary, COUNT(*) AS n FROM emp
GROUP BY salary HAVING COUNT(*) > 1;
-- 90000 | 2
```

**Say:** "HAVING, because the condition is on the group."

### 154. Show each customer's latest order.

```sql
SELECT name, order_date, amount FROM (
  SELECT c.name, o.order_date, o.amount,
         ROW_NUMBER() OVER (PARTITION BY c.id ORDER BY o.order_date DESC, o.id DESC) AS rn
  FROM customers c JOIN orders o ON o.customer_id = c.id
) t WHERE rn = 1 ORDER BY name;
-- Asha 2026-02-11 100 | Vik 2026-02-03 300
```

**Say:** "ROW_NUMBER gives exactly one row each, and the id breaks a tie on the same date."

### 155. Show a running total for each customer.

```sql
SELECT customer_id, id, amount,
       SUM(amount) OVER (PARTITION BY customer_id ORDER BY order_date, id) AS running
FROM orders ORDER BY customer_id, id;
-- customer 1: 500, 1200, 1600, 1700 | customer 2: 300
```

**Say:** "PARTITION BY restarts the total for each customer."

### 156. Show each month's sales and the change from the month before.

```sql
SELECT mon, total, total - LAG(total) OVER (ORDER BY mon) AS diff
FROM (SELECT EXTRACT(MONTH FROM order_date) AS mon, SUM(amount) AS total
      FROM orders GROUP BY EXTRACT(MONTH FROM order_date)) t
ORDER BY mon;
-- 1 | 1200 | NULL
-- 2 | 800  | -400
```

**Say:** "With more than one year of data I would group by year and month."

### 157. Find customers who ordered in both January and February.

```sql
SELECT customer_id FROM orders
WHERE order_date >= '2026-01-01' AND order_date < '2026-03-01'
GROUP BY customer_id
HAVING COUNT(DISTINCT EXTRACT(MONTH FROM order_date)) = 2;
-- 1
```

**Say:** "The date range can use an index. Wrapping the column in a function inside WHERE could not."

### 158. Turn months into columns.

```sql
SELECT customer_id,
       SUM(CASE WHEN EXTRACT(MONTH FROM order_date) = 1 THEN amount ELSE 0 END) AS jan,
       SUM(CASE WHEN EXTRACT(MONTH FROM order_date) = 2 THEN amount ELSE 0 END) AS feb
FROM orders GROUP BY customer_id ORDER BY customer_id;
-- 1 | 1200 | 500
-- 2 | 0    | 300
```

**Say:** "A CASE inside SUM is a pivot that works in every database."

### 159. Find customers who ordered on two days in a row (PostgreSQL).

```sql
SELECT DISTINCT customer_id FROM (
  SELECT customer_id, order_date,
         LAG(order_date) OVER (PARTITION BY customer_id ORDER BY order_date) AS prev
  FROM orders
) t WHERE order_date - prev = 1;
-- 1
```

**Say:** "In MySQL the last line becomes `DATEDIFF(order_date, prev) = 1`."

### 160. Delete duplicates and keep one row.

```sql
CREATE TABLE users (id INT PRIMARY KEY, email VARCHAR(50));
INSERT INTO users VALUES (1,'a@x.com'),(2,'b@x.com'),(3,'a@x.com');

DELETE FROM users WHERE id NOT IN (
  SELECT keep_id FROM (SELECT MIN(id) AS keep_id FROM users GROUP BY email) t);
-- rows left: 1, 2
```

**Say:** "I run it as a SELECT first, then add a unique constraint so it cannot happen again." The extra subquery is needed in MySQL, which refuses to read directly from the table it is deleting from.

### 161. Give different raises in one statement.

```sql
UPDATE emp SET salary = CASE
  WHEN dept_id = 1 THEN salary * 1.10
  WHEN dept_id = 2 THEN salary * 1.05
  ELSE salary END;
-- Aman 99000 | Neha 94500 | John 50000
```

**Trap:** Without `ELSE salary`, John's salary becomes NULL.

## Part O: Solve it aloud

### 162. R(A,B,C,D) with AB → CD and D → A. Which normal form?

**Say:** "B is never on a right side, so it is in every key. AB and BD both reach everything, so those are the keys. A, B and D are prime. In D → A, D is not a super key, so it is not BCNF, but A is prime, so it is in 3NF."

### 163. Is R1(A) R2(A) W1(A) W2(A) conflict serializable?

**Say:** "R2 comes before W1, so there is an edge T2 to T1. R1 comes before W2, so there is an edge T1 to T2. That is a cycle, so no. This is the lost update pattern."

### 164. 10,000 records, 4 per block. How many block reads with a sparse index?

**Say:** "10,000 by 4 is 2,500 data blocks, so the sparse index has 2,500 entries. With 50 entries in a block, that is 50 index blocks. Binary search takes 6 reads, plus 1 for the data block: 7. Without an index on a sorted file it is 12."

### 165. A relation has 4 attributes and one candidate key, A. How many super keys?

**Say:** "Every super key must contain A. Each of the other three attributes is in or out, so 2 to the power 3, which is 8."

### 166. E1 to E2 is one-to-many and E2 to E3 is many-to-many. Minimum tables?

**Say:** "Three entity tables, plus one junction table for the many-to-many. The one-to-many is only a foreign key in E2. So four."

## Part P: Rapid fire

| Question | Answer |
|---|---|
| Can a foreign key be NULL? | Yes, unless declared NOT NULL |
| Can a table have two primary keys? | No, but one key can have several columns |
| Can a foreign key point to a non-primary column? | Yes, if it is unique |
| How many clustered indexes per table? | One |
| Is every 3NF table in BCNF? | No |
| Is every BCNF table in 3NF? | Yes |
| Does 2PL prevent deadlock? | No, only the conservative form |
| Default isolation level in PostgreSQL? In MySQL InnoDB? | Read committed. Repeatable read |
| `COUNT` on an empty table? `SUM`? | 0. NULL |
| Does TRUNCATE fire row triggers? | No |
| Which NoSQL type is Redis? | Key-value |
| Do replicas help with writes? | No |
| Is RAID a backup? | No |
| What does a B+ tree have that a B-tree does not? | Linked leaves, and data only in the leaves |
| What does `NULL = NULL` give? | Unknown |

## Part Q: How to answer

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: Part Q: How to answer" style="--w:711px"><svg id="d6069b2bb6c09" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 711.25px;" viewBox="0 0 711.25 88" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#d6069b2bb6c09{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d6069b2bb6c09 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d6069b2bb6c09 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d6069b2bb6c09 .error-icon{fill:var(--d-fill-3);}#d6069b2bb6c09 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d6069b2bb6c09 .edge-thickness-normal{stroke-width:1px;}#d6069b2bb6c09 .edge-thickness-thick{stroke-width:3.5px;}#d6069b2bb6c09 .edge-pattern-solid{stroke-dasharray:0;}#d6069b2bb6c09 .edge-thickness-invisible{stroke-width:0;fill:none;}#d6069b2bb6c09 .edge-pattern-dashed{stroke-dasharray:3;}#d6069b2bb6c09 .edge-pattern-dotted{stroke-dasharray:2;}#d6069b2bb6c09 .marker{fill:var(--d-line);stroke:var(--d-line);}#d6069b2bb6c09 .marker.cross{stroke:var(--d-line);}#d6069b2bb6c09 svg{font-family:Inter Variable;font-size:14px;}#d6069b2bb6c09 p{margin:0;}#d6069b2bb6c09 .label{font-family:Inter Variable;color:var(--d-text);}#d6069b2bb6c09 .cluster-label text{fill:var(--d-text);}#d6069b2bb6c09 .cluster-label span{color:var(--d-text);}#d6069b2bb6c09 .cluster-label span p{background-color:transparent;}#d6069b2bb6c09 .label text,#d6069b2bb6c09 span{fill:var(--d-text);color:var(--d-text);}#d6069b2bb6c09 .node rect,#d6069b2bb6c09 .node circle,#d6069b2bb6c09 .node ellipse,#d6069b2bb6c09 .node polygon,#d6069b2bb6c09 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d6069b2bb6c09 .rough-node .label text,#d6069b2bb6c09 .node .label text,#d6069b2bb6c09 .image-shape .label,#d6069b2bb6c09 .icon-shape .label{text-anchor:middle;}#d6069b2bb6c09 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#d6069b2bb6c09 .rough-node .label,#d6069b2bb6c09 .node .label,#d6069b2bb6c09 .image-shape .label,#d6069b2bb6c09 .icon-shape .label{text-align:center;}#d6069b2bb6c09 .node.clickable{cursor:pointer;}#d6069b2bb6c09 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#d6069b2bb6c09 .arrowheadPath{fill:#0b0b0b;}#d6069b2bb6c09 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#d6069b2bb6c09 .flowchart-link{stroke:var(--d-line);fill:none;}#d6069b2bb6c09 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d6069b2bb6c09 .edgeLabel p{background-color:var(--d-fill-3);}#d6069b2bb6c09 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d6069b2bb6c09 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#d6069b2bb6c09 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#d6069b2bb6c09 .cluster text{fill:var(--d-text);}#d6069b2bb6c09 .cluster span{color:var(--d-text);}#d6069b2bb6c09 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#d6069b2bb6c09 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#d6069b2bb6c09 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#d6069b2bb6c09 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d6069b2bb6c09 rect.text{fill:none;stroke-width:0;}#d6069b2bb6c09 .icon-shape,#d6069b2bb6c09 .image-shape{background-color:var(--d-fill-3);text-align:center;}#d6069b2bb6c09 .icon-shape p,#d6069b2bb6c09 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#d6069b2bb6c09 .icon-shape .label rect,#d6069b2bb6c09 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d6069b2bb6c09 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#d6069b2bb6c09 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#d6069b2bb6c09 .node .neo-node{stroke:var(--d-border);}#d6069b2bb6c09 [data-look="neo"].node rect,#d6069b2bb6c09 [data-look="neo"].cluster rect,#d6069b2bb6c09 [data-look="neo"].node polygon{stroke:url(#d6069b2bb6c09-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d6069b2bb6c09 [data-look="neo"].swimlane.cluster rect{filter:none;}#d6069b2bb6c09 [data-look="neo"].node path{stroke:url(#d6069b2bb6c09-gradient);stroke-width:1px;}#d6069b2bb6c09 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d6069b2bb6c09 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d6069b2bb6c09 [data-look="neo"].node circle{stroke:url(#d6069b2bb6c09-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d6069b2bb6c09 [data-look="neo"].node circle .state-start{fill:#000000;}#d6069b2bb6c09 [data-look="neo"].icon-shape .icon{fill:url(#d6069b2bb6c09-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d6069b2bb6c09 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d6069b2bb6c09-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d6069b2bb6c09 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d6069b2bb6c09_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d6069b2bb6c09_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d6069b2bb6c09_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d6069b2bb6c09_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="d6069b2bb6c09_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d6069b2bb6c09_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d6069b2bb6c09_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d6069b2bb6c09_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d6069b2bb6c09_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d6069b2bb6c09_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d6069b2bb6c09_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="d6069b2bb6c09_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M135.594,44L139.76,44C143.927,44,152.26,44,159.927,44C167.594,44,174.594,44,178.094,44L181.594,44" id="d6069b2bb6c09-L_A_B_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A_B_0" data-points="W3sieCI6MTM1LjU5Mzc1LCJ5Ijo0NH0seyJ4IjoxNjAuNTkzNzUsInkiOjQ0fSx7IngiOjE4NS41OTM3NSwieSI6NDR9XQ==" data-look="classic" marker-end="url(#d6069b2bb6c09_flowchart-v2-pointEnd)"></path><path d="M329.875,44L334.042,44C338.208,44,346.542,44,354.208,44C361.875,44,368.875,44,372.375,44L375.875,44" id="d6069b2bb6c09-L_B_C_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_B_C_0" data-points="W3sieCI6MzI5Ljg3NSwieSI6NDR9LHsieCI6MzU0Ljg3NSwieSI6NDR9LHsieCI6Mzc5Ljg3NSwieSI6NDR9XQ==" data-look="classic" marker-end="url(#d6069b2bb6c09_flowchart-v2-pointEnd)"></path><path d="M520.734,44L524.901,44C529.068,44,537.401,44,545.068,44C552.734,44,559.734,44,563.234,44L566.734,44" id="d6069b2bb6c09-L_C_D_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_C_D_0" data-points="W3sieCI6NTIwLjczNDM3NSwieSI6NDR9LHsieCI6NTQ1LjczNDM3NSwieSI6NDR9LHsieCI6NTcwLjczNDM3NSwieSI6NDR9XQ==" data-look="classic" marker-end="url(#d6069b2bb6c09_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_A_B_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_B_C_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_C_D_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d6069b2bb6c09-flowchart-A-0" data-look="classic" transform="translate(71.796875, 44)"><rect class="basic label-container" style="" x="-63.796875" y="-36" width="127.59375" height="72"></rect><g class="label" style="" transform="translate(-33.796875, -21)"><rect></rect><foreignObject width="67.59375" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Define it<br>in one line</p></span></div></foreignObject></g></g><g class="node default" id="d6069b2bb6c09-flowchart-B-1" data-look="classic" transform="translate(257.734375, 44)"><rect class="basic label-container" style="" x="-72.140625" y="-36" width="144.28125" height="72"></rect><g class="label" style="" transform="translate(-42.140625, -21)"><rect></rect><foreignObject width="84.28125" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Give a<br>real example</p></span></div></foreignObject></g></g><g class="node default" id="d6069b2bb6c09-flowchart-C-2" data-look="classic" transform="translate(450.3046875, 44)"><rect class="basic label-container" style="" x="-70.4296875" y="-36" width="140.859375" height="72"></rect><g class="label" style="" transform="translate(-40.4296875, -21)"><rect></rect><foreignObject width="80.859375" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Name a trap<br>or trade-off</p></span></div></foreignObject></g></g><g class="node default" id="d6069b2bb6c09-flowchart-D-3" data-look="classic" transform="translate(636.9921875, 44)"><rect class="basic label-container" style="" x="-66.2578125" y="-36" width="132.515625" height="72"></rect><g class="label" style="" transform="translate(-36.2578125, -21)"><rect></rect><foreignObject width="72.515625" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Say where<br>you used it</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="d6069b2bb6c09-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d6069b2bb6c09-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d6069b2bb6c09-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

- If you do not know, say what you do know and reason from there.
- Never invent project numbers. The next question will be about them.
- In a design round, ask one clarifying question before you draw.
- In a SQL round, ask about ties, NULLs and duplicates before you write.

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [DBMS playlist](https://www.youtube.com/playlist?list=PLxCzCOWd7aiFAN6I8CuViBuCdJgiOkT2Y) by Gate Smashers, with corrections and additions.

</div>
