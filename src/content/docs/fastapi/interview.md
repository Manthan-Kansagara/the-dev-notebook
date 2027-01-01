---
title: "FastAPI interview questions"
description: "FastAPI interview questions: HTTP, async, validation, databases, login, testing and deployment."
sidebar: {"label":"Interview questions","order":2}
head: [{"tag":"style","content":"html:root{--hue:210}"}]
---

<nav class="doc-tabs" aria-label="FastAPI documents" data-pagefind-ignore><a href="/fastapi/handbook/">Handbook</a><a href="/fastapi/interview/" aria-current="true">Interview</a><a href="/fastapi/visual/">Visual guide</a><a href="/fastapi/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>FastAPI 0.168 and Pydantic 2.14</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/FastAPI_Interview_Answer_Guide.pdf">Interview questions PDF</a></p>

The method, then a spoken answer for every interview question.

## Part 1: The method
### 1.1 The shape of a good answer

Say the answer first, then the reason, then an example. Then stop and let the interviewer choose what happens next.

| Step | What you say | Example |
|---|---|---|
| Direct answer | One sentence that answers exactly what was asked | "No, a JWT is signed, not encrypted." |
| Reason | Why that is true | "The payload is only encoded, so anyone can read it." |
| Example or consequence | Something concrete | "So I never put personal data in it." |

### 1.2 Approach by question type

| Type | How to build the answer | Common mistake |
|---|---|---|
| Definition | What it is, what problem it solves, one example | Reciting history first |
| Difference | The one deciding difference, then when to pick each | Describing each separately and never comparing |
| How it works | The steps in order, a few sentences | Jumping into the middle |
| When to use | A rule, then one case where you would not | "It depends" with nothing after it |
| Yes or no | Say yes or no first, then why | Avoiding the word |
| Predict the output | State the output, then the rule that produces it | Guessing without reading every line |
| Debugging | Likely causes, how you would confirm, the fix | Naming a fix before finding the cause |
| Design | Clarify, outline, one trade-off, then ask what to expand | Listing every technology you know |
| Code review | The most serious problem first, then the fix | Starting with style |

### Predict the output: a worked example

Question: in an app that declares `/books/{book_id}` with an integer id before `/books/export`, what does `GET /books/export` return?

Say: "A 422. Routes are matched in declaration order, so export is read as a book id and fails to convert." Then offer the fix: declare the fixed path first.

### 1.3 How deep to go

| Level | Rough time | Content | Use for |
|---|---|---|---|
| 1 | About 10 seconds | The fact | Quick checks: "What does 201 mean?" |
| 2 | About 30 seconds | Fact, reason, example | Most junior questions |
| 3 | 1 to 2 minutes | Plus how it works or a trade-off | "How" and debugging questions |
| 4 | 3 to 5 minutes | Clarify, outline, details, trade-offs | Design questions |

The times are guides, not rules.

<div class="figure-wrap"><img class="figure" src="/img/fastapi/depth.webp" width="1379" height="883" loading="lazy" decoding="async" alt="Diagram: 1.3 How deep to go"></div>

### 1.4 Where to stop

Stop when you have answered the question and given one piece of support.

| Signals that mean go deeper | Signals that mean stop |
|---|---|
| "Can you say more about that?" | "Okay, good" or "Right" |
| A follow-up on a word you used | They look at the next question |
| "How would that work in production?" | They start typing or writing |
| "What happens if ...?" | They begin to speak |
| Silence with attention | They repeat your conclusion back |

If unsure, ask: "Would you like me to go into how that works?"

### 1.5 Weak, good and too much

Question: what is the difference between `def` and `async def` endpoints?

| Version | Answer | Why |
|---|---|---|
| Weak | "async is faster." | Not true in general, and no reason |
| Good | "FastAPI runs def in a worker thread and async def on the event loop. So inside async def I only call things I can await; with a synchronous database driver I use def." | Direct, correct, gives a rule |
| Too much | The same, followed by the history of asyncio, the GIL, ASGI internals and event loop implementations | The point is lost and the interviewer cannot steer |

Question: how would you store passwords?

| Version | Answer | Why |
|---|---|---|
| Weak | "Encrypt them." | Encryption can be reversed; this is wrong |
| Good | "Hash them with a slow algorithm such as Argon2id, using a maintained library that adds a salt. I never store or log the password." | Correct and complete for the question |
| Too much | The same, followed by every algorithm's parameters and the history of breaches | Answers questions that were not asked |

### 1.6 Coding tasks

1. Repeat the task in your own words and ask about inputs, errors and limits.
2. Say your plan in two or three sentences before typing.
3. Write the smallest version that works, then improve it.
4. Speak while you work: what you are doing and why.
5. Test it with a normal case, a bad input and a missing item.
6. Say what you would add for production, without building all of it.

For a FastAPI task, a good order is: request and response models, the route with the right status code, validation and errors, then a TestClient test.

### 1.7 When you do not know

Do not invent an answer. Say what you do know, how you would find out, and what you would guess, clearly marked as a guess.

"I have not used that directly. I know it solves a similar problem to BackgroundTasks, but durably. I would check how it handles retries before relying on it."

If you realise you said something wrong, correct it plainly: "Let me fix that. It is 403, not 401, because the user is already logged in."

## Chapter 1: HTTP, REST and APIs

Each entry gives the type and depth, an answer to say aloud, what to add if they are interested, where to stop, and the likely follow-up. The numbers are the same as in the handbook. For Level 3 and 4 questions, 'Say' is only your opening of about 30 seconds: carry on with the next part and the follow-up as the interviewer asks.

### 1. What is an API, and what makes an API a web API?

*Q1.I1 · Definition · Level 2 (about 30 seconds)*

**Say:** An API is a contract that lets one program use another without knowing how it is built inside. A web API offers that contract over HTTP, so a client sends a request and gets back a response, usually JSON.

**If interested:** The point of the contract is that either side can change its internals without breaking the other.

**Stop:** Stop after the contract idea and the HTTP part.

**Follow-up:** What is included in an API contract? **Answer:** The paths, methods, inputs, outputs and errors.

### 2. When should a value be a path parameter and when should it be a query parameter?

*Q1.I2 · When to use · Level 2 (about 30 seconds)*

**Say:** I use a path parameter for the identity of a resource, like books slash 42. I use query parameters to filter, sort or page a result, like books with a rating of 5.

**If interested:** If the resource makes no sense without the value, it belongs in the path.

**Stop:** One example of each is enough.

**Follow-up:** Can a path parameter be optional? **Answer:** Not usefully, because the URL would no longer match the route. Make it a query parameter instead.

### 3. What does each class of HTTP status code (1xx to 5xx) mean?

*Q1.I3 · Definition · Level 1 (about 10 seconds)*

**Say:** One hundreds are informational, two hundreds mean success, three hundreds redirect, four hundreds mean the client has to change something, and five hundreds mean the server failed.

**If interested:** Common ones are 200, 201, 204, 401, 403, 404, 409, 422, 429 and 500.

**Stop:** Do not list every code unless asked.

**Follow-up:** Which status code class should alert the on-call engineer? **Answer:** Mainly a rising rate of 5xx responses.

### 4. What is JSON serialisation, and where does it happen in a FastAPI application?

*Q1.I4 · Definition · Level 1 (about 10 seconds)*

**Say:** It is turning objects into JSON text so they can travel. FastAPI does it for me when a route returns a dictionary or a Pydantic model.

**If interested:** Types JSON does not have, such as dates and decimals, need a rule: dates normally become ISO 8601 strings.

**Stop:** Stop after what it is and where FastAPI does it.

**Follow-up:** How are dates carried in JSON? **Answer:** As strings, normally in ISO 8601 format.

### 5. What is the difference between the HTTP methods PUT, PATCH and POST?

*Q1.I5 · Difference · Level 3 (1 to 2 minutes)*

**Say:** PUT replaces the whole resource at a URL I already know, and sending it twice leaves the same state. PATCH changes only part of it, and is not automatically safe to repeat. POST asks the server to process something, typically to create a new item, so repeating it can create duplicates.

**If interested:** This matters for retries: a client can retry PUT safely, but POST needs an idempotency key.

**Stop:** After the three definitions and the retry point, wait.

**Follow-up:** Can you give an example of a PATCH request that is not idempotent? **Answer:** "Add 1 to the quantity": every repeat changes the result again.

### 6. What is the difference between the status codes 401 and 403?

*Q1.I6 · Difference · Level 2 (about 30 seconds)*

**Say:** 401 means the server does not know who you are: credentials are missing or invalid. 403 means the request is understood and you are not allowed to do it.

**If interested:** A 401 response should name the authentication scheme in the WWW-Authenticate header.

**Stop:** Stop after the contrast.

**Follow-up:** Why might an API return 404 instead of 403 for another user's resource? **Answer:** To avoid revealing that a private resource exists.

### 7. What is the difference between the status codes 400 and 422, and which does FastAPI use for validation errors?

*Q1.I7 · Difference · Level 2 (about 30 seconds)*

**Say:** 400 means the request itself is malformed. 422 means it was understood but its content is not acceptable. FastAPI uses 422 for validation errors, including broken JSON.

**If interested:** The 422 body lists every error with its location, type and message.

**Stop:** Stop once you have said which one FastAPI uses.

**Follow-up:** Can you change the 422 response that FastAPI sends for invalid input? **Answer:** Yes, by registering a handler for RequestValidationError.

### 8. What does it mean that HTTP is stateless, and if the server is stateless, where is the login kept?

*Q1.I8 · How it works · Level 3 (1 to 2 minutes)*

**Say:** Stateless means each request carries everything needed to understand it, so the server keeps no memory of the conversation. For login, the client sends a credential, such as a token, with every request. The server can still store data like users or revoked tokens in a database.

**If interested:** Because no request depends on a particular server's memory, I can add more instances behind a load balancer.

**Stop:** Stop after the login part; it is the real question.

**Follow-up:** Why does statelessness help an application to scale? **Answer:** Any instance can serve any request.

### 9. What is OpenAPI, and how does FastAPI use it?

*Q1.I9 · Definition · Level 2 (about 30 seconds)*

**Say:** OpenAPI is a machine-readable description of an HTTP API. FastAPI builds it from my routes and type hints and uses it to serve the interactive documentation at /docs and /redoc.

**If interested:** The same file can generate client libraries and contract tests.

**Stop:** Stop unless asked about production exposure.

**Follow-up:** Should a production service expose the /docs page? **Answer:** It is a deliberate decision. You can disable it with FastAPI(docs_url=None, redoc_url=None, openapi_url=None).

### 10. How do you make a POST request safe for a client to retry?

*Q1.I10 · Design · Level 4 (3 to 5 minutes)*

**Say:** I ask the client to send a unique idempotency key with the request. On the server I save the key, a fingerprint of the request and the result. If the same key arrives again, I return the saved result instead of doing the work twice. A unique constraint in the database makes this safe when two requests arrive together.

**If interested:** If the same key comes with a different body, I reject it. I keep keys longer than the client's retry window.

**Stop:** Give the key, store and replay idea first; go into races only if they nod or ask.

**Follow-up:** What should happen if a retry arrives while the first request is still running? **Answer:** Record the key as in progress and answer 409. Keep keys for longer than the client's retry window.

### 11. Is your API really RESTful? How would you justify your answer?

*Q1.I11 · Yes or no · Level 2 (about 30 seconds)*

**Say:** Honestly, it is REST-style rather than fully RESTful. It uses resources, HTTP methods, status codes and stateless requests, but it does not use hypermedia links to drive the client.

**If interested:** That is true of most APIs described as REST.

**Stop:** Do not defend a label; stop after the honest answer.

**Follow-up:** What are the REST architectural constraints? **Answer:** See section 1.2.8.

### 12. How do you change a published API without breaking existing clients?

*Q1.I12 · Design · Level 3 (1 to 2 minutes)*

**Say:** I only add things: new optional fields and new endpoints. I never change the meaning of an existing field. When a breaking change is unavoidable, I publish a new version, announce a retirement date for the old one and watch who still uses it.

**If interested:** Contract tests against the OpenAPI schema catch accidental breaks.

**Stop:** Stop after the additive rule and versioning.

**Follow-up:** How do you find out who still uses the old version? **Answer:** Log or count requests per version and client.

### 13. A report takes three minutes to generate. How would you design the endpoints for it?

*Q1.I13 · Design · Level 4 (3 to 5 minutes)*

**Say:** I would not keep the request open. POST /reports returns 202 Accepted with a Location header pointing at the new report. A worker builds it in the background, and GET on that URL returns pending, done or failed.

**If interested:** The job state should be durable, so a restart does not lose it.

**Stop:** Outline the three steps, then ask if they want queue details.

**Follow-up:** Apart from polling, how could the client learn that the report is finished? **Answer:** Through a webhook or server-sent events.

### 14. Customers report that their orders are being created twice. What do you check?

*Q1.I14 · Debugging · Level 3 (1 to 2 minutes)*

**Say:** First I check the server logs for the same order arriving twice. Then I look at the sources of repeats: client retries, double clicks and proxy retries. Finally I check whether there is an idempotency key or a unique constraint, which is usually the real fix.

**If interested:** Disabling the button helps users but does not protect the API.

**Stop:** Stop after how you would confirm and how you would fix.

**Follow-up:** What if the client cannot send an idempotency key? **Answer:** I use a business rule with a unique constraint, such as one order per cart.

### 15. A browser application fails on an OPTIONS request although the same call works with curl. Why?

*Q1.I15 · Debugging · Level 3 (1 to 2 minutes)*

**Say:** The browser sends a preflight OPTIONS request first and the server is not answering it with the right CORS headers. curl does not enforce CORS, so it works there. I would add CORS middleware with the exact allowed origins.

**If interested:** CORS is a browser rule, not protection for the API.

**Stop:** Stop after the cause and the fix.

**Follow-up:** Why does the browser send a preflight? **Answer:** The request is not a simple one, for example it has an Authorization header or a JSON content type.

### 16. Is DELETE still idempotent if a second identical request returns 404?

*Q1.I16 · Yes or no · Level 2 (about 30 seconds)*

**Say:** Yes. Idempotent is about the effect on the server: after one delete or five, the item is gone. The responses are allowed to differ.

**If interested:** Some APIs return 204 every time; either choice is fine if documented.

**Stop:** One sentence of reasoning, then stop.

**Follow-up:** Which methods are safe as well as idempotent? **Answer:** GET, HEAD and OPTIONS, which are meant to change nothing.

### 17. Are FastAPI endpoints declared with async def the same thing as "asynchronous APIs"?

*Q1.I17 · Yes or no · Level 2 (about 30 seconds)*

**Say:** No. async def describes how my Python code runs on the server. An asynchronous API is about the contract, where the client gets an acknowledgement now and the result later.

