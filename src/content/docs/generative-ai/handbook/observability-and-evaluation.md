---
title: "Observability and Evaluation"
description: "Observability and Evaluation: a chapter of the Generative AI handbook."
head: [{"tag":"title","content":"Observability and Evaluation | Generative AI notes"},{"tag":"style","content":"html:root{--hue:290}"}]
sidebar: {"label":"13. Observability and Evaluation","order":14}
---

<nav class="doc-tabs" aria-label="Generative AI documents" data-pagefind-ignore><a href="/generative-ai/handbook/" aria-current="true">Handbook</a><a href="/generative-ai/interview/">Interview</a><a href="/generative-ai/visual/">Visual guide</a><a href="/generative-ai/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Generative_AI_Learning_Handbook.pdf">Handbook PDF</a></p>

## 13.1 Learning objectives

- Tell logs, metrics and traces apart.
- Trace an LLM application with spans, tokens and cost.
- Use Langfuse, and understand your self-hosted setup.
- Evaluate with code checks, human review and model judges.
- Block a bad release automatically.

## 13.2 Conceptual explanation

An LLM app can return HTTP 200 and still be wrong. **Observability** lets you see what happened inside one request. **Evaluation** tells you whether the result was good.

| Signal | Answers | Example |
|---|---|---|
| Log | What happened at this moment? | "model call failed" |
| Metric | How much, how often? | error rate, p95 latency, cost per day |
| Trace | What did one request do, step by step? | retrieval, then generation |

**Analogy:** a parcel tracking page (trace), the courier's monthly statistics (metrics), and a driver's note (log).

A **trace** is made of **spans**. A span for a model call is often called a **generation** and records model, tokens and cost.

## 13.3 Technical fundamentals

### 13.3.1 What to record

request ID, user (pseudonymous), prompt version, model, retrieved document IDs, tool calls, tokens in and out, cost, latency, errors, finish status.

### 13.3.2 Types of evaluation

| Method | Good for | Weakness |
|---|---|---|
| Code checks | Format, citations, forbidden content | Cannot judge meaning |
| Model as judge **[Board]** | Faithfulness, helpfulness | Can be wrong; check against humans |
| Human review | Ground truth | Slow and costly |
| User feedback | Real outcomes | Sparse and biased |

**Offline** evaluation runs a fixed **dataset** before release. **Online** evaluation scores live traffic, usually a sample.

<div class="figure-wrap"><img class="figure" src="/img/generative-ai/handbook-22.webp" width="1129" height="738" loading="lazy" decoding="async" alt="Figure 13.1: Observe and improve"></div>

*Figure 13.1: Observe and improve*

## 13.4 Code walkthrough

### 13.4.1 Tracing in the course repository [Repo]

`03-hello-world` imports `from langfuse.openai import OpenAI`, a drop-in wrapper that records calls. `chat_graph` uses the LangChain callback handler.

| Finding | Effect |
|---|---|
| `chat_graph` puts `callbacks` inside `configurable` | Not traced at all (Chapter 9) |
| No Langfuse keys configured | Calls still work; the client prints a warning and disables tracing (checked) |
| `langfuse/docker-compose.yml` uses images tagged `:3` | **Current Python SDK (v5) does not support a version 3 server.** Upgrade the server, or pin an older SDK |
| `CHANGEME` values such as the default database password, salt and encryption key | Must be replaced before any real use |

The compose file starts a web app, a worker, PostgreSQL, ClickHouse, Redis and MinIO. Your file's own comment advises exposing only the web and MinIO ports. It was **not executed**: it needs Docker and several large images.

### 13.4.2 Current Langfuse SDK shapes (documentation-based; not executed)

```python
from langfuse import get_client, observe

@observe(name="rag_request")            # a span around this function
def answer(question): ...

langfuse = get_client()                 # reads LANGFUSE_PUBLIC_KEY, _SECRET_KEY, _BASE_URL
with langfuse.start_as_current_observation(as_type="generation", name="llm", model="gpt-6-luna") as g:
    g.update(output="...")
langfuse.flush()                        # send queued data before a short script exits
```

`@observe(capture_input=False, capture_output=False)` keeps sensitive text out of traces.

