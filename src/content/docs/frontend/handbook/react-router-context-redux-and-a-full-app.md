---
title: "React: router, context, Redux and a full app"
description: "A normal website fetches a new book from the library on every click. A React app keeps one book in your hand and turns the page."
head: [{"tag":"title","content":"React: router, context, Redux and a full app | Frontend notes"},{"tag":"style","content":"html:root{--hue:210}"}]
sidebar: {"label":"5. React: router, context, Redux and a full app","order":5}
---

<nav class="doc-tabs" aria-label="Frontend documents" data-pagefind-ignore><a href="/frontend/handbook/" aria-current="true">Handbook</a><a href="/frontend/interview/">Interview</a><a href="/frontend/visual/">Visual guide</a><a href="/frontend/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>React 19, TypeScript 7 and Vite 8</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Frontend_Learning_Handbook.pdf">Handbook PDF</a></p>

This chapter uses **React Router 7**, **React 19** and **Redux Toolkit 2**. Results marked "checked" come from real renders with React Router 7.18, React 19.3, React-Redux 9.3 and Redux Toolkit 2.17 in a simulated DOM.

## 5.1 Client-side routing

:::tip[In simple words]
A normal website fetches a new book from the library on every click. A React app keeps one book in your hand and turns the page.
:::

:::note[Technical definition]
Client-side routing maps the current URL to a tree of components in the browser. Navigation uses the **History API** (`pushState`, `popstate`), so no new document is loaded.
:::

React Router 7 has three modes. Each one adds to the one before:

| Mode | Set up with | Adds |
|---|---|---|
| Declarative | `<BrowserRouter>`, `<Routes>` | Matching, links, params |
| Data | `createBrowserRouter`, `RouterProvider` | Loaders, actions, pending states |
| Framework | Data mode plus a Vite plugin | Route files, types, SSR |

Declarative mode suits an app that already fetches with TanStack Query. In version 7 import from `react-router` (and `RouterProvider` from `react-router/dom`). The old `react-router-dom` package only re-exports it, and version 8 removes it.

```jsx
const router = createBrowserRouter([
  { path: "/", Component: Layout, children: [
    { index: true, Component: Home },
    { path: "users", Component: Users },
    { path: "users/new", Component: NewUser },
    { path: "users/:id", Component: User },
    { path: "*", Component: NotFound },
  ] },
]);
createRoot(document.getElementById("root")).render(<RouterProvider router={router} />);
```

The course writes the same rules as JSX with `createRoutesFromElements`. Create the router **once, at module level**; inside a component every render would make a new one.

## 5.2 Layouts, links and navigation

A **layout route** renders shared UI and an **`<Outlet />`**, the hole where the matched child appears. The layout stays mounted while you move between its children. A route **without a path** adds a frame or a guard without adding a URL segment. `<Outlet context={...}>` passes data to children, read with `useOutletContext()`.

**Trap:** Without `<Outlet />` the URL changes and the child matches, but nothing of it appears and there is no error.

| Tool | Use |
|---|---|
| `<Link to>` | A real `<a>` that navigates without a reload. Use a plain `<a>` for other sites |
| `<NavLink>` | A `Link` that knows `isActive` and sets `aria-current="page"` |
| `useNavigate()` | Navigate from a handler, for example after login; `navigate(-1)` goes back |
| `<Navigate>` | Navigate by rendering |

At `/users/42` a `NavLink` to `/users` is active, unless it has `end`. A link to `/` is active only on the home page.

`replace: true` overwrites the current history entry, so Back does not return to the login page. Never call `navigate()` in the component body: it is a side effect.

## 5.3 Data in the URL

The router ranks matches by how specific they are: static, then `:param`, then `*`. The order in which you write them does not matter, so `/users/new` beats `/users/:id`. Only equally specific routes are decided by order. A **splat** (`files/*`) matches the rest of the path, and `:lang?` is an optional part.

| Where | Read with | Use for |
|---|---|---|
| Path param `/orders/7` | `useParams()` | Which resource |
| Search param `?page=2` | `useSearchParams()` | Filters, sort and pages worth sharing |
| History `state` | `useLocation().state` | Data such as "where did you come from" |
| `useState` | - | Temporary UI, such as an open menu |

- Params are always **strings**. Convert and validate: `searchParams.get("page") + 1` turns `"2"` into `"21"`. A missing key gives `null`.
- `setSearchParams` performs a navigation. Two calls in one tick do not build on each other: the second one wins (checked). Make all changes in one call.
- Never put tokens or passwords in a URL. It ends up in history and logs.

