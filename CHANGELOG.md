# Decision log — Weather Dashboard (Task 1)

## 2026-12-08 — Выбор инструмента состояния и настройка окружения

- **Did:** Проект развёрнут локально; pnpm установлен через npm (обход проблемы с правами в Program Files на Windows), зависимости установлены через `pnpm install`. Проверены скрипты тулинга: `pnpm lint`, `pnpm format`, `pnpm test`, `pnpm dev` — работают.
- **Options considered:** `useState` vs `useReducer` для коллекции сохранённых локаций и per-item fetch-статусов; критерии — согласованность add/remove/refetch, выражение жизненного цикла `idle → loading → success/error`, тестируемость логики обновления в изоляции. Чтение: `docs/hooks.md` → Basic Hooks (`useState`) и Advanced Hooks (`useReducer`).
- **Decision & justification:** Выбран `useReducer` — за упорядоченное хранение состояний; важно, чтобы переходы статусов были предсказуемы и логику можно было протестировать отдельно.
- **Concepts explained:** Зачем `"preinstall": "npx only-allow pnpm"` (единый lock-файл, воспроизводимость сборки); почему на Windows Corepack упирается в EPERM и как обойти это установкой pnpm через npm.
- **TODO:** Спланировать компоненты и реализовать Feature 2.

## 2026-12-08 — План компонентов и архитектура состояния

- **Did:** Спроектирована структура компонентов и модель состояния; зафиксированы решения по fetch, Error Boundary и обработке гонок.
- **Options considered:** Где живёт коллекция (`App` vs `SavedLocations`); где происходит per-item fetch (в каждом элементе списка vs в контейнере); как обрабатывать удаление во время загрузки и повторный `START_FETCH`; где ставить Error Boundary (всё приложение / одна колонка / две колонки).
- **Decision & justification:**
  - Коллекция `SavedLocation[]` и `units` живут в `App`, передаются пропсами; `dispatch` прокидывается вниз.
  - `useReducer` управляет коллекцией и per-item статусами. Действия: `ADD`, `REMOVE`, `START_FETCH`, `FETCH_SUCCESS`, `FETCH_ERROR`. Редьюсер — чистая функция, обновляет элемент по id только если он есть в массиве.
  - Первичный fetch — в `SearchBlock` (обёртка-форма для input, units и кнопки), через `useEffect`.
  - Per-item refetch — в каждом `SavedLocationsList`-элементе, через `useEffect` с `AbortController` в cleanup. При удалении элемента cleanup вызывает `abort()`; ответ игнорируется (`signal.aborted` в `then`, `AbortError` в `catch`).
  - Во время `loading` кнопка «Обновить» заменяется прелоадером; «Удалить» остаётся доступной.
  - `START_FETCH` для локации в `loading` — игнорируется редьюсером (защита от дабл-клика на уровне логики, не только UI).
  - Два Error Boundary: отдельно на левую и правую колонки. Тестовая кнопка-триггер — в футере. Fallback: «Упс, что-то пошло не так» + кнопка «попробовать снова» (сброс внутреннего состояния boundary, без перезагрузки страницы).
  - `SavedLocationsList` — автоскролл через CSS `overflow-y: auto`.
- **Concepts explained:** `AbortController` и cleanup в `useEffect`; почему редьюсер должен оставаться чистым (не отправлять запросы); защита от гонок на уровне редьюсера vs UI.
- **TODO:** Реализовать Feature 2 (лейаут, `SearchBar`, `SearchBlock`, селектор единиц).

## 2026-12-10 — Честная сверка после первого прохода вёрстки

