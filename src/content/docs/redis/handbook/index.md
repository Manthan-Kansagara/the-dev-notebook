---
title: "Redis handbook"
description: "Redis handbook: Data types, expiry, caching patterns and production topics."
sidebar: {"label":"Overview","order":0}
---

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Redis 7.4</span><a href="/pdf/Redis_Learning_Handbook.pdf">Handbook PDF</a></p>

From the first SET to caching, data types and production. Every topic has a simple explanation, the technical definition, diagrams and commands.

:::note[Sources]{icon="open-book"}
My own summary of two free videos: "Redis Crash Course" by Web Dev Simplified (the first video) and "Redis Crash Course" in Hindi by Piyush Garg (the second video).
:::

:::caution[Good to know]{icon="add-document"}
Boxes marked like this are not from the videos: corrections, newer practice and extra knowledge. The sample outputs come from Redis 7.4.12 (`redis:7-alpine` in Docker), and `string.js`, `list.js`, `server.js` and `main.py` were run against it, in December 2026. Installation steps and tool options in reference tables were not all run.
:::

## Chapters

<ul class="chapters">
<li><a href="/redis/handbook/why-redis/">1. Why Redis</a></li>
<li><a href="/redis/handbook/installing-and-connecting/">2. Installing and connecting</a></li>
<li><a href="/redis/handbook/keys-and-core-commands/">3. Keys and core commands</a></li>
<li><a href="/redis/handbook/strings/">4. Strings</a></li>
<li><a href="/redis/handbook/expiration-and-ttl/">5. Expiration and TTL</a></li>
<li><a href="/redis/handbook/lists/">6. Lists</a></li>
<li><a href="/redis/handbook/sets/">7. Sets</a></li>
<li><a href="/redis/handbook/hashes/">8. Hashes</a></li>
<li><a href="/redis/handbook/sorted-sets/">9. Sorted sets</a></li>
<li><a href="/redis/handbook/streams/">10. Streams</a></li>
<li><a href="/redis/handbook/geospatial/">11. Geospatial</a></li>
<li><a href="/redis/handbook/other-types/">12. Other types</a></li>
<li><a href="/redis/handbook/pub-sub/">13. Pub/Sub</a></li>
<li><a href="/redis/handbook/redis-in-node-js/">14. Redis in Node.js</a></li>
<li><a href="/redis/handbook/redis-in-python-and-fastapi/">15. Redis in Python and FastAPI</a></li>
<li><a href="/redis/handbook/caching-an-api-worked-example-and-patterns/">16. Caching an API: worked example and patterns</a></li>
<li><a href="/redis/handbook/production-topics/">17. Production topics</a></li>
</ul>