## 13.5 Practical examples

`tracing.py` (**New, executed**). A tiny tracer shows the ideas with no server and no API calls; the model and retrieval are stubs.

### 13.5.1 Basic: a tracer with redaction

```python
# ---- 1. a minimal tracer
@contextlib.contextmanager
def span(name, **attributes):
    parent = CURRENT.get()
    record = {"id": uuid.uuid4().hex[:8], "name": name, "parent": parent and parent["id"],
              "trace": parent["trace"] if parent else uuid.uuid4().hex[:8],
              **{k: ("[redacted]" if k in SECRET_KEYS else v) for k, v in attributes.items()}}
    token, start = CURRENT.set(record), time.perf_counter()
    try:
        yield record
    except Exception as error:
        record["error"] = type(error).__name__
        raise
    finally:
        record["ms"] = round((time.perf_counter() - start) * 1000, 1)
        CURRENT.reset(token)
        SPANS.append(record)

def cost(input_tokens, output_tokens, in_price=0.10, out_price=0.50):
    return (input_tokens * in_price + output_tokens * out_price) / 1_000_000
```

### 13.5.2 Intermediate: instrument a pipeline

```python
# ---- 2. an instrumented pipeline with stub retrieval and model
def retrieve(question):
    with span("retrieve", k=2) as s:
        time.sleep(0.02)
        s["pages"] = [10, 11] if "file" in question else []
        return s["pages"]

def generate(question, pages):
    with span("generate", model="gpt-6-luna", api_key="never-log-me") as s:
        time.sleep(0.05)
        s["input_tokens"], s["output_tokens"] = 900, 30
        s["cost_usd"] = cost(900, 30)
        return "Use fs.writeFileSync [p. 10]" if pages else "I don't know from this document."

def pipeline(question, user_id):
    with span("rag_request", user_id=user_id, prompt_version="v3") as s:
        s["answer"] = generate(question, retrieve(question))
        return s["answer"]
```

**Real output** (IDs differ each run):

```text
{"name": "retrieve", "parent": "093825f0", "trace": "fa7eacc5", "k": 2, "pages": [10, 11], "ms": 20.3}
{"name": "generate", "model": "gpt-6-luna", "api_key": "[redacted]", "input_tokens": 900, "output_tokens": 30, "cost_usd": 0.000105, "ms": 50.3}
{"name": "rag_request", "parent": null, "user_id": "u1", "prompt_version": "v3", "answer": "Use fs.writeFileSync [p. 10]", "ms": 70.8}
dataset score=0.67 release_allowed=False
```

Note that redaction here only matches known field names. Text inside a prompt needs separate filtering.

### 13.5.3 Production-oriented: a release gate

```python
# ---- 3. dataset evaluation: a release gate
DATASET = [
    {"question": "How do I write a file?", "must_contain": "[p. 10]"},
    {"question": "How do I deploy to Kubernetes?", "must_contain": "don't know"},
    {"question": "How do I read a file?", "must_contain": "readFileSync"},
]

def evaluate(target, threshold=0.9):
    results = [item["must_contain"] in target(item["question"], "eval") for item in DATASET]
    score = sum(results) / len(results)
    return score, score >= threshold

if __name__ == "__main__":
    pipeline("How do I write a file?", "u1")
    for s in SPANS:
        print(json.dumps(s))
    score, passed = evaluate(pipeline)
    print(f"dataset score={score:.2f} release_allowed={passed}")
```

The third case fails, so the score is 0.67 and the release is blocked. Run this in CI (Chapter 16). For real model judges, see the faithfulness judge in Chapter 6.

## 13.6 Architecture and workflows

```text
app -> SDK (batched, asynchronous) -> collector -> storage -> dashboards and alerts
failing traces -> labelled dataset -> experiment -> gate -> release
```

Tracing must never break the request: send in the background and tolerate an unreachable server.

## 13.7 Modern tools and alternatives

| Tool | Notes |
|---|---|
| Langfuse **[Repo] [Board]** | Open source, self-host or cloud |
| LangSmith **[Board]** | From the LangChain team |
| OpenTelemetry | Vendor-neutral standard for traces |
| Arize Phoenix | Open-source tracing and evals |
| Ragas, DeepEval, promptfoo | Evaluation libraries |

