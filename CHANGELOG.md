# Decision log

## 2026-12-23 — Decision Point 1: State management library

- **Did:** Chose the state management library for Task 3 (Mini-shop: product list, cart, light/dark theme).
- **Options considered:** Redux Toolkit (RTK) vs Zustand. Criteria: learning curve, bundle size, ecosystem (RTK Query for Task 4 vs TanStack Query), TypeScript integration, project needs for a mini-shop. Reading: redux-toolkit.js.org (createSlice, configureStore), zustand.pmnds.dev (create, selectors).
- **Decision & justification:** Redux Toolkit (RTK) — chosen to understand how state management works under the hood.
- **Concepts explained:** Comparison of RTK and Zustand; how state libraries differ in approach (Redux patterns vs minimal API); connection to Task 4 (RTK → RTK Query, Zustand → TanStack Query).
- **TODO:** Set up Redux store with slices for products, cart, and theme; connect CatalogPage and CartPage; implement theme toggle (light/dark).

## 2026-12-23 — Decision Point 2: Store shape and slices

- **Did:** Chose the store structure for Task 3.
- **Options considered:** Multiple slices (separate for products, cart, theme) vs single store vs store without mandatory slices. Criteria: domain boundaries, testability, future extensibility (orders), RTK Query integration. Reading: redux-toolkit.js.org (Slices, configureStore).
- **Decision & justification:** Multiple slices — separate slice for products, separate slice for cart, separate slice for theme. Keeps domains isolated, easier to test, and scales if new domains are added later.
- **Concepts explained:** How to structure slices per domain; each slice owns its reducer and actions; combineSlices via configureStore automatically.
- **TODO:** Create products slice (items, loading, error), create cart slice (items, add/remove/update quantity), create theme slice (light/dark mode), combine slices into store with configureStore.

## 2026-12-23 — Decision Point 3: Context vs store for theme

- **Did:** Chose where to hold the light/dark theme state for Task 3.
- **Options considered:** Theme in Redux store (theme slice alongside products/cart) vs React Context (separate ThemeContext, theme out of store). Criteria: nature of the state (global UI flag), number of consumers, consistency vs separation of UI vs domain state, performance (theme changes affect whole app styles). Reading: redux-toolkit.js.org (creating a store, combining slices), react.dev/reference/react/createContext.
- **Decision & justification:** Theme via React Context — separate ThemeContext; theme stays out of the store to separate UI theme logic from domain state.
- **Concepts explained:** When to keep state in Redux vs Context; how Context provider pattern works; separation of concerns between UI state and domain data.
- **TODO:** Create ThemeContext with provider (light/dark toggle), wrap app/subtree, connect CatalogPage and CartPage to read theme; connect products and cart slices to store.

## 2026-12-23 — Decision Point 4: E2E scope & structure

- **Did:** Chose E2E scope and structure for Task 3 Playwright tests.
- **Options considered:** Single spec file vs multiple spec files per feature vs page-object helper with inline selectors. Criteria: coverage of user journeys (browse products, add to cart, view cart, toggle theme), readability/maintainability, selector robustness, user-visible behavior vs implementation details. Reading: playwright.dev (best practices, locators, Page Object Model).
- **Decision & justification:** Multiple spec files per feature — separate files per feature (catalog, cart, theme). Keeps tests focused per domain and easier to maintain.
- **Concepts explained:** E2E tests cover user journeys, not implementation details; how Playwright spec files map to features; selector stability.
- **TODO:** Create e2e/catalog.spec.ts, e2e/cart.spec.ts, e2e/theme.spec.ts covering user journeys; use user-visible behavior selectors.

## 2026-12-23 — Remove empty *.style.ts files

- **Did:** Removed empty *.style.ts files that oxlint flagged via no-empty-file rule.
- **Options considered:** Placeholder comments vs export {} vs delete files. Criteria: oxlint cleanliness (no-empty-file vs require-module-specifiers), keeping structure for future styles vs clean project. Reading: oxlint unicorn/no-empty-file rule docs.
- **Decision & justification:** Removed the empty *.style.ts files — placeholder comments alone do not satisfy oxlint's no-empty-file rule, and export {} triggers a different warning (require-module-specifiers).
- **Concepts explained:** oxlint treats comment-only files as empty; export {} is flagged by require-module-specifiers; deleting truly empty files is the clean path.
- **TODO:** Re-create *.style.ts files when actual styles are added.

## 2026-12-23 — Cart actions and type aliases

- **Did:** Implemented cart slice reducers (addToCart, removeFromCart, incrementQty, decrementQty, clearCart) with localStorage persistence via cartToJSON/saveToStorage; switched Product/CartItem/CatalogState/Rating to type aliases.
- **Options considered:** Interface vs type alias for state/type definitions; reducers vs separate persistence middleware. Criteria: consistency, simplicity, RTK conventions.
- **Decision & justification:** Implemented cart actions per DP2 plan (items, add/remove/update quantity) with localStorage persistence inside reducers; switched interfaces to type aliases for consistency.
- **Concepts explained:** RTK createSlice reducers (mutating state via Immer); side effects in reducers (localStorage sync after each cart change).
- **TODO:** Add favourites actions (toggle favourite); connect store to components (Provider in main.tsx, useSelector/useDispatch in pages); implement ThemeContext (light/dark).

