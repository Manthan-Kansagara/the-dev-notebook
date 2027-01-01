---
title: "Redis handbook"
description: "Redis handbook: Data types, expiry, caching patterns and production topics."
sidebar: {"label":"Overview","order":0}
head: [{"tag":"style","content":"html:root{--hue:60}"}]
---

<nav class="doc-tabs" aria-label="Redis documents" data-pagefind-ignore><a href="/redis/handbook/" aria-current="true">Handbook</a><a href="/redis/interview/">Interview</a><a href="/redis/visual/">Visual guide</a><a href="/redis/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Redis 7.4</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Redis_Learning_Handbook.pdf">Handbook PDF</a></p>

From the first SET to caching, data types and production. Every topic has a simple explanation, the technical definition, diagrams and commands.

:::note[Sources]{icon="open-book"}
My own summary of two free videos: "Redis Crash Course" by Web Dev Simplified (the first video) and "Redis Crash Course" in Hindi by Piyush Garg (the second video).
:::

:::caution[Good to know]{icon="add-document"}
Boxes marked like this are not from the videos: corrections, newer practice and extra knowledge. The sample outputs come from Redis 7.4.12 (`redis:7-alpine` in Docker), and `string.js`, `list.js`, `server.js` and `main.py` were run against it, in December 2026. Installation steps and tool options in reference tables were not all run.
:::

## Chapters

<ol class="chapters">
<li><a href="/redis/handbook/why-redis/" data-chapter><span>1</span>Why Redis</a></li>
<li><a href="/redis/handbook/installing-and-connecting/" data-chapter><span>2</span>Installing and connecting</a></li>
<li><a href="/redis/handbook/keys-and-core-commands/" data-chapter><span>3</span>Keys and core commands</a></li>
<li><a href="/redis/handbook/strings/" data-chapter><span>4</span>Strings</a></li>
<li><a href="/redis/handbook/expiration-and-ttl/" data-chapter><span>5</span>Expiration and TTL</a></li>
<li><a href="/redis/handbook/lists/" data-chapter><span>6</span>Lists</a></li>
<li><a href="/redis/handbook/sets/" data-chapter><span>7</span>Sets</a></li>
<li><a href="/redis/handbook/hashes/" data-chapter><span>8</span>Hashes</a></li>
<li><a href="/redis/handbook/sorted-sets/" data-chapter><span>9</span>Sorted sets</a></li>
<li><a href="/redis/handbook/streams/" data-chapter><span>10</span>Streams</a></li>
<li><a href="/redis/handbook/geospatial/" data-chapter><span>11</span>Geospatial</a></li>
<li><a href="/redis/handbook/other-types/" data-chapter><span>12</span>Other types</a></li>
<li><a href="/redis/handbook/pub-sub/" data-chapter><span>13</span>Pub/Sub</a></li>
<li><a href="/redis/handbook/redis-in-node-js/" data-chapter><span>14</span>Redis in Node.js</a></li>
<li><a href="/redis/handbook/redis-in-python-and-fastapi/" data-chapter><span>15</span>Redis in Python and FastAPI</a></li>
<li><a href="/redis/handbook/caching-an-api-worked-example-and-patterns/" data-chapter><span>16</span>Caching an API: worked example and patterns</a></li>
<li><a href="/redis/handbook/production-topics/" data-chapter><span>17</span>Production topics</a></li>
</ol>