**If interested:** A def endpoint can implement an asynchronous API by returning 202.

**Stop:** Stop after separating the two meanings.

**Follow-up:** What status does an accepted job return? **Answer:** 202, with a location where the client can check progress.

### 18. Does HTTPS hide the URL of a request, and who can still see it?

*Q1.I18 · Yes or no · Level 2 (about 30 seconds)*

**Say:** In transit, yes: the path and query are encrypted. But the server, any proxy that terminates TLS, logs and browser history can still see them.

**If interested:** That is why secrets never go in a URL.

**Stop:** Stop after the secrets point.

**Follow-up:** So where should a secret go? **Answer:** In a header or the request body, over HTTPS.

### 19. In the course repository, what is wrong with the route POST /books/create_book?

*Q1.I19 · Code review · Level 2 (about 30 seconds)*

**Say:** The URL contains a verb that repeats the method, it returns 200 with null instead of 201 with the new book, and it takes a raw Body, so nothing is validated.

**If interested:** I would make it POST /books with a Pydantic model and return 201 with a Location header.

**Stop:** Name the problems, then offer the fix in one line.

**Follow-up:** What would you return for a duplicate title? **Answer:** 409, if titles must be unique.

### 20. In the course repository, why is it wrong for Project 3's admin routes to answer 401 to a normal logged-in user?

*Q1.I20 · Code review · Level 2 (about 30 seconds)*

**Say:** The user is already authenticated, so the right answer is 403. A 401 tells the client to log in again, and it could loop.

**If interested:** The check belongs in one admin dependency, not in every route.

**Stop:** Stop after the loop consequence.

**Follow-up:** When would 404 be better than 403? **Answer:** When even the existence of the resource should stay hidden.

## Chapter 2: Concurrency and Async

### 21. What is the difference between concurrency and parallelism?

*Q2.I1 · Difference · Level 2 (about 30 seconds)*

**Say:** Concurrency is making progress on several tasks by switching between them. Parallelism is actually running them at the same instant, which needs more than one core or machine.

**If interested:** asyncio gives concurrency in a single thread; processes give parallelism.

**Stop:** Stop after the contrast and one example.

**Follow-up:** Which of the two does asyncio provide? **Answer:** Concurrency, in a single thread.

### 22. What is a coroutine in Python?

*Q2.I2 · Definition · Level 2 (about 30 seconds)*

**Say:** A coroutine is a function that can pause and resume. I define it with async def, and calling it only creates an object; it runs when it is awaited or scheduled.

**If interested:** While it is paused at an await, other coroutines run.

**Stop:** Do not explain the event loop unless asked.

**Follow-up:** What happens if a coroutine is never awaited? **Answer:** It does not run, and Python warns "coroutine was never awaited".

### 23. What is the event loop?

*Q2.I3 · Definition · Level 2 (about 30 seconds)*

**Say:** It is the scheduler inside an async program. It runs one coroutine at a time and, when that one waits for I/O, switches to another that is ready.

**If interested:** Anything that blocks without awaiting stops the whole loop.

**Stop:** Mention blocking once and stop.

**Follow-up:** Can a program have more than one event loop? **Answer:** Yes, one per thread, and each server process has its own.

### 24. What is the difference between a FastAPI endpoint declared with def and one declared with async def?

*Q2.I4 · Difference · Level 3 (1 to 2 minutes)*

**Say:** FastAPI runs a def endpoint in a worker thread, so blocking code there does not stop other requests. An async def endpoint runs directly on the event loop, so inside it I must only call things I can await.

**If interested:** If my database driver is synchronous, def is usually the right choice.

**Stop:** Give the rule for choosing, then stop.

**Follow-up:** Is it wrong to use def in FastAPI, and how many worker threads are available? **Answer:** It is not wrong. By default there are 40 threads per process.

### 25. What happens when blocking code runs inside an async def endpoint?

*Q2.I5 · Debugging · Level 3 (1 to 2 minutes)*

**Say:** It blocks the event loop, so every request in that process waits, including health checks. In a test with ten requests of one second each, they took about ten seconds instead of one.

**If interested:** The fix is an async library, a def endpoint, or moving the call to a thread.

**Stop:** State the symptom and the fix.

**Follow-up:** How would you prove it is blocked? **Answer:** Time concurrent requests, or time a trivial endpoint while the slow one runs.

### 26. What is the difference between asyncio.gather and asyncio.TaskGroup?

*Q2.I6 · Difference · Level 3 (1 to 2 minutes)*

**Say:** Both run several awaitables at once. If one fails, gather passes the error on but leaves the others running, while TaskGroup cancels the rest and raises an exception group.

**If interested:** I prefer TaskGroup when the tasks only make sense together.

**Stop:** Stop after the failure behaviour; that is the point.

**Follow-up:** What does return_exceptions=True do in asyncio.gather? **Answer:** It returns exceptions as results, which you must then check yourself.

### 27. Do threads speed up CPU-bound Python code?

*Q2.I7 · Yes or no · Level 2 (about 30 seconds)*

**Say:** In the standard Python build, no, because the global interpreter lock lets only one thread execute Python code at a time. I would use processes, a library that releases the lock, or move the work to a worker.

**If interested:** Free-threaded builds exist, but I would check my dependencies first.

**Stop:** Stop after the alternatives.

**Follow-up:** Do threads help at all then? **Answer:** Yes, for waiting on I/O, because the lock is released while waiting.

### 28. How does task cancellation work in asyncio?

*Q2.I8 · How it works · Level 3 (1 to 2 minutes)*

**Say:** Cancelling a task raises CancelledError inside it at the point where it is awaiting. It should clean up in a finally block and let the error continue. Timeouts are built on this.

**If interested:** Swallowing CancelledError breaks timeouts and shutdown.

**Stop:** Stop after clean up and re-raise.

**Follow-up:** Can you cancel a function that is running in a thread? **Answer:** Not this way; the function keeps running.

### 29. How would you limit calls to a provider that enforces a rate limit?

*Q2.I9 · Design · Level 3 (1 to 2 minutes)*

**Say:** A semaphore limits how many calls are in flight. A limit per minute needs a rate limiter, and if I run several processes it has to be shared, for example in Redis. I also respect retry-after and back off.

**If interested:** Those are two different limits, and providers often have both.

**Stop:** Make the in-flight versus per-minute distinction and stop.

**Follow-up:** What should happen when a request is rejected with 429? **Answer:** Wait, using retry-after if given, then retry a limited number of times.

### 30. How do you use a blocking library from async code?

*Q2.I10 · How it works · Level 2 (about 30 seconds)*

**Say:** I run it in a thread with asyncio.to_thread, or Starlette's run_in_threadpool, and await the result. Or I simply declare the endpoint with def.

**If interested:** The thread is occupied for the whole call, so the pool can fill up.

**Stop:** Stop after the method and its cost.

**Follow-up:** What is the cost of moving a blocking call to a thread? **Answer:** A thread is occupied for the whole duration of the call.

### 31. All endpoints of a service, including /health, become slow at the same moment. Why might that happen?

*Q2.I11 · Debugging · Level 3 (1 to 2 minutes)*

**Say:** When even a trivial endpoint slows down, I suspect something shared: a blocked event loop or an exhausted pool. I look for synchronous calls inside async def and check how long requests wait for connections.

**If interested:** A sampling profiler shows where a blocked loop is stuck.

**Stop:** Name the two suspects and how to confirm them.

**Follow-up:** Which metric would show it first? **Answer:** Latency rising on all endpoints, including ones that do no work.

### 32. A page calls five downstream services and takes 2.5 seconds. How would you make it faster?

*Q2.I12 · Design · Level 3 (1 to 2 minutes)*

**Say:** First I measure each call. Independent calls I run concurrently, so the time becomes roughly the slowest one. I give each a timeout, let optional ones fail without failing the page, and cache what rarely changes.

**If interested:** Concurrency does not help calls that depend on each other's results.

**Stop:** Stop after concurrency, timeouts and caching.

**Follow-up:** What if one optional call times out? **Answer:** Return the page without that part and log it.

### 33. The stock of a product became negative. Why can this happen, and how do you fix it?

*Q2.I13 · Debugging · Level 4 (3 to 5 minutes)*

**Say:** Two requests both checked the stock, both saw one item, and both sold it. The check and the update were separate steps with an await between them or in another process. I make it one atomic database statement, update where stock is greater than zero, and check that a row changed.

**If interested:** A row lock or a CHECK constraint are other protections. An in-memory lock works only within one process.

**Stop:** Explain the race, give the atomic update, and stop.

**Follow-up:** Would an asyncio lock be enough? **Answer:** Only within one process; several workers need the database to enforce it.

### 34. Does writing await make operations run in parallel?

*Q2.I14 · Yes or no · Level 1 (about 10 seconds)*

**Say:** No. await just waits for one thing while letting others run. To overlap work I have to start several tasks, for example with gather.

**If interested:** Three awaits in a row take the sum of their times.

**Stop:** Stop after that.

**Follow-up:** What runs the coroutines you gather? **Answer:** The same event loop, as tasks.

### 35. Does using async code remove the need to run more than one worker process?

*Q2.I15 · Yes or no · Level 2 (about 30 seconds)*

**Say:** No. One event loop uses about one CPU core for Python code, so I still run several processes to use the machine and to survive a crash.

**If interested:** In containers this is often one process per container and several containers.

**Stop:** Stop after the one-core point.

**Follow-up:** How do you choose the number of processes? **Answer:** Start near the number of cores and confirm with load tests and memory limits.

### 36. In the course repository, why is it a problem that read_all is async def and calls db.query?

*Q2.I16 · Code review · Level 2 (about 30 seconds)*

**Say:** db.query is synchronous, so inside async def it runs on the event loop and blocks every other request while the database works.

**If interested:** Changing it to def moves it to a thread; in a measurement ten requests went from 2.1 to 0.3 seconds.

**Stop:** Give the reason and the one-word fix.

**Follow-up:** Would async def be right with an async driver? **Answer:** Yes, as long as every database call is awaited.

### 37. In the course repository, why is login_for_access_token the most important function to move off the event loop?

*Q2.I17 · Code review · Level 2 (about 30 seconds)*

**Say:** Login verifies a password hash, which is deliberately slow and uses CPU. On the event loop, every login stalls all other requests.

**If interested:** Declaring it def is the simple fix.

**Stop:** Stop after why hashing is slow on purpose.

**Follow-up:** What else helps under heavy login traffic? **Answer:** Rate limiting, which also slows password guessing.

## Chapter 3: First Application, Routing and Parameters

### 38. What is FastAPI?

*Q3.I1 · Definition · Level 1 (about 10 seconds)*

**Say:** FastAPI is a Python framework for building APIs from type hints, built on Starlette for the web layer and Pydantic for validation.

**If interested:** From one declaration I get parsing, validation and documentation.

**Stop:** One or two sentences.

**Follow-up:** What do Starlette and Pydantic each contribute to FastAPI? **Answer:** Starlette handles the web layer; Pydantic validates data.

### 39. What is Uvicorn, and how is it related to FastAPI?

*Q3.I2 · Definition · Level 2 (about 30 seconds)*

**Say:** Uvicorn is an ASGI server. It handles the network and HTTP and calls my application; FastAPI is that application.

**If interested:** In production there is usually a proxy or platform in front of it.

**Stop:** Stop after the server versus application split.

**Follow-up:** Can FastAPI serve HTTP requests by itself? **Answer:** No, it needs an ASGI server.

### 40. What is the difference between a path parameter and a query parameter in FastAPI?

*Q3.I3 · Difference · Level 1 (about 10 seconds)*

**Say:** A path parameter is part of the URL path and identifies something. A query parameter comes after the question mark and filters or adjusts the result.

**If interested:** FastAPI treats a name found in the path template as a path parameter and other simple types as query parameters.

**Stop:** One example and stop.

**Follow-up:** What type is a query parameter when it arrives? **Answer:** Text; FastAPI converts it to the declared type or returns 422.

### 41. Why does the order in which routes are declared matter?

*Q3.I4 · How it works · Level 2 (about 30 seconds)*

**Say:** Routes are checked in the order they were declared and the first match wins. So a fixed path like books slash mine must come before books slash id.

**If interested:** Otherwise the word is treated as an id, giving a 422 or the wrong handler.

**Stop:** Give the example and stop.

**Follow-up:** How would you detect this mistake? **Answer:** A test that calls the fixed path and checks the response.

### 42. How does FastAPI decide where the value of a function parameter comes from?

*Q3.I5 · How it works · Level 2 (about 30 seconds)*

**Say:** If the name is in the path, it is a path parameter. Explicit markers such as Header or Body decide next. A Pydantic model is read from the body, and remaining simple types come from the query string.

**If interested:** Depends parameters are resolved by running the dependency.

**Stop:** Give the order of rules, no more.

**Follow-up:** What if a body has only one model? **Answer:** By default the model's fields are the whole body, not nested under the parameter name.

### 43. Why should parameters be declared with Annotated?

*Q3.I6 · When to use · Level 2 (about 30 seconds)*

**Say:** Annotated attaches the validation and source information to the type, so the default stays a real Python default. I can also give the whole thing a name and reuse it.

**If interested:** The documentation recommends it over the older style.

**Stop:** Stop after honest defaults and reuse.

**Follow-up:** Is the older parameter style without Annotated deprecated? **Answer:** The documentation calls it the older alternative; this handbook found no statement that it is deprecated.

### 44. How do you accept several values for the same query parameter name?

*Q3.I7 · How it works · Level 1 (about 10 seconds)*

**Say:** I annotate it as a list of strings with Query, and the client repeats the name, like tag equals a and tag equals b.

**If interested:** Without Query, a list would be read from the body.

**Stop:** Stop after the example.

**Follow-up:** What does the client get if it sends none? **Answer:** The default, such as an empty list, or a 422 if it is required.

### 45. What is ASGI, and why does FastAPI not use WSGI?

*Q3.I8 · Difference · Level 3 (1 to 2 minutes)*

**Say:** ASGI is the asynchronous interface between Python servers and applications. WSGI handles one request per call, synchronously. ASGI allows async code and long-lived connections such as WebSockets.

**If interested:** An ASGI application is an async callable taking scope, receive and send.

**Stop:** Stop after why async and WebSockets need it.

**Follow-up:** What are the three arguments of an ASGI application? **Answer:** scope, receive and send.

### 46. What happens between the arrival of a request and the call of your function?

*Q3.I9 · How it works · Level 3 (1 to 2 minutes)*

**Say:** The server builds the ASGI scope, the middleware runs, the router finds the first matching route, dependencies are resolved and inputs validated, then my function runs. Its return value is validated, serialised and sent back through the middleware.

**If interested:** If validation fails, my function is never called and the client gets 422.

