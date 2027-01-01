---
title: "Frontend cheat sheet"
description: "Frontend cheat sheet: JavaScript, TypeScript, React, Vite and TanStack Query."
sidebar: {"label":"Cheat sheet","order":4}
head: [{"tag":"style","content":"html:root{--hue:210}"}]
---

<nav class="doc-tabs" aria-label="Frontend documents" data-pagefind-ignore><a href="/frontend/handbook/">Handbook</a><a href="/frontend/interview/">Interview</a><a href="/frontend/visual/">Visual guide</a><a href="/frontend/cheatsheet/" aria-current="true">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>React 19, TypeScript 7 and Vite 8</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Frontend_Revision_Cheat_Sheet.pdf">Cheat sheet PDF</a></p>

Everything on a few pages for the night before.

## JavaScript: values, data and functions

| Topic | Remember |
|---|---|
| Types | 7 primitives plus object |
| Falsy | `false 0 -0 0n "" null undefined NaN` |
| `+` | A string on either side joins |
| `??` | Falls back only for `null`, `undefined` |
| Copy | Spread one level; `structuredClone` deep, no functions |
| Before the line | function ready; `var` undefined; `let`, `const`, `class` throw |
| Closure | Function plus its outer variables |
| Default value | Only for `undefined` |
| Mutate | `push pop shift unshift splice sort reverse fill` |
| Copy instead | `toSorted toReversed toSpliced with` |
| `for...of`, `for...in` | Values, keys |
| Empty array | `some` false, `every` true |
| Module | Runs once, strict |

**Numbers:** safe integers to 2^53 - 1; `Date` months 0 to 11, weekday 0 is Sunday; random integer `Math.floor(Math.random() * (max - min + 1)) + min`.

**Traps:** `typeof null` is `"object"`; `[10, 1, 5].sort()` gives `[1, 10, 5]`; `Number("")` is 0; `null >= 0` is true but `null == 0` is false; `freeze` is shallow; `forEach` does not wait; arrow braces need `return`; date-only strings are UTC.

## JavaScript: DOM, async and prototypes

| Topic | Remember |
|---|---|
| Order | Sync code, all microtasks, one task |
| Microtasks | `then`, `await`, `queueMicrotask` |
| `all`, `allSettled` | All succeed, all reports |
| `race`, `any` | First settled, first success |
| `fetch` | 404 does not reject; check `res.ok` |
| Cancel | `AbortController`, `AbortSignal.timeout` |
| Origin | Scheme, host, port |
| Events | Capture, target, bubble |
| `target`, `currentTarget` | Origin, listener's element |
| Debounce, throttle | After a pause, once per interval |
| `this` | `new`, explicit, dot, default; arrow: outer |
| `call`, `apply`, `bind` | Commas now, array now, later |
| `new` | Create, link, run, return |
| Lookup | Instance, prototype, `Object.prototype`, `null` |

**Numbers:** long task over 50 ms; nested timers at least 4 ms; `localStorage` about 5 MiB; cookie about 4 KB.

**Traps:** `forEach` does not wait; `return` without `await` skips `catch`; `innerHTML` runs `onerror`; `localStorage` is readable by any script; CORS is fixed on the server; bare `obj.method` loses `this`; each `bind` is a new function; `freeze` is shallow.

## TypeScript

| Topic | Remember |
|---|---|
| Types | Erased; validate outside data |
| `any`, `unknown` | Off, check first |
| `never`, `void` | No value, ignore result |
| `const`, `let` | `"GET"`, `string` |
| `as const`, `satisfies` | Exact and readonly, check only |
| `x as T`, `x!` | No run-time check |
| `A \| B`, `A & B` | Shared members, all members |
| Exhaustive | Rest to `never`; `Record<Status, V>` |
| `interface`, `type` | Merges, names anything |
| `keyof T`, `T[number]` | Keys, element type |
| `Omit`, `Exclude` | Properties, union members |
| `private`, `#x` | Compile time, run time |

| React | Write |
|---|---|
| Children | `ReactNode` |
| Native props | `ComponentProps<"input">` |
| Events | `ChangeEvent`, `SubmitEvent` |
| Empty state | `useState<User \| null>(null)` |
| Pair from hook | `as const` |

**Numbers:** `strict` default since 6.0; Node strips types without a flag from 22.18; `satisfies` 4.9; inferred guards 5.5.

**Traps:** `tsc` writes JavaScript despite errors; Vite never checks; `readonly` is shallow; `nums[10]` has type `number`; tuples allow `push`; `typeof null` is `"object"`; `if (x)` drops `0`; `Omit` ignores typos; enums are not erasable.

## React: components, state and hooks

| Topic | Remember |
|---|---|
| Update | Trigger, render, commit, paint |
| Re-render | Own state, context, parent |
| State | Snapshot, batched, immutable |
| From previous | `setN(p => p + 1)` |
| Key | Stable id; change it to reset |
| Effect array | None: every commit; `[]`: mount; `[a]`: `a` changed |
| Cleanup | Before next setup, and on unmount |
| StrictMode | Development only: double render, extra effect cycle |

