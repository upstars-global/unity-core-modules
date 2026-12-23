# Роадмап: изоляция сторов unity-core-modules

Цель: библиотека собирается отдельно, не знает структуру проектов, получает конфигурацию при ините
и не тянет в стартовый чанк сторы, которые на старте не нужны.

## Исходное состояние (замер на v1.130.0, frontera/alpa)

| Проблема | Цифры |
|---|---|
| Импорты алиасов проекта в `src` (`@theme`, `@config`, `@helpers`, `@modules`, `@plugins`, `@router`, `@i18n`, `@types`, `@src`) | 46 файлов |
| `@ts-expect-error` / `@ts-ignore` в `src` | 201, из них ~60 из-за неразрешимых алиасов |
| Конфиг проекта | один объект `UnityConfig` (3 поля), доступен только `configStore` через `$defaultProjectConfig` |
| Сборка | нет: `vite.config.ts` ссылается на отсутствующий `src/index.ts`, приложения импортируют сырые `unity-core-modules/src/...` |
| Файлы с импортом `unity-core-modules/src/...` | frontera 766, king-front 570 |
| Сторы в статическом графе `entry-client.ts` | 43 из 50 |

Хабы, через которые на старте подтягиваются почти все сторы:

- приложение: `layouts/App/App.vue` (42 стора), `router/index.ts` (41), `controllers/authController.ts` (27);
- библиотека: `services/cashbox.ts` (16), `services/userBalance.ts` (15), `services/user.ts` (13),
  `services/compPoints.ts` (13), `controllers/handlerGlobalAttrs.ts` (13),
  `controllers/userTermsAcceptingPopup.ts` (13), `controllers/WebsocketController.ts` (9).

## Принятые решения

1. **Реестр**, а не фабрики сторов: импорты `useXxx` в приложениях не меняются по смыслу.
2. **Реестр на уровне модуля**: нужен и вне pinia (`http.ts`, хелперы, `StagController`).
   Конфиг зависит только от билда проекта, между SSR-запросами не меняется.
3. **Ленивые адаптеры только там, где вызов уже асинхронный** (попапы, тосты, нотификации).
   Остальное передаётся синхронно и маленьким.
4. **Сборка обязательна**: независимая проверка типов, отсутствие ошибок типов в проектах,
   быстрее сборка приложений, гарантия, что библиотека не знает проект.
5. **Импорт из корня пакета** (`import { useUserInfo } from "unity-core-modules"`) с рабочим
   tree-shaking. Глубокие подпути остаются для моков и точечных импортов.

## Целевой API

```ts
// приложение, store/pinia.ts
import { createUnityCore } from "unity-core-modules/core";

pinia.use(createUnityCore({
    config: {
        featureFlags, disabledCurrencies, referralStag,
        locales, cookies, stag, cashbox, userStatuses, quest, banners,
        gamesCategories, games, freshChat, gift, profile, vipClubs, compPoints, achievements,
        customerIO, limits, brand: { logo, logoMob }, routes: { routeNames },
    },
    adapters: {
        modal: () => import("@plugins/Modal"),
        toast: () => import("@plugins/Toast"),
        supportPopup: () => import("@modules/Popups/SupportPopup/SupportPopup.vue"),
        notifications: () => import("@helpers/generateNotifications"),
        gameImage, lootBoxes, userHelpers, i18n,
    },
}));

// библиотека
import { getUnityConfig, getUnityAdapter } from "../core/registry";
const { DIAMOND_STATUS } = getUnityConfig("userStatuses");
const { show } = await getUnityAdapter("modal");
```

- `UnityConfig` — интерфейс со срезами по доменам, расширяется через module augmentation.
- `getUnityConfig` бросает понятную ошибку, если срез не зарегистрирован.
- Обращения к конфигу на верхнем уровне модуля становятся ленивыми геттерами.
- `$defaultProjectConfig` и `createUnityConfigPlugin` были deprecated-обёртками на время миграции, удалены в этапе 5.

## Этапы

