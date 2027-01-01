---
title: "Nginx handbook"
description: "Nginx handbook: Web server, reverse proxy, HTTPS and load balancing."
sidebar: {"label":"Overview","order":0}
head: [{"tag":"style","content":"html:root{--hue:60}"}]
---

<nav class="doc-tabs" aria-label="Nginx documents" data-pagefind-ignore><a href="/nginx/handbook/" aria-current="true">Handbook</a><a href="/nginx/interview/">Interview</a><a href="/nginx/visual/">Visual guide</a><a href="/nginx/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Nginx 1.30</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Nginx_Learning_Handbook.pdf">Handbook PDF</a></p>

From one web server to a reverse proxy with HTTPS and a load balancer in front of several replicas. Every topic has a simple explanation, the technical definition, diagrams, configuration and commands.

:::note[Sources]{icon="open-book"}
My own summary of three videos: [NGINX Explained in 100 Seconds](https://www.youtube.com/watch?v=JKxlsvZXG7c) (Fireship), [Master Nginx with Docker](https://www.youtube.com/watch?v=Cg5yC2VFJJ0) (Geekific) and [Nginx Explained in Hindi](https://www.youtube.com/watch?v=cn17PIgdMqk) (Code Step By Step).
:::

:::caution[Good to know]{icon="add-document"}
Boxes marked like this are not from the videos: corrections, newer practice and extra knowledge. The **Trap** notes and the tested outputs are also added. The configuration files were run in Docker with Nginx **1.30.9** in December 2026. The claim of 10,000 connections was not load-tested for these notes.
:::

## Chapters

<ol class="chapters">
<li><a href="/nginx/handbook/the-web-server/" data-chapter><span>1</span>The web server</a></li>
<li><a href="/nginx/handbook/reverse-proxy/" data-chapter><span>2</span>Reverse proxy</a></li>
<li><a href="/nginx/handbook/load-balancing-with-docker-compose/" data-chapter><span>3</span>Load balancing with Docker Compose</a></li>
</ol>
