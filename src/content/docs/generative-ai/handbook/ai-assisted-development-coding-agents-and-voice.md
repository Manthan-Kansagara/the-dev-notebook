---
title: "AI-Assisted Development, Coding Agents and Voice"
description: "AI-Assisted Development, Coding Agents and Voice: a chapter of the Generative AI handbook."
head: [{"tag":"title","content":"AI-Assisted Development, Coding Agents and Voice | Generative AI notes"},{"tag":"style","content":"html:root{--hue:290}"}]
sidebar: {"label":"14. AI-Assisted Development, Coding Agents and Voice","order":15}
---

<nav class="doc-tabs" aria-label="Generative AI documents" data-pagefind-ignore><a href="/generative-ai/handbook/" aria-current="true">Handbook</a><a href="/generative-ai/interview/">Interview</a><a href="/generative-ai/visual/">Visual guide</a><a href="/generative-ai/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Python</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Generative_AI_Learning_Handbook.pdf">Handbook PDF</a></p>

## 14.1 Learning objectives

- Work with a coding assistant without losing control of quality.
- Build a small coding agent that cannot escape its folder.
- Understand the two voice agent designs.
- Migrate your voice code off retiring models.
- Find the bugs in `vibe_coder`.

## 14.2 Conceptual explanation

A **coding agent** is an agent (Chapter 7) whose tools read files, edit files and run commands. "Vibe coding" means accepting generated code without reading it. It is fine for a throwaway demo and risky for anything real.

**Analogy:** a fast junior developer. Give a clear task, check the work, and do not hand over production passwords.

A **voice agent [Board]** lets users talk instead of type:

| Design | How | Trade-off |
|---|---|---|
| Chained | Speech to text, then LLM, then text to speech | Easy to inspect and control; more delay |
| Speech-to-speech | One realtime model hears and speaks | Faster, more natural; harder to inspect |

## 14.3 Technical fundamentals

### 14.3.1 A reliable coding workflow

<div class="figure-wrap"><img class="figure" src="/img/generative-ai/handbook-23.webp" width="1129" height="624" loading="lazy" decoding="async" alt="Figure 14.1: Coding workflow"></div>

*Figure 14.1: Coding workflow*

1. Ask it to **explore** and explain before changing anything.
2. Agree a **plan** for larger changes.
3. Give a **check that passes or fails**: tests, type check, linter.
4. Review the diff. You own the code.

Project instruction files (such as `CLAUDE.md` or `AGENTS.md`) should be short and contain only what cannot be discovered from the code: test commands, traps, decisions. Rules that must never be broken belong in permissions or hooks, not only in text.

### 14.3.2 Voice basics

<div class="figure-wrap"><img class="figure" src="/img/generative-ai/handbook-24.webp" width="1129" height="624" loading="lazy" decoding="async" alt="Figure 14.2: Chained voice pipeline"></div>

*Figure 14.2: Chained voice pipeline*

- **STT** (speech to text) and **TTS** (text to speech).
- **VAD** (voice activity detection) decides when you stopped speaking.
- **Latency** adds up across stages; stream each stage to reduce waiting.

**Model changes [Added]:** `tts-1` and `gpt-4o-mini-tts` shut down on **6 January 2027**. The documentation says to move to `gpt-realtime-2.1-mini` through the Realtime API; that model does not work on the old speech endpoint. `whisper-1` and the `gpt-4o` transcription models shut down on 26 February 2027; `gpt-transcribe` is recommended.

## 14.4 Code walkthrough

### 14.4.1 vibe_coder/app/graph.py [Repo] (Original)