- **Did:** Проведён ревью текущего кода. Вёрстка, `Header`, `Footer`, `Main`, карточки (`CurrentWeatherCard`, `DailyForecastCard`), `SavedLocationsItem`, `SavedLocationsList`, `SearchInput`, `SearchSelect`, `Button`, `weather-code` — написаны студентом. `ErrorBoundary` и `FallbackUI` сгенерированы AI; принято решение отложить их до Feature 7 и написать осознанно.
- **Options considered:** Как передавать данные между компонентами (пропсы vs `useReducer` vs контекст); где хранить состояние города и результат текущего поиска.
- **Decision & justification:**
  - `useState` для города — в `SearchBar`; `units` и результат текущего поиска — в `App`.
  - Передача данных — через пропсы и колбэки (`onSearch`, `onUnitsChange`).
  - `useReducer` используется только для коллекции сохранённых локаций (как решено ранее), не для текущего поиска.
  - `ErrorBoundary` и `FallbackUI` временно удалён, будет написан осознанно в Feature 7.
- **Concepts explained:** Разница между `useReducer` (управление состоянием) и пропсами (передача данных); почему нельзя запихнуть все сущности в один редьюсер.
- **TODO:**
  - Реализовать Feature 2: форма в `SearchBar`, controlled input и select, `handleSearch` в `App`.
  - Заменить мок-данные в `Main.tsx` и `SavedLocationsList` на реальные пропсы (Feature 3–4).
  - Подключить `ErrorBoundary` (Feature 7).
  - Убрать дубликаты id в `MOCK_LOCATIONS` (перед Feature 4).

## 2026-12-11 — Feature 2 завершена, выбор архитектуры fetch

- **Did:** Реализована Feature 2: `SearchBar` — форма с controlled input и select, `units` и результат поиска живут в `App`, передача через пропсы. Добавлена защита от пустого поиска (`trimmedCity`), очистка поля после сабмита для UX-индикации. Кнопка получила осознанный `type="submit"`.
- **Options considered:** Где разместить fetch первичного поиска — в `SearchBar`, в `App` или в кастомном хуке. Критерии: видимость состояния запроса, минимум пропсов, чистота архитектуры.
- **Decision & justification:** Выбран Вариант B: fetch в `App` через `useEffect`, который следит за `searchResult`. `App` хранит `searchResult` (параметры), `weather` (данные) и `status` (загрузка/ошибка). Обоснование: видно состояние запроса, меньше пропсов поднимать и опускать по компонентам.
- **Concepts explained:** Разница между `SearchPayload` (что ищем) и `WeatherData` (что нашли); почему два состояния нужны, а не одно.
- **TODO:** Реализовать Feature 3 (fetch, loading, error).

## 2026-12-12 — Feature 3 завершена (первичный поиск)

- **Did:** Реализован первичный fetch через `useEffect` в `App`: геокодинг города → запрос текущей погоды и прогноза на 3 дня. Добавлены состояния `isLoading`, `error`, `weather`, `forecast`. URL-адреса Open-Meteo вынесены в константы, параметры собираются через `URLSearchParams`. Обработка ошибок: `createHttpError` для HTTP-статусов, `getErrorMessage` для человекочитаемых сообщений. Cleanup через `AbortController`. В `CurrentWeatherCard` — три состояния: скелетон (isLoading), ошибка (error), карточка (weather). `DailyForecastCard` обновлён под реальные данные.
- **Options considered:** Где разместить fetch (в `SearchBar` / в `App` / в кастомном хуке); как обрабатывать смену единиц — перезапрос к API или пересчёт на клиенте; как обрабатывать разные типы ошибок.
- вынесла логику поиска в кастомный хук, чтобы отделить состояние от представления и переиспользовать/тестировать изолированно
- **Decision & justification:**
  - Fetch в `App` через `useEffect` с зависимостями `[searchResult?.city, searchResult?.units]`. Обоснование: видно состояние запроса, меньше пропсов.
  - Смена единиц — перезапрос к API, а не пересчёт на клиенте. Обоснование: единый источник истины, отсутствие погрешностей округления, упрощение состояния, масштабируемость на Feature 4.
  - При старте запроса `weather` и `error` сбрасываются, `isLoading = true`; в `finally` — `isLoading = false` (если запрос не отменён).
- **Concepts explained:** `AbortController` и cleanup в `useEffect`; StrictMode и двойной вызов эффектов; `response.ok` и обработка HTTP-ошибок; порядок проверок в компоненте (isLoading → error → weather).
- **TODO:** Feature 4 — сохранённые локации, `useReducer`, per-item fetch.

