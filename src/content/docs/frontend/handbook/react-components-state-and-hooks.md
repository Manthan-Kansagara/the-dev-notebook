---
title: "React: components, state and hooks"
description: "On a paper scoreboard you repaint every place that shows the score. With React you change the score once, and the board redraws itself."
head: [{"tag":"title","content":"React: components, state and hooks | Frontend notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"4. React: components, state and hooks","order":4}
---

<nav class="doc-tabs" aria-label="Frontend documents" data-pagefind-ignore><a href="/frontend/handbook/" aria-current="true">Handbook</a><a href="/frontend/interview/">Interview</a><a href="/frontend/visual/">Visual guide</a><a href="/frontend/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>React 19, TypeScript 7 and Vite 8</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Frontend_Learning_Handbook.pdf">Handbook PDF</a></p>

This chapter targets **React 19**. Results marked "checked" come from real renders with React 19.3 in a simulated DOM.

## 4.1 Why React

:::tip[In simple words]
On a paper scoreboard you repaint every place that shows the score. With React you change the score once, and the board redraws itself.
:::

:::note[Technical definition]
React is a **JavaScript library for building user interfaces** from components. You **declare** what the UI looks like for a given state, and React works out the DOM changes. People write it as **UI = f(state)**.
:::

Plain DOM code is **imperative**: after `count++` you must update the badge, the title and everything else yourself. React code is **declarative**: you change `count`, and every place that reads it follows.

`react` holds components and hooks; `react-dom` is the **renderer** for browsers (React Native is the one for mobile). Routing and server data come from other libraries. **Frameworks** such as Next.js, Expo and React Router framework mode include them.

A **single-page application (SPA)** loads one HTML document. After that, JavaScript swaps the views and data arrives as JSON. It suits dashboards behind a login. The first load waits for JavaScript, and search engine support is weaker.

| Rendering choice | Where the HTML is built |
|---|---|
| **CSR** (client-side rendering) | In the browser: the plain SPA |
| **SSR** (server-side rendering) | On the server, per request |
| **SSG** (static generation) | Once, at build time |

After SSR or SSG, **hydration** attaches React's event handlers to the ready HTML.

## 4.2 Project setup and entry file

A build tool turns JSX into JavaScript: Vite (chapter 6) or a framework. **Create React App was deprecated on 14 February 2025**; do not start new projects with it.

`index.html` holds an empty `<div id="root">` and loads `src/main.jsx`, which mounts the app:

```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode><App /></StrictMode>
);
```

`createRoot` came with React 18. The old `ReactDOM.render` was removed in React 19. `StrictMode` is a development-only checker (see 4.6). Files in `public/` are copied unprocessed.

## 4.3 JSX

:::tip[In simple words]
JSX looks like HTML inside JavaScript. It is really a short way to create objects.
:::

:::note[Technical definition]
**JSX** is a syntax extension. The compiler turns each tag into a function call that returns a **React element**: a plain, immutable object with `type`, `props` and `key`.
:::

```jsx
const el = <a href="/docs">Docs</a>;
// becomes jsx("a", { href: "/docs", children: "Docs" })
// el.type is "a", el.props is { href: "/docs", children: "Docs" }, el.key is null
```

`React.createElement(type, props, ...children)` does the same by hand; extra arguments become `props.children`. Since the **new JSX transform** (React 17) you need no `import React` only for JSX.

| Rule | Detail |
|---|---|
| One root | Wrap siblings in a **fragment** `<>...</>`, which adds no DOM node |
| Close every tag | `<img />`, `<br />` |
| JavaScript names | `className`, `htmlFor`, `onClick`, `tabIndex`; `aria-*` and `data-*` keep dashes |
| `style` takes an object | `style={{ color: "red", fontSize: 20 }}` |
| `{}` takes an **expression** | Use a ternary, `&&` or `map`; put `if` and `for` before `return` |

| Value in `{}` | On screen |
|---|---|
| String, number, also `0` and `NaN` | Shown |
| `true`, `false`, `null`, `undefined` | Nothing |
| Array of elements | Every item |
| Plain object | Error: Objects are not valid as a React child |

**Trap:** `{items.length && <List />}` prints `0` for an empty list. Write `items.length > 0 && ...`.

JSX **escapes** text in `{}`, so a string containing `<img onerror=...>` appears as harmless text. `dangerouslySetInnerHTML` skips that protection (see 5.14).

## 4.4 Components, props and composition

:::tip[In simple words]
A component is a LEGO brick: a small function that returns a piece of screen. Props are the settings you order it with.
:::

:::note[Technical definition]
A **component** is a function with a **capitalised** name that takes one `props` object and returns a React node. Props flow **one way, parent to child**, and are **read-only**.
:::

```jsx
function Card({ username, btnText = "visit me" }) {
  return <div><h1>{username}</h1><button>{btnText}</button></div>;
}
// <Card username="hitesh" /> shows the default "visit me"
```

- **Capital letter.** `<card />` creates a DOM tag called `card`. `<Card />` refers to your function.
- **Element or component.** `<Card />` is an element whose `type` is the function `Card`. Let React call it. Calling `Card()` yourself merges its hooks into the parent.
- **Defaults** apply only when the prop is missing or `undefined`, not for `null`, `0` or `""`. `defaultProps` on function components no longer works in React 19.
- **Any value** can be a prop. Strings may use quotes, everything else uses braces, and `isAdmin` alone means `true`.
- `return` followed by a line break returns `undefined`; open a parenthesis first.

**Composition** means nesting components. JSX between the tags arrives as **`children`**, and any other prop can hold JSX too, which gives named slots:

```jsx
<Panel title="Sources" actions={<button>Add</button>}>
  <p>No sources yet.</p>
</Panel>
```

**Trap:** Never declare a component inside another component. Each render creates a new function, so React sees a new type, unmounts the old one and loses its state and input focus.

## 4.5 State

:::tip[In simple words]
A plain variable is a note on scrap paper. State is a locker that React keeps for your component.
:::

:::note[Technical definition]
`useState(initial)` returns the value for this render and a **set function**. Calling it queues the next value and **requests a re-render**. The state belongs to the component's position in the tree, so each instance has its own.
:::

A local variable fails twice: changing it schedules no render, and the next render creates it again.

**State is a snapshot.** Within one render, a state variable is a constant. Handlers and timers keep the values of the render that created them. **Batching** means React queues all updates of one event and renders once. Since React 18 with `createRoot`, this also covers promises and timeouts.

```jsx
const [n, setN] = useState(15);

const replace = () => { setN(n + 1); setN(n + 1); console.log(n); };
const update = () => { setN(p => p + 1); setN(p => p + 1); };
```

Checked: from 15, `replace` logs `15` and gives **16**, because both calls say "replace with 16". From 15, `update` gives **17**, because each **updater function** receives the result of the one before. Use an updater when the next value depends on the previous one. If you need the new value at once, compute `const next = n + 1` first. `flushSync` forces an immediate DOM update; it is rarely needed.

**State is immutable.** React compares old and new values with `Object.is`, which checks the reference, not the contents. The set function also **replaces**; it does not merge.

```jsx
setUser(u => ({ ...u, address: { ...u.address, city: "Delhi" } }));
setTodos(p => [...p, todo]);                                   // add
setTodos(p => p.filter(t => t.id !== id));                     // remove
setTodos(p => p.map(t => t.id === id ? { ...t, done: true } : t)); // change
```

Spread copies one level, so copy every level on the path you change. Avoid `push`, `splice` and `sort`; use `toSorted` and `toSpliced`.

| Now | You set | Re-render? |
|---|---|---|
| `0` | `0` | No, although React may call the component once more |
| `{ v: 0 }` | A new `{ v: 0 }` | Yes; the DOM stays untouched |
| `user` | The same `user`, mutated | **No**: the change does not appear |

**Keep state minimal.** Compute derived values during render: `const total = price * qty`. For an expensive start value pass the function: `useState(readStorage)`. Writing `useState(readStorage())` calls it on every render.

## 4.6 Rendering, StrictMode and purity

:::tip[In simple words]
You order (trigger), the kitchen cooks (render), the waiter serves (commit).
:::

:::note[Technical definition]
An update has three steps. **Trigger:** first render or state update. **Render:** React calls your components to compute the next tree. **Commit:** React applies the differences to the DOM. Then the browser **paints**.
:::

"Re-render" means that React **called your function again**. It does not mean that the DOM changed.

A component re-renders when its state changes, when a context it reads changes (see 5.7), or when its parent re-renders. Changed props are not a separate cause: they come from the parent's render. Siblings and the parent of the changed component are not re-rendered. Elements received as `children` were created higher up, so React can skip them when only the wrapper's state changes.

Rendering must be **pure**: same props, state and context give the same JSX, with no side effects. **StrictMode**, in development only, checks this:

| StrictMode in development | Exposes |
|---|---|
| Calls components, updaters and initialisers twice | Impure rendering |
| Runs effects as setup, cleanup, setup on mount | Missing cleanup |

Production does neither. Two requests in the Network tab during development are therefore normal. Fix the cleanup; do not remove StrictMode.

## 4.7 Reconciliation, keys and Fiber

:::tip[In simple words]
React plays "spot the difference" between the old and the new drawing, then repaints only what differs.
:::

:::note[Technical definition]
The **virtual DOM** is the in-memory tree of React elements. **Reconciliation** compares the new tree with the previous one in O(n), using two assumptions: different types give different trees, and **keys** identify children among their siblings.
:::

| Same position, compared by type and key | React does |
|---|---|
| Same type and key | Keeps the instance, state and DOM node; updates props |
| Different type or key | Unmounts the old subtree (state lost), mounts a new one |

The virtual DOM is **not** automatically faster than hand-written DOM code. Its value is declarative code that is fast enough. It is not the Shadow DOM, a browser feature for isolation.

**Keys.** A key must be stable and unique among siblings, such as a database id.

Checked with an uncontrolled note box in each row: type "urgent" beside Milk, then insert Bread at the top.

| Key | Where "urgent" is after the insert |
|---|---|
| `key={index}` | Beside **Bread**: wrong row |
| `key={item.id}` | Beside **Milk**: correct |

- An index is acceptable only if the list never reorders, filters or inserts, and rows hold no state.
- `Math.random()` as a key remounts every row on every render.
- `key` is not passed to your component. Use `<Fragment key={id}>` when one item returns several siblings.
- **Reset on purpose:** `<ProfileForm key={userId} />` gives each user a fresh form.

**Fiber** (since React 16) is the reconciler. Each component or DOM node has a fiber: an object with links to `child`, `sibling` and `return` (parent). It is a **unit of work**, so React can pause after any fiber. React builds a **work-in-progress** tree beside the **current** one and swaps them at commit.

| Phase | Interruptible? |
|---|---|
| Render | Yes, for transitions and deferred values; ordinary urgent updates run without a pause |
| Commit | No, so the user never sees a half-updated screen |

**A tiny React.** The course writes `customRender`: take `{ type, props, children }`, call `document.createElement`, set attributes, append. Make it recursive and call `type` when it is a function, and it renders nested components, but without state or updates.

## 4.8 Lists, conditions and events

```jsx
function Results({ loading, items, onDelete }) {
  if (loading) return <p>Loading...</p>;
  if (items.length === 0) return <p>No results</p>;
  return (
    <ul>
      {items.map(item => (
        <li key={item.id}>
          {item.name} <button onClick={() => onDelete(item.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}
```

`map` with braces needs a `return`; `forEach` cannot build a list.

Handlers get a **SyntheticEvent**, a wrapper with the usual `target`, `preventDefault()` and `stopPropagation()`. They cancel the browser's action and stop **bubbling** to parents. `onClickCapture` runs before the children's handlers. `return false` does not prevent the default.

**Trap:** `onClick={remove(id)}` calls the function during render. If it sets state there, React stops with "Too many re-renders". Pass `() => remove(id)`.

**Lifting state up:** when two components need the same data, move it to their closest common parent. The value goes down as a prop, and a callback goes down so a child can ask for a change. This gives a **single source of truth**. For prop drilling see 5.5.

## 4.9 Forms

:::tip[In simple words]
In a controlled input, the box shows what your state says. In an uncontrolled one, the box keeps its own text until you ask.
:::

:::note[Technical definition]
A **controlled** input takes `value` (or `checked`) from state and reports edits through `onChange`. An **uncontrolled** input keeps its value in the DOM; you give `defaultValue` and read it through a ref or `FormData`.
:::

```jsx
function handleChange(e) {               // one handler for a whole form
  const { name, type, value, checked } = e.target;
  setForm(p => ({ ...p, [name]: type === "checkbox" ? checked : value }));
}
```

| Case | Remember |
|---|---|
| Checkbox | Set `checked`, read `e.target.checked` |
| Radio | Set `checked={plan === "a"}`, read `e.target.value` |
| Number and range input | `e.target.value` is a **string** |
| File input | Always uncontrolled: `e.target.files` |
| `value` without `onChange` | Read-only box and a development warning |
| `useState()` then a string | "Uncontrolled to controlled" warning; start with `""` |
| `onSubmit` | Call `e.preventDefault()` to stop the page reload |

Control an input when you need its value while the user types. Otherwise read it on submit. Big forms often use react-hook-form (see 5.12).

**React 19 form actions.** `<form action={fn}>` calls `fn` with the `FormData`. `useActionState` adds the last result and a pending flag:

```jsx
const [message, formAction, isPending] = useActionState(
  async (previous, formData) => {
    await saveEmail(formData.get("email"));   // your API call
    return "Saved";
  }, "");

return (
  <form action={formAction}>
    <input name="email" type="email" required />
    <button disabled={isPending}>Subscribe</button>
    <p>{message}</p>
  </form>
);
```

**Trap:** React resets uncontrolled fields when the action finishes, also when you **return** a validation error (checked). Return the typed values and use them as `defaultValue`. A `<select>` ignores a changed `defaultValue`; also give it `key={state.value}`.

## 4.10 Hooks and their rules

:::tip[In simple words]
A component function forgets everything between runs. A Hook plugs it into something that React keeps for it.
:::

:::note[Technical definition]
A **Hook** is a function starting with `use` that lets a component use React features. Its data sits on the component's fiber and is matched **by call order**.
:::

1. Call Hooks at the **top level**: not in conditions, loops, nested functions or after an early `return`.
2. Call them only from components or custom Hooks.

The reason is the order: skip one call and all later calls read the wrong slot. React then usually throws "Rendered fewer hooks than expected" or "Rendered more hooks than during the previous render". `mini-hooks.mjs` shows the wrong slot in a simplified teaching model:

```text
nick Ash, age 30
nick -, age Ash <- age read the slot of nick
```

Put the condition inside the Hook instead. The exception is `use` (React 19), which reads a context or a promise and may be called in conditions and loops. The lint plugin `eslint-plugin-react-hooks` checks both rules.

:::caution[Good to know]{icon="add-document"}
If an early return comes before **every** Hook, React 19.3 threw no error in our test. The state was silently lost instead.
:::

## 4.11 Effects

:::tip[In simple words]
Rendering draws the picture. An effect is what you do after it hangs on the wall: plug in a cable, start a timer, call a server.
:::

:::note[Technical definition]
`useEffect(setup, deps)` **synchronizes a component with an external system**. React runs `setup` after commit. The function that `setup` returns is the **cleanup**.
:::

| You write | Effect runs |
|---|---|
| `useEffect(fn)` | After every commit |
| `useEffect(fn, [])` | After mount only |
| `useEffect(fn, [a, b])` | After mount, then when `a` or `b` changes by `Object.is` |

An effect with `[id]` that logs its steps, checked with id 1, then id 2, then unmount:

```text
render 1, effect 1, render 2, cleanup 1, effect 2, cleanup 2
```

The new render comes **before** the old cleanup, and the cleanup sees the old values. Mounting in StrictMode (development) gives `render 1, render 1, effect 1, cleanup 1, effect 1`.

| Effect starts | Cleanup does |
|---|---|
| `setInterval`, `addEventListener` | `clearInterval`, `removeEventListener` (same function) |
| WebSocket, subscription | Close, unsubscribe |
| `fetch` | Abort, or ignore the late result |

**Fetching.** Responses can arrive in the wrong order: a slow answer for USD can overwrite the newer one for EUR. This is a **race condition**. Cancel in the cleanup:

```jsx
useEffect(() => {
  const controller = new AbortController();
  fetch(url, { signal: controller.signal })
    .then(res => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`); // 404 does not reject
      return res.json();
    })
    .then(json => { setData(json); setError(null); })
    .catch(err => { if (err.name !== "AbortError") setError(err); });
  return () => controller.abort();
}, [url]);
```

The effect function itself cannot be `async`, because it would return a promise instead of a cleanup. If a client cannot abort, set `ignore = true` in the cleanup and check it before `setData`. Real apps should use TanStack Query (chapter 7) or a loader (see 5.4).

### Traps

- **Object dependency.** `const options = {...}` in the body is new on every render, so `[options]` runs every time. If the effect also sets state, it loops forever. Create the object inside the effect and depend on primitives.
- **Stale closure.** `setInterval(() => setCount(count + 1), 1000)` with `[]` keeps `count = 0`. After three ticks the screen shows **1**. With `setCount(c => c + 1)` it shows **3** (checked).
- **Do not silence the lint rule.** The code inside the effect decides the dependencies. Set functions and ref objects are stable.

You might not need an effect:

| Work is caused by | Put it in |
|---|---|
| Props or state (a full name, a filtered list) | The render body |
| A click or submit | The event handler |
| A new item that must reset all state | A changed `key` |
| The component being on screen | An effect |

`useLayoutEffect` runs after the DOM update but **before paint**, to measure without flicker; it blocks painting. `useEffectEvent` (stable since React 19.2) wraps code that must read the latest props without restarting the effect: a chat reconnects when `roomId` changes, not when `muted` changes. Do not list it as a dependency or pass it to other components.

## 4.12 Refs

:::tip[In simple words]
A pocket notebook. Writing in it does not redraw the screen.
:::

:::note[Technical definition]
`useRef(initial)` returns one stable object `{ current }`. Changing `current` **does not trigger a render**. With `ref={r}`, React stores the DOM node in it at commit.
:::

| | State | Ref |
|---|---|---|
| Survives renders | Yes | Yes |
| Change re-renders | Yes | No |
| Use | What the user sees | DOM nodes, timer ids, sockets |

Do not read or write a ref during rendering, except for one-time setup. In React 19, `ref` is an ordinary prop, so new code does not need `forwardRef`.

The course's **password generator** selects its field with `passwordRef.current?.select()` and copies with `navigator.clipboard.writeText`, which needs HTTPS or localhost.

:::caution[Good to know]{icon="add-document"}
That generator uses `Math.floor(Math.random() * str.length + 1)`, which never picks index 0 and can pass the end, so some passwords are too short. Remove the `+ 1`, and use `crypto.getRandomValues` for real passwords.
:::

## 4.13 Memoization

:::tip[In simple words]
Remember an answer until the question changes.
:::

:::note[Technical definition]
`useMemo(fn, deps)` caches the **value** that `fn` returns. `useCallback(fn, deps)` caches the **function** itself. `memo(Component)` skips a render caused by the parent when every prop is equal by `Object.is`.
:::

They work as a team. Checked over a mount and two parent clicks: a `memo` row with an inline `() => {}` prop rendered 3 times; with `useCallback`, once. `memo` does not stop renders from the component's own state or from context.

Memoize a measurably slow calculation, a prop of a `memo` child, or a value used as a dependency. In the password generator, `useCallback` stops the effect that depends on the function from looping.

Profile first, move state down, then memoize. The **React Compiler** (1.0 since October 2025) is an optional **build step** that memoizes automatically, if the code follows the Rules of React.

## 4.14 Reducers and custom Hooks

:::tip[In simple words]
Instead of editing the books yourself, you send a note saying what happened, and one clerk updates them.
:::

:::note[Technical definition]
`useReducer(reducer, initial)` returns `[state, dispatch]`. The **reducer** is a pure function `(state, action) => newState`.
:::

```js
function todoReducer(todos, action) {
  switch (action.type) {
    case "added":
      return [...todos, { id: action.id, text: action.text, done: false }];
    case "deleted":
      return todos.filter(t => t.id !== action.id);
    default:
      throw new Error(`Unknown action: ${action.type}`);
  }
}
```

Use it when several values change together or transitions are complex. One `status` field (`idle`, `loading`, `success`, `error`) prevents impossible mixes such as loading and error together. It is easy to test without React: see `todo-reducer.mjs`.

A **custom Hook** is a function starting with `use` that calls other Hooks. It shares **logic, not state**: two calls of `useToggle()` have two separate values.

The course's `useCurrencyInfo(currency)` fetches rates in an effect with `[currency]`. It lacks a `res.ok` check, an abort and an error value. Its URL returned 404 in December 2026; the project moved to `exchange-api`.

## 4.15 Other Hooks and React 19 actions

| Hook | Use |
|---|---|
| `useTransition` | Marks an **update** as non-urgent and gives `isPending` |
| `useDeferredValue` | Lets a **value** lag behind, so typing stays fast; pair it with a `memo` list. For thousands of rows also render only the visible ones (**virtualization**) |
| `useActionState` | Result and pending flag of an action (see 4.9) |
| `useFormStatus` | From `react-dom`: pending state of the **parent** form; call it in a child of the form |
| `useOptimistic` | A temporary value while an action runs; the real value returns when it ends |
| `use` | Reads a context, or a **cached** promise together with `<Suspense>` |
| `useSyncExternalStore` | Subscribes safely to data outside React, such as `navigator.onLine` |
| `useId` | A unique id to link `label` and `input`; not for list keys |

An **Action** is a function run in a transition; it may be async. State set after an `await` is not part of the transition automatically, so wrap it in `startTransition` again.

**Errors.** An **error boundary** catches errors thrown while rendering its subtree and shows a fallback. It is a class component or a library such as `react-error-boundary`. For event handlers and ordinary async code use `try`/`catch`. Errors thrown in an Action (`useActionState`, `startTransition`) do reach the boundary and replace the whole form, so catch the expected ones there and return a message.

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [JavaScript](https://github.com/hiteshchoudhary/js-hindi-youtube) by Hitesh Choudhary, [TypeScript](https://github.com/hiteshchoudhary/typescript-youtube-22) by Hitesh Choudhary, and [React](https://github.com/hiteshchoudhary/chai-aur-react) by Hitesh Choudhary, with corrections and additions.

</div>
