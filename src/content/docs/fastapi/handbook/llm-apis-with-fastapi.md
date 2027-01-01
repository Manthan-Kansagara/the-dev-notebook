---
title: "LLM APIs with FastAPI"
description: "LLM APIs with FastAPI: a chapter of the FastAPI handbook."
head: [{"tag":"title","content":"LLM APIs with FastAPI | FastAPI notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"21. LLM APIs with FastAPI","order":22}
---

<nav class="doc-tabs" aria-label="FastAPI documents" data-pagefind-ignore><a href="/fastapi/handbook/" aria-current="true">Handbook</a><a href="/fastapi/interview/">Interview</a><a href="/fastapi/visual/">Visual guide</a><a href="/fastapi/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>FastAPI 0.168 and Pydantic 2.14</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/FastAPI_Learning_Handbook.pdf">Handbook PDF</a></p>

*Part VII: AI backends starts with this chapter.*

> Research date: 24 December 2026. Code executed with the `anthropic` SDK 2.25.0 against a **simulated** API (the real SDK over a mock transport). **No request was sent to a real model.** Claude is used as the example provider; the course code and slides do not cover this topic.

## 21.1 Learning objectives

- Call a language model from a FastAPI service.
- Stream answers to clients.
- Get validated structured output.
- Let a model call your functions safely.
- Control errors, cost and security.

## 21.2 Concepts

### 21.2.1 What is special about model calls

| Property | Consequence for your API |
|---|---|
| Slow (seconds to minutes) | Stream; do not block; set timeouts |
| Paid per token | Limits and quotas |
| Output varies | Validate; test with fakes, evaluate separately |
| Output can be wrong or manipulated | Treat as untrusted input |
| Stateless | You send the conversation history each time |

A **token** is a piece of text; you pay for input and output tokens. The **context window** limits how much fits in one request.

### 21.2.2 Choosing a model

| Model | ID | Price per million tokens, input / output |
|---|---|---|
| Claude Opus 5.6 | `claude-opus-5-6` | $4 / $20 |
| Claude Sonnet 5.6 | `claude-sonnet-5-6` | $2 / $10 |
| Claude Haiku 5.5 | `claude-haiku-5-5` | from $0.10 / $0.50 |

All three list a 1 million token window. Prices change; check the documentation. The examples use Opus 5.6, which **requires 30-day data retention**; an organisation with zero data retention needs a different model.

`output_config={"effort": ...}` controls how much work the model does: `low` for simple tasks, higher for hard ones. Thinking cannot be switched off on Opus 5.6.

**Refusals and fallbacks.** A safety system can decline a request (`stop_reason="refusal"`). The examples opt in to server-side **fallbacks**, so a declined request is re-run on another model and billed at that model's rate. Remove the two settings if you do not want this.

### 21.2.3 Setup

```bash
pip install anthropic fastapi[standard]
ant auth login   # or set ANTHROPIC_API_KEY, ant CLI: https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart
```

> **Not run:** setup commands; they need your own account.

In servers, use a key from the platform's secret store. Never put a key in code or send it to a browser; the browser calls **your** API.

### 21.2.4 Structured output and tools

**Structured output** forces the reply into a JSON schema; `messages.parse` with a Pydantic model validates it.

**Tool use:** you describe functions; the model asks to call one; **your code** decides, runs it and returns the result.

```text
request + tools -> stop_reason "tool_use" -> you run the tool
   -> send assistant content + tool_result -> ... -> "end_turn"
```

## 21.3 Basic call

*Newly created teaching example* · Not run against the real service

```python
import anthropic

client = anthropic.Anthropic()
with client.messages.stream(model="claude-opus-5-6", max_tokens=16000,
        messages=[{"role": "user", "content": "Explain REST briefly."}]) as stream:
    for text in stream.text_stream:
        print(text, end="", flush=True)
```

> **Not run:** needs a real API key or sign-in and network access.

Inside FastAPI use `AsyncAnthropic` in `async def` routes, so waiting does not block the loop (chapter 2).

## 21.4 Repository code walkthrough

The course repository calls no model. Where it would connect to the Todo app: a route that turns a note into a task, or an assistant that answers questions about your todos. Before adding either, fix the security findings of chapters 12 and 13: an assistant inherits every weakness of the API underneath it.

## 21.5 Practical implementation

*Production-oriented example* · Executed against the simulated API

### 21.5.1 The model service

```python title="llm.py"
"""All model calls live here, so routes and tests never depend on the provider."""
from collections.abc import AsyncIterator
from typing import Literal

import anthropic
from pydantic import BaseModel, ConfigDict, ValidationError

MODEL = "claude-opus-5-6"
# re-run a declined request on a fallback model inside the same call
FALLBACK = {"betas": ["server-side-fallback-2026-07-01"], "fallbacks": "default"}
SYSTEM = "You are a support assistant for a to-do application. Be brief."

class LLMError(Exception):
    def __init__(self, status: int, code: str):
        self.status, self.code = status, code

def translate(error: anthropic.APIError) -> LLMError:
    """Map provider failures to what OUR client should see."""
    if isinstance(error, anthropic.RateLimitError):
        return LLMError(429, "busy")
    if isinstance(error, anthropic.APITimeoutError):      # before its parent class
        return LLMError(504, "model_timeout")
    if isinstance(error, anthropic.APIConnectionError):
        return LLMError(502, "model_unreachable")
    return LLMError(502, "model_error")                   # never forward details

async def stream_answer(client: anthropic.AsyncAnthropic, question: str) -> AsyncIterator[str]:
    async with client.beta.messages.stream(
        model=MODEL, max_tokens=16000, system=SYSTEM,
        output_config={"effort": "low"},
        messages=[{"role": "user", "content": question}], **FALLBACK,
    ) as stream:
        async for text in stream.text_stream:
            yield text
        final = await stream.get_final_message()
    if final.stop_reason != "end_turn":
        raise LLMError(502, f"stopped_{final.stop_reason}")

class Task(BaseModel):
    title: str
    priority: Literal["low", "medium", "high"]

async def extract_task(client: anthropic.AsyncAnthropic, note: str) -> Task:
    """Structured output: the reply must match the Task schema."""
    try:
        response = await client.beta.messages.parse(
            model=MODEL, max_tokens=16000, output_format=Task,
            output_config={"effort": "low"},
            messages=[{"role": "user", "content": f"Extract one task from: {note}"}],
            **FALLBACK)
    except ValidationError:
        raise LLMError(502, "invalid_model_output")
    if response.stop_reason != "end_turn" or response.parsed_output is None:
        raise LLMError(502, f"stopped_{response.stop_reason}")
    return response.parsed_output

TODOS = {1: [{"title": "Buy eggs", "done": False}], 2: [{"title": "Secret plan", "done": False}]}

class ListTodos(BaseModel):
    model_config = ConfigDict(extra="forbid")
    only_open: bool

TOOLS = [{
    "name": "list_todos",
    "description": "List the signed-in user's to-do items. Use it for questions about their tasks.",
    "strict": True,
    "eager_input_streaming": True,
    "input_schema": ListTodos.model_json_schema(),
}]

def run_tool(name: str, raw: object, user_id: int) -> tuple[str, bool]:
    """user_id comes from authentication, never from the model."""
    if name != "list_todos":
        return "unknown tool", True
    try:
        args = ListTodos.model_validate(raw)          # model output is untrusted
    except ValidationError:
        return "invalid arguments", True
    items = [t for t in TODOS.get(user_id, []) if not (args.only_open and t["done"])]
    return str(items), False

async def ask_with_tools(client: anthropic.AsyncAnthropic, question: str,
                         user_id: int, max_turns: int = 5) -> str:
    messages = [{"role": "user", "content": question}]
    for _ in range(max_turns):                         # never loop without a bound
        async with client.beta.messages.stream(
            model=MODEL, max_tokens=16000, system=SYSTEM, tools=TOOLS,
            output_config={"effort": "medium"}, messages=messages, **FALLBACK,
        ) as stream:
            response = await stream.get_final_message()
        if response.stop_reason == "end_turn":
            return "".join(b.text for b in response.content if b.type == "text")
        if response.stop_reason != "tool_use":
            raise LLMError(502, f"stopped_{response.stop_reason}")
        messages.append({"role": "assistant", "content": response.content})
        results = []
        for block in response.content:
            if block.type == "tool_use":
                output, failed = run_tool(block.name, block.input, user_id)
                results.append({"type": "tool_result", "tool_use_id": block.id,
                                "content": output, "is_error": failed})
        messages.append({"role": "user", "content": results})
    raise LLMError(502, "too_many_tool_turns")
```

> No output of its own: this file is used by other files in this chapter and is exercised by their tests.

### 21.5.2 The routes

```python title="app.py"
"""LLM endpoints: authentication stub, input limits, quota, SSE, error mapping."""
from collections.abc import AsyncIterable
from contextlib import asynccontextmanager
from typing import Annotated

import anthropic
from fastapi import Depends, FastAPI, Header, HTTPException, Request
from fastapi.responses import JSONResponse
from fastapi.sse import EventSourceResponse, ServerSentEvent
from pydantic import BaseModel, Field

import llm

@asynccontextmanager
async def lifespan(app: FastAPI):
    # one client per process; credentials come from the environment
    async with anthropic.AsyncAnthropic(timeout=60.0, max_retries=2) as client:
        app.state.llm = client
        yield

app = FastAPI(lifespan=lifespan)
used: dict[int, int] = {}
DAILY_REQUESTS = 20

def get_client(request: Request) -> anthropic.AsyncAnthropic:
    return request.app.state.llm

def user_id(x_user_id: Annotated[int, Header()]) -> int:
    return x_user_id                                  # stand-in: chapter 12

def quota(user: Annotated[int, Depends(user_id)]) -> int:
    if used.get(user, 0) >= DAILY_REQUESTS:
        raise HTTPException(429, "Daily limit reached")
    used[user] = used.get(user, 0) + 1
    return user

Client = Annotated[anthropic.AsyncAnthropic, Depends(get_client)]
User = Annotated[int, Depends(quota)]

class Question(BaseModel):
    text: str = Field(min_length=1, max_length=2000)

@app.exception_handler(llm.LLMError)
def on_llm_error(request: Request, exc: llm.LLMError):
    return JSONResponse({"error": exc.code}, status_code=exc.status)

@app.exception_handler(anthropic.APIError)
def on_api_error(request: Request, exc: anthropic.APIError):
    mapped = llm.translate(exc)
    return JSONResponse({"error": mapped.code}, status_code=mapped.status)

@app.post("/chat/stream", response_class=EventSourceResponse)
async def chat_stream(question: Question, user: User,
                      client: Client) -> AsyncIterable[ServerSentEvent]:
    try:
        async for text in llm.stream_answer(client, question.text):
            yield ServerSentEvent(data={"text": text}, event="token")
        yield ServerSentEvent(data={}, event="done")
    except llm.LLMError as error:                     # the status is already sent
        yield ServerSentEvent(data={"error": error.code}, event="error")
    except anthropic.APIError as error:
        yield ServerSentEvent(data={"error": llm.translate(error).code}, event="error")

@app.post("/tasks/extract")
async def extract(question: Question, user: User, client: Client) -> llm.Task:
    return await llm.extract_task(client, question.text)

@app.post("/assistant")
async def assistant(question: Question, user: User, client: Client):
    return {"answer": await llm.ask_with_tools(client, question.text, user)}
```

### Real requests sent to this file by the tests with TestClient (24 December 2026)

```text
POST /chat/stream  ->  200
    event: token \n data: {"text": "Hel"} \n  \n event: token \n data: {"text": "lo"} \n  \n event: done \n data: {}
POST /tasks/extract  ->  200
    {"title":"Call Ben","priority":"high"}
POST /tasks/extract  ->  502
    {"error":"invalid_model_output"}
POST /assistant  ->  200
    {"answer":"You need eggs."}
POST /assistant  ->  422
    {"detail":[{"type":"string_too_long","loc":["body","text"],"msg":"String should have at most 2000 characters","input":"xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx ...
POST /assistant  ->  429
    {"error":"busy"}
```

### 21.5.3 Testing without paying

The fake produces the same event stream shape the SDK expects.

```python title="fake_api.py"
"""A stand-in for the model API: the real SDK talks to it over a mock transport."""
import json

import anthropic
import httpx2

requests: list[dict] = []
script: list = []               # one entry per expected request

def sse(blocks: list[dict], stop_reason: str) -> httpx2.Response:
    events = [{"type": "message_start", "message": {
        "id": "msg_1", "type": "message", "role": "assistant", "content": [],
        "model": "claude-opus-5-6", "stop_reason": None,
        "usage": {"input_tokens": 1, "output_tokens": 1}}}]
    for index, block in enumerate(blocks):
        if block["type"] == "text":
            start = {"type": "text", "text": ""}
            deltas = [{"type": "text_delta", "text": w} for w in block["chunks"]]
        else:
            start = {**block, "input": {}}
            deltas = [{"type": "input_json_delta", "partial_json": json.dumps(block["input"])}]
        events.append({"type": "content_block_start", "index": index, "content_block": start})
        events += [{"type": "content_block_delta", "index": index, "delta": d} for d in deltas]
        events.append({"type": "content_block_stop", "index": index})
    events.append({"type": "message_delta", "delta": {"stop_reason": stop_reason},
                   "usage": {"output_tokens": 5}})
    events.append({"type": "message_stop"})
    body = "".join(f"event: {e['type']}\ndata: {json.dumps(e)}\n\n" for e in events)
    return httpx2.Response(200, content=body, headers={"content-type": "text/event-stream"})

def message(text: str) -> httpx2.Response:
    return httpx2.Response(200, json={
        "id": "msg_1", "type": "message", "role": "assistant", "model": "claude-opus-5-6",
        "content": [{"type": "text", "text": text}], "stop_reason": "end_turn",
        "usage": {"input_tokens": 1, "output_tokens": 1}})

def failure(status: int, kind: str) -> httpx2.Response:
    return httpx2.Response(status, headers={"retry-after": "0"},
                           json={"type": "error", "error": {"type": kind, "message": "secret detail"}})

def handler(request: httpx2.Request) -> httpx2.Response:
    requests.append(json.loads(request.content))
    return script.pop(0)

def client(max_retries: int = 0) -> anthropic.AsyncAnthropic:
    transport = httpx2.MockTransport(handler)
    return anthropic.AsyncAnthropic(
        api_key="test-key", max_retries=max_retries,
        http_client=anthropic.DefaultAsyncHttpxClient(transport=transport))
```

> No output of its own: this file is used by other files in this chapter and is exercised by their tests.

```python title="test_chapter.py"
import pytest
from fastapi.testclient import TestClient

import app as api
import fake_api as fake

H = {"X-User-Id": "1"}

@pytest.fixture
def web():
    fake.requests.clear()
    fake.script.clear()
    api.used.clear()
    client = fake.client()
    api.app.dependency_overrides[api.get_client] = lambda: client
    yield TestClient(api.app)
    api.app.dependency_overrides.clear()

def test_stream(web):
    fake.script.append(fake.sse([{"type": "text", "chunks": ["Hel", "lo"]}], "end_turn"))
    body = web.post("/chat/stream", json={"text": "hi"}, headers=H).text
    assert body.count("event: token") == 2 and "event: done" in body
    sent = fake.requests[0]
    assert sent["model"] == "claude-opus-5-6" and sent["fallbacks"] == "default"

def test_stream_failure_is_an_event(web):
    fake.script.append(fake.failure(529, "overloaded_error"))
    r = web.post("/chat/stream", json={"text": "hi"}, headers=H)
    assert r.status_code == 200 and "event: error" in r.text and "secret" not in r.text

def test_structured(web):
    fake.script.append(fake.message('{"title": "Call Ben", "priority": "high"}'))
    r = web.post("/tasks/extract", json={"text": "urgent: call Ben"}, headers=H)
    assert r.json() == {"title": "Call Ben", "priority": "high"}
    assert fake.requests[0]["output_config"]["format"]["type"] == "json_schema"
    fake.script.append(fake.message('{"title": "x", "priority": "urgent"}'))
    assert web.post("/tasks/extract", json={"text": "x"}, headers=H).status_code == 502

def test_tool_loop_uses_the_authenticated_user(web):
    fake.script += [
        fake.sse([{"type": "tool_use", "id": "toolu_1", "name": "list_todos",
                   "input": {"only_open": True}}], "tool_use"),
        fake.sse([{"type": "text", "chunks": ["You need eggs."]}], "end_turn")]
    r = web.post("/assistant", json={"text": "what is open?"}, headers=H)
    assert r.json() == {"answer": "You need eggs."}
    result = fake.requests[1]["messages"][-1]["content"][0]
    assert "Buy eggs" in result["content"] and "Secret plan" not in result["content"]

def test_model_cannot_pick_another_user(web):
    from llm import run_tool
    assert run_tool("list_todos", {"only_open": True, "user_id": 2}, 1) == ("invalid arguments", True)
    assert run_tool("drop_tables", {}, 1) == ("unknown tool", True)

def test_limits(web):
    assert web.post("/assistant", json={"text": "x" * 2001}, headers=H).status_code == 422
    fake.script.append(fake.failure(429, "rate_limit_error"))
    r = web.post("/assistant", json={"text": "hi"}, headers=H)
    assert r.status_code == 429 and "secret" not in r.text
    api.used[1] = api.DAILY_REQUESTS
    assert web.post("/assistant", json={"text": "hi"}, headers=H).status_code == 429
    assert len(fake.requests) == 1                  # over quota costs nothing
```

### Real output (pytest -v, run on 24 December 2026; whole chapter: 6 passed in 4.24s)

```text
test_chapter.py::test_stream PASSED
test_chapter.py::test_stream_failure_is_an_event PASSED
test_chapter.py::test_structured PASSED
test_chapter.py::test_tool_loop_uses_the_authenticated_user PASSED
test_chapter.py::test_model_cannot_pick_another_user PASSED
test_chapter.py::test_limits PASSED
```

| Test shows | Why it matters |
|---|---|
| Stream arrives as `token` events, then `done` | Client knows it finished |
| Overload mid-request becomes an `error` event, status 200 | Headers are already sent |
| Provider text never reaches the client | No internal leaks |
| Invalid structured output gives 502 | Do not pass it on |
| Tool results contain only the signed-in user's data | The model cannot widen access |
| Extra `user_id` argument is rejected | Arguments are untrusted |
| Over quota sends no request | Cost control |

**Before production:** real authentication; quotas in a shared store counted in tokens (read `usage`); logging of model, tokens, latency and request id; cancellation when a client disconnects; conversation storage; and a live test against the real service.

The SDK also has a **tool runner** that writes the loop for you (beta). The manual loop is shown so that every check is visible.

## 21.6 Internal working

The SDK sends HTTPS, and for a stream reads SSE events (`message_start`, content block events, `message_delta`, `message_stop`), assembling the final message. It retries connection errors, 408, 409, 429 and server errors, 2 times by default. It does not retry after a stream has started.

## 21.7 Common mistakes and best practices

| Mistake | Better |
|---|---|
| Key in frontend code | Server only |
| Sync client in `async def` | `AsyncAnthropic` |
| Ignoring `stop_reason` | Check before using output |
| Unbounded tool loop | A maximum |
| Model supplies the user id | Take it from authentication |
| Own retry loop on top of the SDK's | Configure `max_retries` |
| Secrets in the system prompt | Assume it can be revealed |
| No spending limit | Quotas, `max_tokens`, alerts |

## 21.8 Tools and alternatives

| Tool | Note |
|---|---|
| Provider SDKs (Anthropic, OpenAI, Google) | Direct and current |
| Cloud access (Bedrock, Vertex, Foundry) | Same models through your cloud; feature differences |
| LiteLLM and similar gateways | One interface for many providers; lag behind new features |
| Pydantic AI, LangChain, LlamaIndex | Frameworks; learn the raw API first |

Only the Anthropic SDK was run.

## 21.9 Real-world engineering

**OWASP Top 10 for LLM applications (2026):** prompt injection; sensitive information disclosure; excessive agency; supply chain; data and model poisoning; unbounded consumption; misinformation; hidden context exposure; vector and embedding weaknesses; improper output handling.

- **Prompt injection** cannot be fully filtered. Limit what the model can **do**, and require human confirmation for irreversible actions.
- **Privacy:** decide what may be sent to a provider and how long you keep it.
- **Evaluation:** keep a set of example inputs with checks; run it when prompts or models change.

## 21.10 Interview questions

**Interview question 21.I1 (Beginner).** Why should a language model's answer be streamed to the client?

*Answer:* The user sees output sooner and long requests avoid timeouts.

**Interview question 21.I2 (Beginner).** What is a token in the context of a language model?

*Answer:* The unit of text used for limits and billing.

**Interview question 21.I3 (Intermediate).** How do you get reliable JSON from a language model?

*Answer:* Structured output plus validation.

**Interview question 21.I4 (Intermediate).** When a model "uses a tool", who actually runs it?

*Answer:* Your code.

**Interview question 21.I5 (Advanced).** What is prompt injection?

*Answer:* Content that the model treats as instructions.

**Interview question 21.I6 (Advanced).** How do you report an error that occurs after a streamed answer has started?

*Answer:* An error event.

**Interview question 21.I7 (Scenario).** The bill for your language model doubled. What do you check?

*Answer:* Check token usage per user and route, history length, retries, loops.

**Interview question 21.I8 (Confusing).** What is the difference between the status codes 429 and 529 from a model provider?

*Answer:* Your rate limit versus the provider being overloaded.

**Interview question 21.I9 (Repository).** In the course repository, what must be fixed before an AI assistant is allowed to read users' todos?

*Answer:* Authorisation.

## 21.11 FAQs

**FAQ 21.F1.** Does the model remember earlier conversations?

*Answer:* Not by itself.

**FAQ 21.F2.** Can I test a language model feature without an API key?

*Answer:* Yes, with a fake, as here. It does not prove the real service behaves the same.

## 21.12 Practice exercises

**Practice question 21.P1 (Basic).** Add a system prompt that makes the assistant answer in Hindi.

**Practice question 21.P2 (Basic).** Which field of a model response says why the model stopped?

**Practice question 21.P3 (Debugging).** The second turn of a tool loop fails with a 400 error about tool_result. Why?

**Practice question 21.P4 (Code correction).** What is wrong with run_tool(block.name, block.input, block.input["user_id"]), and how do you correct it?

**Practice question 21.P5 (Implementation).** Add a complete_todo tool to the assistant.

**Practice question 21.P6 (Realistic task).** Design monthly token budgets for each user.

## 21.13 Solutions

**Solution to practice question 21.P1.** Append "Answer in Hindi." to `SYSTEM`.

**Solution to practice question 21.P2.** `stop_reason`.

**Solution to practice question 21.P3.** The assistant content with `tool_use` blocks was not appended, or a result is missing for one of the calls.

**Solution to practice question 21.P4.** Pass the authenticated user id.

**Solution to practice question 21.P5.** Define a strict schema with `todo_id`; check ownership; require confirmation if the action cannot be undone.

**Solution to practice question 21.P6.** Record `usage` per request in the database, sum by month, refuse above the limit, alert near it.

These solutions were not run.

## 21.14 Chapter summary

- Keep model code in one service.
- Stream, time out, map errors.
- Validate everything a model returns.
- Authorisation stays in your code.

## 21.15 Verification report

| Item | Status |
|---|---|
| Service, routes, streaming, parsing, tool loop, limits | 6 tests passed against a simulated API |
| Real model behaviour, cost, fallbacks, live errors | **Not tested** |
| Basic example, other providers, solutions | Not run |

## 21.16 References

- [Models](https://platform.claude.com/docs/en/about-claude/models/overview)
- [Streaming](https://platform.claude.com/docs/en/build-with-claude/streaming)
- [Tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview)
- [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)
- [Errors](https://platform.claude.com/docs/en/api/errors)
- [OWASP Top 10 for LLM applications](https://genai.owasp.org/llm-top-10/)

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [FastAPI: The Complete Course](https://github.com/codingwithroby/fastapi-the-complete-course) by Eric Roby, with corrections and additions.

</div>