[See the course code: vibe_coder/app/graph.py](https://github.com/piyushgarg-dev/genai-cohort-2.0/blob/main/vibe_coder/app/graph.py)

The rest is the tool loop from Chapter 8 with a system prompt asking it to keep files in `chat_gpt/`.

| Finding | Effect |
|---|---|
| `os.system` runs any command the model writes | **Full control of your computer**, including through injected text |
| `os.system` returns the **exit code**, not the output | The model sees `0`, not the file listing, so "re-check your files" cannot work. Checked |
| Folder rule is only in the prompt | Not enforced |
| `from langchain.schema import SystemMessage` | Fails on LangChain 1.x; use `langchain.messages` |
| `graph.stream` with no step limit of your own | Cost can run up |

### 14.4.2 vibe_coder/app/main.py [Repo] (Original)

[See the course code: vibe_coder/app/main.py](https://github.com/piyushgarg-dev/genai-cohort-2.0/blob/main/vibe_coder/app/main.py)

| Finding | Effect |
|---|---|
| `main()` is commented out; only a fixed greeting is spoken | The voice assistant does not run as written |
| Every streamed message is appended as `"assistant"` | The first event is **your own message**, so your words are stored as the assistant's. Checked with a stand-in graph |
| `recognize_google` without error handling | Silence or noise raises an exception and ends the loop |
| `tts-1` | Shuts down 6 January 2027 |

**Corrected** loop (**reviewed, not executed**):

```python
result = graph.invoke({"messages": messages + [{"role": "user", "content": stt}]},
                      {"recursion_limit": 10})
messages = result["messages"]          # the graph already returns correct roles
reply = messages[-1].content
```

### 14.4.3 vibe_coder/chat_gpt [Repo, generated output]

A to-do page the agent produced. `todo.js` builds the item with `innerHTML` and the typed text, so typing `<img src=x onerror=alert(1)>` would run script. **Corrected** (reviewed, not executed in a browser):

```js
const span = document.createElement("span");
span.textContent = task;                 // text is never parsed as HTML
const button = document.createElement("button");
button.className = "delete-btn";
button.textContent = "✕";
li.append(span, " ", button);
```

This is why generated code needs review.

## 14.5 Practical examples

### 14.5.1 Basic and intermediate: a sandboxed file agent

`safe_coder.py` (**New, executed**).

```python
# ---- 1. a sandbox folder
class Workspace:
    def __init__(self, root):
        self.root = Path(root).resolve()

    def _path(self, name):
        path = (self.root / name).resolve()
        if not path.is_relative_to(self.root):
            raise ValueError("path is outside the workspace")
        return path

    def write_file(self, name, content):
        if len(content.encode()) > MAX_BYTES:
            raise ValueError("file too large")
        path = self._path(name)
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(content, encoding="utf-8")
        return f"wrote {name}"

    def read_file(self, name):
        return self._path(name).read_text(encoding="utf-8")[:MAX_BYTES]

    def list_files(self):
        return "\n".join(str(p.relative_to(self.root)) for p in self.root.rglob("*") if p.is_file())
```

```python
# ---- 2. the agent loop
def spec(name, *params):
    return {"type": "function", "name": name, "description": name.replace("_", " "), "strict": True,
            "parameters": {"type": "object", "additionalProperties": False, "required": list(params),
                           "properties": {p: {"type": "string"} for p in params}}}

SPECS = [spec("write_file", "name", "content"), spec("read_file", "name"), spec("list_files")]

def run(task, workspace, max_steps=6):
    client, items = OpenAI(), [{"role": "user", "content": task}]
    tools = {"write_file": workspace.write_file, "read_file": workspace.read_file,
             "list_files": workspace.list_files}
    for _ in range(max_steps):
        r = client.responses.create(
            model=os.getenv("LLM_MODEL", "gpt-6-luna"), input=items, tools=SPECS,
            reasoning={"effort": "none"}, max_output_tokens=800,
            instructions="You write small programs using the file tools. Keep files short.")
        items += r.output
        calls = [o for o in r.output if o.type == "function_call"]
        if not calls:
            return r.output_text
        for call in calls:
            try:
                out = tools[call.name](**json.loads(call.arguments))
            except Exception as error:
                out = f"error: {error}"
            print(f"  {call.name} -> {str(out)[:60]!r}")
            items.append({"type": "function_call_output", "call_id": call.call_id, "output": out})
    return "Stopped: step limit reached."

if __name__ == "__main__":
    with tempfile.TemporaryDirectory() as folder:
        space = Workspace(folder)
        for bad in ("../outside.txt", "C:/Windows/win.ini"):
            try:
                space.write_file(bad, "x")
            except ValueError as error:
                print("blocked", bad, "->", error)
        print(run("Create calc.py with a function add(a, b), then read it back.", space))
        print("files:", space.list_files())
        code = space.read_file("calc.py")
        scope = {}
        print("syntax ok:", bool(compile(code, "calc.py", "exec")))
```

```text
blocked ../outside.txt -> path is outside the workspace
blocked C:/Windows/win.ini -> path is outside the workspace
  write_file -> 'wrote calc.py'
  read_file -> 'def add(a, b):\n    return a + b\n'
files: calc.py
syntax ok: True
```

It has **no command tool**. To run tests safely, execute them in a disposable container with no secrets and no network. A path check is a useful guard, not a full sandbox.

### 14.5.2 Production-oriented: a chained voice round trip

`voice.py` (**New, executed**) generates speech, transcribes it and answers, so no microphone is needed.

```python
"""Chapter 14: chained voice pipeline without a microphone: text -> speech -> text -> answer."""
import os
import time
from pathlib import Path

from dotenv import load_dotenv
from openai import OpenAI

load_dotenv(Path(__file__).parents[3] / ".env")
client = OpenAI()
AUDIO = Path(__file__).parents[2] / ".cache" / "question.wav"

def speak(text, path):
    # tts-1 and gpt-4o-mini-tts shut down on 2027-01-06: see the chapter for the replacement
    with client.audio.speech.with_streaming_response.create(
            model="gpt-4o-mini-tts", voice="coral", input=text, response_format="wav") as response:
        response.stream_to_file(path)

def transcribe(path):
    with open(path, "rb") as audio:
        return client.audio.transcriptions.create(model="gpt-transcribe", file=audio).text

if __name__ == "__main__":
    AUDIO.parent.mkdir(exist_ok=True)
    t0 = time.perf_counter()
    speak("What is two plus three?", AUDIO)
    t1 = time.perf_counter()
    heard = transcribe(AUDIO)
    t2 = time.perf_counter()
    reply = client.responses.create(
        model=os.getenv("LLM_MODEL", "gpt-6-luna"), input=heard, reasoning={"effort": "none"},
        instructions="Answer in one short sentence, suitable for speaking.", max_output_tokens=40).output_text
    t3 = time.perf_counter()
    print(f"heard: {heard!r}\nreply: {reply}")
    print(f"seconds: speech {t1 - t0:.1f}, transcription {t2 - t1:.1f}, answer {t3 - t2:.1f}")
    AUDIO.unlink()
```

```text
heard: 'What is two plus three?'
reply: Two plus three is five.
seconds: speech 2.0, transcription 1.8, answer 1.9
```

About six seconds in total, on one run, is too slow for conversation. Streaming each stage or a realtime model reduces it. The speech step uses a model that retires in under two weeks; it is here to match the course repository's design.

## 14.6 Architecture and workflows

```text
chained:  mic -> VAD -> STT -> agent + tools -> TTS -> speaker
realtime: mic <-> realtime session (WebRTC or WebSocket) <-> model + tools
```

A browser should connect with a **short-lived token** issued by your server, never your main API key.

## 14.7 Modern tools and alternatives

| Need | Options |
|---|---|
| Coding assistants | Claude Code, Cursor, GitHub Copilot, OpenAI Codex |
| STT **[Board]** | `gpt-transcribe`, Google, AssemblyAI, Whisper (self-hosted) |
| TTS **[Board]** | OpenAI realtime, Deepgram, ElevenLabs |
| Voice frameworks | LiveKit Agents, Pipecat |

## 14.8 Real-world industry use

Teams use coding agents for tests, refactors and first drafts, with branch protection and human review. Call centres use chained pipelines where transcripts must be audited.

- **Security:** agents get no production secrets; review new dependencies; block destructive commands.
- **Privacy:** voice is personal data. Tell users they are recorded and get consent where required.
- **Cost:** agent loops and audio are both expensive; set budgets.
- **Monitoring:** per-stage latency, transcription errors, hand-off to a human.
- **Testing:** recorded audio files with expected intents; tests the agent cannot edit to make itself pass.

## 14.9 Common mistakes and best practices

| Mistake | Best practice |
|---|---|
| Accepting code without reading | Review every diff |
| "Done" without evidence | Require test output |
| Shell tool on your own machine | Container, allow list, approval |
| Speaking long markdown answers | Short, plain spoken replies |
| Reading a number without confirming | Repeat back important details |

## 14.10 Interview preparation

**Q14.1 · Interview (beginner):** What is a coding agent?

A model that uses file and command tools in a loop.

**Q14.2 · Interview (intermediate):** What is the difference between a chained voice agent and a speech-to-speech agent?

Control and inspectability versus latency and naturalness.

**Q14.3 · Interview (intermediate):** Why should a coding agent run in a sandbox?

The model's commands can be wrong or manipulated.

**Q14.4 · Interview (advanced):** How do you keep code quality high when code is generated by AI?

Tests, small changes, review, security scanning, ownership.

**Q14.5 · Interview (advanced):** How do you reduce latency in a voice agent?

Stream, choose small models, do not wait for the full answer before speaking, fast endpointing.

**Q14.6 · Interview (scenario):** A coding agent deleted files. What do you do?

Stop it, restore from version control, remove unrestricted commands, isolate the workspace, require approval for deletion.

## 14.11 FAQs

**Q14.7 · FAQ:** Will AI replace the need to learn to code?

You still need to judge whether the output is right.

**Q14.8 · FAQ:** Is a rule written in the prompt enough to keep an agent safe?

No. Enforce in code.

**Q14.9 · FAQ:** Do voice agents need a special language model?

Chained ones use any LLM; speech-to-speech needs a realtime model.

## 14.12 Practice exercises

**P14.1 · Practice:** Add a `delete_file` tool that requires the user to type `y` before it deletes anything.

**P14.2 · Practice:** Make the voice script reject an empty transcription.

**P14.3 · Practice: Debugging:** a coding agent says a command succeeded, but no file exists. What would you check about the value your tool returned?

**P14.4 · Practice: Code correction:** replace `os.system` so that the command output is returned, and allow only a fixed set of commands.

**P14.5 · Practice:** Write five lines of project instructions for a coding assistant working in the course repository.

### 14.12.1 Solutions (New, reviewed but not executed)

*Numbers below refer to the practice questions above: 3 means P14.3.*

```python
# 1
def delete_file(self, name):
    path = self._path(name)
    if input(f"delete {name}? (y/n) ") != "y":
        return "rejected"
    path.unlink()
    return "deleted"
# 2
if not heard.strip():
    raise SystemExit("nothing heard")
# 4
ALLOWED = {"test": ["python", "-m", "pytest", "-q"]}
r = subprocess.run(ALLOWED[name], capture_output=True, text=True, timeout=60)
return (r.stdout + r.stderr)[-4000:]
```

**P14.3.** An exit code; return standard output, standard error and the code. **P14.5.** For example: Python 3.12; run `pytest -q`; secrets only in `.env`; `06_langraph` uses LangGraph; never edit `genai-cohort-2.0`. Note for 4: tests run project code, so still isolate them.

## 14.13 Chapter summary

- Agents speed up work when a check and a reviewer are in place.
- Enforce limits in code; give no shell by default.
- Voice is a pipeline or a realtime session; latency is the main challenge.
- `vibe_coder` needs output capture, sandboxing, role fixes and new speech models.

## 14.14 References

- https://code.claude.com/docs/en/best-practices
- https://developers.openai.com/api/docs/guides/speech-to-text
- https://developers.openai.com/api/docs/guides/text-to-speech
- https://developers.openai.com/api/docs/deprecations

## 14.15 Verification report

| Item | Status |
|---|---|
| `safe_coder.py`, `voice.py` | **Executed and verified** (one run each) |
| Exit-code and role-labelling findings | **Executed and verified** with minimal reproductions |
| `vibe_coder` application, microphone, `todo.js` in a browser | **Not executed** |
| Corrected snippets, exercise solutions | **Reviewed but not executed** |
| Realtime API, frameworks, other products | **Documentation-based or general knowledge** |

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [GenAI Cohort 2.0 course code](https://github.com/piyushgarg-dev/genai-cohort-2.0) by Piyush Garg, with corrections and additions.

</div>