**Stop:** Walk the steps once; expand one only if asked.

**Follow-up:** At which step does a 404 happen? **Answer:** At routing, before dependencies and validation.

### 47. How would you version an API?

*Q3.I10 · Design · Level 2 (about 30 seconds)*

**Say:** Usually a path prefix like /v1, because it is visible and easy to route and test. A header keeps URLs clean but is harder to try by hand. I version only for breaking changes.

**If interested:** With APIRouter the prefix is set in one place.

**Stop:** Give your choice and one reason.

**Follow-up:** How long do you keep the old version? **Answer:** Until a date announced in advance, after checking usage.

### 48. A route returns 404 although its function exists in the code. What are the likely reasons?

*Q3.I11 · Debugging · Level 2 (about 30 seconds)*

**Say:** I would check that the router is included in the app, that the prefix and trailing slash match, and that the running server has the latest code.

**If interested:** The /docs page shows every path that really exists.

**Stop:** Three checks, then stop.

**Follow-up:** Can a trailing slash matter? **Answer:** Yes; by default FastAPI redirects to the declared form, which can confuse some clients.

### 49. A newly added route /books/export returns a 422 error that mentions book_id. Why?

*Q3.I12 · Debugging · Level 2 (about 30 seconds)*

**Say:** The route with book_id was declared first, so the word export was matched as a book id and failed to convert to a number.

**If interested:** Declare /books/export before /books/{book_id}.

**Stop:** Cause and fix, two sentences.

**Follow-up:** What status would the client have seen? **Answer:** 422, saying the value is not a valid integer.

### 50. Is a parameter typed str | None automatically optional?

*Q3.I13 · Yes or no · Level 2 (about 30 seconds)*

**Say:** No. The type only says it may be None. It is optional only if it has a default value.

**If interested:** str or None with no default means the client must send something.

**Stop:** Stop after the default rule.

**Follow-up:** How do you express required but nullable? **Answer:** A type that allows None with no default.

### 51. In Project 1 of the course repository, why does the route /books/byauthor/ work at all?

*Q3.I14 · Code review · Level 2 (about 30 seconds)*

**Say:** Only because it is declared before the route with a path parameter at that position. If the order changed, byauthor would be read as the parameter.

**If interested:** Relying on order is fragile; one route with query filters is clearer.

**Stop:** Stop after naming declaration order.

**Follow-up:** How would you merge them? **Answer:** One route with optional query parameters for each filter.

## Chapter 4: Pydantic v2 and Data Validation

### 52. What is Pydantic?

*Q4.I1 · Definition · Level 1 (about 10 seconds)*

**Say:** Pydantic validates and serialises data using Python type hints. FastAPI uses it for request and response data.

**If interested:** The core is written in Rust in version 2.

**Stop:** One or two sentences.

**Follow-up:** Why does FastAPI use Pydantic? **Answer:** To get parsing, error messages and documentation from a single declaration.

### 53. What is the difference between a required field and a nullable field?

*Q4.I2 · Difference · Level 2 (about 30 seconds)*

**Say:** Required means the field must be present. Nullable means null is an accepted value. They are independent: a field can be required and nullable.

**If interested:** A default makes a field optional; adding None to the type makes it nullable.

**Stop:** Give the combination example and stop.

**Follow-up:** And optional but not nullable? **Answer:** A default value with a type that does not allow None.

### 54. What does the model_dump method do?

*Q4.I3 · Definition · Level 1 (about 10 seconds)*

**Say:** It turns a model instance into a dictionary. There is model_dump_json for a JSON string.

**If interested:** exclude_unset and exclude_none control what is included.

**Stop:** One sentence.

**Follow-up:** What does mode json do? **Answer:** It converts values such as dates into JSON-safe types.

### 55. What is the difference between a field validator and a model validator?

*Q4.I4 · Difference · Level 2 (about 30 seconds)*

**Say:** A field validator checks or changes one field. A model validator sees the whole object, so it is for rules involving several fields, such as end date after start date.

**If interested:** Both can run before or after type conversion.

**Stop:** Stop after the date example.

**Follow-up:** Where does the error appear for a model validator? **Answer:** At the model level rather than on one field.

### 56. What is type coercion in Pydantic, and when can it cause problems?

*Q4.I5 · Definition · Level 2 (about 30 seconds)*

**Say:** Coercion is converting compatible input to the declared type, such as the string 7 to the number 7. It is convenient but can hide client mistakes.

**If interested:** Strict mode turns it off where exact types matter.

**Stop:** One example of each side.

**Follow-up:** Is true accepted as an integer? **Answer:** In the default lax mode yes, as 1; strict mode rejects it.

### 57. Why should request models and response models be separate?

*Q4.I6 · When to use · Level 3 (1 to 2 minutes)*

**Say:** Because what a client may send differs from what I store and what I return. A separate input model stops them setting fields like role, and a separate output model stops me leaking fields like the password hash.

**If interested:** It also lets the database change without changing the public contract.

**Stop:** Give both directions and stop.

**Follow-up:** Which attack do separate request models prevent? **Answer:** Mass assignment, also called over-posting.

### 58. How do you implement a partial update with Pydantic?

*Q4.I7 · How it works · Level 3 (1 to 2 minutes)*

**Say:** I make all fields optional in an update model and apply only the fields that were actually sent, using model_dump with exclude_unset.

**If interested:** An explicit null is different from a missing field, so I decide whether it clears the value or is rejected.

**Stop:** Stop after exclude_unset; raise null only if asked.

**Follow-up:** How should an explicit null in a partial update be treated? **Answer:** Decide deliberately whether it means "clear this field" or is rejected.

### 59. What is the difference between a "before" validator and an "after" validator?

*Q4.I8 · Difference · Level 2 (about 30 seconds)*

**Say:** A before validator receives the raw input, which could be any type. An after validator receives the converted value, so it is simpler and safer to write.

**If interested:** I use before mainly to normalise unusual input formats.

**Stop:** Stop after the contrast.

**Follow-up:** What must an after validator return? **Answer:** The value, possibly changed; forgetting it sets the field to None.

### 60. How do you build a Pydantic model from an ORM object?

*Q4.I9 · How it works · Level 2 (about 30 seconds)*

**Say:** I set from_attributes on the model config and call model_validate with the object. It then reads attributes instead of dictionary keys.

**If interested:** Reading a lazy relationship there can trigger queries, or fail with an async session.

**Stop:** Stop unless they ask about relationships.

**Follow-up:** What can go wrong when a Pydantic model reads an ORM object? **Answer:** Accessing a lazy relationship during validation triggers extra queries, or fails with an async session.

### 61. What changed in Pydantic version 2?

*Q4.I10 · Definition · Level 2 (about 30 seconds)*

**Say:** A Rust core that is much faster, renamed methods such as model_dump and model_validate, new field_validator and model_validator decorators, and ConfigDict instead of the Config class.

**If interested:** orm_mode became from_attributes.

**Stop:** Three or four changes are enough.

**Follow-up:** How would you migrate old code? **Answer:** Upgrade in steps, run the tests and watch for deprecation warnings.

### 62. Users managed to change their own role through a profile update endpoint. How can this happen?

*Q4.I11 · Debugging · Level 3 (1 to 2 minutes)*

**Say:** The update input accepted role, or the code copied the whole request into the record. That is mass assignment. I would use a model with only the editable fields and forbid extra ones.

**If interested:** Role changes belong in a separate admin-only endpoint.

**Stop:** Name the attack, give the fix.

**Follow-up:** What does forbidding extra fields do? **Answer:** The request fails with 422 instead of silently ignoring them.

### 63. Why can a price computed as 0.1 + 0.2 be wrong, and what type should you use for money?

*Q4.I12 · Debugging · Level 2 (about 30 seconds)*

**Say:** Floating point cannot store most decimal fractions exactly, so 0.1 plus 0.2 is not exactly 0.3. For money I use Decimal, or whole numbers of the smallest unit.

**If interested:** The database column should be numeric, not float.

**Stop:** Stop after Decimal.

**Follow-up:** How does Decimal appear in JSON? **Answer:** Pydantic serialises it as a string by default.

### 64. Does declaring a password as SecretStr stop it from appearing anywhere?

*Q4.I13 · Yes or no · Level 2 (about 30 seconds)*

**Say:** No. It only hides the value when the model is printed or serialised normally. Once I call get_secret_value, or if the raw request is logged, it can still leak.

**If interested:** A default 422 response can echo the rejected input.

**Stop:** Give one leak path and stop.

**Follow-up:** How do you stop the value appearing in 422 errors? **Answer:** Use a custom validation error handler that removes the input.

### 65. In the course repository, what would Optional[int] without a default value mean for a request field?

*Q4.I14 · Code review · Level 2 (about 30 seconds)*

**Say:** The client must send the field, though the value may be null. To make it optional it needs a default.

**If interested:** The repository's BookRequest gives a default, so there it is optional.

**Stop:** Stop after required but nullable.

**Follow-up:** How would you write it as optional? **Answer:** Give it a default of None.

## Chapter 5: Responses and Error Handling

### 66. How do you return a 404 Not Found response in FastAPI?

*Q5.I1 · How it works · Level 1 (about 10 seconds)*

**Say:** I raise HTTPException with status 404 and a short detail message.

**If interested:** It must be raised, not returned.

**Stop:** One sentence.

**Follow-up:** What does the body look like? **Answer:** A JSON object with a detail field.

### 67. What is a response model used for?

*Q5.I2 · Definition · Level 2 (about 30 seconds)*

**Say:** It defines what the endpoint may send back. FastAPI validates the returned data against it, removes extra fields and documents it.

**If interested:** That filtering protects against leaking internal fields.

**Stop:** Stop after filter, validate, document.

**Follow-up:** What if the returned data does not match it? **Answer:** The server raises a validation error and the client gets 500.

### 68. What is the default success status code, and how do you change it for a create operation?

*Q5.I3 · How it works · Level 1 (about 10 seconds)*

**Say:** The default is 200. For creation I set status_code to 201 in the route decorator.

**If interested:** For an empty result, 204.

**Stop:** One sentence.

**Follow-up:** Can the status be chosen at run time? **Answer:** Yes, through a Response parameter or by returning a response object.

### 69. When should you use response_model instead of a return type annotation?

*Q5.I4 · When to use · Level 2 (about 30 seconds)*

**Say:** Usually the return type annotation is enough. I use response_model when the object I return has a different type from what I publish, for example a database object. It takes priority over the annotation.

**If interested:** This keeps type checkers satisfied.

**Stop:** Stop after the difference case.

**Follow-up:** What happens if you return a Response object directly? **Answer:** It is sent as it is, without filtering.

### 70. How do you handle errors for the whole application in one place?

*Q5.I5 · How it works · Level 2 (about 30 seconds)*

**Say:** With exception handlers registered on the app. I raise my own error types in the code and map each to a status and a consistent JSON body in one place.

**If interested:** A catch-all handler logs unexpected errors and returns a plain 500.

**Stop:** Stop after the central mapping.

**Follow-up:** What must a catch-all handler not do? **Answer:** Send exception details to the client.

### 71. Why should an exception handler be registered for Starlette's HTTPException and not only for FastAPI's?

*Q5.I6 · How it works · Level 3 (1 to 2 minutes)*

**Say:** FastAPI's HTTPException is a subclass of Starlette's. The router's own 404 and 405 raise the Starlette one, so a handler for only FastAPI's class would miss them.

**If interested:** Registering the base class covers both.

**Stop:** Stop after the router example.

**Follow-up:** Which errors does the validation handler cover? **Answer:** Request validation errors, which are a separate exception class.

### 72. What is the difference between offset pagination and cursor pagination?

*Q5.I7 · Difference · Level 3 (1 to 2 minutes)*

**Say:** Offset pagination skips a number of rows; it is simple but slows down on large offsets and can repeat or miss items when data changes. Cursor pagination asks for rows after the last one seen, which is fast with an index and stable.

**If interested:** The price is that you cannot jump to an arbitrary page.

**Stop:** Give the trade-off and stop.

**Follow-up:** What properties must a column have to be used as a pagination cursor? **Answer:** It must be unique, ordered and indexed.

### 73. A response fails validation in production. What does the client see, and what do you do?

*Q5.I8 · Debugging · Level 3 (1 to 2 minutes)*

**Say:** The client gets a 500 with no details. I find the logged validation error, which names the field. A common cause is a null in the database for a field declared as required.

**If interested:** Then I fix either the data or the declared type, and add a test.

**Stop:** Say what the client sees, then how you find it.

**Follow-up:** Is it the client's fault? **Answer:** No, it is a server error, so 500 is correct.

### 74. A user's password appeared in your application logs. How could that have happened?

*Q5.I9 · Debugging · Level 3 (1 to 2 minutes)*

**Say:** Likely routes: request bodies or headers were logged, or the default 422 response containing the rejected input was recorded. I would redact sensitive fields, change the validation handler and purge the logs.

**If interested:** An exposed password should also be reset.

**Stop:** Two causes and the clean-up.

**Follow-up:** Who else needs to know? **Answer:** The security owner, according to the incident process.

### 75. How would you design the error responses of a payment API?

*Q5.I10 · Design · Level 4 (3 to 5 minutes)*

**Say:** Every error has a stable code, a message and a request reference. Statuses are accurate: 400 or 422 for bad input, 402 for a declined payment, 409 for conflicts, 429 for limits. Nothing about the card or internals appears, and retries are safe through idempotency keys.

**If interested:** Clients should branch on the code, never on the message text.

**Stop:** Give the shape, a few statuses and idempotency, then ask what they want expanded.

**Follow-up:** How does the client match an error to your logs? **Answer:** Through a request id returned in the response.

### 76. What is the difference between the status codes 500 and 502?

*Q5.I11 · Difference · Level 1 (about 10 seconds)*

**Say:** 500 means my code failed. 502 means I was acting as a gateway and the server behind me gave a bad response.

**If interested:** 504 is the matching code for no response in time.

**Stop:** One or two sentences.

**Follow-up:** What does 503 mean? **Answer:** The service is temporarily unable to handle the request.

### 77. In the course repository, why does GET /user/ return the password hash?

*Q5.I12 · Code review · Level 2 (about 30 seconds)*

**Say:** The route returns the database object and declares no response model, so every column is serialised, including the hash.

**If interested:** A UserOut model with only public fields fixes it.

**Stop:** Cause and fix.

**Follow-up:** How would you test it? **Answer:** Assert that the response does not contain the password field.

### 78. In the course repository, why does a template error show the login page?

*Q5.I13 · Code review · Level 2 (about 30 seconds)*

**Say:** A bare except catches everything and redirects to the login page, so a programming error looks like a logged-out user.

**If interested:** Catch only authentication errors and let others reach the error handler.

**Stop:** Stop after the fix.

