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

## 2026-12-18 — Feature 3 complete

- **Did:** Implemented src/api/characters.ts (fetchCharactersByPage, fetchPokemonBySearch), src/hooks/useCharacters.ts (custom hook with AbortController cleanup and loading/error states, oxlint `set-state-in-effect` suppression), src/pages/ListPage/ListPage.tsx (search input, pagination with smart page numbers, cards grid, URL-synced state via useSearchParams). URL schema: ?page=N&search=term. Commit 124253b.
- **Options considered:** Single vs split API functions (split chosen); useReducer vs useState+useEffect for loading (useState with oxlint suppression chosen); debounced search vs instant (instant chosen for simplicity).
- **Decision & justification:** API functions split for testability and clarity; loading/error in hook to show UX states; pagination with ellipsis for large counts; search resets page to 1.
- **Concepts explained:** useSearchParams for URL state, AbortController for race-condition prevention, custom hook separation of concerns, URL-driven pagination.
- **TODO:** Feature 4 (master-detail via Outlet), Feature 5 (E2E scope), Feature 6 (E2E tests).

## 2026-12-18 — Feature 4 choices

- **Did:** Detail view rendered as separate overlay (not side-by-side grid); item links use query params `?details=${id}&page=${page}&search=${search}`; close control removes `details` param via navigate; separate hook `usePokemonDetail(id)`.
- **Options considered:** A) Grid with Outlet side-by-side; B) separate overlay; C) sidebar. Item link as query param vs path param. Close via navigate with replace vs link removal.
- **Decision & justification:** Option B (overlay) — simplest for this task; links update query params preserving page/search; close removes details param.
- **Concepts explained:** Query param for detail selection; overlay rendering conditional on URL param; navigate for programmatic URL changes.
- **TODO:** Implement usePokemonDetail(id), Detail overlay component, link wiring in ListPage cards, close control.

## 2026-12-19 — Feature 4 refinement: Outlet + :id

- **Did:** Refined the detail-view architecture: detail is a nested route `characters/:id` rendered via `<Outlet />` inside the list route. Visual presentation stays an overlay (fixed/absolute positioning), but the route carries a path param `:id` and renders through `Outlet`, matching the task wording ("route with a param", "rendered via Outlet"). URL schema becomes `/characters/:id?page=2&search=rick`.
- **Options considered:** A) keep query-param `?details=` + conditional render (not via Outlet); B) nested route `characters/:id` via Outlet with overlay visuals; C) side-by-side grid via Outlet.
- **Decision & justification:** B — keeps the simplest visual (overlay) while satisfying the task's architectural requirement (route param + Outlet) and preserving page/search in query.
- **Concepts explained:** nested routes, `<Outlet />`, `useParams`, path params vs search params, programmatic navigation on close.
- **TODO:** rework Routes, ListPage (render `<Outlet />`), DetailOverlay (use `useParams` instead of `searchParams.get('details')`), close control, wire card links.

## 2026-12-19 — Detail overlay: extended info

- **Did:** Extended `Character` with optional `types`, `height`, `weight`, `abilities`, `stats`, `baseExperience`; `fetchPokemonBySearch` maps these from PokeAPI detail; `DetailOverlay` shows type badges, height/weight (converted to m/kg), abilities, and stat bars.
- **Options considered:** minimal (id/name/image) vs extended (types, height/weight, abilities, stats). Chosen extended — uses data already returned by the detail endpoint, improves UX.
- **Decision & justification:** show extended info — the request already returns it, no extra fetch; type badges reuse `TypeBadge`; stats as bars are compact.
- **Concepts explained:** PokeAPI units (decimeters/hectograms), optional fields in TS, mapping nested API response to flat `Character`.
- **TODO:** add more type colors if needed; Feature 5 — search by substring.

## 2026-12-20 — Feature 8 unit tests choices