Все этапы — один тикет, три MR: unity-core-modules → frontera → king-front.

### 1. Ядро реестра
- `src/core/registry.ts`: `setUnityConfig`, `getUnityConfig`, `getUnityAdapter`, типы срезов.
- `createUnityCore` (pinia-плагин и заполнение реестра).
- Перевод `gameHelpers.ts`, `localization.ts`, `userBalance.ts` с `$defaultProjectConfig` на реестр.
- Тесты реестра: незарегистрированный срез, ленивый адаптер, повторный init.

### 2. Удаление алиасов по доменам
Порядок от простого к сложному:
1. Константы: `constsLocales`, `constsCookies`, `stagConsts`, `config`, `currencies`, `meta`, `games`, `stateFieldConfig`.
2. Доменные конфиги: `@config/*` (cashbox, banners, quest, gift, user-statuses, vip-clubs, profile, compPoints, achievements, customerIO).
3. Хелперы проекта: `gameImage`, `lootBoxes`, `user`, `generateNotifications`.
4. UI и роутинг: `@plugins/Modal`, `@plugins/Toast`, `@modules/*`, `@router/routeNames`, `@i18n`, логотипы.

Правило для значений: одинаковые в обоих проектах API-значения (статусы, типы, slug-и) — константы
библиотеки в `src/consts`; ID групп, ачивок, ключи сервисов и функции проекта — срезы конфига.

Сделано в группе 2:
- в `src/consts`: `gifts` (статусы и типы подарков), `banners` (категории), `cashbox` (`PAYMENT_HIDE_SOFORT`),
  `achievements` (slug-и турниров ачивок), `quest` (`DEFAULT_QUEST_SIZE`);
- новые срезы: `achievements`, `banners`, `cashbox`, `compPoints`, `customerIO`, `gifts`, `quest`,
  `userStatuses` (в нём же `profile.linkProfile` и `VIP_CLUB_STATUSES`).

Сделано в группе 3:
- в библиотеку перенесены одинаковые хелперы: `helpers/gameImage` (префикс — `games.cdnImageBasePath`)
  и `filterIssuedLootBoxes` в `helpers/lootBoxes`;
- `getUserVipGroup` / `getUserIsDiamond` — в сторе `userStatuses` по данным `userStatuses.vipGroups`
  и `userStatuses.diamondGroup`;
- новые срезы: `levels.mapLevelItem` (у king другой формат уровня — при подключении нужен каст к `ILevel`),
  `notices.eventsHandlers` (из `helpers/generateNotifications`).

Сделано в группе 4:
- в `src/consts`: `limits` (типы лимитов), `routeNames` (`ROUTE_NAMES` — имена роутов, одинаковые в обоих роутерах;
  несуществующие `categorySlotsAll` и `quests` из проверок убраны, поведение не меняется);
- новые срезы: `logo` (`full` / `mobile` — логотипы темы, когда в CMS их нет),
  `i18n.t` (перевод вне компонентов, например `key => (i18n.instance || i18n.init()).t(key)`);
- адаптеры: `toast`, `modal`, `supportPopup` (компонент попапа принятия условий) — грузятся при первом вызове.
  `showAcceptTermsPopup` открывает попап после загрузки адаптера (микротаск), ошибка загрузки пишется в лог.

После этапа:
- ESLint `no-restricted-imports` запрещает алиасы проекта в `src` — сделано;
- `@ts-expect-error` на алиасы в `src` удалены вместе с импортами — сделано.

### 3. Разрезание хабов
- Библиотека: сервисы и контроллеры не импортируют сторы, которые нужны только в редкой ветке, —
  `await import()` внутри функции. В первую очередь хабы из таблицы выше.
