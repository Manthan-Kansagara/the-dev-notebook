---
title: "RabbitMQ cheat sheet"
description: "RabbitMQ cheat sheet: Exchanges, queues, routing, reliability and the Kafka comparison."
sidebar: {"label":"Cheat sheet","order":4}
head: [{"tag":"style","content":"html:root{--hue:60}"}]
---

<nav class="doc-tabs" aria-label="RabbitMQ documents" data-pagefind-ignore><a href="/rabbitmq/handbook/">Handbook</a><a href="/rabbitmq/interview/">Interview</a><a href="/rabbitmq/visual/">Visual guide</a><a href="/rabbitmq/cheatsheet/" aria-current="true">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>RabbitMQ 4.4</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/RabbitMQ_Revision_Cheat_Sheet.pdf">Cheat sheet PDF</a></p>

Everything on a few pages for the night before.

## Core ideas

| Term | One line |
|---|---|
| Broker | Middleman between producers and consumers |
| Flow | Producer → exchange → binding → queue → consumer |
| Routing key / binding key | On the message / on the binding |
| Connection / channel | TCP link / lightweight session inside it |
| Vhost | Isolated namespace |
| Ack | Consumer says done; message removed |
| Confirm | Broker says received |
| Prefetch | Max unacked messages per consumer |
| DLX | Where given-up messages go |

## Start

```bash
docker run -d --name rabbitmq --hostname rabbit -p 5672:5672 -p 15672:15672 rabbitmq:4-management
docker logs -f rabbitmq      # wait for: Server startup complete
```

UI http://localhost:15672, `guest` / `guest` (local only). Ports: 5672 AMQP, 5671 TLS, 15672 UI, 5552 streams.

## Exchanges

| Type | Matches | Use |
|---|---|---|
| fanout | all bound queues | broadcast |
| direct | key equal | category |
| topic | `*` one word, `#` zero or more | event names |
| headers | `x-match` all / any | attributes |
| `""` default | key = queue name | simple task queue |

No match: dropped, unless `mandatory` or an alternate exchange.

## Do not lose messages

1. Publisher confirms and `mandatory`.
2. Durable exchange, **quorum** queue, persistent message.
3. Manual ack after the work; idempotent consumer.
4. Dead letter queue, and an outbox if you also write to a database.

## Python

```python
ch.queue_declare("tasks", durable=True, arguments={"x-queue-type": "quorum"})
ch.confirm_delivery()
ch.basic_publish("", "tasks", body,
    properties=pika.BasicProperties(delivery_mode=pika.DeliveryMode.Persistent))
ch.basic_qos(prefetch_count=10)
ch.basic_ack(method.delivery_tag)
ch.basic_reject(method.delivery_tag, requeue=False)
```

## Node.js

```javascript
const ch = await conn.createConfirmChannel();
await ch.assertQueue('tasks', { durable: true, arguments: { 'x-queue-type': 'quorum' } });
ch.sendToQueue('tasks', Buffer.from(body), { persistent: true });
await ch.waitForConfirms();
await ch.prefetch(10);
await ch.consume('tasks', (m) => ch.ack(m));
```

## Queue arguments

| Argument | Meaning |
|---|---|
| `x-queue-type` | `classic`, `quorum`, `stream` |
| `x-dead-letter-exchange` | DLX name |
| `x-message-ttl` | expiry in ms |
| `x-max-length` | length cap |
| `x-overflow` | `drop-head`, `reject-publish` |
| `x-delivery-limit` | quorum, default 20 |
| `x-single-active-consumer` | one at a time, for order |
| `x-max-age` | stream retention |

## Admin commands

```bash
rabbitmqctl list_queues name type messages_ready messages_unacknowledged consumers
rabbitmqctl list_exchanges name type
rabbitmqctl list_bindings
rabbitmqctl add_user app 'secret'
rabbitmqctl set_permissions -p / app ".*" ".*" ".*"    # narrow these in production
rabbitmq-diagnostics status
```

## RabbitMQ vs Kafka

| | RabbitMQ | Kafka |
|---|---|---|
| Style | smart broker, push | log, pull |
| After read | deleted | kept (retention) |
| Replay | streams only | yes |
| Order | per queue | per partition |
| Fits | jobs, workflows, routing | event streams, analytics |
| Example | hotel booking | ride sharing locations |

## Version facts

- RabbitMQ 4.0: mirrored classic queues removed; AMQP 1.0 native.
- RabbitMQ 4.3: Khepri only; quorum delayed retry and 32 priorities.
- Kafka 4.0 (March 2025): ZooKeeper removed, KRaft.
- Kafka 4.2: share groups (queue-like) production ready.

## Say it right

- Publish to an **exchange**, not a queue.
- **At-least-once**, never "exactly once".
- **Quorum** queues for high availability.
- Many consumers **compete** on one queue; a queue per service for copies.

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [RabbitMQ vs Kafka Explained](https://youtu.be/tnYP7_gWSSg) by IT k Funde and [RabbitMQ in 5 Minutes](https://youtu.be/deG25y_r6OY) by Bernhard Wenzel, with corrections and additions.

</div>
