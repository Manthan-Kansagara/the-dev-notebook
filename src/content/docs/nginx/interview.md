---
title: "Nginx interview questions"
description: "Nginx interview questions: Web server, reverse proxy, HTTPS and load balancing."
sidebar: {"label":"Interview questions","order":2}
head: [{"tag":"style","content":"html:root{--hue:60}"}]
---

<nav class="doc-tabs" aria-label="Nginx documents" data-pagefind-ignore><a href="/nginx/handbook/">Handbook</a><a href="/nginx/interview/" aria-current="true">Interview</a><a href="/nginx/visual/">Visual guide</a><a href="/nginx/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Nginx 1.30</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Nginx_Interview_Answer_Guide.pdf">Interview questions PDF</a></p>

How deep to go and where to stop, followed by spoken answers for a backend developer. The answers use the handbook, including its parts that are not from the videos.

## Part 1: The method

Answer the question first, in one or two sentences. Then offer a reason, an example or a trade-off, and stop.

| Level | Time | Use it for |
|---|---|---|
| Depth 1 | 10 to 20 seconds | a single fact |
| Depth 2 | 30 to 60 seconds | "what", "why", "how" |
| Depth 3 | 1 to 2 minutes | comparisons, debugging, design |

## Part 2: The web server

### 1. What is Nginx and what is it used for?

*Depth 2*

**Say:** Nginx is web server software. I use it for three jobs: serving static files, acting as a reverse proxy in front of an application, and sharing requests between several copies of that application. It can also end HTTPS, cache and compress.

### 2. Why can it handle so many connections?

*Depth 2*

**Say:** It is event-driven. A few worker processes each watch many connections and act only on the ones that are ready. Most connections are waiting most of the time, so waiting clients cost very little.

**Add if asked:** The limit is `worker_processes` times `worker_connections`, but proxied requests also use a connection to the backend, and the operating system limits open files.

### 3. What are directives and contexts?

*Depth 1*

**Say:** A directive is one setting, a name and its values. A context is a directive with braces that holds others. The usual nesting is `http`, then `server` for a site, then `location` for a path.

### 4. How does Nginx choose a location?

*Depth 3*

**Say:** An exact match with `=` wins at once. Otherwise it remembers the longest matching prefix. If that prefix has `^~`, it is used. If not, the regular expressions are tried in file order and the first match wins. If none matches, the longest prefix is used.

### 5. Why does refreshing a React page give 404, and how do you fix it?

*Depth 2*

**Say:** The route exists only in the browser's router, not as a file. `try_files $uri $uri/ /index.html;` sends `index.html` when no file matches, and React then shows the page.

**Follow-up:** *Any side effect?* A missing CSS file also returns `index.html` with status 200, which can hide mistakes.

## Part 3: Reverse proxy

### 6. Forward proxy versus reverse proxy?

*Depth 2*

**Say:** A forward proxy works for the client and hides the client from the website. A reverse proxy works for the server owner and hides the backend from the client. Nginx is normally the reverse one.

### 7. Does hiding the backend port make it secure?

*Depth 2*

**Say:** Not by itself. The port must also not be published, or people can skip Nginx. And Nginx still forwards bad requests, so the application needs its own authentication and validation.

### 8. The backend sees every request coming from one IP. Why?

*Depth 2*

**Say:** It sees Nginx's address. I set `X-Real-IP` and `X-Forwarded-For`, plus `Host` and `X-Forwarded-Proto`, and tell the application to trust them only from the proxy.

**Follow-up:** *Can a client fake `X-Forwarded-For`?* Yes. Nginx appends to what the client sent, so the first value must not be trusted.

### 9. What does the trailing slash in `proxy_pass` change?

*Depth 2*

**Say:** Without a path after the port, the request path is passed on unchanged. With a path, even just `/`, it replaces the part that `location` matched. So with `location /api/` and `proxy_pass http://backend:8080/`, `/api/users` arrives as `/users`.

### 10. What is TLS termination?

*Depth 2*

**Say:** Nginx holds the certificate and decrypts HTTPS, then usually calls the backend over HTTP inside a private network. Certificates are managed in one place.

**Add if asked:** If the internal network is not trusted, encrypt that hop too.

### 11. What must you never cache?

*Depth 2*

**Say:** Personal responses under a shared key, because one user can get another user's data. When there is an `Authorization` header or a session cookie, I skip the cache in both directions: `proxy_cache_bypass` so it is not answered from the cache, and `proxy_no_cache` so it is not stored.

## Part 4: Load balancing

### 12. Which balancing methods do you know?

*Depth 2*

**Say:** Round robin is the default. `weight` gives stronger servers more requests, `least_conn` picks the server with the fewest active connections, and `ip_hash` keeps a client on the same server.

### 13. What happens when one replica dies?

*Depth 3*

**Say:** Open source Nginx notices from failed requests. It tries the next server, and after `max_fails` failures it avoids the bad one for `fail_timeout`. By default it does not retry a POST that was already sent, because it could run twice.

### 14. You scale from three replicas to five and the new ones get no traffic. Why?

*Depth 3*

**Say:** Nginx looked up the service name when it started and kept those addresses. A reload fixes it now. For a lasting fix, I use an `upstream` with a `zone`, the `resolve` option and a `resolver`, so the name is looked up again.

### 15. Is `depends_on` enough to wait for the application?

*Depth 1*

**Say:** No. It waits for the container to start, not for the application to be ready. I add a health check and `condition: service_healthy`.

### 16. Users get 502. How do you debug it?

*Depth 3*

**Say:** 502 means Nginx did not get a valid response from the backend. I read the Nginx error log first, then check that the backend is running, that it listens on the expected port and not only on localhost, and that Nginx has its current address. A 504 is different: Nginx gave up waiting, either while connecting or while reading the answer.

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [NGINX Explained in 100 Seconds](https://www.youtube.com/watch?v=JKxlsvZXG7c) by Fireship, [Master Nginx with Docker](https://www.youtube.com/watch?v=Cg5yC2VFJJ0) by Geekific, and [Nginx Explained in Hindi](https://www.youtube.com/watch?v=cn17PIgdMqk) by Code Step By Step, with corrections and additions.

</div>