## 2026-12-13 — Дизайн Feature 4 (сохранённые локации)

- **Did:** Спроектирована модель состояния и действий для сохранённых локаций до написания кода.
- **Options considered:** Массив vs объект; набор экшенов; способ генерации id; защита от дубликатов; пропсы vs dispatch; роль `idle`; связка `useLocalStorage` + `useReducer`; отображение статусов.
- **Decision & justification:**
  - Форма состояния: массив `SavedLocation[]` — сохраняет порядок добавления.
  - Экшены: `ADD`, `REMOVE`, `START_FETCH`, `FETCH_SUCCESS`, `FETCH_ERROR`. `TOGGLE` — для кнопки «Сохранить/Сохранено» в `CurrentWeatherCard`. `INVALIDATE_ALL` — **отклонён**, так как `units` per-location и не должны меняться глобально (соответствие Feature 4).
  - `id` генерируется в обработчике (вне редьюсера). Защита от дубликатов — по **координатам** (надёжнее, чем имя+страна).
  - `SavedLocationsList` получает **колбэки** (`onRemove`, `onRefetch` и т.д.), а не `dispatch` — для изоляции и тестируемости.
  - `status: 'idle'` — используется как явный триггер для `useEffect` при начальной загрузке из `localStorage` и при смене единиц; визуально неотличим от `loading` (скелетон), так как переход мгновенный.
  - `useLocalStorage` + `useReducer`: ленивая инициализация из `localStorage` + `useEffect` для сохранения изменений. Повреждённый `localStorage` — обёрнуть чтение/парсинг в `try/catch`, очистить ключ, вернуть `[]`.
- **Concepts explained:** Почему `units` per-location и глобальное переключение не должно их менять; почему `id` генерируется вне редьюсера; почему `try/catch` в ленивой инициализации — безопасный способ обработки повреждённых данных.
- **TODO:** Написать `useReducer`, `useLocalStorage`, обновить `SavedLocationsList` (без per-item fetch — следующий шаг).

## 2026-12-13 — Дизайн Feature 4 (уточнения)

- **Did:** Уточнены детали `TOGGLE` и роли `idle`.
- **Decision & justification:**
  - `TOGGLE` получает **готовый** `SavedLocation` (App формирует полный объект с id, name, coords, units, weather). Редьюсер только проверяет наличие по координатам и добавляет/удаляет. Обоснование: редьюсер остаётся чистым и не занимается бизнес-логикой (формированием объекта).
  - Смена единиц у сохранённой локации **не планируется**. `idle` используется только как триггер для начальной загрузки из `localStorage` (когда данные могли устареть) и при необходимости перезапроса.
- **TODO:** Написать `useReducer`, `useLocalStorage`, обновить `SavedLocationsList`.

## 2026-12-14 — Feature 4 и Feature 6 (per-item fetch) завершены, дизайн Feature 7

- **Did:** Завершены Feature 4 (сохранённые локации, `useReducer`, `useLocalStorage`) и Feature 6 (per-item fetch через `useEffect` в `SavedLocationsItem` с `AbortController`). Исправлены: `tempC` хранится в °C, отображение конвертирует в °F при imperial; `loading` используется; дублирование действий устранено.
- **Options considered:** Где ставить `ErrorBoundary` — на `LeftColumn` и `RightColumn` (A), на весь `Main` (B), на `LeftColumn` и каждый `SavedLocationsItem` (C).
- **Decision & justification:**
  - `ErrorBoundary` — **Вариант C**: обернуть `LeftColumn` (поиск) и **каждый** `SavedLocationsItem` отдельно. Обоснование: падение одной локации не роняет весь список, сохраняется работоспособность остальных.
  - Тестовая кнопка-триггер — в футере.
  - Fallback: «Упс, что-то пошло не так» + кнопка «Попробовать снова».
  - «Попробовать снова» — **сброс состояния boundary** (не перезагрузка страницы), чтобы можно было попробовать отрендерить компонент заново.