**Follow-up:** Why is a bare except harmful? **Answer:** It also hides programming errors.

## Chapter 6: Dependency Injection

### 79. What is dependency injection?

*Q6.I1 · Definition · Level 2 (about 30 seconds)*

**Say:** It means a function receives what it needs from outside instead of creating it. In FastAPI I declare the need and the framework provides it.

**If interested:** That makes code reusable and easy to replace in tests.

**Stop:** Stop after the definition and one benefit.

**Follow-up:** What is the benefit in testing? **Answer:** I can override the dependency with a fake, for example a test database.

### 80. What does Depends do in FastAPI?

*Q6.I2 · Definition · Level 2 (about 30 seconds)*

**Say:** Depends marks a parameter so that FastAPI calls a function first and passes its result in.

**If interested:** That function can have parameters and dependencies of its own.

**Stop:** One or two sentences.

**Follow-up:** Can a dependency read request data? **Answer:** Yes, it declares headers, query or body parameters like a route does.

### 81. Can you give an example of something you would provide through a dependency?

*Q6.I3 · Definition · Level 1 (about 10 seconds)*

**Say:** A database session for each request. Others are the current user, pagination parameters and settings.

**If interested:** Each of these would otherwise be repeated in many routes.

**Stop:** One main example.

**Follow-up:** Why per request for the session? **Answer:** A session holds one unit of work and is not safe to share between requests.

### 82. If the same dependency is used twice in one request, does it run twice?

*Q6.I4 · Yes or no · Level 2 (about 30 seconds)*

**Say:** No. FastAPI caches the result within a request, so it runs once, unless I pass use_cache equals False.

**If interested:** The cache never spans requests.

**Stop:** Stop after the exception.

**Follow-up:** When would you disable the cache? **Answer:** When each use needs a fresh value.

### 83. What does using yield in a dependency add?

*Q6.I5 · How it works · Level 2 (about 30 seconds)*

**Say:** It lets the dependency clean up. The code before yield prepares the resource, the endpoint uses it, and the code after yield closes it.

**If interested:** Put cleanup in finally so it runs on errors too.

**Stop:** Database session example, then stop.

**Follow-up:** What if you catch an exception there and do not re-raise? **Answer:** The error is hidden, so always re-raise.

### 84. How do you protect every route of a router with one dependency?

*Q6.I6 · How it works · Level 1 (about 10 seconds)*

**Say:** I pass dependencies to the APIRouter, so they run for every route in it.

**If interested:** It can also be done when including the router or on the whole app.

**Stop:** One sentence.

**Follow-up:** Where does the return value go in that case? **Answer:** It is discarded; such dependencies are for checks.

### 85. How do you test an endpoint without a real database?

*Q6.I7 · How it works · Level 2 (about 30 seconds)*

**Say:** I use app.dependency_overrides to replace the database dependency with one pointing to a test database or a fake.

**If interested:** I clear the overrides after the test.

**Stop:** Stop after override and clean up.

**Follow-up:** What key do you use in the override? **Answer:** The exact original function object.

### 86. When does the cleanup code of a yield dependency run?

*Q6.I8 · How it works · Level 3 (1 to 2 minutes)*

**Say:** By default after the response has been sent, so a streaming response can still use the resource. With scope function it runs before the response is sent.

**If interested:** This behaviour changed between FastAPI versions, so I check old advice.

**Stop:** State the default and the option.

**Follow-up:** Why does the cleanup time matter when a dependency commits a transaction? **Answer:** A failure that happens after the response has been sent cannot change the status code.

### 87. What is the difference between scope="function" and the default scope of a yield dependency?

*Q6.I9 · Difference · Level 3 (1 to 2 minutes)*

**Say:** With function scope, cleanup runs right after the endpoint returns, before the response goes out. With the default request scope it runs after the response is sent.

**If interested:** Function scope frees a database connection sooner and lets a failed commit change the status.

**Stop:** Stop after the practical consequence.

**Follow-up:** When do you need the default? **Answer:** When the response body still needs the resource while it is being sent.

### 88. What is the difference between a dependency and middleware?

*Q6.I10 · Difference · Level 2 (about 30 seconds)*

**Say:** Middleware wraps every request and works on the raw request and response. A dependency applies only where declared, can read validated parameters and gives a value to the endpoint.

**If interested:** Logging and request ids suit middleware; authentication of particular routes suits dependencies.

**Stop:** One example each.

**Follow-up:** Which shows up in the API documentation? **Answer:** Dependencies' parameters and security schemes do; middleware does not.

### 89. The database connection pool is exhausted when many responses are being streamed. Why?

*Q6.I11 · Debugging · Level 3 (1 to 2 minutes)*

**Say:** A yield dependency's session is held until the response has finished, so long streams keep connections checked out. I fetch the data, close the session and then stream, or use a shorter scope.

**If interested:** Pool size alone will not fix it if streams last minutes.

**Stop:** Cause, then fix.

**Follow-up:** How would you confirm it? **Answer:** Watch pool checkout counts while streams are open.

### 90. A dependency override in a test has no effect. Why might that be?

*Q6.I12 · Debugging · Level 2 (about 30 seconds)*

**Say:** Most often the override uses a different function object than the route depends on, for example a second copy of get_db. It can also be set on the wrong app.

**If interested:** Importing the dependency from the module the route uses fixes it.

**Stop:** Stop after the cause.

**Follow-up:** How do you avoid duplicate get_db functions? **Answer:** Define it once in a shared module and import it everywhere.

### 91. Is state created in the lifespan function shared between worker processes?

*Q6.I13 · Yes or no · Level 1 (about 10 seconds)*

**Say:** No. Each worker process runs its own lifespan and has its own state.

**If interested:** Anything that must be shared goes in a database or Redis.

**Stop:** One or two sentences.

**Follow-up:** What goes wrong with an in-memory counter? **Answer:** Each worker counts separately, so limits are multiplied.

### 92. In the course repository, why does the admin test have to override get_db from routers.admin?

*Q6.I14 · Code review · Level 2 (about 30 seconds)*

**Say:** Because each router defines its own get_db, and an override only replaces the exact function a route depends on.

**If interested:** One shared dependency would need one override.

**Stop:** Stop after that.

**Follow-up:** Is that a test problem or a design problem? **Answer:** A design problem: the duplication should be removed.

## Chapter 7: Project Architecture and Configuration

### 93. What is an APIRouter?

*Q7.I1 · Definition · Level 1 (about 10 seconds)*

**Say:** It groups related routes, with a shared prefix, tags and dependencies, and is then included in the app.

**If interested:** It lets the code be split into modules.

**Stop:** One sentence.

**Follow-up:** Where is the final path decided? **Answer:** From the prefix on inclusion, the router prefix and the route path together.

### 94. Why should configuration be read from environment variables?

*Q7.I2 · When to use · Level 2 (about 30 seconds)*

**Say:** So configuration can differ between machines without changing code, and secrets stay out of the repository.

**If interested:** Pydantic Settings reads and validates them.

**Stop:** Stop after the two reasons.

**Follow-up:** Is an environment variable fully secret? **Answer:** No; it can be read by the process and leaked in logs, so a secret manager is better.

### 95. What is the purpose of the \_\_init\_\_.py file?

*Q7.I3 · Definition · Level 1 (about 10 seconds)*

**Say:** It marks a directory as a regular Python package and runs when the package is imported.

**If interested:** Python also has namespace packages without it.

**Stop:** One sentence.

**Follow-up:** Why does it matter here? **Answer:** It makes relative imports between modules work predictably.

### 96. What kind of code belongs in a service and not in a route?

*Q7.I4 · When to use · Level 2 (about 30 seconds)*

**Say:** Business rules and the transaction boundary, such as refusing a duplicate product and deciding when to commit. The route only translates HTTP in and out.

**If interested:** The service can then be tested or reused without HTTP.

**Stop:** One example of a rule.

**Follow-up:** Should a service raise HTTPException? **Answer:** Better not; raise a domain error and translate it in the API layer.

### 97. What is an application factory?

*Q7.I5 · Definition · Level 2 (about 30 seconds)*

**Say:** It is a function that builds and returns a configured application.

**If interested:** It takes settings as input, which makes testing easy.

**Stop:** One or two sentences.

**Follow-up:** Why is an application factory useful? **Answer:** It creates independent application instances, for example one per test.

### 98. What is the lifespan function?

*Q7.I6 · Definition · Level 2 (about 30 seconds)*

**Say:** It is the startup and shutdown code of the application: I create shared resources before yield and release them after.

**If interested:** It replaces the older startup and shutdown events.

**Stop:** Stop after the pool example.

**Follow-up:** Does the lifespan function run once per process or once for the whole cluster? **Answer:** Once per process.

### 99. If a setting exists both in the .env file and in the environment, which value wins?

*Q7.I7 · Predict the result · Level 1 (about 10 seconds)*

**Say:** The real environment variable wins over the value in the .env file.

**If interested:** Arguments passed directly to the settings class win over both.

**Stop:** One sentence.

**Follow-up:** Why is that order useful? **Answer:** Production can override a file without editing it.

### 100. How would you structure a service that has twenty resources?

*Q7.I8 · Design · Level 4 (3 to 5 minutes)*

**Say:** I would organise by feature, each with its routes, schemas, service and repository, plus shared core and database modules. I set a rule about which features may import which, to avoid cycles.

**If interested:** For a small app, folders by layer are fine; I change when features get large.

**Stop:** Give the structure and the dependency rule, then stop.

**Follow-up:** How do you stop circular imports? **Answer:** Dependencies point one way, and shared types live in lower modules.

### 101. Tests pass on your machine but fail in CI with "directory does not exist". Why?

*Q7.I9 · Debugging · Level 2 (about 30 seconds)*

**Say:** Some path is relative to the current working directory, which differs in CI. I build paths from the file's own location.

**If interested:** The same issue appears with StaticFiles and templates.

**Stop:** Cause and fix.

**Follow-up:** How would you reproduce it locally? **Answer:** Run the tests from another directory.

### 102. A secret key was pushed to GitHub. What do you do?

*Q7.I10 · Design · Level 3 (1 to 2 minutes)*

**Say:** Treat it as compromised. I revoke and replace it first, then check logs for misuse, and only then clean the history.

**If interested:** Secret scanning in CI helps prevent a repeat.

**Stop:** Stress the order: revoke first.

**Follow-up:** Is deleting the file enough? **Answer:** No, it remains in the Git history.

### 103. What is the difference between a repository and a service?

*Q7.I11 · Difference · Level 2 (about 30 seconds)*

**Say:** A repository only reads and writes data. A service applies the business rules and decides the transaction.

**If interested:** A repository should not commit, so the service can combine several operations.

**Stop:** Stop after queries versus rules.

**Follow-up:** Is a repository always needed? **Answer:** No; with simple queries the ORM session can be enough.

### 104. What is the difference between a schema and a model?

*Q7.I12 · Difference · Level 1 (about 10 seconds)*

**Say:** A schema is the shape of API data; a model is the shape of a database table.

**If interested:** Keeping them separate lets each change on its own.

**Stop:** One sentence.

**Follow-up:** Which one should a route return? **Answer:** Data filtered through a schema, never the raw model by accident.

### 105. In the course repository, why can you not start TodoApp with "python main.py"?

*Q7.I13 · Code review · Level 2 (about 30 seconds)*

**Say:** The modules use relative imports, so it must run as part of the package, and there is no code that starts a server. I run it with uvicorn and the module path.

**If interested:** For example, uvicorn TodoApp.main:app.

**Stop:** Give both reasons.

**Follow-up:** From which folder? **Answer:** From the folder that contains TodoApp.

### 106. In the course repository, why does create_all not add the phone_number column to an existing table?

*Q7.I14 · Code review · Level 2 (about 30 seconds)*

**Say:** create_all only creates tables that do not exist. It never alters an existing one, so a migration is needed.

**If interested:** That is what Alembic is for.

**Stop:** Stop after naming Alembic.

**Follow-up:** Is create_all acceptable anywhere? **Answer:** In tests and quick experiments.

## Chapter 8: SQL and Relational Database Design

### 107. What is the difference between a primary key and a foreign key?

*Q8.I1 · Difference · Level 1 (about 10 seconds)*

**Say:** A primary key identifies a row in its own table. A foreign key stores a reference to a key in another table.

**If interested:** The database enforces that the referenced row exists.

**Stop:** One or two sentences.

**Follow-up:** Can a primary key have several columns? **Answer:** Yes, a composite key, common in join tables.

### 108. What is the difference between DELETE and DROP in SQL?

*Q8.I2 · Difference · Level 1 (about 10 seconds)*

**Say:** DELETE removes rows and keeps the table. DROP removes the table itself, including its structure.

**If interested:** DELETE can have a WHERE clause; TRUNCATE empties a table quickly.

**Stop:** One sentence.

**Follow-up:** What happens with DELETE without WHERE? **Answer:** Every row is deleted.

### 109. What is the difference between WHERE and HAVING?

*Q8.I3 · Difference · Level 1 (about 10 seconds)*

**Say:** WHERE filters rows before they are grouped. HAVING filters the groups afterwards.

**If interested:** Aggregate conditions such as count greater than one go in HAVING.

**Stop:** One example.

**Follow-up:** Why filter in WHERE when possible? **Answer:** Less data has to be grouped.

### 110. What is the difference between an inner join and a left join?

*Q8.I4 · Difference · Level 2 (about 30 seconds)*

**Say:** An inner join returns only matching pairs. A left join returns every row from the left table, with nulls where there is no match, so a user with no todos still appears.

**If interested:** Counting a column from the right side then gives zero for them.

**Stop:** The user example is enough.

**Follow-up:** What happens if you filter the right table in WHERE? **Answer:** The left join behaves like an inner join; put the condition in ON.

### 111. In which situations does an index not help a query?

*Q8.I5 · When to use · Level 3 (1 to 2 minutes)*

**Say:** When the table is small, when the query returns a large share of the rows, or when the condition does not use the leading column of the index, or wraps the column in a function.

**If interested:** I check with EXPLAIN rather than guess.

**Stop:** Give two or three cases.

**Follow-up:** What is the cost of an index? **Answer:** Space and slower writes.

### 112. What does ACID stand for and mean?

*Q8.I6 · Definition · Level 2 (about 30 seconds)*

**Say:** Atomicity, consistency, isolation and durability: all or nothing, rules stay true, concurrent transactions do not see each other's half-done work, and committed data survives a crash.

**If interested:** Isolation has levels; PostgreSQL defaults to read committed.

**Stop:** Four words and one line each.

**Follow-up:** Which level is strictest? **Answer:** Serializable, and the application must retry failures.

### 113. What is SQL injection?

*Q8.I7 · Definition · Level 2 (about 30 seconds)*

