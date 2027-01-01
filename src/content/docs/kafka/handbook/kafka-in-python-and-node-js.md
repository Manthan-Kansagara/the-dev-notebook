---
title: "Kafka in Python and Node.js"
description: "Kafka in Python and Node.js: a chapter of the Kafka handbook."
head: [{"tag":"title","content":"Kafka in Python and Node.js | Kafka notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"14. Kafka in Python and Node.js","order":14}
---

<nav class="doc-tabs" aria-label="Kafka documents" data-pagefind-ignore><a href="/kafka/handbook/" aria-current="true">Handbook</a><a href="/kafka/interview/">Interview</a><a href="/kafka/visual/">Visual guide</a><a href="/kafka/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Apache Kafka 4.4</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Kafka_Learning_Handbook.pdf">Handbook PDF</a></p>

:::caution[Good to know]{icon="add-document"}
This section is not in either video.
:::

## 14.1 Python producer

Install with `pip install confluent-kafka`.

```python
from confluent_kafka import Producer

producer = Producer({
    "bootstrap.servers": "localhost:9092",
    "acks": "all",
    "enable.idempotence": True,
    "linger.ms": 5,
    "compression.type": "lz4",
    "partitioner": "murmur2_random",   # same rule as Java clients
})

def report(err, msg):
    if err:
        print(f"failed: {err}")
    else:
        print(f"key={msg.key().decode()} partition={msg.partition()} offset={msg.offset()}")

for number in range(1, 7):
    user = f"user-{number % 3 + 1}"
    producer.produce("orders", key=user, value=f"order {number}", on_delivery=report)
    producer.poll(0)               # serve delivery reports

producer.flush()                   # wait until everything is sent
```

`produce` only queues the record. Without `flush` at the end, a short script can exit before anything is sent.

## 14.2 Python consumer

```python
from confluent_kafka import Consumer

consumer = Consumer({
    "bootstrap.servers": "localhost:9092",
    "group.id": "billing",
    "auto.offset.reset": "earliest",
    "enable.auto.commit": False,
})
consumer.subscribe(["orders"])

try:
    while True:
        msg = consumer.poll(1.0)
        if msg is None:
            continue
        if msg.error():
            print(msg.error())
            continue
        print(msg.partition(), msg.offset(), msg.key(), msg.value())
        consumer.commit(message=msg, asynchronous=False)   # after the work
finally:
    consumer.close()
```

Real output of the example on a new topic (all three keys hash to partition 2):

```text
partition=2 offset=0 key=user-2 value=order 1
partition=2 offset=1 key=user-3 value=order 2
partition=2 offset=2 key=user-1 value=order 3
```

Committing after every record is simple and safe but slow. In real services, commit every few hundred records or every few seconds.

## 14.3 Node.js

Install with `npm install @confluentinc/kafka-javascript`.

```javascript
import { KafkaJS } from '@confluentinc/kafka-javascript';

const kafka = new KafkaJS.Kafka({ kafkaJS: { brokers: ['localhost:9092'] } });

const producer = kafka.producer();
await producer.connect();
await producer.send({ topic: 'orders', messages: [{ key: 'user-1', value: 'order from Node' }] });
await producer.disconnect();

const consumer = kafka.consumer({ kafkaJS: { groupId: 'node-billing', fromBeginning: true } });
await consumer.connect();
await consumer.subscribe({ topics: ['orders'] });
await consumer.run({
  eachMessage: async ({ partition, message }) => {
    console.log(partition, message.offset, String(message.key), String(message.value));
  },
});
```

:::caution[Good to know]{icon="add-document"}
Many tutorials use `kafkajs`. It has had no release since 2023. `@confluentinc/kafka-javascript` is maintained and offers a similar API.
:::

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [Apache Kafka Explained](https://youtu.be/JalUUBKdcA0) by Finematics and [Why is Kafka fast?](https://youtu.be/UNUz1-msbOM) by ByteByteGo, with corrections and additions.

</div>
