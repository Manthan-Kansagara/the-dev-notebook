---
title: "Redis cheat sheet"
description: "Redis cheat sheet: Data types, expiry, caching patterns and production topics."
sidebar: {"label":"Cheat sheet","order":4}
head: [{"tag":"style","content":"html:root{--hue:60}"}]
---

<nav class="doc-tabs" aria-label="Redis documents" data-pagefind-ignore><a href="/redis/handbook/">Handbook</a><a href="/redis/interview/">Interview</a><a href="/redis/visual/">Visual guide</a><a href="/redis/cheatsheet/" aria-current="true">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Redis 7.4</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Redis_Revision_Cheat_Sheet.pdf">Cheat sheet PDF</a></p>

Everything on a few pages for the night before.

## Core ideas

| Term | One line |
|---|---|
| Redis | In-memory key-value data store |
| Key / value | Unique name / a typed data structure |
| TTL | Seconds a key has left |
| Cache hit / miss | Found in Redis / must go to the database |
| Cache-aside | Read cache, on miss read database and fill cache |
| RDB / AOF | Snapshot / log of writes |
| Eviction | Removing keys when memory is full |
| Replication / Cluster | Copies of data / data split into 16384 slots |

## Start

```bash
docker run -d --name redis -p 6379:6379 redis:8
docker exec -it redis redis-cli      # then PING -> PONG
```

Port **6379**. Windows: Docker or WSL. GUI: Redis Insight.

## Types at a glance

| Type | Use for | Core commands |
|---|---|---|
| String | Cache, counter, lock | `SET GET INCR` |
| List | Queue, stack, latest N | `LPUSH RPOP BLPOP` |
| Set | Unique items, tags | `SADD SISMEMBER SINTER` |
| Hash | Object with fields | `HSET HGET HGETALL` |
| Sorted set | Leaderboard, priority | `ZADD ZRANGE ZRANK` |
| Stream | Event log, job queue | `XADD XREADGROUP XACK` |
| Geo | Nearby places | `GEOADD GEOSEARCH` |
| Bitmap / HyperLogLog | Flags / approximate unique count | `SETBIT` / `PFADD` |
| JSON, time series | Documents, metrics (Redis 8) | `JSON.SET` / `TS.ADD` |

## Keys

Naming: `entity:id`, for example `user:1`.

| Command | Does |
|---|---|
| `EXISTS k` | 1 or 0 |
| `TYPE k` | Data type |
| `DEL k` / `UNLINK k` | Delete / delete, free memory in background |
| `SCAN 0 MATCH user:* COUNT 100` | List keys in batches |
| `KEYS user:*` | List all at once; blocks, avoid in production |
| `RENAME k k2` | Rename |
| `FLUSHDB` / `FLUSHALL` | Empty one database / all |

## Strings and expiry

| Command | Does |
|---|---|
| `SET k v` / `GET k` | Write / read |
| `SET k v NX` / `XX` | Only if missing / only if present |
| `SET k v EX 60` | Write with expiry (`PX` for ms) |
| `SET k v KEEPTTL` | Overwrite, keep the timer |
| `MSET a 1 b 2` / `MGET a b` | Many at once |
| `INCR k` / `INCRBY k 10` / `DECR k` | Atomic counter |
| `EXPIRE k 60` / `PERSIST k` | Add / remove timer |
| `TTL k` | Seconds; `-1` no expiry, `-2` no key |
| `GETDEL k` | Read and delete |

## Lists

| Command | Does |
|---|---|
| `LPUSH k v` / `RPUSH k v` | Add at head / tail |
| `LPOP k` / `RPOP k` | Remove from head / tail |
| `LRANGE k 0 -1` | Read all |
| `LLEN k` | Length |
| `LTRIM k 0 4` | Keep first five |
| `BLPOP k 10` | Wait up to 10 s (0 = forever) |
| `LMOVE a b RIGHT LEFT` | Move between lists |

Queue: `LPUSH` + `RPOP`. Stack: `LPUSH` + `LPOP`.

## Sets and hashes

| Command | Does |
|---|---|
| `SADD k m` / `SREM k m` | Add / remove |
| `SMEMBERS k` / `SCARD k` | All / count |
| `SISMEMBER k m` | Member? |
| `SINTER a b` / `SUNION a b` / `SDIFF a b` | Common / all / only in a |
| `HSET k f v f2 v2` | Set fields |
| `HGET k f` / `HMGET k f f2` / `HGETALL k` | Read one / some / all |
| `HDEL k f` / `HEXISTS k f` | Delete / check field |
| `HINCRBY k f 5` | Add to a field (negative subtracts) |
| `HEXPIRE k 60 FIELDS 1 f` | Field expiry (7.4+) |

## Sorted sets

| Command | Does |
|---|---|
| `ZADD k 10 m` | Add or update score |
| `ZINCRBY k 5 m` | Add to score |
| `ZRANGE k 0 -1 WITHSCORES` | Lowest first |
| `ZRANGE k 0 2 REV` | Top three |
| `ZRANK k m` / `ZREVRANK k m` | Position, from 0 |
| `ZSCORE k m` | Score |
| `ZREM k m` / `ZCARD k` | Remove / count |

