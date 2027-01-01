---
title: "Generative AI cheat sheet"
description: "Generative AI cheat sheet: LLM APIs, prompting, RAG, agents, MCP, memory, evaluation and security."
sidebar: {"label":"Cheat sheet","order":4}
head: [{"tag":"style","content":"html:root{--hue:290}"}]
---

<nav class="doc-tabs" aria-label="Generative AI documents" data-pagefind-ignore><a href="/generative-ai/handbook/">Handbook</a><a href="/generative-ai/interview/">Interview</a><a href="/generative-ai/visual/">Visual guide</a><a href="/generative-ai/cheatsheet/" aria-current="true">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Generative_AI_Revision_Cheat_Sheet.pdf">Cheat sheet PDF</a></p>

The day before an interview. Every output on the right was printed by the code on the left.

## 1. LLM fundamentals

```python
import math, tiktoken
enc = tiktoken.get_encoding("o200k_base")
print(enc.encode("Hello"), enc.encode("hello"))
def softmax(s, t=1.0):
    e = [math.exp(x / t) for x in s]
    return [round(v / sum(e), 2) for v in e]
print(softmax([3, 2, 1]), softmax([3, 2, 1], 0.5))
```

Output:

```text
[13225] [24912]
[0.67, 0.24, 0.09] [0.87, 0.12, 0.02]
```

```python
budget, history = 20, [8, 7, 9, 6]        # token sizes, oldest first
kept = []
for size in reversed(history):
    if sum(kept) + size > budget:
        break
    kept.insert(0, size)
print(kept, sum(kept))
```

Output:

```text
[9, 6] 15
```

**Traps:** The model predicts one token at a time and keeps no memory between requests; Context window = instructions + history + input + documents + tools + reasoning + output; Temperature 0 does not guarantee identical output. Fluent is not the same as true

|   | Training | Inference |
|---|---|---|
| Weights | Change | Fixed |
| When | Once, costly | Every request |

## 2. Python and LLM APIs

```python
from openai import OpenAI
M = "gpt-6-luna"
client = OpenAI()

r = client.responses.create(model=M, input="Capital of India? One word.",
        reasoning={"effort": "none"}, max_output_tokens=20)
print(r.output_text, r.status)
print(r.usage.input_tokens, r.usage.output_tokens)
```

Output:

```text
New Delhi completed
13 6
```

```python
from openai import OpenAI
M = "gpt-6-luna"
client = OpenAI()

events = client.responses.create(model=M, input="Count 1 to 3.", stream=True,
        reasoning={"effort": "none"}, max_output_tokens=30)
text = "".join(e.delta for e in events if e.type == "response.output_text.delta")
print(repr(text))
```

Output:

```text
'1, 2, 3.'
```

```python
import asyncio
async def call(n, gate):
    async with gate:                      # at most 2 at once
        await asyncio.sleep(0.1)
        return n * 2
async def main():
    gate = asyncio.Semaphore(2)
    print(await asyncio.gather(*(call(n, gate) for n in range(5))))
asyncio.run(main())
```

Output:

```text
[0, 2, 4, 6, 8]
```

**Traps:** Retry 408, 409, 429, 5xx and network errors with backoff. Never retry 400 or 401; The SDK already retries twice; set timeout and max_retries on purpose; APITimeoutError is a subclass of APIConnectionError: catch it first

|   | Chat Completions | Responses |
|---|---|---|
| Call | chat.completions.create | responses.create |
| Input | messages | input, instructions |
| Text | choices[0].message.content | output_text |

## 3. Prompts and structured outputs

