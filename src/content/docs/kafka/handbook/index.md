---
title: "Kafka handbook"
description: "Kafka handbook: Topics, partitions, consumer groups, reliability and speed."
sidebar: {"label":"Overview","order":0}
head: [{"tag":"style","content":"html:root{--hue:60}"}]
---

<nav class="doc-tabs" aria-label="Kafka documents" data-pagefind-ignore><a href="/kafka/handbook/" aria-current="true">Handbook</a><a href="/kafka/interview/">Interview</a><a href="/kafka/visual/">Visual guide</a><a href="/kafka/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Apache Kafka 4.4</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Kafka_Learning_Handbook.pdf">Handbook PDF</a></p>

From publish/subscribe to partitions, consumer groups, reliability, speed and hands-on code. Every topic has a simple explanation, the technical definition, diagrams and commands.

:::note[Sources]{icon="open-book"}
My own summary of two videos: [Apache Kafka Explained](https://youtu.be/JalUUBKdcA0) (Finematics, 2019, comprehensive overview) and [System Design: Why is Kafka fast?](https://youtu.be/UNUz1-msbOM) (ByteByteGo, 2022).
:::

:::caution[Good to know]{icon="add-document"}
Boxes marked like this are not from the videos: corrections, newer practice and extra knowledge. Facts were checked for Apache Kafka **4.4.0**. The sample outputs and full programs were run against the `apache/kafka:4.4.0` Docker image with one broker, in December 2026. Snippets and settings tables were not all run.
:::

## Chapters

<ol class="chapters">
<li><a href="/kafka/handbook/publish-subscribe-messaging/" data-chapter><span>1</span>Publish/subscribe messaging</a></li>
<li><a href="/kafka/handbook/what-apache-kafka-is/" data-chapter><span>2</span>What Apache Kafka is</a></li>
<li><a href="/kafka/handbook/architecture-overview/" data-chapter><span>3</span>Architecture overview</a></li>
<li><a href="/kafka/handbook/messages-batches-and-schemas/" data-chapter><span>4</span>Messages, batches and schemas</a></li>
<li><a href="/kafka/handbook/topics-partitions-and-offsets/" data-chapter><span>5</span>Topics, partitions and offsets</a></li>
<li><a href="/kafka/handbook/producers/" data-chapter><span>6</span>Producers</a></li>
<li><a href="/kafka/handbook/consumers-and-consumer-groups/" data-chapter><span>7</span>Consumers and consumer groups</a></li>
<li><a href="/kafka/handbook/brokers-controller-and-replication/" data-chapter><span>8</span>Brokers, controller and replication</a></li>
<li><a href="/kafka/handbook/retention-and-compaction/" data-chapter><span>9</span>Retention and compaction</a></li>
<li><a href="/kafka/handbook/reliability-and-delivery-guarantees/" data-chapter><span>10</span>Reliability and delivery guarantees</a></li>
<li><a href="/kafka/handbook/why-kafka-is-fast/" data-chapter><span>11</span>Why Kafka is fast</a></li>
<li><a href="/kafka/handbook/pros-cons-and-alternatives/" data-chapter><span>12</span>Pros, cons and alternatives</a></li>
<li><a href="/kafka/handbook/running-kafka/" data-chapter><span>13</span>Running Kafka</a></li>
<li><a href="/kafka/handbook/kafka-in-python-and-node-js/" data-chapter><span>14</span>Kafka in Python and Node.js</a></li>
<li><a href="/kafka/handbook/beyond-the-videos/" data-chapter><span>15</span>Beyond the videos</a></li>
<li><a href="/kafka/handbook/summary/" data-chapter><span>16</span>Summary</a></li>
<li><a href="/kafka/handbook/sources-and-links/" data-chapter><span>17</span>Sources and links</a></li>
</ol>