**Trap:** Going from `/user/1` to `/user/2` does **not** remount `User`. Its state survives, and an effect with `[]` does not run again. Put the param in the dependencies or the query key, or reset a child with `key={userid}`.

## 5.4 Loaders, actions and errors

:::tip[In simple words]
Without a loader you sit down first, and only then does the kitchen start. With a loader the order goes in while you are at the door.
:::

:::note[Technical definition]
A **loader** is a route function that the router calls before it renders the route. The component reads the result with `useLoaderData()`. An **action** handles non-GET form submissions; afterwards the page's loaders run again. Both need Data or Framework mode.
:::

```jsx
export async function githubLoader({ params, request }) {
  const res = await fetch(`https://api.github.com/users/${params.name}`,
    { signal: request.signal });              // aborted if the user leaves
  if (!res.ok) throw data("GitHub request failed", { status: res.status });
  return res.json();
}
```

| Need | Use |
|---|---|
| "Loading" hint | `useNavigation().state`: `idle`, `loading`, `submitting` |
| First page load | `HydrateFallback` on the route |
| Write data | `<Form method="post">` plus `action`; `redirect("/todos")` at the end |
| No route matches | `path: "*"` |
| Loader, action or render throws | The nearest `ErrorBoundary`; read it with `useRouteError()` |

Put an `ErrorBoundary` on a pathless route inside the layout, so the header stays visible when a page fails.

A loader decides **when** to fetch. TanStack Query (chapter 7) adds **caching**. Combine them with `queryClient.ensureQueryData(options)` in the loader.

**Protected routes.** A guard has three states, not two. Without `checking`, a refresh flashes the login page before the session is restored.

```jsx
function RequireAuth() {
  const { status } = useAuth();              // "checking", "in" or "out"
  const location = useLocation();
  if (status === "checking") return <p>Checking session...</p>;
  if (status === "out")
    return <Navigate to="/login" replace state={{ from: location }} />;
  return <Outlet />;
}
```

After login, call `navigate(state?.from ?? "/", { replace: true })`. The whole `location` also keeps the filters in the query string. If the return address travels in the URL (`?next=`), accept only paths inside your app: they start with `/`, but not with `//`, and contain no backslash. Otherwise you have an **open redirect**.

A route guard is **user experience, not security**. Anyone can change JavaScript in their browser or call the API directly. The API must check every request.

**Trap:** Loaders of all matched routes run **in parallel**. A parent loader that redirects does not stop the child loader (checked: the child still started). Use **middleware**, which runs before the loaders. In version 7 the docs ask you to set `future.v8_middleware`; in version 8 it is on by default. Or check the user in each private loader.

**Lazy loading.** Data mode has the route property `lazy: () => import("./Admin")`, where the module exports `Component`. Declarative mode uses `React.lazy` with `<Suspense>` and a **default** export.

**Refresh gives 404 in production.** The server looks for a file called `about`. Add a fallback that returns `index.html` for paths that are neither files nor API routes; in nginx: `try_files $uri $uri/ /index.html;`. The Vite dev server already does this. `HashRouter` avoids it with `#` URLs. For an app in a subfolder, set the router's `basename` and Vite's `base`.

:::caution[Good to know]{icon="add-document"}
With that fallback an unknown URL answers 200 with a "not found" screen, a **soft 404**. To send a real 404, the server must know which routes exist, for example with server rendering or a list of routes.
:::

## 5.5 Prop drilling and composition

**Prop drilling** is passing a prop through components that do not use it. A few levels are fine and easy to trace. When it hurts, try **composition** first: build the element where the data lives and pass it as `children`.

```jsx
<Dashboard><UserCard user={user} /></Dashboard>  {/* Dashboard never sees user */}
```

The order to try: props, `children`, context, then a store with selectors.

## 5.6 Context

:::tip[In simple words]
A radio station. The provider broadcasts, and any component below can tune in without passing notes from hand to hand.
:::

:::note[Technical definition]
`createContext(default)` makes a channel. A **provider** supplies a value to its subtree. `useContext` returns the value of the **closest provider above** and subscribes the component to it. The default is used only when there is **no** provider.
:::

```jsx
const AuthContext = createContext(null);          // null means "no provider"

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const login = useCallback(u => setUser(u), []);
  const logout = useCallback(() => setUser(null), []);
  const value = useMemo(() => ({ user, login, logout }), [user, login, logout]);
  return <AuthContext value={value}>{children}</AuthContext>;   // React 19
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (value === null) throw new Error("useAuth needs an <AuthProvider>");
  return value;
}
```