- **Did:** Chose: tests only for routing and pagination; MSW for network mocking; src/**/*.test.tsx next to components; BrowserRouter in unit tests (accepted jsdom limitations).
- **Options considered:** A) routing + pagination + detail view vs B) routing + pagination only; A) manual fetch mock vs B) MSW vs C) separate mock file; MemoryRouter vs BrowserRouter; src/**/*.test.tsx vs src/**tests**/.
- **Decision & justification:** B) routing + pagination only; B) MSW; BrowserRouter; src/**/*.test.tsx next to components.
- **Concepts explained:** MSW intercepts fetch in jsdom; Vitest RTL testing patterns; BrowserRouter vs MemoryRouter trade-offs in jsdom.
- **TODO:** write the test files (ListPage.test.tsx, maybe router tests); verify coverage thresholds (statements >=80%, branches >=50%, functions >=50%, lines >=80%).

### E2E (Feature 9)

- **Инструмент:** Playwright (уже настроен в `playwright.config.ts`, `testDir: './e2e'`, `webServer: pnpm build && pnpm preview --port 4173`).
- **Стратегия селекторов:** accessibility-first — `getByRole`, `getByPlaceholder`, `getByText`; data-testid не вводим, чтобы не менять прод-разметку.
- **Сценарии:** пагинация, поиск, открытие/закрытие detail overlay, 404.
- **Почему:** Playwright уже в проекте и в CI; role-селекторы устойчивы к рефакторингу стилей (styled-components).

### 2026-12-21 — Unit & E2E tests, coverage, deploy

- **Unit tests (Vitest)**
  - `src/api/characters.test.ts`: pagination (offset 12, count 1000), search (`pika` → pikachu, `zzz` → []), detail (types/height/weight/abilities/stats), 404 (`99999`, `0`, `abc`), detail without sprites → `image: ''`.
  - `src/hooks/useCharacter.test.tsx`: loading/success/error/empty-search, rerender on page/search change, non-Error → `"Unknown error"`, abort on unmount.
  - `src/hooks/usePokemonDetail.test.tsx`: success, 404, `id=null`/`''`, rerender on id change, non-Error → `"Unknown error"`, abort.
  - UI components: `DetailOverlay` (data, close button, image error fallback), `ListPage` (search, pagination, card click), `AboutPage`, `NotFoundPage`, `App` (heading via `MemoryRouter`).
  - MSW handlers in `src/test/handlers.ts`, `setupServer` in `src/test/setup.ts`; `resetCache()` exported from `characters.ts` to isolate `allNamesCache` between tests.

- **Coverage**
  - `vitest.config.ts` thresholds: statements 80, branches 50, functions 50, lines 80 (per TASK.md).
  - Achieved: statements 93.54%, branches 81.06%, functions 89.23%, lines 94.98%.

- **E2E (Playwright)**
  - `e2e/catalog.spec.ts`: catalog loads, pagination (next/back).
  - `e2e/user-journeys.spec.ts`: search (`pika` → pikachu), detail overlay open/close, 404 route.
  - Runs against production build (`pnpm build && pnpm preview --port 4173`), headless Chromium.
  - Playwright browsers installed via `pnpm exec playwright install chromium`; in CI — `--with-deps`.

- **Deploy (GitHub Pages)**
  - `vite.config.ts`: `base: '/react-ai-era/'`; `BrowserRouter` uses `basename` (if applied) so routes match the sub-path.
  - Workflow `.github/workflows/deploy.yml` publishes `dist` via GitHub Pages Actions; SPA fallback via `404.html` copy or preview fallback.
  - Deployed at https://irinabukley-f4.github.io/react-ai-era/.

- **Decisions**
  - Selectors in E2E are accessibility-first (`getByRole`, `getByPlaceholder`); no `data-testid` added to prod markup.
  - UI components are covered by Vitest unit tests (not excluded from coverage) to meet the 80% statements bar without changing `vitest.config.ts`.
  - `resetCache()` is a test-only export; no runtime behavior change.