- Приложения: `App.vue`, `router/index.ts`, `authController.ts` — сторы и сервисы, не нужные
  для первого рендера, загружаются по требованию (guard'ы, обработчики событий, async-компоненты).
- Критерий: сторы в статическом графе `entry-client.ts` — только нужные для первого рендера.
  Целевое значение фиксируется по итогам замера после этапа 2.

Сделано в библиотеке (замер — сторы в статическом графе модуля, только импорты `src`):
- после групп 1–4 хабы библиотеки почти распались: `services/cashbox` 16 → 3, `handlerGlobalAttrs` 13 → 1,
  `userTermsAcceptingPopup` 13 → 2 (в исходном замере сторы тянулись через алиасы проекта);
- `services/user` 11 → 6: сторы страниц профиля (`userDocuments`, `userGamesHistory`, `userSecurity`,
  `userVerificationSumsub`, `userLimits`) импортируются внутри функций;
- `services/games` 8 → 7: `gameCurrent` импортируется в `loadGameBySeoTitle` / `loadGameBySlug`;
- активный pinia берётся до `await import()` и передаётся в стор явно — после `await` при SSR активным
  может быть pinia другого запроса;
- остальные сторы хабов (`userInfo`, `common`, `multilang`, `userStatuses`, `gifts`, `configStore`, каталог игр)
  нужны при старте и остаются статическими.

Часть приложений (`App.vue`, `router/index.ts`, `authController.ts`) — вместе с этапом 5:
итоговый граф `entry-client.ts` меряется только в приложении.

### 4. Сборка библиотеки
Сделано:
- `yarn build`: проверка barrel'ов, `vite build` (только ES, `preserveModules`, каждый файл `src` — entry,
  все `dependencies` и их подпути — external) и `tsc -p tsconfig.build.json` (`.d.ts` рядом с модулями в `dist`).
  Шаг `Build` добавлен в CI (`lint.yml`).
- `package.json`: `sideEffects` — только `dist/helpers/dayjs.js` (регистрирует плагины, иначе выпадает из сборки приложения), `main`/`module`/`types` → `dist/index`, `exports`:
  `.`, слои (`./core`, `./store`, `./services`, `./helpers`, `./models`, `./controllers`, `./consts`, `./plugins`),
  `./*` → модуль `dist` по подпути; переходные `./src/*`, `./types/*` и `./package.json` — текущие импорты приложений не меняются.
- Barrel'ы генерирует `scripts/barrels.mjs` (`yarn barrels`, в сборке — `--check`): `src/index.ts` и `src/<слой>/index.ts`,
  только реэкспорты, вложенные `index.ts` модулей (`helpers/PhoneHelpers`) тоже. `services/api/requests/*` входят в корень;
  запросы, чьи имена совпадали с сервисами, переименованы с суффиксом `Req` (`loadGamesCategoriesReq`, `loadGamesJackpotsReq`,
  `loadLastGamesReq`). Вне корня — только моки `services/api/requests/mockLootbox`.
  `export default` реэкспортируются под именем (`CoveryController`, `WebsocketController`, `IndexedDBController`, …),
  заглушки `export default {}` пропускаются.
- Побочные эффекты при импорте: единственный значимый — `dayjs.extend`. Плагины вынесены в `helpers/dayjs`,
  весь `src` берёт dayjs оттуда (ESLint запрещает `import dayjs from "dayjs"`), иначе tree-shaking выбросил бы
  регистрацию плагинов у сторов, которые зовут `.utc()` без импорта `formatDate`.
- `.d.ts` проходят строгий `tsc` потребителя без `skipLibCheck`: экспортированы типы из публичных сигнатур
  (`CURRENCY`, `IGameBadge`, `IGameCurrencies`, `ChatMessage`), глобальные `IBus` / `BeforeInstallPromptEvent`
  заменены импортом из `models/browser`, исправлены импорт `Currencies` в `DTO/info` и тип `ILevel.conditions`.

Прототип (потребитель на Vite 8 из frontera, импорт `useLogoStore`, внешние пакеты external):

| Импорт | Модулей в чанке | Байт |
|---|---|---|
| `from "unity-core-modules"` | 12 | 11 036 |
| `from "unity-core-modules/store"` | 12 | 10 932 |
| `from "unity-core-modules/store/logoStore"` | 12 | 10 930 |
| `unity-core-modules/src/store/logoStore` (с `.ts` и без) | 12 | ~10 930 |
| из корня без `sideEffects: false` | — | 86 200 |