- **Concepts explained:** `ErrorBoundary` — единственный классовый компонент, потому что хуки не умеют ловить ошибки рендера. `getDerivedStateFromError` обновляет состояние, `componentDidCatch` логирует ошибку.
- **TODO:** Реализовать `ErrorBoundary` осознанно (не сгенерированный AI), подключить в `Main`, добавить тестовую кнопку в `Footer`, написать fallback UI.

## 2026-12-14 — Feature 7 завершена (Error Boundary)

- **Did:** Реализован `ErrorBoundary` (классовый компонент) с `getDerivedStateFromError` и `componentDidCatch`. Подключён в трёх местах: вокруг `LeftColumn` (SearchBar + CurrentWeatherCard + DailyForecastCard), вокруг каждого `SavedLocationsItem` (в `SavedLocationsList`), вокруг `Footer`. `ErrorTrigger` — компонент с `shouldThrow`, который бросает ошибку в рендере. Тестовая кнопка — в `Footer`. Fallback: заголовок (`fallbackTitle` или «Что-то пошло не так»), сообщение ошибки, кнопка «Попробовать снова» (сброс состояния boundary через `setState`).
- **Options considered:** Где ставить boundary — на `LeftColumn` и `RightColumn` (A), на весь `Main` (B), на `LeftColumn` и каждый `SavedLocationsItem` (C).
- **Decision & justification:** Вариант C — падение одной локации не роняет список, сохраняется работоспособность остальных. Тестовая кнопка в `Footer` (обёрнут в boundary), чтобы продемонстрировать работу boundary. «Попробовать снова» — сброс состояния boundary (не перезагрузка страницы).
- **Concepts explained:** Разница между фазой рендера (`getDerivedStateFromError`) и фазой фиксации (`componentDidCatch`); почему ошибка в `onClick` не ловится boundary; как `ErrorTrigger` бросает ошибку в рендере через `shouldThrow`.
- **TODO:** Feature 8 — тесты (Vitest + RTL), покрытие ≥80% statements.

## 2026-12-14 — Стратегия тестирования (Feature 8)

- **Did:** Определена стратегия тестирования: начать с чистых утилит и редьюсера, затем хуки, затем компоненты и интеграционные сценарии.
- **Options considered:** Порядок покрытия (утилиты → редьюсер → хуки → компоненты → App); стратегия моков (spyOn fetch для API-слоя vs vi.mock weatherApi для компонентов); что считать «поведением, видимым пользователю».
- **Decision & justification:**
  - Порядок: `weather-code.ts`, `error-mes.ts` → `locationsReducer` → `useLocalStorage` → `useSavedLocations` / `useWeatherSearch` → `CurrentWeatherCard`, `SavedLocationsItem`, `SearchBar`, `ErrorBoundary`, `ErrorTrigger` → `App` (интеграционные).
  - Моки: комбинированная стратегия — `vi.spyOn(globalThis, 'fetch')` для тестов `weatherApi` (проверка URL и обработки ответов), `vi.mock('../../utils/weatherApi')` для компонентных тестов (мокаем функции, чтобы не зависеть от сети).
  - Поведение, видимое пользователю: наличие текста ошибки, скелетона, карточки с температурой; проверка `aria-label`/`role`; не проверять внутренние вызовы `dispatch` напрямую (кроме тестов редьюсера).
- **Concepts explained:** Разница между тестированием API-слоя (spyOn fetch) и компонентов (vi.mock weatherApi); почему `renderHook` + `waitFor` нужны для хуков с `useEffect`; почему тесты редьюсера — самые простые и дают много покрытия.
- **TODO:** Написать тесты (начать с `weather-code.ts` и `error-mes.ts`).

## 2026-12-14 — Тесты утилит (weather-code, error-mes)