- `<AuthContext value>` is React 19 syntax. `<AuthContext.Provider value>` works in all versions.
- The custom hook hides the context object and fails loudly when the provider is missing. In TypeScript it also removes `null` from the type.
- `use(AuthContext)` (React 19) reads a context too, and may be called inside conditions.
- A component cannot read a provider that it renders itself; React looks only **above** it.
- A provider without a `value` prop gives `undefined`, not the default.
- This short version leaves out the `checking` status that the guard in 5.4 needs.
- Never keep a password in context or any global state.

## 5.7 Context and re-renders

When the provider's value changes by `Object.is`, **every** component that reads the context re-renders. `memo` does not stop this. There is no selector for one field.

Checked with a provider that receives `children`. `Reader` (in `memo`) shows the count, `Button` only uses the setter, and `Bystander` reads nothing.

| One click on the button | Re-rendered |
|---|---|
| One context with `{ count, setCount }` | `Reader`, `Button` |
| Two contexts, state and setter | `Reader` only |
| Provider's parent renders, value is a new object | `Reader`, `Button` |
| Provider's parent renders, value in `useMemo` | None of them |

`Bystander` never re-rendered, because `children` came from above.

So memoize the value, split contexts that change at different speeds, and keep fast-changing data elsewhere. With `useReducer`, `dispatch` is stable and fits well in its own context.

Context is **dependency injection**, not a state manager. The state still lives in `useState` or `useReducer`.

## 5.8 Two context projects

**Theme switcher.** State in a provider holds `light` or `dark`. An effect puts the class on `document.documentElement`, and CSS does the rest. The course uses Tailwind 3 (`darkMode: "class"`); Tailwind 4 needs a `@custom-variant dark` line in the CSS. A small script in `<head>` that sets the class avoids a light flash before React loads.

**Todo app.** The provider holds the array and the functions to add, update, toggle and delete. The text being typed stays in local state. Each row uses `key={todo.id}`, because it copies its text into a draft on mount.

**localStorage.** Read in the initialiser, write in an effect:

```jsx
const [todos, setTodos] = useState(loadTodos);     // no () here
useEffect(() => {
  localStorage.setItem("todos", JSON.stringify(todos));
}, [todos]);
```

`loadTodos` parses the JSON in `try`/`catch` and returns `[]` for missing or damaged data. The course loads in a second effect instead: the first save then writes `[]` over the stored list, and the next render writes it back. It works, but it is fragile.

`localStorage` holds strings only, a few megabytes per origin, and every script on the page can read it. Do not store tokens or passwords there. As a `useLocalStorage` hook, each caller has its own state; share one copy through a provider.

## 5.9 Who owns the data?

:::note[Technical definition]
**Client state** belongs to the browser app. **Server state** is a **cached copy** of data owned by a backend; it can go stale and others can change it.
:::

| Data | Home |
|---|---|
| One component | `useState` |
| Server data | TanStack Query, or RTK Query in a Redux app |
| Filters, page number | The URL |
| Theme, locale, current user | Context |
| Client data that changes often and is read widely | Zustand, or Redux Toolkit for complex rules and action history |

**Zustand** is a small store: `create` returns a hook, components select a slice, and no provider is needed. Updates must be immutable by hand.

"Would you put API data in Redux?" Usually no: use a query cache and keep the store for client state.

## 5.10 Redux Toolkit

:::tip[In simple words]
A bank. You do not walk into the vault. You hand over a slip, and a clerk updates the books by fixed rules.
:::

:::note[Technical definition]
**Redux** keeps global state in one **store**. It changes only when an **action**, a plain object such as `{ type, payload }`, is **dispatched** to a pure **reducer**. **Redux Toolkit** (RTK) is the official way to write it.
:::

The three principles: one source of truth, read-only state, changes by pure functions. Data flows one way: component, dispatch, middleware, reducer, store, selector, component.

```js
const todoSlice = createSlice({
  name: "todo",
  initialState: { todos: [] },
  reducers: {
    addTodo: {
      reducer: (state, action) => { state.todos.push(action.payload); },
      prepare: text => ({ payload: { id: nanoid(), text } }),
    },
    removeTodo: (state, action) => {
      state.todos = state.todos.filter(t => t.id !== action.payload);
    },
  },
});
export const { addTodo, removeTodo } = todoSlice.actions;
export const store = configureStore({ reducer: { todo: todoSlice.reducer } });
// removeTodo("abc") returns { type: "todo/removeTodo", payload: "abc" }
```

