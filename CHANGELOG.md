# Decision log — Character Catalog (Task 2)

## 2026-12-16 — Router choice

- **Did:** Chose React Router for the SPA character catalog.
- **Options considered:** React Router (v7) vs TanStack Router. Reading: `docs/router.md` → Getting Started / API Reference.
- **Decision & justification:** React Router — проще для изучения с нуля.
- **Concepts explained:** Router pairs with later state/query choices (React Query / SWR vs TanStack Query) into a coherent stack; the pairings were presented without steering.
- **TODO:** Decide data vs declarative mode; URL schema; E2E scope.

## 2026-12-16 — Data vs Declarative mode

- **Did:** Chose React Router in declarative mode (BrowserRouter + Routes/Route), no loaders/actions.
- **Options considered:** Data mode (loaders/actions) vs Declarative mode (useEffect/fetch in components). Reading: `docs/router.md` → Getting Started and data-router links.
- **Decision & justification:** фокус задания — роутинг (URL-driven state, nested layout, Outlet), а не data-fetching; master-detail через Outlet проще контролировать без navigation.state; Vitest + RTL тестируются изолированно в MemoryRouter, сеть мокается; нет конфликта с будущим выбором стейт-менеджера/квери; принимаю минус: ручной loading/error в компонентах.
- **Concepts explained:** Difference between data mode (router-owned loading) and declarative mode (component-owned); tradeoffs for testing, race conditions, SSR.
- **TODO:** URL schema (DP3); E2E scope (DP4); implementation plan.

## 2026-12-17 — URL schema (Decision Point 3)

- **Did:** Chose Variant A — all state in query string (`?page=2&search=rick&details=3`).
- **Options considered:** Variant A (all query params) vs Variant B (page/id in path `/2/3?search=rick`). Reading: `docs/router.md` → Basic Routing (URL values) and Hooks (useSearchParams, useParams).
- **Decision & justification:** все состояния будут в URL; кроме того легко добавлять новые параметры.
- **Concepts explained:** Tradeoffs: shareable/bookmarkable links, back/forward, visible state always matches URL, master-detail compatibility via Outlet.
- **TODO:** E2E scope (DP4); start Feature 2 implementation.

## 2026-12-17 — Router implementation choices

- **Did:** BrowserRouter in `main.tsx`, nested routes (Layout as parent with children), NavBar with Link `/` and `/about` only.
- **Options considered:** main.tsx vs App.tsx for router; flat Routes vs nested Layout.children; NavBar links only home/about vs full navigation.
- **Decision & justification:** main.tsx centralizes app root; nested Layout gives shared outlet structure for master-detail; minimal NavBar keeps scope focused on routing features.
- **Concepts explained:** Router placement, nested route tree with Outlet, minimal navigation for task scope.
- **TODO:** Start Feature 2: install react-router-dom, create Layout, routes, pages.

## 2026-12-17 — Feature 2 file structure and page contents

- **Did:** src/pages/ for List/About/NotFound; Layout in src/pages/Layout.tsx; Header extracted to src/components/Header/Header.tsx (variant B + D: logo + navigation in separate component). styled-components added (v6.7.0).
- **Options considered:** A) keep nav inline in Layout vs B) separate Header component vs C) CSS modules vs D) logo + navigation in Header; styled-components vs plain CSS vs CSS modules for styling.
- **Decision & justification:** Option B + D; Header separate component with logo + Link-based navigation; Layout renders <Header /> + <Outlet />; styled-components used for styling (student preference for CSS-in-JS). ListPage placeholder «List — будет список персонажей»; AboutPage with author info and RS School link; NotFoundPage with error message and «back to app» link.
- **Concepts explained:** Page components as route elements; Layout with Outlet renders active page; Link for in-app navigation; Header as reusable shell component; styled-components as CSS-in-JS styling option (note: outside the listed task stack "plain React + CSS").
- **TODO:** Implement Header.tsx with styled-components, update Layout.tsx to use Header, update main.tsx + App.tsx with BrowserRouter + nested Routes.

## 2026-12-17 — Feature 2 complete

- **Did:** React Router v7.18.8 installed; BrowserRouter in main.tsx; nested routes (Layout parent + children index/about/*); Layout renders <Header /> + <Outlet />; Header with logo + Link '/', '/about'; ListPage/AboutPage/NotFoundPage created with styled-components; AboutPage: author info + RS School Task 2 link; NotFoundPage: error message + 404 image + back link; ListPage placeholder «List — будет список персонажей».
- **Options considered:** react-router-dom v8 vs latest available v7.18.8; commit now vs later.
- **Decision & justification:** v8 не доступно в реестре, взяли v7.18.8 (последняя); коммит сделан после проверки формата/линта/тестов.
- **Concepts explained:** react-router-dom v7 API (Routes/Route/Link/Outlet/BrowserRouter); nested route tree with index and splat routes; styled-components CSS-in-JS for component styling.
- **TODO:** Start Feature 3: list with URL-synced pagination; Feature 5: search in URL; Feature 4: master-detail via Outlet.

## 2026-12-17 — Feature 2 page contents updated

- **Did:** AboutPage styled with author info, avatar, RS School link, back link to catalog (with page param); NotFoundPage styled with 404 image, error message, back link; ListPage unchanged placeholder.
- **Options considered:** Various styled-component designs; placeholder vs real data for ListPage (deferred to Feature 3).
- **Decision & justification:** AboutPage satisfies Feature 6 (author info + RS School link); NotFoundPage satisfies Feature 7 (404 with clear message + back link); ListPage will be populated when data-fetching logic is added in Feature 3.
- **Concepts explained:** JSX with styled-components; Link with query params; JSX structure for error pages.
- **TODO:** E2E scope (DP4); start Feature 3 implementation.

## 2026-12-18 — Feature 3 implementation choices

- **Did:** Decided on API layer and hook structure for list with URL-synced pagination and search.
- **Options considered:** API file location (src/api/ vs inline), data fetching pattern (custom hook vs inline useEffect), pagination UI (Prev/Next + numbers vs just Prev/Next), search debounce (useDeferredValue/custom vs none), API choice (Rick & Morty vs PokéAPI).
- **Decision & justification:** src/api/characters.ts for API layer; useCharacters(page, search) custom hook for data fetching; Prev/Next + page numbers for pagination; debounced search with useDeferredValue/custom; PokéAPI (https://pokeapi.co/) for Pokémon data.
- **Concepts explained:** URL schema with query params (?page=N&search=term); useSearchParams for reading/writing URL state; custom hook for data fetching with AbortController cleanup; pagination controls generating Links with updated search params.
- **TODO:** Implement API types, fetch function, custom hook, ListPage with pagination and search.
