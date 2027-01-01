---
title: "Python and LLM APIs"
description: "Python and LLM APIs: a chapter of the Generative AI handbook."
head: [{"tag":"title","content":"Python and LLM APIs | Generative AI notes"},{"tag":"style","content":"html:root{--hue:290}"}]
sidebar: {"label":"2. Python and LLM APIs","order":3}
---

<nav class="doc-tabs" aria-label="Generative AI documents" data-pagefind-ignore><a href="/generative-ai/handbook/" aria-current="true">Handbook</a><a href="/generative-ai/interview/">Interview</a><a href="/generative-ai/visual/">Visual guide</a><a href="/generative-ai/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Generative_AI_Learning_Handbook.pdf">Handbook PDF</a></p>

## 2.1 Learning objectives

- Make a first API call and read every part of the response.
- Keep your API key safe.
- Stream answers and run several requests at once.
- Handle errors, timeouts, retries and rate limits.
- Count tokens, estimate cost and switch models safely.

## 2.2 Conceptual explanation

### 2.2.1 What an API is [Added]

An **API** (Application Programming Interface) is a defined way for one program to ask another for work. With an **LLM API** your program sends text over the internet and receives generated text. Think of a restaurant: you order from a menu (the API), the kitchen (the model) cooks, and you never enter the kitchen.

The request travels over **HTTPS** as **JSON**, a text format of keys and values. An **SDK** (software development kit), here the `openai` Python package, builds that request for you.

### 2.2.2 API keys and secrets

The **API key** proves who is paying. Anyone who has it can spend your money.

- Put it in a `.env` file: `OPENAI_API_KEY=...`
- List `.env` in `.gitignore` so Git never stores it.
- `load_dotenv()` copies the file's values into environment variables, where the SDK looks automatically.
- Never put a key in browser or mobile code. Call the API from your server.
- If a key leaks, revoke it. Deleting the commit is not enough.

### 2.2.3 Two API styles [Repo] [Added]

The course repository uses **Chat Completions**. OpenAI now recommends the **Responses API** for new projects, while stating that Chat Completions remains supported.

| Topic | Chat Completions | Responses |
|---|---|---|
| Call | `client.chat.completions.create` | `client.responses.create` |
| Input | `messages` | `input` (string or list), plus `instructions` |
| Text out | `choices[0].message.content` | `output_text` |
| Output limit | `max_completion_tokens` | `max_output_tokens` |
| Structured output | `response_format` | `text.format` / `text_format` |
| Stored by provider | Depends on settings | Stored by default; `store=False` turns it off |

With GPT-5.4 and later, Chat Completions supports tool calling only when `reasoning_effort` is `none`. That is a strong reason to learn Responses.

## 2.3 Technical fundamentals

### 2.3.1 Anatomy of a request

| Parameter | Meaning |
|---|---|
| `model` | Which model |
| `input` | The messages |
| `instructions` | Standing rules for this request |
| `max_output_tokens` | Cost and length limit |
| `reasoning={"effort": ...}` | none, low, medium, high, xhigh, max on `gpt-6-luna` |
| `temperature` | Variation (Chapter 1) |
| `stream` | Send the answer piece by piece |

### 2.3.2 Anatomy of a response

`output` is a **list of typed items** (message, reasoning, function call). `output_text` is a helper that joins the text. Also check `status`, `incomplete_details`, `usage` and the request ID (`response._request_id`), which support teams ask for.

### 2.3.3 Synchronous and asynchronous [Added]

A **synchronous** call waits and blocks your program. An **asynchronous** call lets the program do other work while waiting. `async def` defines a coroutine, `await` pauses it until a result is ready, and `asyncio.gather` runs several together. A **semaphore** limits how many run at once.

### 2.3.4 Streaming

With `stream=True` the server sends **events** as text is generated. The total time is about the same, but the user sees words much sooner. Important events: `response.output_text.delta` (a piece of text), `response.completed` (final usage) and `error`.

### 2.3.5 Errors

