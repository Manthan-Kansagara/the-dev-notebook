---
title: "LangChain and LangGraph Fundamentals"
description: "LangChain and LangGraph Fundamentals: a chapter of the Generative AI handbook."
head: [{"tag":"title","content":"LangChain and LangGraph Fundamentals | Generative AI notes"},{"tag":"style","content":"html:root{--hue:290}"}]
sidebar: {"label":"8. LangChain and LangGraph Fundamentals","order":9}
---

<nav class="doc-tabs" aria-label="Generative AI documents" data-pagefind-ignore><a href="/generative-ai/handbook/" aria-current="true">Handbook</a><a href="/generative-ai/interview/">Interview</a><a href="/generative-ai/visual/">Visual guide</a><a href="/generative-ai/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Generative_AI_Learning_Handbook.pdf">Handbook PDF</a></p>

## 8.1 Learning objectives

- Know what LangChain and LangGraph each do.
- Use state, nodes, edges, reducers and conditional routing.
- Build a bounded quality loop and a tool-using graph.
- Read the course repository's graphs and fix the broken one.

Persistence, interrupts and human approval are Chapter 9.

## 8.2 Conceptual explanation

**LangChain** is a library of common parts: chat models with one interface, tools, document loaders, splitters, vector stores, and a ready-made agent.

**LangGraph** runs a process as a **graph**: boxes (**nodes**) that do work, connected by arrows (**edges**), sharing data (**state**). The course board lists why: a clear flow, checkpointing, monitoring, streaming and human-in-the-loop.

**Analogy:** a flowchart that actually runs. A form (the state) moves from desk to desk; each desk fills in some fields; rules decide the next desk.

You learned to write an agent loop yourself in Chapter 7. A framework is worth it when you need branches, loops, saving progress and resuming.

## 8.3 Technical fundamentals

### 8.3.1 LangChain essentials

| Piece | Purpose |
|---|---|
| `init_chat_model("openai:gpt-6-luna")` | A chat model behind a common interface |
| Messages | `HumanMessage`, `AIMessage`, `ToolMessage`, `SystemMessage` |
| `@tool` | Turns a function and its docstring into a tool |
| `with_structured_output(Model)` | Returns a Pydantic object |
| **Runnable** | Common `invoke`, `stream`, `batch` methods |
| **LCEL** | Chaining with `\|`, for example `prompt \| model \| parser` |
| `create_agent` | Ready-made tool loop with `system_prompt` and **middleware** (hooks around model and tool calls) |

In **LangChain 1.x**, legacy chains, old retrievers and `hub` moved to `langchain-classic`, and `create_agent` replaces `langgraph.prebuilt.create_react_agent`.

### 8.3.2 LangGraph essentials

| Concept | Meaning |
|---|---|
| **State** | A `TypedDict` shared by all nodes |
| **Node** | A function that receives state and returns **updates** |
| **Edge** | What runs next |
| **Conditional edge** | A function chooses what runs next |
| `START`, `END` | Entry and exit |
| **Reducer** | How an update combines with the old value |
| `compile()` | Builds the runnable graph |
| `recursion_limit` | Maximum steps, to stop endless loops |
| `RetryPolicy` | Automatic retries for a node |

Without a reducer, an update **replaces** the value. `Annotated[list, operator.add]` **appends**. `add_messages` appends messages and updates ones with the same ID. `MessagesState` is a ready state with that.

<div class="figure-wrap"><img class="figure" src="/img/generative-ai/handbook-16.webp" width="1129" height="624" loading="lazy" decoding="async" alt="Figure 8.1: A routing graph with a quality loop"></div>

*Figure 8.1: A routing graph with a quality loop*

<div class="figure-wrap"><img class="figure" src="/img/generative-ai/handbook-17.webp" width="1129" height="509" loading="lazy" decoding="async" alt="Figure 8.2: A tool-using graph"></div>

*Figure 8.2: A tool-using graph*

**Subgraphs** are graphs used as nodes, useful for teams and reuse. **Multi-agent** designs are usually a supervisor node routing to agent subgraphs. **Durable execution**, resuming after a crash, needs a checkpointer (Chapter 9).

### 8.3.3 The rest of the LangChain toolkit

| Component | What it does | Where covered |
|---|---|---|
| Prompt templates | Messages with placeholders: `ChatPromptTemplate.from_messages([("system", "..."), ("human", "{q}")])` | Chapter 3 |
| Output parsers | Turn model text into data, for example `StrOutputParser`. For typed data prefer `with_structured_output`; the self-fixing parsers moved to `langchain-classic` | Chapter 3 |
| Document loaders | File or source to `Document` objects | Chapter 5 |
| Text splitters | `Document` to chunks | Chapter 5 |
| Vector stores | Store and search embeddings | Chapters 4, 5 |
| Retrievers | A common "question in, documents out" interface: `store.as_retriever(search_kwargs={"k": 4})`, then `.invoke(question)` | Chapter 6 |
| Memory | The old `langchain.memory` classes are legacy. Keep history in graph state with a checkpointer, and long-term facts in a store | Chapters 9, 10 |

