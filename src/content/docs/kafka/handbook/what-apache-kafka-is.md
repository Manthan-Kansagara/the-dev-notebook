---
title: "What Apache Kafka is"
description: "Kafka is a notebook that many programs write into, one line after another. Lines are never edited. Each reader keeps a bookmark and reads at its own speed."
head: [{"tag":"title","content":"What Apache Kafka is | Kafka notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"2. What Apache Kafka is","order":2}
---

<nav class="doc-tabs" aria-label="Kafka documents" data-pagefind-ignore><a href="/kafka/handbook/" aria-current="true">Handbook</a><a href="/kafka/interview/">Interview</a><a href="/kafka/visual/">Visual guide</a><a href="/kafka/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Apache Kafka 4.4</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Kafka_Learning_Handbook.pdf">Handbook PDF</a></p>

## 2.1 Definition

:::tip[In simple words]
Kafka is a notebook that many programs write into, one line after another. Lines are never edited. Each reader keeps a bookmark and reads at its own speed.
:::

:::note[Technical definition]
Apache Kafka is an open source, **distributed event streaming platform**: a publish/subscribe system built on a **distributed, append-only commit log**. Records are immutable, appended to the end of a log, **written to disk** and kept for a **retention period**, whether or not anyone has read them.
:::

Because data stays after it is read, Kafka is partly a messaging system and partly a database. This is the main difference from most older message brokers.

| Fact | Detail |
|---|---|
| Created at | LinkedIn, open sourced in 2011 |
| Today | Apache Software Foundation project, written in Java and Scala |
| Used by | LinkedIn, Netflix, PayPal, Goldman Sachs, Twitter (now X) and many more |

## 2.2 What it is used for

| Use | Example |
|---|---|
| Real-time data pipelines | Move events from services to a warehouse |
| Event-driven services | "Order placed" triggers payment, email and stock update |
| Big data ingestion | Collect clicks, logs and metrics at high volume |
| ETL | Extract, transform and load data as it arrives |
| Change data capture (CDC) | Publish every database change as an event |
| Stream processing | Fraud checks, live dashboards |

:::caution[Good to know]{icon="add-document"}
A **record** (message, event) describes something that happened: `order 42 was paid`. A **command** asks for something to be done: `send email`. Kafka carries both, but it is designed around events that many readers can replay.
:::

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Apache Kafka Explained](https://youtu.be/JalUUBKdcA0) by Finematics and [Why is Kafka fast?](https://youtu.be/UNUz1-msbOM) by ByteByteGo, with corrections and additions.

</div>
