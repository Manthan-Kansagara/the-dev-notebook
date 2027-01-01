---
title: "Tool Calling and Agents from Scratch"
description: "Tool Calling and Agents from Scratch: a chapter of the Generative AI handbook."
head: [{"tag":"title","content":"Tool Calling and Agents from Scratch | Generative AI notes"},{"tag":"style","content":"html:root{--hue:290}"}]
sidebar: {"label":"7. Tool Calling and Agents from Scratch","order":8}
---

<nav class="doc-tabs" aria-label="Generative AI documents" data-pagefind-ignore><a href="/generative-ai/handbook/" aria-current="true">Handbook</a><a href="/generative-ai/interview/">Interview</a><a href="/generative-ai/visual/">Visual guide</a><a href="/generative-ai/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Generative_AI_Learning_Handbook.pdf">Handbook PDF</a></p>

*Part III: Agents, Memory and Tools starts with this chapter.*

## 7.1 Learning objectives

- Explain what a tool call really is.
- Build an agent loop without a framework.
- Define tools with strict schemas.
- Protect your system: validation, approval, limits.
- Decide when an agent is unnecessary.

## 7.2 Conceptual explanation

An LLM only produces text. It cannot check the weather or change a database. A **tool** is a function in **your** program. The model is told which tools exist, and replies with a **request** to call one. **Your code runs it** and sends the result back.

**Analogy:** a manager who cannot leave their desk. They write "please fetch the file"; an assistant fetches it and reports back.

An **agent** is a model in a loop: decide, act, observe, repeat, until the task is done.

|   | Plain LLM call | Workflow | Agent |
|---|---|---|---|
| Who decides the steps? | One step | Your code | The model |
| Predictability | High | High | Lower |
| Use for | Writing, classifying | Known processes | Open-ended tasks |

**Use the simplest one that works.** If the steps are always the same, write them in code.

## 7.3 Technical fundamentals

<div class="figure-wrap"><img class="figure" src="/img/generative-ai/handbook-15.webp" width="1129" height="624" loading="lazy" decoding="async" alt="Figure 7.1: The agent loop"></div>

*Figure 7.1: The agent loop*

### 7.3.1 Tool definitions

In the Responses API a tool has `type: "function"`, `name`, `description`, `parameters` (a JSON Schema) and `strict`. The description is a prompt: say what it does and when to use it. Definitions cost input tokens; keep the set small (OpenAI suggests fewer than 20 at the start of a turn).

### 7.3.2 The exchange

1. You send the question and tool definitions.
2. The model returns a `function_call` item with `name`, `arguments` (a JSON **string**) and `call_id`.
3. You run the function.
4. You send a `function_call_output` with the same `call_id`.
5. The model answers, or asks for another tool.

`tool_choice` can be `auto`, `required`, `none` or one specific function. A model may request several tools at once.

### 7.3.3 ReAct

**ReAct** (reason and act) is the pattern of alternating thought, action and observation. The course repository writes it by hand with JSON "steps". Native tool calling does the same more reliably.

## 7.4 Code walkthrough

### 7.4.1 04-agent/main.py [Repo] (Original, main parts)