## 2026-12-24 — Favourites actions + Redux Provider connection

- **Did:** Added `toggleFavorite` reducer to favourites slice with localStorage persistence via `favoritesToJSON`/`saveToStorage`; connected Redux `<Provider store={store}>` in `App.tsx` wrapping `<RouterProvider router={router} />`; created `src/store/hooks.ts` with typed `useAppDispatch`/`useAppSelector` hooks.
- **Options considered:** Reducer-internal persistence vs `store.subscribe` middleware for localStorage sync; Provider placement in App vs main.tsx. Criteria: consistency with cart slice (reducer-internal), simplicity, RTK conventions.
- **Decision & justification:** Implemented favourites toggle action per DP2 plan with persistence inside reducers (matching cart approach); connected Provider in App.tsx to wrap the whole router; added typed hooks for type-safe dispatch/selector usage.
- **Concepts explained:** Redux Provider pattern makes store available to all components via Context; typed hooks prevent repetition of `RootState`/`AppDispatch` generics; `serializableCheck` ignored paths allow Map/Set state without Redux warnings.
- **TODO:** Implement ThemeContext (light/dark) per DP3; write E2E tests (catalog, cart, theme spec files) per DP4; connect store to CatalogPage/CartPage with useSelector/useDispatch.

## 2026-12-26 — ThemeContext (light/dark) implemented

- **Did:** Created `src/context/ThemeContext.tsx` with `ThemeContextProvider` and `useTheme` hook managing `ThemeMode` ('light' | 'dark') state persisted to localStorage and applied to `<html>` `colorScheme`; created `src/styles/theme.ts` with `lightTheme`/`darkTheme` color palettes; created `src/styles/global.ts` with `createGlobalStyle` using `DefaultTheme` from styled-components; created `src/styled.d.ts` extending `DefaultTheme`; connected `<Provider store={store}>` → `<ThemeContextProvider>` → `<ThemeProvider theme={themes[mode]}>` in `App.tsx` with `fetchCatalog()` dispatched on mount; added theme toggle button in `Header` showing moon/sun icons.
- **Options considered:** Theme in Redux store vs React Context; styled-components ThemeProvider vs manual class switching. Criteria: DP3 decision (Context over store for UI theme), theming mechanism, persistence across reloads.
- **Decision & justification:** ThemeContext via React Context per DP3 decision; styled-components ThemeProvider ties theme values to components while Context provides the mode toggle; localStorage + `colorScheme` persistence restores user preference.
- **Concepts explained:** React Context provider/consumer for theme mode; styled-components `createGlobalStyle` with theme interpolation; `DefaultTheme` module augmentation via `styled.d.ts`.
- **TODO:** Connect store to CatalogPage/CartPage with useSelector/useDispatch; write E2E tests (catalog, cart, theme spec files) per DP4.

## 2026-12-26 — CatalogPage connected to store

- **Did:** Implemented `src/pages/CatalogPage/CatalogPage.tsx` connected to store via typed hooks (`useAppSelector`/`useAppDispatch`) and memoized selectors (`selectCatalog`, `selectCart`, `selectFavorites`); category filter via `useMemo` (`all` + unique categories); product cards with cart actions (addToCart / incrementQty / decrementQty with qty display) and favorites toggle (`toggleFavorite`); styled with `CatalogPage.style.ts` (Grid, Card, ProductImage, Title clamp, Price, Actions, Button, FavButton) using theme tokens; created `src/store/selectors.ts` (selectCatalog/selectCart/selectFavorites); renamed `favouritesSlice.ts` → `favoritesSlice.ts` (American spelling consistent with store key `favorites`); added `radius` tokens (sm/md/lg) to `lightTheme`/`darkTheme` in `src/styles/theme.ts`; added `oxlint-disable-next-line max-lines-per-function` for the 89-line component.
- **Options considered:** American vs British spelling for favourites/favorites; selector functions vs inline selector closures; inline styles vs styled-components for page chrome. Criteria: consistency with store key `favorites`, memoization for derived lists, theme tokens reuse.
- **Decision & justification:** CatalogPage connected to store via typed hooks and selectors; category filter with useMemo; cart actions and favorites toggle wired to product cards; renamed favourites→favorites slice for consistent American spelling; added radius tokens to theme.
- **Concepts explained:** useSelector subscriptions re-render on slice changes; memoized selectors avoid recompute; styled-components transient prop `$active` for styled button variants.
- **TODO:** Connect CartPage to store (cart items list, totals, clear cart); write E2E tests (catalog, cart, theme spec files) per DP4.

## 2026-12-26 — CartPage + FavoritesPage connected to store

