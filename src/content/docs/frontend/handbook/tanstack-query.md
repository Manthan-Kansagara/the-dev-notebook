---
title: "TanStack Query"
description: "A smart assistant for data that lives on a server. You say what you want and how to get it. It fetches, remembers, shares and refreshes."
head: [{"tag":"title","content":"TanStack Query | Frontend notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"7. TanStack Query","order":7}
---

<nav class="doc-tabs" aria-label="Frontend documents" data-pagefind-ignore><a href="/frontend/handbook/" aria-current="true">Handbook</a><a href="/frontend/interview/">Interview</a><a href="/frontend/visual/">Visual guide</a><a href="/frontend/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>React 19, TypeScript 7 and Vite 8</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Frontend_Learning_Handbook.pdf">Handbook PDF</a></p>

Checked with **TanStack Query 5.109**. Results come from real runs of `@tanstack/query-core`. React snippets are fragments. `useEffect` is in chapter 4; Redux is in chapter 5.

## 7.1 What it is

:::tip[In simple words]
A smart assistant for data that lives on a server. You say what you want and how to get it. It fetches, remembers, shares and refreshes.
:::

:::note[Technical definition]
**TanStack Query** (formerly React Query) is an **asynchronous state manager**. It keeps a client-side **cache** of async results, indexed by **query keys**, and handles deduplication, background refetching, retries and garbage collection.
:::

It is **not** an HTTP client: it calls *your* function, which may use `fetch` or `axios`.

| | Client state | Server state |
|---|---|---|
| Owner | The browser tab | The server |
| Changes without you? | No | Yes, other users write too |
| Needs loading, caching, refreshing? | No | Yes |
| Examples | Theme, open dialog, form draft | Users, tickets, orders |
| Tool | `useState`, Context, a store | TanStack Query |

It replaces the **server data** part of a Redux store. Real client state still needs React state or a store.

## 7.2 Why not fetch in useEffect

:::tip[In simple words]
You can cook every meal from zero, but then you also wash every pot.
:::

:::note[Technical definition]
An effect only synchronises with an outside system. Cancellation, caching, deduplication, retries and error state are your own work.
:::

A simple fetch in `useEffect` has six gaps: an old slow answer can overwrite a new one (**race condition**); a 404 or 500 is stored as data; `loading` is not reset when the input changes; the old error stays; nothing is cached; and two components send two requests.

With a query, each input has its **own cache entry**, so a late answer for `open` cannot appear on the screen for `closed`.

## 7.3 Setup and the first query

:::tip[In simple words]
One memory box for the whole app. A query is a question with a name (the key) and a way to answer it (the function).
:::

:::note[Technical definition]
A **QueryClient** owns the caches, and `QueryClientProvider` puts it on React context. `useQuery` creates an **observer** that subscribes the component to the entry of its `queryKey`.
:::

```tsx
// main.tsx: the client is created once, outside every component
const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 30_000 } },
});
root.render(
  <QueryClientProvider client={queryClient}><App /></QueryClientProvider>,
);

// a component
const { data, isPending, error } = useQuery({
  queryKey: ["users", id],
  queryFn: () => getUser(id),
});
```

On this call: no data means fetch. Cached data is shown **at once** and refetched in the background only if it is stale. When the last observer leaves, the cleanup timer starts.

**Deduplication:** three observers of one key caused **one** request. So each component asks for what it needs, with no props to pass.

`new QueryClient()` in a component body makes an empty cache on each render. If it must live inside, use `useState(() => new QueryClient())`. The Devtools show every key and state, and are left out of production builds by default.

## 7.4 Query keys

:::tip[In simple words]
The key is the address of a drawer. Different question, different drawer.
:::

:::note[Technical definition]
A **query key** is an array of serialisable values, hashed to identify one entry. **Object property order does not matter; array order does.**
:::

| Compared keys | Same entry? |
|---|---|
| `["t", {a: 1, b: 2}]`, `["t", {b: 2, a: 1}]` | Yes |
| `["t", {a: 1}]`, `["t", {a: 1, b: undefined}]` | Yes |
| `["t", 1]`, `["t", "1"]` | No |
| `["t", 1, 2]`, `["t", 2, 1]` | No |

**Golden rule: every variable that the query function uses belongs in the key.** Changing the key is also how you fetch something else; do not call `refetch()` for that. Keys are hierarchical, so build them in one place, a **key factory**:

```ts
export const todoKeys = {
  all: ["todos"] as const,
  list: (status: string) => ["todos", "list", { status }] as const,
  detail: (id: number) => ["todos", "detail", id] as const,
};
```

**Trap:** `Date.now()` in a key gives a new entry on every render and endless fetching. Never put a token in a key: the Devtools show keys. Do not share a key between `useQuery` and `useInfiniteQuery`; the data shapes differ.

## 7.5 Query functions and queryOptions

:::tip[In simple words]
The function must return the data or throw.
:::

:::note[Technical definition]
A **query function** returns a promise. It receives a context with `queryKey`, `signal`, `client`, `meta` and, for infinite queries, `pageParam`. A result of `undefined` is treated as an error.
:::

```ts
async function getTodo(id: number, signal?: AbortSignal): Promise<Todo> {
  const res = await fetch(`/api/todos/${id}`, { signal });
  if (!res.ok) throw new Error(`HTTP ${res.status}`); // fetch does not reject on 500
  return res.json();
}

export const todoQuery = (id: number) =>
  queryOptions({
    queryKey: todoKeys.detail(id),
    queryFn: ({ signal }) => getTodo(id, signal),
    staleTime: 60_000,
  });
```

`queryOptions` keeps key, function and timings together, typed, for `useQuery`, `prefetchQuery` and `getQueryData`. Return `null` when there is no data. A `catch` that only logs hides the error, so throw it again.

## 7.6 Status flags

:::tip[In simple words]
Two questions: do I have data? Is a request running?
:::

:::note[Technical definition]
**`status`** is `pending` (no data yet), `error` or `success`. **`fetchStatus`** is `fetching`, `paused` (offline) or `idle`.
:::

| Situation | `isPending` | `isFetching` | `isLoading` |
|---|---|---|---|
| First load | true | true | true |
| Disabled, no data | true | false | false |
| Background refresh | false | true | false |
| Finished with data | false | false | false |

`isLoading` is `isPending && isFetching`. Offline without data is `pending` and `paused`.

**Trap:** after a failed **background** refetch, `isError` is true and `data` still holds the last good value. Check `data` first and add a small warning. A spinner tied to `isFetching` also hides the list on every refresh.

## 7.7 staleTime and gcTime

:::tip[In simple words]
`staleTime` is the best-before date. `gcTime` is how long an unused item stays in the cupboard.
:::

:::note[Technical definition]
**`staleTime`** is how long after a fetch the data counts as **fresh**; fresh data causes no automatic refetch. **`gcTime`** is how long an **inactive** entry (no observers) stays in memory.
:::

| | `staleTime` | `gcTime` |
|---|---|---|
| Default | **0**: stale at once | **5 minutes** |
| Clock starts | When data arrives | When the last observer leaves |
| When it ends | Refetch on the next trigger | Entry deleted; next visit shows a spinner |

Stale does **not** mean deleted, and it does not mean "fetch now". Stale data is shown while a refetch runs: **stale-while-revalidate**.

With the defaults: mount at 0:00, leave at 0:10, return at 1:00 (old data at once, background refetch), leave at 1:30, entry removed at 6:30.

| Option value | Effect |
|---|---|
| `60_000` | Trusted for one minute |
| `Infinity` | Never stale by time; `invalidateQueries` still refetches it |
| `"static"` | Not refetched automatically, nor by `invalidateQueries`; only a manual `refetch()` does |

A global default of 30 to 60 seconds removes most surprises.

## 7.8 Refetching and polling

:::tip[In simple words]
When you come back to the page or the internet returns, it quietly looks for updates.
:::

:::note[Technical definition]
A **stale** query is refetched when a new observer mounts, the window gets focus, or the network reconnects. The options `refetchOnMount`, `refetchOnWindowFocus` and `refetchOnReconnect` default to `true`; `"always"` ignores freshness.
:::

API calls on a tab switch are a default, not a bug. Raise `staleTime` before you turn triggers off.

`refetch()` ignores `staleTime`. For polling, `refetchInterval` takes a number or a function, so it can stop by itself:

```ts
refetchInterval: (query) =>
  query.state.data?.some((d) => d.status === "processing") ? 2500 : false,
```

Polling pauses in a background tab unless `refetchIntervalInBackground` is true.

## 7.9 Retries and disabled queries

:::tip[In simple words]
If it fails, try again a few times and wait longer each time. If information is missing, do not ask yet.
:::

:::note[Technical definition]
In the browser a failed query is retried **3 times** by default, with delays of 1, 2 and 4 seconds (doubling, at most 30). On the server the default is 0. **`enabled: false`** or **`skipToken`** as `queryFn` stops automatic fetching.
:::

A real run made attempts at 0, 1, 3 and 7 seconds: **four attempts**, and the status stayed `pending` until the last one failed. So a broken endpoint shows a spinner for about 7 seconds.

Do not retry answers that will not change, such as 401, 404 or 422: `retry: (count, e) => !(e.status >= 400 && e.status < 500) && count < 2`.

:::caution[Good to know]{icon="add-document"}
408 and 429 are 4xx codes that may recover. If your API uses them, allow a retry and respect `Retry-After`.
:::

```ts
useQuery({
  queryKey: ["orders", userId],
  queryFn: userId ? () => getOrders(userId) : skipToken, // typed, no "!" needed
});
```

`refetch()` works with `enabled: false`, but not with `skipToken`, because there is no function. Invalidation does not fetch a disabled query.

## 7.10 Fewer renders

:::tip[In simple words]
Same data, same object, no new render.
:::

:::note[Technical definition]
**Structural sharing** keeps the references of unchanged parts of JSON data. **Tracked properties** re-render a component only for the fields it reads. **`select`** gives one observer a slice without changing the cache.
:::

After a refetch with identical data, a component that read only `data` did not render again. One with `const { data, ...rest }` rendered twice more, because the rest operator reads everything.

With `select: (todos) => todos.filter((t) => !t.done).length`, a component gets a number while the cache keeps the full list. Define expensive functions outside the component.

## 7.11 Mutations

:::tip[In simple words]
A query looks. A mutation changes: create, update, delete, pay.
:::

:::note[Technical definition]
A **mutation** is an async operation with a side effect on the server. It runs only when you call `mutate`, is not cached by key or deduplicated, and is **not retried** by default. Its status is `idle`, `pending`, `success` or `error`; `reset()` returns it to `idle`.
:::

```tsx
const addTodo = useMutation({
  mutationFn: createTodo, // takes one argument; pass an object for more
  onSuccess: () => queryClient.invalidateQueries({ queryKey: ["todos"] }),
});
addTodo.mutate({ title }, { onSuccess: () => setTitle("") });
// <button disabled={addTodo.isPending}>Add</button>
```

| | On `useMutation` | On `mutate()` |
|---|---|---|
| Runs | First, always | After the hook's callbacks |
| Component unmounted | Still runs | Skipped |
| Three quick calls | Runs three times | Only for the last call |
| Use for | Cache updates | Toast, redirect, closing a dialog |

The order is `onMutate`, `mutationFn`, `onSuccess` or `onError`, then `onSettled`. The value returned by `onMutate` reaches the later callbacks. Since v5.89 a last argument holds `client`, `meta` and `mutationKey`; older code uses the name `context` for the `onMutate` value.

- **`mutate`** returns nothing and reports errors through callbacks. **`mutateAsync`** returns a promise: use it to chain or combine calls, always with `try/catch`.
- Mutations with the same `scope: { id }` run one after another.
- Two hooks do not share state. Use `useMutationState` with a `mutationKey`.
- A repeated `POST` can create duplicates. For safe retries, send an **idempotency key**, and the backend returns the stored result.

## 7.12 Keeping the cache correct

:::tip[In simple words]
Put an "out of date" note on some drawers, or write the new value in yourself.
:::

:::note[Technical definition]
**`invalidateQueries`** marks every query that matches the **key prefix** as stale, whatever its `staleTime` (except `"static"`), and refetches the **active** ones. **`setQueryData`** writes to the cache with no request.
:::

`["todos"]` matches `["todos", 5]`, but not `["todo"]`, and not the other way round. `exact: true` or a `predicate` narrows the match. An inactive match refetches when it is next used.

**Return the promise** from `onSuccess`, and the mutation stays `pending` until the list is fresh. For several keys return `Promise.all([...])`.

| Method | Effect |
|---|---|
| `invalidateQueries` | Mark stale, refetch active, keep data |
| `refetchQueries` | Refetch matches now (not disabled or static ones) |
| `removeQueries`, `clear` | Delete matches, delete everything |
| `resetQueries` | Back to the initial state, refetch active |

Invalidate by default. Use `setQueryData` when the response already holds the new item and its place is clear. `setQueriesData` updates every matching list. `getQueryData` reads without subscribing: use it in handlers, not during render.

**Trap:** never edit cached data in place. Return new arrays: `(old) => old?.map((t) => (t.id === todo.id ? todo : t))`.

## 7.13 Optimistic updates

:::tip[In simple words]
Show the change before the server says yes. If it says no, undo it.
:::

:::note[Technical definition]
An **optimistic update** applies the expected result before the mutation settles, then **rolls back** on error and synchronises with the server.
:::

Good for likes and toggles, not for payments.

**The easy way** is to draw the pending item from `mutation.variables` while `isPending` is true. On failure it disappears, with no rollback code. React's `useOptimistic` is similar but has no server cache.

**Through the cache**, when many places read the data. Here the list lives at `["todos"]`; with a key factory, use exactly the key of the list on screen:

```ts
useMutation({
  mutationFn: (todo: Todo) => patchTodo(todo.id, { done: !todo.done }),
  onMutate: async (todo) => {
    await qc.cancelQueries({ queryKey: ["todos"] });           // 1. cancel
    const previous = qc.getQueryData<Todo[]>(["todos"]);       // 2. snapshot
    qc.setQueryData<Todo[]>(["todos"], (old) =>                // 3. write
      old?.map((t) => (t.id === todo.id ? { ...t, done: !todo.done } : t)));
    return { previous };                                       // 4. return it
  },
  onError: (_e, _todo, saved) => qc.setQueryData(["todos"], saved?.previous),
  onSettled: () => qc.invalidateQueries({ queryKey: ["todos"] }),
});
```

**Why cancel first?** A refetch that started earlier can finish late with old data. In the test, the value flickered (`true`, `false`, `true`) without the cancel and stayed `true` with it.

:::caution[Good to know]{icon="add-document"}
In a test, A failed while B was still running, and restoring A's snapshot also removed B's change. The final refetch repairs it. For busy lists, undo only the failed item, and invalidate only when `isMutating({ mutationKey })` is 1: "I am the last one".
:::

## 7.14 Cancellation and search

:::tip[In simple words]
If nobody wants the answer any more, hang up the phone.
:::

:::note[Technical definition]
Each fetch gets an **`AbortSignal`**. The network request stops only if your function **uses** the signal. `cancelQueries` also reverts the entry to its state before the fetch.
:::

| Event | Signal not used | Signal used |
|---|---|---|
| Unmount | Request finishes and is cached | Request aborted |
| `cancelQueries` | Cache reverted, request still runs | Aborted too |

Cancelling never undoes a write on the server. It does not work with the Suspense hooks. Mutations get no signal; pass your own `AbortController`.

**A search box:** debounce the text (see 1.13), put it in the key, pass `signal`, and use `skipToken` for very short text. `placeholderData: keepPreviousData` keeps the old results visible. It also shows them for a skipped query, so hide the list yourself when the text is too short.

## 7.15 Several queries

:::tip[In simple words]
Ask independent questions together. Wait only when one needs the other's answer.
:::

:::note[Technical definition]
Several `useQuery` calls run **in parallel**. A **dependent query** stays disabled until earlier data exists. **`useQueries`** handles a list whose length changes; its `combine` option merges the results.
:::

A dependent query is a **waterfall**: 300 ms for the user plus 200 ms for the orders is 500 ms; in parallel it would be about 300 ms. An endpoint like `/me/orders` removes the first trip.

**Trap:** two `useSuspenseQuery` calls in one component run one after the other, because the first suspends the component. Use `useSuspenseQueries`.

## 7.16 Pagination and infinite lists

:::tip[In simple words]
Keep page 1 on screen, slightly faded, until page 2 arrives.
:::

:::note[Technical definition]
With the page in the key, **`placeholderData: keepPreviousData`** shows the previous data with `isPlaceholderData: true`. **`useInfiniteQuery`** keeps `{ pages, pageParams }` in one entry.
:::

| | `placeholderData` | `initialData` |
|---|---|---|
| Written to the cache | No | Yes |
| Real data? | No | Yes; `staleTime` may skip the fetch |
| Use for | Previous page, a row from the list | Data you truly have |

| | Pages | Infinite |
|---|---|---|
| Hook | `useQuery`, one entry per page | `useInfiniteQuery`, one entry |
| Best for | Tables, shareable URLs | Feeds, chat history |

```ts
useInfiniteQuery({
  queryKey: ["feed"],
  queryFn: ({ pageParam, signal }) => getFeed(pageParam, signal),
  initialPageParam: 0,
  getNextPageParam: (last) => last.next_cursor, // null or undefined: no more pages
});
```

- Call `fetchNextPage` from a button, or from an `IntersectionObserver` on a marker below the list. Check `hasNextPage && !isFetching` first.
- A refetch loads **every** loaded page again, one by one. `maxPages` limits this; add `getPreviousPageParam` with it.
- **Offset** pages can repeat or skip rows when items are inserted. **Cursor** pages are stable and fast on big tables. Virtualise very long lists.

## 7.17 Prefetching and Suspense

:::tip[In simple words]
Guess the next click and fetch early.
:::

:::note[Technical definition]
**`prefetchQuery`** fills the cache, returns nothing and never throws. **`useSuspenseQuery`** lets the nearest `<Suspense>` show the loading state and an **error boundary** show errors, so `data` is always defined.
:::

| Method | Returns | On error |
|---|---|---|
| `prefetchQuery` | Nothing | Silent |
| `fetchQuery` | Data | Throws |
| `ensureQueryData` | Cached data, even if stale, or fetches | Throws; good for router loaders |

These calls do not retry by default. Prefetch on hover **and** focus, with a `staleTime`; with 0, the page refetches on mount. After a loader, still call `useQuery` to stay subscribed.

`useSuspenseQuery` has no `enabled`, `skipToken` or `placeholderData`. A key change shows the fallback again, unless you wrap it in `startTransition`. `QueryErrorResetBoundary` makes a "Try again" button work.

## 7.18 TypeScript

:::tip[In simple words]
Type the fetch function once; the rest follows.
:::

:::note[Technical definition]
`data` is inferred from the return type of `queryFn` or `select`. The default error type is `Error`; declare another one once through the `Register` interface.
:::

Do not write `useQuery<Todo[]>(...)`: one manual generic switches off the inference of the others. Types do not check what the server sends. Validate with a schema (for example Zod) in the query function, or generate types from FastAPI's OpenAPI document. Good layers: fetch functions, keys and options, components.

## 7.19 Login with FastAPI

:::tip[In simple words]
Log in, get a short-lived ticket, show it on each request, and get a new one when it expires.
:::

:::note[Technical definition]
The client sends a **JWT** as `Authorization: Bearer ...`. A longer-lived **refresh token**, best in an `HttpOnly` cookie, issues new access tokens. TanStack Query does no authentication; it caches `/me` and the data.
:::

| Token place | Survives reload | Injected script can read it | CSRF risk |
|---|---|---|---|
| Memory | No | Harder | No |
| `localStorage` | Yes | Yes | No |
| `HttpOnly` cookie | Yes | No | Yes: `SameSite` and CSRF defence |

Common design: access token in memory, refresh token in an `HttpOnly`, `Secure`, `SameSite` cookie.

1. One API helper adds the header and throws an `ApiError` with the status.
2. On 401 it refreshes and repeats the request **once**.
3. **Single-flight:** parallel 401s share one refresh promise, because a rotated refresh token used twice can look like theft.
4. The `/me` query uses `retry: false`.
5. On logout: call the backend, mark the session as ended, drop the token, leave the protected screens, then call `queryClient.clear()`. Otherwise the next user may see old data. The mark matters: a refresh or mutation that is still running must not store its result afterwards (tested). Clear again on login.

FastAPI's `OAuth2PasswordRequestForm` expects **form data**, so send `new URLSearchParams({ username, password })`, not JSON.

:::caution[Good to know]{icon="add-document"}
Logout must also call the backend to revoke the refresh token and delete its cookie. JavaScript cannot delete an `HttpOnly` cookie, so without this a reload logs the user in again.
:::

## 7.20 Errors, offline and tests

:::tip[In simple words]
Small problems next to the part that failed, big ones on a fallback screen, and one central place for messages.
:::

:::note[Technical definition]
Handle errors **locally** (`isError`), in a **boundary** (`throwOnError`), or **globally** with `onError` on `QueryCache` and `MutationCache`, which runs once per failed query, not once per component.
:::

FastAPI sends `{"detail": "..."}`, but for a validation error (422) `detail` is a **list** with `loc` and `msg`; handle both. React to 401 with a refresh or login, 403 with "no permission", 422 with field errors, and 5xx with a retry, then an error screen.

With the default `networkMode: "online"`, queries and mutations **pause** while offline and continue later.

**Tests:** a new `QueryClient` per test with `retry: false`, a fake server at network level (MSW), and `findBy...` or `waitFor`. A `retry` set on one query beats the test client's default, so set retries in client defaults.

## 7.21 Alternatives and version 5

:::tip[In simple words]
Pick the tool that fits the app you already have.
:::

:::note[Technical definition]
RTK Query and SWR are also server-state caches. Redux Toolkit manages client state in a store.
:::

- **RTK Query** fits an app that already uses Redux; it invalidates by tags. **SWR** is smaller.
- **Server Components and router loaders** fetch before rendering. Combine them: prefetch on the server and hydrate the client cache.
- Skip it for pure client state or one trivial request. For WebSocket or SSE events, write them with `setQueryData`.

| Version 4 | Version 5 |
|---|---|
| `useQuery(key, fn, opts)` | One object |
| `cacheTime` | `gcTime` |
| `loading`, `isLoading` | `pending`, `isPending`; `isLoading` has a new meaning |
| `keepPreviousData: true` | `placeholderData: keepPreviousData` |
| `onSuccess`, `onError` on `useQuery` | Removed; mutations keep them |
| `useErrorBoundary` | `throwOnError` |
| First page parameter optional | `initialPageParam` required |

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [JavaScript](https://github.com/hiteshchoudhary/js-hindi-youtube) by Hitesh Choudhary, [TypeScript](https://github.com/hiteshchoudhary/typescript-youtube-22) by Hitesh Choudhary, and [React](https://github.com/hiteshchoudhary/chai-aur-react) by Hitesh Choudhary, with corrections and additions.

</div>