**Immer** makes `push` safe here: `state` is a **draft**, and Immer builds a new immutable state from your changes. Unchanged branches are shared.

| In a case reducer | Result |
|---|---|
| `state.todos.push(x)` in braces | Correct |
| `state => state.todos.push(x)` | Throws: it changes the draft and also returns a value |
| `state = []` | Does nothing; it only renames the parameter |
| `() => []` | Correct way to replace everything |
| `nanoid()` or `Date.now()` inside | Impure; do it in `prepare` |

Outside reducers the state is frozen, and changing it throws. To log a draft, use `current(state)`.

`configureStore` adds thunk middleware, DevTools and, in development, checks for mutation and non-serializable values.

**In React.** Wrap the app in `<Provider store={store}>`. `useDispatch()` sends actions. `useSelector(fn)` re-renders the component only when the selected result differs by `===`. If a selector must return a new object, pass `shallowEqual` as the second argument.

### Traps

- A selector such as `s => s.todo.todos.map(t => t.id)` returns a new array each time, so every state change re-renders. Select separate fields, or memoize with `createSelector`.
- `reducer: todoReducer` gives `state.todos`; `reducer: { todo: todoReducer }` gives `state.todo.todos`. A forgotten selector then crashes on `undefined.map`.
- Form text and derived values do not belong in the store.

In TypeScript, use `PayloadAction<T>` and typed hooks: `useSelector.withTypes<RootState>()`, `useDispatch.withTypes<AppDispatch>()`.

`mini-store.mjs` builds a simplified teaching store with subscribe, selector and thunk.

## 5.11 Async Redux: thunks and RTK Query

Reducers cannot fetch. **Middleware** wraps `dispatch`, and the **thunk** middleware lets you dispatch a function `(dispatch, getState) => ...` that does async work. Add your own with `getDefaultMiddleware().concat(logger)`, not with a fresh array, or you lose the defaults.

`createAsyncThunk("todos/fetch", fn)` dispatches `pending`, then `fulfilled` or `rejected`. Handle them in `extraReducers` with `builder.addCase`. The older object form was **removed in RTK 2**.

The promise from `dispatch(thunk)` **always resolves**, even on failure. Call `.unwrap()` to get the payload or a thrown error. Use `rejectWithValue` to send your own error data. RTK 2 can also define thunks inside a slice with `buildCreateSlice`.

**RTK Query** is the fetching and caching layer. `createApi` defines endpoints and generates hooks. A query **provides** tags, and a mutation **invalidates** them, so subscribed queries refetch. Checked with two components on the same query and one mutation:

```text
HTTP GET, HTTP POST, HTTP GET
```

Add both `api.reducer` and `api.middleware` to the store. Unused data is kept for 60 seconds by default.

## 5.12 MegaBlog: structure, session and forms

MegaBlog is the course's full app: accounts, posts with a rich text editor, and cover images. The backend is **Appwrite**, a Backend-as-a-Service with accounts, database and file storage.

```text
pages/ -> components/ -> appwrite/ (service layer) -> Appwrite SDK
                      -> store/ (Redux auth slice)    conf/ (settings)
```

- **Service layer.** Only the `appwrite/` files call the SDK, so a change of vendor or version stays in one place. Services should let errors through. The course logs them and returns `undefined`, so a failed submit appears to do nothing.
- **Environment variables.** Vite writes every `VITE_` value that your code uses into the bundle as plain text, so treat all of them as **public**. A project id is fine there; an API key or password never is. Keep `.env` out of git; the course's `.gitignore` misses it. `String(undefined)` is the text `"undefined"`, which is truthy, so check for missing values at startup.
- **Barrel files** (`index.js` that re-exports everything) are handy, but can cause circular imports and slow the dev server.
- **Session.** Redux state is lost on reload, but the session cookie stays. `App` calls `getCurrentUser()` on start, fills the store, and shows a loader until the answer arrives.
- **Slug.** The post's slug is its document id, so the database guarantees uniqueness. Appwrite ids have at most 36 characters, so the slug function must cut long titles, and an empty result needs a fallback id.