**Say:** It is when user input becomes part of the SQL command, so an attacker can change the query. The fix is parameters, so input is only ever data.

**If interested:** Table and column names cannot be parameters; I use an allow list.

**Stop:** Definition and fix.

**Follow-up:** Does using an ORM remove the risk of SQL injection? **Answer:** Not if you pass it raw SQL strings built from user input.

### 114. Two users try to buy the last item at the same time. How do you handle it?

*Q8.I8 · Design · Level 3 (1 to 2 minutes)*

**Say:** I make the check and the update one statement: decrease stock where stock is greater than zero, and see whether a row changed. A CHECK constraint backs it up. A row lock with FOR UPDATE is the alternative when there is more logic.

**If interested:** Reading first and writing later loses updates.

**Stop:** Give the atomic update and stop.

**Follow-up:** How would you test it? **Answer:** Send concurrent requests and verify only one succeeds.

### 115. A query became slow as the data grew. How do you investigate and fix it?

*Q8.I9 · Debugging · Level 3 (1 to 2 minutes)*

**Say:** I look at the query plan with EXPLAIN ANALYZE, search for sequential scans and bad row estimates, add or change an index, and measure again.

**If interested:** I also check whether the query returns far more rows than needed, or runs many times.

**Stop:** Measure, change, measure: then stop.

**Follow-up:** What if the index is not used? **Answer:** Check column order, functions on the column, statistics and selectivity.

### 116. What is a database deadlock?

*Q8.I10 · Definition · Level 3 (1 to 2 minutes)*

**Say:** Two transactions each hold a lock the other needs, so neither can continue. The database aborts one of them.

**If interested:** I retry the aborted one and avoid it by locking rows in a consistent order.

**Stop:** Definition and prevention.

**Follow-up:** Does a longer timeout help? **Answer:** No, the cycle never resolves by waiting.

### 117. What is the result of the comparison NULL = NULL in SQL?

*Q8.I11 · Predict the result · Level 1 (about 10 seconds)*

**Say:** It is unknown, not true. To test for null I use IS NULL.

**If interested:** A WHERE clause keeps only rows where the condition is true.

**Stop:** One or two sentences.

**Follow-up:** What does COUNT of a column do with nulls? **Answer:** It skips them; COUNT star counts all rows.

### 118. Does creating a foreign key also create an index?

*Q8.I12 · Yes or no · Level 1 (about 10 seconds)*

**Say:** Not in PostgreSQL. I add an index on the foreign key column myself when I join or filter on it.

**If interested:** MySQL's InnoDB does create one.

**Stop:** One sentence.

**Follow-up:** When does the missing index hurt? **Answer:** Joins, filters by parent and deleting parent rows.

### 119. In the course repository, why can the database created by the SQL script hold two identical usernames?

*Q8.I13 · Code review · Level 2 (about 30 seconds)*

**Say:** The SQL script does not declare the username unique, although the model does, so the database never enforces it.

**If interested:** The schema should have one source of truth, preferably migrations.

**Stop:** Cause and fix.

**Follow-up:** Is checking in code enough? **Answer:** No, two requests can pass the check together.

### 120. In the course repository, why does an INSERT with a non-existent owner_id succeed in the SQLite database?

*Q8.I14 · Code review · Level 2 (about 30 seconds)*

**Say:** SQLite does not enforce foreign keys unless I switch them on for each connection with a pragma.

**If interested:** PostgreSQL always enforces them, so this surfaces when migrating.

**Stop:** Stop after the pragma.

**Follow-up:** How do you switch it on with SQLAlchemy? **Answer:** Run the pragma in a connect event.

## Chapter 9: SQLAlchemy 2.x with FastAPI

### 121. What is a SQLAlchemy session?

*Q9.I1 · Definition · Level 2 (about 30 seconds)*

**Say:** A session is the unit of work: it tracks the objects I load or add and holds the transaction until I commit or roll back.

**If interested:** I use one session per request.

**Stop:** Stop after tracking and transaction.

**Follow-up:** Is a session a connection? **Answer:** No; it borrows one from the engine's pool when needed.

### 122. What is the difference between the engine and a session?

*Q9.I2 · Difference · Level 2 (about 30 seconds)*

**Say:** The engine manages the database connections and there is one per application process. A session is short-lived, one per request.

**If interested:** Creating an engine per request would defeat pooling.

**Stop:** One or two sentences.

**Follow-up:** Where do you create the engine? **Answer:** At startup, in the lifespan or a module.

### 123. What does session.commit() do?

*Q9.I3 · How it works · Level 2 (about 30 seconds)*

**Say:** It flushes pending changes as SQL and commits the transaction, making them permanent.

**If interested:** By default objects are then expired and reloaded on next access.

**Stop:** Flush and commit, then stop.

**Follow-up:** What if commit raises? **Answer:** Roll back before using the session again.

### 124. What is the N+1 query problem?

*Q9.I4 · Definition · Level 3 (1 to 2 minutes)*

**Say:** One query loads a list of parents, then one more query runs for each parent to load its children, so the number of queries grows with the data. I fix it with eager loading such as selectinload.

**If interested:** In a test with ten parents, 11 statements became 2.

**Stop:** Definition and fix.

**Follow-up:** How do you detect it? **Answer:** Log SQL or count statements in a test; raiseload makes it an error.

### 125. What is the difference between flush and commit?

*Q9.I5 · Difference · Level 2 (about 30 seconds)*

**Say:** flush sends the SQL inside the current transaction, so I get generated ids, but it can still be rolled back. commit makes it permanent.

**If interested:** Queries usually autoflush first.

**Stop:** One or two sentences.

**Follow-up:** When do you call flush yourself? **Answer:** When I need an id before committing.

### 126. What is the difference between joinedload and selectinload?

*Q9.I6 · Difference · Level 3 (1 to 2 minutes)*

**Say:** joinedload gets parent and children in one query with a join. selectinload runs a second query with an IN list. Join suits a single related object; selectin suits collections.

**If interested:** Joining collections multiplies rows.

**Stop:** Give the rule of thumb.

**Follow-up:** How does joinedload with a collection affect LIMIT? **Answer:** SQLAlchemy has to wrap the query, and it can get expensive.

### 127. Why is expire_on_commit=False commonly used with async sessions?

*Q9.I7 · How it works · Level 3 (1 to 2 minutes)*

**Say:** After commit, SQLAlchemy would normally expire objects and reload them on access. In async code that hidden I/O is not allowed, so turning expiry off keeps the loaded values usable.

**If interested:** The values may then be stale, which is fine within a request.

**Stop:** Stop after implicit I/O.

**Follow-up:** What error would you see otherwise? **Answer:** MissingGreenlet.

### 128. The connection pool is exhausted. What are the likely causes?

*Q9.I8 · Debugging · Level 3 (1 to 2 minutes)*

**Say:** Sessions not being closed, long transactions, holding a connection while calling an external service, or simply more concurrent requests than the pool allows.

**If interested:** I check checkout counts and query durations before raising the pool size.

**Stop:** Name causes, then how you would tell them apart.

**Follow-up:** Why not just raise the pool size? **Answer:** The database has its own connection limit.

### 129. Two requests try to create the same username at the same moment. What happens, and how do you handle it?

*Q9.I9 · Debugging · Level 3 (1 to 2 minutes)*

**Say:** The unique constraint lets one insert succeed and the other fails with IntegrityError. I catch it, roll back and return 409.

**If interested:** Checking first gives a friendly message but cannot replace the constraint.

**Stop:** Constraint, catch, 409.

**Follow-up:** Why roll back? **Answer:** The session cannot be used after a failed flush until I do.

### 130. Is it safe to use one session from two concurrent tasks?

*Q9.I10 · Yes or no · Level 1 (about 10 seconds)*

**Say:** No. A session is not safe for concurrent use; each task needs its own.

**If interested:** The same applies to AsyncSession with gather.

**Stop:** One sentence.

**Follow-up:** How do you run two queries concurrently then? **Answer:** With two sessions.

### 131. What is the difference between a relationship and a ForeignKey in SQLAlchemy?

*Q9.I11 · Difference · Level 2 (about 30 seconds)*

**Say:** A ForeignKey is a rule in the database that a value must exist in another table. A relationship is Python-side navigation between objects.

**If interested:** A relationship without a foreign key has nothing to join on by default.

**Stop:** Database rule versus Python convenience.

**Follow-up:** Which one enforces integrity? **Answer:** The foreign key.

### 132. In the course repository, why are todos filtered by both the todo id and the owner id?

*Q9.I12 · Code review · Level 2 (about 30 seconds)*

**Say:** So a user can only reach their own rows. Filtering by id alone would let anyone read or change any todo by guessing numbers.

**If interested:** That flaw is called insecure direct object reference.

**Stop:** Name the attack and stop.

**Follow-up:** What status do you return for someone else's todo? **Answer:** 404, which does not reveal that it exists.

### 133. In the course repository, why can the SQLite database hold a todo that belongs to a non-existent user 99?

*Q9.I13 · Code review · Level 2 (about 30 seconds)*

**Say:** Because SQLite leaves foreign key checking off by default.

**If interested:** Enabling the pragma, or using PostgreSQL, rejects it.

**Stop:** One sentence.

**Follow-up:** What else differs from PostgreSQL? **Answer:** SQLite is looser about types and lengths.

## Chapter 10: PostgreSQL in Practice

### 134. What is a role in PostgreSQL?

*Q10.I1 · Definition · Level 1 (about 10 seconds)*

**Say:** A role is a PostgreSQL user or group that holds privileges.

**If interested:** The application should have its own role with only what it needs.

**Stop:** One or two sentences.

**Follow-up:** Why not connect as postgres? **Answer:** A bug or injection would then have full control.

### 135. Should you use timestamp or timestamptz to record when an event happened?

*Q10.I2 · When to use · Level 1 (about 10 seconds)*

**Say:** timestamptz, because it stores an absolute moment and converts it to the session's time zone on output.

**If interested:** It does not store the original zone name.

**Stop:** One sentence.

**Follow-up:** What should the application use? **Answer:** Timezone-aware datetimes in UTC.

### 136. What is an upsert?

*Q10.I3 · Definition · Level 2 (about 30 seconds)*

**Say:** An upsert inserts a row or updates it if it already exists, in one atomic statement, using INSERT ON CONFLICT.

**If interested:** It needs a unique constraint to detect the conflict.

**Stop:** Definition and syntax name.

**Follow-up:** Why not select first? **Answer:** Two requests could both find nothing and both insert.

### 137. Why do applications pool database connections?

*Q10.I4 · When to use · Level 2 (about 30 seconds)*

**Say:** Opening a connection is expensive and the server allows only a limited number, so I reuse a small set.

**If interested:** Total connections are instances times workers times pool size.

**Stop:** Stop after cost and limit.

**Follow-up:** What is PgBouncer? **Answer:** An external pooler that shares server connections among many clients.

### 138. What does SKIP LOCKED do?

*Q10.I5 · How it works · Level 3 (1 to 2 minutes)*

**Say:** With SELECT FOR UPDATE, it makes a query skip rows that another transaction has locked instead of waiting. Several workers can then take different jobs from one table.

**If interested:** Keep the transaction short, or mark the job as running and commit.

**Stop:** The job queue example is enough.

**Follow-up:** What happens if the worker crashes while holding the lock? **Answer:** The transaction rolls back and the row becomes free.

### 139. What causes table bloat in PostgreSQL?

*Q10.I6 · Definition · Level 4 (3 to 5 minutes)*

**Say:** Updates and deletes leave old row versions behind, and vacuum reclaims them. Bloat grows when vacuum cannot keep up, often because long transactions keep old versions visible.

**If interested:** I watch dead tuple counts and long or idle transactions.

**Stop:** Cause and what to watch.

**Follow-up:** Does VACUUM FULL help? **Answer:** It reclaims space but locks the table, so use it carefully.

### 140. After adding more application instances you see the error "too many clients already". How do you fix it?

*Q10.I7 · Debugging · Level 3 (1 to 2 minutes)*

**Say:** The total of all pools now exceeds the server's limit. I reduce pool sizes, add a pooler such as PgBouncer and check for leaked connections.

**If interested:** Raising max_connections costs memory and is not the first answer.

**Stop:** Show the multiplication, then the fix.

**Follow-up:** How do you size a pool? **Answer:** Divide the server's budget by the number of processes, leaving headroom.

### 141. A user does not see a record that they have just created. What could cause this?

*Q10.I8 · Debugging · Level 2 (about 30 seconds)*

**Say:** The read may be going to a replica that has not caught up yet. I read from the primary right after a write.

**If interested:** I would also check that the write was committed.

**Stop:** Name replication lag.

**Follow-up:** How else can you handle it? **Answer:** Return the created object in the write response.

### 142. What is the difference between the json and jsonb column types?

*Q10.I9 · Difference · Level 2 (about 30 seconds)*

**Say:** json stores the text as given. jsonb stores a parsed binary form that is faster to query and can be indexed.

**If interested:** jsonb does not keep key order or duplicate keys.

**Stop:** One or two sentences.

**Follow-up:** When should a value be a real column instead? **Answer:** When I filter, join or constrain on it regularly.

### 143. In the course repository, what breaks if you change only the database URL from SQLite to PostgreSQL?

*Q10.I10 · Code review · Level 3 (1 to 2 minutes)*

**Say:** The SQLite-only check_same_thread argument fails, a PostgreSQL driver is needed, and data that SQLite accepted may be rejected, such as bad foreign keys or over-long strings.

**If interested:** The sample data also needs to be migrated and tested.

**Stop:** Give the three items.

**Follow-up:** How would you make the switch safely? **Answer:** Use migrations, move data with checks and run the tests against PostgreSQL.

## Chapter 11: Database Migrations with Alembic

### 144. Why do applications use database migrations?

*Q11.I1 · When to use · Level 2 (about 30 seconds)*

**Say:** They change the database schema in versioned, repeatable steps while keeping the data, so every environment ends up the same.

**If interested:** The files are reviewed and committed like code.

**Stop:** Stop after repeatable and keeps data.

**Follow-up:** Why is create_all not enough? **Answer:** It never alters an existing table.

### 145. What does "head" mean in Alembic?

*Q11.I2 · Definition · Level 1 (about 10 seconds)*

**Say:** head is the newest revision in the migration chain.

**If interested:** upgrade head brings a database to it.

**Stop:** One sentence.

**Follow-up:** Where does a database record its revision? **Answer:** In the alembic_version table.

### 146. Does Alembic's autogenerate detect that a column was renamed?

*Q11.I3 · Yes or no · Level 2 (about 30 seconds)*

**Say:** No. It sees a removed column and an added column, which would lose the data. I edit the script to use alter_column with the new name.

**If interested:** I always read an autogenerated migration before running it.

