---
title: "Model Context Protocol (MCP)"
description: "Model Context Protocol (MCP): a chapter of the Generative AI handbook."
head: [{"tag":"title","content":"Model Context Protocol (MCP) | Generative AI notes"},{"tag":"style","content":"html:root{--hue:290}"}]
sidebar: {"label":"11. Model Context Protocol (MCP)","order":12}
---

<nav class="doc-tabs" aria-label="Generative AI documents" data-pagefind-ignore><a href="/generative-ai/handbook/" aria-current="true">Handbook</a><a href="/generative-ai/interview/">Interview</a><a href="/generative-ai/visual/">Visual guide</a><a href="/generative-ai/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Generative_AI_Learning_Handbook.pdf">Handbook PDF</a></p>

## 11.1 Learning objectives

- Explain what problem MCP solves.
- Name the parts: host, client, server, and tools, resources, prompts.
- Choose a transport.
- Build a server and client, and give a model MCP tools.
- Know what changed in the 2026-07-28 specification.
- Secure an MCP setup.

## 11.2 Conceptual explanation

Without a standard, every app writes its own connector for every service. With 5 apps and 8 services that is up to 40 connectors. **MCP** is an open protocol: each service is wrapped **once** as a server, and any MCP-capable app can use it.

**Analogy:** USB. Devices and computers agree on one plug.

| Part | Role |
|---|---|
| Host | The app the user uses (IDE, chat app). It controls the model and permissions |
| Client | The connection inside the host, one per server |
| Server | A program offering capabilities |

| Server offers | Meaning | Who usually triggers it |
|---|---|---|
| Tool | An action or function | The model |
| Resource | Data to read, identified by a URI | The application |
| Prompt | A reusable prompt template | The user |

MCP does not replace tool calling. It standardises **where the tools come from**; the model still asks and your host still runs.

## 11.3 Technical fundamentals

Messages are **JSON-RPC 2.0**: a request has `method`, `params` and `id`; a reply has `result` or `error`. A **notification** has no `id` and gets no reply.

### 11.3.1 Transports

| Transport | How | Use |
|---|---|---|
| stdio | Host starts the server as a child process; one JSON message per line | Local tools. Your `mcp.js` |
| Streamable HTTP | Each message is a POST to one endpoint; the reply is JSON or an event stream | Remote, shared servers |
| HTTP+SSE | Older two-endpoint design | Deprecated. **[Board]** lists SSE; do not start new work on it |

With stdio, **stdout carries the protocol**. Log to stderr, never `print()`.

### 11.3.2 What changed in the 2026-07-28 specification [Added]

- The `initialize` handshake and protocol **sessions were removed**. Each request carries its protocol version and client capabilities.
- Servers must implement `server/discover`.
- Over HTTP, `MCP-Protocol-Version` and `Mcp-Method` headers are required (plus `Mcp-Name` for some methods).
- Server-initiated requests were replaced: a result can say `input_required`, and the client retries with the answers.
- Long-running **tasks** moved to an extension.
- **Roots, sampling and logging are deprecated.**

Older servers still exist, so clients negotiate. In the run below, the same client spoke `2026-07-28` to the new Python server and `2025-06-18` to your JavaScript server.

<div class="figure-wrap"><img class="figure" src="/img/generative-ai/handbook-20.webp" width="1129" height="624" loading="lazy" decoding="async" alt="Figure 11.1: MCP parts"></div>

*Figure 11.1: MCP parts*

## 11.4 Code walkthrough

### 11.4.1 mcp.js [Repo] (Original)