`vi.mock("unity-core-modules/store/logoStore")` перехватывает импорт из корня при
`server.deps.inline: ["unity-core-modules"]` (Vitest 5 из frontera).

Доставка `dist` — сборка в `prepare`: yarn 1 при установке из git ставит devDependencies библиотеки,
запускает `prepare` (`husky` + `yarn build`) и упаковывает результат. Упаковка учитывает `.npmignore`
(копия `.gitignore` без `dist/`), поэтому состав пакета прежний плюс `dist`.
Проверено установкой `git+file://…#UN-3593` в чистый проект: ~19 с, `dist` с `.d.ts` на месте,
прототип выше даёт те же цифры, весь `dist` загружается нативным Node 26 (479 экспортов из корня).

- Плагины dayjs импортируются с `.js` (`dayjs/plugin/utc.js`): у dayjs нет `exports`, и нативный ESM Node
  без расширения их не находит — это важно для SSR и Vitest, если пакет не бандлится.
- В Vitest приложений нужен `server.deps.inline: ["unity-core-modules"]`: без него `dist` исполняет Node,
  и `vi.mock` по подпути не перехватывает импорт из корня.

### 5. Миграция приложений
Найдено при подключении frontera:
- TypeScript не подставляет `.ts` к целям `exports`, поэтому переходные пути явные: `./src/*` → `./src/*.ts`,
  `./src/*.ts` → `./src/*.ts`, каталог `./src/helpers/PhoneHelpers` → его `index.ts` (то же для `./types/*`).
- До кодмода приложение берёт ядро через `src/...` (`unity-core-modules/src/core/createUnityCore`, `.../registry`):
  импорт `unity-core-modules/core` даёт `dist/core/registry.js` — второй экземпляр реестра рядом с `src/core/registry.ts`,
  которым пользуется остальной код через `src/...`. Кодмод переключает все импорты разом.
- `ILevel`: `image` и `conditions` необязательные — у alpa уровень без них, `mapLevelItem` подходит без каста.
- `featureFlags`: `Record<string, unknown>` — у king значения флагов бывают вложенными объектами.
- Сделано: frontera `17a991fbb5`, king-front `cef833b2` — `createUnityCore` в `pinia.ts`, `unityConfig.ts` со всеми срезами,
  `setUnityConfig({ locales })` в `server-ss/index.ts`, реестр в `tests/setup.ts`; в каждом бандле один реестр.
  Серверным Vitest регистрация не понадобилась — тесты проходят без неё.

- Кодмод сделан: frontera `a7ade994b7` (769 файлов), king-front `2ca17abb` (572 файла).
  - `import … from "unity-core-modules/src/<path>"` → именованный импорт из корня; по подпути остаются
    `import * as`, `services/api/requests/*` и модули, которые грузит `tests/setup.ts` (`unityConfig.ts`, `unityLocalesConfig.ts`).
  - `vi.mock`, `importActual`, динамические `import()` → `unity-core-modules/<path>` (динамический импорт сохраняет ленивый чанк).
  - Vitest приложений: `server.deps.inline: ["unity-core-modules"]` и плагин `unityCoreImports()` из `unity-core-modules/vite`.
    Без плагина импорт из корня в тесте загружает всю библиотеку, и раз её тянет уже `tests/setup.ts`, моки в тестах не применяются
    (395 из 398 файлов frontera падали). Плагин по `dist/exports-map.json` разбивает корневой импорт на импорты модулей-владельцев.
  - Сборки frontera и king-front: один реестр в каждом бандле (client, server, service-module, server-ss).
