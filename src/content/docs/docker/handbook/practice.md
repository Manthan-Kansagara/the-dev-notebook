---
title: "Practice"
description: "Practice: a chapter of the Docker handbook."
head: [{"tag":"title","content":"Practice | Docker notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"17. Practice","order":17}
---

<nav class="doc-tabs" aria-label="Docker documents" data-pagefind-ignore><a href="/docker/handbook/" aria-current="true">Handbook</a><a href="/docker/interview/">Interview</a><a href="/docker/visual/">Visual guide</a><a href="/docker/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Docker Engine 29 and Compose v5</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Docker_Learning_Handbook.pdf">Handbook PDF</a></p>

1. Run two nginx containers on different host ports.
2. Start Ubuntu so that it does not exit at once.
3. Find why a stopped container failed.
4. Make an image that sleeps 5 seconds by default but accepts another number.
5. Let an app container reach a database by name.
6. Keep database data after `docker compose down`.
7. Push an image to a local registry.
8. Limit a container to 256 MB and one CPU.

**Answers**

1. `docker run -d -p 8081:80 nginx` and `docker run -d -p 8082:80 nginx`.
2. `docker run -it ubuntu bash`, or `docker run -d ubuntu sleep infinity`.
3. `docker ps -a` for the exit code, then `docker logs NAME`.
4. `ENTRYPOINT ["sleep"]` and `CMD ["5"]`.
5. Put both on one user-defined network, or in one Compose file.
6. Mount a named volume at the data path and do not use `-v` with `down`.
7. Run `registry:3`, tag as `localhost:5000/name:tag`, push.
8. `docker run --memory 256m --cpus 1 image`.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Docker Tutorial for Beginners](https://www.youtube.com/watch?v=3c-iBn73dDE) by TechWorld with Nana and [Docker Tutorial for Beginners](https://www.youtube.com/watch?v=fqMOX6JJhGo) by KodeKloud, on freeCodeCamp.org, with corrections and additions.

</div>