**Stop:** Give the consequence and the fix.

**Follow-up:** What else can it miss? **Answer:** Data changes, and some constraint or type changes.

### 147. How do you add a NOT NULL column to a table that already contains rows?

*Q11.I4 · How it works · Level 3 (1 to 2 minutes)*

**Say:** In three steps: add it as nullable, fill the existing rows, then set NOT NULL.

**If interested:** On a large table I backfill in batches.

**Stop:** The three steps and stop.

**Follow-up:** What happens if you add it directly? **Answer:** The migration fails because existing rows have no value.

### 148. How do you rename a column without downtime?

*Q11.I5 · Design · Level 4 (3 to 5 minutes)*

**Say:** With expand and contract. Add the new column, deploy code that writes both, backfill, deploy code that reads the new one, and drop the old column last.

**If interested:** Each step must work with both the old and new code running.

**Stop:** List the steps once.

**Follow-up:** Why not just rename? **Answer:** Old instances still running during the deploy would break.

### 149. Two developers created Alembic revisions from the same parent revision. What happens, and how do you resolve it?

*Q11.I6 · Debugging · Level 2 (about 30 seconds)*

**Say:** There are now two heads. I create a merge revision, or rebase one revision onto the other before release.

**If interested:** A CI check for multiple heads catches it early.

**Stop:** Cause and fix.

**Follow-up:** Which command merges? **Answer:** alembic merge.

### 150. A migration hangs on the production database. Why, and what do you do?

*Q11.I7 · Debugging · Level 3 (1 to 2 minutes)*

**Say:** It is probably waiting for a lock held by a long transaction, or holding one while doing heavy work. I check the blocking query, set a lock timeout, use smaller steps and create indexes concurrently.

**If interested:** A waiting ALTER TABLE also blocks the queries behind it.

**Stop:** Lock first, then remedies.

**Follow-up:** Can a concurrent index run in a transaction? **Answer:** No, it needs autocommit.

### 151. What is the difference between "alembic stamp" and "alembic upgrade"?

*Q11.I8 · Difference · Level 2 (about 30 seconds)*

**Say:** upgrade runs the migration scripts. stamp only records that the database is at a revision, without running anything.

**If interested:** stamp is for adopting a database whose tables already exist.

**Stop:** One or two sentences.

**Follow-up:** What is the risk of stamp? **Answer:** If the schema does not really match, later migrations fail.

### 152. In the course repository, why does the phone number migration fail on a new machine?

*Q11.I9 · Code review · Level 3 (1 to 2 minutes)*

**Say:** The only revision alters the users table, but no revision creates it. On an empty database there is no table to alter.

**If interested:** A baseline revision that creates the tables fixes it.

**Stop:** Cause and fix.

**Follow-up:** How did it work for the author? **Answer:** The application's create_all had already made the table.

## Chapter 12: Authentication

### 153. What is the difference between authentication and authorisation?

*Q12.I1 · Difference · Level 1 (about 10 seconds)*

**Say:** Authentication checks who you are. Authorisation checks what you are allowed to do.

**If interested:** 401 and 403 match the two.

**Stop:** One or two sentences.

**Follow-up:** Which comes first? **Answer:** Authentication.

### 154. Is a JSON Web Token encrypted?

*Q12.I2 · Yes or no · Level 2 (about 30 seconds)*

**Say:** No, a normal JWT is only signed. Anyone can read the contents; the signature just stops them changing it.

**If interested:** So no passwords or private data go into the token.

**Stop:** Signed, not encrypted: stop.

**Follow-up:** What if you need the contents hidden? **Answer:** Use an encrypted token or keep the data on the server.

### 155. Why is a salt added when passwords are hashed?

*Q12.I3 · How it works · Level 2 (about 30 seconds)*

**Say:** A salt is a random value per password, so equal passwords give different hashes and precomputed tables do not work.

**If interested:** Modern libraries generate and store it inside the hash string.

**Stop:** Two benefits and stop.

**Follow-up:** Is a salt secret? **Answer:** No.

### 156. How do you log a user out when you use JSON Web Tokens?

*Q12.I4 · Design · Level 3 (1 to 2 minutes)*

**Say:** A signed access token stays valid until it expires, so I keep it short and delete the refresh token at logout. For immediate effect I keep a deny list on the server.

**If interested:** Refresh tokens should rotate and be single-use.

**Stop:** Explain why logout is not automatic, then the fix.

**Follow-up:** What does a deny list cost? **Answer:** A lookup on every request, which gives up some statelessness.

### 157. What is the difference between signing tokens with HS256 and with RS256?

*Q12.I5 · Difference · Level 3 (1 to 2 minutes)*

**Say:** HS256 uses one shared secret to sign and verify. RS256 signs with a private key and verifies with a public key, so other services can check tokens without being able to create them.

**If interested:** I fix the allowed algorithm when decoding.

**Stop:** Stop after who can create tokens.

**Follow-up:** When is HS256 fine? **Answer:** When one application both issues and verifies.

### 158. What is the "alg: none" attack, and how is it prevented?

*Q12.I6 · Definition · Level 3 (1 to 2 minutes)*

**Say:** An attacker sends a token that claims to need no signature, and a careless verifier accepts it. The defence is to pass an explicit list of allowed algorithms when verifying.

**If interested:** PyJWT requires that list.

**Stop:** Attack and defence.

**Follow-up:** What related mistake exists? **Answer:** Turning signature verification off.

### 159. Your token signing key has leaked. What do you do?

*Q12.I7 · Design · Level 3 (1 to 2 minutes)*

**Say:** Replace the key immediately, which makes existing tokens invalid, revoke refresh tokens, and check logs for misuse. Then fix how it leaked.

**If interested:** A key id in the token header makes planned rotation smoother.

**Stop:** Contain first, then investigate.

**Follow-up:** Will users be logged out? **Answer:** Yes, and that is the right trade-off after a leak.

### 160. A request fails with 401 and another with 403. What does each mean?

*Q12.I8 · Difference · Level 2 (about 30 seconds)*

**Say:** 401 means not authenticated: send valid credentials. 403 means authenticated but not permitted.

**If interested:** Retrying a 403 with the same user will not help.

**Stop:** One sentence each.

**Follow-up:** What would a client do on a 401 with an expired token? **Answer:** Refresh the token and retry once.

### 161. In the course repository, why can a stranger become an administrator?

*Q12.I9 · Code review · Level 3 (1 to 2 minutes)*

**Say:** The signing key is in the public repository, the admin check trusts the role inside the token, and registration lets anyone choose the admin role.

**If interested:** I would rotate the key, load it from the environment, fix the role on the server and load the user from the database.

**Stop:** Name the three causes, then the fixes.

**Follow-up:** Which is the most urgent? **Answer:** The public key, because a token can be forged without any account.

## Chapter 13: Authorization and API Security

### 162. What is an insecure direct object reference (IDOR)?

*Q13.I1 · Definition · Level 2 (about 30 seconds)*

**Say:** It is when a user can reach another user's object just by changing an id in the request.

**If interested:** The fix is to check ownership in the query for every object access.

**Stop:** Definition and fix.

**Follow-up:** Do random ids solve it? **Answer:** No, they only make guessing harder.

### 163. Does CORS protect an API like a firewall?

*Q13.I2 · Yes or no · Level 2 (about 30 seconds)*

**Say:** No. CORS tells browsers which web pages may read responses. Any non-browser client ignores it.

**If interested:** Authentication and authorisation are still required.

**Stop:** Stop after browser rule.

**Follow-up:** Can the request still reach the server? **Answer:** Yes, simple requests are sent; only reading the response is blocked.

### 164. Should a request for another user's record get 403 or 404?

*Q13.I3 · When to use · Level 2 (about 30 seconds)*

**Say:** I usually answer 404, so I do not reveal that the record exists, and I do it consistently.

**If interested:** 403 is fine where existence is not sensitive.

**Stop:** Choice and reason.

**Follow-up:** What should the logs record? **Answer:** That access was refused, for detection.

### 165. What is the difference between role-based access control and ownership checks?

*Q13.I4 · Difference · Level 3 (1 to 2 minutes)*

**Say:** Role-based control asks whether your role may perform this kind of action. An ownership check asks whether this particular row is yours. Most applications need both.

**If interested:** A normal role may update todos, but only its own.

**Stop:** The todo example is enough.

**Follow-up:** What comes after roles and ownership? **Answer:** Attribute or relationship based rules.

### 166. How do you prevent one tenant from seeing another tenant's data?

*Q13.I5 · Design · Level 4 (3 to 5 minutes)*

**Say:** Every query is scoped by the tenant taken from the authenticated user, never from the request. I enforce it in one place, can add row-level security in PostgreSQL, and write tests where one tenant asks for another's data.

**If interested:** Caches, search indexes and background jobs need the tenant too.

**Stop:** Give query scoping and tests, then the extras.

**Follow-up:** Why tests with two tenants? **Answer:** With one tenant a missing filter cannot be seen.

### 167. Why is server-side request forgery (SSRF) especially dangerous in the cloud?

*Q13.I6 · Definition · Level 3 (1 to 2 minutes)*

**Say:** In SSRF the server is tricked into fetching a URL chosen by the attacker. In a cloud, an internal metadata address can hand out credentials.

**If interested:** I allow only known hosts and schemes and block private addresses.

**Stop:** Attack, why cloud, defence.

**Follow-up:** Why can checking the hostname once fail? **Answer:** It can resolve differently at request time, or redirect.

### 168. The cost of your LLM endpoint tripled overnight. What protections would you check or add?

*Q13.I7 · Debugging · Level 3 (1 to 2 minutes)*

**Say:** I check usage per user and per endpoint, then whether the endpoint requires login, has per-user quotas and token limits, and whether anything retries in a loop. Then I add alerts on spend.

**If interested:** A leaked key is another possibility.

**Stop:** Investigate first, then controls.

**Follow-up:** What would you do immediately? **Answer:** Limit or disable the abused access while investigating.

### 169. Authentication middleware protects every route. Is the API therefore safe?

*Q13.I8 · Yes or no · Level 2 (about 30 seconds)*

**Say:** No. It only proves who the caller is. Each route still has to check the role, the object and the fields.

**If interested:** Most serious API flaws are in those checks.

**Stop:** Stop after object-level checks.

**Follow-up:** How do you test them? **Answer:** With a second user trying the first user's resources.

### 170. In the course repository, which page shows other users' data?

*Q13.I9 · Code review · Level 2 (about 30 seconds)*

**Say:** The edit page in Project 5 loads a todo by id only, so a logged-in user can view another user's todo.

**If interested:** Adding the owner filter and returning 404 fixes it.

**Stop:** Page and fix.

**Follow-up:** Why was it missed? **Answer:** The same filter was present elsewhere, and no test used two users.

## Chapter 14: Testing

### 171. What is a pytest fixture?

*Q14.I1 · Definition · Level 2 (about 30 seconds)*

**Say:** A fixture is reusable setup that a test asks for by name, such as a client or a database. pytest can also clean it up afterwards.

**If interested:** Scope controls how often it is created.

**Stop:** One or two sentences.

**Follow-up:** Where do shared fixtures go? **Answer:** In conftest.py.

### 172. What is the difference between a unit test and an integration test?

*Q14.I2 · Difference · Level 2 (about 30 seconds)*

**Say:** A unit test checks one part on its own. An integration test checks parts working together, such as a route with a real database.

**If interested:** I want many fast unit tests and enough integration tests to trust the wiring.

**Stop:** One example each.

**Follow-up:** Which is a TestClient test? **Answer:** Usually an integration test of the application.

### 173. How do you test code that sends email without a real mail server?

*Q14.I3 · How it works · Level 2 (about 30 seconds)*

**Say:** I put sending mail behind a dependency, override it with a fake that records messages, and assert on what was recorded.

**If interested:** The real sender gets a few separate tests.

**Stop:** Override and assert.

**Follow-up:** How would you test a failure? **Answer:** Make the fake raise and check the response.

### 174. How do you keep database tests isolated from one another?

*Q14.I4 · How it works · Level 3 (1 to 2 minutes)*

**Say:** Each test runs inside a transaction that is rolled back at the end, or gets its own fresh database.

**If interested:** I test against the same database engine as production.

**Stop:** Method and why.

**Follow-up:** Why not delete rows afterwards? **Answer:** It is slower and easy to get wrong.

### 175. The code under test calls commit. How can the test still roll everything back?

*Q14.I5 · How it works · Level 4 (3 to 5 minutes)*

**Say:** I open a transaction on a connection and bind the session to it with savepoint mode. The application's commit only releases a savepoint, and the outer rollback removes everything.

**If interested:** In SQLAlchemy this is join_transaction_mode create_savepoint.

**Stop:** Explain the outer transaction and stop.

**Follow-up:** What would break this? **Answer:** Code that uses a separate connection of its own.

### 176. Is high test coverage enough to show that an application is correct and safe?

*Q14.I6 · Yes or no · Level 3 (1 to 2 minutes)*

**Say:** No. Coverage shows which lines ran, not whether the checks were right. The course project had 93 percent coverage and still had a public signing key and missing tests for other users.

**If interested:** I look for tests of failures and permissions.

**Stop:** One sharp example.

**Follow-up:** So is coverage useless? **Answer:** No, it shows what is not tested at all.

### 177. Each test passes when run alone but some fail when run together. Why?

*Q14.I7 · Debugging · Level 3 (1 to 2 minutes)*

**Say:** They share state: a dependency override not cleared, leftover data, a cache or a module global. I isolate each with fixtures that reset it.

**If interested:** Running tests in random order exposes this.

**Stop:** Cause and fix.

**Follow-up:** How do you find the culprit? **Answer:** Run the failing test after each earlier one until it breaks.

### 178. What is the difference between a mock and a fake?

*Q14.I8 · Difference · Level 2 (about 30 seconds)*

**Say:** A fake is a simple working replacement, like an in-memory mail box. A mock is set up with expectations and checks how it was called.

**If interested:** I prefer fakes because tests depend less on implementation.

**Stop:** One sentence each.

**Follow-up:** What is a stub? **Answer:** A replacement that just returns fixed values.

### 179. In the course repository, why do permission bugs pass the tests?

*Q14.I9 · Code review · Level 2 (about 30 seconds)*

**Say:** The tests override the current user with an admin every time, so no test acts as another normal user.

**If interested:** Add tests with two users and a non-admin.

**Stop:** Cause and missing test.

**Follow-up:** What would such a test assert? **Answer:** That user B gets 404 or 403 for user A's data.

## Chapter 15: Middleware, Logging and Observability

### 180. What is middleware?

*Q15.I1 · Definition · Level 1 (about 10 seconds)*

**Say:** Code that runs around every request, before it reaches the route and after the response is produced.

