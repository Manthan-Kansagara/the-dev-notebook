---
title: "Authentication"
description: "Authentication: a chapter of the FastAPI handbook."
head: [{"tag":"title","content":"Authentication | FastAPI notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"12. Authentication","order":13}
---

<nav class="doc-tabs" aria-label="FastAPI documents" data-pagefind-ignore><a href="/fastapi/handbook/" aria-current="true">Handbook</a><a href="/fastapi/interview/">Interview</a><a href="/fastapi/visual/">Visual guide</a><a href="/fastapi/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>FastAPI 0.168 and Pydantic 2.14</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/FastAPI_Learning_Handbook.pdf">Handbook PDF</a></p>

*Part IV: Security and quality starts with this chapter.*

> Research date: 24 December 2026. Executed with FastAPI 0.168.4, PyJWT 2.15.1, pwdlib 0.4.2 (Argon2), Python 3.11.9.

## 12.1 Learning objectives

- Separate authentication from authorisation.
- Store passwords safely.
- Issue and validate JWTs correctly.
- Use the OAuth2 password flow in FastAPI, with refresh and logout.
- Know when to use sessions or an identity provider instead.

## 12.2 Concepts

### 12.2.1 Authentication and authorisation

**Authentication:** who are you? **Authorisation:** what may you do? (chapter 13). A wristband at an event: the gate checks your ticket once, then staff check the band.

### 12.2.2 Password hashing

Never store or encrypt passwords; **hash** them with a slow, salted algorithm made for passwords. A fast hash such as SHA-256 lets an attacker try billions of guesses.

| Algorithm | Status (OWASP) |
|---|---|
| Argon2id | Preferred; minimum 19 MiB, 2 iterations, parallelism 1 |
| scrypt | Alternative |
| bcrypt | Legacy; only the first **72 bytes** count in most implementations |
| PBKDF2 | When FIPS compliance requires it |

pwdlib's recommended setting produced `m=65536, t=3, p=4`, above the minimum. Verification took about 0.05 s on the test machine, so run it in a `def` route, not on the event loop. The 72-byte effect was confirmed: bcrypt accepted a password with different characters after the 72nd.

### 12.2.3 JWT

A **JSON Web Token** (slides 122 to 131) is `header.payload.signature`.

The payload is **encoded, not encrypted**: anyone holding the token can read it. The signature proves who issued it and that it was not changed. Never put secrets in it.

| Claim | Meaning |
|---|---|
| `sub` | Who (a stable id) |
| `exp` | Expiry: required in practice |
| `iat` | Issued at |
| `iss`, `aud` | Who issued it, and for whom |

Validation must fix the allowed **algorithm list** and check expiry, issuer and audience. `HS256` uses one shared secret (at least 32 random bytes); `RS256` or `ES256` sign with a private key and verify with a public one, which suits several services.

### 12.2.4 Access and refresh tokens

A JWT is valid until it expires; you cannot easily take it back. So keep the access token **short** (minutes) and use a long-lived **refresh token** that is stored (hashed) on the server, used once, and can be deleted.

```text
login -> access (15 min) + refresh (days)
API calls with access -> expires -> POST /token/refresh -> new pair, old refresh dead
logout -> delete refresh token
```

### 12.2.5 Sessions, tokens, providers

| Approach | Good for | Cost |
|---|---|---|
| Server session and cookie | Browser applications | Shared store; CSRF protection |
| JWT bearer | APIs, mobile, services | Revocation is harder |
| Identity provider (OpenID Connect) | Single sign-on, social login, MFA | Dependency and setup |
| API keys | Machine clients | Rotation and scoping |

For browsers, a cookie with `HttpOnly`, `Secure` and `SameSite` is not readable by scripts; a token in `localStorage` is stolen by any XSS.

The OAuth2 **password flow** used by FastAPI's tutorial is convenient for a first-party client. Current OAuth security guidance advises against it for third-party applications; use the authorisation code flow with PKCE through a provider.

## 12.3 Hashing and tokens

*Production-oriented example* · Executed and verified

```python title="security.py"
"""Password hashing (Argon2id) and JWT access tokens."""
from datetime import datetime, timedelta, timezone

import jwt
from pwdlib import PasswordHash

hasher = PasswordHash.recommended()              # Argon2id
DUMMY_HASH = hasher.hash("not-a-real-password")
ALGORITHM = "HS256"
ISSUER, AUDIENCE = "handbook", "handbook-api"

def hash_password(password: str) -> str:
    return hasher.hash(password)

def verify_password(password: str, stored: str | None) -> bool:
    if stored is None:                           # unknown user: same work
        hasher.verify(password, DUMMY_HASH)
        return False
    return hasher.verify(password, stored)

def create_token(user_id: int, secret: str, minutes: int = 15) -> str:
    now = datetime.now(timezone.utc)
    claims = {"sub": str(user_id), "iat": now, "iss": ISSUER, "aud": AUDIENCE,
              "exp": now + timedelta(minutes=minutes)}
    return jwt.encode(claims, secret, algorithm=ALGORITHM)

def read_token(token: str, secret: str) -> int:
    claims = jwt.decode(token, secret, algorithms=[ALGORITHM],
                        issuer=ISSUER, audience=AUDIENCE,
                        options={"require": ["sub", "exp", "iss", "aud"]})
    return int(claims["sub"])
```

> No output of its own: this file is used by other files in this chapter and is exercised by their tests.

## 12.4 Repository code walkthrough

*Original repository implementation* · `Project 4/TodoApp/routers/auth.py`

[See the course code: Project 4/TodoApp/routers/auth.py](https://github.com/codingwithroby/fastapi-the-complete-course/blob/main/Project%204/TodoApp/routers/auth.py)

> Original repository code, shown for reading; not run on its own. The text of this section says what was verified.

The structure is right: verify the hash, issue a token with an expiry, decode it in one dependency, fix the algorithm. The problems, several confirmed by running a copy:

| Finding | Result | Fix |
|---|---|---|
| `SECRET_KEY` is written in a public repository | A forged token for a user id that does not exist got **200** on `/admin/todo` | Secret from settings; rotate |
| Role is read from the token | Demotion has no effect until expiry; a forger chooses it | Load the user from the database |
| `is_active` never checked | Disabled users keep working | Check on login and each request |
| Client chooses `role` at registration | Registering as `admin` succeeded (201) | Server sets role |
| No password rules | Registration with an empty password got 201 | Minimum length 12 |
| Unknown user returns without hashing | Timing reveals which usernames exist | Dummy verification |
| `passlib` | Unmaintained; needs `bcrypt` pinned to 4.0.1 | pwdlib |
| `python-jose` | The FastAPI tutorial now uses PyJWT | PyJWT |

The empty password could not be used with the login form, which rejects an empty field (422).

**Migrating hashes:** pwdlib can verify old bcrypt hashes when both hashers are configured, and rehash with Argon2 at the next successful login (`verify_and_update`). *Not run.*

## 12.5 Practical implementation

*Production-oriented example* · Executed and verified

```python title="app.py"
"""Register, log in, short access token, rotating refresh token, logout."""
import hashlib
import secrets
from typing import Annotated

import jwt
from fastapi import Depends, FastAPI, HTTPException
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from pydantic import BaseModel, Field, SecretStr

from security import create_token, hash_password, read_token, verify_password

SECRET = secrets.token_urlsafe(48)   # demo only; load from settings in real code
app = FastAPI()
oauth2 = OAuth2PasswordBearer(tokenUrl="token")
users: dict[int, dict] = {}          # stands in for the database
refresh_store: dict[str, int] = {}   # sha256(refresh token) -> user id

class Register(BaseModel):
    username: str = Field(pattern=r"^[a-z0-9_]{3,30}$")
    password: SecretStr = Field(min_length=12, max_length=128)

class Refresh(BaseModel):
    refresh_token: str

def unauthorized():
    return HTTPException(401, "Invalid credentials", {"WWW-Authenticate": "Bearer"})

def issue(user_id: int) -> dict:
    refresh = secrets.token_urlsafe(32)
    refresh_store[hashlib.sha256(refresh.encode()).hexdigest()] = user_id
    return {"access_token": create_token(user_id, SECRET),
            "refresh_token": refresh, "token_type": "bearer"}

@app.post("/users", status_code=201)
def register(data: Register):
    if any(u["username"] == data.username for u in users.values()):
        raise HTTPException(409, "Username taken")
    user_id = len(users) + 1
    users[user_id] = {"id": user_id, "username": data.username, "active": True,
                      "hash": hash_password(data.password.get_secret_value())}
    return {"id": user_id}

@app.post("/token")
def login(form: Annotated[OAuth2PasswordRequestForm, Depends()]):
    user = next((u for u in users.values() if u["username"] == form.username), None)
    if not verify_password(form.password, user and user["hash"]) or not user["active"]:
        raise unauthorized()
    return issue(user["id"])

@app.post("/token/refresh")
def refresh(data: Refresh):
    key = hashlib.sha256(data.refresh_token.encode()).hexdigest()
    user_id = refresh_store.pop(key, None)          # single use
    if user_id is None or not users[user_id]["active"]:
        raise unauthorized()
    return issue(user_id)

@app.post("/logout", status_code=204)
def logout(data: Refresh):
    refresh_store.pop(hashlib.sha256(data.refresh_token.encode()).hexdigest(), None)

def current_user(token: Annotated[str, Depends(oauth2)]) -> dict:
    try:
        user_id = read_token(token, SECRET)
    except (jwt.InvalidTokenError, ValueError):
        raise unauthorized()
    user = users.get(user_id)
    if user is None or not user["active"]:          # checked on every request
        raise unauthorized()
    return user

@app.get("/me")
def me(user: Annotated[dict, Depends(current_user)]):
    return {"id": user["id"], "username": user["username"]}
```

### Real requests sent to this file by the tests with TestClient (24 December 2026)

```text
POST /users  ->  201
    {"id":1}
POST /token  ->  401
    {"detail":"Invalid credentials"}
POST /token  ->  200
    {"access_token":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiaWF0IjoxNzk4MDkxMzc0LCJpc3MiOiJoYW5kYm9vayIsImF1ZCI6ImhhbmRib29rLWFwaSIsImV4cCI6 ...
GET /me  ->  200
    {"id":1,"username":"asha"}
GET /me  ->  401
    {"detail":"Not authenticated"}
POST /token/refresh  ->  200
    {"access_token":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiaWF0IjoxNzk4MDkxMzc0LCJpc3MiOiJoYW5kYm9vayIsImF1ZCI6ImhhbmRib29rLWFwaSIsImV4cCI6 ...
POST /token/refresh  ->  401
    {"detail":"Invalid credentials"}
POST /logout  ->  204
```

```python title="test_chapter.py"
import jwt
from fastapi.testclient import TestClient

import app as api
import security

c = TestClient(api.app)
PW = "correct horse battery"

def test_auth_flow():
    assert c.post("/users", json={"username": "asha", "password": PW}).status_code == 201
    stored = api.users[1]["hash"]
    assert stored.startswith("$argon2id$") and PW not in stored
    assert c.post("/token", data={"username": "asha", "password": "wrong"}).status_code == 401
    assert c.post("/token", data={"username": "nobody", "password": PW}).status_code == 401
    tokens = c.post("/token", data={"username": "asha", "password": PW}).json()
    auth = {"Authorization": f"Bearer {tokens['access_token']}"}
    assert c.get("/me", headers=auth).json()["username"] == "asha"
    assert c.get("/me").status_code == 401

    old = {"refresh_token": tokens["refresh_token"]}
    new = c.post("/token/refresh", json=old).json()
    assert c.post("/token/refresh", json=old).status_code == 401      # reuse
    assert c.post("/logout", json={"refresh_token": new["refresh_token"]}).status_code == 204
    assert c.post("/token/refresh",
                  json={"refresh_token": new["refresh_token"]}).status_code == 401

    api.users[1]["active"] = False
    assert c.get("/me", headers=auth).status_code == 401

def test_bad_tokens():
    api.users[1]["active"] = True
    bad = [
        security.create_token(1, "another-secret-that-is-long-enough-123"),
        security.create_token(1, api.SECRET, minutes=-1),
        jwt.encode({"sub": "1"}, api.SECRET, algorithm="HS256"),
        jwt.encode({"sub": "1"}, key=None, algorithm="none"),
    ]
    for token in bad:
        assert c.get("/me", headers={"Authorization": f"Bearer {token}"}).status_code == 401
```

### Real output (pytest -v, run on 24 December 2026; whole chapter: 2 passed in 1.27s)

```text
test_chapter.py::test_auth_flow PASSED
test_chapter.py::test_bad_tokens PASSED
```

The tests confirm: wrong and unknown users get 401; a refresh token works once; logout revokes it; a deactivated user is refused even with a valid access token; and tokens with a wrong key, expired, missing claims or `alg: none` are all rejected.

**Still needed for production:** database tables instead of dictionaries, the secret from settings, rate limiting on login (chapter 13), refresh-token expiry and reuse alarms, password reset and e-mail verification, multi-factor authentication, TLS.

## 12.6 Request lifecycle

```text
Authorization: Bearer <jwt>
  -> OAuth2PasswordBearer extracts it (401 if absent)
  -> decode: signature, algorithm, exp, iss, aud
  -> load user; check active
  -> endpoint
```

`OAuth2PasswordBearer` only **extracts** the token and describes the scheme in `/docs`. It validates nothing.

## 12.7 Common mistakes and best practices

| Mistake | Problem | Better |
|---|---|---|
| Plain or fast-hashed passwords | Mass compromise | Argon2id |
| Decoding without verification | Anyone can forge | `jwt.decode` with key and algorithms |
| Long-lived access tokens | Theft lasts | Minutes |
| Different messages for unknown user and bad password | Enumeration | One message |
| Tokens in URLs | Logged | Header or cookie |
| Logging the `Authorization` header | Leak | Redact |
| Home-made cryptography | Subtle flaws | Libraries |

## 12.8 Tools and alternatives

| Tool | Use | Install |
|---|---|---|
| PyJWT | JWT | `pip install pyjwt` |
| pwdlib | Password hashing | `pip install "pwdlib[argon2]"` |
| Authlib | OAuth and OpenID Connect clients | `pip install authlib` |
| Keycloak, Auth0, Entra ID, Cognito | Hosted or self-hosted identity | vendor |
| FastAPI Users | Ready-made user management | `pip install fastapi-users`; check its maintenance status |

Only PyJWT and pwdlib were run.

## 12.9 Real-world engineering

- **Rotation:** support a key id (`kid`) so keys can be replaced without logging everyone out.
- **Monitoring:** alert on failed-login spikes and refresh-token reuse.
- **Failure:** if the identity provider is down, cached public keys keep verification working.
- **GenAI link:** agents acting for a user need narrowly scoped, short-lived credentials, never the user's password.

## 12.10 Interview questions

**Interview question 12.I1 (Beginner).** What is the difference between authentication and authorisation?

*Answer:* Identity versus permission.

**Interview question 12.I2 (Beginner).** Is a JSON Web Token encrypted?

*Answer:* No, signed.

**Interview question 12.I3 (Intermediate).** Why is a salt added when passwords are hashed?

*Answer:* So equal passwords have different hashes and tables cannot be precomputed.

**Interview question 12.I4 (Intermediate).** How do you log a user out when you use JSON Web Tokens?

*Answer:* Delete the refresh token; keep access short; keep a deny list if you need immediate effect.

**Interview question 12.I5 (Advanced).** What is the difference between signing tokens with HS256 and with RS256?

*Answer:* Shared secret versus key pair.

**Interview question 12.I6 (Advanced).** What is the "alg: none" attack, and how is it prevented?

*Answer:* An unsigned token accepted by a careless verifier. Fixed by an algorithm allow-list.

**Interview question 12.I7 (Scenario).** Your token signing key has leaked. What do you do?

*Answer:* Replace it, which invalidates tokens; revoke refresh tokens; investigate.

**Interview question 12.I8 (Confusing).** A request fails with 401 and another with 403. What does each mean?

*Answer:* Not authenticated versus not permitted.

**Interview question 12.I9 (Repository).** In the course repository, why can a stranger become an administrator?

*Answer:* Public key, role trusted from the token, and role chosen at registration.

## 12.11 FAQs

**FAQ 12.F1.** Why does the login endpoint expect form data instead of JSON?

*Answer:* The OAuth2 specification requires it.

**FAQ 12.F2.** Which package must be installed for FastAPI to read form data?

*Answer:* `python-multipart`, included in `fastapi[standard]`.

## 12.12 Practice exercises

**Practice question 12.P1 (Basic).** Why does base64 encoding not protect data?

**Practice question 12.P2 (Basic).** Which JWT claim limits how long a token is valid?

**Practice question 12.P3 (Debugging).** Right after a deployment to three servers, valid tokens are sometimes rejected. Why?

**Practice question 12.P4 (Code correction).** What is wrong with jwt.decode(t, key, options={"verify_signature": False}), and how do you correct it?

**Practice question 12.P5 (Implementation).** Add an endpoint POST /password that requires the old password and revokes the user's refresh tokens.

**Practice question 12.P6 (Realistic task).** List the steps needed to fix the authentication of the course repository.

## 12.13 Solutions

**Solution to practice question 12.P1.** It is reversible by anyone.

**Solution to practice question 12.P2.** `exp`

**Solution to practice question 12.P3.** Different secrets per server (for example generated at start), or unsynchronised clocks.

**Solution to practice question 12.P4.** `jwt.decode(t, key, algorithms=["HS256"], audience=..., issuer=...)`

**Solution to practice question 12.P5.** Verify the old password, store the new hash, remove that user's entries from the refresh store.

**Solution to practice question 12.P6.** Rotate the key into settings; remove `role` from input; load the user per request and check `is_active`; add password rules; move to pwdlib and PyJWT; add tests for each.

These solutions were not run.

## 12.14 Chapter summary

- Argon2id for passwords.
- JWTs are readable; validate everything.
- Short access, revocable refresh.
- Trust the database, not the token, for permissions.

## 12.15 Verification report

| Item | Status |
|---|---|
| Example application and token attacks | 2 tests passed |
| Forged admin token, registration findings | Executed on a copy of Project 4 |
| Argon2 parameters, timing, bcrypt 72 bytes | Executed |
| Hash migration, cookies, providers, solutions | Not run |

**Slides used:** 122 to 131. **Repository used:** Project 4 `routers/auth.py`.

## 12.16 References

- [FastAPI: OAuth2 with JWT](https://fastapi.tiangolo.com/tutorial/security/oauth2-jwt/)
- [OWASP Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)
- [PyJWT](https://pyjwt.readthedocs.io/)
- [RFC 8725, JWT best current practices](https://www.rfc-editor.org/rfc/rfc8725)

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [FastAPI: The Complete Course](https://github.com/codingwithroby/fastapi-the-complete-course) by Eric Roby, with corrections and additions.

</div>