[See the course code: mcp.js](https://github.com/piyushgarg-dev/genai-cohort-2.0/blob/main/mcp.js)

| Lines | Purpose |
|---|---|
| `new McpServer(...)` | Name and version announced to clients |
| `registerTool` | Tool name, description and a zod input schema |
| Handler | Returns a list of content blocks |
| `StdioServerTransport` | Talk over stdin and stdout |

It is a correct minimal server. `package.json` allows SDK `^1.13.1`; the 1.x line has newer releases and a version 2 SDK also exists, so plan an upgrade and pin versions. An earlier run confirmed initialise, list tools and `2 + 3 = 5`. There are no `node_modules` in your folder, so run `npm install` first.

### 11.4.2 Python server on a side branch [Repo history]

The branch `origin/cursor/create-mcp-server-with-addition-tool-3efd` in `genai-cohort-2.0` contains a hand-written Python server. Running it showed two protocol errors: it **replies to notifications**, and it puts errors **inside** **`result`** instead of the JSON-RPC `error` field. Use an SDK instead of writing the protocol yourself.

## 11.5 Practical examples

All in my `mcp` practice folder (**New, executed**). Python `mcp` 2.4.1, whose main classes are `MCPServer` and `Client` (tutorials using `FastMCP` are for 1.x).

### 11.5.1 Basic: a server

```python
"""Chapter 11: an MCP server with a tool, a resource and a prompt (Python SDK 2.x)."""
from mcp.server import MCPServer

server = MCPServer("handbook-server", version="1.0.0", log_level="ERROR")
NOTES = {"refunds": "Refunds are allowed within 7 days.", "hours": "Support is open 9 to 5."}

@server.tool()
def add_numbers(a: float, b: float) -> float:
    """Add two numbers."""
    return a + b

@server.tool()
def search_notes(word: str) -> list[str]:
    """Find company notes that contain a word."""
    if not 2 <= len(word) <= 40:
        raise ValueError("word must be 2 to 40 characters")
    return [text for text in NOTES.values() if word.lower() in text.lower()]

@server.resource("notes://{name}")
def read_note(name: str) -> str:
    """One company note."""
    return NOTES.get(name, "not found")

@server.prompt()
def summarise(text: str) -> str:
    """Prompt template for a short summary."""
    return f"Summarise in one sentence:\n{text}"

if __name__ == "__main__":
    server.run("stdio")        # stdout carries the protocol: never print() to it
```

### 11.5.2 Intermediate: discover and call

```python
# ---- 1. discover and call
async def explore():
    async with Client(stdio_client(PYTHON_SERVER)) as client:
        print("protocol:", client.protocol_version, "| server:", client.server_info.name)
        print("tools:", [t.name for t in (await client.list_tools()).tools])
        print("add:", text_of(await client.call_tool("add_numbers", {"a": 2, "b": 3})))
        bad = await client.call_tool("search_notes", {"word": "x"})
        print("bad input -> is_error:", bad.is_error, "|", text_of(bad)[:80])
        note = await client.read_resource("notes://refunds")
        print("resource:", note.contents[0].text)
        prompt = await client.get_prompt("summarise", {"text": "MCP connects apps to tools."})
        print("prompt:", prompt.messages[0].content.text.replace("\n", " "))
```

```python
# ---- 2. talk to the repository's JavaScript server
async def repo_server():
    async with Client(stdio_client(NODE_SERVER)) as client:
        print("protocol:", client.protocol_version, "| server:", client.server_info.name)
        print("result:", text_of(await client.call_tool("addTwoNumbers", {"a": 20, "b": 22})))
```

```text
protocol: 2026-07-28 | server: handbook-server
tools: ['add_numbers', 'search_notes']
add: 5.0
bad input -> is_error: True | Error executing tool search_notes
resource: Refunds are allowed within 7 days.
prompt: Summarise in one sentence: MCP connects apps to tools.
protocol: 2025-06-18 | server: chaicode-server
result: 42
```

A bad input returns a normal result marked `is_error`. The server prints the full traceback to **stderr**, but the client gets only a short message, so internal details do not leak.

### 11.5.3 Production-oriented: a model using MCP tools

```python
# ---- 3. let a model use MCP tools
ALLOWED = {"add_numbers", "search_notes"}      # the host decides what the model may use

async def agent(question, max_steps=4):
    llm = OpenAI()
    async with Client(stdio_client(PYTHON_SERVER)) as client:
        tools = [{"type": "function", "name": t.name, "description": t.description,
                  "parameters": t.input_schema, "strict": False}
                 for t in (await client.list_tools()).tools if t.name in ALLOWED]
        items = [{"role": "user", "content": question}]
        for _ in range(max_steps):
            response = llm.responses.create(
                model=os.getenv("LLM_MODEL", "gpt-6-luna"), input=items, tools=tools,
                reasoning={"effort": "none"}, max_output_tokens=200)
            items += response.output
            calls = [o for o in response.output if o.type == "function_call"]
            if not calls:
                return response.output_text
            for call in calls:
                if call.name not in ALLOWED:
                    output = "error: tool not allowed"
                else:
                    output = text_of(await client.call_tool(call.name, json.loads(call.arguments)))
                print(f"  {call.name}({call.arguments}) -> {output}")
                items.append({"type": "function_call_output", "call_id": call.call_id, "output": output})
        return "Stopped: step limit reached."

async def main():
    print("--- 1"); await explore()
    print("--- 2"); await repo_server()
    print("--- 3"); print(await agent("What is the refund period according to our notes?"))

if __name__ == "__main__":
    asyncio.run(main())
```

```text
  search_notes({"word":"refund"}) -> Refunds are allowed within 7 days.
According to the notes, refunds are allowed within 7 days.
```

The host keeps an **allow list** and a **step limit**. A server offering a new tool does not get it used automatically.

**Note from the re-run (Appendix A):** this time the model searched for "refund period", got no result and said it could not find a note. The tool matches the exact phrase only, so the output above is not guaranteed. A real tool should match individual words or use embeddings, and its description should say what input works.

## 11.6 Architecture and workflows

```text
local:  IDE --stdio--> server process --> your files
remote: app --HTTPS--> load balancer --> MCP server (any instance) --> APIs, database
```

Without protocol sessions, any instance can serve any request, so remote servers scale like ordinary web APIs. State that must survive belongs in a database, referenced by an ID passed as a tool argument.

**[Board]** The course board mentions tool sharing and Cursor. An IDE is configured with entries like:

```json
{"mcpServers": {"handbook": {"command": "python", "args": ["mcp_server.py"]}}}
```

## 11.7 Modern tools and alternatives

| Option | When |
|---|---|
| Plain function calling | Tools used by one app only |
| OpenAPI plus a gateway | You already have REST APIs |
| MCP | Tools shared across apps, IDEs and teams |
| Official SDKs (Python, TypeScript) | Building servers |
| MCP Inspector | Testing a server by hand |

## 11.8 Real-world industry use

A company publishes a ticket-system MCP server used by its IDE assistants and support bot.

### Security checklist

- An MCP server is code running with your permissions. Install only ones you trust and pin versions.
- **Tool descriptions and results are untrusted text** and can carry prompt injection.
- Give each server the smallest credentials it needs.
- Ask the user before actions that change or send data.
- HTTP servers: authenticate, validate the `Origin` header, and bind local ones to `127.0.0.1`.
- Validate every argument on the server, as `search_notes` does.
- Log each call with user, tool, arguments and result status.

**Monitoring:** latency and errors per tool. **Testing:** connect a client in tests, as in this chapter.

## 11.9 Common mistakes and best practices

| Mistake | Best practice |
|---|---|
| `print()` in a stdio server | Log to stderr |
| Dozens of vague tools | Few tools with clear descriptions |
| One generic `run_sql` or shell tool | Narrow, specific tools |
| Trusting a server's description | Review it; keep an allow list |
| Unpinned `npx` or `pip` installs | Pin and review |

## 11.10 Interview preparation

**Q11.1 · Interview (beginner):** What is the Model Context Protocol (MCP)?

A standard protocol for connecting AI apps to tools and data.

**Q11.2 · Interview (intermediate):** What is the difference between MCP tools, resources and prompts?

Actions, readable data, templates.

**Q11.3 · Interview (intermediate):** What is the difference between the stdio and Streamable HTTP transports?

Local child process versus networked service.

**Q11.4 · Interview (advanced):** What changed when MCP became stateless?

No handshake or session ID; each request is self-describing, which simplifies load balancing.

**Q11.5 · Interview (advanced):** What are the main security risks of MCP?

Malicious or compromised servers, injection through descriptions and results, over-broad credentials.

**Q11.6 · Interview (scenario):** A new third-party MCP server is added and the assistant starts sending files out. What do you do?

Disconnect it, rotate credentials, review logs, inspect tool descriptions, and require approval for outbound actions.

## 11.11 FAQs

**Q11.7 · FAQ:** Does MCP need a particular model?

No. Any model with tool calling can be used by the host.

**Q11.8 · FAQ:** Is MCP an agent framework?

No, it is only the connection standard.

**Q11.9 · FAQ:** Can one application use many MCP servers?

Yes, one client each. Watch for tool name clashes and token cost of many descriptions.

## 11.12 Practice exercises

**P11.1 · Practice:** Add a `multiply` tool to the MCP server and call it.

**P11.2 · Practice:** Add `addTwoNumbers` to an allow list and connect your JavaScript MCP server to the agent.

**P11.3 · Practice: Debugging:** the MCP client cannot parse messages after you added a `print` to a stdio server. Why?

**P11.4 · Practice: Code correction:** how would you make a tool `read_file(path)` safe when it currently opens any path?

**P11.5 · Practice:** When would you choose plain function calling instead of MCP?

### 11.12.1 Solutions (New, reviewed but not executed)

*Numbers below refer to the practice questions above: 3 means P11.3.*

```python
# 1
@server.tool()
def multiply(a: float, b: float) -> float:
    """Multiply two numbers."""
    return a * b

# 4
ROOT = Path("notes").resolve()
path = (ROOT / name).resolve()
if not path.is_relative_to(ROOT):
    raise ValueError("not allowed")
```

**P11.2.** Use `NODE_SERVER` in `agent` and set `ALLOWED = {"addTwoNumbers"}`. **P11.3.** It wrote non-protocol text to stdout. **P11.5.** One application owns the tools and nobody else needs them.

## 11.13 Chapter summary

- MCP standardises how apps reach tools, resources and prompts.
- stdio for local, Streamable HTTP for remote.
- The 2026-07-28 spec is stateless; older servers still interoperate through negotiation.
- Treat servers as third-party code and their text as untrusted.

## 11.14 References

- https://modelcontextprotocol.io/specification/2026-07-28/changelog
- https://modelcontextprotocol.io/specification/2026-07-28/basic/transports
- https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http

## 11.15 Verification report

| Item | Status |
|---|---|
| `mcp_server.py`, `mcp_client.py` (all three parts) | **Executed and verified** (stdio) |
| `mcp.js` | **Executed and verified** with a copy that has installed dependencies |
| Streamable HTTP, IDE configuration, MCP Inspector | **Documentation-based or general knowledge; not executed** |
| Exercise solutions | **Reviewed but not executed** |

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [GenAI Cohort 2.0 course code](https://github.com/piyushgarg-dev/genai-cohort-2.0) by Piyush Garg, with corrections and additions.

</div>