**If interested:** Logging, request ids, CORS and timing are typical.

**Stop:** One sentence and examples.

**Follow-up:** Can it stop a request? **Answer:** Yes, by returning a response without calling the next layer.

### 181. What is the difference between logs and metrics?

*Q15.I2 · Difference · Level 2 (about 30 seconds)*

**Say:** Logs record individual events with detail. Metrics are numbers over time, cheap to store and good for alerts.

**If interested:** Traces add where time went within one request.

**Stop:** One sentence each.

**Follow-up:** Which would you alert on? **Answer:** Metrics.

### 182. When several middlewares are added to an application, which one runs first?

*Q15.I3 · Predict the result · Level 2 (about 30 seconds)*

**Say:** The one added last runs first on the way in, because it wraps the others. It runs last on the way out.

**If interested:** So the order of add_middleware calls matters.

**Stop:** State in and out order.

**Follow-up:** Where would you put error logging? **Answer:** Near the outside, so it sees failures from inner layers.

### 183. What is the difference between a liveness check and a readiness check?

*Q15.I4 · Difference · Level 2 (about 30 seconds)*

**Say:** Liveness asks whether the process should be restarted. Readiness asks whether it should receive traffic right now.

**If interested:** A database outage should fail readiness, not liveness.

**Stop:** That example is the key.

**Follow-up:** What happens if liveness checks the database? **Answer:** A database blip restarts every instance.

### 184. Why would you write pure ASGI middleware instead of using BaseHTTPMiddleware?

*Q15.I5 · When to use · Level 4 (3 to 5 minutes)*

**Say:** Pure ASGI middleware works directly with the messages, so it handles streaming well and avoids some limits of BaseHTTPMiddleware around context and background work.

**If interested:** For simple cases the decorator style is fine.

**Stop:** Give the reason, offer an example.

**Follow-up:** What is the cost? **Answer:** More code and more care with the protocol.

### 185. What is high cardinality in metrics, and why is it a problem?

*Q15.I6 · Definition · Level 3 (1 to 2 minutes)*

**Say:** Cardinality is the number of distinct label combinations. Labels such as user id or full URL create huge numbers of series and overload the metrics system.

**If interested:** I label by route template instead.

**Stop:** Definition and the fix.

**Follow-up:** Where does the user id go then? **Answer:** In logs and traces.

### 186. The 99th percentile latency has doubled but the median is unchanged. What does that tell you?

*Q15.I7 · Debugging · Level 3 (1 to 2 minutes)*

**Say:** Most requests are fine but a small share is slow. I look at slow traces for one dependency, waits for pool connections, cold caches or large inputs.

**If interested:** Averages would hide it.

**Stop:** Interpret, then investigate.

**Follow-up:** What is p99? **Answer:** The latency that 99 percent of requests are faster than.

### 187. What is the difference between middleware and a dependency?

*Q15.I8 · Difference · Level 2 (about 30 seconds)*

**Say:** Middleware runs for all requests. A dependency runs only for routes that declare it and can give them a value.

**If interested:** Use dependencies for authentication of routes, middleware for cross-cutting logging.

**Stop:** One contrast.

**Follow-up:** Which runs first? **Answer:** Middleware.

### 188. In the course repository, why could a bug in Project 5 go unnoticed?

*Q15.I9 · Code review · Level 2 (about 30 seconds)*

**Say:** A bare except swallows the error and redirects, and nothing is logged, so a bug looks like a normal logout.

**If interested:** Log the exception and catch only expected errors.

**Stop:** Two causes and stop.

**Follow-up:** What would reveal it quickly? **Answer:** An error log, or a metric of unexpected redirects.

## Chapter 16: Files, Streaming, Server-Sent Events and WebSockets

### 189. Why are file uploads sent as multipart/form-data?

*Q16.I1 · How it works · Level 2 (about 30 seconds)*

**Say:** multipart/form-data can carry binary files and ordinary form fields in one request, without encoding the file as text.

**If interested:** FastAPI needs python-multipart to read it.

**Stop:** One or two sentences.

**Follow-up:** What about very large files? **Answer:** Upload directly to object storage with a signed URL.

### 190. What is the difference between Server-Sent Events and WebSockets?

*Q16.I2 · Difference · Level 2 (about 30 seconds)*

**Say:** Server-Sent Events send a stream from server to client over normal HTTP. WebSockets are a two-way connection.

**If interested:** For streaming model output, SSE is usually enough.

**Stop:** Direction is the key.

**Follow-up:** Which reconnects automatically? **Answer:** The browser's EventSource for SSE.

### 191. What is the difference between receiving a file as UploadFile and as bytes?

*Q16.I3 · Difference · Level 2 (about 30 seconds)*

**Say:** bytes reads the whole file into memory. UploadFile keeps small files in memory and spills large ones to disk, and can be read in pieces.

**If interested:** I use UploadFile for anything but tiny files.

**Stop:** Memory is the point.

**Follow-up:** Does UploadFile limit the size? **Answer:** No, I check the size myself and limit it at the proxy.

### 192. How do you report an error that happens in the middle of a streamed response?

*Q16.I4 · Design · Level 3 (1 to 2 minutes)*

**Say:** The status line is already sent, so I send an error event in the stream and close it. The client treats a missing done event as failure.

**If interested:** I log the real cause on the server.

**Stop:** Why the status cannot change, then the event.

**Follow-up:** What should happen on client disconnect? **Answer:** Stop the upstream work.

### 193. How do you scale an application that uses WebSockets to several servers?

*Q16.I5 · Design · Level 4 (3 to 5 minutes)*

**Say:** Each server only knows its own connections, so I publish messages through something shared such as Redis pub/sub. I also need limits, heartbeats and reconnect logic.

**If interested:** A load balancer must support long-lived connections.

**Stop:** Shared pub/sub first; details if asked.

**Follow-up:** Where do missed messages go? **Answer:** Plain pub/sub drops them, so store them if they matter.

### 194. Server-Sent Events work locally, but in production all events arrive at once. Why?

*Q16.I6 · Debugging · Level 2 (about 30 seconds)*

**Say:** Something is buffering the response, usually a proxy or compression. I disable buffering for that route and check the headers.

**If interested:** The server should flush each event.

**Stop:** Cause and fix.

**Follow-up:** How would you prove where it happens? **Answer:** Call the app directly, then through each layer.

### 195. The server's memory grows every time files are uploaded. What is the likely cause?

*Q16.I7 · Debugging · Level 2 (about 30 seconds)*

**Say:** The code probably reads whole files into memory. I process them in chunks and enforce a size limit.

**If interested:** Also check that nothing keeps references to the data.

**Stop:** Cause and fix.

**Follow-up:** What chunk size would you use? **Answer:** Something like 64 kilobytes to a megabyte.

### 196. What is the difference between streaming a response and Server-Sent Events?

*Q16.I8 · Difference · Level 2 (about 30 seconds)*

**Say:** Streaming just means sending the response in pieces. Server-Sent Events is a specific text format for streaming named events.

**If interested:** A CSV export is streamed but is not SSE.

**Stop:** The CSV example settles it.

**Follow-up:** What content type does SSE use? **Answer:** text/event-stream.

### 197. Why should user uploads not be stored under the static files folder?

*Q16.I9 · Code review · Level 2 (about 30 seconds)*

**Say:** Anything there is served to browsers. An uploaded HTML or script file could then run on your site.

**If interested:** Store outside it and serve downloads with safe headers.

**Stop:** Name stored script execution.

**Follow-up:** Is checking the extension enough? **Answer:** No, check the content and choose your own file name.

## Chapter 17: Templates and Full-Stack Basics

### 198. What is a template engine?

*Q17.I1 · Definition · Level 1 (about 10 seconds)*

**Say:** It fills data into an HTML template to produce the page on the server. FastAPI commonly uses Jinja2.

**If interested:** It escapes values by default for HTML.

**Stop:** One or two sentences.

**Follow-up:** When would you use a frontend framework instead? **Answer:** For highly interactive applications.

### 199. What is cross-site scripting (XSS)?

*Q17.I2 · Definition · Level 2 (about 30 seconds)*

**Say:** Cross-site scripting is when an attacker's script gets into a page and runs in other users' browsers.

**If interested:** Escaping output and a content security policy are the defences.

**Stop:** Definition and main defence.

**Follow-up:** Which template filter is dangerous? **Answer:** safe, on user input.

### 200. What is cross-site request forgery (CSRF), and how do you defend against it?

*Q17.I3 · Definition · Level 3 (1 to 2 minutes)*

**Say:** CSRF tricks a logged-in user's browser into sending a request they did not intend, using their cookie. I use SameSite cookies and a token that the attacker's page cannot read.

**If interested:** It matters when authentication is by cookie.

**Stop:** Attack and two defences.

**Follow-up:** Are bearer tokens in a header affected? **Answer:** Not normally, because the browser does not attach them by itself.

### 201. Why should a successful form submission be answered with a redirect?

*Q17.I4 · When to use · Level 2 (about 30 seconds)*

**Say:** So that refreshing or going back does not submit the form again.

**If interested:** Use status 303 after a POST.

**Stop:** One sentence.

**Follow-up:** Why 303 and not 307? **Answer:** 307 would repeat the POST.

### 202. Should a browser application keep its token in a cookie or in localStorage?

*Q17.I5 · Difference · Level 4 (3 to 5 minutes)*

**Say:** An HttpOnly cookie cannot be read by script, so injected code cannot steal it, but it needs CSRF protection. localStorage is readable by any script on the page. For browser apps I prefer the cookie.

**If interested:** XSS can still act as the user in either case.

**Stop:** Give the trade-off and your choice.

**Follow-up:** Which cookie attributes do you set? **Answer:** HttpOnly, Secure and SameSite.

### 203. After a framework upgrade, every HTML page returns a 500 error. What do you check first?

*Q17.I6 · Debugging · Level 3 (1 to 2 minutes)*

**Say:** I read the server error. A common cause is the changed TemplateResponse signature, where the request is now passed as its own first argument.

**If interested:** Pinning versions and testing page routes would catch it.

**Stop:** Check logs, name the likely cause.

**Follow-up:** How would you prevent it? **Answer:** A test that renders each page.

### 204. Does a CORS policy stop CSRF attacks?

*Q17.I7 · Yes or no · Level 2 (about 30 seconds)*

**Say:** No. A simple form post is sent without any preflight, so the request still happens; CORS only controls reading the response.

**If interested:** Use SameSite and CSRF tokens.

**Stop:** Stop after why.

**Follow-up:** Does checking the Origin header help? **Answer:** Yes, as an additional defence.

### 205. In the course repository, why does a broken page redirect to the login page?

*Q17.I8 · Code review · Level 2 (about 30 seconds)*

**Say:** A bare except catches every error and sends the user to the login page.

**If interested:** Catch only the authentication failure.

**Stop:** One sentence.

**Follow-up:** What should other errors do? **Answer:** Reach the error handler and be logged.

## Chapter 18: Background Jobs, Caching and Scaling

### 206. Why would you move work into a background job?

*Q18.I1 · When to use · Level 2 (about 30 seconds)*

**Say:** To answer the user quickly and do slow or unreliable work separately, where it can be retried.

**If interested:** Email, reports and file processing are typical.

**Stop:** Speed and reliability.

**Follow-up:** When is it not needed? **Answer:** When the user needs the result immediately and it is fast.

### 207. What is the TTL of a cached value?

*Q18.I2 · Definition · Level 1 (about 10 seconds)*

**Say:** The time to live: how long a cached value is kept before it expires.

**If interested:** It bounds how stale data can be.

**Stop:** One sentence.

**Follow-up:** How do you choose it? **Answer:** From how stale the data may acceptably be.

### 208. What is the difference between FastAPI's BackgroundTasks and a task queue such as Celery?

*Q18.I3 · Difference · Level 3 (1 to 2 minutes)*

**Say:** BackgroundTasks runs in the same process after the response, so a crash loses the task. A queue such as Celery stores jobs durably and runs them in separate workers with retries.

**If interested:** The queue costs more to operate.

**Stop:** Losable versus durable.

**Follow-up:** Which would you use for payments? **Answer:** A durable queue, with idempotency.

### 209. Why must jobs and retried requests be idempotent?

*Q18.I4 · When to use · Level 3 (1 to 2 minutes)*

**Say:** Because the same job or request can be delivered twice, for example after a timeout or crash. Running it twice must not charge or send twice.

**If interested:** A unique key stored with the result does it.

**Stop:** Why, and one technique.

**Follow-up:** Is exactly-once delivery possible? **Answer:** In practice design for at-least-once and make effects idempotent.

### 210. What is a cache stampede?

*Q18.I5 · Definition · Level 3 (1 to 2 minutes)*

**Say:** A popular cached value expires and many requests miss at once, all hitting the database. A lock so only one rebuilds, or staggered expiry, prevents it.

**If interested:** Serving the old value while refreshing also works.

**Stop:** Definition and one fix.

**Follow-up:** What does random jitter do? **Answer:** It stops many keys expiring at the same moment.

### 211. The job queue keeps growing. What do you do?

*Q18.I6 · Debugging · Level 3 (1 to 2 minutes)*

**Say:** Work arrives faster than it is processed. I check the arrival rate and job duration, add workers, make the job faster, or limit what is accepted.

**If interested:** Also look for jobs that fail and retry forever.

**Stop:** Arrival versus throughput.

**Follow-up:** What would you alert on? **Answer:** Queue depth and the age of the oldest job.

### 212. After a cache was added, users see each other's data. Why?

*Q18.I7 · Debugging · Level 2 (about 30 seconds)*

**Say:** The cache key does not include the user, so one user's result is served to another. I add the user or tenant to the key.

**If interested:** Then I clear the cache.

**Stop:** Cause and fix.

**Follow-up:** What about HTTP caching? **Answer:** Mark personal responses private or no-store.

### 213. What is the difference between horizontal and vertical scaling?

*Q18.I8 · Difference · Level 1 (about 10 seconds)*

**Say:** Vertical scaling is a bigger machine. Horizontal scaling is more machines or processes.

**If interested:** Horizontal needs the application to keep no local state.

**Stop:** One or two sentences.

**Follow-up:** What usually limits horizontal scaling? **Answer:** The shared database.

### 214. In the course repository, what would stop the Todo application from scaling?

*Q18.I9 · Code review · Level 3 (1 to 2 minutes)*

**Say:** It uses a SQLite file on local disk and returns whole lists without pagination. Several instances could not share it properly.

**If interested:** Move to PostgreSQL, paginate and keep state outside the process.

**Stop:** Name two blockers.

**Follow-up:** What would you do first? **Answer:** Change the database.

## Chapter 19: Git, GitHub and Continuous Integration

### 215. What is the difference between Git and GitHub?

*Q19.I1 · Difference · Level 1 (about 10 seconds)*