- Найдено по ходу:
  - Rollup в `dist` превращал `import { log }` в импорт `default` — моки `Logger` только с `log` переставали работать.
    `export default log` удалён (приложения импортируют `log` по имени).
  - `store/notices` открывал IndexedDB при импорте модуля — перенесено в setup стора.
  - `.d.ts` теряли типы плагинов dayjs (`quarter`) — `/// <reference types … preserve="true" />` в `helpers/dayjs`.
  - `server-ss` собирается с `moduleResolution: node` и не видит подпути `exports`: типы для него берутся из корня,
    плагин — через `typesVersions`.

- Удалены deprecated `createUnityConfigPlugin`, `$defaultProjectConfig` (опция стора `projectConfiguration`)
  и `types/configProjectTypes`; переходные `./src/*` убраны из `exports`.

### 6. Поставка и локальная разработка
Цель: в теге релиза только сборка, без исходников и без сборки при `yarn install`; в разработке библиотека
подключается из локального клона, как раньше через `yarn link`.

Состав пакета: `package.json` (без `scripts.prepare` и `devDependencies`), `dist`, `tooling`, `types`, `ai-kit`,
`README.md`, `CHANGELOG.md`. `ai-kit` нужен: приложения читают правила из `node_modules/unity-core-modules/ai-kit`.

Релиз — артефакт в git (рекомендуется):
- semantic-release на `main` считает версию и changelog как сейчас; шаг `@semantic-release/exec` вызывает
  `scripts/release-artifact.mjs <version>`: `yarn build`, сборка состава пакета во временной папке, коммит в ветку `release`
  (родитель — предыдущий релиз, история артефактов линейная), тег `v<version>` на этом коммите, push.
  Теги исходников переименовать (`tagFormat: "src-v${version}"`), чтобы `v*` всегда указывали на артефакт.
- Приложения: `"unity-core-modules": "upstars-global/unity-core-modules#v1.133.0"` — тот же доступ по git, что сейчас,
  установка без сборки (секунды вместо ~19 с), в lock — sha артефакта.
- Альтернатива — GitHub Packages (`npm publish`, `"unity-core-modules": "npm:@upstars-global/unity-core-modules@^1.133.0"`):
  нормальный semver и диапазоны, но токен нужен в CI, Docker-сборках и у каждого разработчика.

Ветки для окружений:
- CI на push в ветку задачи собирает тот же артефакт и force-push'ит его в ветку `build/<branch>` (без тега).
- Стейдж приложения ставит `#build/UN-3593`; обновление — `yarn core:update` (`tooling/update.mjs`: убирает запись пакета из `yarn.lock` и запускает `yarn install`; `yarn upgrade` оставляет закреплённый коммит). Ветки `build/*` удаляются после merge.

Локальная разработка — `yarn link` + сборка в watch:
- В библиотеке: `yarn link` один раз, затем `yarn dev` — новый скрипт: `vite build --watch` + `tsc -p tsconfig.build.json --watch`
  + пересборка `exports-map.json` при изменении barrel'ов.
- В приложении: `yarn link unity-core-modules`, обычный `yarn dev`. Связанный пакет лежит вне `node_modules`:
  Vite его не пребандлит и следит за `dist`, Vitest инлайнит. Возврат — `yarn unlink unity-core-modules && yarn install --force`.
- В `vite.config.mts` обоих приложений нужен `resolve.dedupe: ["vue", "pinia", "vue-router", "vue-i18n"]`: у связанной
  библиотеки свой `node_modules`, без dedupe появятся два pinia и сторы библиотеки не увидят активный pinia.
- Удобнее, если понадобится: режим исходников — переменная `UNITY_CORE_SRC=../unity-core-modules` включает alias
  `unity-core-modules` → `<путь>/src/index.ts` и `unity-core-modules/*` → `<путь>/src/*`. HMR прямо по `.ts`, без watch-сборки,
  но `tsc` приложения продолжает видеть типы из `dist` — для проверки типов всё равно нужна сборка.

Сделано:
- `scripts/release-artifact.mjs`: `--version <x.y.z>` → коммит в `release` (родитель — прошлый релиз) и тег `v<x.y.z>`;
  `--branch <name>` → `build/<name>` без родителя, force-push; без `--push` только локальный коммит. Коммит собирается
  через временный индекс, рабочее дерево не трогается. Проверено: артефакт ставится из git за ~2,5 с без сборки,
  в пакете `dist`, `tooling`, `types`, `ai-kit`, `README.md`, `CHANGELOG.md` и урезанный `package.json`.
