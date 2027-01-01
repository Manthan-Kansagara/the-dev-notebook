---
title: "Unit tests"
description: "A unit test is a written question with a known answer. The computer asks it again whenever you like, and never gets bored."
head: [{"tag":"title","content":"Unit tests | CI/CD notes"},{"tag":"style","content":"html:root{--hue:60}"}]
sidebar: {"label":"2. Unit tests","order":2}
---

<nav class="doc-tabs" aria-label="CI/CD documents" data-pagefind-ignore><a href="/ci-cd/handbook/" aria-current="true">Handbook</a><a href="/ci-cd/interview/">Interview</a><a href="/ci-cd/visual/">Visual guide</a><a href="/ci-cd/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>GitHub Actions and Node.js 22</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/CI_CD_Learning_Handbook.pdf">Handbook PDF</a></p>

## 2.1 What a unit test is

:::tip[In simple words]
A unit test is a written question with a known answer. The computer asks it again whenever you like, and never gets bored.
:::

:::note[Technical definition]
A **unit test** is code that runs one small part of a program, usually one function, on its own and compares the result with the expected value.
:::

Every unit test has the same shape: **a name, some code to run, and an assertion** that says what the answer must be.

## 2.2 The first test

Node.js runs JavaScript outside the browser and has a test runner built in, so there is nothing to install. This is `excuse.test.js`:

```javascript
const test = require("node:test");
const assert = require("node:assert");
const { getExcuse } = require("./excuse.js");

test("returns the first excuse", () => {
  assert.strictEqual(getExcuse(0), "My cat ate my internet");
});
```

| Part | Job |
|---|---|
| `node:test` | Gives the `test` function |
| `node:assert` | Compares values and throws an error if they differ |
| `require("./excuse.js")` | Loads the function to test |
| `"returns the first excuse"` | The name shown in the report |
| `assert.strictEqual(actual, expected)` | The assertion: both must match exactly |

The test needs `excuse.js` to share `getExcuse`. In the browser the page loads the file with a `<script>` tag, but Node uses modules. Three lines at the bottom serve both:

```javascript
if (typeof module !== "undefined") {
  module.exports = { getExcuse };
}
```

The browser has no `module`, so it skips them.

:::caution[Good to know]{icon="add-document"}
The video says "assert equals". These notes use `strictEqual`, because plain `assert.equal` compares loosely: it accepts `1` and `"1"` as equal.
:::

## 2.3 Red, then green

`node --test` finds files whose names end in `.test.js` and runs them. With the `+ 1` still in the code:

```bash
node --test
```

**Output** (main lines)

```text
not ok 1 - returns the first excuse
    Expected values to be strictly equal:
    + actual - expected

    + 'My keyboard is on strike'
    - 'My cat ate my internet'
# pass 0
# fail 1
```

"My keyboard is on strike" is a real excuse, which is why one click looked fine. The test compares it with the *right* answer. After removing the `+ 1`:

```text
ok 1 - returns the first excuse
# pass 1
# fail 0
```

:::caution[Good to know]{icon="add-document"}
The command also returns an **exit code**: 0 when all tests pass, 1 when any fails. This number is how a CI server knows the result. The `ok` lines above are how Node 22 writes to a file or a CI log. In a terminal, and everywhere since Node 23, it prints ticks and crosses instead. The runner also finds other patterns, such as `*_test.js` and every `.js` file in a folder named `test`.
:::

**Trap:** `node --test` also returns 0 when it finds **no tests at all**. A misnamed test file gives a green run that checked nothing, so look at the number of tests too.

**Trap:** A passing test proves only what it checks. This one checks `getExcuse(0)` and nothing else. Chapter 6 shows a bug that walks past it.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [CI/CD Click Forever](https://www.youtube.com/watch?v=ySw7u7Zn_P4) by Zachary Huang, with corrections and additions.

</div>