| Status | Python class | Retry? |
|---|---|---|
| 400 | `BadRequestError` | No: fix the request |
| 401 | `AuthenticationError` | No: fix the key |
| 403 | `PermissionDeniedError` | No |
| 404 | `NotFoundError` | No: wrong or retired model |
| 408 | `APIStatusError` | Yes |
| 409 | `ConflictError` | Yes |
| 429 | `RateLimitError` | Yes, after waiting (unless it is a spending limit) |
| 500+ | `InternalServerError` | Yes |
| no response | `APIConnectionError`, `APITimeoutError` | Yes |

The SDK already retries connection errors and 408, 409, 429 and 5xx **twice** by default. Its default timeout is long (10 minutes), so set your own. A stream that breaks midway is not retried for you.

**Exponential backoff** means waiting longer after each failure (0.5 s, 1 s, 2 s). **Jitter** adds randomness so that thousands of clients do not retry at the same moment.

**Rate limits** cap requests per minute and tokens per minute. Respect the `Retry-After` header, limit concurrency, and queue work (Chapter 12).

### 2.3.6 Cost

`cost = (input tokens × input price + output tokens × output price) / 1,000,000`. For `gpt-6-luna` on 24 December 2026: $0.10 input, $0.01 cached input, $0.50 output per million tokens.

## 2.4 Code walkthrough

### 2.4.1 03-hello-world/chat.py [Repo] (Original)