**Say:** Git is the version control tool on my machine. GitHub is a hosting service for Git repositories with pull requests and automation.

**If interested:** Others include GitLab and Bitbucket.

**Stop:** One or two sentences.

**Follow-up:** Can you use Git without GitHub? **Answer:** Yes.

### 216. What is the staging area in Git?

*Q19.I2 · Definition · Level 1 (about 10 seconds)*

**Say:** It is where I gather exactly the changes that will go into the next commit.

**If interested:** git add puts them there.

**Stop:** One sentence.

**Follow-up:** How do you stage part of a file? **Answer:** git add with the patch option.

### 217. What is the difference between merge and rebase?

*Q19.I3 · Difference · Level 3 (1 to 2 minutes)*

**Say:** Merge joins two histories with a merge commit. Rebase replays my commits on top of another branch, giving a straight history with new commit ids.

**If interested:** I avoid rebasing commits that others already use.

**Stop:** The rule about shared commits matters.

**Follow-up:** What is a squash merge? **Answer:** All the branch commits become one.

### 218. What is the difference between git reset and git revert?

*Q19.I4 · Difference · Level 2 (about 30 seconds)*

**Say:** reset moves the branch pointer, rewriting local history. revert adds a new commit that undoes an earlier one, which is safe on shared branches.

**If interested:** reset with hard also discards changes in files.

**Stop:** Say which is safe for shared history.

**Follow-up:** Can a reset commit be recovered? **Answer:** Usually, through the reflog.

### 219. How is a Git commit identified?

*Q19.I5 · How it works · Level 2 (about 30 seconds)*

**Say:** By a hash of its content, parent and metadata, so changing anything gives a different commit.

**If interested:** That is why rewriting history creates new ids.

**Stop:** One or two sentences.

**Follow-up:** What does a commit point to? **Answer:** A snapshot of the files and its parent commits.

### 220. You have pushed a password to a remote repository. What do you do?

*Q19.I6 · Design · Level 3 (1 to 2 minutes)*

**Say:** Revoke and replace the password immediately, then remove it from history and check access logs.

**If interested:** Others may already have cloned it, so cleaning history is not enough.

**Stop:** Revoke first.

**Follow-up:** How do you prevent it? **Answer:** Ignore secret files and use secret scanning.

### 221. The CI checks pass on your machine but fail on the server. What could differ?

*Q19.I7 · Debugging · Level 3 (1 to 2 minutes)*

**Say:** Versions of Python or packages, missing environment variables, file name case on Linux, test order or timing.

**If interested:** Pinned dependencies and a matching local container narrow it down.

**Stop:** List a few differences.

**Follow-up:** Where do you look first? **Answer:** The first error in the CI log.

### 222. What is the difference between git fetch and git pull?

*Q19.I8 · Difference · Level 1 (about 10 seconds)*

**Say:** fetch downloads new commits without changing my files. pull fetches and then integrates them.

**If interested:** pull can merge or rebase, depending on settings.

**Stop:** One sentence.

**Follow-up:** Why fetch first? **Answer:** To see what changed before integrating.

### 223. In the course repository, why is a compiled .pyc file tracked?

*Q19.I9 · Code review · Level 2 (about 30 seconds)*

**Say:** It was committed before it was ignored, and ignore rules do not affect files already tracked.

**If interested:** git rm with the cached option stops tracking it.

**Stop:** Cause and fix.

**Follow-up:** Does that remove it from history? **Answer:** No.

## Chapter 20: Docker and Deployment

### 224. What is the difference between a Docker image and a container?

*Q20.I1 · Difference · Level 1 (about 10 seconds)*

**Say:** An image is the packaged, read-only template. A container is a running instance of it.

**If interested:** One image can run many containers.

**Stop:** One or two sentences.

**Follow-up:** What happens to files written in a container? **Answer:** They are lost when it is removed, unless in a volume.

### 225. Why are Docker volumes needed?

*Q20.I2 · When to use · Level 2 (about 30 seconds)*

**Say:** Containers are replaceable, so data that must survive goes in a volume.

**If interested:** The database's data directory is the usual case.

**Stop:** One sentence and example.

**Follow-up:** Is a volume a backup? **Answer:** No.

### 226. Why does a Dockerfile copy the requirements file before the application code?

*Q20.I3 · How it works · Level 2 (about 30 seconds)*

**Say:** Docker caches layers. If requirements have not changed, the slow install step is reused and only the code layer is rebuilt.

**If interested:** The order in the Dockerfile decides what is rebuilt.

**Stop:** Caching is the answer.

**Follow-up:** What does .dockerignore do? **Answer:** It keeps files such as .env and caches out of the build.

### 227. How does one container reach another in Docker Compose?

*Q20.I4 · How it works · Level 1 (about 10 seconds)*

**Say:** By its service name on the Compose network, for example the host db.

**If interested:** localhost inside a container means that container itself.

**Stop:** One sentence.

**Follow-up:** Do you need to publish the database port for that? **Answer:** No.

### 228. How do you release a new version without downtime?

*Q20.I5 · Design · Level 4 (3 to 5 minutes)*

**Say:** I replace instances gradually, send traffic only to ones that pass readiness, and let old ones finish their requests. Database changes must work with both versions.

**If interested:** Keep the previous image so I can roll back.

**Stop:** Rolling, readiness, compatible schema.

**Follow-up:** What about a column rename? **Answer:** Use expand and contract.

### 229. A container exits immediately after starting. How do you find the reason?

*Q20.I6 · Debugging · Level 2 (about 30 seconds)*

**Say:** I read the container's logs and exit code. Usually it is a missing setting or a wrong start command.

**If interested:** docker inspect shows the configuration.

**Stop:** Logs first.

**Follow-up:** How do you debug if it exits too fast? **Answer:** Run the image with a shell instead of its command.

### 230. The application works locally but cannot be reached when it runs in Docker. Why?

*Q20.I7 · Debugging · Level 2 (about 30 seconds)*

**Say:** The server is listening only on 127.0.0.1 inside the container, or the port is not published. It must listen on 0.0.0.0 and be mapped with -p.

**If interested:** Check the mapping with docker ps.

**Stop:** Two causes.

**Follow-up:** Is 0.0.0.0 a security risk here? **Answer:** Exposure is controlled by what you publish and the firewall.

### 231. What is the difference between EXPOSE in a Dockerfile and the -p option?

*Q20.I8 · Difference · Level 1 (about 10 seconds)*

**Say:** EXPOSE only documents which port the image uses. -p actually publishes it to the host.

**If interested:** Compose uses the ports section.

**Stop:** One sentence.

**Follow-up:** Can containers talk without -p? **Answer:** Yes, on the same network.

### 232. In the course repository, why would your data disappear after a redeployment in a container?

*Q20.I9 · Code review · Level 2 (about 30 seconds)*

**Say:** The SQLite file lives inside the container, which is replaced on redeploy.

**If interested:** Use a database server, or at least a volume.

**Stop:** Cause and fix.

**Follow-up:** Why not SQLite in a volume with several instances? **Answer:** Concurrent writers and shared files cause trouble.

## Chapter 21: LLM APIs with FastAPI

### 233. Why should a language model's answer be streamed to the client?

*Q21.I1 · When to use · Level 2 (about 30 seconds)*

**Say:** Answers take seconds to minutes, so streaming shows output immediately and avoids idle timeouts.

**If interested:** It does not make the whole answer faster.

**Stop:** Perceived speed and timeouts.

**Follow-up:** What do you use in FastAPI? **Answer:** A streaming response or Server-Sent Events.

### 234. What is a token in the context of a language model?

*Q21.I2 · Definition · Level 1 (about 10 seconds)*

**Say:** A piece of text the model reads or writes. Limits and prices are counted in tokens.

**If interested:** Input and output tokens are priced differently.

**Stop:** One or two sentences.

**Follow-up:** What is the context window? **Answer:** The most a request and its reply can hold.

### 235. How do you get reliable JSON from a language model?

*Q21.I3 · How it works · Level 3 (1 to 2 minutes)*

**Say:** I ask for structured output with a JSON schema, validate the result against a Pydantic model and check why the model stopped. If it fails, I do not pass it on.

**If interested:** A valid shape does not mean the content is true.

**Stop:** Schema, validation, stop reason.

**Follow-up:** What would cut off JSON? **Answer:** Reaching the output token limit.

### 236. When a model "uses a tool", who actually runs it?

*Q21.I4 · Yes or no · Level 2 (about 30 seconds)*

**Say:** My code does. The model only asks for a tool with arguments; I validate, authorise, run it and send back the result.

**If interested:** The user identity comes from my authentication, never from the model.

**Stop:** Stress who is in control.

**Follow-up:** How do you stop endless tool calls? **Answer:** A maximum number of turns and a budget.

### 237. What is prompt injection?

*Q21.I5 · Definition · Level 3 (1 to 2 minutes)*

**Say:** Text that the model reads, from a user or a document, contains instructions that change its behaviour. Filtering cannot fully prevent it, so I limit what the model can do.

**If interested:** Irreversible actions need human confirmation.

**Stop:** Definition and containment.

**Follow-up:** Does a strong system prompt solve it? **Answer:** No, it helps but is not a security boundary.

### 238. How do you report an error that occurs after a streamed answer has started?

*Q21.I6 · Design · Level 3 (1 to 2 minutes)*

**Say:** The status code has already gone, so I send an error event, and the client treats a stream without a done event as incomplete.

**If interested:** Provider error details stay in my logs.

**Stop:** One mechanism and why.

**Follow-up:** Should you retry automatically? **Answer:** Not once output has been shown, unless the client can discard it.

### 239. The bill for your language model doubled. What do you check?

*Q21.I7 · Debugging · Level 3 (1 to 2 minutes)*

**Say:** I break down token usage by user, route and model, then look at growing conversation history, retries, tool loops and abuse.

**If interested:** Then I add quotas and alerts.

**Stop:** Measure first.

**Follow-up:** How do you cut input cost for repeated context? **Answer:** Prompt caching.

### 240. What is the difference between the status codes 429 and 529 from a model provider?

*Q21.I8 · Difference · Level 2 (about 30 seconds)*

**Say:** 429 means I exceeded my rate limit. 529 means the provider is overloaded.

**If interested:** For both I back off; for 429 I respect retry-after when it is given.

**Stop:** One sentence each.

**Follow-up:** Does the SDK retry these? **Answer:** Yes, a couple of times by default.

### 241. In the course repository, what must be fixed before an AI assistant is allowed to read users' todos?

*Q21.I9 · Code review · Level 2 (about 30 seconds)*

**Say:** Authorisation. The assistant acts with the API's permissions, so ownership checks and authentication must be correct first.

**If interested:** The tool must take the user id from the token.

**Stop:** One word, then why.

**Follow-up:** Would a system prompt be enough? **Answer:** No.

## Chapter 22: RAG and Agent Backends

### 242. What is retrieval-augmented generation (RAG)?

*Q22.I1 · Definition · Level 2 (about 30 seconds)*

**Say:** RAG retrieves relevant passages from my documents and puts them into the request, so the model answers from them and can cite them.

**If interested:** It keeps knowledge current without retraining.

**Stop:** Retrieve, then generate.

**Follow-up:** Where do permissions apply? **Answer:** In the retrieval query.

### 243. What is an embedding?

*Q22.I2 · Definition · Level 2 (about 30 seconds)*

**Say:** A list of numbers representing the meaning of a text, so that similar texts are close together.

**If interested:** Documents and questions must use the same embedding model.

**Stop:** One or two sentences.

**Follow-up:** What happens if you change the model? **Answer:** Everything has to be embedded again.

### 244. Why are documents split into chunks?

*Q22.I3 · When to use · Level 2 (about 30 seconds)*

**Say:** So that retrieval returns focused passages that fit the context, not whole documents.

**If interested:** Too small loses context; a little overlap helps.

**Stop:** One reason and the trade-off.

**Follow-up:** How would you choose the size? **Answer:** By measuring retrieval on an evaluation set.

### 245. What is the difference between exact and approximate vector search?

*Q22.I4 · Difference · Level 3 (1 to 2 minutes)*

**Say:** Exact search compares the question with every vector. An approximate index such as HNSW is much faster but may miss some results.

**If interested:** Filters combined with an approximate index can return fewer rows than asked.

**Stop:** Speed versus recall.

**Follow-up:** How do you know what you lose? **Answer:** Compare its results with exact search on samples.

### 246. How do you evaluate a RAG system?

*Q22.I5 · Design · Level 4 (3 to 5 minutes)*

**Say:** In two parts. For retrieval, whether the right passage is in the top results. For answers, whether they are correct and supported by the sources, including saying I do not know when they should.

**If interested:** I keep a fixed test set and run it after every change.

**Stop:** Separate retrieval from answers, then stop.

**Follow-up:** What is recall at k? **Answer:** The share of questions whose right passage is among the first k results.

### 247. How do you make an AI agent secure?

*Q22.I6 · Design · Level 4 (3 to 5 minutes)*

**Say:** Give it only narrow tools with the user's own permissions, validate every argument, require approval for irreversible actions, limit turns and cost, and log each call.

**If interested:** Assume any document it reads may contain instructions.

**Stop:** Name the controls; expand on request.

**Follow-up:** Who confirms an action? **Answer:** The user, in a separate authenticated request.

### 248. A RAG application gives confident but wrong answers. What do you check?

*Q22.I7 · Debugging · Level 3 (1 to 2 minutes)*

**Say:** I look at what was retrieved for those questions. Then chunking, stale or missing documents, and whether the system allows the model to say it does not know.

**If interested:** Storing retrieved ids with each answer makes this possible.

**Stop:** Retrieval first.

**Follow-up:** And if retrieval is correct? **Answer:** Tighten the instructions and check the citations against the sources.

### 249. What is the difference between RAG and fine-tuning?

*Q22.I8 · Difference · Level 3 (1 to 2 minutes)*

**Say:** RAG supplies knowledge at the time of the request. Fine-tuning changes the model itself, which suits style or behaviour more than facts that change.

**If interested:** RAG also allows access control and citations.

**Stop:** Knowledge versus behaviour.

**Follow-up:** Can they be combined? **Answer:** Yes.

### 250. Which existing rule in the course repository shows how retrieval should be protected?

*Q22.I9 · Code review · Level 2 (about 30 seconds)*

**Say:** The todo queries filter by the owner's id. Retrieval needs the same filter inside the search itself.

**If interested:** Filtering the answer afterwards is too late.

**Stop:** Name the filter.

**Follow-up:** What identifies the tenant? **Answer:** The authenticated user, never the request body.

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [FastAPI: The Complete Course](https://github.com/codingwithroby/fastapi-the-complete-course) by Eric Roby, with corrections and additions.

</div>
