---
title: "The management UI"
description: "A web page to see and poke everything in the broker."
head: [{"tag":"title","content":"The management UI | RabbitMQ notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"5. The management UI","order":5}
---

<nav class="doc-tabs" aria-label="RabbitMQ documents" data-pagefind-ignore><a href="/rabbitmq/handbook/" aria-current="true">Handbook</a><a href="/rabbitmq/interview/">Interview</a><a href="/rabbitmq/visual/">Visual guide</a><a href="/rabbitmq/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>RabbitMQ 4.4</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/RabbitMQ_Learning_Handbook.pdf">Handbook PDF</a></p>

:::tip[In simple words]
A web page to see and poke everything in the broker.
:::

Open http://localhost:15672 and log in with `guest` / `guest` (local setups only). Video 2 uses a hosted course page with its own login; the steps are the same.

| Step (from video 2) | Where |
|---|---|
| Add a queue | Queues and Streams, Add a new queue |
| Add an exchange of type `direct` | Exchanges, Add a new exchange |
| Bind the queue with routing key `red` | Exchange page, Bindings |
| Publish with a key that has no binding | Publish message: "published, but not routed" |
| Publish with `red` | Publish message: delivered |
| Read it | Queue page, Get message(s) |

The tabs are Overview, Connections, Channels, Exchanges, Queues and Streams, and Admin.

:::caution[Good to know]{icon="add-document"}
"Get messages" is a debugging tool. Depending on the ack mode you choose it removes the message or puts it back, and requeued messages are marked redelivered. Do not build an application on it. The UI plugin is `rabbitmq_management`, included in the `-management` image.
:::

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [RabbitMQ vs Kafka Explained](https://youtu.be/tnYP7_gWSSg) by IT k Funde and [RabbitMQ in 5 Minutes](https://youtu.be/deG25y_r6OY) by Bernhard Wenzel, with corrections and additions.

</div>