[See the course code: 03-hello-world/chat.py](https://github.com/piyushgarg-dev/genai-cohort-2.0/blob/main/03-hello-world/chat.py)

| Part | Explanation |
|---|---|
| `from langfuse.openai import OpenAI` | A drop-in wrapper that records each call in Langfuse (Chapter 13). Same interface as `openai.OpenAI` |
| `load_dotenv()` | Loads the key from `.env` |
| `client = OpenAI()` | Reads `OPENAI_API_KEY` itself |
| `messages=[...]` | System rules, then alternating user and assistant turns |
| `response.choices[0].message.content` | Text of the first (only) answer |

**Executed** (unchanged, with output capped): it answered with a Python addition program, using 157 input and 104 output tokens. It first printed a Langfuse warning, because no Langfuse keys are set, so tracing was disabled. The call itself still worked.

**Limitations:** no timeout choice, no error handling, no output limit, and `gpt-4.1-mini` is shut down on 14 January 2027.

**Corrected** (New, not executed as a whole; each element is executed in section 2.5.2):

```python
import os
import openai
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()
client = OpenAI(timeout=30.0, max_retries=2)

try:
    response = client.responses.create(
        model=os.getenv("LLM_MODEL", "gpt-6-luna"),
        instructions="You help with Python questions only.",
        input="How to write code in python to add two numbers",
        reasoning={"effort": "none"},
        max_output_tokens=300,
    )
    if response.status != "completed":
        print("Warning: answer incomplete")
    print(response.output_text)
except openai.APIError as error:
    print("The assistant is unavailable:", error.__class__.__name__)
```

## 2.5 Practical examples

All from `api_basics.py` (**New, executed**).

### 2.5.1 Basic: the same question in both styles

```python
# ---- 1. one request, two API styles
def both_styles(question):
    a = client.responses.create(model=MODEL, input=question, reasoning=LOW, max_output_tokens=60)
    b = client.chat.completions.create(
        model=MODEL, reasoning_effort="none", max_completion_tokens=60,
        messages=[{"role": "user", "content": question}])
    print("Responses  :", a.output_text, "|", a.usage.input_tokens, "in,", a.usage.output_tokens, "out")
    print("Completions:", b.choices[0].message.content, "|", b.usage.prompt_tokens, "in,",
          b.usage.completion_tokens, "out")
```

```text
Responses  : Mumbai | 14 in, 5 out
Completions: Mumbai | 14 in, 4 out
```

### 2.5.2 Intermediate: streaming and concurrency

```python
# ---- 2. streaming
def stream_answer(question):
    start, first, pieces = time.perf_counter(), None, 0
    stream = client.responses.create(
        model=MODEL, input=question, reasoning=LOW, max_output_tokens=80, stream=True)
    for event in stream:
        if event.type == "response.output_text.delta":
            first = first or time.perf_counter() - start
            pieces += 1
            print(event.delta, end="", flush=True)
        elif event.type == "response.completed":
            usage = event.response.usage
    print(f"\n{pieces} text pieces; first after {first:.2f}s, all after {time.perf_counter() - start:.2f}s; "
          f"{usage.output_tokens} output tokens")
```

```text
An API is a set of rules that lets different software programs communicate. ...
28 text pieces; first after 0.71s, all after 1.87s; 32 output tokens
```

The first words arrived after 0.71 s; the full answer took 1.87 s. These timings are one measurement on one machine, not a benchmark.

```python
# ---- 3. several requests at once
async def ask_many(questions, limit=3):
    gate = asyncio.Semaphore(limit)          # never more than `limit` in flight
    async with AsyncOpenAI() as aclient:
        async def one(q):
            async with gate:
                r = await aclient.responses.create(
                    model=MODEL, input=q, reasoning=LOW, max_output_tokens=30)
                return r.output_text
        return await asyncio.gather(*(one(q) for q in questions))
```

```text
['9', '16', '25'] 2.18s for 3 requests
```

`gather` returns results in the order of the inputs. I did not measure the sequential time, so this shows correctness, not speed-up.

### 2.5.3 Production-oriented: errors, backoff, fallback

```python
# ---- 4. errors
def safe_ask(question, model=MODEL, **options):
    try:
        r = client.with_options(**options).responses.create(
            model=model, input=question, reasoning=LOW, max_output_tokens=30)
        return "ok", r.output_text
    except openai.AuthenticationError:
        return "bad_key", "Check OPENAI_API_KEY"
    except openai.RateLimitError:
        return "rate_limited", "Slow down or raise the limit"
    except openai.NotFoundError as error:
        return "not_found", error.message[:90]
    except openai.APITimeoutError:            # must come before APIConnectionError
        return "timeout", "No answer in time"
    except openai.APIConnectionError:
        return "network", "Could not reach the API"
    except openai.APIStatusError as error:
        return "api_error", f"HTTP {error.status_code}"
```

```python
# ---- 5. retry with exponential backoff (for work the SDK does not retry)
def with_backoff(action, attempts=4, base=0.5, retry_on=(ConnectionError,), sleep=time.sleep):
    for attempt in range(1, attempts + 1):
        try:
            return action()
        except retry_on as error:
            if attempt == attempts:
                raise
            delay = base * 2 ** (attempt - 1) * random.uniform(0.5, 1.5)
            print(f"attempt {attempt} failed ({error}); waiting {delay:.2f}s")
            sleep(delay)
```

```python
# ---- 6. fallback to a second model
def ask_with_fallback(question, models):
    for model in models:
        status, text = safe_ask(question, model=model)
        if status == "ok":
            return model, text
        print(f"{model} failed: {status}")
    raise RuntimeError("all models failed")

if __name__ == "__main__":
    print("--- 1"); both_styles("Name one Indian city. One word.")
    print("--- 2"); stream_answer("Explain an API in two short sentences.")
    print("--- 3")
    qs = [f"What is {n} squared? Number only." for n in (3, 4, 5)]
    start = time.perf_counter()
    print(asyncio.run(ask_many(qs)), f"{time.perf_counter() - start:.2f}s for 3 requests")
    print("--- 4")
    print(safe_ask("Hi", model="gpt-4.1-nano"))
    print(safe_ask("Write a long story", timeout=0.001, max_retries=0))
    print("--- 5")
    failures = iter([ConnectionError("network down"), ConnectionError("still down")])

    def flaky():
        error = next(failures, None)
        if error:
            raise error
        return "succeeded"

    random.seed(1)
    print(with_backoff(flaky, base=0.05))
    print("--- 6"); print(ask_with_fallback("Say OK.", ["gpt-4.1-nano", MODEL]))
```

### Output (executed)

```text
('api_error', 'HTTP 400')
('timeout', 'No answer in time')
attempt 1 failed (network down); waiting 0.03s
attempt 2 failed (still down); waiting 0.13s
succeeded
gpt-4.1-nano failed: api_error
('gpt-6-luna', 'OK.')
```

A real lesson: the retired `gpt-4.1-nano` returned **HTTP 400** on the Responses API, but **404** on Chat Completions (seen when running `06_langraph/code_graph.py`). Do not rely on one status code to detect retirement.

`with_backoff` is for failures the SDK does not cover, such as your own database. Do not stack it blindly on SDK retries: 3 × 3 attempts becomes 9 calls.

## 2.6 Architecture and workflows

<div class="figure-wrap"><img class="figure" src="/img/generative-ai/handbook-07.webp" width="1129" height="738" loading="lazy" decoding="async" alt="Figure 2.1: One API request"></div>

*Figure 2.1: One API request*

<div class="figure-wrap"><img class="figure" src="/img/generative-ai/handbook-08.webp" width="1129" height="624" loading="lazy" decoding="async" alt="Figure 2.2: Handling a failure"></div>

*Figure 2.2: Handling a failure*

A production service also needs: authentication of **your** users, a rate limit per user, a token budget, logging of model, tokens, latency and request ID (never the key), and a timeout shorter than your web server's.

**Privacy:** prompts leave your system. Do not send data you may not share, and set `store=False` if responses should not be retained for the API's history feature. Check the provider's data policy.

## 2.7 Modern tools and alternatives

| Tool | What it does | Consider when |
|---|---|---|
| Provider SDK (`openai`, `anthropic`, `google-genai`) | Direct, full features | One main provider |
| LiteLLM | One interface for many providers, fallbacks, budgets | Several providers |
| `tenacity` | Retry decorators | Retrying your own operations |
| `httpx` | HTTP client | Calling APIs without an SDK |
| FastAPI | Serve your app as an API | Chapter 12 |

**Provider abstraction** can be very small: keep all model calls in one module with one function such as `generate(messages) -> (text, usage)`. Swapping providers then changes one file.

## 2.8 Real-world industry use

A support chat streams answers so users see progress; a nightly job that labels 100,000 tickets uses asynchronous calls with a concurrency limit, or the provider's **Batch API**, which costs half as much for `gpt-6-luna` in exchange for slower delivery.

- **Data flow:** browser to your server to provider, and back as a stream.
- **Failures:** provider outage, rate limit, slow responses, partial stream.
- **Security:** key only on the server; per-user limits stop one user spending your budget.
- **Evaluation:** track error rate, latency percentiles and cost per request.
- **Deployment:** keys from the platform's secret store, model name from configuration.

## 2.9 Common mistakes and best practices

| Mistake | Best practice |
|---|---|
| Key in source code | Environment or secret manager |
| Default timeout | Set one |
| Catching `Exception` and hiding it | Catch specific classes and log |
| Retrying 400 or 401 | Retry only temporary errors |
| Unlimited `gather` | Semaphore |
| Ignoring `status` | Check for incomplete and refusal |
| Unbounded loops of model calls | Always set a maximum |
| `APIConnectionError` caught before `APITimeoutError` | Timeout is a subclass: catch it first |

## 2.10 Interview preparation

**Q2.1 · Interview (beginner):** What is an API key, and what does it do?

A secret that identifies and bills the caller.

**Q2.2 · Interview (beginner):** What is the `usage` field in an LLM API response?

The token counts you are billed for.

**Q2.3 · Interview (beginner):** What does streaming a response mean?

Receiving output in pieces as it is generated.

**Q2.4 · Interview (intermediate):** Which LLM API errors should you retry, and how should you retry them?

Timeouts, network errors, 408, 409, 429 and 5xx, with backoff and jitter.

**Q2.5 · Interview (intermediate):** What is the difference between synchronous and asynchronous API calls?

Async frees the program during network waits, so one process serves many requests. It does not make one model call faster.

**Q2.6 · Interview (intermediate):** How does OpenAI's Responses API differ from the Chat Completions API?

Responses has typed output items, built-in tools, stored state and is recommended for new work.

**Q2.7 · Interview (advanced):** How do you stay under a tokens-per-minute rate limit?

Estimate tokens before sending, limit concurrency, queue, and read rate-limit headers.

**Q2.8 · Follow-up (advanced):** Is it always safe to retry a failed model request?

Not when the model call triggers an action. Make actions **idempotent**, meaning that doing them twice has the same effect as once.

**Q2.9 · Interview (advanced):** How would you design a fallback to a second model?

Same output contract, tested on your examples, triggered only by retryable or availability errors, and logged.

**Q2.10 · Interview (scenario):** Users see requests that hang for 30 seconds. How would you investigate and improve this?

Check the timeout, stream the answer, measure first-token latency, reduce input.

**Q2.11 · Interview (scenario):** Your LLM costs spike overnight. What would you look for?

Look for a retry loop, an agent loop without a limit, or a leaked key.

## 2.11 FAQs

**Q2.12 · FAQ:** Do I pay for failed API requests?

A rejected request is normally not billed; a generation you abandon after it started may be. Check your usage page.

**Q2.13 · FAQ:** Does using async calls reduce the cost?

No. Tokens are the same.

**Q2.14 · FAQ:** Can I see a model's hidden reasoning?

Not the raw text; you see its token count in usage.

**Q2.15 · FAQ:** Should I move all my old code to the Responses API now?

It is not urgent for simple text calls. Model retirement is urgent.

## 2.12 Practice exercises

**P2.1 · Practice:** Add `store=False` to a Responses call and print the request ID.

**P2.2 · Practice:** Change `stream_answer` so that it returns the full text as well as printing it.

**P2.3 · Practice: Debugging:** in `except openai.APIConnectionError: ... except openai.APITimeoutError: ...` the second branch is never reached. Why?

**P2.4 · Practice: Code correction:** what is wrong with `while True: try: return call() except Exception: pass`, and how would you fix it?

**P2.5 · Practice:** Write a function `cost_usd(usage)` that returns the cost of a Responses API usage object.

### 2.12.1 Solutions (New, reviewed but not executed)

*Numbers below refer to the practice questions above: 3 means P2.3.*

```python
# 1
r = client.responses.create(model=MODEL, input="Hi", store=False, max_output_tokens=20)
print(r._request_id)

# 2: inside the loop
parts.append(event.delta)          # with parts = [] before the loop
return "".join(parts)              # after the loop

# 4
call_result = with_backoff(call, attempts=4,
    retry_on=(openai.APIConnectionError, openai.RateLimitError, openai.InternalServerError))

# 5
def cost_usd(usage, in_price=0.10, out_price=0.50):
    return (usage.input_tokens * in_price + usage.output_tokens * out_price) / 1_000_000
```

**P2.3.** `APITimeoutError` is a subclass of `APIConnectionError`, so the first branch matches it. Order from specific to general. **P2.4.** It retries forever, including permanent errors, with no wait and no log.

## 2.13 Chapter summary

- Keep keys in the environment and off the client.
- Prefer the Responses API for new code.
- Set timeouts and output limits; check `status` and `usage`.
- Retry only temporary failures, with backoff, jitter and a maximum.
- Stream for responsiveness, use async with a concurrency limit for throughput.
- Keep the model name in configuration.

## 2.14 References

- https://developers.openai.com/api/docs/guides/migrate-to-responses
- https://github.com/openai/openai-python
- https://developers.openai.com/api/docs/models/gpt-6-luna
- https://developers.openai.com/api/docs/deprecations

## 2.15 Verification report

| Item | Status |
|---|---|
| `03-hello-world/chat.py` | **Executed and verified** (with call and output caps) |
| `api_basics.py`, all six parts | **Executed and verified** |
| Corrected script in section 2.4.1 and exercise solutions | **Reviewed but not executed** |
| Error table, retry defaults, API differences | **Documentation-based** |
| LiteLLM, Batch API usage, other SDKs | **Documentation-based or general knowledge; not run** |

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [GenAI Cohort 2.0 course code](https://github.com/piyushgarg-dev/genai-cohort-2.0) by Piyush Garg, with corrections and additions.

</div>