[See the course code: 06_langraph/code_graph.py](https://github.com/piyushgarg-dev/genai-cohort-2.0/blob/main/06_langraph/code_graph.py)

```python
from pydantic import BaseModel, ValidationError
class Order(BaseModel):
    id: str | None
    qty: int
print(Order.model_validate_json('{"id": null, "qty": "2"}'))
try:
    Order.model_validate({"id": "A1", "qty": "two"})
except ValidationError as e:
    print(e.errors()[0]["type"])
```

Output:

```text
id=None qty=2
int_parsing
```

**Traps:** A schema guarantees shape, not truth: still validate values; Text inside documents is data; a prompt rule against injection can still fail; Test prompt changes on a fixed set of cases

|   | JSON mode | Structured Outputs |
|---|---|---|
| Valid JSON | Yes | Yes |
| Matches your schema | No | Yes, unless refused or cut off |

## 4. Embeddings and vector search

```python
import math
def cos(a, b):
    return sum(x*y for x, y in zip(a, b)) / (math.hypot(*a) * math.hypot(*b))
print(cos([1, 0], [1, 0]), cos([1, 0], [0, 1]), cos([1, 0], [-1, 0]))
```

Output:

```text
1.0 0.0 -1.0
```

```python
from openai import OpenAI
M = "gpt-6-luna"
client = OpenAI()

r = client.embeddings.create(model="text-embedding-3-small", input=["cat", "kitten"])
a, b = (d.embedding for d in r.data)
print(len(a), round(sum(x*y for x, y in zip(a, b)), 2))
```

Output:

```text
1536 0.57
```

```python
rows = [(0.91, "acme"), (0.95, "globex"), (0.40, "acme")]
mine = [r for r in rows if r[1] == "acme"]      # filter first
print(sorted(mine, reverse=True)[:1])
print(list(zip([1, 2, 3], [1, 2])))             # silent truncation
```

Output:

```text
[(0.91, 'acme')]
[(1, 1), (2, 2)]
```

**Traps:** Query and documents must use the same model and dimensions; zip() silently truncates vectors of different lengths; Similar is not the same as true: word order and negation can score high

| Measure | Looks at | Better |
|---|---|---|
| Cosine | Direction | Higher |
| Dot product | Direction and length | Higher |
| Euclidean | Distance | Lower |

## 5. RAG foundations

```python
from langchain_text_splitters import RecursiveCharacterTextSplitter as R
s = R(chunk_size=30, chunk_overlap=10)
print(s.split_text("Refunds take seven days. Support opens at nine."))
```

Output:

```text
['Refunds take seven days.', 'days. Support opens at nine.']
```

```python
from qdrant_client import QdrantClient, models as m
db = QdrantClient(":memory:")
db.create_collection("d", vectors_config=m.VectorParams(size=2, distance=m.Distance.COSINE))
db.upsert("d", [m.PointStruct(id=1, vector=[1, 0], payload={"page": 10})])
hit = db.query_points("d", query=[1, 1], limit=1).points[0]
print(hit.payload, round(hit.score, 3))
```

Output:

```text
{'page': 10} 0.707
```

```python
import re, uuid
key = "nodejs.pdf|10|some chunk text"
print(uuid.uuid5(uuid.NAMESPACE_URL, key) == uuid.uuid5(uuid.NAMESPACE_URL, key))
cited = set(re.findall(r"\[p\. (\d+)\]", "Use fs [p. 10], see [p. 99]"))
print("not retrieved:", cited - {"10", "11"})
```

Output:

```text
True
not retrieved: {'99'}
```

**Traps:** Read the extracted text and retrieved chunks before blaming the model; Indexing twice duplicates chunks unless IDs are stable; Search always returns something; decide what 'not found' means

|   | RAG | Fine-tuning |
|---|---|---|
| Changes | What the model sees | How the model behaves |
| Good for | Facts that change, citations | Style, format |

## 6. Advanced retrieval and evaluation

```python
def rrf(*rankings, k=60):
    s = {}
    for r in rankings:
        for i, d in enumerate(r, 1):
            s[d] = s.get(d, 0) + 1 / (k + i)
    return sorted(s, key=s.get, reverse=True)
print(rrf(["a", "b", "c"], ["c", "a"]))
ranks = [1, 2, None]
print("hit", round(2 / 3, 2), "MRR", sum(1 / r for r in ranks if r) / len(ranks))
```

Output:

```text
['a', 'c', 'b']
hit 0.67 MRR 0.5
```

```python
from rank_bm25 import BM25Okapi
docs = ["error E42 on upload", "uploading files with multer", "server push events"]
bm25 = BM25Okapi([d.split() for d in docs])
print(bm25.get_top_n("E42 error".split(), docs, n=1))
```

Output:

```text
['error E42 on upload']
```

**Traps:** Hybrid is not automatically better: measure; Reranking cannot recover a document that was never retrieved; Ten test questions are a demonstration, not proof

|   | Bi-encoder | Cross-encoder |
|---|---|---|
| Reads | Each text alone | The pair together |
| Use | First search | Rerank top results |

## 7. Tool calling and agents

```python
from openai import OpenAI
M = "gpt-6-luna"
client = OpenAI()

tools = [{"type": "function", "name": "get_weather", "description": "Weather for a city",
          "strict": True, "parameters": {"type": "object", "additionalProperties": False,
          "properties": {"city": {"type": "string"}}, "required": ["city"]}}]
r = client.responses.create(model=M, input="Weather in Pune?", tools=tools,
        reasoning={"effort": "none"}, max_output_tokens=60)
c = next(o for o in r.output if o.type == "function_call")
print(c.name, c.arguments)
```

Output:

```text
get_weather {"city":"Pune"}
```

```python
import ast, operator
OPS = {ast.Add: operator.add, ast.Mult: operator.mul}
def calc(node):
    if isinstance(node, ast.Constant): return node.value
    if isinstance(node, ast.BinOp) and type(node.op) in OPS:
        return OPS[type(node.op)](calc(node.left), calc(node.right))
    raise ValueError("not allowed")
for text in ["2+3*4", "__import__('os')"]:
    try: print(calc(ast.parse(text, mode="eval").body))
    except ValueError as e: print(e)
```

Output:

```text
14
not allowed
```

**Traps:** The model asks; your code runs. Validate and authorise every call; Return function_call_output with the same call_id; Always cap the steps. Never give a model an open shell

|   | Workflow | Agent |
|---|---|---|
| Steps chosen by | Your code | The model |
| Predictability | High | Lower |

## 8. LangChain and LangGraph

```python
import operator
from typing import Annotated, TypedDict
from langgraph.graph import StateGraph, START
class S(TypedDict):
    n: int
    log: Annotated[list, operator.add]
g = StateGraph(S)
g.add_node("a", lambda s: {"n": s["n"] + 1, "log": ["a"]})
g.add_edge(START, "a")
print(g.compile().invoke({"n": 1, "log": ["start"]}))
```

Output:

```text
{'n': 2, 'log': ['start', 'a']}
```

```python
from typing import TypedDict
from langgraph.graph import StateGraph, START, END
class S(TypedDict):
    n: int
g = StateGraph(S)
g.add_node("inc", lambda s: {"n": s["n"] + 1})
g.add_edge(START, "inc")
g.add_conditional_edges("inc", lambda s: END if s["n"] >= 3 else "inc")
print(g.compile().invoke({"n": 0}, {"recursion_limit": 10}))
```

Output:

```text
{'n': 3}
```

**Traps:** Without a reducer an update replaces the value; Nodes return changes; they do not edit state in place; create_react_agent is replaced by langchain's create_agent

|   | LangChain | LangGraph |
|---|---|---|
| Gives | Components, ready agent | Control flow, state, pauses |

## 9. Persistence and approval

```python
from typing import TypedDict
from langgraph.checkpoint.memory import InMemorySaver
from langgraph.graph import StateGraph, START
from langgraph.types import interrupt, Command
class S(TypedDict):
    ok: bool
def ask(s):
    return {"ok": interrupt("approve?")}
g = StateGraph(S); g.add_node("ask", ask); g.add_edge(START, "ask")
app = g.compile(checkpointer=InMemorySaver())
cfg = {"configurable": {"thread_id": "1"}}
print(app.invoke({"ok": False}, cfg)["__interrupt__"][0].value)
print(app.invoke(Command(resume=True), cfg))
```

Output:

```text
approve?
{'ok': True}
```

```python
from langgraph.checkpoint.memory import InMemorySaver
from langgraph.graph import StateGraph, MessagesState, START
g = StateGraph(MessagesState)
g.add_node("a", lambda s: {"messages": [("ai", "ok")]}); g.add_edge(START, "a")
app = g.compile(checkpointer=InMemorySaver())
cfg = {"configurable": {"thread_id": "1"}}
app.invoke({"messages": [("user", "hi")]}, cfg)
print(len(app.get_state(cfg).values["messages"]), app.get_state(cfg).next)
print(len(list(app.get_state_history(cfg))), "checkpoints")
```

Output:

```text
2 ()
3 checkpoints
```

**Traps:** The node restarts on resume: no side effects before interrupt(); No bare try/except around interrupt(); callbacks go at the top of config, not inside configurable

|   | Checkpointer | Store |
|---|---|---|
| Scope | One thread | Across threads |
| Holds | Graph state | Long-term facts |

## 10. Memory

```python
from langgraph.store.memory import InMemoryStore
s = InMemoryStore()
s.put(("asha", "memories"), "city", {"v": "Pune"})
print(s.get(("asha", "memories"), "city").value)
print(s.search(("ravi",)))
```

Output:

```text
{'v': 'Pune'}
[]
```

```python
history = list(range(1, 11))
old, recent = history[:-4], history[-4:]
print(f"summarise {old}")
print(f"keep {recent}")
```

Output:

```text
summarise [1, 2, 3, 4, 5, 6]
keep [7, 8, 9, 10]
```

**Traps:** The application remembers; the model does not; mem0 2.x: search(q, filters={"user_id": ...}); Filter by user, support deletion, treat memories as data

| Kind | Holds |
|---|---|
| Factual | Stable facts about the user |
| Episodic | Past events |
| Semantic | General knowledge |

## 11. MCP

```python
import asyncio
from mcp import Client
from mcp.server import MCPServer
s = MCPServer("demo", log_level="CRITICAL")
@s.tool()
def add(a: int, b: int) -> int:
    "Add."
    return a + b
async def main():
    async with Client(s) as c:
        print([t.name for t in (await c.list_tools()).tools])
        print((await c.call_tool("add", {"a": 2, "b": 3})).content[0].text)
asyncio.run(main())
```

Output:

```text
['add']
5
```

```python
import json
ok = {"jsonrpc": "2.0", "id": 1, "result": {}}
bad = {"jsonrpc": "2.0", "id": 2, "error": {"code": -32601, "message": "Method not found"}}
note = {"jsonrpc": "2.0", "method": "notifications/cancelled"}
for m in (ok, bad, note):
    kind = "notification" if "id" not in m else "error" if "error" in m else "result"
    print(kind, len(json.dumps(m)))
```

Output:

```text
result 41
error 85
notification 55
```

**Traps:** Never print() in a stdio server: stdout carries the protocol; 2026-07-28 spec: no initialize handshake or sessions; SSE transport deprecated; Server descriptions and results are untrusted

| Offer | Is | Chosen by |
|---|---|---|
| Tool | Action | Model |
| Resource | Data | Application |
| Prompt | Template | User |

## 12. Background jobs

```python
from fakeredis import FakeStrictRedis
from rq import Queue
q = Queue(connection=FakeStrictRedis(), is_async=False)   # runs at once, for tests
job = q.enqueue(len, "hello", job_id="j1", result_ttl=600)
print(job.id, job.get_status().value, job.return_value())
print(q.fetch_job("missing"))
```

Output:

```text
j1 finished 5
None
```

```python
store = {}
def pay(key, amount):
    if key in store:
        return "duplicate ignored"
    store[key] = amount
    return "charged"
print(pay("order-1", 500)); print(pay("order-1", 500))
```

Output:

```text
charged
duplicate ignored
```

**Traps:** fetch_job can return None: answer 404, not 500; Jobs can run twice: make them idempotent; Standard RQ workers need fork(): not native Windows

|   | BackgroundTasks | Queue |
|---|---|---|
| Runs in | Web process | Separate worker |
| Survives restart | No | Yes, if the broker persists |

## 13. Observability and evaluation

```python
lat = sorted([120, 130, 150, 200, 900])
import math
pct = lambda p: lat[math.ceil(p * len(lat)) - 1]
print("p50", pct(0.50), "p95", pct(0.95), "mean", sum(lat) / len(lat))
print("cost", (1500 * 0.10 + 300 * 0.50) / 1e6)
```

Output:

```text
p50 150 p95 900 mean 300.0
cost 0.0003
```

```python
cases = [("cites page", "[p. 1]" in "see [p. 1]"), ("refuses", "don't know" in "Sure!")]
score = sum(ok for _, ok in cases) / len(cases)
print(score, "release" if score >= 0.9 else "block", [n for n, ok in cases if not ok])
```

Output:

```text
0.5 block ['refuses']
```

**Traps:** Averages hide slow requests: report percentiles; flush() before a short script exits; A model judge needs checking against human labels

|   | Offline | Online |
|---|---|---|
| When | Before release | Live |
| Data | Fixed dataset | Sampled traffic |

## 14. Coding and voice agents

```python
import os, subprocess, sys
print(os.system("exit 0"))                 # exit code only
r = subprocess.run([sys.executable, "-c", "print('output')"],
                   capture_output=True, text=True, timeout=30)
print(r.returncode, r.stdout.strip())
```

Output:

```text
0
0 output
```

```python
from pathlib import Path
root = Path("work").resolve()
for name in ["a/b.txt", "../secret.txt"]:
    print(name, (root / name).resolve().is_relative_to(root))
```

Output:

```text
a/b.txt True
../secret.txt False
```

**Traps:** os.system returns the exit code, not the output; A rule in the prompt is not a sandbox; tts-1 and gpt-4o-mini-tts end on 6 January 2027

|   | Chained voice | Speech to speech |
|---|---|---|
| Stages | STT, LLM, TTS | One model |
| Strength | Inspectable | Low delay |

## 15. Security

```python
import html
from urllib.parse import urlparse
print(html.escape("<script>x</script>"))
for u in ["https://wttr.in/a", "https://wttr.in.evil.com/a"]:
    p = urlparse(u)
    print(p.hostname, p.scheme == "https" and p.hostname in {"wttr.in"})
```

Output:

```text
&lt;script&gt;x&lt;/script&gt;
wttr.in True
wttr.in.evil.com False
```

```python
import re
text = "key sk-abcdefghijklmnopqrstu mail a@b.com"
text = re.sub(r"sk-[A-Za-z0-9]{16,}", "[key]", text)
print(re.sub(r"[\w.+-]+@[\w-]+\.\w+", "[email]", text))
```

Output:

```text
key [key] mail [email]
```

**Traps:** Assume the model can be fooled; limit what it can do; Filter documents by permission before the model sees them; A leaked secret must be rotated, not only deleted

|   | Direct injection | Indirect injection |
|---|---|---|
| Comes from | The user | Content the system reads |

## 16. FastAPI and production

```python
from fastapi import FastAPI, Depends, HTTPException, Header
from fastapi.testclient import TestClient
app = FastAPI()
def user(x_key: str = Header("")):
    if x_key != "k": raise HTTPException(401, "bad key")
    return "asha"
@app.get("/me/{n}")
def me(n: int, u=Depends(user)): return {"user": u, "n": n}
c = TestClient(app)
for path, key in [("/me/1", "k"), ("/me/1", ""), ("/me/x", "k")]:
    print(c.get(path, headers={"x-key": key}).status_code)
app.dependency_overrides[user] = lambda: "test"
print(c.get("/me/2").json())
```

Output:

```text
200
401
422
{'user': 'test', 'n': 2}
```

```python
def monthly(requests, tokens_in, tokens_out, price_in=0.10, price_out=0.50):
    return requests * (tokens_in * price_in + tokens_out * price_out) / 1e6
print(round(monthly(100_000, 1500, 300), 2), round(monthly(1_000_000, 1500, 300), 2))
```

Output:

```text
30.0 300.0
```

**Traps:** Middleware added last runs first; A blocking call inside async def stalls every request; Identity and tenant come from authentication, never the request body

| Code | Meaning |
|---|---|
| 401 | Who are you? |
| 403 | Not allowed |
| 422 | Invalid input |
| 429 | Too many requests |
| 503 | Dependency unavailable |

## Last-minute comparisons

| Compare | The one-line difference |
|---|---|
| Training / inference | Changes weights / uses them |
| Token / embedding | A piece of text with an ID / a vector with meaning |
| Temperature / top-p | Reshapes probabilities / limits the candidates |
| Zero-shot / few-shot | Instruction only / with examples |
| JSON mode / Structured Outputs | Valid JSON / follows your schema |
| Keyword / vector search | Exact words / meaning |
| RAG / fine-tuning | Adds knowledge at run time / changes behaviour |
| Retriever / reranker | Finds candidates fast / orders them accurately |
| Function calling / MCP | Tools inside one app / a standard way to share tools |
| Agent / workflow | Model chooses the steps / code chooses them |
| Checkpointer / store | State of one thread / facts across threads |
| Short-term / long-term memory | This conversation / across conversations |
| Sync / async | Waits and blocks / waits while doing other work |
| Retry / fallback | Same model again / a different one |
| Queue / BackgroundTasks | Separate worker, durable / same process |
| Log / metric / trace | An event / a number over time / one request's steps |
| Authentication / authorization | Who you are / what you may do |
| Direct / indirect injection | Typed by the user / hidden in content |

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [GenAI Cohort 2.0 course code](https://github.com/piyushgarg-dev/genai-cohort-2.0) by Piyush Garg, with corrections and additions.

</div>