## Streams, geo, Pub/Sub

```bash
XADD temps '*' celsius 31
XRANGE temps - + COUNT 10
XREAD BLOCK 300 STREAMS temps '$'
XGROUP CREATE temps g1 '$' MKSTREAM
XREADGROUP GROUP g1 worker1 COUNT 1 STREAMS temps '>'
XACK temps g1 <entry-id>

GEOADD hotels 77.2090 28.6139 hotel1      # longitude, then latitude
GEOSEARCH hotels FROMLONLAT 77.21 28.61 BYRADIUS 5 km ASC WITHDIST

SUBSCRIBE news
PUBLISH news "hello"                      # not stored
```

## Node.js (node-redis)

```js
import { createClient } from "redis";
const redis = createClient();
redis.on("error", console.error);
await redis.connect();

async function getOrSetCache(key, fetcher, ttl = 3600) {
  const cached = await redis.get(key);
  if (cached !== null) return JSON.parse(cached);
  const fresh = await fetcher();
  await redis.setEx(key, ttl, JSON.stringify(fresh));
  return fresh;
}
```

## Python and FastAPI (extra)

```python
import json
from redis.asyncio import Redis

redis = Redis.from_url("redis://localhost:6379", decode_responses=True)

async def get_or_set(key, fetcher, ttl=3600):
    cached = await redis.get(key)
    if cached is not None:
        return json.loads(cached)
    fresh = await fetcher()
    await redis.set(key, json.dumps(fresh), ex=ttl)
    return fresh
```

## Caching patterns

| Pattern | Idea | Watch out |
|---|---|---|
| Cache-aside | App fills cache on miss | Stale until deleted or expired |
| Write-through | Write database and cache together | Slower writes |
| Write-behind | Write cache, database later | Can lose data |
| Invalidate | `DEL` key after database write | Miss no key that holds the data |

| Problem | Cure |
|---|---|
| Stampede: hot key expires | Lock with `SET NX EX`, refresh early |
| Avalanche: many expire together | Random part in TTL |
| Penetration: key not in database | Cache the empty result briefly, Bloom filter |
| Hot key | Local cache, read replicas |
| Big key | Split it, delete with `UNLINK` |

## Production (extra)

| Topic | Remember |
|---|---|
| RDB | Compact snapshot; can lose minutes |
| AOF | `appendfsync everysec` loses about 1 s |
| Eviction | `maxmemory` plus policy; default `noeviction`, cache uses `allkeys-lru` / `lfu` |
| Pipeline | Fewer round trips, not atomic |
| `MULTI` / `EXEC` | Runs as one block, no rollback |
| `WATCH` | Abort if a key changed |
| Lua / Functions | Atomic logic on the server |
| Sentinel | Automatic failover, no sharding |
| Cluster | Sharding and failover; multi-key commands need one slot, use `{tag}` |
| Security | Private network, ACL, TLS, never public 6379 |

```bash
# lock, then release only your own (Redis runs the script atomically)
SET lock:job <token> NX EX 30
EVAL "if redis.call('get',KEYS[1])==ARGV[1] then return redis.call('del',KEYS[1]) else return 0 end" 1 lock:job <token>

# fixed-window rate limit
MULTI
INCR rate:user:1
EXPIRE rate:user:1 60 NX
EXEC

# diagnose
INFO memory
SLOWLOG GET 10
redis-cli --bigkeys          # run from the shell
```

## Outdated or wrong in the videos

| Said or shown | Correct |
|---|---|
| Redis cannot be installed on Windows | Runs through WSL or Docker |
| Data is lost on a crash | RDB and AOF persistence exist |
| `SET` then `EXPIRE` | `SET k v EX n` |
| `SETEX` | Still works; `SET ... EX` preferred |
| node-redis callbacks | Promises, `await connect()` |
| Redis Stack image | Features are part of Redis 8 |
| `ZREVRANGE` | `ZRANGE ... REV` |
| `ZRANK` gives the score | It gives the position; `ZSCORE` gives the score |
| `GEOADD` latitude first | Longitude first |

## Ten traps

1. `KEYS` on a large database blocks every client.
2. A plain `SET` removes the old TTL.
3. A cache key without all inputs returns the wrong data.
4. No TTL and no eviction policy fills memory.
5. `GET` on a list gives a `WRONGTYPE` error.
6. Values come back as strings; parse JSON yourself.
7. `if not cached` treats `0` or empty text as a miss; compare with `null` / `None`.
8. Pub/Sub drops messages for offline subscribers.
9. `GET` then `SET` is a race; use `INCR`, `NX` or a script.
10. An exposed, unprotected Redis will be attacked.

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Redis Crash Course](https://www.youtube.com/watch?v=jgpVdJB2sKQ) by Web Dev Simplified and [Redis Crash Course (Hindi)](https://www.youtube.com/watch?v=Vx2zPMPvmug) by Piyush Garg, with corrections and additions.

</div>
