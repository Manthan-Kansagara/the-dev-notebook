---
title: "Running Kafka"
description: "Running Kafka: a chapter of the Kafka handbook."
head: [{"tag":"title","content":"Running Kafka | Kafka notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"13. Running Kafka","order":13}
---

<nav class="doc-tabs" aria-label="Kafka documents" data-pagefind-ignore><a href="/kafka/handbook/" aria-current="true">Handbook</a><a href="/kafka/interview/">Interview</a><a href="/kafka/visual/">Visual guide</a><a href="/kafka/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Apache Kafka 4.4</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Kafka_Learning_Handbook.pdf">Handbook PDF</a></p>

:::caution[Good to know]{icon="add-document"}
This section is not in either video.
:::

## 13.1 Start one broker

```bash
cd examples
docker compose up -d
docker compose exec kafka bash
cd /opt/kafka/bin
```

The broker runs in KRaft mode (no ZooKeeper) and listens on `localhost:9092`. One broker is for learning only.

## 13.2 Topics

```bash
./kafka-topics.sh --bootstrap-server localhost:9092 --create --topic orders --partitions 3 --replication-factor 1
./kafka-topics.sh --bootstrap-server localhost:9092 --describe --topic orders
./kafka-topics.sh --bootstrap-server localhost:9092 --list
```

```text
Topic: orders  PartitionCount: 3  ReplicationFactor: 1
  Topic: orders  Partition: 0  Leader: 1  Replicas: 1  Isr: 1
  Topic: orders  Partition: 1  Leader: 1  Replicas: 1  Isr: 1
  Topic: orders  Partition: 2  Leader: 1  Replicas: 1  Isr: 1
```

## 13.3 Write and read from the terminal

```bash
./kafka-console-producer.sh --bootstrap-server localhost:9092 --topic orders \
  --reader-property parse.key=true --reader-property key.separator=:
# type lines such as  user-1:hello

./kafka-console-consumer.sh --bootstrap-server localhost:9092 --topic orders --from-beginning \
  --formatter-property print.key=true --formatter-property print.partition=true
```

## 13.4 Groups and settings

```bash
./kafka-consumer-groups.sh --bootstrap-server localhost:9092 --list
./kafka-consumer-groups.sh --bootstrap-server localhost:9092 --describe --group billing
./kafka-consumer-groups.sh --bootstrap-server localhost:9092 --group billing --topic orders --reset-offsets --to-earliest --execute
./kafka-configs.sh --bootstrap-server localhost:9092 --alter --entity-type topics --entity-name orders --add-config retention.ms=86400000
./kafka-topics.sh --bootstrap-server localhost:9092 --delete --topic orders
```

Offsets can only be reset while the group has no active members. Use `--dry-run` instead of `--execute` to preview.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Apache Kafka Explained](https://youtu.be/JalUUBKdcA0) by Finematics and [Why is Kafka fast?](https://youtu.be/UNUz1-msbOM) by ByteByteGo, with corrections and additions.

</div>