| Hook | For |
|---|---|
| `useRef` | DOM node, timer id; no render |
| `useMemo`, `useCallback` | Cache a value, a function |
| `useLayoutEffect` | Measure before paint |
| `useReducer` | Values that change together |
| `useTransition` | Non-urgent update |
| `useActionState` | Form result and pending |

**Numbers:** from 0, `setN(n + 1)` twice gives 1, with updaters 2; `createRoot` and full batching since 18; `use` and `ref` as a prop since 19.

**Traps:** `items.length &&` prints 0; `onClick={f(x)}` runs in render; async effect function; `push` then set; component inside a component; missing `res.ok`; `value` without `onChange`; random key.

## React: router, context, Redux and a full app

| Need | Use |
|---|---|
| Layout | Layout route plus `<Outlet />` |
| `/users/:id`, `?page=2` | `useParams`, `useSearchParams` (strings) |
| Fetch, submit | `loader`, `action` |
| Unknown URL, errors | `path: "*"`, `ErrorBoundary` |
| Refresh 404 | Server falls back to `index.html` |
| Guard | checking, in, out |

| Data | Home |
|---|---|
| Server | TanStack Query, RTK Query |
| Theme, user | Context |
| Changes often | Zustand, Redux Toolkit |

| Redux Toolkit | Remember |
|---|---|
| `createSlice` | Immer draft: mutate or return |
| `useSelector` | Renders when the result differs by `===` |
| `unwrap()` | Makes a failed thunk throw |
| Tags | Query provides, mutation invalidates |

**Numbers:** RTK Query keeps unused data 60 s; Appwrite id up to 36 characters.

**Traps:** `memo` does not stop context; new `value` object each render; missing `Outlet`; param change keeps state; parent loader does not guard children; `VITE_` values are public; guards are not security; sanitize HTML before parsing; delete the old image last.

## Vite

| Topic | Remember |
|---|---|
| Vite | Dev server plus production build |
| Dev | Native ES modules, transform on request |
| Pre-bundling | Packages to ESM, merged, dev only |
| HMR | WebSocket, swap one module |
| Fast Refresh | Keeps state; export components only (safe habit) |
| Vite 8 | Rolldown, Oxc; before: esbuild, Rollup |
| Types | Stripped, not checked; run `tsc` |
| `VITE_` | Public, string, fixed at build |
| Config env | `loadEnv` |
| Proxy | Dev and preview only |
| Smaller load | `lazy(() => import(...))` |
| Vendor chunk | Better cache, not smaller |
| `/assets/*` | One year, `immutable` |
| `index.html` | `no-cache` |
| Sub-path | `base` |

**Numbers:** dev 5173; preview 4173; inline under 4096 bytes; warning over 500 kB; Node 20.19+ or 22.12+.

**Traps:** `"false"` is truthy; secrets never in `VITE_`; refresh gives 404 without the SPA fallback; `/src/assets/x.png` as a string breaks after the build; Linux file names are case sensitive; `preview` is not a server for production; an old tab needs `vite:preloadError`.

## TanStack Query

| Topic | Remember |
|---|---|
| Purpose | Server state: cache, dedupe, refetch, retry |
| Key | Array with every variable used |
| `queryFn` | Return data or throw |
| `isPending` | No data yet |
| `isFetching` | A request is running |
| `isLoading` | Both |
| `invalidateQueries` | Prefix; stale; refetch active |
| `setQueryData` | Immutable write, no request |
| Optimistic | Cancel, snapshot, write, restore, invalidate |
| Dependent | `skipToken`, `enabled` |
| Dynamic list | `useQueries` |
| Pages | `placeholderData: keepPreviousData` |
| Feed | `getNextPageParam`; null ends |
| Early | `prefetchQuery` |
| Logout | End session, `clear()` |
| Tests | New client, `retry: false` |

| Default | Value |
|---|---|
| `staleTime` | 0 |
| `gcTime` | 5 min |
| Query retry | 3 (1, 2, 4 s); server 0 |
| Mutation retry | 0 |
| Mount, focus, reconnect | Refetch if stale |

**Traps:** stale data is still shown; `fetch` 404 is no error; `mutateAsync` needs `catch`; `mutate()` callbacks run only for the last call; unmount aborts only if `signal` is used; `"static"` ignores invalidation; `useQuery` has no `onSuccess` in v5.

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [JavaScript](https://github.com/hiteshchoudhary/js-hindi-youtube) by Hitesh Choudhary, [TypeScript](https://github.com/hiteshchoudhary/typescript-youtube-22) by Hitesh Choudhary, and [React](https://github.com/hiteshchoudhary/chai-aur-react) by Hitesh Choudhary, with corrections and additions.

</div>
