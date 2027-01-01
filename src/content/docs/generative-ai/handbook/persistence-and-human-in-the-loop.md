---
title: "Persistence and Human-in-the-Loop"
description: "Persistence and Human-in-the-Loop: a chapter of the Generative AI handbook."
head: [{"tag":"title","content":"Persistence and Human-in-the-Loop | Generative AI notes"},{"tag":"style","content":"html:root{--hue:290}"}]
sidebar: {"label":"9. Persistence and Human-in-the-Loop","order":10}
---

<nav class="doc-tabs" aria-label="Generative AI documents" data-pagefind-ignore><a href="/generative-ai/handbook/" aria-current="true">Handbook</a><a href="/generative-ai/interview/">Interview</a><a href="/generative-ai/visual/">Visual guide</a><a href="/generative-ai/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Generative_AI_Learning_Handbook.pdf">Handbook PDF</a></p>

## 9.1 Learning objectives

- Save a graph's state and continue it later.
- Understand threads and checkpoints.
- Pause for a person with `interrupt()` and resume with `Command`.
- Avoid the three classic interrupt bugs.
- Fix the problems in your `chat_graph` and `09_human_in_loop` code.

## 9.2 Conceptual explanation

A normal program forgets everything when it stops. **Persistence** means writing the state to storage, so a conversation or task can continue tomorrow, on another server, or after a crash.

**Analogy:** a video game save. A **checkpoint** is one save point. A **thread** is one save slot, holding all the save points of one conversation.

**Human-in-the-loop** (HITL) means the program stops and waits for a person before doing something risky: sending an email, refunding money, deleting data. Because the state is saved, waiting can take days and uses no running process.

| Term | Meaning |
|---|---|
| Checkpointer | The component that saves state after each step |
| `thread_id` | Key that selects a conversation |
| `user_id` | Who owns it. **[Board]** A user has many threads |
| Interrupt | A deliberate pause carrying a question |
| Resume | Continue the paused run with an answer |

## 9.3 Technical fundamentals

### 9.3.1 Checkpointers

```python
graph = builder.compile(checkpointer=checkpointer)
graph.invoke(input, {"configurable": {"thread_id": "1"}})
```

| Checkpointer | Storage | Use |
|---|---|---|
| `InMemorySaver` | RAM, lost on exit | Tests |
| `SqliteSaver` | One file | Local apps, this chapter |
| `PostgresSaver` | PostgreSQL (call `.setup()` once) | Common in production |
| `MongoDBSaver` | MongoDB | The course repository |

### 9.3.2 Reading state

- `graph.get_state(config)` returns a snapshot: `values`, `next` (which node runs next; empty when finished), `config`, `metadata`, `created_at`, `parent_config`, `tasks`.
- `graph.get_state_history(config)` returns all snapshots, newest first.
- Running again from an older snapshot's config **replays** from that point.

### 9.3.3 Interrupt and resume

```python
decision = interrupt({"action": "send_email"})           # inside a node or tool
graph.invoke(Command(resume={"approved": True}), config)  # later, same thread_id
```

By default, the pause appears in the result under `"__interrupt__"`. The resume value becomes the return value of `interrupt()`.

### 9.3.4 Rules you must follow

1. **The node restarts from its beginning** on resume. Code before `interrupt()` runs twice, so it must have no side effects, or be safe to repeat.
2. **Do not wrap** **`interrupt()`** **in a bare** **`try/except Exception`.** The pause works by raising a special exception.
3. **Keep interrupts in a fixed order.** Answers are matched by position.
4. Pass only JSON-serialisable values.

### 9.3.5 Checkpoints are not long-term memory

A checkpointer holds **one thread**. Facts that must be shared across threads go in a **store** or memory service (Chapter 10).

<div class="figure-wrap"><img class="figure" src="/img/generative-ai/handbook-18.webp" width="1129" height="624" loading="lazy" decoding="async" alt="Figure 9.1: Human approval flow"></div>

*Figure 9.1: Human approval flow*

## 9.4 Code walkthrough