A straight chain with LCEL (**reviewed but not executed**):

```python
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate

prompt = ChatPromptTemplate.from_messages([("system", "Answer in one line."), ("human", "{question}")])
chain = prompt | model() | StrOutputParser()
print(chain.invoke({"question": "What is LangGraph?"}))
```

## 8.4 Code walkthrough

### 8.4.1 06_langraph/graph.py [Repo] (Original)

[See the course code: 06_langraph/graph.py](https://github.com/piyushgarg-dev/genai-cohort-2.0/blob/main/06_langraph/graph.py)

State has `query` and `llm_result`; one node calls the model; edges go `START → chat_bot → END`. **Executed:** "Say hello in five words" returned `'Hello! Hope you’re doing well!'`. The node mutates and returns the whole state; the usual style is to return only the change: `return {"llm_result": result}`.

### 8.4.2 06_langraph/code_graph.py [Repo]

It classifies the question, routes coding questions to `gpt-4.1` and others to `gpt-4.1-mini`, then asks a model for an accuracy percentage.

### Executed today, it fails at the first node

```text
NotFoundError: 404 - The model `gpt-4.1-nano` has been deprecated
```

Other issues:

- `route_query` is also registered as a node, which nothing reaches. Only the conditional-edge use is needed.
- `accuracy_percentage` is a **string** and nothing acts on it.
- `general_query` and `coding_query` use models that shut down on 14 January 2027.

The corrected design is `router_graph()` in section 8.5.2.

### 8.4.3 08_tool/graph.py [Repo] (Original, core)

[See the course code: 08_tool/graph.py](https://github.com/piyushgarg-dev/genai-cohort-2.0/blob/main/08_tool/graph.py)

`bind_tools` tells the model the tools exist. `tools_condition` routes to `tools` if the last message has tool calls, else to `END`. `ToolNode` runs them and appends `ToolMessage`s. **Executed** (Chapter 7). `todos` is a global list: lost on restart and shared by all users.

## 8.5 Practical examples

`graphs.py` (**New and Corrected, executed**).

### 8.5.1 Basic: state and reducers, no model

```python
# ---- 1. state and reducers (no model)
class Counter(TypedDict):
    total: int                                   # replaced on update
    log: Annotated[list[str], operator.add]      # appended on update

def counter_graph():
    g = StateGraph(Counter)
    g.add_node("add_one", lambda s: {"total": s["total"] + 1, "log": ["add_one"]})
    g.add_node("double", lambda s: {"total": s["total"] * 2, "log": ["double"]})
    g.add_edge(START, "add_one")
    g.add_edge("add_one", "double")
    g.add_edge("double", END)
    return g.compile()
```

```text
{'total': 8, 'log': ['add_one', 'double']}
GraphRecursionError: stopped after 5 steps
```

`total` was replaced (3 → 4 → 8); `log` was appended. A node pointing to itself was stopped by `recursion_limit`. The default limit is very high (around 10,000), so set your own.

### 8.5.2 Intermediate: routing and a bounded loop

```python
# ---- 2. routing and a bounded quality loop
def model(max_tokens=300):
    return init_chat_model(f"openai:{MODEL}", use_responses_api=True,
                           reasoning={"effort": "none"}, max_tokens=max_tokens)

class State(TypedDict):
    query: str
    is_coding: bool
    answer: str
    score: int
    attempts: int

class Route(BaseModel):
    is_coding: bool

class Score(BaseModel):
    score: int

def classify(state: State):
    r = model().with_structured_output(Route).invoke(
        f"Is this a programming question?\n{state['query']}")
    return {"is_coding": r.is_coding}

def route(state: State) -> Literal["code", "general"]:
    return "code" if state["is_coding"] else "general"

def general(state: State):
    return {"answer": model(100).invoke(state["query"]).text}

def code(state: State):
    reply = model().invoke(f"You are a coding expert. Be brief.\n{state['query']}")
    return {"answer": reply.text, "attempts": state["attempts"] + 1}

def judge(state: State):
    r = model().with_structured_output(Score).invoke(
        f"Score 0-100 how correctly the answer solves the task.\nTask: {state['query']}\n"
        f"Answer: {state['answer']}")
    return {"score": r.score}

def good_enough(state: State) -> Literal["code", "__end__"]:
    return END if state["score"] >= 80 or state["attempts"] >= 2 else "code"

def router_graph():
    g = StateGraph(State)
    g.add_node("classify", classify, retry_policy=RetryPolicy(max_attempts=3))
    g.add_node("general", general)
    g.add_node("code", code)
    g.add_node("judge", judge)
    g.add_edge(START, "classify")
    g.add_conditional_edges("classify", route)
    g.add_edge("general", END)
    g.add_edge("code", "judge")
    g.add_conditional_edges("judge", good_enough)
    return g.compile()
```

### Real output

```text
classify {'is_coding': True}
code {'answer': '```python\ndef add(a, b):\n    return a + b\n```', 'attempts': 1}
judge {'score': 100}
classify {'is_coding': False}
general {'answer': 'Diwali.'}
```

Points: nodes return only changes; `Literal` return types tell LangGraph the possible routes; the loop stops at score 80 **or** two attempts; `stream_mode="updates"` shows each node's change. A retry here sends the same prompt again; a stronger version would add the judge's criticism to it. A judge score is an opinion, so run tests for code you care about.

`use_responses_api=True` makes LangChain use the Responses API.

### 8.5.3 Production-oriented: tools, two ways

```python
# ---- 3. tools in a graph
@tool
def add_two_numbers(a: int, b: int) -> int:
    """Add two integers."""
    return a + b

def tool_graph():
    llm = model().bind_tools([add_two_numbers])
    g = StateGraph(MessagesState)
    g.add_node("chatbot", lambda s: {"messages": [llm.invoke(s["messages"])]})
    g.add_node("tools", ToolNode([add_two_numbers]))
    g.add_edge(START, "chatbot")
    g.add_conditional_edges("chatbot", tools_condition)
    g.add_edge("tools", "chatbot")
    return g.compile()

if __name__ == "__main__":
    print("--- 1")
    print(counter_graph().invoke({"total": 3, "log": []}))
    loop = StateGraph(Counter)
    loop.add_node("spin", lambda s: {"total": s["total"] + 1})
    loop.add_edge(START, "spin")
    loop.add_edge("spin", "spin")
    try:
        loop.compile().invoke({"total": 0, "log": []}, {"recursion_limit": 5})
    except GraphRecursionError:
        print("GraphRecursionError: stopped after 5 steps")

    print("--- 2")
    graph = router_graph()
    print(graph.get_graph().draw_mermaid())
    for query in ["Write a Python function to add two numbers", "Name a famous Indian festival"]:
        for update in graph.stream(
                {"query": query, "is_coding": False, "answer": "", "score": 0, "attempts": 0},
                stream_mode="updates"):
            for node, change in update.items():
                print(node, {k: (str(v)[:50] if k == "answer" else v) for k, v in change.items()})

    print("--- 3")
    question = {"messages": [{"role": "user", "content": "Use the tool to add 41 and 1."}]}
    for message in tool_graph().invoke(question)["messages"]:
        print(type(message).__name__, message.text[:60], getattr(message, "tool_calls", ""))

    print("--- 4")
    agent = create_agent(model(), tools=[add_two_numbers], system_prompt="Be brief.")
    print(agent.invoke(question)["messages"][-1].text)
```

```text
HumanMessage  Use the tool to add 41 and 1.
AIMessage     [{'name': 'add_two_numbers', 'args': {'a': 41, 'b': 1}, ...}]
ToolMessage   42
AIMessage     42
```

The same with `create_agent` in three lines:

```python
agent = create_agent(model(), tools=[add_two_numbers], system_prompt="Be brief.")
result = agent.invoke({"messages": [{"role": "user", "content": "Use the tool to add 41 and 1."}]})
print(result["messages"][-1].text)     # 42
```

Use `create_agent` for a standard tool loop; write a graph when you need your own routing.

**Stream modes:** `values` gives the whole state after each step, `updates` gives each node's change, `messages` gives model tokens as they are produced.

## 8.6 Architecture and workflows

- Keep nodes small, each with one job, so they can be tested alone as plain functions.
- Put decisions in edges, work in nodes.
- Keep state small and serialisable, because it will be saved (Chapter 9).
- Set limits, retries and timeouts.
- A retried node runs again from its start, so make side effects idempotent.
- `graph.get_graph().draw_mermaid()` prints a diagram of what you actually built.

## 8.7 Modern tools and alternatives

| Option | Strength | Cost |
|---|---|---|
| Plain Python | Clear, no dependency | You build persistence yourself |
| LangGraph | State, checkpoints, interrupts, streaming | Concepts to learn |
| LlamaIndex workflows | Retrieval-centred | Smaller ecosystem for general flows |
| OpenAI Agents SDK | Simple handoffs | Provider focus |
| Temporal | Durable workflows for any code | Separate infrastructure |
| n8n | Visual automation [Board] | Less control in code |

Frameworks change quickly: pin versions. This chapter used LangGraph 1.3.6 and LangChain 1.7.1.

## 8.8 Real-world industry use

A helpdesk graph classifies a ticket, retrieves documents, drafts a reply, checks it, and sends difficult cases to a person.

- **Security:** state may hold personal data; control who can read saved threads.
- **Cost:** draw the graph and count model calls per path (the coding path here makes 3, or 5 with a retry).
- **Failure:** node exceptions, endless loops, wrong routing. Test each route.
- **Deployment:** run inside your API service with a database checkpointer.

## 8.9 Common mistakes and best practices

| Mistake | Best practice |
|---|---|
| Returning the whole state | Return updates only |
| Missing reducer on lists | Annotate, or history is overwritten |
| Loops without exit | Counter in state and a recursion limit |
| Following old tutorials | Check for `create_react_agent`, `langchain.schema`: both outdated |
| Hiding logic in prompts | Put routing in code |
| Global mutable data | Keep it in state or a database |

## 8.10 Interview preparation

**Q8.1 · Interview (beginner):** What are nodes and edges in LangGraph?

Units of work and the connections between them.

**Q8.2 · Interview (beginner):** What is state in a LangGraph graph?

Shared data passed through the graph.

**Q8.3 · Interview (intermediate):** What is a reducer in LangGraph?

The rule that merges an update with the existing value.

**Q8.4 · Interview (intermediate):** What is the difference between LangChain and LangGraph?

Components and ready agents versus explicit orchestration.

**Q8.5 · Interview (advanced):** What happens when parallel nodes write to the same state key?

Without a reducer it is an error, because there is no rule to combine them; with one, both are merged.

**Q8.6 · Interview (advanced):** What must be true of a node before it is safe to retry it?

Side effects are idempotent.

**Q8.7 · Interview (scenario):** Chat history disappears after each node runs. What is the likely cause?

The `messages` key lacks `add_messages`.

**Q8.8 · Interview (scenario):** An import fails after upgrading LangChain. Where would you look?

Look for moved modules in `langchain-classic`.

## 8.11 FAQs

**Q8.9 · FAQ:** Must I use LangChain in order to use LangGraph?

No. Nodes are plain functions.

**Q8.10 · FAQ:** Does a graph remember anything between runs?

Not without a checkpointer.

**Q8.11 · FAQ:** Is LangChain Expression Language (LCEL) required?

No. It is convenient for straight chains.

## 8.12 Practice exercises

**P8.1 · Practice:** Add a `translate` route to the router graph.

**P8.2 · Practice:** Feed the judge's feedback into the next coding attempt.

**P8.3 · Practice: Debugging:** `from langchain.schema import SystemMessage` fails. How do you fix it?

**P8.4 · Practice: Code correction:** what is wrong with `def chat(state): state["messages"].append(reply); return state`, and how would you fix it?

**P8.5 · Practice:** Why does `add_conditional_edges("judge", good_enough)` need the `Literal` return annotation on `good_enough`?

### 8.12.1 Solutions (New, reviewed but not executed)

*Numbers below refer to the practice questions above: 3 means P8.3.*

```python
# 2
class Score(BaseModel):
    score: int
    feedback: str
# judge returns {"score": r.score, "feedback": r.feedback}; add feedback: str to State,
# and append state["feedback"] to the prompt in code()

# 3
from langchain.messages import SystemMessage

# 4
def chat(state):
    return {"messages": [model().invoke(state["messages"])]}
```

**P8.1.** Add a `translate` node, a field in `Route`, return it from `route`, and connect it to `END`. **P8.5.** So LangGraph knows the possible destinations, which also makes the drawn graph correct.

## 8.13 Chapter summary

- LangChain provides parts; LangGraph provides the process.
- State, nodes, edges, reducers, conditional edges.
- Bound loops, return updates, test routes.
- `code_graph.py` is broken today because its model was retired; the corrected router runs.

## 8.14 References

- https://docs.langchain.com/oss/python/langgraph/graph-api
- https://docs.langchain.com/oss/python/langchain/agents
- https://docs.langchain.com/oss/python/releases/langchain-v1

## 8.15 Verification report

| Item | Status |
|---|---|
| `06_langraph/graph.py`, `08_tool/graph.py` | **Executed and verified** (capped) |
| `06_langraph/code_graph.py` | **Executed: fails** with the deprecation error |
| `graphs.py`, all four parts | **Executed and verified** |
| LCEL snippet, component table, exercise solutions | **Reviewed but not executed** |
| Subgraphs, multi-agent, stream mode `messages`, alternatives | **Documentation-based or general knowledge; not executed** |

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [GenAI Cohort 2.0 course code](https://github.com/piyushgarg-dev/genai-cohort-2.0) by Piyush Garg, with corrections and additions.

</div>
