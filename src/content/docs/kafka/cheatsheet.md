---
title: "Kafka cheat sheet"
description: "Kafka cheat sheet: Topics, partitions, consumer groups, reliability and speed."
sidebar: {"label":"Cheat sheet","order":4}
head: [{"tag":"style","content":"html:root{--hue:60}"}]
---

<nav class="doc-tabs" aria-label="Kafka documents" data-pagefind-ignore><a href="/kafka/handbook/">Handbook</a><a href="/kafka/interview/">Interview</a><a href="/kafka/visual/">Visual guide</a><a href="/kafka/cheatsheet/" aria-current="true">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Apache Kafka 4.4</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Kafka_Revision_Cheat_Sheet.pdf">Cheat sheet PDF</a></p>

Everything on a few pages for the night before.

## Core ideas

| Term | One line |
|---|---|
| Kafka | Distributed, append-only event log with publish/subscribe |
| Record | Key (optional) and value as bytes, timestamp, headers |
| Topic / partition | Named stream / one ordered log inside it |
| Offset | Position inside one partition |
| Broker / cluster | One server / several |
| Producer / consumer | Writes / reads |
| Consumer group | Members split partitions; groups each get all data |
| Leader / follower | Takes writes / copies the leader |
| ISR | Replicas caught up with the leader |
| Controller | Manages metadata (KRaft, no ZooKeeper since 4.0) |

## Rules to remember

| Rule | Detail |
|---|---|
| Ordering | Per partition only |
| Same key | Same partition, until partition count changes |
| Consumers per group | Useful maximum = number of partitions |
| Reading | Does not delete; retention does |
| Committed | All in-sync replicas have it |
| Partitions | Can be added, never removed |
| Safe setup | RF 3, `min.insync.replicas=2`, `acks=all` |

## Defaults (Kafka 4.x, Java clients and broker)

| Setting | Default |
|---|---|
| `acks` / `enable.idempotence` | all / true |
| `linger.ms` / `batch.size` | 5 / 16384 |
| `auto.offset.reset` | latest |
| `max.poll.records` | 500 |
| `log.retention.hours` | 168 (7 days) |
| `retention.bytes` | -1 (no limit) |
| `segment.bytes` | 1 GiB |
| `min.insync.replicas` | 1 |

## Delivery

| Semantics | How | Risk |
|---|---|---|
| At most once | Commit, then work | Loss |
| At least once | Work, then commit | Duplicates |
| Exactly once | Idempotence + transactions, `read_committed` | Kafka to Kafka only |

## Why it is fast

| Reason | Short form |
|---|---|
| Sequential I/O | Append-only log |
| Zero copy | `sendfile`: page cache to network card (not with TLS) |
| Page cache | Recent data from memory |
| Batch and compress | Fewer, smaller requests |
| Partitions | Parallel work |

## Start

```bash
docker run -d --name broker -p 9092:9092 apache/kafka:4.4.0
docker exec -it broker bash
cd /opt/kafka/bin
```

## Commands

Add `--bootstrap-server localhost:9092` to every command.

| Command | Does |
|---|---|
| `kafka-topics.sh --create --topic t --partitions 3` | Create |
| `kafka-topics.sh --list` | List |
| `kafka-topics.sh --describe --topic t` | Leaders, replicas, ISR |
| `kafka-topics.sh --alter --topic t --partitions 6` | Add partitions |
| `kafka-topics.sh --delete --topic t` | Delete |
| `kafka-console-producer.sh --topic t` | Type messages |
| `kafka-console-consumer.sh --topic t --from-beginning` | Read all |
| `kafka-consumer-groups.sh --describe --group g` | Offsets and lag |
| `kafka-consumer-groups.sh --group g --topic t --reset-offsets --to-earliest --execute` | Replay (group stopped) |
| `kafka-configs.sh --alter --entity-type topics --entity-name t --add-config retention.ms=86400000` | Change retention |

## Python

```python
from confluent_kafka import Producer, Consumer

p = Producer({"bootstrap.servers": "localhost:9092", "acks": "all"})
p.produce("orders", key="user-1", value="paid")
p.flush()

c = Consumer({"bootstrap.servers": "localhost:9092", "group.id": "g",
              "auto.offset.reset": "earliest", "enable.auto.commit": False})
c.subscribe(["orders"])
msg = c.poll(10.0)
if msg is not None and not msg.error():
    c.commit(message=msg, asynchronous=False)
c.close()
```

## Kafka or a classic queue

| Kafka | Classic queue |
|---|---|
| Pull | Usually push |
| Kept until retention | Removed after ack |
| Replay | Usually not |
| Streams, many readers | Tasks, routing, priority |

## Fix it fast

| Symptom | Look at |
|---|---|
| Lag grows | Slow processing, hot key, too few consumers |
| Frequent rebalances | Processing longer than `max.poll.interval.ms`, restarts |
| Duplicates | Commit after work is normal: make processing idempotent |
| Out of order | Missing key, partition count changed, different partitioners |
| Not enough replicas | Brokers down, ISR below minimum |
| New consumer sees nothing | `auto.offset.reset` is latest |

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Apache Kafka Explained](https://youtu.be/JalUUBKdcA0) by Finematics and [Why is Kafka fast?](https://youtu.be/UNUz1-msbOM) by ByteByteGo, with corrections and additions.

</div>
