---
title: "RabbitMQ handbook"
description: "RabbitMQ handbook: Exchanges, queues, routing, reliability and the Kafka comparison."
sidebar: {"label":"Overview","order":0}
head: [{"tag":"style","content":"html:root{--hue:60}"}]
---

<nav class="doc-tabs" aria-label="RabbitMQ documents" data-pagefind-ignore><a href="/rabbitmq/handbook/" aria-current="true">Handbook</a><a href="/rabbitmq/interview/">Interview</a><a href="/rabbitmq/visual/">Visual guide</a><a href="/rabbitmq/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>RabbitMQ 4.4</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/RabbitMQ_Learning_Handbook.pdf">Handbook PDF</a></p>

From the first message to routing, reliability and the Kafka comparison. Every topic has a simple explanation, the technical definition, diagrams and commands.

:::note[Sources]{icon="open-book"}
My own summary of video 1, "RabbitMQ vs Kafka Explained for Interviews" (IT k Funde, https://youtu.be/tnYP7_gWSSg) and video 2, "RabbitMQ in 5 Minutes" (Bernhard Wenzel, https://youtu.be/deG25y_r6OY).
:::

:::caution[Good to know]{icon="add-document"}
Boxes marked like this are not from the videos: corrections, newer practice and extra knowledge. The videos are short, so much of this handbook is extra. The sample outputs come from RabbitMQ 4.4.2 (`rabbitmq:4-management` in Docker), where the full programs were run in December 2026. Other snippets, commands and settings were not all run.
:::

## Chapters

<ol class="chapters">
<li><a href="/rabbitmq/handbook/why-a-message-broker/" data-chapter><span>1</span>Why a message broker</a></li>
<li><a href="/rabbitmq/handbook/installing-and-connecting/" data-chapter><span>2</span>Installing and connecting</a></li>
<li><a href="/rabbitmq/handbook/the-core-model/" data-chapter><span>3</span>The core model</a></li>
<li><a href="/rabbitmq/handbook/exchanges-and-routing/" data-chapter><span>4</span>Exchanges and routing</a></li>
<li><a href="/rabbitmq/handbook/the-management-ui/" data-chapter><span>5</span>The management UI</a></li>
<li><a href="/rabbitmq/handbook/acknowledgements-and-work-queues/" data-chapter><span>6</span>Acknowledgements and work queues</a></li>
<li><a href="/rabbitmq/handbook/not-losing-messages/" data-chapter><span>7</span>Not losing messages</a></li>
<li><a href="/rabbitmq/handbook/queue-types-and-streams/" data-chapter><span>8</span>Queue types and streams</a></li>
<li><a href="/rabbitmq/handbook/retries-dead-letters-and-expiry/" data-chapter><span>9</span>Retries, dead letters and expiry</a></li>
<li><a href="/rabbitmq/handbook/rabbitmq-in-code/" data-chapter><span>10</span>RabbitMQ in code</a></li>
<li><a href="/rabbitmq/handbook/rabbitmq-and-kafka/" data-chapter><span>11</span>RabbitMQ and Kafka</a></li>
<li><a href="/rabbitmq/handbook/running-it-for-real/" data-chapter><span>12</span>Running it for real</a></li>
<li><a href="/rabbitmq/handbook/sources-and-further-reading/" data-chapter><span>13</span>Sources and further reading</a></li>
</ol>