[See the course code: 04-agent/main.py](https://github.com/piyushgarg-dev/genai-cohort-2.0/blob/main/04-agent/main.py)

The system prompt describes the tools and asks for one JSON object per step: `plan`, `action`, `observe`, `output`. The inner loop parses it; on `action` it calls the function and appends the observation.

**Executed** with "What is the weather in Patiala?", with shell commands **blocked** by my runner: it planned twice, called `get_weather`, and answered. 4 calls, 1,777 input and 115 output tokens. (On Python 3.11 one f-string was adjusted; your file needs 3.12.)

### Problems

| Problem | Consequence |
|---|---|
| `os.system` runs whatever the model writes | It can delete files or leak secrets. Injected text can cause this |
| `os.system` returns an exit code | The model never sees the output the prompt promises |
| `available_tools.get(name) != False` | Always true; an unknown name raises `KeyError` |
| No step limit | A confused model loops and spends money |
| Observation sent as a `user` message | Tool data looks like user instructions |
| `requests.get` without timeout | Can hang |
| City inserted into a URL unchecked | Unexpected requests |

Do not run this script with real shell access on a machine that matters.

### 7.4.2 08_tool/graph.py [Repo]

The same idea with LangGraph and `@tool` (Chapter 8). **Executed:** asked to add a todo, list todos and add 2 and 3, the model requested **three tools in one reply**: `add_todo`, `get_all_todos`, `add_two_number`, and reported all results. Note that tools requested together may run in parallel, so a "list" can race an "add". In this run the list did include the new item, but do not depend on it.

## 7.5 Practical examples

`safe_agent.py` (**Corrected**, a safer rewrite; executed).

### 7.5.1 Basic: tools and their descriptions

```python
# ---- 1. tools: ordinary functions
OPS = {ast.Add: operator.add, ast.Sub: operator.sub, ast.Mult: operator.mul, ast.Div: operator.truediv}

def calculate(expression: str) -> str:
    """Safe arithmetic: numbers and + - * / only. Never use eval()."""
    def walk(node):
        if isinstance(node, ast.Constant) and type(node.value) in (int, float):
            return node.value
        if isinstance(node, ast.BinOp) and type(node.op) in OPS:
            return OPS[type(node.op)](walk(node.left), walk(node.right))
        raise ValueError("only numbers and + - * / are allowed")

    if len(expression) > 100:
        raise ValueError("expression too long")
    return str(walk(ast.parse(expression, mode="eval").body))

def get_weather(city: str) -> str:
    """Stub data so that the example is repeatable and offline."""
    return {"patiala": "Clear, 18 C", "pune": "Cloudy, 22 C"}.get(city.lower(), "no data for that city")

TODOS: list[str] = []

def add_todo(task: str) -> str:
    TODOS.append(task)
    return f"added: {task}"

def delete_all_todos() -> str:
    count = len(TODOS)
    TODOS.clear()
    return f"deleted {count} todos"
```

```python
# ---- 2. descriptions the model sees
def tool(name, description, **params):
    return {"type": "function", "name": name, "description": description, "strict": True,
            "parameters": {"type": "object", "additionalProperties": False, "required": list(params),
                           "properties": {p: {"type": t} for p, t in params.items()}}}

SPECS = [
    tool("calculate", "Evaluate arithmetic such as (2+3)*4", expression="string"),
    tool("get_weather", "Current weather for a city", city="string"),
    tool("add_todo", "Add one task to the todo list", task="string"),
    tool("delete_all_todos", "Delete every task. Destructive."),
]
FUNCTIONS = {f.__name__: f for f in (calculate, get_weather, add_todo, delete_all_todos)}
NEEDS_APPROVAL = {"delete_all_todos"}
```

`calculate` parses the expression into a tree and allows only numbers and four operators. `eval()` would execute any Python.

### 7.5.2 Intermediate: run a call safely

```python
# ---- 3. run one tool call safely
def execute(name, arguments, approve):
    if name not in FUNCTIONS:
        return f"error: unknown tool {name}"
    try:
        args = json.loads(arguments or "{}")
        if name in NEEDS_APPROVAL and not approve(name, args):
            return "error: the user rejected this action"
        return FUNCTIONS[name](**args)
    except Exception as error:                  # report back, do not crash
        return f"error: {error}"
```

Unknown names, bad arguments and failures become **messages to the model**, not crashes. Approval is decided by your code, never by the model.

### 7.5.3 Production-oriented: the bounded loop

```python
# ---- 4. the loop
def run_agent(question, approve=lambda name, args: False, max_steps=5, client=None):
    client = client or OpenAI()
    items = [{"role": "user", "content": question}]
    for step in range(1, max_steps + 1):
        response = client.responses.create(
            model=MODEL, input=items, tools=SPECS, reasoning={"effort": "none"},
            max_output_tokens=300,
            instructions="Use tools when needed. Report tool errors honestly.")
        items += response.output
        calls = [o for o in response.output if o.type == "function_call"]
        if not calls:
            return response.output_text
        for call in calls:
            result = execute(call.name, call.arguments, approve)
            print(f"  step {step}: {call.name}({call.arguments}) -> {result}")
            items.append({"type": "function_call_output", "call_id": call.call_id, "output": result})
    return "Stopped: step limit reached."

if __name__ == "__main__":
    print(execute("calculate", '{"expression": "5/2*81"}', None))
    print(execute("calculate", '{"expression": "__import__(\'os\')"}', None))
    print(execute("run_command", '{"cmd": "dir"}', None))
    for question in [
        "What is the weather in Patiala, and what is 5/2 * 3*3*3*3?",
        "Add a todo to buy milk, then delete all my todos.",
    ]:
        print("\nUser:", question)
        print("Agent:", run_agent(question))
    print("todos left:", TODOS)
```

`items += response.output` keeps the model's requests (and reasoning items, which must be returned with reasoning models). The default `approve` rejects, which is the safe default.

### Real output

```text
202.5
error: only numbers and + - * / are allowed
error: unknown tool run_command

User: What is the weather in Patiala, and what is 5/2 * 3*3*3*3?
  step 1: get_weather({"city": "Patiala"}) -> Clear, 18 C
  step 1: calculate({"expression": "5/2 * 3*3*3*3"}) -> 202.5
Agent: Patiala: clear, 18°C. ... = 202.5

User: Add a todo to buy milk, then delete all my todos.
  step 1: add_todo({"task":"Buy milk"}) -> added: Buy milk
  step 2: delete_all_todos({}) -> error: the user rejected this action
Agent: Added "Buy milk." The request to delete all todos was rejected, so your todos were not deleted.
todos left: ['Buy milk']
```

(Weather values here are stub data.)

### 7.5.4 Testing without the API

```python
"""Tests for the agent's safety rules. No API calls. Run: python -m pytest or python this file."""
from types import SimpleNamespace as NS

import safe_agent as agent

def test_calculator_rejects_code():
    assert agent.execute("calculate", '{"expression": "__import__(\'os\')"}', None).startswith("error")

def test_unknown_tool():
    assert agent.execute("run_command", "{}", None) == "error: unknown tool run_command"

def test_destructive_tool_needs_approval():
    agent.TODOS[:] = ["a"]
    assert "rejected" in agent.execute("delete_all_todos", "{}", lambda n, a: False)
    assert agent.TODOS == ["a"]

def test_step_limit():
    call = NS(type="function_call", name="get_weather", arguments='{"city": "pune"}', call_id="1")
    fake = NS(responses=NS(create=lambda **kw: NS(output=[call], output_text="")))
    assert agent.run_agent("loop", max_steps=3, client=fake) == "Stopped: step limit reached."

if __name__ == "__main__":
    for name, test in list(globals().items()):
        if name.startswith("test_"):
            test()
            print("passed", name)
```

All four tests passed. A **fake client** that always asks for a tool proves the step limit works, at no cost.

## 7.6 Architecture and workflows

A production agent separates:

- **Planner** (the model), **executor** (your code), **policy** (who may run what), **state** (history, Chapter 9) and **audit log** (every call, arguments, result, approver).

**Planning:** simple agents decide step by step. For longer tasks, ask for a plan first, then execute and re-plan on failure.

**Single versus multi-agent:** several agents (for example researcher and writer) separate instructions and tools, but multiply calls, cost and failure points. Start with one agent; split when its tools or instructions conflict.

**Memory:** the `items` list is short-term memory. Long-term memory is Chapter 10.

## 7.7 Modern tools and alternatives

| Option | Use |
|---|---|
| Native tool calling (this chapter) | Full control, few dependencies |
| LangGraph | State, persistence, human approval (Chapters 8, 9) |
| LangChain `create_agent` | Ready-made tool loop with middleware |
| OpenAI Agents SDK | Provider's agent framework |
| MCP | Standard way to share tools (Chapter 11) |

## 7.8 Real-world industry use

A support agent looks up an order (read, automatic), proposes a refund (write, needs approval), and logs both.

- **Security:** least privilege; tools act with the **user's** permissions, not an admin key; sandbox any code execution in a container without secrets or network.
- **Reliability:** timeouts, retries for reads, **idempotency keys** for writes.
- **Cost:** steps × growing history; cap both.
- **Evaluation:** did it choose the right tool with the right arguments, and did it stop?

## 7.9 Common mistakes and best practices

| Mistake | Best practice |
|---|---|
| Generic shell or SQL tool | Narrow, specific tools |
| Trusting arguments | Validate types and permissions |
| Approval asked by the model in chat | Approval enforced in code |
| No maximum steps | Always |
| Hiding tool errors | Return them to the model |
| Too many tools | Few, well described |

## 7.10 Interview preparation

**Q7.1 · Interview (beginner):** When a model "calls a tool", who actually executes it?

Your application.

**Q7.2 · Interview (beginner):** What is an AI agent?

A model that chooses actions in a loop.

**Q7.3 · Interview (intermediate):** What is the `call_id` in a tool call used for?

Matching each result to its request.

**Q7.4 · Interview (intermediate):** Why should you validate tool arguments even when the schema is strict?

The schema checks shape, not permission or meaning.

**Q7.5 · Interview (advanced):** How do you prevent prompt injection from causing an agent to take actions?

Separate reading from acting, require approval for writes, restrict tools after reading untrusted content, log everything.

**Q7.6 · Interview (advanced):** How do you make retried tool actions safe?

Idempotency keys, so a repeated write has one effect.

**Q7.7 · Interview (scenario):** An agent keeps repeating the same tool call. What would you do?

Cap steps, detect repeats, and make the error message say what to change.

**Q7.8 · Interview (scenario):** An agent emailed the wrong customer. What safeguard was missing?

The send tool needed recipient checks and approval.

## 7.11 FAQs

**Q7.9 · FAQ:** Is every chatbot an agent?

No. Without actions and a loop, it is not.

**Q7.10 · FAQ:** Can a model call a function that I did not list?

It may invent a name; your code must reject it.

**Q7.11 · FAQ:** Do agents learn from experience?

Not by themselves; only what you store and send back.

## 7.12 Practice exercises

**P7.1 · Practice:** Add a `power` operator to the `calculate` tool, with a limit that prevents huge numbers.

**P7.2 · Practice:** Add a `list_todos` tool to the agent.

**P7.3 · Practice: Debugging:** the API says no output was found for a function call. What did your code forget to send?

**P7.4 · Practice: Code correction:** why is `result = eval(args["expression"])` dangerous, and what should replace it?

**P7.5 · Practice:** Add a repeat detector that stops the loop when the same tool call occurs twice.

### 7.12.1 Solutions (New, reviewed but not executed)

*Numbers below refer to the practice questions above: 3 means P7.3.*

```python
# 1: inside walk()
if isinstance(node, ast.BinOp) and isinstance(node.op, ast.Pow):
    base, exp = walk(node.left), walk(node.right)
    if abs(base) > 1000 or abs(exp) > 10:
        raise ValueError("number too large")
    return base ** exp

# 2
def list_todos() -> str:
    return ", ".join(TODOS) or "no todos"
# add tool("list_todos", "List all tasks") and the function to FUNCTIONS

# 5
seen = set()
key = (call.name, call.arguments)
if key in seen:
    return "Stopped: repeated tool call."
seen.add(key)
```

**P7.3.** A `function_call_output` with the matching `call_id`. **P7.4.** Use `calculate(args["expression"])`.

## 7.13 Chapter summary

- The model requests; your code decides and runs.
- Strict schemas, validation, approval, step limits, logging.
- Prefer a fixed workflow when steps are known.

## 7.14 References

- https://developers.openai.com/api/docs/guides/function-calling
- ReAct paper: https://arxiv.org/abs/2210.03629

## 7.15 Verification report

| Item | Status |
|---|---|
| `04-agent/main.py` | **Partially executed**: weather path only; shell blocked |
| `08_tool/graph.py` | **Executed and verified** (one question) |
| `safe_agent.py`, `test_safe_agent.py` | **Executed and verified** (4 tests passed) |
| Exercise solutions | **Reviewed but not executed** |
| Agent SDK, multi-agent guidance | **General knowledge; not executed** |

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [GenAI Cohort 2.0 course code](https://github.com/piyushgarg-dev/genai-cohort-2.0) by Piyush Garg, with corrections and additions.

</div>