- `release.config.js`: `tagFormat: "src-v${version}"`, `publishCmd` вызывает скрипт с `--push`; ссылка diff в Slack — по `src-v`.
- `.github/workflows/build-branch.yml`: push в ветку задачи → `build/<ветка>`; удаление ветки удаляет `build/<ветка>`.
- `yarn dev` (`scripts/dev.mjs`): сборка, затем `vite build --watch`, `tsc --watch`, barrel'ы и `exports-map.json` при изменениях `src`.
- Приложения: `resolve.dedupe` (`vue`, `pinia`, `vue-router`, `vue-i18n`) в `vite.config.mts` и Vitest, раздел в readme.
- Переходные `./src/*` убраны из `exports`.

Сделано после push:
- тег исходников `src-v1.132.0` на последнем релизе — semantic-release находит предыдущую версию;
- приложения ставят `#build/UN-3593`;
- `prepare` только ставит git-хуки, `.npmignore` удалён: пакет собирается лишь скриптом артефакта, а ветка исходников
  без `dist` не работает как зависимость.

Осталось:
1. Разрешить GitHub Actions push в `release` и `build/*` (защита веток, если включена).
2. После релиза — приложения на `#v<version>`.

## Замер стартового графа

Клиентская сборка `front-ss` (`build:client`): точка входа из `index.html`, её `modulepreload` и их статические импорты;
сторы — модули `store/*` библиотеки в source map этих чанков. До — коммит перед UN-3593 (frontera на v1.131.1,
king-front на v1.132.0), после — ветка UN-3593.

| | frontera до | frontera после | king-front до | king-front после |
|---|---|---|---|---|
| Чанк `index`, gzip | 258.0 KB | 239.5 KB | 225.0 KB | 203.0 KB |
| Весь стартовый JS, gzip | 509.3 KB | 496.5 KB (−2,5%) | 553.1 KB | 448.5 KB (−19%) |
| Модулей библиотеки в старте | 180 | 178 | 173 | 170 |
| Сторов библиотеки в старте | 43 | 37 | 43 | 37 |

- Замер на сборке библиотеки `1.132.0-build.25228de`, после мержа `master`/`main` и разрезания хабов приложений.
- Из старта ушли шесть сторов, среди них `gameCurrent`, `userDocuments`, `userGamesHistory`, `userSecurity`,
  `userVerificationSumsub`.
- Изоляция сторов сама по себе стартовый JS не уменьшала: остальные сторы тянули хабы приложений (`App.vue`,
  `router/index.ts`, `authController.ts`). Основное снижение дали ленивые маршруты, CMS-компоненты, модалки,
  `@sentry/vue` и `parse5` вне стартового бандла (README приложений, раздел «Стартовый бандл клиента»).

## Проверка

- `yarn lint`, `yarn lint:tsc`, `yarn test:coverage` в библиотеке; `yarn lint:tsc` и unit-тесты в обоих приложениях.
- Замер стартового графа — раздел выше.
- SSR: рендер главной, страницы игры, кешбокса; отсутствие hydration mismatch.
- Ручная проверка: логин/регистрация, кешбокс, нотификации, попапы, тосты, смена локали, stag/реферальная ссылка.

## Риски

- Порядок инициализации: модуль читает конфиг раньше `createUnityCore` → ленивые геттеры и ошибка с названием среза.
- Разные версии библиотеки в twins (king-front 1.129, frontera 1.130) — обновить оба до одной версии перед миграцией.
- Объём одного тикета: кодмод механический, но ревью большое — держать коммиты по этапам.
- Импорт из корня в тестах загружал бы всю библиотеку — снято плагином `unityCoreImports()`; карта имён генерируется при сборке, новое имя без пересборки плагин не найдёт и оставит импорт из корня.
