## [1.134.2](https://github.com/upstars-global/unity-core-modules/compare/v1.134.1...v1.134.2) (2026-12-30)

### 🔧 Maintenance

* UN-3588 subscribe insufficient_funds ([#438](https://github.com/upstars-global/unity-core-modules/issues/438))
 ([74581b8](https://github.com/upstars-global/unity-core-modules/commit/74581b8a4454f0ea8e58db6f75f4609a944ceba0))



    * chore: UN-3588 subscribe insufficient_funds

    * chore: UN-3588 subscribe insufficient_funds

## [1.134.1](https://github.com/upstars-global/unity-core-modules/compare/v1.134.0...v1.134.1) (2026-12-23)

### 🐛 Bug Fixes

* **UN-314:** add game launch options request and handle personal limits ([#436](https://github.com/upstars-global/unity-core-modules/issues/436))
 ([0d37b38](https://github.com/upstars-global/unity-core-modules/commit/0d37b383e513ec78ce10152090e76f67278bc858))



    * fix(UN-314): add game launch options request and handle personal limits

    * fix(UN-314): propagate game launch errors to callers

## [1.134.0](https://github.com/upstars-global/unity-core-modules/compare/v1.133.0...v1.134.0) (2026-12-23)

### 🚀 Features

* **UN-3477:** add wagering percentage and normalised amounts ([#435](https://github.com/upstars-global/unity-core-modules/issues/435))
 ([851e3fd](https://github.com/upstars-global/unity-core-modules/commit/851e3fd8f5dc47887b2d27f6134cee460fdf2f01))



    - Add percentageWagering computed, rounded down from wager and total wagering

    - Add wageredNormalise and totalWageringNormalise formatted via currencyView

    - Narrow getUserTotalWagering type from number | string to number

    - Add store tests for percentage calculation, zero-total case, and normalised output

## [1.133.0](https://github.com/upstars-global/unity-core-modules/compare/v1.132.0...v1.133.0) (2026-12-21)

### 🚀 Features

* UN-2698 social registration improvements ([#354](https://github.com/upstars-global/unity-core-modules/issues/354))
 ([ae66c79](https://github.com/upstars-global/unity-core-modules/commit/ae66c797d8a03eb62fef5bbbd51c1abf38a21b16))



    * feat(UN-2698): extend update user details fields while accepting terms

    * fix

    * test

    * fix

    * fix: include popup options in modal type

## [1.132.0](https://github.com/upstars-global/unity-core-modules/compare/v1.131.1...v1.132.0) (2026-12-16)

### 🚀 Features

* **UN-3457:** add referral program config ([#434](https://github.com/upstars-global/unity-core-modules/issues/434))
 ([ab4a7ed](https://github.com/upstars-global/unity-core-modules/commit/ab4a7ed910dfe741eedc000efcbf163a8a7156a3))

## [1.131.1](https://github.com/upstars-global/unity-core-modules/compare/v1.131.0...v1.131.1) (2026-12-08)

### 🔨 Refactoring

* UNS-95 move typescript to devdep ([#431](https://github.com/upstars-global/unity-core-modules/issues/431))
 ([f5952e7](https://github.com/upstars-global/unity-core-modules/commit/f5952e7bdd275487e2979a7e7ba7256dbf077f1b))

## [1.131.0](https://github.com/upstars-global/unity-core-modules/compare/v1.130.1...v1.131.0) (2026-12-07)

### 🚀 Features

* UNS-81 removed guest related code ([#425](https://github.com/upstars-global/unity-core-modules/issues/425))
 ([091c76d](https://github.com/upstars-global/unity-core-modules/commit/091c76d40e16291688a856e14022ee1e6a5e541e))



    UNS-81 removed guest related code

    Co-authored-by: Eduard Grabchak <edgrwork@gmail.com>

## [1.130.1](https://github.com/upstars-global/unity-core-modules/compare/v1.130.0...v1.130.1) (2026-12-03)

### 🐛 Bug Fixes

* UN-3551 hotfix for group type ([#433](https://github.com/upstars-global/unity-core-modules/issues/433))
 ([9485f83](https://github.com/upstars-global/unity-core-modules/commit/9485f83ddde2a81b2d0bfa366ec1da564222b881))

## [1.130.0](https://github.com/upstars-global/unity-core-modules/compare/v1.129.0...v1.130.0) (2026-11-30)

### 🚀 Features

* **UN-3427:** add Sports Advent widget type ([#430](https://github.com/upstars-global/unity-core-modules/issues/430))
 ([3c8d448](https://github.com/upstars-global/unity-core-modules/commit/3c8d448ef6692b766030d340d702eafe56f30dfd))

## [1.129.0](https://github.com/upstars-global/unity-core-modules/compare/v1.128.0...v1.129.0) (2026-11-26)

### 🚀 Features

* UN-3452 Update MainWidget config
 ([c84c8e2](https://github.com/upstars-global/unity-core-modules/commit/c84c8e23ce9e12e521fea5ccbf3842f8e152423b))



    * feat: UN-3452 keep full main widget config in common store

    * feat: UN-3452 update widget config types

## [1.128.0](https://github.com/upstars-global/unity-core-modules/compare/v1.127.0...v1.128.0) (2026-11-26)

### 🚀 Features

* **UN-3429:** add Smartico client action tracking ([#426](https://github.com/upstars-global/unity-core-modules/issues/426))
 ([0908e61](https://github.com/upstars-global/unity-core-modules/commit/0908e61f456b0b57369904bebe155f9dac6fd0b7))

## [1.127.0](https://github.com/upstars-global/unity-core-modules/compare/v1.126.0...v1.127.0) (2026-11-26)

### 🚀 Features

* UN-3370 playa recommended ([#429](https://github.com/upstars-global/unity-core-modules/issues/429))
 ([b47a4c9](https://github.com/upstars-global/unity-core-modules/commit/b47a4c991fd99744102776862bbac63914f4aaa8))



    * feat:UN-3370 playa recommendations

    * feat:UN-3370 playa recommendations

    * feat:UN-3370 playa recommendations

    * feat:UN-3370 playa recommendations

    * feat:UN-3370 playa recommendations

    * feat:UN-3370 playa recommendations

    * feat:UN-3370 playa recommendations

    * feat:UN-3370 playa recommendations

## [1.126.0](https://github.com/upstars-global/unity-core-modules/compare/v1.125.0...v1.126.0) (2026-11-20)

### 🚀 Features

* **UN-3394:** add Smartico Inbox impression and click tracking ([#424](https://github.com/upstars-global/unity-core-modules/issues/424))
 ([d64968d](https://github.com/upstars-global/unity-core-modules/commit/d64968dfbb8cb2df488ad43c6724fd2603e6b5d8))

## [1.124.1](https://github.com/upstars-global/unity-core-modules/compare/v1.124.0...v1.124.1) (2026-11-13)

### 🔧 Maintenance

* UN-3175 support timed UTC event statuses ([#417](https://github.com/upstars-global/unity-core-modules/issues/417))
 ([b743184](https://github.com/upstars-global/unity-core-modules/commit/b743184a336b7994e569d7f25a3efad4a93aa342))



    * feat:UN-3175 (format-date): support timed UTC event statuses

    * feat:UN-3175 (format-date): support timed UTC event statuses

    * feat:UN-3175 (format-date): support timed UTC event statuses

    * feat:UN-3175 (format-date): support timed UTC event statuses

    * feat:UN-3175 (format-date): support timed UTC event statuses

## [1.124.0](https://github.com/upstars-global/unity-core-modules/compare/v1.123.2...v1.124.0) (2026-11-13)

### 🚀 Features

* UN-3420 add filter params for game provider req ([#421](https://github.com/upstars-global/unity-core-modules/issues/421))
 ([aecc9c3](https://github.com/upstars-global/unity-core-modules/commit/aecc9c3cbd7c6773f9f84ae75b69ea9305aa9348))



    feat: UN-3420 add filter params for game provider req

## [1.123.2](https://github.com/upstars-global/unity-core-modules/compare/v1.123.1...v1.123.2) (2026-11-12)

### 🐛 Bug Fixes

* **UN-3407:** load disabled bonuses config alongside with bonuses ([#416](https://github.com/upstars-global/unity-core-modules/issues/416))
 ([6456464](https://github.com/upstars-global/unity-core-modules/commit/6456464bc11801cd64f625501fdfecb8c0a38f12))

## [1.123.1](https://github.com/upstars-global/unity-core-modules/compare/v1.123.0...v1.123.1) (2026-11-10)

### 🐛 Bug Fixes

* UNS-73 Хибний AI-стаг, коли в url реферера є ‘ai’
 ([b3c28ae](https://github.com/upstars-global/unity-core-modules/commit/b3c28ae8fdf646bd83efd404decc5db780ec8dbc))

## [1.123.0](https://github.com/upstars-global/unity-core-modules/compare/v1.122.0...v1.123.0) (2026-10-29)

### 🚀 Features

* UN-3294 DS. Containers ([#415](https://github.com/upstars-global/unity-core-modules/issues/415))
 ([4bf7b73](https://github.com/upstars-global/unity-core-modules/commit/4bf7b736dc99c0cbf02f720ffa8fb5e0892d5c4d))



    * feat: UN-3294 DS. Containers

## [1.122.0](https://github.com/upstars-global/unity-core-modules/compare/v1.121.0...v1.122.0) (2026-10-20)

### 🚀 Features

* **UN-3242:** add days to banners config ([#411](https://github.com/upstars-global/unity-core-modules/issues/411))
 ([a48156f](https://github.com/upstars-global/unity-core-modules/commit/a48156f089d298dd4001f7d88bdbc83f363cbb59))



    * feat(UN-3242): add days to banners config

    * feat: made start and end liveTime banner data optional

## [1.121.0](https://github.com/upstars-global/unity-core-modules/compare/v1.120.1...v1.121.0) (2026-10-16)

### 🚀 Features

* **UN-3332:** do not load wheel configs if they are exist ([#412](https://github.com/upstars-global/unity-core-modules/issues/412))
 ([1455dcd](https://github.com/upstars-global/unity-core-modules/commit/1455dcda63b9e8a11f69f74e071fe2dfb4ffc8df))

## [1.120.1](https://github.com/upstars-global/unity-core-modules/compare/v1.120.0...v1.120.1) (2026-10-15)

### 🔨 Refactoring

* UN-3230 remove isCashboxOnboardDone
 ([4cf584e](https://github.com/upstars-global/unity-core-modules/commit/4cf584e80644f0ff96ebbdddc900fd7c61f04844))

## [1.120.0](https://github.com/upstars-global/unity-core-modules/compare/v1.119.1...v1.120.0) (2026-10-12)

### 🚀 Features

* UN-3299 masking payments ([#410](https://github.com/upstars-global/unity-core-modules/issues/410))
 ([c7fb147](https://github.com/upstars-global/unity-core-modules/commit/c7fb147652b2c7fac9b7caf771744c0db353bedf))

## [1.119.1](https://github.com/upstars-global/unity-core-modules/compare/v1.119.0...v1.119.1) (2026-10-07)

### 🐛 Bug Fixes

* UN-3234 fix unexpected redirect for el locale ([#409](https://github.com/upstars-global/unity-core-modules/issues/409))
 ([4d3c4b5](https://github.com/upstars-global/unity-core-modules/commit/4d3c4b5fc945a5e85c46ca197247807f0c4ef942))



    refactor: UN-3234 module rebuild

## [1.119.0](https://github.com/upstars-global/unity-core-modules/compare/v1.118.1...v1.119.0) (2026-10-06)

### 🚀 Features

* Add Smartico Inbox API, types, controller and store ([#399](https://github.com/upstars-global/unity-core-modules/issues/399))
 ([f732928](https://github.com/upstars-global/unity-core-modules/commit/f732928a3d34797752e60454f5e0577bce98e71e))



    * feat: Add Smartico Inbox API types and store

    * feat: Add Smartico Inbox API, types, controller and store

    * fix: review comments

    * feat: improve logic

    * refactor: move logic from component to controller

    * feat: add time from now utc formatter

    * feat: add notification sidebar state to ui store

## [1.118.0](https://github.com/upstars-global/unity-core-modules/compare/v1.117.4...v1.118.0) (2026-10-05)

### 🚀 Features

* (ai-kit): add /unity-ai:graph command and graph-ui script ([#407](https://github.com/upstars-global/unity-core-modules/issues/407))
 ([3cc9b82](https://github.com/upstars-global/unity-core-modules/commit/3cc9b8209ac292ea672935878c45f0051e5d6978))

## [1.117.4](https://github.com/upstars-global/unity-core-modules/compare/v1.117.3...v1.117.4) (2026-10-05)

### 🔧 Maintenance

* add codebase-memory-mcp graph UI script ([#406](https://github.com/upstars-global/unity-core-modules/issues/406))
 ([9dc031f](https://github.com/upstars-global/unity-core-modules/commit/9dc031fc23c55aefa1ff3d11872268b1e1acbf35))



    chore(dev): add codebase-memory-mcp graph UI script

## [1.117.3](https://github.com/upstars-global/unity-core-modules/compare/v1.117.2...v1.117.3) (2026-09-28)

### 🔧 Maintenance

* (UN-3188) add diBonusesEnabled field ([#402](https://github.com/upstars-global/unity-core-modules/issues/402))
 ([3146be5](https://github.com/upstars-global/unity-core-modules/commit/3146be5703b2322d0cb542452b7099b01b2ec6fc))



    UN-3188 add diBonusesEnabled field

## [1.117.2](https://github.com/upstars-global/unity-core-modules/compare/v1.117.1...v1.117.2) (2026-09-22)

### 🔨 Refactoring

* Удалить из кор модуля и проектов запрос loadMetaSEOReq ([#401](https://github.com/upstars-global/unity-core-modules/issues/401))
 ([d70ecc2](https://github.com/upstars-global/unity-core-modules/commit/d70ecc2e4f20e4014339335bb61ea786d89d3f85))

## [1.117.1](https://github.com/upstars-global/unity-core-modules/compare/v1.117.0...v1.117.1) (2026-09-14)

### 🐛 Bug Fixes

* UN-3183 load game category ([#389](https://github.com/upstars-global/unity-core-modules/issues/389))
 ([57773ee](https://github.com/upstars-global/unity-core-modules/commit/57773ee0e1db89abe5e69966e85866f29f81a1cf))

## [1.117.0](https://github.com/upstars-global/unity-core-modules/compare/v1.116.0...v1.117.0) (2026-09-11)

### 🚀 Features

* UN-3047 Пофиксить текущие hydration missmatch для остальных страниц ([#378](https://github.com/upstars-global/unity-core-modules/issues/378))
 ([e6c3b4b](https://github.com/upstars-global/unity-core-modules/commit/e6c3b4b8df67dab2e217e322e3f951a64df89557))



    * fix updateLocale

    * add server normalize HTML

    * remove centrifuge-legacy

    * up vue to 3.5.42

## [1.116.0](https://github.com/upstars-global/unity-core-modules/compare/v1.115.0...v1.116.0) (2026-09-08)

### 🚀 Features

* **ai-kit:** deterministic SSR and leftovers scans for review/ssr-sa… ([#398](https://github.com/upstars-global/unity-core-modules/issues/398))
 ([3260958](https://github.com/upstars-global/unity-core-modules/commit/326095834e3b78439a11296cfa0625772b5b11d7))



    feat(ai-kit): deterministic SSR and leftovers scans for review/ssr-safety skills

    Add ssr-scan.mjs and leftovers-scan.mjs, regex-only passes over the diff's added

    lines for browser APIs and debug leftovers, and wire the review and ssr-safety

    skills/agents to read their output instead of re-grepping the diff themselves.

    Co-authored-by: Claude Sonnet 5 <noreply@anthropic.com>

## [1.115.0](https://github.com/upstars-global/unity-core-modules/compare/v1.114.0...v1.115.0) (2026-09-08)

### 🚀 Features

* **ai-kit:** add commands ([#397](https://github.com/upstars-global/unity-core-modules/issues/397))
 ([97f8ea0](https://github.com/upstars-global/unity-core-modules/commit/97f8ea0a55be320a43d3625866dfc896770300c5))



    * feat(ai-kit): add /unity-ai:mr and teach mr-text the title conventions

    The skill wrote the MR body but never the title, and the two repositories

    need different shapes: the panels squash into `UN-1234: summary`, while

    unity-core-modules squashes into a Conventional Commits title that

    semantic-release reads to pick the release — so a `docs` title silently

    publishes nothing and leaves consumers unable to pin the change.

    Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>

    Claude-Session: https://claude.ai/code/session_016QXqeBSNYV6EymrtMfUV9j

    * feat(ai-kit): file findings back into the vault instead of losing them to chat

    The vault could only fill from a question query-docs missed or from an

    explicit documentation run, so everything a review, an SSR audit or a root

    cause established evaporated when the session ended and the next person paid

    to rediscover it. Adds the doctrine for where pages come from, with the test

    that decides it, and the offer at the two points that produce durable

    findings.

    Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>

    Claude-Session: https://claude.ai/code/session_016QXqeBSNYV6EymrtMfUV9j

    * fix(ai-kit): a reformat is not staleness

    source_hash covered raw bytes, so the first `eslint --fix` across a package

    would mark every page in the vault stale at once — and a vault that reports

    staleness for a reason nobody can see is one people stop believing. The hash

    now covers a normalised view: blank lines, indentation and whole-line

    comments removed. Deliberately only whole-line comments: stripping from a

    mid-line `//` would eat the tail of any line holding a URL, and a later edit

    inside that string would then go unnoticed.

    Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>

    Claude-Session: https://claude.ai/code/session_016QXqeBSNYV6EymrtMfUV9j

    * feat(ai-kit): a command for every skill, and no trigger phrases to pay for

    Nine skills could only be reached by phrasing something the description

    happened to match, which is both unreliable and expensive: a description is

    loaded into every session whether the skill is used or not, so the

    three-language trigger lists were charged to the whole team to do what a

    command does for free. Every skill now has a command, several taking the

    target as an argument, and the descriptions are one clause each — nine new

    commands for +38 always-on tokens.

    Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>

    Claude-Session: https://claude.ai/code/session_016QXqeBSNYV6EymrtMfUV9j

## [1.114.0](https://github.com/upstars-global/unity-core-modules/compare/v1.113.0...v1.114.0) (2026-09-07)

### 🚀 Features

* **ai-kit:** stage 5 — knowledge vault, without the always-on index ([#396](https://github.com/upstars-global/unity-core-modules/issues/396))
 ([d697eee](https://github.com/upstars-global/unity-core-modules/commit/d697eee6e3b0b074753c69f1015ffac2731d518b))



    * feat(ai-kit): stage 5 — knowledge vault, without the always-on index

    A page in knowledge/ carries what the code cannot: invariants, contracts,

    gotchas, and why something is the way it is. The tooling ships here, the pages

    live in the repository they describe.

    docs-map.mjs is the deterministic core — which page documents a source, whether

    that page is still true, what debt a branch carries, and what is worth

    documenting first. Freshness is a hash of the source in the page's frontmatter,

    not its mtime: mtime changes on every install and checkout and would declare

    half the vault stale for nothing. The path mapping handles a monorepo, so

    front-ss and front-core helpers of the same name do not collide, and storybook

    and the translation pipeline are excluded from documentation entirely.

    One deliberate departure from the toolkit this learned from: **no vault index is

    injected at session start.** Theirs injects it, which is a cost every session

    pays whether or not anyone asks a question, and it grows with the vault.

    `--find` costs one command, and only when a question is actually asked. The

    reading order is written into query-docs instead: the codebase graph for where,

    the page for why, the source for the rest.

    --hotpath ranks by churn, because the code that changes most is the code whose

    invariants get rediscovered most often. On frontera today that puts

    layouts/App/App.vue at 19 changes in six months, CashboxForm and gtmConstants at

    13 — a documentation backlog that comes from git rather than from opinion.

    The doctrine reference is the part that decides whether this survives: a page

    must not retell the file, must not restate the types, and stays under about 2 KB

    because it is read *instead* of the source. --lint enforces the size along with

    broken links, orphans and name collisions.

    Not shipped, deliberately: the post-commit debt queue and the Stop-hook reminder

    from the plan. With zero pages in the vault they would nag about nothing. They

    are worth adding once the vault is genuinely used, and not before.

    Plugin version 0.7.0.

    Plan: Confluence > Unity > FrontEnd > Unity AI Kit

    Ticket: UN-3195

    Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>

    Claude-Session: https://claude.ai/code/session_016QXqeBSNYV6EymrtMfUV9j

    * fix(ai-kit): skills could not run their own scripts; review cuts the always-on cost by a third

    Review of everything built so far, with one defect that mattered more than the

    rest and a set of cuts.

    **The defect.** `${CLAUDE_PLUGIN_ROOT}` is substituted only inside plugin.json

    and hooks.json. In the body of a SKILL.md it stays a literal, so nineteen files

    told the assistant to run `node "${CLAUDE_PLUGIN_ROOT}/scripts/x.mjs"`, which

    the shell resolves to `node "/scripts/x.mjs"`. Every script invocation in every

    skill was broken, and it looked fine in review because the string reads

    correctly.

    Fixed with one resolver per repository — scripts/ai.mjs, shipped as

    ai-kit/templates/ai.mjs — which finds the toolkit in the pinned package, then in

    the checkout, then in CLAUDE_PLUGIN_ROOT if it is set. Skills now say

    `node scripts/ai.mjs collect-evidence --json`: shorter, uniform across

    repositories, and it works. With no arguments it prints the version, the

    resolved path and the available scripts, which is what the doctor skill existed

    to do.

    **Cuts, measured with budget.mjs — always-on went from 1618 to 1092

    tokens, a third less, paid by every session of every developer:**

    - Skill descriptions carried five or six near-synonymous trigger phrases each.

      Kept the distinctive ones in three languages, dropped the rest.

    - Agent descriptions restated their skill. The assistant does not pick an agent

      by phrase — the skill names it — so one short line is enough.

    - Rule descriptions are printed at session start verbatim; shortened to one

      clause each.

    - The doctor skill and selfcheck.mjs are gone. They were stage-0 spike

      scaffolding: the question they answered is answered, and what remains of their

      value is in the resolver and in the drift warning.

    - vue-component restated conventions that the scaffold already applies and the

      frontend rule already owns. Removed the duplicate, kept the one line that is

      genuinely easy to get wrong (translation keys go only into en.json).

    Also corrected the review rule's own description: it claimed to be the source

    for the CI review, which is deferred to another team and not wired up.

    Plugin version 0.8.0.

    Plan: Confluence > Unity > FrontEnd > Unity AI Kit

    Ticket: UN-3195

    Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>

    Claude-Session: https://claude.ai/code/session_016QXqeBSNYV6EymrtMfUV9j

    * fix(ai-kit): the session-start hook no longer depends on one env var

    The hook ran `node "${CLAUDE_PLUGIN_ROOT}/scripts/rules-inject.mjs" || true`.

    That variable is unreliable even in hooks, and `|| true` meant a failure was

    invisible: the session would simply start without the rule index and nobody

    would know why a skill ignored a rule.

    It now tries the repository's own resolver first — `node scripts/ai.mjs

    rules-inject`, which needs no variable because hooks run in the project

    directory — and falls back to the plugin path. `|| true` stays last, because a

    hook must never break a session, but it is now the third line of defence rather

    than the first.

    Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>

    Claude-Session: https://claude.ai/code/session_016QXqeBSNYV6EymrtMfUV9j

    * refactor(ai-kit): move procedure out of the main context, where the neighbours put it

    Comparing our layout against cardona-core-service line by line: their agent

    model split is essentially ours (four sonnet, one fable, one haiku for a

    hand-edit fallback we have no analogue for), but their SKILL.md bodies are

    thinner and backed by references. write-tests there is 1.1 KB with seven

    reference files; ours was 1.9 KB with none.

    That difference is not cosmetic. A SKILL.md body is read by the **main** context

    every time the skill fires; a reference is read by the **agent**, in its own

    window and often on a cheaper model. I wrote that principle into the invariants

    and then followed it halfway.

    port-to-twin and write-tests now keep inputs, the gate and the delegation in the

    skill, with the procedure in references the agent reads itself:

    port-to-twin/references/playbook.md (branch from the twin's own default branch,

    apply by verdict, the recurring asymmetries, never cherry-pick across the

    repositories) and write-tests/references/placement.md (the per-package table,

    including that front-ss only runs tests/** so a co-located test there is

    silently never executed).

    Procedure paid for by the main context drops from ~5780 to ~5340 tokens per

    invocation, and what moved is now read by the agent instead. always-on is

    unchanged at ~1090.

    Plugin version 0.8.1.

    Plan: Confluence > Unity > FrontEnd > Unity AI Kit

    Ticket: UN-3195

    Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>

    Claude-Session: https://claude.ai/code/session_016QXqeBSNYV6EymrtMfUV9j

## [1.113.0](https://github.com/upstars-global/unity-core-modules/compare/v1.112.0...v1.113.0) (2026-09-07)

### 🚀 Features

* **ai-kit:** stage 4 — cross-repo work between the twins and the lib… ([#395](https://github.com/upstars-global/unity-core-modules/issues/395))
 ([32cc4ad](https://github.com/upstars-global/unity-core-modules/commit/32cc4ad0a82c8ec1c32cb4f61ece15ee0740df9a))



    feat(ai-kit): stage 4 — cross-repo work between the twins and the library

    The work that has no equivalent in the backoffice toolkit: two applications that

    are the same product twice, and a library both of them pin by tag.

    port-map.mjs compares the twins from disk and gives a verdict per file:

    identical (ports cleanly today), differs (already diverged — decide per hunk),

    missing-in-twin, or deleted-here with whether the twin still has the file. It

    also prints the asymmetries that actually break ports, and on the real

    checkouts that is four of them: turbo only in frontera, docs/ai-context only in

    frontera, and a guides directory spelled guides-md here and guids-md there. The

    rename is resolved in the mapping rather than ignored, so a ported guide lands

    in the directory that exists.

    check-extract.mjs answers whether a file can move into unity-core-modules. Two

    findings are blockers rather than warnings, both verified against the library:

    it ships zero .vue files, so a component cannot go there at all — a component

    both twins need belongs in packages/front-core — and code importing @ui, @views,

    @src or @front/core cannot resolve inside the library. For the aliases the

    library does use (@config, @theme and friends) it reports whether a mock exists

    in tests/mocks, because without one the extracted tests do not run.

    sync-consumers.mjs does the pin bump that was done by hand twice today: the

    package.json pin plus the three lines yarn writes for a git dependency. It is

    idempotent, and it refuses to touch the lock when the library's own dependencies

    changed between the two versions — yarn rewrites more than three lines then, and

    guessing would corrupt the file. yarn install stays mandatory: it is the only

    thing that proves the lock resolves.

    The skills carry the parts that are judgement: never cherry-pick across

    repositories with unrelated histories, never overwrite a twin's version of a

    file that already differs (that is usually a deliberate brand difference), never

    port brand copy, and always report what was left behind — that last list is the

    point of a port.

    Always-on cost is now roughly 1500 tokens; budget.mjs prints the split.

    Plugin version 0.6.0.

    Plan: Confluence > Unity > FrontEnd > Unity AI Kit

    Ticket: UN-3195

    Claude-Session: https://claude.ai/code/session_016QXqeBSNYV6EymrtMfUV9j

    Co-authored-by: Claude Opus 5 <noreply@anthropic.com>

## [1.112.0](https://github.com/upstars-global/unity-core-modules/compare/v1.111.0...v1.112.0) (2026-09-07)

### 🚀 Features

* **ai-kit:** stage 3 — component scaffold, tests, SSR audit, i18n keys  ([#394](https://github.com/upstars-global/unity-core-modules/issues/394))
 ([da96db5](https://github.com/upstars-global/unity-core-modules/commit/da96db5e808b89621133cc58d0eff644bd330ee3))



    * feat(ai-kit): warn at session start when the plugin and the pin have drifted

    The toolkit arrives through two channels that move independently: the plugin

    follows the marketplace, which tracks the repository's default branch, and

    node_modules follows the pinned tag. When they disagree something silently does

    not work — a skill calling a script the pin does not have, or AGENTS.md pointing

    at rule files that are not installed. That is exactly how `yarn ai:agents-md`

    turned into MODULE_NOT_FOUND with nothing explaining why.

    Claude Code exposes no "update available" signal to a hook, so a plugin cannot

    warn about its own updates. This drift, however, is visible locally without any

    network: compare the version of the loaded plugin against the version of the

    copy inside node_modules. The SessionStart hook now does that in applications

    and says which side is stale, and stays silent when they match or when it runs

    in the library itself.

    Auto-updating the plugin is already handled where it belongs: `autoUpdate: true`

    in each application's committed .claude/settings.json, which refreshes the

    catalogue and installs newer plugin versions in the background after startup.

    That is off by default for third-party marketplaces, which is why it is declared

    explicitly.

    Plugin version 0.4.1.

    Plan: Confluence > Unity > FrontEnd > Unity AI Kit

    Ticket: UN-3195

    Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>

    Claude-Session: https://claude.ai/code/session_016QXqeBSNYV6EymrtMfUV9j

    * fix(ai-kit): rule paths were unfollowable from the installed plugin

    The injected index printed paths like

    node_modules/unity-core-modules/0.4.1/rules/frontend.md, which do not exist, so

    an agent that trusted the index could not open a single shared rule.

    Cause: the path was derived from the parent of the plugin directory. That is the

    package root in a checkout and in node_modules, but the marketplace installs

    only the ai-kit subtree, into a directory named after the plugin version — so

    the parent there is the plugin's own cache directory and the version segment

    leaked into every path. Derived from the plugin directory instead, with the

    canonical in-package location spelled out once. Verified against a copy of the

    real install layout, and the printed paths now resolve to existing files in a

    consumer checkout.

    The same run answered the question stage 0 left open: the plugin lives in the

    global cache, so the repository root is not reachable from it. Deterministic

    scripts have to live inside the plugin, which is where they already are. CI and

    husky keep reaching them through node_modules/unity-core-modules/ai-kit/scripts.

    Two changes in service of the toolkit's own running cost, which is the point of

    unifying this work in the first place:

    - The SessionStart line is now one header line plus one line per rule instead of

      a header, an instruction, a footer and blank lines. Every session in every

      repository pays for that text verbatim.

    - budget.mjs reports what the toolkit costs in context, split into always-on

      (frontmatter and the SessionStart output) and on-trigger (bodies, playbooks,

      rules, guides). Today that is roughly 780 tokens always-on against 8400

      on-trigger — which is the whole reason skills stay thin and procedures live in

      references the agent reads itself.

    Plugin version 0.4.2.

    Plan: Confluence > Unity > FrontEnd > Unity AI Kit

    Ticket: UN-3195

    Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>

    Claude-Session: https://claude.ai/code/session_016QXqeBSNYV6EymrtMfUV9j

    * feat(ai-kit): stage 3 — component scaffold, tests, SSR audit, i18n keys

    The routine half of front-end work, with the deterministic part in a script so

    the team stops paying tokens for it.

    component-scaffold.mjs writes the files a new component needs into the places

    these repositories actually put them, which is not uniform and is what people

    get wrong: front-ss mirrors sources into tests/unit, while front-core keeps the

    test next to the source; stories live in packages/storybook-ss/src/stories; and

    new translation keys belong in src/i18n/messages/en.json and nowhere else,

    because every other locale is pulled back from Lokalise after the merge request

    and would lose anything written by hand.

    The skeleton follows what the recently written components do rather than what

    Vue tutorials do: script setup first then template, props through an interface

    with withDefaults, Tailwind in the template, tests with mount from

    @vue/test-utils and explicit vitest imports. Verified end to end in frontera —

    generated files pass the repository's own eslint, and a second run refuses to

    overwrite instead of clobbering work.

    Also fixes a rule that was wrong: testing.md claimed the test tree always

    mirrors the source tree. It does in front-ss and in this package; front-core and

    the server packages keep tests beside the source. A rule that is wrong for one

    of three repositories is worse than no rule.

    ssr-safety audits a diff for browser assumptions and hydration mismatches — the

    failure that cost this team UN-2996 and UN-3047 — and is explicit that reading

    code cannot prove a page hydrates cleanly, only a browser can.

    No new slash commands: each one costs every session about twenty tokens of

    frontmatter, and these four skills trigger from phrases people already use.

    Always-on cost after this stage is roughly 1200 tokens against 12000 on-trigger;

    budget.mjs prints the split.

    Plugin version 0.5.0.

    Plan: Confluence > Unity > FrontEnd > Unity AI Kit

    Ticket: UN-3195

    Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>

    Claude-Session: https://claude.ai/code/session_016QXqeBSNYV6EymrtMfUV9j

    * fix(ai-kit): drop the duplicated drift block left by the merge

    Resolving main into this branch kept both sides of the same block, so the

    version-drift warning printed twice whenever it fired — including the blank line

    before it. Everything else in the resolution was right: the plugin stays at

    0.5.0, the package at the released 1.111.0, and all of stage 3 survived.

    Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>

    Claude-Session: https://claude.ai/code/session_016QXqeBSNYV6EymrtMfUV9j

## [1.111.0](https://github.com/upstars-global/unity-core-modules/compare/v1.110.0...v1.111.0) (2026-09-07)

### 🚀 Features

* **ai-kit:** warn at session start when the plugin and the pin have … ([#393](https://github.com/upstars-global/unity-core-modules/issues/393))
 ([12c8a28](https://github.com/upstars-global/unity-core-modules/commit/12c8a28e1ae25a42b29bb84744070d39d0a73085))



    feat(ai-kit): warn at session start when the plugin and the pin have drifted

    The toolkit arrives through two channels that move independently: the plugin

    follows the marketplace, which tracks the repository's default branch, and

    node_modules follows the pinned tag. When they disagree something silently does

    not work — a skill calling a script the pin does not have, or AGENTS.md pointing

    at rule files that are not installed. That is exactly how `yarn ai:agents-md`

    turned into MODULE_NOT_FOUND with nothing explaining why.

    Claude Code exposes no "update available" signal to a hook, so a plugin cannot

    warn about its own updates. This drift, however, is visible locally without any

    network: compare the version of the loaded plugin against the version of the

    copy inside node_modules. The SessionStart hook now does that in applications

    and says which side is stale, and stays silent when they match or when it runs

    in the library itself.

    Auto-updating the plugin is already handled where it belongs: `autoUpdate: true`

    in each application's committed .claude/settings.json, which refreshes the

    catalogue and installs newer plugin versions in the background after startup.

    That is off by default for third-party marketplaces, which is why it is declared

    explicitly.

    Plugin version 0.4.1.

    Plan: Confluence > Unity > FrontEnd > Unity AI Kit

    Ticket: UN-3195

    Claude-Session: https://claude.ai/code/session_016QXqeBSNYV6EymrtMfUV9j

    Co-authored-by: d-tashchi <kabak133@gmail.com>

    Co-authored-by: Claude Opus 5 <noreply@anthropic.com>

## [1.110.0](https://github.com/upstars-global/unity-core-modules/compare/v1.109.0...v1.110.0) (2026-09-07)

### 🚀 Features

* **ai-kit:** impact-analysis skill, plus the deterministic facts
 ([977df44](https://github.com/upstars-global/unity-core-modules/commit/977df44195d85641b969bbe43b8bf3064a29b208))

, closes [#front](https://github.com/upstars-global/unity-core-modules/issues/)

    * feat(ai-kit): impact-analysis skill, plus the deterministic facts it stands on

    Stage 2 of the Unity AI Kit plan, first half. Turns a branch into a checklist a

    manual tester can act on: which pages to open, at which URL, what to check.

    Two scripts do the part that is not judgement, so no tokens are spent on it and

    nothing is guessed:

    collect-evidence.mjs — ticket key from the branch, base branch resolved from git

    rather than assumed (the twins disagree: master here, main there), changed files

    classified by kind and workspace, changed shared code with its importers, and

    Jira component hints drawn from the components these projects actually use.

    routes-map.mjs — the router's real table (URL, route name, component module),

    parsed from the lazy-import consts the routers use. `--for <file>` answers the

    question an impact analysis exists to answer: which pages render this file. On

    frontera it reads 80 pages from 98 route entries, and it says so honestly when a

    file is a shared component that no route renders directly, instead of inventing

    a page.

    The skill stays thin — collect, delegate, hand the report back verbatim, then

    offer the Jira write. The procedure lives in references/playbook.md and the

    agent reads it itself, so the main context does not pay for it.

    Jira I/O stays in the skill, never in the agent: a background agent cannot carry

    a user's intent into a write. Field ids are read live and re-read after writing,

    because editJiraIssue can answer 200 and silently drop a field that is not on

    that issue type's edit screen.

    Report language is Ukrainian, per the team's convention for QA and Jira output.

    Plugin version 0.3.0.

    Plan: Confluence > Unity > FrontEnd > Unity AI Kit

    Ticket: UN-3195

    Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>

    Claude-Session: https://claude.ai/code/session_016QXqeBSNYV6EymrtMfUV9j

    * feat(ai-kit): root-cause, local review and MR text skills

    Stage 2 of the Unity AI Kit plan, second half. Three skills on the facts the

    previous commit made available, and no new deterministic machinery.

    root-cause — gates on Bug and Bug-Subtask, reads the custom field id and its

    allowed options live (both differ per project, and a hardcoded id is how this

    silently writes nothing), delegates only the classification to a cheap agent,

    writes inline and reads the field back. editJiraIssue can answer 200 and drop a

    field that is not on the issue type's edit screen, so an unverified write is

    reported as a failure, not a success. No option is invented and no catch-all is

    picked when nothing fits.

    review — the same rules the team reviews by, applied before pushing, so the

    author is the first reader of an obvious mistake. Findings only, most severe

    first, each traceable to a concrete input and a concrete wrong result. Style is

    explicitly out of scope: unity-eslint-config owns it, and a review that spends

    attention on quoting missed the bug. It fixes nothing unless asked.

    mr-text — description and the author's checklist from the team's development

    flow (coverage gate, e2e for front-core, dynamic stage, two reviewers, the

## [1.109.0](https://github.com/upstars-global/unity-core-modules/compare/v1.108.2...v1.109.0) (2026-09-07)

### 🚀 Features

* **ai-kit:** shared rules as a single source for Claude, Codex and CI ([#391](https://github.com/upstars-global/unity-core-modules/issues/391))
 ([ae6e885](https://github.com/upstars-global/unity-core-modules/commit/ae6e8855e7c0796cd4917dc137a7d04cd23204f1))



    Stage 1 of the Unity AI Kit plan. Until now the same instructions lived in three

    places and had already drifted: frontera and king-front carried a byte-identical

    207-line unit-test policy, their AGENTS.md files described entirely different

    things, and king-front had no CLAUDE.md at all.

    Adds ai-kit/rules/*.md — one file per area, with frontmatter (name, description,

    appliesTo) so the same set can be filtered per repository role. Distilled from

    the existing docs/ai-context and guides-md of all three repositories, minus

    everything unity-eslint-config already enforces:

      frontend    Vue 3 / Pinia / TypeScript conventions

      testing     unit-test conventions plus the CI coverage gate

      ssr         hydration and browser-assumption rules (applications only)

      review      what a review must check — single source for the local review

                  skill and, from stage 2, for CR_REVIEW_RULES in GitLab CI

      cross-repo  how the twins and the library relate, and where an edit belongs

    ai-kit/guides/unit-tests.md is the team policy that both applications carry

    identically today; this is now the copy to edit. Removing the two duplicates is

    a follow-up together with the dependency pin bump, so nobody loses the document

    in the meantime.

    Three consumers, one source: the SessionStart hook prints the index for Claude

    (descriptions and paths only — the body is read on demand, so the always-on cost

    stays a handful of lines), sync-agents-md.mjs generates AGENTS.md for Codex, and

    stage 2 will render rules/review.md into the CI review variables.

    Paths resolve themselves: ai-kit/rules/* inside this repository,

    node_modules/unity-core-modules/ai-kit/rules/* in a consumer.

    Plugin version 0.2.0 — consumers only receive an update when this is bumped.

    Plan: Confluence > Unity > FrontEnd > Unity AI Kit

    Ticket: UN-3195

    Claude-Session: https://claude.ai/code/session_016QXqeBSNYV6EymrtMfUV9j

    Co-authored-by: d-tashchi <kabak133@gmail.com>

    Co-authored-by: Claude Opus 5 <noreply@anthropic.com>

## [1.108.2](https://github.com/upstars-global/unity-core-modules/compare/v1.108.1...v1.108.2) (2026-09-07)

### 🔧 Maintenance

* **UN-3195 ai-kit:** add unity-ai plugin skeleton for the distribution spike ([#390](https://github.com/upstars-global/unity-core-modules/issues/390))
 ([6d02428](https://github.com/upstars-global/unity-core-modules/commit/6d0242898199ac00f9297b76ce151f0d80895e32))



    chore(ai-kit): add unity-ai plugin skeleton for the distribution spike

    Stage 0 of the Unity AI Kit plan: prove the toolkit can be distributed as a

    native Claude Code plugin instead of the symlink scheme used by the backoffice

    repositories, where the tooling is pinned to the runtime dependency version.

    Adds the marketplace catalogue at the repository root, the plugin manifest, a

    SessionStart hook and one skill (doctor) whose only job is to report whether

    the plugin arrived, whether CLAUDE_PLUGIN_ROOT expands inside a hook, and

    whether the repository root is reachable from the installed plugin directory.

    That last answer decides where deterministic scripts may live: scripts that CI

    and husky call have to be reachable as node_modules/unity-core-modules/scripts/ai/*.

    No runtime code is touched and nothing is enabled automatically.

    Gate: the plugin is visible in /plugin for two different people. If it cannot

    be installed from a private GitHub repository, we fall back to .claude/ plus a

    sync script and the rest of the plan stays as it is.

    Plan: Confluence > Unity > FrontEnd > Unity AI Kit

    Claude-Session: https://claude.ai/code/session_016QXqeBSNYV6EymrtMfUV9j

    Co-authored-by: d-tashchi <kabak133@gmail.com>

    Co-authored-by: Claude Opus 5 <noreply@anthropic.com>

## [1.108.0](https://github.com/upstars-global/unity-core-modules/compare/v1.107.0...v1.108.0) (2026-08-28)

### 🚀 Features

* UN-3152 Подписка на канал analytics по new flow ([#387](https://github.com/upstars-global/unity-core-modules/issues/387))
 ([702d7be](https://github.com/upstars-global/unity-core-modules/commit/702d7be111c02a049f6ae2639cd700a26d044249))

## [1.107.0](https://github.com/upstars-global/unity-core-modules/compare/v1.106.2...v1.107.0) (2026-08-25)

### 🚀 Features

* change user group for live chat ([#383](https://github.com/upstars-global/unity-core-modules/issues/383))
 ([9c5c0d5](https://github.com/upstars-global/unity-core-modules/commit/9c5c0d5ea47cf30e70d581f5a86ffaa57268f99e))

## [1.106.2](https://github.com/upstars-global/unity-core-modules/compare/v1.106.1...v1.106.2) (2026-08-21)

### 🐛 Bug Fixes

* (UN-3098) fix queue for adding user group ([#385](https://github.com/upstars-global/unity-core-modules/issues/385))
 ([a8c4155](https://github.com/upstars-global/unity-core-modules/commit/a8c41551d17794e241e0612b8bfbbae83bc91838))



    * UN-3098 fix queue for adding user group

    * UN-3098 fix queue for adding user group

    * UN-3098 fix queue for adding user group

## [1.106.1](https://github.com/upstars-global/unity-core-modules/compare/v1.106.0...v1.106.1) (2026-08-21)

### 🐛 Bug Fixes

* UN-1867 loadBatchTournamentStatusesReq handle > 12 requests ([#386](https://github.com/upstars-global/unity-core-modules/issues/386))
 ([d4b6b75](https://github.com/upstars-global/unity-core-modules/commit/d4b6b75e411b7762b2435e6261349bb52dcaad9b))



    fix: loadBatchTournamentStatusesReq handle > 12 requests

    Co-authored-by: Eduard Grabchak <edgrwork@gmail.com>

## [1.105.0](https://github.com/upstars-global/unity-core-modules/compare/v1.104.2...v1.105.0) (2026-08-19)

### 🚀 Features

* **UN-2639:** filter snippet tournaments by group ([#381](https://github.com/upstars-global/unity-core-modules/issues/381))
 ([9940eb5](https://github.com/upstars-global/unity-core-modules/commit/9940eb5adca95d224a60838a6662e65627974169))



    * feat(UN-2639): filter snippet tournaments by group

    * fix: review comments

## [1.104.2](https://github.com/upstars-global/unity-core-modules/compare/v1.104.1...v1.104.2) (2026-08-13)

### 🔧 Maintenance

* UN-2700 (additional fix eslint errors) ([#380](https://github.com/upstars-global/unity-core-modules/issues/380))
 ([e192724](https://github.com/upstars-global/unity-core-modules/commit/e192724316d265c80f9397ec3ab7c46ceb0dcea2))



    UN-2700 (additional fix eslint errors)

## [1.104.1](https://github.com/upstars-global/unity-core-modules/compare/v1.104.0...v1.104.1) (2026-08-13)

### ⚡ Performance

* UN-2700 (additional fix eslint errors) ([#379](https://github.com/upstars-global/unity-core-modules/issues/379))
 ([7776b5b](https://github.com/upstars-global/unity-core-modules/commit/7776b5bdd77a33a8c57708d0d21f5d1f5b1cd8a1))



    UN-2700 (additional fix eslint errors)

## [1.104.0](https://github.com/upstars-global/unity-core-modules/compare/v1.103.3...v1.104.0) (2026-08-13)

### 🚀 Features

* (UN-2700) update unverifiedUsersGeo interface ([#374](https://github.com/upstars-global/unity-core-modules/issues/374))
 ([7f58fcf](https://github.com/upstars-global/unity-core-modules/commit/7f58fcf857eb86f0f06321f8264bcbf14ed4b173))



    UN-2700 update unverifiedUsersGeo interface

## [1.103.3](https://github.com/upstars-global/unity-core-modules/compare/v1.103.2...v1.103.3) (2026-08-12)

### ⚡ Performance

* Модификация работы TSLint  ([#377](https://github.com/upstars-global/unity-core-modules/issues/377))
 ([f405702](https://github.com/upstars-global/unity-core-modules/commit/f4057026158dca2dcfbfefc54f0a71d9bfce9587))

## [1.103.2](https://github.com/upstars-global/unity-core-modules/compare/v1.103.1...v1.103.2) (2026-08-11)

### 🔧 Maintenance

* **UN-825:** resolve ts errors ([#372](https://github.com/upstars-global/unity-core-modules/issues/372))
 ([7b107b1](https://github.com/upstars-global/unity-core-modules/commit/7b107b1dba5e96425967125082c5c83ee1230bdc))



    * chore(UN-825): cover ts errors with comments

    * chore(UN-825): resolve ts errors with comments

    * сhore: lint github workflow

    * fix: pipeline
* update deps ([#376](https://github.com/upstars-global/unity-core-modules/issues/376))
 ([643f003](https://github.com/upstars-global/unity-core-modules/commit/643f00376a31289550b9ed4fd334e7b916f468ce))

## [1.103.0](https://github.com/upstars-global/unity-core-modules/compare/v1.102.3...v1.103.0) (2026-08-03)

### 🚀 Features

* **UN-2961:** currency config by user group ([#369](https://github.com/upstars-global/unity-core-modules/issues/369))
 ([cb0b8ae](https://github.com/upstars-global/unity-core-modules/commit/cb0b8ae86a34e81aca9b1ec28ac6e0533555da46))



    * feat(UN-2961): currency config by user group

    * feat: add deep merge for actual currency from config

    * fix(UN-3024): return null if currencyConfig is an empty object

## [1.102.3](https://github.com/upstars-global/unity-core-modules/compare/v1.102.2...v1.102.3) (2026-07-30)

### 🐛 Bug Fixes

* UN-2921 fix snippets parse ([#370](https://github.com/upstars-global/unity-core-modules/issues/370))
 ([be6f3c0](https://github.com/upstars-global/unity-core-modules/commit/be6f3c080ca3e41ab77b948fbefc77c1be6b97cf))



    * fix: UN-2921 fix snippets parse

    * fix: UN-2921 fix snippets parse

## [1.102.2](https://github.com/upstars-global/unity-core-modules/compare/v1.102.1...v1.102.2) (2026-07-27)

### 🔧 Maintenance

* **UN-826:** add unity-eslint-config ([#368](https://github.com/upstars-global/unity-core-modules/issues/368))
 ([e2b2f03](https://github.com/upstars-global/unity-core-modules/commit/e2b2f03fa6b03e101482eae7d29d7aba855de220))

## [1.102.0](https://github.com/upstars-global/unity-core-modules/compare/v1.101.1...v1.102.0) (2026-07-23)

### 🚀 Features

* (UN-2957) add mirror cross-domain autologin handover ([#366](https://github.com/upstars-global/unity-core-modules/issues/366))
 ([a037eab](https://github.com/upstars-global/unity-core-modules/commit/a037eab873dc9dcfe4347e5d8fe4c3988719166a))



    - add shared mirrors autologin helper for sso_token persistence in IndexedDB

    - store recovery token after successful auth profile load

    - pass recovery token through service worker mirror fallback to /handover

    - add /handover page to redeem token via /api/sso/redeem

    - add no-store/referrer hardening headers for handover route

    - add focused tests for helper, auth persistence, and handover route

    - include DOM typings in unity-core-modules for existing IndexedDB usage

    Co-authored-by: d-tashchi <kabak133@gmail.com>

## [1.101.1](https://github.com/upstars-global/unity-core-modules/compare/v1.101.0...v1.101.1) (2026-07-13)

### 🐛 Bug Fixes

* (UN-2923): change method for systems request (metrics-errors-val… ([#365](https://github.com/upstars-global/unity-core-modules/issues/365))
 ([c716b9e](https://github.com/upstars-global/unity-core-modules/commit/c716b9e11b1564b7315c95fa430eb094e18db126))



    fix: (UN-2923): change method for systems request (metrics-errors-validation, game-start-performance)

    Co-authored-by: d-tashchi <kabak133@gmail.com>

## [1.101.0](https://github.com/upstars-global/unity-core-modules/compare/v1.100.0...v1.101.0) (2026-07-09)

### 🚀 Features

* (UN-2642) game aliases ([#363](https://github.com/upstars-global/unity-core-modules/issues/363))
 ([bd99a0f](https://github.com/upstars-global/unity-core-modules/commit/bd99a0f8d1c11b655d4a40bd8b84f879b8edc3da))



    * UN-2642 games aliases

    * UN-2642 games aliases

    * UN-2642 games aliases

### 📖 Documentation

* Add AI context and contribution instructions ([#364](https://github.com/upstars-global/unity-core-modules/issues/364))
 ([8e98620](https://github.com/upstars-global/unity-core-modules/commit/8e986209ca458b13ec7b0fdd60100b4d170de842))



    Co-authored-by: d-tashchi <kabak133@gmail.com>

## [1.100.0](https://github.com/upstars-global/unity-core-modules/compare/v1.99.0...v1.100.0) (2026-06-30)

### 🚀 Features

* **UN-2618:** source of funds survey freshdesk ticket creation  ([#360](https://github.com/upstars-global/unity-core-modules/issues/360))
 ([db70f8e](https://github.com/upstars-global/unity-core-modules/commit/db70f8e43d5a8e52f6bd5ac32fa2cf8cfb4edc96))



    * feat(UN-2618): source of funds survey freshdesk ticket creation

    * сhore: types

## [1.99.0](https://github.com/upstars-global/unity-core-modules/compare/v1.98.0...v1.99.0) (2026-06-25)

### 🚀 Features

* (UN-2840) automate migration stub ([#358](https://github.com/upstars-global/unity-core-modules/issues/358))
 ([20eb944](https://github.com/upstars-global/unity-core-modules/commit/20eb944d8cd0c7d8032cbd56db4f1ab050ce010c))



    * feat: UN-2840 automate migration stub

## [1.98.0](https://github.com/upstars-global/unity-core-modules/compare/v1.97.0...v1.98.0) (2026-06-24)

### 🚀 Features

* (UN-2562) handle Cloudflare challenge detection in HTTP responses ([#362](https://github.com/upstars-global/unity-core-modules/issues/362))
 ([a28f4fa](https://github.com/upstars-global/unity-core-modules/commit/a28f4fabfef18de4c3925db5f318a43b019d5de4))

, closes [#343](https://github.com/upstars-global/unity-core-modules/issues/) [#343](https://github.com/upstars-global/unity-core-modules/issues/)

## [1.97.0](https://github.com/upstars-global/unity-core-modules/compare/v1.96.0...v1.97.0) (2026-06-24)

### 🚀 Features

* (UN-2804) widget streak ([#357](https://github.com/upstars-global/unity-core-modules/issues/357))
 ([f0fffe8](https://github.com/upstars-global/unity-core-modules/commit/f0fffe819e6e59f0f68b523136734f97ae964b34))



    * UN-2804 widget streak

    * UN-2804 widget streak

    * UN-2804 widget streak

    * UN-2804 widget streak

    * UN-2804 widget streak (unauth)

    * UN-2804 fix tests

    * UN-2804 get reward after streak

## [1.96.0](https://github.com/upstars-global/unity-core-modules/compare/v1.95.0...v1.96.0) (2026-06-17)

### 🚀 Features

* UN-2860 rename payment methods ([#359](https://github.com/upstars-global/unity-core-modules/issues/359))
 ([c34d718](https://github.com/upstars-global/unity-core-modules/commit/c34d7189443449d82839aed4306df8995770c424))

## [1.95.0](https://github.com/upstars-global/unity-core-modules/compare/v1.94.0...v1.95.0) (2026-06-11)

### 🚀 Features

* **UN-2729:** notification center flow ([#350](https://github.com/upstars-global/unity-core-modules/issues/350))
 ([99de43e](https://github.com/upstars-global/unity-core-modules/commit/99de43e62c82fb09b2d60c965bd80c3eafd79d25))



    * feat(UN-2729): notification center flow

    * feat: add startBetting socket connection, cover feature with tests

    * refactor: review comments

    * fix

    * chore: load project info one more time for test

    * fix

    * chore: release prep

    * fix: tests

## [1.94.0](https://github.com/upstars-global/unity-core-modules/compare/v1.93.1...v1.94.0) (2026-06-11)

### 🚀 Features

* Вибір бонусу в касі(refactor minor)
 ([9d6450f](https://github.com/upstars-global/unity-core-modules/commit/9d6450f43bfc2e3b73c21dd290dc56630dd0d420))

## [1.93.1](https://github.com/upstars-global/unity-core-modules/compare/v1.93.0...v1.93.1) (2026-06-08)

### 🐛 Bug Fixes

* (UN-2749) handle error while cache game  ([#355](https://github.com/upstars-global/unity-core-modules/issues/355))
 ([6d7e6ae](https://github.com/upstars-global/unity-core-modules/commit/6d7e6ae17b3da7ae791886795475faf3e8b1de81))



    UN-2749 fix game set

## [1.93.0](https://github.com/upstars-global/unity-core-modules/compare/v1.92.0...v1.93.0) (2026-06-03)

### 🚀 Features

* **UN-681:** unify loadCurrentStaticPage service method to set seo m… ([#353](https://github.com/upstars-global/unity-core-modules/issues/353))
 ([f4cc4e6](https://github.com/upstars-global/unity-core-modules/commit/f4cc4e627603f08cb791bd949884e272f09123ef))



    * feat(UN-681): unify loadCurrentStaticPage service method to set seo meta data

    * chore: force actions

## [1.92.0](https://github.com/upstars-global/unity-core-modules/compare/v1.91.0...v1.92.0) (2026-05-26)

### 🚀 Features

* (UN-1031) vipadventures with array of groups ([#344](https://github.com/upstars-global/unity-core-modules/issues/344))
 ([96823ca](https://github.com/upstars-global/unity-core-modules/commit/96823ca4e4048727798cffa216964ab62092c35f))



    * UN-1031 vipadventures with array of groups

    * UN-1031 fix test

    * UN-1031

    * UN-1031 dynamic groups from config keys / terms for groups

    * UN-1031 improve unit tests

    * UN-1031 improve unit tests

    * UN-1031

    * UN-1031 config test

    * UN-1031 config test

    * UN-1031

    * UN-1031

    * UN-1031

    * UN-1031

    * UN-1031

## [1.91.0](https://github.com/upstars-global/unity-core-modules/compare/v1.90.1...v1.91.0) (2026-05-21)

### 🚀 Features

* (UN-2760) BO remove field aboveMinDeposit ([#352](https://github.com/upstars-global/unity-core-modules/issues/352))
 ([daa9db7](https://github.com/upstars-global/unity-core-modules/commit/daa9db7175cef1ac53a64d4228e34b12cbfd9383))



    UN-2760 remove field

## [1.90.1](https://github.com/upstars-global/unity-core-modules/compare/v1.90.0...v1.90.1) (2026-05-14)

### 🐛 Bug Fixes

* (UN-2409) fix game providers ([#349](https://github.com/upstars-global/unity-core-modules/issues/349))
 ([5fefd3e](https://github.com/upstars-global/unity-core-modules/commit/5fefd3e2821f74015879ce0b8ed5cd2364b225cb))



    UN-2409 fix game providers

## [1.90.0](https://github.com/upstars-global/unity-core-modules/compare/v1.89.1...v1.90.0) (2026-05-14)

### 🚀 Features

* **UN-2409v2:** cache for games endpoints ([#325](https://github.com/upstars-global/unity-core-modules/issues/325)) ([#337](https://github.com/upstars-global/unity-core-modules/issues/337))
 ([69682e8](https://github.com/upstars-global/unity-core-modules/commit/69682e88ea4695b61db778a34bbaad8acb4dedaa))

## [1.89.1](https://github.com/upstars-global/unity-core-modules/compare/v1.89.0...v1.89.1) (2026-05-13)

### 🔧 Maintenance

* **UN-2555:** types for vip program ([#342](https://github.com/upstars-global/unity-core-modules/issues/342))
 ([182b58b](https://github.com/upstars-global/unity-core-modules/commit/182b58b4f5eaea4a29fa88699268e6266d0d40cf))



    * chore: add types for vip program

    * chore: types for vip program

    * fix: tests

## [1.89.0](https://github.com/upstars-global/unity-core-modules/compare/v1.88.0...v1.89.0) (2026-05-12)

### 🚀 Features

* **UN-2508:** BO insurance bonus ([#332](https://github.com/upstars-global/unity-core-modules/issues/332))
 ([b1b7bf2](https://github.com/upstars-global/unity-core-modules/commit/b1b7bf23a1300931066cd4099bd0f3e5110e8d25))



    * feat(UN-2508): BO insurance bonus

    * feat(UN-2508): BO insurance bonus

    * feat(UN-2508): BO insurance bonus / unit tests

    * feat(UN-2508): remove noPendingWithdrawals

    * UN-2508 with activation

    * UN-2508 rename variables

## [1.88.0](https://github.com/upstars-global/unity-core-modules/compare/v1.87.0...v1.88.0) (2026-05-11)

### 🚀 Features

* UN-2713 migrate payments ([#348](https://github.com/upstars-global/unity-core-modules/issues/348))
 ([c6d4b9f](https://github.com/upstars-global/unity-core-modules/commit/c6d4b9f00485e9ef362c6de7c52725dc1cb00765))

## [1.87.0](https://github.com/upstars-global/unity-core-modules/compare/v1.86.2...v1.87.0) (2026-05-05)

### 🚀 Features

* UN-2707 new api version for two_factor ([#347](https://github.com/upstars-global/unity-core-modules/issues/347))
 ([ce07243](https://github.com/upstars-global/unity-core-modules/commit/ce072438220900d353a15b7614a3ca6213e11367))



    * feat: UN-2707 new api version for two_factor

## [1.86.2](https://github.com/upstars-global/unity-core-modules/compare/v1.86.1...v1.86.2) (2026-04-30)

### ⏪ Reverts

* "revert UN-2465-config for limits" ([#346](https://github.com/upstars-global/unity-core-modules/issues/346))
 ([be0c431](https://github.com/upstars-global/unity-core-modules/commit/be0c431125300b45c7d1dec8d6596f9cae5ac878))

, closes [#345](https://github.com/upstars-global/unity-core-modules/issues/)

## [1.86.1](https://github.com/upstars-global/unity-core-modules/compare/v1.86.0...v1.86.1) (2026-04-30)

### ⏪ Reverts

* "UN-2465-config for limits" ([#345](https://github.com/upstars-global/unity-core-modules/issues/345))
 ([4000774](https://github.com/upstars-global/unity-core-modules/commit/400077426ad7871b72cfd03313549ec190f18ca1))

, closes [#341](https://github.com/upstars-global/unity-core-modules/issues/)

## [1.86.0](https://github.com/upstars-global/unity-core-modules/compare/v1.85.0...v1.86.0) (2026-04-29)

### 🚀 Features

* **UN-2465-config:** config for limits ([#341](https://github.com/upstars-global/unity-core-modules/issues/341))
 ([becbe24](https://github.com/upstars-global/unity-core-modules/commit/becbe2442fbb1cdbad93e16194d05cf8bd707c07))



    * feat(UN-2465-config): config for limits

    * rename route

    * UN-2465 update 'day'

## [1.85.0](https://github.com/upstars-global/unity-core-modules/compare/v1.84.1...v1.85.0) (2026-04-21)

### 🚀 Features

* **UN-2605:** add welcome offer config handling ([#340](https://github.com/upstars-global/unity-core-modules/issues/340))
 ([ae5e0f2](https://github.com/upstars-global/unity-core-modules/commit/ae5e0f28bfffda1127b6364a50a6a7c83e640af0))

## [1.84.1](https://github.com/upstars-global/unity-core-modules/compare/v1.84.0...v1.84.1) (2026-04-20)

### 🔧 Maintenance

* Зміна неймінгу для finteqhub
 ([04c80ea](https://github.com/upstars-global/unity-core-modules/commit/04c80ea22211ea0e58240fa84f8af8e877f1a79d))

## [1.84.0](https://github.com/upstars-global/unity-core-modules/compare/v1.83.0...v1.84.0) (2026-04-16)

### 🚀 Features

* **UN-2604:** add custom stag for ref program ([#339](https://github.com/upstars-global/unity-core-modules/issues/339))
 ([5d3225f](https://github.com/upstars-global/unity-core-modules/commit/5d3225fb9a290b265ac4d93dbec232af1f76c8c4))



    * feat(UN-2604): add custom stag for ref program

    * feat: read referralStag from defaultProjectConfig

    * tests

## [1.83.0](https://github.com/upstars-global/unity-core-modules/compare/v1.82.0...v1.83.0) (2026-04-09)

### 🚀 Features

* **UN-2177:** add storage obj for minimum deposit value ([#331](https://github.com/upstars-global/unity-core-modules/issues/331))
 ([09f1143](https://github.com/upstars-global/unity-core-modules/commit/09f1143fed5ff6a5624a1c7e3735c310a2511408))

## [1.82.0](https://github.com/upstars-global/unity-core-modules/compare/v1.81.0...v1.82.0) (2026-04-09)

### 🚀 Features

* **UN-2591:** filter user wallets by disabled currencies ([#335](https://github.com/upstars-global/unity-core-modules/issues/335))
 ([e0421ff](https://github.com/upstars-global/unity-core-modules/commit/e0421ff4ad022b974e60c25e00a44102e70ba1a9))

## [1.81.0](https://github.com/upstars-global/unity-core-modules/compare/v1.80.2...v1.81.0) (2026-04-08)

### 🚀 Features

* (UN-1999) sumsub integration ([#320](https://github.com/upstars-global/unity-core-modules/issues/320))
 ([b9a8af5](https://github.com/upstars-global/unity-core-modules/commit/b9a8af560b3262f673971f3a78f6495df59a5f10))



    * UN-1999 subsub improvements

    * UN-1999 sumsub integration

    * UN-1999 add onHold status support

## [1.80.2](https://github.com/upstars-global/unity-core-modules/compare/v1.80.1...v1.80.2) (2026-04-08)

### ⏪ Reverts

* "UN-2409 cache for games endpoints" ([#336](https://github.com/upstars-global/unity-core-modules/issues/336))
 ([e0d910f](https://github.com/upstars-global/unity-core-modules/commit/e0d910faf15fe29e63077173d764459b95a1544c))

, closes [#325](https://github.com/upstars-global/unity-core-modules/issues/)

## [1.80.1](https://github.com/upstars-global/unity-core-modules/compare/v1.80.0...v1.80.1) (2026-04-07)

### 🐛 Bug Fixes

* Добавить проверку на корректный json в tournamentsStore.ts ([#334](https://github.com/upstars-global/unity-core-modules/issues/334))
 ([d932b28](https://github.com/upstars-global/unity-core-modules/commit/d932b28a2d2010fe63cb9023e6e95a4fb9f7d8ab))

## [1.80.0](https://github.com/upstars-global/unity-core-modules/compare/v1.79.0...v1.80.0) (2026-04-07)

### 🚀 Features

* **UN-2409:** cache for games endpoints ([#325](https://github.com/upstars-global/unity-core-modules/issues/325))
 ([8e3a9b0](https://github.com/upstars-global/unity-core-modules/commit/8e3a9b0040ed8a25de53f55b8f8fd126ad092a34))



    * UN-2409 cache for games endpoints

    * UN-2409 save jackpot by currency

## [1.79.0](https://github.com/upstars-global/unity-core-modules/compare/v1.78.0...v1.79.0) (2026-04-06)

### 🚀 Features

* **UN-1928:** referral program api and store ([#329](https://github.com/upstars-global/unity-core-modules/issues/329))
 ([481e3c9](https://github.com/upstars-global/unity-core-modules/commit/481e3c930c06d3217c159ec0bf2bcefe0eded218))



    * feat(UN-1928): referral program api and store

    * chore: cover feature with tests

    * fix: add currency param for referral request

    * fix: add currency param for referral request

    # Conflicts:

    #	src/services/referral.ts

    * fix

    * fix: tests

## [1.78.0](https://github.com/upstars-global/unity-core-modules/compare/v1.77.0...v1.78.0) (2026-03-25)

### 🚀 Features

* **UN-2535:** trigger ([#330](https://github.com/upstars-global/unity-core-modules/issues/330))
 ([cc3664f](https://github.com/upstars-global/unity-core-modules/commit/cc3664fbcf9c74ed5ed92dfa8739d2c53e1573eb))

## [1.77.0](https://github.com/upstars-global/unity-core-modules/compare/v1.76.1...v1.77.0) (2026-03-24)

### 🚀 Features

* UN-2447 Доработать текущий функционал проставления stag который находится в кор модуле в StagController.ts ([#324](https://github.com/upstars-global/unity-core-modules/issues/324))
 ([aa781b4](https://github.com/upstars-global/unity-core-modules/commit/aa781b4f75df04138b02b31a3f8159f18d318c82))



    Добавлено отслеживание AI трафика

## [1.76.1](https://github.com/upstars-global/unity-core-modules/compare/v1.76.0...v1.76.1) (2026-03-18)

### 🐛 Bug Fixes

* UN-2322 fix reload user data ([#326](https://github.com/upstars-global/unity-core-modules/issues/326))
 ([f30c921](https://github.com/upstars-global/unity-core-modules/commit/f30c9214af991574566fa2044668accc2b9cbb17))

## [1.76.0](https://github.com/upstars-global/unity-core-modules/compare/v1.75.0...v1.76.0) (2026-03-09)

### 🚀 Features

* (UN-2397) introduce maintenance mode handling and enhance error reporting ([#323](https://github.com/upstars-global/unity-core-modules/issues/323))
 ([d0c6e07](https://github.com/upstars-global/unity-core-modules/commit/d0c6e07a4e4f74634afb3e5b77cb736dbdeda395))



    * feat: introduce maintenance mode handling and enhance error reporting

    - Add new `BUS_EVENTS.MAINTENANCE_MODE` for handling maintenance mode events.

    - Include response headers in `HttpError`.

    - Update error handling logic to emit `MAINTENANCE_MODE` event for 503 responses with proper headers.

    - Adjust formatting for consistency in string interpolation.

    * test: add unit tests for EventBus and http client functionality

    * test: remove unnecessary console.log spy in http client tests

## [1.75.0](https://github.com/upstars-global/unity-core-modules/compare/v1.74.0...v1.75.0) (2026-03-03)

### 🚀 Features

* Un 2277 ([#322](https://github.com/upstars-global/unity-core-modules/issues/322)) add info for cancel bonus
 ([53887a8](https://github.com/upstars-global/unity-core-modules/commit/53887a86b16e98826721c4b8c4cb19b5e53f6319))



    * feat: UN-2277 add info for cancel bonus

## [1.74.0](https://github.com/upstars-global/unity-core-modules/compare/v1.73.0...v1.74.0) (2026-03-02)

### 🚀 Features

* UN-919 add ValdemoroController
 ([e058b7f](https://github.com/upstars-global/unity-core-modules/commit/e058b7f9c2cecff8ac1f05417318572af8d0ec7c))

## [1.73.0](https://github.com/upstars-global/unity-core-modules/compare/v1.72.1...v1.73.0) (2026-02-26)

### 🚀 Features

* **UN-2181:** new way to detect multiacc block ([#319](https://github.com/upstars-global/unity-core-modules/issues/319))
 ([432f3fc](https://github.com/upstars-global/unity-core-modules/commit/432f3fc6b5abfed0dd1a520137366f4e37d33eb6))



    * UN-2181 DTO update

    * UN-2181 new multiacc endpoint

    * UN-2181 replace unit test

    * UN-2181 educe api call on withdraw tab

## [1.72.1](https://github.com/upstars-global/unity-core-modules/compare/v1.72.0...v1.72.1) (2026-02-24)

### ⚡ Performance

* patch/minor update dependencies
 ([79ec718](https://github.com/upstars-global/unity-core-modules/commit/79ec71894b22f321b33c1f79ece948b5b2147dcf))

## [1.72.0](https://github.com/upstars-global/unity-core-modules/compare/v1.71.1...v1.72.0) (2026-02-23)

### 🚀 Features

* **UN-367:** auth service, cleanup all stores from requests, fix dependencies cycle ([#313](https://github.com/upstars-global/unity-core-modules/issues/313))
 ([ae3f660](https://github.com/upstars-global/unity-core-modules/commit/ae3f660140613c46f93c51bb4f65b8404b4225dd))



    * feat: refactor auth store

    * feat: games common store requests to service

    * feat: gamesProviders store requests to service

    * feat: gamesFavorite store requests to service

    * feat: cms store requests to service

    * fix: paths

    * feat: gameCurrent store requests to service

    * feat: gamesCategory store requests to service

    * feat: winnersJackpot store requests to service

    * feat: winners store requests to service

    * feat: managePages store requests to service

    * feat: logoStore requests to service

    * feat: banners store requests to service

    * feat: remove fetch services

    * fix: dependencies cycle

    * fix: tests

    * test: winnersJackpot store test

    * test: fix report

    * fix: tests

    * fix: paths

    * fix

## [1.71.1](https://github.com/upstars-global/unity-core-modules/compare/v1.71.0...v1.71.1) (2026-02-19)

### 🐛 Bug Fixes

* UN-2365 set player info after confirm email ([#318](https://github.com/upstars-global/unity-core-modules/issues/318))
 ([f54614e](https://github.com/upstars-global/unity-core-modules/commit/f54614eb40fa45dffeca78b5216617b4eab0925b))

## [1.71.0](https://github.com/upstars-global/unity-core-modules/compare/v1.70.1...v1.71.0) (2026-02-17)

### 🚀 Features

* (UN-2288): replace featureFlags with $defaultProjectConfig and add ConfigPlugin ([#314](https://github.com/upstars-global/unity-core-modules/issues/314))
 ([3f94149](https://github.com/upstars-global/unity-core-modules/commit/3f94149afee8365e93c524d0c083b4fd5f563d66))



    * feat: (UN-2288): replace featureFlags with $defaultProjectConfig and add ConfigPlugin

    * refactor: remove debug console logs and adjust test mocks for `$defaultProjectConfig`

    * refactor: remove unused featureFlags import and update test mocks

    * refactor: remove redundant newline in test mock setup

## [1.70.1](https://github.com/upstars-global/unity-core-modules/compare/v1.70.0...v1.70.1) (2026-02-10)

### 🐛 Bug Fixes

* UN-2318 send SeasonInfo request only for vip users ([#317](https://github.com/upstars-global/unity-core-modules/issues/317))
 ([c684264](https://github.com/upstars-global/unity-core-modules/commit/c684264ba86d81bfc0b66ce4296ce15750eb8401))

## [1.70.0](https://github.com/upstars-global/unity-core-modules/compare/v1.69.0...v1.70.0) (2026-02-09)

### 🚀 Features

* **UN-2146:** check user access request and service  ([#309](https://github.com/upstars-global/unity-core-modules/issues/309))
 ([7b4ecd6](https://github.com/upstars-global/unity-core-modules/commit/7b4ecd64c5d550691a4d1a28f0bf7b44da3c2bef))



    * feat(UN-2146): check user access request and service
* **UN-2146:** check user access request and service ([#315](https://github.com/upstars-global/unity-core-modules/issues/315))
 ([9f8621d](https://github.com/upstars-global/unity-core-modules/commit/9f8621ded0fcc00a7765cdc3e622cc8252e55a05))



    * fix: yarn lock
* **UN-2146:** check user access request and service ([#316](https://github.com/upstars-global/unity-core-modules/issues/316))
 ([e920c14](https://github.com/upstars-global/unity-core-modules/commit/e920c1420dacc32cd18945aa12e54c7dc1271e64))

## [1.69.0](https://github.com/upstars-global/unity-core-modules/compare/v1.68.1...v1.69.0) (2026-02-09)

### 🚀 Features

* UN-1988 add PORTOFRANCO season-start api ([#312](https://github.com/upstars-global/unity-core-modules/issues/312))
 ([fedc6da](https://github.com/upstars-global/unity-core-modules/commit/fedc6da6d60240d62784d9530993baead848a3b1))



    * feat: UN-1988 add PORTOFRANCO season-start api

    * feat: UN-1988 add PORTOFRANCO season-start api

## [1.68.1](https://github.com/upstars-global/unity-core-modules/compare/v1.68.0...v1.68.1) (2026-01-29)

### 🔨 Refactoring

* UN-2102 refactor loot box interfaces ([#307](https://github.com/upstars-global/unity-core-modules/issues/307))
 ([3ab174a](https://github.com/upstars-global/unity-core-modules/commit/3ab174af0958a9f015e0f71393841267b5c7d94f))



    * refactor: UN-2102 refactor loot box interfaces

## [1.68.0](https://github.com/upstars-global/unity-core-modules/compare/v1.67.0...v1.68.0) (2026-01-27)

### 🚀 Features

* UN-2105 Доробки по ачівкам + доставити на прод ([#299](https://github.com/upstars-global/unity-core-modules/issues/299))
 ([221a716](https://github.com/upstars-global/unity-core-modules/commit/221a716d29f0f4df67d8af6533c22de44de4c0b1))

## [1.67.0](https://github.com/upstars-global/unity-core-modules/compare/v1.66.4...v1.67.0) (2026-01-26)

### 🚀 Features

* **UN-348:** refactor tournamentsStore and cover it with tests ([#304](https://github.com/upstars-global/unity-core-modules/issues/304))
 ([7e570c9](https://github.com/upstars-global/unity-core-modules/commit/7e570c9a368ab2a758a997a939fcb84d20308886))

## [1.66.4](https://github.com/upstars-global/unity-core-modules/compare/v1.66.3...v1.66.4) (2026-01-20)

### 🐛 Bug Fixes

* userBalance.ts minor ([#308](https://github.com/upstars-global/unity-core-modules/issues/308))
 ([00eb3ac](https://github.com/upstars-global/unity-core-modules/commit/00eb3ac7aed9c6116d3a107debe5876875745410))



    userBalance.ts fix minor

## [1.66.3](https://github.com/upstars-global/unity-core-modules/compare/v1.66.2...v1.66.3) (2026-01-20)

### 🧪 Testing

* UN-1958 [unit-tests] userBalance
 ([dceda7e](https://github.com/upstars-global/unity-core-modules/commit/dceda7ef32046b24fd757638d8b363aa40d0a157))

## [1.66.2](https://github.com/upstars-global/unity-core-modules/compare/v1.66.1...v1.66.2) (2026-01-20)

### 🐛 Bug Fixes

* **UN-2143:** promisify addScript method to reject error on script load for cashbox metrics feature  ([#306](https://github.com/upstars-global/unity-core-modules/issues/306))
 ([805a407](https://github.com/upstars-global/unity-core-modules/commit/805a4071a2421c33984cc735ba0608c3850c8217))



    fix: metrics

## [1.66.1](https://github.com/upstars-global/unity-core-modules/compare/v1.66.0...v1.66.1) (2026-01-19)

### 🐛 Bug Fixes

* **UN-2113:** use only less than 0 current_value_amount_cents for limit ([#298](https://github.com/upstars-global/unity-core-modules/issues/298))
 ([f52f5d6](https://github.com/upstars-global/unity-core-modules/commit/f52f5d6ea814fc590258541573ba1780617dfb85))



    fix(UN-2113): use only less than 0 current_value_amount_cents for limit reach calculation

## [1.66.0](https://github.com/upstars-global/unity-core-modules/compare/v1.65.0...v1.66.0) (2026-01-15)

### 🚀 Features

* **UN-1959:** refactor userInfo store and cover it with tests ([#277](https://github.com/upstars-global/unity-core-modules/issues/277))
 ([a2920be](https://github.com/upstars-global/unity-core-modules/commit/a2920beca65739b9ae306c2e27528d7bcea4ac47))



    * feat(UN-1959): refactor userInfo store and cover it with tests

    * fix: review comments

    * fix: tests

    * fix: review comments

    * fix

    * fix: user service

    * fix: tests

## [1.65.0](https://github.com/upstars-global/unity-core-modules/compare/v1.64.0...v1.65.0) (2026-01-15)

### 🚀 Features

* UN-1997 add manageWithdraw config ([#295](https://github.com/upstars-global/unity-core-modules/issues/295))
 ([d06bc25](https://github.com/upstars-global/unity-core-modules/commit/d06bc256982c9e6f9f46eefe41a891d208de9064))



    * feat: UN-1997 add manageWithdraw config

## [1.64.0](https://github.com/upstars-global/unity-core-modules/compare/v1.63.0...v1.64.0) (2026-01-14)

### 🚀 Features

* UN-2000 add daily-bonus-config ([#292](https://github.com/upstars-global/unity-core-modules/issues/292))
 ([8ab8ed4](https://github.com/upstars-global/unity-core-modules/commit/8ab8ed411a57f7976e99acb383de505ab9495aee))



    * feat: UN-2000 add daily-bonus-config

## [1.63.0](https://github.com/upstars-global/unity-core-modules/compare/v1.62.2...v1.63.0) (2026-01-13)

### 🚀 Features

* **UN-1921:** cache configs ([#273](https://github.com/upstars-global/unity-core-modules/issues/273))
 ([3f3dddb](https://github.com/upstars-global/unity-core-modules/commit/3f3dddb63f7f2b3af0b4a2101a0517da31e7463c))



    * UN-1921 cache configs

    * added log

    * added log

    * remove log

## [1.62.2](https://github.com/upstars-global/unity-core-modules/compare/v1.62.1...v1.62.2) (2026-01-13)

### 🧪 Testing

* UN-1962 [unit-tests] vipAdventures ([#290](https://github.com/upstars-global/unity-core-modules/issues/290))
 ([8ecaa39](https://github.com/upstars-global/unity-core-modules/commit/8ecaa39867c7cf5510b2d80e54f5ea3657b9c649))

## [1.62.1](https://github.com/upstars-global/unity-core-modules/compare/v1.62.0...v1.62.1) (2026-01-12)

### ⏪ Reverts

* "UN-2035 fix and refactor achiemvents conditions" ([#301](https://github.com/upstars-global/unity-core-modules/issues/301))
 ([ade3f2a](https://github.com/upstars-global/unity-core-modules/commit/ade3f2a89473a76fac79d1fb3d300ec21cd56570))

, closes [#296](https://github.com/upstars-global/unity-core-modules/issues/)

## [1.62.0](https://github.com/upstars-global/unity-core-modules/compare/v1.61.2...v1.62.0) (2026-01-12)

### 🚀 Features

* (UN-2035) fix and refactor achiemvents conditions ([#296](https://github.com/upstars-global/unity-core-modules/issues/296))
 ([05a5c4c](https://github.com/upstars-global/unity-core-modules/commit/05a5c4c5994ffde42f88cb6777d53829d8e57e4d))



    * UN-2035 add debug info

    * UN-2035 simplify conditions

## [1.61.2](https://github.com/upstars-global/unity-core-modules/compare/v1.61.1...v1.61.2) (2026-01-12)

### 🔨 Refactoring

* UN-2066: chore: update API endpoints to use `/api-fe` prefix and appl… ([#284](https://github.com/upstars-global/unity-core-modules/issues/284))
 ([27281a5](https://github.com/upstars-global/unity-core-modules/commit/27281a54a266ed9aea785947701772b0873264d4))



    UN-2066: chore: update API endpoints to use `/api-fe` prefix and apply consistent code formatting

    Co-authored-by: d-tashchi <kabak133@gmail.com>

## [1.61.0](https://github.com/upstars-global/unity-core-modules/compare/v1.60.0...v1.61.0) (2026-01-08)

### 🚀 Features

* **UN-1961:** refactor userStatuses store and cover it with tests ([#281](https://github.com/upstars-global/unity-core-modules/issues/281))
 ([e1101e5](https://github.com/upstars-global/unity-core-modules/commit/e1101e56d696a410e9ff13a8ae5b9478e5244be8))

## [1.60.0](https://github.com/upstars-global/unity-core-modules/compare/v1.59.0...v1.60.0) (2026-01-06)

### 🚀 Features

* **UN-1960:** refactore userLimits store and cover it with tests ([#294](https://github.com/upstars-global/unity-core-modules/issues/294))
 ([87b5d1e](https://github.com/upstars-global/unity-core-modules/commit/87b5d1e403450d5afdc07f8e54f67f36fa41cd46))

, closes [#286](https://github.com/upstars-global/unity-core-modules/issues/)

## [1.59.0](https://github.com/upstars-global/unity-core-modules/compare/v1.58.0...v1.59.0) (2026-01-05)

### 🚀 Features

* (UN-2089) adventure - compare without hours ([#293](https://github.com/upstars-global/unity-core-modules/issues/293))
 ([8bbbb15](https://github.com/upstars-global/unity-core-modules/commit/8bbbb15bc669e4e47a1fab06c03126a2da57758a))

## [1.58.0](https://github.com/upstars-global/unity-core-modules/compare/v1.57.0...v1.58.0) (2025-12-30)

### ⏪ Reverts

* 1.57.0 ([#286](https://github.com/upstars-global/unity-core-modules/issues/286))
 ([26063e1](https://github.com/upstars-global/unity-core-modules/commit/26063e16be1f3fdc8ef452f36389dff31bab7b23))

, closes [#279](https://github.com/upstars-global/unity-core-modules/issues/)

### 🚀 Features

* enforce dependency cruise thresholds ([#289](https://github.com/upstars-global/unity-core-modules/issues/289))
 ([a9a43b5](https://github.com/upstars-global/unity-core-modules/commit/a9a43b5ca574cfffbc650f78377ace0ebd2b59c2))



    * feat: enforce dependency cruise thresholds

    - Add `depcruise-threshold.mjs` script to validate `depcruise` results against defined error and warning limits.

    - Integrate `depcruise:check` script into pre-commit and CI workflows.

    - Update `package.json` with `depcruise:check` command definition.

    * refactor: clean up logging in `depcruise-threshold.mjs` script

## [1.56.0](https://github.com/upstars-global/unity-core-modules/compare/v1.55.3...v1.56.0) (2025-12-23)

### 🚀 Features

* UN-1995 add cashbox presets
 ([8aba5c0](https://github.com/upstars-global/unity-core-modules/commit/8aba5c01c34b3c3d3e5d035866a1267dfb372d8e))

## [1.55.3](https://github.com/upstars-global/unity-core-modules/compare/v1.55.2...v1.55.3) (2025-12-23)

### 🐛 Bug Fixes

* UN-2049 modify loadStaticPages ([#280](https://github.com/upstars-global/unity-core-modules/issues/280))
 ([e63e792](https://github.com/upstars-global/unity-core-modules/commit/e63e79217632933d7dd36cd63a061ccca77fbcec))

## [1.55.2](https://github.com/upstars-global/unity-core-modules/compare/v1.55.1...v1.55.2) (2025-12-22)

### 🐛 Bug Fixes

* UN-2060 check if variables exist in vip adventure config ([#282](https://github.com/upstars-global/unity-core-modules/issues/282))
 ([5d4c4d8](https://github.com/upstars-global/unity-core-modules/commit/5d4c4d80bb2908d90e0335ec534d283f16c5265e))

## [1.55.1](https://github.com/upstars-global/unity-core-modules/compare/v1.55.0...v1.55.1) (2025-12-19)

### 🔧 Maintenance

* UN-1967 add seasonInfo to vip config ([#276](https://github.com/upstars-global/unity-core-modules/issues/276))
 ([0876880](https://github.com/upstars-global/unity-core-modules/commit/087688096591aa263faa02b48f9925cbd4b8f6e8))



    chore: UN-1967 add seasonInfo to vip config

## [1.55.0](https://github.com/upstars-global/unity-core-modules/compare/v1.54.0...v1.55.0) (2025-12-15)

### 🚀 Features

* **UN-349:** move user stores requests to user service and cover them with tests ([#271](https://github.com/upstars-global/unity-core-modules/issues/271))
 ([8e21e02](https://github.com/upstars-global/unity-core-modules/commit/8e21e02dd8da316036eac3d2efd3c1f5719458bb))



    * feat: refactor user stores and cover them with tests

    * refactor: move requests from userSecurity and userBonusesAndCoupon stores to user service

    * fix: tests

    * fix: review comments

## [1.54.0](https://github.com/upstars-global/unity-core-modules/compare/v1.53.1...v1.54.0) (2025-12-08)

### 🚀 Features

* **UN-1679:** vip adventures variables ([#272](https://github.com/upstars-global/unity-core-modules/issues/272))
 ([8f1d54d](https://github.com/upstars-global/unity-core-modules/commit/8f1d54d4b6300c09ec59b01f738e07f15dbb3c33))



    * UN-1679 vip adventure config variables

    * UN-1679 export config

    * UN-1679 update type

    * UN-1679 update types

    * fix: loadVipAdventuresConfig

## [1.53.1](https://github.com/upstars-global/unity-core-modules/compare/v1.53.0...v1.53.1) (2025-12-04)

### 🔧 Maintenance

* UN-1832 - update interface ([#270](https://github.com/upstars-global/unity-core-modules/issues/270))
 ([8aff95a](https://github.com/upstars-global/unity-core-modules/commit/8aff95a0b128597d2292486c839dd0f058db3fe8))

## [1.53.0](https://github.com/upstars-global/unity-core-modules/compare/v1.52.0...v1.53.0) (2025-12-03)

### 🚀 Features

* **UN-351:** refactor jackpots store and cover it with tests ([#269](https://github.com/upstars-global/unity-core-modules/issues/269))
 ([e326eb1](https://github.com/upstars-global/unity-core-modules/commit/e326eb1cd0fa0b6a14f559f7429e70e54f6600d0))



    feat: refactor jackpots store and cover it with tests

## [1.52.0](https://github.com/upstars-global/unity-core-modules/compare/v1.51.0...v1.52.0) (2025-11-25)

### 🚀 Features

* **UN-365:** refactor common store by moving requests to separate service file ([#263](https://github.com/upstars-global/unity-core-modules/issues/263))
 ([8dc5ea5](https://github.com/upstars-global/unity-core-modules/commit/8dc5ea50bc141d2a44d5b904ebd0151de6d682c6))



    feat: refactor common store by moving requests to separate service file

## [1.51.0](https://github.com/upstars-global/unity-core-modules/compare/v1.50.2...v1.51.0) (2025-11-25)

### 🚀 Features

* **UN-1897:** fiat converter rates
 ([88c5908](https://github.com/upstars-global/unity-core-modules/commit/88c59084f5cb40f1e6931b337f82ef213c88360c))



    UN-1897 fix isCryptoCurrency

## [1.50.2](https://github.com/upstars-global/unity-core-modules/compare/v1.50.1...v1.50.2) (2025-11-24)

### 🧪 Testing

* **UN-346:** achievements store types and tests ([#267](https://github.com/upstars-global/unity-core-modules/issues/267))
 ([13dfaa8](https://github.com/upstars-global/unity-core-modules/commit/13dfaa8eed9d4669c39e2326ac1e5a0a7cdbac86))

, closes [#260](https://github.com/upstars-global/unity-core-modules/issues/) [#265](https://github.com/upstars-global/unity-core-modules/issues/)

## [1.50.1](https://github.com/upstars-global/unity-core-modules/compare/v1.50.0...v1.50.1) (2025-11-21)

### 🐛 Bug Fixes

* change test config ([#268](https://github.com/upstars-global/unity-core-modules/issues/268))
 ([067500f](https://github.com/upstars-global/unity-core-modules/commit/067500f05ef2f87c69a4fdbd69c3c0bea8d6ca98))

## [1.50.0](https://github.com/upstars-global/unity-core-modules/compare/v1.49.5...v1.50.0) (2025-11-21)

### 🚀 Features

* UN-1502 add config for enabled games ([#251](https://github.com/upstars-global/unity-core-modules/issues/251))
 ([ee56db0](https://github.com/upstars-global/unity-core-modules/commit/ee56db07985676cab741ee46bd276b2764963a2d))



    * UN-1502 add config for enabled games

    * UN-1502 add config for enabled games

    * UN-1502 add config for enabled games

    * UN-1502 delete slice for test

    * UN-1502 fix

    * UN-1502 fix test

## [1.49.5](https://github.com/upstars-global/unity-core-modules/compare/v1.49.4...v1.49.5) (2025-11-21)

### 🐛 Bug Fixes

* 422 по api/groups
 ([50c4531](https://github.com/upstars-global/unity-core-modules/commit/50c4531616db7e4c4043cbcdce65701681da8b2c))



    fix and refactor changeUserToGroup

## [1.49.4](https://github.com/upstars-global/unity-core-modules/compare/v1.49.3...v1.49.4) (2025-11-20)

### ⏪ Reverts

* "test: achievements store tests ([#260](https://github.com/upstars-global/unity-core-modules/issues/260))" ([#265](https://github.com/upstars-global/unity-core-modules/issues/265))
 ([a0bcfb3](https://github.com/upstars-global/unity-core-modules/commit/a0bcfb34bb085ec70406952a01c1c36a35a19eca))

## [1.49.3](https://github.com/upstars-global/unity-core-modules/compare/v1.49.2...v1.49.3) (2025-11-20)

### 🐛 Bug Fixes

* UN-1930 fix get random game ([#264](https://github.com/upstars-global/unity-core-modules/issues/264))
 ([b8ea9dd](https://github.com/upstars-global/unity-core-modules/commit/b8ea9dde5a674456bfb54c3d611851faf528e45e))

## [1.49.2](https://github.com/upstars-global/unity-core-modules/compare/v1.49.1...v1.49.2) (2025-11-19)

### 🧪 Testing

* achievements store tests ([#260](https://github.com/upstars-global/unity-core-modules/issues/260))
 ([cc6fdb6](https://github.com/upstars-global/unity-core-modules/commit/cc6fdb63ba9626f7c45539fd054fcc8706c2bdc6))



    * test: achievements store tests

    * fix

## [1.49.1](https://github.com/upstars-global/unity-core-modules/compare/v1.49.0...v1.49.1) (2025-11-19)

### 🧪 Testing

* add log for 422 status code in changePlayerGroup
 ([52aff57](https://github.com/upstars-global/unity-core-modules/commit/52aff573a85d908d53f8f32e2c7ee09f91569645))

## [1.49.0](https://github.com/upstars-global/unity-core-modules/compare/v1.48.2...v1.49.0) (2025-11-17)

### 🚀 Features

* **UN-1775:** run terms popup in a main product ([#244](https://github.com/upstars-global/unity-core-modules/issues/244))
 ([69acd24](https://github.com/upstars-global/unity-core-modules/commit/69acd24fa3d0e471cc0a8f29ff1a17af001b3629))



    * feat(UN-1775): run terms popup in a main product

    * fix: Pass the accept terms handler as a prop to the accept terms modal.

## [1.48.2](https://github.com/upstars-global/unity-core-modules/compare/v1.48.1...v1.48.2) (2025-11-14)

### 🐛 Bug Fixes

* minor changeUserToGroup
 ([ade8451](https://github.com/upstars-global/unity-core-modules/commit/ade8451973c0407facd72d6ad2eefe20faf33eb4))



    UN-1902: fix 422 по api/groups

## [1.48.1](https://github.com/upstars-global/unity-core-modules/compare/v1.48.0...v1.48.1) (2025-11-14)

### 🐛 Bug Fixes

* 422 api/groups and minor refactor
 ([24d92dd](https://github.com/upstars-global/unity-core-modules/commit/24d92dd6caa5204be7647b16484b734e68c3c8e5))



    UN-1902: 422 по api/groups

## [1.48.0](https://github.com/upstars-global/unity-core-modules/compare/v1.47.0...v1.48.0) (2025-11-12)

### 🚀 Features

* add log for /api/player/groups
 ([57cca86](https://github.com/upstars-global/unity-core-modules/commit/57cca8621844029daf6798628d1600667aebc0e3))

, closes [#256](https://github.com/upstars-global/unity-core-modules/issues/)

## [1.47.0](https://github.com/upstars-global/unity-core-modules/compare/v1.46.1...v1.47.0) (2025-11-12)

### 🚀 Features

* Un 1776 ([#249](https://github.com/upstars-global/unity-core-modules/issues/249))
 ([6bfc95b](https://github.com/upstars-global/unity-core-modules/commit/6bfc95b28c7aa4ac41bcc503de0e722bff18115c))



    * UN-1776 mart for king

    * UN-1776 mart for king

    * UN-1874 UN-1871 add sort for comp point rates

    * UN-1874 UN-1871 add sort for comp point rates

    * UN-1776 disable rates sort

## [1.46.1](https://github.com/upstars-global/unity-core-modules/compare/v1.46.0...v1.46.1) (2025-11-10)

### 🐛 Bug Fixes

* add filter for getDepositGiftGroupID ([#255](https://github.com/upstars-global/unity-core-modules/issues/255))
 ([9a068df](https://github.com/upstars-global/unity-core-modules/commit/9a068df9afaaffb8a286db0f33edc21c63ebb667))

## [1.46.0](https://github.com/upstars-global/unity-core-modules/compare/v1.45.0...v1.46.0) (2025-11-10)

### 🚀 Features

* add choosing bonus cashbox
 ([6a5063e](https://github.com/upstars-global/unity-core-modules/commit/6a5063e1aa96746231a34810edd0c96163089f55))



    https://upstars.atlassian.net/browse/UN-1733

## [1.45.0](https://github.com/upstars-global/unity-core-modules/compare/v1.44.2...v1.45.0) (2025-11-07)

### 🚀 Features

* **UN-1804:** Replace payment endpoint with pagination ([#250](https://github.com/upstars-global/unity-core-modules/issues/250))
 ([fdc5530](https://github.com/upstars-global/unity-core-modules/commit/fdc5530a3b862e2d5b25fff3315133b1f44fc263))



    * UN-1804 WIP

    * UN-1804 WIP

    * UN-1804

    * UN-1804

    * UN-1804

    * UN-1804 correct pagination size

    * UN-1804 default 50 size

    * UN-1804 logs

    * UN-1804 change to 20

    * UN-1804

    * UN-1804

## [1.44.2](https://github.com/upstars-global/unity-core-modules/compare/v1.44.1...v1.44.2) (2025-11-06)

### 🐛 Bug Fixes

* UN-1874 fix disabled provider config ([#254](https://github.com/upstars-global/unity-core-modules/issues/254))
 ([1f52704](https://github.com/upstars-global/unity-core-modules/commit/1f527041a35e6a4912d4f89b27e205e3c657e48c))

## [1.44.1](https://github.com/upstars-global/unity-core-modules/compare/v1.44.0...v1.44.1) (2025-11-06)

### ⏪ Reverts

* Revert "[#242](https://github.com/upstars-global/unity-core-modules/issues/242)" ([#252](https://github.com/upstars-global/unity-core-modules/issues/252))
 ([eb29c91](https://github.com/upstars-global/unity-core-modules/commit/eb29c9190502ce0152c01f368c6334f531bb110f))



### 🐛 Bug Fixes

* filter games devices by user device ([#242](https://github.com/upstars-global/unity-core-modules/issues/242))
 ([5d39f00](https://github.com/upstars-global/unity-core-modules/commit/5d39f00cddedaf8ea5bb9d21e0b65c7985597fb8))



    * fix: filter games by device

    * fix: game orientation detection
* **UN-1797:** filter games devices by user device ([#253](https://github.com/upstars-global/unity-core-modules/issues/253))
 ([2aaf465](https://github.com/upstars-global/unity-core-modules/commit/2aaf465930abb837d3e77ab9b1ece7bfb238a76d))

## [1.44.0](https://github.com/upstars-global/unity-core-modules/compare/v1.43.1...v1.44.0) (2025-11-05)

### 🚀 Features

* Un 113 ([#248](https://github.com/upstars-global/unity-core-modules/issues/248))
 ([86fcfae](https://github.com/upstars-global/unity-core-modules/commit/86fcfae6bc41701b30cd237c91ad92ed1d8b1fd9))

## [1.43.1](https://github.com/upstars-global/unity-core-modules/compare/v1.43.0...v1.43.1) (2025-10-30)

### ⏪ Reverts

* Revert "Un 113" ([#247](https://github.com/upstars-global/unity-core-modules/issues/247))
 ([0b944e3](https://github.com/upstars-global/unity-core-modules/commit/0b944e3729a98c9693a5fec6251a41b5f707f71e))

, closes [#238](https://github.com/upstars-global/unity-core-modules/issues/)

## [1.43.0](https://github.com/upstars-global/unity-core-modules/compare/v1.42.2...v1.43.0) (2025-10-30)

### 🚀 Features

* Un 113 ([#238](https://github.com/upstars-global/unity-core-modules/issues/238))
 ([55b1b5c](https://github.com/upstars-global/unity-core-modules/commit/55b1b5c79fef968df792ee6e2d62a66bd9c594a9))



    * UN-113 WIP ensureStoreData

## [1.42.2](https://github.com/upstars-global/unity-core-modules/compare/v1.42.1...v1.42.2) (2025-10-29)

### 🐛 Bug Fixes

* **UN-1791:** execute cms store request once and cache response  ([#246](https://github.com/upstars-global/unity-core-modules/issues/246))
 ([96f0bca](https://github.com/upstars-global/unity-core-modules/commit/96f0bcadfc095909783f0988c49d8bdeb53474ed))

, closes [#243](https://github.com/upstars-global/unity-core-modules/issues/) [#245](https://github.com/upstars-global/unity-core-modules/issues/)

## [1.42.1](https://github.com/upstars-global/unity-core-modules/compare/v1.42.0...v1.42.1) (2025-10-29)

### ⏪ Reverts

* Revert "fix(UN-1791) ([#243](https://github.com/upstars-global/unity-core-modules/issues/243))" ([#245](https://github.com/upstars-global/unity-core-modules/issues/245))
 ([d6b0cf8](https://github.com/upstars-global/unity-core-modules/commit/d6b0cf89aa104ee8cf21baf9e622c32db7d1c3a3))



    This reverts commit 2bae7157d1fee2649fabc4a456aabc9193747f8e.

## [1.42.0](https://github.com/upstars-global/unity-core-modules/compare/v1.41.2...v1.42.0) (2025-10-23)

### 🚀 Features

* move requests from levelsStore to service and cover it with tests ([#239](https://github.com/upstars-global/unity-core-modules/issues/239))
 ([d9f6dc3](https://github.com/upstars-global/unity-core-modules/commit/d9f6dc343c9718b20ba00ec984b02eb3fb4b1b6e))



    * refactor: move requests from levelsStore to service and cover it with tests

    * fix: paths

## [1.41.2](https://github.com/upstars-global/unity-core-modules/compare/v1.41.1...v1.41.2) (2025-10-22)

### 🧪 Testing

* cover notices store with tests ([#241](https://github.com/upstars-global/unity-core-modules/issues/241))
 ([80191d0](https://github.com/upstars-global/unity-core-modules/commit/80191d0e1241cdb6a15e7cca68ca106e23d54547))

## [1.41.1](https://github.com/upstars-global/unity-core-modules/compare/v1.41.0...v1.41.1) (2025-10-21)

### 🧪 Testing

* cover useManagePages store with tests ([#240](https://github.com/upstars-global/unity-core-modules/issues/240))
 ([deec804](https://github.com/upstars-global/unity-core-modules/commit/deec8040627e8605d6759f51908b8ffb7442a134))

## [1.41.0](https://github.com/upstars-global/unity-core-modules/compare/v1.40.0...v1.41.0) (2025-10-21)

### 🚀 Features

* **UN-364:** refactor redeemableCompPointsStore & statusCompPointsStore and cover them with tests  ([#236](https://github.com/upstars-global/unity-core-modules/issues/236))
 ([462a1b6](https://github.com/upstars-global/unity-core-modules/commit/462a1b61698e2922aa57aaebe496b5a480af88e3))



    * fix: types

    * refactor: move requests from redeemableCompPointsStore to service

    * refactor: move requests from statusCompPointsStore to service

    * test: redeemableCompPointsStore

    * test: statusCompPointsStore

    * fix: checkHasAvailableCards

    * fix: import

## [1.40.0](https://github.com/upstars-global/unity-core-modules/compare/v1.39.0...v1.40.0) (2025-10-20)

### 🚀 Features

* **UN-1506:** Social registration via Google (MVP Logic) ([#220](https://github.com/upstars-global/unity-core-modules/issues/220))
 ([0728035](https://github.com/upstars-global/unity-core-modules/commit/0728035c19af275088b4cfc4054729138e4b2845))



    * feat: UN-1506

    * fix

    * feat: accept terms for social regs

    * feat: add check for user group who set password

    * fix(UN-1749): accept country filed when registered via social media

    * fix: imports for another product

## [1.39.0](https://github.com/upstars-global/unity-core-modules/compare/v1.38.0...v1.39.0) (2025-10-15)

### 🚀 Features

* refactor questsStore, add tests for promoHelpers, questsStore, questHelpers  ([#231](https://github.com/upstars-global/unity-core-modules/issues/231))
 ([e521c14](https://github.com/upstars-global/unity-core-modules/commit/e521c1437ecd818cf52f45739d81145e697c261e))



    feat: refactor questsStore, add tests for questStore, promoHelpers, questHelpers

## [1.38.0](https://github.com/upstars-global/unity-core-modules/compare/v1.37.1...v1.38.0) (2025-10-06)

### 🚀 Features

* remove axios usage ([#229](https://github.com/upstars-global/unity-core-modules/issues/229))
 ([8352b2a](https://github.com/upstars-global/unity-core-modules/commit/8352b2a4dc371ebb6d4d138ad3d85ff3f72e8a0b))

## [1.37.1](https://github.com/upstars-global/unity-core-modules/compare/v1.37.0...v1.37.1) (2025-10-06)

### ⏪ Reverts

* Revert "test: context & winners stores unit tests ([#232](https://github.com/upstars-global/unity-core-modules/issues/232))" ([#234](https://github.com/upstars-global/unity-core-modules/issues/234))
 ([e3b80a9](https://github.com/upstars-global/unity-core-modules/commit/e3b80a960a666a3b0f2411f0b6ed6cbf2f775c12))



    This reverts commit 3a59714e429fed4531d2d0c9886ad5326e43c273.

### 🧪 Testing

* context & winners stores unit tests ([#232](https://github.com/upstars-global/unity-core-modules/issues/232))
 ([3a59714](https://github.com/upstars-global/unity-core-modules/commit/3a59714e429fed4531d2d0c9886ad5326e43c273))



    * feat: add winners store tests

    * test: add context store test
* context & winners stores unit tests ([#235](https://github.com/upstars-global/unity-core-modules/issues/235))
 ([92b15a4](https://github.com/upstars-global/unity-core-modules/commit/92b15a482523c85ca3c1cfa31631f99e0de70551))

## [1.37.0](https://github.com/upstars-global/unity-core-modules/compare/v1.36.1...v1.37.0) (2025-10-02)

### 🚀 Features

* Vip program ([#230](https://github.com/upstars-global/unity-core-modules/issues/230))
 ([e334acb](https://github.com/upstars-global/unity-core-modules/commit/e334acb9ad55dea753e8334ea0f4e3753db2c909))

, closes [#225](https://github.com/upstars-global/unity-core-modules/issues/) [#227](https://github.com/upstars-global/unity-core-modules/issues/)

    * UN-1405 vip-program

    * UN-1405 vip-program

    * feat: load vip-program rewards config

    * fix: add rewards export to levelsStore

    * fix: rewards interface

    * UN-1405 vip-program

    * UN-1405 vip-program

    * added levelCards

    * UN-1527 vip-program

    * UN-1527 vip-program

    * UN-1533 refactor vip computeds and level interfaces

    * Revert "UN-1533 refactor vip computeds and level interfaces"

    This reverts commit 01cfadc042c71c96808cc18a737e5213f9bf117b.

    * UN-1533 refactor vip computeds and level interfaces

    * add levelBonusesCount, getUserVerified

    * add levelBonusesCount, getUserVerified

    * fix

## [1.36.0](https://github.com/upstars-global/unity-core-modules/compare/v1.35.1...v1.36.0) (2025-09-29)

### 🚀 Features

* refactor & tests of lotteries store ([#222](https://github.com/upstars-global/unity-core-modules/issues/222))
 ([0b9b713](https://github.com/upstars-global/unity-core-modules/commit/0b9b713eed3b009ca243c72bb2a2539fe358cf1b))

## [1.35.1](https://github.com/upstars-global/unity-core-modules/compare/v1.35.0...v1.35.1) (2025-09-25)

### 🐛 Bug Fixes

* mapping levels for new vip program levels ([#226](https://github.com/upstars-global/unity-core-modules/issues/226))
 ([038d25d](https://github.com/upstars-global/unity-core-modules/commit/038d25d8a25df077777f6304cc8a144fa23c55fa))

## [1.35.0](https://github.com/upstars-global/unity-core-modules/compare/v1.34.2...v1.35.0) (2025-09-24)

### 🚀 Features

* UN-1598: new random game logic ([#223](https://github.com/upstars-global/unity-core-modules/issues/223))
 ([b4aee7f](https://github.com/upstars-global/unity-core-modules/commit/b4aee7f0833a2c4102d769deecb7f5a922c892c4))



    * new random game logic

    * done

    * fix minor

    * remove test data

## [1.34.2](https://github.com/upstars-global/unity-core-modules/compare/v1.34.1...v1.34.2) (2025-09-22)

### 🔨 Refactoring

* UN-1449: refactor minor UTM params ([#224](https://github.com/upstars-global/unity-core-modules/issues/224))
 ([374c13f](https://github.com/upstars-global/unity-core-modules/commit/374c13f567a958182c0f5688c61b5637ad5de191))



    done

## [1.34.1](https://github.com/upstars-global/unity-core-modules/compare/v1.34.0...v1.34.1) (2025-09-12)

### 🧪 Testing

* add unit test for multilang
 ([3322ad1](https://github.com/upstars-global/unity-core-modules/commit/3322ad116851643406ee0248e5621d30be9d5f33))



    add unit test for multilang

## [1.33.0](https://github.com/upstars-global/unity-core-modules/compare/v1.32.1...v1.33.0) (2025-09-02)

### ⏪ Reverts

* Revert "feat: refactor lootboxes store, unit tests for lootboxes, roc… ([#214](https://github.com/upstars-global/unity-core-modules/issues/214))
 ([57d1ab3](https://github.com/upstars-global/unity-core-modules/commit/57d1ab386302c647c6eb4a2b0b1a3c23f44bd77a))

, closes [#210](https://github.com/upstars-global/unity-core-modules/issues/)

### 🚀 Features

* refactor lootboxes store, unit tests for lootboxes, rocketLootboxes, CMS stores ([#210](https://github.com/upstars-global/unity-core-modules/issues/210))
 ([5381e0e](https://github.com/upstars-global/unity-core-modules/commit/5381e0e746687331ad465dda92f21275c06c759a))



    * feat(UN-345): CMS unit tests

    * fix: CMS test

    * feat: refactor lootboxes store wip

    * feat: refactor lootboxes store

    * feat: refactor lootboxes store

    * feat: add lootboxes and rocketLootboxes stores tests
* refactor lootboxes store, unit tests for lootboxes, rocketLootboxes, CMS stores ([#215](https://github.com/upstars-global/unity-core-modules/issues/215))
 ([c055bf4](https://github.com/upstars-global/unity-core-modules/commit/c055bf41bb437dce76d1a6aec43b8fe9c0e9509e))

, closes [#214](https://github.com/upstars-global/unity-core-modules/issues/)

## [1.32.1](https://github.com/upstars-global/unity-core-modules/compare/v1.32.0...v1.32.1) (2025-08-27)

### 🧪 Testing

* add unit tests for bannerHelpers functions ([#211](https://github.com/upstars-global/unity-core-modules/issues/211))
 ([2dec3a4](https://github.com/upstars-global/unity-core-modules/commit/2dec3a4a4cdc624dffcd2a10fa56d0236a0b8bcd))



    test: add unit tests for achievementHelpers functions

    Co-authored-by: d-tashchi <kabak133@gmail.com>

## [1.32.0](https://github.com/upstars-global/unity-core-modules/compare/v1.31.5...v1.32.0) (2025-08-20)

### 🚀 Features

* add providers config and filtering functionality
 ([bcabaf7](https://github.com/upstars-global/unity-core-modules/commit/bcabaf7ab90dc36dc05b98ae6efd0bbae21bf4ed))

, closes [#198](https://github.com/upstars-global/unity-core-modules/issues/)

## [1.31.5](https://github.com/upstars-global/unity-core-modules/compare/v1.31.4...v1.31.5) (2025-08-18)

### 🔨 Refactoring

* gameSearch
 ([5c10be7](https://github.com/upstars-global/unity-core-modules/commit/5c10be777e8f724a2ab74064451ffc5ff1a90b00))



    UN-835

## [1.31.4](https://github.com/upstars-global/unity-core-modules/compare/v1.31.3...v1.31.4) (2025-08-12)

### ⏪ Reverts

* "refactor: gamesSearch" ([#207](https://github.com/upstars-global/unity-core-modules/issues/207))
 ([95a721c](https://github.com/upstars-global/unity-core-modules/commit/95a721c4a27fea8e76465acd226640570bdc741a))



    This reverts commit a5969859cdc21bdd432826f83a7db6956c4a9bda.

## [1.31.3](https://github.com/upstars-global/unity-core-modules/compare/v1.31.2...v1.31.3) (2025-08-12)

### 🔨 Refactoring

* gamesSearch
 ([a596985](https://github.com/upstars-global/unity-core-modules/commit/a5969859cdc21bdd432826f83a7db6956c4a9bda))



    UN-835

## [1.31.2](https://github.com/upstars-global/unity-core-modules/compare/v1.31.1...v1.31.2) (2025-08-12)

### 🔧 Maintenance

* UN-1350 clear UserManager ([#206](https://github.com/upstars-global/unity-core-modules/issues/206))
 ([aaa0e40](https://github.com/upstars-global/unity-core-modules/commit/aaa0e40502dd50220c622adcf9e3d5f4fbcc548b))

## [1.31.1](https://github.com/upstars-global/unity-core-modules/compare/v1.31.0...v1.31.1) (2025-08-07)

### 🔧 Maintenance

* UN-1317 mock data ([#193](https://github.com/upstars-global/unity-core-modules/issues/193))
 ([33ff5c9](https://github.com/upstars-global/unity-core-modules/commit/33ff5c98d84fe12eaf615653992f594494ee1f51))



    * chore: UN-1317 mock data

## [1.31.0](https://github.com/upstars-global/unity-core-modules/compare/v1.30.1...v1.31.0) (2025-08-04)

### 🚀 Features

* **UN-1452:** load and use betting config from cms ([#201](https://github.com/upstars-global/unity-core-modules/issues/201))
 ([d1e2f16](https://github.com/upstars-global/unity-core-modules/commit/d1e2f1671dc53291157b72fab7de268aeadc44df))



    * feat(UN-1452): load and use betting config from cms

## [1.30.1](https://github.com/upstars-global/unity-core-modules/compare/v1.30.0...v1.30.1) (2025-08-01)

### ⏪ Reverts

* Revert "feat(UN-1438): axios error format" ([#200](https://github.com/upstars-global/unity-core-modules/issues/200))
 ([c3cc448](https://github.com/upstars-global/unity-core-modules/commit/c3cc4486ee0f13d7bf16dfa9a8456b22afef7dde))

, closes [#197](https://github.com/upstars-global/unity-core-modules/issues/)

## [1.30.0](https://github.com/upstars-global/unity-core-modules/compare/v1.29.1...v1.30.0) (2025-08-01)

### 🚀 Features

* **UN-1438:** axios error format ([#197](https://github.com/upstars-global/unity-core-modules/issues/197))
 ([1470acc](https://github.com/upstars-global/unity-core-modules/commit/1470acc3eb6dc6df397a9acaf4a694f59d8d4e27))



    * UN-1438 axios error format

    * remove log

## [1.29.1](https://github.com/upstars-global/unity-core-modules/compare/v1.29.0...v1.29.1) (2025-07-23)

### 🐛 Bug Fixes

* **UN-119:** axios compability for delete requests ([#196](https://github.com/upstars-global/unity-core-modules/issues/196))
 ([3aca358](https://github.com/upstars-global/unity-core-modules/commit/3aca3581c25da44e46d51ac39f51986ac78ba045))



    * UN-119 fetch instead of axios

    * remove axios from package.json

    * chore: update yarn.lock

    * UN-119 improve params

    * UN-119 fix document uploading

    * UN-119 fix sign_up with accept header

    * UN-119 fix empty response from patch

    * UN-119 delete method compatibility with axios

## [1.29.0](https://github.com/upstars-global/unity-core-modules/compare/v1.28.9...v1.29.0) (2025-07-23)

### 🚀 Features

* (UN-119) fetch instead of axios ([#190](https://github.com/upstars-global/unity-core-modules/issues/190)) [#88](https://github.com/upstars-global/unity-core-modules/issues/88) ([#195](https://github.com/upstars-global/unity-core-modules/issues/195))
 ([3c6992b](https://github.com/upstars-global/unity-core-modules/commit/3c6992b1ba43f1ae101ca49ac87051bda31fd8a1))



    Co-authored-by: d-tashchi <kabak133@gmail.com>

## [1.28.9](https://github.com/upstars-global/unity-core-modules/compare/v1.28.8...v1.28.9) (2025-07-16)

### 🐛 Bug Fixes

* **UN-1229:** added check for logged user and native pwa support ([#182](https://github.com/upstars-global/unity-core-modules/issues/182))
 ([3635376](https://github.com/upstars-global/unity-core-modules/commit/3635376daab101b2c63105ebd9577d26ca0e3042))


* **UN-1229:** updated lock file ([#192](https://github.com/upstars-global/unity-core-modules/issues/192))
 ([5812abe](https://github.com/upstars-global/unity-core-modules/commit/5812abed47b99eee658dc65cd0bd7a3dd8a672d3))

## [1.28.8](https://github.com/upstars-global/unity-core-modules/compare/v1.28.7...v1.28.8) (2025-07-11)

### 🔧 Maintenance

* UN-1312 update IBannerConfig ([#191](https://github.com/upstars-global/unity-core-modules/issues/191))
 ([a6b5243](https://github.com/upstars-global/unity-core-modules/commit/a6b52439e665a52adf8eb14b83b1e70416687b10))

## [1.28.7](https://github.com/upstars-global/unity-core-modules/compare/v1.28.6...v1.28.7) (2025-07-10)

### 🔧 Maintenance

* Un 996 ([#187](https://github.com/upstars-global/unity-core-modules/issues/187))
 ([b769d5d](https://github.com/upstars-global/unity-core-modules/commit/b769d5da866f4da6c312d2b5998497a3dec370d1))



    chore: UN-996 rocket mart discount

## [1.28.6](https://github.com/upstars-global/unity-core-modules/compare/v1.28.5...v1.28.6) (2025-07-10)

### 🐛 Bug Fixes

* **UN-1290:** extended MainWidgetItem type ([#189](https://github.com/upstars-global/unity-core-modules/issues/189))
 ([8e54bce](https://github.com/upstars-global/unity-core-modules/commit/8e54bcea95ad17eb816c01a376106d7244e1dd42))



    fix(UN-1229): extended MainWidgetItem type

## [1.28.5](https://github.com/upstars-global/unity-core-modules/compare/v1.28.4...v1.28.5) (2025-07-09)

### 🔧 Maintenance

* UN-1201 add widget type ([#186](https://github.com/upstars-global/unity-core-modules/issues/186))
 ([1b95525](https://github.com/upstars-global/unity-core-modules/commit/1b9552540c96228b5d7e0f596d10d48baf6b78f4))



    Co-authored-by: zeroequalzero <d.zavadskyi@upstars.com>

## [1.28.4](https://github.com/upstars-global/unity-core-modules/compare/v1.28.3...v1.28.4) (2025-06-27)

### 🐛 Bug Fixes

* **UN-1309:** turned off pwa events ([#188](https://github.com/upstars-global/unity-core-modules/issues/188))
 ([c7407b7](https://github.com/upstars-global/unity-core-modules/commit/c7407b737a9e7f00cbfdeabed935324564d9d508))



    fix(UN-1309): turned off pwa events

## [1.28.3](https://github.com/upstars-global/unity-core-modules/compare/v1.28.2...v1.28.3) (2025-06-26)

### 🔧 Maintenance

* add GA helper
 ([34b70b9](https://github.com/upstars-global/unity-core-modules/commit/34b70b924be239c8770eeff80b53f4e9e9354de1))



    done

## [1.28.2](https://github.com/upstars-global/unity-core-modules/compare/v1.28.1...v1.28.2) (2025-06-18)

### 🔨 Refactoring

* (UN-1172) Simplify PWA event handling logic ([#185](https://github.com/upstars-global/unity-core-modules/issues/185))
 ([2740550](https://github.com/upstars-global/unity-core-modules/commit/2740550eb0a37964ab0c9cce1f692793b5d5e459))



    Streamline PWA event logic by moving user group updates into the sendPWAEvent function. This improves modularity and ensures separation of concerns for better maintainability.

    Co-authored-by: d-tashchi <kabak133@gmail.com>

## [1.28.1](https://github.com/upstars-global/unity-core-modules/compare/v1.28.0...v1.28.1) (2025-06-18)

### 🐛 Bug Fixes

* (UN-1172) Add user login check before sending PWA events ([#184](https://github.com/upstars-global/unity-core-modules/issues/184))
 ([a9a8115](https://github.com/upstars-global/unity-core-modules/commit/a9a811575b94c973ef5701bd5b52b3bc65882101))



    Ensure PWA events are only sent for logged-in users by introducing a check using the user store. This prevents unnecessary event requests and aligns with user authentication requirements.

    Co-authored-by: d-tashchi <kabak133@gmail.com>

## [1.28.0](https://github.com/upstars-global/unity-core-modules/compare/v1.27.2...v1.28.0) (2025-06-18)

### 🚀 Features

* UN-1012 add betting service ([#178](https://github.com/upstars-global/unity-core-modules/issues/178))
 ([fc28c12](https://github.com/upstars-global/unity-core-modules/commit/fc28c1298a77c6a36786eb3e1772c8af8b59d5e2))



    * feat: UN-1012 add betting service

    * feat: UN-1012 add betting service

## [1.27.2](https://github.com/upstars-global/unity-core-modules/compare/v1.27.1...v1.27.2) (2025-06-18)

### 🐛 Bug Fixes

* import log in src/services/cashbox.ts
 ([5c37009](https://github.com/upstars-global/unity-core-modules/commit/5c37009d29e2563ccc3d23abd8f799ef49b483a5))

## [1.27.1](https://github.com/upstars-global/unity-core-modules/compare/v1.27.0...v1.27.1) (2025-06-17)

### 🐛 Bug Fixes

* **UN-1229:** adding user to group if while opening pwa ([#175](https://github.com/upstars-global/unity-core-modules/issues/175))
 ([8a204e6](https://github.com/upstars-global/unity-core-modules/commit/8a204e6ed41b145d4b1fb89b250fa0f21af35861))



    * fix(UN-1229): adding user to group if while opening pwa

    * fix(UN-1229): removed logs

    * fix(UN-1229): added missing import

## [1.27.0](https://github.com/upstars-global/unity-core-modules/compare/v1.26.1...v1.27.0) (2025-06-16)

### 🚀 Features

* **UN-943:** request and fill store with betting player settings data ([#176](https://github.com/upstars-global/unity-core-modules/issues/176))
 ([c7322ab](https://github.com/upstars-global/unity-core-modules/commit/c7322abe1e2da4e1654fc03ac2d9f420f0883849))



    * feat(UN-943): request and fill store with betting player settings data

    * fix: export bettingPlayerSettings

## [1.26.1](https://github.com/upstars-global/unity-core-modules/compare/v1.26.0...v1.26.1) (2025-06-12)

### 🐛 Bug Fixes

* missing log import in gifts service ([#177](https://github.com/upstars-global/unity-core-modules/issues/177))
 ([8194859](https://github.com/upstars-global/unity-core-modules/commit/819485904c9182524859ec32968954783670d7c3))

## [1.26.0](https://github.com/upstars-global/unity-core-modules/compare/v1.25.3...v1.26.0) (2025-06-12)

### 🚀 Features

* **UN-363:** refactor gifts store and cover it with test ([#171](https://github.com/upstars-global/unity-core-modules/issues/171))
 ([d61deb7](https://github.com/upstars-global/unity-core-modules/commit/d61deb7e8b9cb72271cba963f4511acca0d7ec42))



    * feat(UN-363): move requests from store to services

    * feat: cover with test

    * feat: move http requests from service to requests file and cover gifts service with tests

    * fix(UN-1236)

    * fix: modify-gifts-config

    * fix: deposit bonus bug caused by refactor gifts store

## [1.25.3](https://github.com/upstars-global/unity-core-modules/compare/v1.25.2...v1.25.3) (2025-06-05)

### 🔨 Refactoring

* Un 347 ([#168](https://github.com/upstars-global/unity-core-modules/issues/168))
 ([51e2841](https://github.com/upstars-global/unity-core-modules/commit/51e2841ef03bef80a31a6ec7569e587ac14159ad))



    * refactor: UN-347 refactor cashbox and write tests

## [1.25.2](https://github.com/upstars-global/unity-core-modules/compare/v1.25.1...v1.25.2) (2025-06-04)

### 🐛 Bug Fixes

* **hotfix:** added default export ([#174](https://github.com/upstars-global/unity-core-modules/issues/174))
 ([0c9a029](https://github.com/upstars-global/unity-core-modules/commit/0c9a02945178912f90979c76482b11ae51fb972f))

## [1.25.1](https://github.com/upstars-global/unity-core-modules/compare/v1.25.0...v1.25.1) (2025-06-03)

### 🐛 Bug Fixes

* **UN-1230:** added check for destructure in widgets request ([#173](https://github.com/upstars-global/unity-core-modules/issues/173))
 ([7dd45b1](https://github.com/upstars-global/unity-core-modules/commit/7dd45b10b130819d6a9289ca793215cc4f332545))

## [1.25.0](https://github.com/upstars-global/unity-core-modules/compare/v1.24.1...v1.25.0) (2025-06-03)

### 🚀 Features

* **UN-1106:** added new api for main widget config ([#161](https://github.com/upstars-global/unity-core-modules/issues/161))
 ([40ed6d1](https://github.com/upstars-global/unity-core-modules/commit/40ed6d16c6a660d0262e934b384e6b8bfa080999))



    * feat(UN-1106): added new api for main widget config

## [1.24.1](https://github.com/upstars-global/unity-core-modules/compare/v1.24.0...v1.24.1) (2025-05-28)

### 🐛 Bug Fixes

* **UN-1213:** fixed fetchDeleteGameFromFavorites request method type ([#170](https://github.com/upstars-global/unity-core-modules/issues/170))
 ([5d9d4f0](https://github.com/upstars-global/unity-core-modules/commit/5d9d4f054d1128ebbbda78bf8f339872d9a279c3))

## [1.24.0](https://github.com/upstars-global/unity-core-modules/compare/v1.23.1...v1.24.0) (2025-05-28)

### 🚀 Features

* **UN-1142:** modified new endpoint for pwa events ([#162](https://github.com/upstars-global/unity-core-modules/issues/162))
 ([17146ca](https://github.com/upstars-global/unity-core-modules/commit/17146cab49313af0c5ca70acb381ee3eac68f5c7))



    * feat(UN-1142): added new endpoint for pwa events

    * feat(UN-1142) added check for logged user for pwa events

    * feat(UN-1142): added subscription for mode standalone MQL

    * feat(UN-1142): added isServer check for MQL subscription

## [1.23.1](https://github.com/upstars-global/unity-core-modules/compare/v1.23.0...v1.23.1) (2025-05-27)

### 🔨 Refactoring

* Upgrade dependencies and update semantic-release config ([#169](https://github.com/upstars-global/unity-core-modules/issues/169))
 ([d36e8d5](https://github.com/upstars-global/unity-core-modules/commit/d36e8d5f723150735e376468a1d72e4d12d19997))



    Updated Octokit packages to their latest versions, ensuring compatibility and security improvements. Refactored `release.config.js` to use consistent single quotes across the file, aligning with the preferred code style.

    Co-authored-by: d-tashchi <kabak133@gmail.com>

## [1.22.3](https://github.com/upstars-global/unity-core-modules/compare/v1.22.2...v1.22.3) (2025-05-23)

### 🐛 Bug Fixes

* UN-1199 fix lootboxes ([#163](https://github.com/upstars-global/unity-core-modules/issues/163))
 ([ecd0c9d](https://github.com/upstars-global/unity-core-modules/commit/ecd0c9d406902cb4be53d47f32f240f77c5b2a22))



    * fix: UN-1199 fix lootboxes

## [1.22.2](https://github.com/upstars-global/unity-core-modules/compare/v1.22.1...v1.22.2) (2025-05-15)

### 🔧 Maintenance

* Refactor and fix questStore
 ([4b9fb0b](https://github.com/upstars-global/unity-core-modules/commit/4b9fb0b23c2ed32155649910976774e43dff7595))



    * done

    * fix

    * feat: UN-1045

    * modify loadQuestDataReq

    * fix findNextLevelData

    * fix max level

    * remove mock

## [1.22.1](https://github.com/upstars-global/unity-core-modules/compare/v1.22.0...v1.22.1) (2025-05-14)

### 🔨 Refactoring

* remove default hreflang
 ([232d7c8](https://github.com/upstars-global/unity-core-modules/commit/232d7c8aa8b3a1d24b345757099777057a5d462a))



    done

## [1.22.0](https://github.com/upstars-global/unity-core-modules/compare/v1.21.1...v1.22.0) (2025-05-14)

### 🚀 Features

* **UN-1142:** added new endpoint for pwa events ([#159](https://github.com/upstars-global/unity-core-modules/issues/159))
 ([4749d88](https://github.com/upstars-global/unity-core-modules/commit/4749d88ee15c50f2c2a42ac2ad8049fe6695d6ef))



    * UN-1142: added new endpoint for pwa events

    * UN-1142: added check for logged user for pwa events

    * UN-1142: added check for logged user for pwa events

    * UN-1142: added logs

    * UN-1142: removed logs

## [1.21.1](https://github.com/upstars-global/unity-core-modules/compare/v1.21.0...v1.21.1) (2025-04-30)

### 🔨 Refactoring

* release config and add semantic-release docs ([#158](https://github.com/upstars-global/unity-core-modules/issues/158))
 ([b571504](https://github.com/upstars-global/unity-core-modules/commit/b571504fdbc862daf655d7b3dffb47b36cb71e0e))



    Updated `release.config.js` for consistent style and refined release rules, aligning with best practices. Added `semantic-release.md` to document commit message conventions for semantic release automation.

## [1.21.0](https://github.com/upstars-global/unity-core-modules/compare/v1.20.0...v1.21.0) (2025-04-28)

### 🧪 Testing

* UN-833 Add tests for gamesFavorite store and improve code form… ([#154](https://github.com/upstars-global/unity-core-modules/issues/154))
 ([83922a2](https://github.com/upstars-global/unity-core-modules/commit/83922a2035d6ffd8f1fa06ec32cbd040c5632630))



    * tests: UN-833 Add tests for gamesFavorite store and improve code formatting

    Implemented unit tests for gamesFavorite store to ensure functionality of main actions such as loading, adding, and deleting favorite games. Refactored and standardized header and code formatting for consistency.

    * Refactor favorite games API calls and optimize logic

    Replaced direct HTTP calls with dedicated functions (fetchFavoriteGames, fetchAddFavoriteGamesCount, fetchDeleteGameFromFavorites) for better reusability. Simplified and optimized the favorite games store logic. Introduced type safety for game versions with `AcceptsGamesVariants` and improved maintainability.

    * Refactor favorite games store and unit tests

    Replaced direct HTTP mocks with specific API request mocks for better modularity and readability. Streamlined data setup in tests and updated store logic for clarity and consistency. Improved error handling and removed redundant legacy code.

## [1.20.0](https://github.com/upstars-global/unity-core-modules/compare/v1.19.0...v1.20.0) (2025-04-25)

### 🧪 Testing

* UN-362: Add unit tests for environments store and fetch service ([#153](https://github.com/upstars-global/unity-core-modules/issues/153))
 ([f1c1035](https://github.com/upstars-global/unity-core-modules/commit/f1c1035e754e8f127e3e069d5a8aee890e50cd40))



    UN-362: Add unit tests for environments store and fetch service

    Introduce comprehensive tests for the `useEnvironments` store and `useEnvironmentsFetchService`, covering default values, computed properties, and service methods. These tests ensure correct initialization, environment handling, and proper functioning of store-related services.

## [1.19.0](https://github.com/upstars-global/unity-core-modules/compare/v1.18.0...v1.19.0) (2025-04-25)

### 🚀 Features

* **UN-920:** add groupIds property to IBannerConfig interface ([#155](https://github.com/upstars-global/unity-core-modules/issues/155))
 ([7f63c8b](https://github.com/upstars-global/unity-core-modules/commit/7f63c8b0dfc0b1bd67d390d8eeac27960728409d))

## [1.18.0](https://github.com/upstars-global/unity-core-modules/compare/v1.17.1...v1.18.0) (2025-04-23)

### 🔨 Refactoring

* remove deprecated autocomplete from useUIStore
 ([2e7e6b9](https://github.com/upstars-global/unity-core-modules/commit/2e7e6b9953a284c72acc3eca7413d96fd7e692dd))



    remove deprecated autocomplete from useUIStore

## [1.17.1](https://github.com/upstars-global/unity-core-modules/compare/v1.17.0...v1.17.1) (2025-04-22)

### 🐛 Bug Fixes

* UN-1111 fix checkHasAvailableCards ([#152](https://github.com/upstars-global/unity-core-modules/issues/152))
 ([89ee56c](https://github.com/upstars-global/unity-core-modules/commit/89ee56ceab06b138b9338cd8c0d4a055642695a5))

## [1.17.0](https://github.com/upstars-global/unity-core-modules/compare/v1.16.2...v1.17.0) (2025-04-16)

### 🚀 Features

* UN-921 add static page category ([#148](https://github.com/upstars-global/unity-core-modules/issues/148))
 ([7b60456](https://github.com/upstars-global/unity-core-modules/commit/7b6045625c94107c40bd2564cbb9e69ef3883774))

## [1.16.2](https://github.com/upstars-global/unity-core-modules/compare/v1.16.1...v1.16.2) (2025-04-15)

### 🐛 Bug Fixes

* UN-1080 import log ([#147](https://github.com/upstars-global/unity-core-modules/issues/147))
 ([9b609e5](https://github.com/upstars-global/unity-core-modules/commit/9b609e5358c291061cb007799103c110218fa3e7))

## [1.16.1](https://github.com/upstars-global/unity-core-modules/compare/v1.16.0...v1.16.1) (2025-04-14)

### 🐛 Bug Fixes

* (UN-1098): Limit retries in captcha generation to prevent infinite loops ([#149](https://github.com/upstars-global/unity-core-modules/issues/149))
 ([d839202](https://github.com/upstars-global/unity-core-modules/commit/d8392025c381d52860350ed6201db75c18612988))



    Limit retries in captcha generation to prevent infinite loops

    Added a retry counter to cap recursion at 5 attempts in `generateCaptcha`. Also adjusted the timeout duration to 500ms for efficiency. This prevents potential infinite loops and improves error handling.

    Co-authored-by: d-tashchi <kabak133@gmail.com>

## [1.16.0](https://github.com/upstars-global/unity-core-modules/compare/v1.15.0...v1.16.0) (2025-04-10)

### 🚀 Features

* **UN-763:** cashbox amount change logic ([#127](https://github.com/upstars-global/unity-core-modules/issues/127))
 ([2d39a11](https://github.com/upstars-global/unity-core-modules/commit/2d39a11781da2e8722643e1789a79050e2807ebd))



    * feat: UN-763: add currency config for deposit buttons

    * update currency codes

    * fix: UN-1015

    * fix: max value

    * fix down calculation

    * fix min value

    * fix

## [1.15.0](https://github.com/upstars-global/unity-core-modules/compare/v1.14.1...v1.15.0) (2025-04-09)

### 🚀 Features

* UN-984: add AutocompleteFormController ([#134](https://github.com/upstars-global/unity-core-modules/issues/134))
 ([96ab5bf](https://github.com/upstars-global/unity-core-modules/commit/96ab5bf9147589a056b833091ec41f81af239edc))



    * New feature: add AutocompleteFormController

## [1.14.1](https://github.com/upstars-global/unity-core-modules/compare/v1.14.0...v1.14.1) (2025-04-08)

### 🐛 Bug Fixes

* UN-1078 fix sortBanners ([#146](https://github.com/upstars-global/unity-core-modules/issues/146))
 ([06baacf](https://github.com/upstars-global/unity-core-modules/commit/06baacfdea916162151acd1a506e49b8cc75e855))

## [1.14.0](https://github.com/upstars-global/unity-core-modules/compare/v1.13.0...v1.14.0) (2025-04-07)

### 🚀 Features

* UN-1061 new banners in tournaments ([#141](https://github.com/upstars-global/unity-core-modules/issues/141))
 ([0ef2f44](https://github.com/upstars-global/unity-core-modules/commit/0ef2f44940264d94c18ec44ebb743e9e27ad86fa))



    * feat: UN-1061 new banners in tournaments

## [1.13.0](https://github.com/upstars-global/unity-core-modules/compare/v1.12.2...v1.13.0) (2025-04-07)

## [1.12.2](https://github.com/upstars-global/unity-core-modules/compare/v1.12.1...v1.12.2) (2025-04-04)

### 🐛 Bug Fixes

* UN-1063 "ua-parser-js" version rollback ([#142](https://github.com/upstars-global/unity-core-modules/issues/142))
 ([5fbd565](https://github.com/upstars-global/unity-core-modules/commit/5fbd5653fe4491787ce2b24229409bc3207d706e))

## [1.12.1](https://github.com/upstars-global/unity-core-modules/compare/v1.12.0...v1.12.1) (2025-04-02)

### 🐛 Bug Fixes

* UN-1059 fix getActiveClass ([#140](https://github.com/upstars-global/unity-core-modules/issues/140))
 ([0bce252](https://github.com/upstars-global/unity-core-modules/commit/0bce2523b4b67f80efde65d96530831c7376a1df))



    * fix: UN-1059 fix getActiveClass

## [1.12.0](https://github.com/upstars-global/unity-core-modules/compare/v1.11.0...v1.12.0) (2025-04-02)

### 🚀 Features

* UN-817 banner config ([#132](https://github.com/upstars-global/unity-core-modules/issues/132))
 ([2a1c70a](https://github.com/upstars-global/unity-core-modules/commit/2a1c70a081a9ccbec8f6ec9ca37fc87cfb7717c3))



    * feat: UN-817 banner config

## [1.11.0](https://github.com/upstars-global/unity-core-modules/compare/v1.10.0...v1.11.0) (2025-04-01)

### 🔧 Maintenance

* UN-601: обновление пакетов (минорные/патчи) ([#136](https://github.com/upstars-global/unity-core-modules/issues/136))
 ([2db767b](https://github.com/upstars-global/unity-core-modules/commit/2db767b3f0d1c40d234540866f86bda526948453))

## [1.10.0](https://github.com/upstars-global/unity-core-modules/compare/v1.9.1...v1.10.0) (2025-04-01)

### 🚀 Features

* add useContentParser composable helper to replace variables in … ([#131](https://github.com/upstars-global/unity-core-modules/issues/131))
 ([62a258d](https://github.com/upstars-global/unity-core-modules/commit/62a258d466776bce993e7e25e89dc0787c08f0eb))



    * feat: add useContentParser composable helper to replace variables in text

    * fix after review

## [1.9.1](https://github.com/upstars-global/unity-core-modules/compare/v1.9.0...v1.9.1) (2025-04-01)

### 🐛 Bug Fixes

* Modify metaHrefLangsLink for new seo-AU ([#139](https://github.com/upstars-global/unity-core-modules/issues/139))
 ([8cbd747](https://github.com/upstars-global/unity-core-modules/commit/8cbd7477c2510ede31a04e62844ae93cabcc21c0))



    modify metaHrefLangsLink

## [1.9.0](https://github.com/upstars-global/unity-core-modules/compare/v1.8.0...v1.9.0) (2025-03-31)

### 🚀 Features

* UN-726 reapply ([#137](https://github.com/upstars-global/unity-core-modules/issues/137))
 ([1c2de5b](https://github.com/upstars-global/unity-core-modules/commit/1c2de5bb0960b488d52e26bc5ebf16faa88e5817))

, closes [#133](https://github.com/upstars-global/unity-core-modules/issues/) [#133](https://github.com/upstars-global/unity-core-modules/issues/) [#135](https://github.com/upstars-global/unity-core-modules/issues/)

## [1.8.0](https://github.com/upstars-global/unity-core-modules/compare/v1.7.1...v1.8.0) (2025-03-27)

### 🚀 Features

* Revert of "feat(UN-726): add configStore to be able to set games limit (… ([#135](https://github.com/upstars-global/unity-core-modules/issues/135))
 ([403bb64](https://github.com/upstars-global/unity-core-modules/commit/403bb642efb1aa47aa7aa8379757f56d605af819))

, closes [#133](https://github.com/upstars-global/unity-core-modules/issues/)

## [1.7.0](https://github.com/upstars-global/unity-core-modules/compare/v1.6.0...v1.7.0) (2025-03-27)

### 🚀 Features

* **UN-726:** add configStore to be able to set games limit ([#133](https://github.com/upstars-global/unity-core-modules/issues/133))
 ([62ff9f7](https://github.com/upstars-global/unity-core-modules/commit/62ff9f7d9d03cd55465af72c6d8d2722190a1f4e))



    * feat(UN-726): add configStore to be able to set games limit

    * feat: replace DEFAULT_PAGE_LIMIT with gamesPageLimit from config store in gameProviders store

## [1.6.0](https://github.com/upstars-global/unity-core-modules/compare/v1.5.3...v1.6.0) (2025-03-25)

### 🚀 Features

* UN-675 wheel tabs ([#109](https://github.com/upstars-global/unity-core-modules/issues/109))
 ([b49a32c](https://github.com/upstars-global/unity-core-modules/commit/b49a32ca34b5555ae52a730fa0b95baaf0547604))



    * feat: UN-675 wheel tabs

## [1.5.3](https://github.com/upstars-global/unity-core-modules/compare/v1.5.2...v1.5.3) (2025-03-21)

### 🐛 Bug Fixes

* add prefix to externalId for freshChat
 ([2fc6e1d](https://github.com/upstars-global/unity-core-modules/commit/2fc6e1d5f7ecd6c044e79e09a2f493a0f16b921b))



    * UN-1007: disable send ID user for init FreshChat

    * fix test

    * add prefix to externalId for freshChat

## [1.5.1](https://github.com/upstars-global/unity-core-modules/compare/v1.5.0...v1.5.1) (2025-03-20)

### 🐛 Bug Fixes

* UN-998 add optional param to sendPostMessageToParent ([#128](https://github.com/upstars-global/unity-core-modules/issues/128))
 ([a41cf86](https://github.com/upstars-global/unity-core-modules/commit/a41cf86d2a9d55ea4f070dc864a8030bcbb73022))

## [1.5.0](https://github.com/upstars-global/unity-core-modules/compare/v1.4.0...v1.5.0) (2025-03-20)

### 🚀 Features

* disable redirectToLang in iframe &  add waiter to sendPostMessa…
 ([055fefb](https://github.com/upstars-global/unity-core-modules/commit/055fefb87fd27797d46e7f120a8afdf99bfe7a13))



    feat: disable redirectToLang in iframe &  add waiter to sendPostMessageToParent

    Co-authored-by: d-tashchi <kabak133@gmail.com>

## [1.4.0](https://github.com/upstars-global/unity-core-modules/compare/v1.3.0...v1.4.0) (2025-03-18)

### 🚀 Features

* UN-209 pwa store
  ([0937c2a](https://github.com/upstars-global/unity-core-modules/commit/0937c2a857c7750ca0261dd03ae6464ed040a3e4))

    * feat: UN-209 pwa store

## [1.3.0](https://github.com/upstars-global/unity-core-modules/compare/v1.2.1...v1.3.0) (2025-03-18)

### 🧪 Testing

* test-semantic-release ([#124](https://github.com/upstars-global/unity-core-modules/issues/124))
  ([162d5e0](https://github.com/upstars-global/unity-core-modules/commit/162d5e0ab2474700e371d4eb682e323f63745fe4))

    - test semantic release

## [1.2.1](https://github.com/upstars-global/unity-core-modules/compare/v1.2.0...v1.2.1) (2025-03-18)

### 🐛 Bug Fixes

* fresh-chat restore id response handling
  ([3a52d85](https://github.com/upstars-global/unity-core-modules/commit/3a52d85557cec43d258733492ed52ff9a11917f2))

    * fix: add project name to loadFreshChatRestoreId

    * fix set fresh restore id logic

    * fix: tests

    * fix: destructuring response with fresh chat restore id

## [1.2.0](https://github.com/upstars-global/unity-core-modules/compare/v1.1.11...v1.2.0) (2025-03-17)

### 🚀 Features

* add semver to protected branch ([#122](https://github.com/upstars-global/unity-core-modules/issues/122))
  ([2447568](https://github.com/upstars-global/unity-core-modules/commit/2447568a05166b3e3c317428efb5885fab4a2623))

## [1.1.10](https://github.com/upstars-global/unity-core-modules/compare/v1.1.9...v1.1.10) (2025-03-10)

### 🐛 Bug Fixes

* add missed GBP currency required in king ([#118](https://github.com/upstars-global/unity-core-modules/issues/118))
  ([8587b5a](https://github.com/upstars-global/unity-core-modules/commit/8587b5ac052bd9ece3e019c743b95c0903fe5266))

    Closes: UN-914

## [1.0.0](https://github.com/upstars-global/unity-core-modules/compare/v0.2.0...v1.0.0) (2025-02-21)

### ⚠ BREAKING CHANGES

* add SemVer (#99)

### 🚀 Features

* add SemVer ([#99](https://github.com/upstars-global/unity-core-modules/issues/99))
  ([6770e5a](https://github.com/upstars-global/unity-core-modules/commit/6770e5a55a1dad883f0daa0e34a527655739b58e))

    * feat: add SemVer

    * feat: add changelog-template-commit.hbs

    **BREAKING CHANGE**: add SemVer (#99)