**Forms with react-hook-form.** Inputs stay **uncontrolled**, so typing does not re-render the whole form. `register("email", rules)` connects a native input through its `ref`. `handleSubmit(fn)` validates and calls `fn` only with valid data. Show `formState.errors`, disable the button while `isSubmitting`, and add server errors with `setError("root", ...)`. For widgets without a normal `ref` and value, such as the TinyMCE editor, use **`<Controller>`**. Watch the title with `subscribe()` to fill the slug; `watch(callback)` is deprecated.

One `PostForm` serves create and edit: `defaultValues` come from an optional `post` prop. Make the slug read-only when editing, because the id cannot change.

**Upload.** The file goes to storage, and the post stores only the file id. These are two writes without a shared transaction, so undo the first when the second fails:

```js
const imageId = await api.upload(file);
try {
  await api.create(slugify(title), { title, imageId });
} catch (error) {
  await api.remove(imageId).catch(() => {});   // compensating action
  throw error;                                 // the form shows the message
}
```

`create-post.mjs` runs this with a duplicate title:

```text
form shows: slug taken
upload f1 -> create my-first-post -> upload f2 -> create my-first-post -> remove f2
posts: 1 | files: f1
```

When you replace an image: upload the new one, save the post, and only then delete the old one. `accept` on a file input only filters the picker; check size and type on the server too.

:::caution[Good to know]{icon="add-document"}
Compensate only when you know that the create failed. After a **timeout** the post may exist, so read it first. A crash between the two writes still leaves an orphan file; a scheduled clean-up job removes those. An idempotency key lets a repeated request return the first result instead of "slug taken".
:::

## 5.13 Bugs in the course code

| Bug | Effect and fix |
|---|---|
| `login(userData)` in one place, `login({ userData })` in another | `status` is true but `userData` is `undefined` until a reload. Use one typed payload |
| `getPosts()` called in the render body | Endless request loop. Move it to an effect or `useQuery` |
| `<loginComponent />` | Lowercase, so React creates an unknown DOM tag. Capitalise it |
| Guard redirects in an effect | The private page mounted and ran its effects first (checked). Return `<Navigate>` |
| Old image deleted before the update is saved | A failed update leaves a post without its image |
| `getPosts([])` | Removes the `active` filter, so inactive posts are listed |

## 5.14 Security of a front-end app

:::tip[In simple words]
Hiding the Delete button removes a door handle. The lock must be on the server.
:::

**Authentication** proves who you are. **Authorization** decides what you may do. A missing check per object is called **BOLA** (or IDOR). In MegaBlog only Appwrite **permissions** protect a post: turn on row security, and give users `create` on the collection, plus `read` if posts are public. Update and delete belong only to the owner of each row. A `userId` sent by the browser can be faked; take it from the session.

**Stored XSS.** The editor saves HTML that other users see. `html-react-parser` is not a sanitizer. Sanitize first, for example `parse(DOMPurify.sanitize(html))`, on the server too, and add a Content Security Policy.

:::caution[Good to know]{icon="add-document"}
React 19 blocks `javascript:` URLs and ignores text handlers such as `onerror`. That is not enough: in our test a parsed `<iframe srcdoc>` and `<script async src>` both reached the page. DOMPurify removed both.
:::

**Uploads, login and sessions.** Refuse or sanitize SVG files, because they can contain scripts. Give files random names. Limit login attempts. In Appwrite, `deleteSession("current")` signs out this browser and `deleteSessions()` every device.

| Session storage | Script can read it | Main risk |
|---|---|---|
| `localStorage` | Yes | XSS steals the token |
| Memory | Harder | Lost on reload; needs a refresh request |
| HttpOnly, Secure, SameSite cookie | No | **CSRF**; XSS can still send requests |

**The same app with your own API** (FastAPI in the course notes): endpoints replace the Appwrite calls, and only the service layer in React changes. The server loads the post, compares its `owner_id` with the session user, and answers 401, 403 or 404. The `fetch` wrapper sends `credentials: "include"`, throws when `res.ok` is false, and does not set `Content-Type` for `FormData`. For cookies across origins, CORS needs the exact origin and credentials allowed. On logout, clear the query cache.

Component snippets are shown without output unless marked "checked".

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [JavaScript](https://github.com/hiteshchoudhary/js-hindi-youtube) by Hitesh Choudhary, [TypeScript](https://github.com/hiteshchoudhary/typescript-youtube-22) by Hitesh Choudhary, and [React](https://github.com/hiteshchoudhary/chai-aur-react) by Hitesh Choudhary, with corrections and additions.

</div>