- **Did:** Написаны тесты для `getWeatherInfo` (все коды + fallback) и `error-mes` (createHttpError, getErrorMessage для всех типов ошибок). Использован `it.each` для параметризации.
- **Options considered:** Проверять конкретные иконки vs `toBeTruthy()`; покрывать ли пустой `error.message`.
- **Decision & justification:** Иконки проверяются через `toBeTruthy()` — иконка не влияет на логику, достаточно, что она есть. Добавлен тест для пустого `error.message` (ветка `error instanceof Error && error.message`).
- **Concepts explained:** `it.each` для параметризации тестов; покрытие ветвей (branch coverage) через тесты с разными входными данными.
- **TODO:** Тесты для `locationsReducer` (чистая функция, действия ADD/REMOVE/START_FETCH/REQUEST_REFETCH/FETCH_SUCCESS/FETCH_ERROR).

## 2026-12-14 — Тесты useLocalStorage

- **Did:** Написаны тесты для `useLocalStorage`: чтение из `localStorage`, `initialValue`, сохранение при изменении, функциональный updater, повреждённый JSON. Использован `renderHook` + `act`, очистка `localStorage` в `beforeEach`.
- **Options considered:** Ожидать удаления ключа при повреждённом JSON vs перезаписи `initialValue`; проверять `Array.isArray` vs `length === 2`.
- **Decision & justification:** При повреждённом JSON ключ перезаписывается `initialValue` (через `useEffect`), а не остаётся удалённым. Обоснование: `useEffect` синхронизирует состояние с `localStorage` при каждом изменении, гарантируя валидность данных.
- **Concepts explained:** `renderHook` и `act` для тестирования хуков; функциональный updater в `useState`; почему `useEffect` срабатывает при монтировании и перезаписывает `localStorage`.
- **TODO:** Тесты для `useSavedLocations` (хук с редьюсером), затем компоненты.

## 2026-12-14 — Тесты useSavedLocations, все тесты зелёные

- **Did:** Написаны тесты для `useSavedLocations` (гидратация, toggleLocation, removeLocation, refetchLocation, completeFetchSuccess/Error, isLocationSaved, синхронизация с localStorage). Все 53 теста в 6 файлах проходят.
- **Options considered:** Поле `temp` vs `tempC` в `WeatherData`; конвертация imperial → °C в `createSavedLocation`.
- **Decision & justification:** Поле в `WeatherData` переименовано в `tempC` для консистентности с `SavedLocation.weather.tempC`. Конвертация imperial → °C выполняется в `createSavedLocation`. `crypto.randomUUID` замокан в тестах через `vi.spyOn`.
- **Concepts explained:** `renderHook` + `act` для тестирования хуков с `useReducer`; `vi.spyOn(crypto, 'randomUUID')` для детерминированных id; синхронизация с `localStorage` через `useEffect`.
- **TODO:** Компонентные тесты (`CurrentWeatherCard`, `SavedLocationsItem`, `SearchBar`, `ErrorBoundary`, `ErrorTrigger`), затем `App` (интеграционные).

## 2026-12-14 — Компонентные тесты (ErrorBoundary, CurrentWeatherCard, SearchBar)

- **Did:** Написаны тесты для `ErrorBoundary` + `ErrorTrigger` (перехват ошибки рендера, сброс, `onReset`), `CurrentWeatherCard` (loading скелетон, error alert, metric/imperial, кнопка «Сохранить»), `SearchBar` (сабмит с `trim`, пустой ввод, смена единиц). Добавлен тест на `aria-busy` для скелетона.
- **Options considered:** Проверять скелетон через `aria-busy` vs просто «что-то есть»; передавать ли `tempC: 68` в imperial-тесте или конвертировать.
- **Decision & justification:** Тест скелетона усилен проверкой `aria-busy="true"`. В `SearchBar` проверяется `trim` и очистка поля после сабмита. В `ErrorBoundary` — `console.error` замокан через `vi.spyOn`, чтобы не засорять вывод.
- **Concepts explained:** `vi.spyOn(console, 'error').mockImplementation(() => {})` для подавления логов; `fireEvent.click` для кнопок; `getByRole('alert')` для проверки fallback.
- **TODO:** Тесты для `SavedLocationsItem` (уже есть, но проверить конвертацию imperial), `App` (интеграционные), проверить покрытие (`pnpm coverage`).
