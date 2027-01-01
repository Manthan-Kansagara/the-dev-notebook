---
title: "Nginx cheat sheet"
description: "Nginx cheat sheet: Web server, reverse proxy, HTTPS and load balancing."
sidebar: {"label":"Cheat sheet","order":4}
head: [{"tag":"style","content":"html:root{--hue:60}"}]
---

<nav class="doc-tabs" aria-label="Nginx documents" data-pagefind-ignore><a href="/nginx/handbook/">Handbook</a><a href="/nginx/interview/">Interview</a><a href="/nginx/visual/">Visual guide</a><a href="/nginx/cheatsheet/" aria-current="true">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Nginx 1.30</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Nginx_Revision_Cheat_Sheet.pdf">Cheat sheet PDF</a></p>

Everything on a few pages for the night before. It includes the handbook's added parts.

## Ideas in one line

| Term | One line |
|---|---|
| Nginx | Web server, reverse proxy and load balancer |
| Event-driven | Each worker watches many connections and acts on the ready ones |
| Directive / context | One setting / a setting with braces that holds others |
| Forward proxy | Works for the client, hides the client |
| Reverse proxy | Works for the server, hides the backend |
| TLS termination | Nginx decrypts HTTPS, then calls the backend over HTTP |
| Upstream | A named group of backend servers |

## Configuration map

| Context | Typical directives |
|---|---|
| main | `user`, `worker_processes`, `error_log` |
| `events` | `worker_connections` |
| `http` | `include mime.types`, `access_log`, `upstream`, `proxy_cache_path` |
| `server` | `listen`, `server_name`, `root`, `ssl_certificate` |
| `location` | `try_files`, `proxy_pass`, `proxy_set_header`, `return` |

## Which location wins

1. `location = /path` (exact)
2. Longest prefix, if it is marked `^~`
3. First matching regex in file order (`~` respects case, `~*` ignores it)
4. Longest prefix

## The slash rule

| `location` | `proxy_pass` | `/api/users` arrives as |
|---|---|---|
| `/api/` | `http://backend:8080` | `/api/users` |
| `/api/` | `http://backend:8080/` | `/users` |

## Lines to know by heart

```nginx
try_files $uri $uri/ /index.html;                                # React build
return 301 https://$host$request_uri;                            # HTTP to HTTPS
proxy_set_header Host              $host;
proxy_set_header X-Real-IP         $remote_addr;
proxy_set_header X-Forwarded-For   $proxy_add_x_forwarded_for;
proxy_set_header X-Forwarded-Proto $scheme;
```

## Load balancing

| Method | Chooses |
|---|---|
| Round robin (default) | Next server in turn |
| `weight=3` | This server three times as often |
| `least_conn` | Fewest active connections |
| `ip_hash` | Same client, same server |

| Setting | Default | Meaning |
|---|---|---|
| `max_fails` | 1 | Failures before a server is avoided |
| `fail_timeout` | 10 s | Counting window, and how long it is avoided |
| `proxy_connect_timeout`, `proxy_read_timeout` | 60 s each | Wait to connect / wait between two reads |

## Status codes from Nginx

| Code | Usual cause |
|---|---|
| 403 | `deny` rule, or no permission to read the file |
| 404 | Wrong `root`, or no matching file |
| 429 | Your `limit_req_status 429` (the default is 503) |
| 502 | Backend down, wrong port, or invalid answer |
| 504 | Timeout while connecting or waiting for the answer |

## Commands

| Task | Command |
|---|---|
| Test the configuration | `nginx -t` |
| Test and print all configuration files on disk | `nginx -T` |
| Reload without dropping users | `nginx -s reload` |
| In Docker | `docker exec NAME nginx -t` |
| Logs | `docker logs -f NAME` |

## Traps

- Hiding a port is not security: do not publish it.
- One `proxy_set_header` in a `location` cancels all inherited ones.
- `X-Forwarded-For` can be faked by the client.
- `gzip on` alone compresses only `text/html`.
- Never cache personal responses under a shared key.
- A service name is looked up at start: reload after scaling, or use `resolve` with a `zone` and a `resolver`.
- `depends_on` waits for start, not for readiness.

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [NGINX Explained in 100 Seconds](https://www.youtube.com/watch?v=JKxlsvZXG7c) by Fireship, [Master Nginx with Docker](https://www.youtube.com/watch?v=Cg5yC2VFJJ0) by Geekific, and [Nginx Explained in Hindi](https://www.youtube.com/watch?v=cn17PIgdMqk) by Code Step By Step, with corrections and additions.

</div>