### 9.4.1 chat_graph/graph.py [Repo] (Original)

[See the course code: chat_graph/graph.py](https://github.com/piyushgarg-dev/genai-cohort-2.0/blob/main/chat_graph/graph.py)

A one-node chat graph with a MongoDB checkpointer and a Langfuse tracing handler. Each run with `thread_id` "1" loads the earlier messages, so it remembers the conversation.

| Finding | Effect |
|---|---|
| `callbacks` is inside `configurable` | **The handler is never called, so nothing is traced.** Checked: 0 calls there, 2 calls at the top level |
| `gpt-4.1` | Shut down on 14 January 2027 |
| Password written in the code | Put it in `.env` |
| `print(result)` | Prints the whole state, not the answer |
| No `load_dotenv()` | The keys must already be in the environment |

**Corrected** (reviewed, not executed, needs MongoDB):

```python
load_dotenv()
config = {"configurable": {"thread_id": thread_id}, "callbacks": [CallbackHandler()]}
with MongoDBSaver.from_conn_string(os.environ["MONGO_URI"]) as saver:
    result = builder.compile(checkpointer=saver).invoke(
        {"messages": [{"role": "user", "content": query}]}, config)
    print(result["messages"][-1].content)
```

### 9.4.2 09_human_in_loop/graph.py [Repo] (Original)

[See the course code: 09_human_in_loop/graph.py](https://github.com/piyushgarg-dev/genai-cohort-2.0/blob/main/09_human_in_loop/graph.py)

The tool pauses the graph and returns whatever the human sends in `data`. `user_chat()` is the customer side and `admin_call()` is the support side:

[See the course code: 09_human_in_loop/graph.py](https://github.com/piyushgarg-dev/genai-cohort-2.0/blob/main/09_human_in_loop/graph.py)

| Finding | Effect |
|---|---|
| Reads `additional_kwargs["tool_calls"]` | **Empty in current LangChain**, so the admin sees `None` as the query. Use `last_message.tool_calls`. Checked |
| Only `user_chat()` is called | `admin_call()` never runs unless you edit the file |
| No pause detection in `user_chat()` | The user is not told that a person is needed |
| Both `tools_condition` and `add_edge("chatbot", END)` | The extra edge is unnecessary |
| Fixed `thread_id` "21" | Every user shares one conversation |

**Corrected** `admin_call` core (reviewed, not executed against MongoDB):

```python
state = graph.get_state(config)
if not state.next:
    print("Nothing is waiting.")
    return
call = state.values["messages"][-1].tool_calls[0]
print("User has a query:", call["args"]["query"])
graph.invoke(Command(resume={"data": input("> ")}), config)
```

## 9.5 Practical examples

`approval.py` (**New, executed**). It uses SQLite instead of MongoDB and a scripted model instead of an LLM, so it is free and gives the same result every time.

### 9.5.1 Basic: a tool that waits for approval

```python
# ---- 1. a tool that waits for a person
@tool
def send_email(to: str, body: str) -> str:
    """Send an email. A person must approve it first."""
    decision = interrupt({"action": "send_email", "to": to, "body": body})   # pause here
    if not decision.get("approved"):
        return f"Not sent. Reviewer said: {decision.get('reason', 'no reason')}"
    SENT.append((to, body))
    return f"Sent to {to}"

def fake_model(state):
    """Scripted model: ask to send once, then report the tool result."""
    last = state["messages"][-1]
    if last.type == "tool":
        return {"messages": [AIMessage(content=last.content)]}
    call = {"name": "send_email", "args": {"to": "asha@example.com", "body": "Refund approved"}, "id": "c1"}
    return {"messages": [AIMessage(content="", tool_calls=[call])]}
```

### 9.5.2 Intermediate: build with a checkpointer

```python
# ---- 2. build with a checkpointer
def build(checkpointer):
    g = StateGraph(MessagesState)
    g.add_node("chatbot", fake_model)
    g.add_node("tools", ToolNode([send_email]))
    g.add_edge(START, "chatbot")
    g.add_conditional_edges("chatbot", tools_condition)
    g.add_edge("tools", "chatbot")
    return g.compile(checkpointer=checkpointer)

def open_graph():
    DB.parent.mkdir(exist_ok=True)
    connection = sqlite3.connect(DB, check_same_thread=False)
    return build(SqliteSaver(connection)), connection
```

### 9.5.3 Production-oriented: separate request and decision

```python
# ---- 3. request, pause, review, resume
def request(thread_id):
    graph, connection = open_graph()
    result = graph.invoke({"messages": [{"role": "user", "content": "Email Asha"}]},
                          {"configurable": {"thread_id": thread_id}})
    pending = [i.value for i in result["__interrupt__"]]
    connection.close()                               # the process could stop here
    return pending

def decide(thread_id, approved, reason=""):
    graph, connection = open_graph()                 # a later, separate request
    config = {"configurable": {"thread_id": thread_id}}
    waiting = graph.get_state(config)
    if not waiting.next:
        connection.close()
        raise ValueError("nothing is waiting on this thread")
    result = graph.invoke(Command(resume={"approved": approved, "reason": reason}), config)
    history = [(s.metadata["step"], s.next) for s in graph.get_state_history(config)]
    connection.close()
    return result["messages"][-1].content, history

if __name__ == "__main__":
    DB.unlink(missing_ok=True)
    print("waiting:", request("ticket-1"))
    print("sent so far:", SENT)
    answer, history = decide("ticket-1", approved=True)
    print("after approval:", answer, "| sent:", len(SENT))
    print("checkpoints (newest first):", history)
    request("ticket-2")
    print("after rejection:", decide("ticket-2", approved=False, reason="wrong amount")[0], "| sent:", len(SENT))
    try:
        decide("ticket-1", approved=True)
    except ValueError as error:
        print("second approval:", error)
```

Each function opens the database again, as two different web requests would. **Real output:**

```text
waiting: [{'action': 'send_email', 'to': 'asha@example.com', 'body': 'Refund approved'}]
sent so far: []
after approval: Sent to asha@example.com | sent: 1
checkpoints (newest first): [(3, ()), (2, ('chatbot',)), (1, ('tools',)), (0, ('chatbot',)), (-1, ('__start__',))]
after rejection: Not sent. Reviewer said: wrong amount | sent: 1
second approval: nothing is waiting on this thread
```

The last line matters: approving twice must not send twice.

## 9.6 Architecture and workflows

A real approval system has four parts: the agent API, a checkpoint database, an **approvals table** (who must decide, what, by when), and a review screen.

1. The agent hits an interrupt. Your API stores an approval record and tells the user it is pending.
2. A reviewer opens the screen and sees the exact action and arguments.
3. The API checks the reviewer's permission, then resumes the thread.
4. The decision, reviewer and time are written to an audit log.

Add an expiry: an unanswered request should end as rejected.

## 9.7 Modern tools and alternatives

| Option | Good for |
|---|---|
| LangGraph interrupts | Agent pauses with full state |
| Temporal | Long business workflows with timers and retries |
| A status column and a queue | Simple approve/reject without an agent framework |
| MCP elicitation | A tool server asking the user for input (Chapter 11) |

## 9.8 Real-world industry use

A support agent drafts refunds. Refunds under a small limit are automatic; larger ones wait for a team lead.

- **Security:** check that the caller may read this `thread_id`. Guessable IDs expose other people's chats.
- **Privacy:** checkpoints store every message. Set retention and support deletion.
- **Cost:** history grows with each turn; trim or summarise it (Chapter 10).
- **Deployment:** use a shared database so any server can resume a thread. Plan for state written by an older version of your graph.
- **Testing:** test approve, reject, double approve and expiry, using a fake model.

## 9.9 Common mistakes and best practices

| Mistake | Best practice |
|---|---|
| Sending the email before `interrupt()` | Act only after the decision |
| `InMemorySaver` in production | A database checkpointer |
| One `thread_id` for everyone | One per conversation, linked to its owner |
| Trusting the reviewer's screen text | Show the real tool arguments |
| Catching every exception around tools | Catch specific errors |

## 9.10 Interview preparation

**Q9.1 · Interview (beginner):** What is a checkpoint in LangGraph?

A saved copy of graph state at one step.

**Q9.2 · Interview (beginner):** What is a `thread_id`?

The key that groups checkpoints into one conversation.

**Q9.3 · Interview (intermediate):** How does resuming an interrupted graph work?

The saved state is loaded, the interrupted node runs again, and `interrupt()` returns the resume value.

**Q9.4 · Follow-up (intermediate):** Why must side effects be placed after `interrupt()`?

The node re-runs from the start.

**Q9.5 · Interview (advanced):** How do you stop an approved action from being executed twice?

Check that the thread is still waiting, use an idempotency key for the action, and lock the decision in your database.

**Q9.6 · Follow-up (advanced):** What happens if two reviewers approve the same request at the same moment?

A conditional database update so only one decision wins.

**Q9.7 · Interview (scenario):** After a deployment, old paused threads fail to resume. Why, and what do you do?

The graph changed: renamed nodes or reordered interrupts. Keep names stable, version the graph, and drain or migrate pending threads.

## 9.11 FAQs

**Q9.8 · FAQ:** Does `interrupt()` keep a process waiting while a person decides?

No. The run ends; the state is stored.

**Q9.9 · FAQ:** Can I edit a tool's arguments before approving it?

Yes. Return the edited values in the resume data and validate them again.

**Q9.10 · FAQ:** Are static breakpoints (`interrupt_before`) the same as `interrupt()`?

They are mainly for debugging; use `interrupt()` for human approval.

## 9.12 Practice exercises

**P9.1 · Practice:** Let the reviewer change the email body before approving it.

**P9.2 · Practice:** Automatically reject approval requests that are older than one hour.

**P9.3 · Practice: Debugging:** an audit line written at the top of a tool that calls `interrupt()` appears twice. Why?

**P9.4 · Practice: Code correction:** what is wrong with `try: x = interrupt(q)` followed by `except Exception: x = "no"`?

**P9.5 · Practice:** Design the database fields for an approvals table.

### 9.12.1 Solutions (New, reviewed but not executed)

*Numbers below refer to the practice questions above: 3 means P9.3.*

```python
# 1: inside send_email
body = decision.get("body", body)
# 2: the reviewing API
if time.time() - requested_at > 3600:
    graph.invoke(Command(resume={"approved": False, "reason": "expired"}), config)
# 4: remove the try/except, or catch only the specific errors of your own code
x = interrupt(q)
```

**P9.3.** The node runs again on resume; move the line after `interrupt()`. **P9.5.** id, thread_id, user_id, action, arguments, status, requested_at, expires_at, decided_by, decided_at, reason.

## 9.13 Chapter summary

- A checkpointer saves state per thread.
- `interrupt()` pauses; `Command(resume=...)` continues.
- The node restarts on resume, so make early code safe.
- The course repository has two real bugs: tracing callbacks in the wrong place, and the admin reading tool calls from the wrong field.

## 9.14 References

- https://docs.langchain.com/oss/python/langgraph/persistence
- https://docs.langchain.com/oss/python/langgraph/interrupts
- https://docs.langchain.com/oss/python/langgraph/checkpointers
- https://developers.openai.com/api/docs/deprecations

## 9.15 Verification report

| Item | Status |
|---|---|
| `approval.py` (SQLite, scripted model) | **Executed and verified** |
| Callback placement and `additional_kwargs` findings | **Executed and verified** with fake models |
| `chat_graph` and `09_human_in_loop` as scripts | **Environment-dependent; not executed** (need MongoDB; Docker was not running) |
| Corrected snippets, exercise solutions | **Reviewed but not executed** |
| Postgres, Temporal | **Documentation-based** or general knowledge |

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [GenAI Cohort 2.0 course code](https://github.com/piyushgarg-dev/genai-cohort-2.0) by Piyush Garg, with corrections and additions.

</div>