- **Did:** Implemented `src/pages/CartPage/CartPage.tsx` (cart item list with qty controls via incrementQty/decrementQty/removeFromCart, line totals, subtotal summary via selectCartTotal, clearCart action, empty-state link to catalog); created `src/pages/FavoritesPage/FavoritesPage.tsx` (favorite products via memoized selectFavoriteProducts joined with catalog, cart add/controls and toggleFavorite); added selectors in `src/store/selectors.ts` (selectCartItems joining cart ids with catalog products, selectCartTotal, selectCartCount, selectFavoritesCount); redesigned `src/components/Header/Header.tsx` with logo link, nav links, cart/favorites badge counts, theme toggle button (Sun/Moon icons); created styled-companion files (`CartPage.style.ts`, `FavoritesPage.styles.ts`, `Header.style.ts`, `Footer.style.ts`, `Layout.style.ts`); wrapped Layout with Header/Footer + Outlet; added `enableMapSet()` from immer in `main.tsx` (required for Map/Set state in Immer reducers); added `logoBg` token to light/dark themes.
- **Options considered:** selectCartItems joining cart+catalog inline vs memoized selector in store; Header badges vs sidebar counts; badge counts inside icons vs separate badges. Criteria: memoization for derived data, consistency, visual clarity.
- **Decision & justification:** CartPage/FavoritesPage connected to store via typed hooks and selectors; Header shows cart/favorites counts as badges with theme toggle; Layout wraps Header/Outlet/Footer; immer Map/Set enabled in main.tsx.
- **Concepts explained:** enableMapSet() required for Immer to handle Map/Set; memoized selectors (createSelector) recompute only when inputs change; badge counts derived from slice state.
- **TODO:** Fix `.nvmrc` (contains `shamelessly-hoist=true` — pnpm flag misplaced in nvm file; restore Node 24 or move flag to `.npmrc`); write E2E tests (catalog, cart, favorites, theme spec files) per DP4.

## 2026-12-26 — Theme vs. store state boundary

- **Did:** Documented the state boundary between Redux Toolkit store and React Context theme.
- **Options considered:** Theme in Redux store vs ThemeContext (already decided in DP3: Context for UI theme). Criteria: domain state vs presentation state, business rules vs pure UI state, shared consumers vs single consumer.
- **Decision & justification:** Cart, catalog, and favorites are domain state — they carry business rules (quantity, totals, favorites), selectors, and persistence, and are used across Catalog/Cart/Favorites/Header, so they belong in Redux Toolkit. Theme (light/dark) is pure UI state: no business logic and no derived selectors, used only in ThemeProvider and the Header toggle, so it lives in ThemeContext. This keeps the store clean of presentation concerns and simplifies changing the theme without touching Redux.
- **Concepts explained:** Domain state (business rules, selectors, persistence) belongs in the store; pure UI state (no derived selectors, single consumer) belongs in Context; separation keeps the store focused on data and UI state focused on presentation.
- **TODO:** Write E2E tests (catalog, cart, favorites, theme spec files) per DP4.

## 2026-12-26 — Unit/component tests (Vitest + RTL)

- **Did:** Added 12 test files / 52 tests: store slices (cartSlice, catalogSlice, favoritesSlice), persistence, selectors, pages (CatalogPage, CartPage, FavoritesPage, NotFoundPage), Header, ThemeContext, App; test utilities (renderWithProviders + makeTestStore wrapping Redux Provider and styled-components ThemeProvider, setup.ts with enableMapSet/jest-dom/localStorage.clear); switched vitest setupFiles to src/test/setup.ts; made Product.rating optional; updated App.test.tsx to assert "О магазине". Fixed `no-explicit-any` by typing state as RootState instead of `any`.
- **Options considered:** vitest setupFiles path (vitest.setup.ts vs src/test/setup.ts); store instance per test (real store vs custom test store); `any` vs typed RootState in selectors tests. Criteria: reusable provider wrapper, type safety, clean per-test isolation.
- **Decision & justification:** Vitest + RTL unit/component tests covering slices, selectors, pages, Header, ThemeContext, App; renderWithProviders wraps Redux Provider + ThemeProvider; state typed as RootState in selectors tests.
- **Concepts explained:** enableMapSet() needed for Immer Map/Set handling in tests; makeTestStore with preloadedState for isolated reducer state; localStorage.clear() in afterEach to avoid test coupling.
- **TODO:** Write E2E tests (catalog, cart, favorites, theme spec files) per DP4.

## 2026-12-26 — E2E tests (Playwright)

- ** Decision & justification: ** Implemented E2E tests per DP4 as separate spec files: e2e/theme.spec.ts (J1–J3: theme toggle, persistence, survives navigation), e2e/catalog.spec.ts (J4–J8: catalog loads, category filter, add to cart, favorites toggle + /favorites, navigate to cart), e2e/cart.spec.ts (J9–J14: empty state, qty ±, remove, clear cart, total = price × qty, persistence across reload, checkout alert); updated e2e/example.spec.ts smoke test for the About heading; added "Каталог" h1 to CatalogPage. 15 E2E tests pass. TODO: (none — Task 3 features complete; optional: final verification of coverage thresholds).
