---
title: "Docker and Deployment"
description: "Docker and Deployment: a chapter of the FastAPI handbook."
head: [{"tag":"title","content":"Docker and Deployment | FastAPI notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"20. Docker and Deployment","order":21}
---

<nav class="doc-tabs" aria-label="FastAPI documents" data-pagefind-ignore><a href="/fastapi/handbook/" aria-current="true">Handbook</a><a href="/fastapi/interview/">Interview</a><a href="/fastapi/visual/">Visual guide</a><a href="/fastapi/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>FastAPI 0.168 and Pydantic 2.14</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/FastAPI_Learning_Handbook.pdf">Handbook PDF</a></p>

> Research date: 24 December 2026. Image and Compose stack built and run with Docker Engine 29.10.1 on Windows. Nothing was deployed to a cloud provider.

## 20.1 Learning objectives

- Explain images, containers, volumes and networks.
- Write a small, safe Dockerfile.
- Run an API with PostgreSQL using Compose.
- Configure a production deployment and release safely.

## 20.2 Concepts

### 20.2.1 Containers

An **image** is a packaged filesystem and start command. A **container** is a running instance. Unlike a virtual machine, it shares the host's kernel. The same image runs on your laptop, in CI and in production.

| Term | Meaning |
|---|---|
| Dockerfile | Recipe for an image |
| Layer | Result of a step; cached and reused |
| Volume | Data that outlives containers |
| Network | Containers reach each other by service name |
| Registry | Stores images |

Containers are disposable: keep no important data in them.

### 20.2.2 What production needs

| Concern | Solution |
|---|---|
| TLS | Load balancer or reverse proxy |
| Process supervision | Orchestrator or platform restarts |
| Configuration and secrets | Environment or secret store |
| Migrations | A separate release step |
| Health | Liveness and readiness checks |
| Logs and metrics | Collected from standard output |

With an orchestrator, run **one server process per container** and add containers. On a single server, `--workers` uses several cores. Behind a proxy add `--proxy-headers` and trust only that proxy (`--forwarded-allow-ips`). The old `tiangolo/uvicorn-gunicorn-fastapi` base image is deprecated.

### 20.2.3 Deployment choices

| Choice | You manage | Good for |
|---|---|---|
| Platform as a service (Render, slides 227 to 232; Railway; Fly.io; FastAPI Cloud) | The application | Small teams |
| Managed containers (Cloud Run, ECS, Azure Container Apps) | Images and configuration | Most services |
| Kubernetes | A lot | Large organisations |
| Virtual machine | Everything | Simple or special needs |

Prices and free tiers change; check the provider. Slide 229's pricing was not checked.

## 20.3 Basic commands

```bash
docker build -t my-api .
docker run -p 8000:8000 -e SHOP_SECRET_KEY=... my-api
docker compose up -d --build --wait
docker compose logs -f api
docker compose down          # keeps volumes
docker compose down -v       # DELETES volumes and their data
```

> `docker compose up`, `down` and `down -v` were run (section 20.5); `docker build`, `docker run` and `logs` were not run as written.

## 20.4 Repository code walkthrough

The course repository has no Dockerfile or deployment configuration. To deploy a Todo project as it stands, these block you:

| Issue | Change |
|---|---|
| SQLite file inside the project | Lost when the container is replaced; use PostgreSQL |
| Secret in code | Environment |
| Paths like `TodoApp/static` | Set the working directory or use `Path(__file__)` |
| Unpinned dependencies | Pin |
| `create_all` | Migration step |
| No logging | Chapter 15 |

## 20.5 Practical implementation

This packages the layered service of chapter 7.

*Production-oriented example* · Executed and verified

```text title="requirements.txt"
fastapi[standard]==0.168.4
pydantic-settings==2.16.4
sqlalchemy==2.1.10
psycopg[binary]==3.3.11
```

> Built and run through Docker Compose; the output is shown under compose.yaml in this chapter.

```text title="Dockerfile"
# syntax=docker/dockerfile:1
FROM python:3.13-slim

ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1 PIP_NO_CACHE_DIR=1
WORKDIR /code

# dependencies first: this layer is reused while only the code changes
COPY requirements.txt .
RUN pip install -r requirements.txt

COPY app ./app
RUN useradd --create-home --uid 10001 appuser
USER appuser

EXPOSE 8000
HEALTHCHECK --interval=5s --timeout=3s --retries=5 \
  CMD ["python", "-c", "import urllib.request; urllib.request.urlopen('http://127.0.0.1:8000/healthy')"]

# exec form, so the server receives the stop signal
CMD ["uvicorn", "app.main:create_app", "--factory", "--host", "0.0.0.0", "--port", "8000"]
```

> Built and run through Docker Compose; the output is shown under compose.yaml in this chapter.

```text title=".dockerignore"
.env
.git
.venv
__pycache__/
*.db
tests/
```

> Built and run through Docker Compose; the output is shown under compose.yaml in this chapter.

```yaml title="compose.yaml"
services:
  db:
    image: postgres:17
    environment:
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD:?set it in .env}
      POSTGRES_DB: shop
    volumes:
      - dbdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD", "pg_isready", "-U", "postgres", "-d", "shop"]
      interval: 3s
      retries: 15

  api:
    build: .
    image: hb-shop:test
    environment:
      SHOP_SECRET_KEY: ${SHOP_SECRET_KEY:?set it in .env}
      SHOP_DATABASE_URL: postgresql+psycopg://postgres:${POSTGRES_PASSWORD}@db:5432/shop
    ports:
      - "127.0.0.1:8099:8000"
    depends_on:
      db:
        condition: service_healthy

volumes:
  dbdata:
```

### Real output (run on 24 December 2026)

```text
$ docker compose up -d --build --wait
 Container hbshop-api-1 Healthy 
 Container hbshop-db-1 Healthy 
 Image hb-shop:test Built 
$ curl -X POST http://127.0.0.1:8099/api/v1/products -d '{"name":"Pen","stock":10}'
{"name":"Pen","stock":10,"id":1}  -> 201
$ docker compose exec api id
uid=10001(appuser) gid=10001(appuser) groups=10001(appuser)
$ docker compose down && docker compose up -d --wait   # data must survive
$ curl http://127.0.0.1:8099/api/v1/products/1
{"name":"Pen","stock":10,"id":1}  -> 200
$ docker image ls hb-shop:test
hb-shop:test  352MB
```

Put `POSTGRES_PASSWORD` and `SHOP_SECRET_KEY` in a `.env` file that is never committed. Compose substitutes them, and `:?` stops with a message if one is missing. Avoid `@`, `:` or `/` in this password because it is placed in a URL without encoding.

Observed results:

| Check | Result |
|---|---|
| Stack start with `--wait` | Both services healthy |
| `POST /api/v1/products` | Created |
| Process user | `uid=10001(appuser)` |
| `down`, then `up` again | The product was still there (volume) |
| `stop` | Under 1 second, "Shutting down" logged |
| Image size | 352 MB |

The application still calls `create_all` at start (teaching only). For production run `alembic upgrade head` as its own step before starting new containers.

## 20.6 Internal working

Each instruction creates a layer; if the instruction and its inputs are unchanged, Docker reuses it. That is why requirements are copied before code. On stop, Docker sends `SIGTERM` to process 1, waits, then kills. The **exec form** of `CMD` makes the server process 1; a shell form may not forward the signal.

## 20.7 Common mistakes and best practices

| Mistake | Better |
|---|---|
| Running as root | A normal user |
| `latest` tags | Specific tags or digests |
| Secrets in the image or `ENV` | Inject at run time |
| Publishing the database port | Keep it internal |
| `--reload` in production | Never |
| No `.dockerignore` | Leaks and large images |
| Migrations in every replica | One release job |

## 20.8 Tools and alternatives

| Tool | Use |
|---|---|
| uv in Docker | Faster, locked installs (`uv sync --locked`); pin the uv image |
| Multi-stage builds | Keep build tools out of the final image |
| Docker Scout, Trivy | Image vulnerability scanning |
| Podman | Alternative engine |
| Caddy, Nginx, Traefik | Reverse proxy and TLS |

These were not run.

## 20.9 Real-world engineering

**A release:** CI tests and builds an image tagged with the commit, scans it, pushes it, runs migrations, replaces instances gradually, watches error rate and latency, and rolls back to the previous image if needed. A rollback does not undo a migration, so keep schema changes backward compatible (chapter 11).

- Set memory and CPU limits.
- Back up the database and test restores.
- **GenAI link:** API containers stay small when models are hosted; self-hosted models need GPU images and very different scaling.

## 20.10 Interview questions

**Interview question 20.I1 (Beginner).** What is the difference between a Docker image and a container?

*Answer:* Package versus running instance.

**Interview question 20.I2 (Beginner).** Why are Docker volumes needed?

*Answer:* To keep data when containers are replaced.

**Interview question 20.I3 (Intermediate).** Why does a Dockerfile copy the requirements file before the application code?

*Answer:* Layer caching.

**Interview question 20.I4 (Intermediate).** How does one container reach another in Docker Compose?

*Answer:* By service name, here `db`.

**Interview question 20.I5 (Advanced).** How do you release a new version without downtime?

*Answer:* Rolling replacement with readiness checks and compatible schema changes.

**Interview question 20.I6 (Scenario).** A container exits immediately after starting. How do you find the reason?

*Answer:* Read the logs; often a missing variable.

**Interview question 20.I7 (Scenario).** The application works locally but cannot be reached when it runs in Docker. Why?

*Answer:* The server listens on 127.0.0.1; use 0.0.0.0.

**Interview question 20.I8 (Confusing).** What is the difference between EXPOSE in a Dockerfile and the -p option?

*Answer:* Documentation versus actually publishing.

**Interview question 20.I9 (Repository).** In the course repository, why would your data disappear after a redeployment in a container?

*Answer:* SQLite inside the container.

## 20.11 FAQs

**FAQ 20.F1.** Should a Python image be based on Alpine or on the slim variant?

*Answer:* Slim has fewer compatibility surprises with Python wheels.

**FAQ 20.F2.** Do I need Kubernetes to deploy my application?

*Answer:* Usually not at first.

## 20.12 Practice exercises

**Practice question 20.P1 (Basic).** Publish the API container on port 9000 of the host.

**Practice question 20.P2 (Basic).** Which Docker Compose command also deletes the volumes?

**Practice question 20.P3 (Debugging).** The API container starts before the database is ready. Fix this.

**Practice question 20.P4 (Code correction).** What is wrong with CMD uvicorn app.main:app --reload in a production image, and how do you correct it?

**Practice question 20.P5 (Implementation).** Add a one-off service to the Compose file that runs database migrations.

**Practice question 20.P6 (Realistic task).** Write a deployment checklist for the application.

## 20.13 Solutions

**Solution to practice question 20.P1.** `"127.0.0.1:9000:8000"`

**Solution to practice question 20.P2.** `docker compose down -v`

**Solution to practice question 20.P3.** A database health check with `condition: service_healthy`, plus retries in the application.

**Solution to practice question 20.P4.** `CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]`

**Solution to practice question 20.P5.** A service using the same image with command `["alembic", "upgrade", "head"]`, and `api` depending on `service_completed_successfully`. The image must then contain Alembic and the migrations.

**Solution to practice question 20.P6.** Secrets, TLS, database backup, migrations, health checks, logging, alerts, rollback plan.

These solutions were not run.

## 20.14 Chapter summary

- One image, configured by environment.
- Non-root, pinned, exec form.
- Data in volumes or managed services.
- Release gradually and be able to go back.

## 20.15 Verification report

| Item | Status |
|---|---|
| Build, start, request, user, persistence, stop | Executed |
| Cloud deployment, TLS, proxy headers, tools, solutions | Not run |

**Slides used:** 227 to 232.

## 20.16 References

- [FastAPI: Docker](https://fastapi.tiangolo.com/deployment/docker/)
- [FastAPI: server workers](https://fastapi.tiangolo.com/deployment/server-workers/)
- [Docker documentation](https://docs.docker.com/)
- [uv with Docker](https://docs.astral.sh/uv/guides/integration/docker/)

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [FastAPI: The Complete Course](https://github.com/codingwithroby/fastapi-the-complete-course) by Eric Roby, with corrections and additions.

</div>