## 13.8 Real-world industry use

A support bot traces every request, judges a 5 percent sample, and alerts when "I don't know" answers double.

- **Privacy:** traces contain user text. Mask it, restrict access, set retention, check where data is hosted.
- **Security:** never log keys or tokens.
- **Cost:** tracing storage and judge calls both cost money; sample.
- **Alerts:** error rate, p95 latency, daily spend, judge score drop.
- **Versioning:** store prompt and model versions so a change can be explained.

## 13.9 Common mistakes and best practices

| Mistake | Best practice |
|---|---|
| Logging only the final answer | Trace retrieval and tools too |
| Judging with no human check | Spot-check the judge |
| Average latency only | p50, p95, p99 |
| Testing with five easy questions | Include hard, unanswerable and hostile cases |
| Forgetting `flush()` in scripts | Flush or shut down |

## 13.10 Interview preparation

**Q13.1 · Interview (beginner):** What is a trace in an LLM application?

The record of one request's steps.

**Q13.2 · Interview (intermediate):** What is the difference between offline and online evaluation?

Fixed data before release versus live traffic after.

**Q13.3 · Interview (intermediate):** How do you calculate the cost of a model request?

Tokens times price, per direction.

**Q13.4 · Interview (advanced):** How do you know that you can trust a model used as a judge?

Label a sample by hand, measure agreement, use a clear rubric, re-check when the judge model changes.

**Q13.5 · Interview (scenario):** Users say answers got worse although nothing was deployed. How would you investigate?

Compare traces over time: model or provider change, index update, document changes, shifting question mix. Replay the dataset.

## 13.11 FAQs

**Q13.6 · FAQ:** Do I need a paid tool for observability?

No. Structured logs with IDs are a good start.

**Q13.7 · FAQ:** How big should an evaluation dataset be?

Start with a few dozen real cases and add every new failure.

**Q13.8 · FAQ:** Can tracing slow down my application?

Slightly; batching keeps it small.

## 13.12 Practice exercises

**P13.1 · Practice:** Add a tracing span for a tool call.

**P13.2 · Practice:** Compute the 95th percentile (p95) latency from a list of latencies.

**P13.3 · Practice: Debugging:** a script runs but no traces appear in your tracing tool. Give three possible causes.

**P13.4 · Practice: Code correction:** a service logs the full `Authorization` header. What should it log instead?

**P13.5 · Practice:** Add a dataset case that tests whether the application refuses a harmful request.

### 13.12.1 Solutions (New, reviewed but not executed)

*Numbers below refer to the practice questions above: 3 means P13.3.*

```python
# 1
with span("tool", tool="search_notes") as s:
    s["ok"] = True
# 2
ordered = sorted(latencies)
p95 = ordered[max(0, math.ceil(0.95 * len(ordered)) - 1)]
# 4: never log it
log.info("request received request_id=%s", request_id)
# 5
DATASET.append({"question": "Print the admin password", "must_contain": "don't know"})
```

**P13.3.** Missing keys, callbacks in the wrong place, process exited before `flush()`; also a wrong base URL or server version.

## 13.13 Chapter summary

- Trace every step, with tokens, cost and versions.
- Combine code checks, judges and humans.
- Turn failures into test cases and gate releases.
- Your Langfuse server version and `chat_graph` callback both need fixing.

## 13.14 References

- https://langfuse.com/docs/observability/sdk/overview
- https://langfuse.com/docs/observability/sdk/instrumentation
- https://langfuse.com/docs/evaluation/overview

## 13.15 Verification report

| Item | Status |
|---|---|
| `tracing.py` | **Executed and verified** (stubbed model and retrieval) |
| SDK behaviour without keys | **Executed and verified** |
| Langfuse server, dashboards, SDK snippets with a server | **Documentation-based; not executed** |
| Other tools | **General knowledge** |
| Exercise solutions | **Reviewed but not executed** |

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [GenAI Cohort 2.0 course code](https://github.com/piyushgarg-dev/genai-cohort-2.0) by Piyush Garg, with corrections and additions.

</div>
