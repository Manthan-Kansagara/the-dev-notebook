---
title: "Files, Streaming, Server-Sent Events and WebSockets"
description: "Files, Streaming, Server-Sent Events and WebSockets: a chapter of the FastAPI handbook."
head: [{"tag":"title","content":"Files, Streaming, Server-Sent Events and WebSockets | FastAPI notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"16. Files, Streaming, Server-Sent Events and WebSockets","order":17}
---

<nav class="doc-tabs" aria-label="FastAPI documents" data-pagefind-ignore><a href="/fastapi/handbook/" aria-current="true">Handbook</a><a href="/fastapi/interview/">Interview</a><a href="/fastapi/visual/">Visual guide</a><a href="/fastapi/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>FastAPI 0.168 and Pydantic 2.14</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/FastAPI_Learning_Handbook.pdf">Handbook PDF</a></p>

*Part V: Real-time, frontend and scale starts with this chapter.*

> Research date: 24 December 2026. Executed with FastAPI 0.168.4 through its test client. Built-in Server-Sent Events require FastAPI 0.135.0 or later. The course slides and repository do not cover this topic.

## 16.1 Learning objectives

- Accept uploads safely and serve downloads.
- Stream large responses.
- Push events with SSE.
- Build a two-way connection with WebSockets.
- Choose between them.

## 16.2 Concepts

### 16.2.1 Uploads

Files arrive as `multipart/form-data` and need `python-multipart`. `UploadFile` keeps small files in memory and larger ones on disk; `bytes = File()` loads everything into memory. A multipart request cannot also carry a JSON body.

Treat an upload as hostile:

| Risk | Defence |
|---|---|
| Path in the filename (`../../x`) | Generate your own name |
| Wrong content type | Check the file's first bytes, not the header |
| Huge file | Limit at the proxy **and** in code |
| Malicious content | Store outside the web root; scan; serve as attachment |

The application receives the whole multipart body before your function runs, so a code limit does not stop the transfer: set a limit at the proxy too.

### 16.2.2 Streaming

A generator sends the body piece by piece, so memory stays flat. The status and headers are sent **first**; an error later cannot change them.

### 16.2.3 Which real-time technique

| | Polling | SSE | WebSocket |
|---|---|---|---|
| Direction | Client asks | Server to client | Both |
| Protocol | HTTP | HTTP, `text/event-stream` | Upgraded connection |
| Reconnect | n/a | Built into browsers | You write it |
| Good for | Rare changes | Notifications, LLM tokens | Chat, games, collaboration |

Start with the simplest that works.

### 16.2.4 SSE format

```text
event: token
data: {"token": "Fast"}
id: 1
<blank line ends the event>
```

After a drop, a browser's `EventSource` reconnects and sends `Last-Event-ID`. `EventSource` can only send GET without custom headers; for POST or a bearer token, read the stream with `fetch`. FastAPI's `EventSourceResponse` adds keep-alive pings and headers that stop proxies buffering.

### 16.2.5 WebSockets

The server `accept`s, then receives and sends messages until either side closes; a closed connection raises `WebSocketDisconnect`. Authentication happens **before** accepting. Browsers cannot set an `Authorization` header on a WebSocket: use a cookie (and check `Origin`) or a short-lived ticket. A token in the query string can end up in logs.

Running Uvicorn with WebSockets needs the `websockets` library, included in `fastapi[standard]`.

## 16.3 Syntax and basic examples

```python
def upload(file: UploadFile): ...
return StreamingResponse(generator(), media_type="text/csv")
@app.get("/answer", response_class=EventSourceResponse)
@app.websocket("/ws/{room}")
```

> **Not run:** syntax illustration only.

## 16.4 Repository code walkthrough

The course repository has no upload, streaming or socket code. The closest item is static file serving in `Project 5/TodoApp/main.py`:

```python
app.mount("/static", StaticFiles(directory="TodoApp/static"), name="static")
```

> **Not run:** syntax illustration only.

`StaticFiles` is for files you ship with the application. Never mount a directory that holds user uploads this way: an uploaded HTML file would run scripts on your origin.

## 16.5 Practical implementation

*Production-oriented example* · Executed and verified

```python title="app.py"
"""Uploads, streaming, Server-Sent Events and WebSockets."""
import asyncio
from collections.abc import AsyncIterable
from pathlib import Path
from typing import Annotated
from uuid import uuid4

from fastapi import (FastAPI, File, HTTPException, UploadFile, WebSocket,
                     WebSocketDisconnect, status)
from fastapi.responses import FileResponse, StreamingResponse
from fastapi.sse import EventSourceResponse, ServerSentEvent

UPLOADS = Path(__file__).parent / "uploads"
MAX_BYTES = 1_000_000
MAGIC = {b"\x89PNG\r\n\x1a\n": ".png", b"%PDF-": ".pdf"}
app = FastAPI()

@app.post("/files", status_code=201)
def upload(file: Annotated[UploadFile, File()]):
    head = file.file.read(8)
    suffix = next((ext for sig, ext in MAGIC.items() if head.startswith(sig)), None)
    if suffix is None:
        raise HTTPException(415, "Only PNG and PDF")
    UPLOADS.mkdir(exist_ok=True)
    name = f"{uuid4().hex}{suffix}"           # never use the client's filename
    path, size = UPLOADS / name, 0
    file.file.seek(0)
    with path.open("wb") as out:
        while chunk := file.file.read(64 * 1024):
            size += len(chunk)
            if size > MAX_BYTES:
                break
            out.write(chunk)
    if size > MAX_BYTES:
        path.unlink()
        raise HTTPException(413, "File too large")
    return {"name": name, "size": size}

@app.get("/files/{name}")
def download(name: str):
    path = (UPLOADS / name).resolve()
    if path.parent != UPLOADS.resolve() or not path.is_file():
        raise HTTPException(404, "Not found")
    return FileResponse(path, filename=name)

@app.get("/report.csv")
def report():
    def rows():
        yield "id,square\n"
        for n in range(1, 4):
            yield f"{n},{n * n}\n"
    return StreamingResponse(rows(), media_type="text/csv",
                             headers={"Content-Disposition": "attachment; filename=r.csv"})

@app.get("/answer", response_class=EventSourceResponse)
async def answer() -> AsyncIterable[ServerSentEvent]:
    for number, word in enumerate(["Fast", "API", "streams"], start=1):
        await asyncio.sleep(0.01)             # stands in for a model producing tokens
        yield ServerSentEvent(data={"token": word}, event="token", id=str(number))
    yield ServerSentEvent(data={}, event="done")

rooms: dict[str, set[WebSocket]] = {}

@app.websocket("/ws/{room}")
async def chat(websocket: WebSocket, room: str, token: str = ""):
    if token != "demo":                       # stand-in for real authentication
        await websocket.close(code=status.WS_1008_POLICY_VIOLATION)
        return
    await websocket.accept()
    members = rooms.setdefault(room, set())
    members.add(websocket)
    try:
        while True:
            text = await websocket.receive_text()
            if len(text) > 1000:
                await websocket.close(code=status.WS_1009_MESSAGE_TOO_BIG)
                break
            for member in list(members):
                await member.send_text(text)
    except WebSocketDisconnect:
        pass
    finally:
        members.discard(websocket)
```

### Real requests sent to this file by the tests with TestClient (24 December 2026)

```text
POST /files  ->  201
    {"name":"beb2162a4c194945a001352a89e9ab37.png","size":108}
GET /files/beb2162a4c194945a001352a89e9ab37.png  ->  200
    \x89PNG \n \x1a \n 0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000
POST /files  ->  415
    {"detail":"Only PNG and PDF"}
POST /files  ->  413
    {"detail":"File too large"}
GET /files/..%2Fapp.py  ->  404
    {"detail":"Not Found"}
GET /report.csv  ->  200
    id,square \n 1,1 \n 2,4 \n 3,9
```

```python title="test_chapter.py"
import pytest
from fastapi.testclient import TestClient
from starlette.websockets import WebSocketDisconnect

import app as media

PNG = b"\x89PNG\r\n\x1a\n" + b"0" * 100

@pytest.fixture
def client(tmp_path, monkeypatch):
    monkeypatch.setattr(media, "UPLOADS", tmp_path / "up")
    return TestClient(media.app)

def test_files(client):
    r = client.post("/files", files={"file": ("../../evil.sh", PNG, "image/png")})
    assert r.status_code == 201 and r.json()["name"].endswith(".png")
    assert client.get(f"/files/{r.json()['name']}").content == PNG
    assert client.post("/files", files={"file": ("a.png", b"#!/bin/sh", "image/png")}).status_code == 415
    big = PNG + b"0" * media.MAX_BYTES
    assert client.post("/files", files={"file": ("b.png", big, "image/png")}).status_code == 413
    assert len(list(media.UPLOADS.iterdir())) == 1
    assert client.get("/files/..%2Fapp.py").status_code == 404

def test_streams(client):
    assert client.get("/report.csv").text == "id,square\n1,1\n2,4\n3,9\n"
    with client.stream("GET", "/answer") as r:
        assert r.headers["content-type"].startswith("text/event-stream")
        body = "".join(r.iter_text())
    print(body)
    assert body.count("event: token") == 3 and "event: done" in body

def test_websocket(client):
    with client.websocket_connect("/ws/a?token=demo") as one, \
         client.websocket_connect("/ws/a?token=demo") as two:
        one.send_text("hi")
        assert one.receive_text() == "hi" and two.receive_text() == "hi"
    assert media.rooms["a"] == set()
    with pytest.raises(WebSocketDisconnect):
        with client.websocket_connect("/ws/a?token=bad"):
            pass
```

### Real output (pytest -v, run on 24 December 2026; whole chapter: 3 passed in 0.42s)

```text
test_chapter.py::test_files PASSED
test_chapter.py::test_streams PASSED
test_chapter.py::test_websocket PASSED
```

The tests show: a filename `../../evil.sh` is ignored; a script pretending to be a PNG gets 415; an oversized file gets 413 and is deleted; path traversal on download gets 404; both chat clients receive the message; a wrong token is refused.

**Still missing:** real authentication and per-user ownership of files, virus scanning, quotas, object storage.

**Limits of the chat:** the room list lives in one process. With several workers, members in different processes do not see each other; publish messages through Redis or PostgreSQL. A slow client also delays the loop that sends to everyone; use per-client queues with a size limit.

## 16.6 Internal working

A streaming response iterates your generator; an ordinary generator runs in a thread pool. For SSE, each yielded object is serialised into the event format. A WebSocket begins as an HTTP request with `Upgrade: websocket`; after `accept`, ASGI messages flow both ways on one connection.

## 16.7 Common mistakes and best practices

| Mistake | Better |
|---|---|
| `await file.read()` on large files | Chunks |
| Trusting `content_type` | Inspect bytes |
| Saving on local disk in containers | Object storage |
| Holding a database session during a long stream | Load first, then stream |
| Not handling disconnects | `finally` cleanup |
| Unlimited connections and message size | Limits |

## 16.8 Tools and alternatives

| Tool | Use | Note |
|---|---|---|
| S3, Azure Blob, GCS | Object storage with presigned URLs | Lets clients upload directly |
| `python-magic` | File type detection | Needs a native library |
| ClamAV | Malware scanning | Separate service |
| Redis Pub/Sub | Fan-out across processes | Messages are not stored |
| Socket.IO, managed realtime services | Rooms and reconnection | Extra protocol |

None was run.

## 16.9 Real-world engineering

- Proxies need WebSocket upgrade enabled, long idle timeouts and no buffering for SSE.
- Deployments drop connections: clients must reconnect with backoff.
- Monitor open connections and bytes.
- **GenAI link:** stream model tokens over SSE; send a final `done` or `error` event; when the client disconnects, cancel the model call to stop paying for it.

## 16.10 Interview questions

**Interview question 16.I1 (Beginner).** Why are file uploads sent as multipart/form-data?

*Answer:* It carries binary files and fields together.

**Interview question 16.I2 (Beginner).** What is the difference between Server-Sent Events and WebSockets?

*Answer:* One way over HTTP versus two way.

**Interview question 16.I3 (Intermediate).** What is the difference between receiving a file as UploadFile and as bytes?

*Answer:* Spooled file versus all in memory.

**Interview question 16.I4 (Intermediate).** How do you report an error that happens in the middle of a streamed response?

*Answer:* An error event; the status has already been sent.

**Interview question 16.I5 (Advanced).** How do you scale an application that uses WebSockets to several servers?

*Answer:* Shared pub/sub, limits, reconnect logic.

**Interview question 16.I6 (Scenario).** Server-Sent Events work locally, but in production all events arrive at once. Why?

*Answer:* A proxy or compression is buffering.

**Interview question 16.I7 (Scenario).** The server's memory grows every time files are uploaded. What is the likely cause?

*Answer:* Reading whole files.

**Interview question 16.I8 (Confusing).** What is the difference between streaming a response and Server-Sent Events?

*Answer:* SSE is one defined format of streaming.

**Interview question 16.I9 (Repository).** Why should user uploads not be stored under the static files folder?

*Answer:* Stored script execution.

## 16.11 FAQs

**FAQ 16.F1.** Can Server-Sent Events be used with a POST request?

*Answer:* Yes from `fetch`, not from `EventSource`.

**FAQ 16.F2.** Do FastAPI dependencies work with WebSocket routes?

*Answer:* Yes.

## 16.12 Practice exercises

**Practice question 16.P1 (Basic).** Extend the upload endpoint so that it also accepts JPEG images.

**Practice question 16.P2 (Basic).** Which status code should be returned for a file that is too large?

**Practice question 16.P3 (Debugging).** A disconnected WebSocket remains in the chat room's list of connections. Why?

**Practice question 16.P4 (Code correction).** What is wrong with open("uploads/" + file.filename, "wb"), and how do you correct it?

**Practice question 16.P5 (Implementation).** Make the streamed answer resume from the Last-Event-ID header after a reconnection.

**Practice question 16.P6 (Realistic task).** Design the upload and processing of a 200 MB PDF file.

## 16.13 Solutions

**Solution to practice question 16.P1.** Add `b"\xff\xd8\xff": ".jpg"` to `MAGIC`.

**Solution to practice question 16.P2.** 413.

**Solution to practice question 16.P3.** No `finally` removing it.

**Solution to practice question 16.P4.** Generate a name with `uuid4()` and a checked suffix.

**Solution to practice question 16.P5.** Read the header, skip events up to that number.

**Solution to practice question 16.P6.** Presigned upload to object storage, a job record, a background worker (chapter 18), status via SSE or polling.

These solutions were not run.

## 16.14 Chapter summary

- Distrust filenames and types; bound sizes.
- Stream instead of buffering.
- SSE for server push; WebSockets for dialogue.
- In-memory rooms do not scale past one process.

## 16.15 Verification report

| Item | Status |
|---|---|
| Upload, download, CSV, SSE, WebSocket tests | 3 tests passed (in process) |
| Behaviour through a real proxy or browser | Not run |
| External tools and solutions | Not run |

## 16.16 References

- [FastAPI: request files](https://fastapi.tiangolo.com/tutorial/request-files/)
- [FastAPI: Server-Sent Events](https://fastapi.tiangolo.com/tutorial/server-sent-events/)
- [FastAPI: WebSockets](https://fastapi.tiangolo.com/advanced/websockets/)
- [OWASP File Upload Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html)

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [FastAPI: The Complete Course](https://github.com/codingwithroby/fastapi-the-complete-course) by Eric Roby, with corrections and additions.

</div>
