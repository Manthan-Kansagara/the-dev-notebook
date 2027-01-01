---
title: "Docker cheat sheet"
description: "Docker cheat sheet: Images, containers, networks, volumes, Compose and registries."
sidebar: {"label":"Cheat sheet","order":4}
head: [{"tag":"style","content":"html:root{--hue:60}"}]
---

<nav class="doc-tabs" aria-label="Docker documents" data-pagefind-ignore><a href="/docker/handbook/">Handbook</a><a href="/docker/interview/">Interview</a><a href="/docker/visual/">Visual guide</a><a href="/docker/cheatsheet/" aria-current="true">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Docker Engine 29 and Compose v5</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Docker_Revision_Cheat_Sheet.pdf">Cheat sheet PDF</a></p>

Everything on a few pages for the night before.

## Core ideas

| Term | One line |
|---|---|
| Image | Read-only package of app, dependencies, configuration |
| Container | Running instance of an image |
| Layer | One cached, read-only set of file changes |
| Registry / repository / tag | Image store / one image's versions / a version label |
| Volume | Data that outlives containers |
| Compose | Many containers from one YAML file, one host |
| Namespaces / cgroups | What a container sees / what it may use |
| VM vs container | Own kernel / shared host kernel |

## Containers

| Command | Does |
|---|---|
| `docker run -d --name web -p 8080:80 nginx` | Create and start |
| `docker ps` / `docker ps -a` | Running / all |
| `docker stop web` / `docker start web` | Stop / start again |
| `docker rm -f web` | Force remove |
| `docker logs -f web` | Follow logs |
| `docker exec -it web sh` | Shell inside |
| `docker inspect web` | Full details |
| `docker stats` | CPU and memory |

## Run options

| Option | Meaning |
|---|---|
| `-d` | Background |
| `-it` | Interactive terminal |
| `-p host:container` | Publish port |
| `-e K=V` | Environment variable |
| `-v name:/path` | Volume |
| `-v /host:/path` | Bind mount |
| `--network n` | Join network |
| `--rm` | Delete on exit |
| `--cpus 1 --memory 512m` | Limits |

## Images

| Command | Does |
|---|---|
| `docker pull img:tag` | Download |
| `docker images` | List |
| `docker rmi img` | Remove |
| `docker build -t app:1.0 .` | Build |
| `docker history app:1.0` | Layers |
| `docker tag app:1.0 reg/app:1.0` | New name |
| `docker login` / `docker push reg/app:1.0` | Sign in / upload |

## Dockerfile

```dockerfile
FROM node:24-alpine
WORKDIR /home/app
COPY package.json ./
RUN npm install --omit=dev
COPY . .
USER node
EXPOSE 3000
CMD ["node", "server.js"]
```

| Pair | Difference |
|---|---|
| RUN / CMD | Build time / start time |
| CMD / ENTRYPOINT | Replaced by arguments / arguments appended |
| COPY / ADD | Plain copy / also unpacks and downloads |
| ENV / ARG | In the running container / build only |

## Networks and volumes

```bash
docker network ls
docker network create app-net
docker volume create data
docker volume ls
```

- Same user-defined network: use the **name**. From your computer: `localhost:published-port`.
- Data paths: MySQL `/var/lib/mysql`, MongoDB `/data/db`, PostgreSQL 17 and older `/var/lib/postgresql/data`, 18 `/var/lib/postgresql`.

## Compose

```yaml
services:
  app:
    build: .
    ports: ["3000:3000"]
    depends_on:
      db:
        condition: service_healthy
  db:
    image: postgres:17
    environment:
      POSTGRES_PASSWORD: secret
    volumes: [pgdata:/var/lib/postgresql/data]
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 5s
volumes:
  pgdata:
```

| Command | Does |
|---|---|
| `docker compose up -d --build` | Build and start |
| `docker compose ps` / `logs -f` | Status / logs |
| `docker compose exec app sh` | Shell in a service |
| `docker compose down` | Remove containers and network |
| `docker compose down -v` | Also delete data |

## Orchestration

| Swarm | Kubernetes |
|---|---|
| `docker swarm init` | `kubectl cluster-info` |
| `docker service create --replicas 3 nginx` | `kubectl create deployment web --image=nginx --replicas=3` |
| manager, worker | control plane, node |

## Outdated in older tutorials

| Old | Now |
|---|---|
| Docker Toolbox | Docker Desktop |
| `docker-compose`, `version:` | `docker compose`, no version key |
| `--link` | User-defined network |
| `aws ecr get-login` | `aws ecr get-login-password` |
| AUFS | overlay2 or containerd snapshotter |
| Kubernetes on Docker Engine | containerd or CRI-O |

## Ten traps

1. `latest` is just a tag.
2. `EXPOSE` does not publish.
3. `localhost` inside a container is the container itself.
4. No volume means data dies with the container.
5. Default bridge has no name lookup.
6. `depends_on` alone does not wait for readiness.
7. `down -v` deletes data.
8. Secrets in images can be read by anyone with the image.
9. Exit code 137 usually means killed, often for memory.
10. Changing a Dockerfile needs a rebuild.

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Docker Tutorial for Beginners](https://www.youtube.com/watch?v=3c-iBn73dDE) by TechWorld with Nana and [Docker Tutorial for Beginners](https://www.youtube.com/watch?v=fqMOX6JJhGo) by KodeKloud, on freeCodeCamp.org, with corrections and additions.

</div>
