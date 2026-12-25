# Changelog

## 14.0.0

### Major Changes

- [#1735](https://github.com/mikavilpas/tui-sandbox/pull/1735) [`d5f2bf6`](https://github.com/mikavilpas/tui-sandbox/commit/d5f2bf6c12d01dc3f2bbe4ccacecbe095980b01d) Thanks [@mikavilpas](https://github.com/mikavilpas)! - fix!: extend cypress support to ^16, only support that
  
  The others are not needed by any of my projects, so simplify.

## 13.0.7

### Patch Changes

- [#1733](https://github.com/mikavilpas/tui-sandbox/pull/1733) [`1e32bfb`](https://github.com/mikavilpas/tui-sandbox/commit/1e32bfb055daffa698ca8c67e4bdcc64f86a1819) Thanks [@mikavilpas](https://github.com/mikavilpas)! - fix(neovim): neovim not starting when it's installed with bob
  
  The sandbox overrides `$HOME`, which bob's `nvim` proxy needs for finding the active Neovim version. The real Neovim
  executable is now used instead.

## 13.0.6

### Patch Changes

- [#1570](https://github.com/mikavilpas/tui-sandbox/pull/1570) [`a7dcba9`](https://github.com/mikavilpas/tui-sandbox/commit/a7dcba95e9f3eacd30c2301073499a4fe66bac40) Thanks [@mikavilpas](https://github.com/mikavilpas)! - fix(neovim): leaving neovim open after closing the application

## 13.0.5

### Patch Changes

- [#1573](https://github.com/mikavilpas/tui-sandbox/pull/1573) [`8078174`](https://github.com/mikavilpas/tui-sandbox/commit/807817474fce926970251408a82801f3ce01822e) Thanks [@mikavilpas](https://github.com/mikavilpas)! - fix: typos in rare error messages

## 13.0.4

### Patch Changes

- [#1539](https://github.com/mikavilpas/tui-sandbox/pull/1539) [`aa120c7`](https://github.com/mikavilpas/tui-sandbox/commit/aa120c79b37b443b4d1588c00d7b346dccb265ef) Thanks [@mikavilpas](https://github.com/mikavilpas)! - refactor: remove unnecessary keepAlive interval in TerminalApplication
  
  It was needed because of a bug in zigpty, but that has been fixed in
  https://github.com/pithings/zigpty/releases/tag/v0.2.0

## 13.0.3

### Patch Changes

- [#1469](https://github.com/mikavilpas/tui-sandbox/pull/1469) [`50f58be`](https://github.com/mikavilpas/tui-sandbox/commit/50f58be6807686c15e3c6d97ae85a46349b4290f) Thanks [@renovate](https://github.com/apps/renovate)! - fix: missing test file name in cypress 15.21.1
  
  Came up as a build failure in https://github.com/mikavilpas/tui-sandbox/pull/1469

## [13.0.2](https://github.com/mikavilpas/tui-sandbox/compare/library-v13.0.1...library-v13.0.2) (2026-07-22)


### Bug Fixes

* support mixed mise setups (mise locally but not in CI) ([#1388](https://github.com/mikavilpas/tui-sandbox/issues/1388)) ([41d4f2d](https://github.com/mikavilpas/tui-sandbox/commit/41d4f2d2f707137ae119b4f69cf8ef08575ded51))

## [13.0.1](https://github.com/mikavilpas/tui-sandbox/compare/library-v13.0.0...library-v13.0.1) (2026-07-20)


### Bug Fixes

* **mise:** prepend mise bin paths to PATH in isolated test env ([#1381](https://github.com/mikavilpas/tui-sandbox/issues/1381)) ([31c73f5](https://github.com/mikavilpas/tui-sandbox/commit/31c73f5589e10abfd653512f2eac87a62de82ddd))

## [13.0.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v12.7.3...library-v13.0.0) (2026-07-20)


### ⚠ BREAKING CHANGES

* The mise integration is now opt-in. If you want to use it, you need to add the following to your configuration file:

### Features

* mise integration related features are now opt-in ([#1379](https://github.com/mikavilpas/tui-sandbox/issues/1379)) ([696498a](https://github.com/mikavilpas/tui-sandbox/commit/696498a168430bcb8653d458a167450844896e2b))

## [12.7.3](https://github.com/mikavilpas/tui-sandbox/compare/library-v12.7.2...library-v12.7.3) (2026-07-12)


### Bug Fixes

* **deps:** update dependency string-width to v8.2.2 ([#1352](https://github.com/mikavilpas/tui-sandbox/issues/1352)) ([8b2674a](https://github.com/mikavilpas/tui-sandbox/commit/8b2674a9d851ca03538c1e093ea5668afbc6c95b))

## [12.7.2](https://github.com/mikavilpas/tui-sandbox/compare/library-v12.7.1...library-v12.7.2) (2026-07-08)


### Bug Fixes

* **deps:** update dependency tsx to v4.22.5 ([#1335](https://github.com/mikavilpas/tui-sandbox/issues/1335)) ([5046351](https://github.com/mikavilpas/tui-sandbox/commit/50463516a4d2d1db9dedc2b078d315378330ab2b))
* **deps:** update dependency tsx to v4.23.0 ([#1340](https://github.com/mikavilpas/tui-sandbox/issues/1340)) ([999afc8](https://github.com/mikavilpas/tui-sandbox/commit/999afc8be1fb9615e138008a38b059f19301d695))

## [12.7.1](https://github.com/mikavilpas/tui-sandbox/compare/library-v12.7.0...library-v12.7.1) (2026-07-02)


### Bug Fixes

* **mise:** asking if config files may be trusted ([e148851](https://github.com/mikavilpas/tui-sandbox/commit/e148851bae39217f7af439f979c3e6323050c7d4))
* **mise:** forbid mise from making network calls during tests ([fc5f3dd](https://github.com/mikavilpas/tui-sandbox/commit/fc5f3dd0a04de7d10a741f6e0616dd0722112721))

## [12.7.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v12.6.2...library-v12.7.0) (2026-07-02)


### Features

* add support for the oxfmt formatter ([#1317](https://github.com/mikavilpas/tui-sandbox/issues/1317)) ([1ba1fbc](https://github.com/mikavilpas/tui-sandbox/commit/1ba1fbca0a575e7eeac001d06f31419593f4c80e))

## [12.6.2](https://github.com/mikavilpas/tui-sandbox/compare/library-v12.6.1...library-v12.6.2) (2026-07-02)


### Bug Fixes

* config validation errors are not shown ([#1321](https://github.com/mikavilpas/tui-sandbox/issues/1321)) ([627d8f0](https://github.com/mikavilpas/tui-sandbox/commit/627d8f01f0a6f895a555c9910afa3c766b93331b))

## [12.6.1](https://github.com/mikavilpas/tui-sandbox/compare/library-v12.6.0...library-v12.6.1) (2026-07-02)


### Bug Fixes

* **deps:** update all non-major dependencies ([#1291](https://github.com/mikavilpas/tui-sandbox/issues/1291)) ([1a4d20c](https://github.com/mikavilpas/tui-sandbox/commit/1a4d20ce9be8f99c3e6d8ae2a6aa1eb29b647a65))
* **deps:** update all non-major dependencies to v11.18.0 ([#1283](https://github.com/mikavilpas/tui-sandbox/issues/1283)) ([1fbc83d](https://github.com/mikavilpas/tui-sandbox/commit/1fbc83dd449f70bb34e7863ae08e7e8978b85b5c))


### Performance Improvements

* cache the MyTestDirectory schema to avoid reformatting it ([#1320](https://github.com/mikavilpas/tui-sandbox/issues/1320)) ([e83ad6b](https://github.com/mikavilpas/tui-sandbox/commit/e83ad6bef9c75bf55c2728a81c2b1bd4b588bb15))

## [12.6.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v12.5.4...library-v12.6.0) (2026-06-19)


### Features

* create unique XDG_RUNTIME_DIR for binding test specific sockets ([64301c5](https://github.com/mikavilpas/tui-sandbox/commit/64301c56a3c127fde41f56410813d36e5db1a8cf))


### Bug Fixes

* **deps:** update all non-major dependencies ([#1199](https://github.com/mikavilpas/tui-sandbox/issues/1199)) ([c723ee3](https://github.com/mikavilpas/tui-sandbox/commit/c723ee34f14599ce308859564dd7644183435b8e))
* **deps:** update all non-major dependencies ([#1212](https://github.com/mikavilpas/tui-sandbox/issues/1212)) ([34318bb](https://github.com/mikavilpas/tui-sandbox/commit/34318bbbc019d79c3e81788a1be2bf132518c9d5))
* **deps:** update all non-major dependencies ([#1215](https://github.com/mikavilpas/tui-sandbox/issues/1215)) ([fbc5da7](https://github.com/mikavilpas/tui-sandbox/commit/fbc5da795f13cd1d508ea5f1626f3a2c42d5a94e))
* **deps:** update all non-major dependencies ([#1233](https://github.com/mikavilpas/tui-sandbox/issues/1233)) ([b0fb53a](https://github.com/mikavilpas/tui-sandbox/commit/b0fb53a2a5131ef40bbcadca97a46a5323016e96))
* **deps:** update all non-major dependencies ([#1252](https://github.com/mikavilpas/tui-sandbox/issues/1252)) ([c6ba980](https://github.com/mikavilpas/tui-sandbox/commit/c6ba98074c289d859518ca5facdd8599bcae3be5))
* **deps:** update all non-major dependencies to v10.0.1 ([#1246](https://github.com/mikavilpas/tui-sandbox/issues/1246)) ([e08c9ea](https://github.com/mikavilpas/tui-sandbox/commit/e08c9ea21f51ca840f4d961eeeeeb3cab57d2c83))
* **deps:** update all non-major dependencies to v4.22.4 ([#1244](https://github.com/mikavilpas/tui-sandbox/issues/1244)) ([06eace0](https://github.com/mikavilpas/tui-sandbox/commit/06eace0706ec065dcee3a8151c4727738682269f))
* **deps:** update dependency concurrently to v10 ([#1234](https://github.com/mikavilpas/tui-sandbox/issues/1234)) ([d74a2e7](https://github.com/mikavilpas/tui-sandbox/commit/d74a2e79883e337df1f4bc789c3c0d39dec6b8e3))
* **deps:** update dependency tsx to v4.22.0 ([#1201](https://github.com/mikavilpas/tui-sandbox/issues/1201)) ([b4c4fe1](https://github.com/mikavilpas/tui-sandbox/commit/b4c4fe12e42ace066c1a73822c51c8b2d5c8afed))
* **deps:** update dependency tsx to v4.22.1 ([#1209](https://github.com/mikavilpas/tui-sandbox/issues/1209)) ([cb6e09d](https://github.com/mikavilpas/tui-sandbox/commit/cb6e09d7b59c47965d6e73dc7fea6e25012a0945))

## [12.5.4](https://github.com/mikavilpas/tui-sandbox/compare/library-v12.5.3...library-v12.5.4) (2026-05-14)


### Bug Fixes

* **deps:** update all non-major dependencies ([#1158](https://github.com/mikavilpas/tui-sandbox/issues/1158)) ([a014bac](https://github.com/mikavilpas/tui-sandbox/commit/a014bace47b8a54d97acfaa7ee15416d008ee216))
* **deps:** update dependency zod to v4.4.3 ([#1163](https://github.com/mikavilpas/tui-sandbox/issues/1163)) ([b0bcf82](https://github.com/mikavilpas/tui-sandbox/commit/b0bcf826d3f0fc6b696ba157204d7797d1e5faed))
* **library:** move prettier to devDependencies ([#1187](https://github.com/mikavilpas/tui-sandbox/issues/1187)) ([786c5a7](https://github.com/mikavilpas/tui-sandbox/commit/786c5a76310d8a5a6c1400d3e99c7c7e3ee23537))

## [12.5.3](https://github.com/mikavilpas/tui-sandbox/compare/library-v12.5.2...library-v12.5.3) (2026-05-03)


### Bug Fixes

* **deps:** update all non-major dependencies ([#1145](https://github.com/mikavilpas/tui-sandbox/issues/1145)) ([d5907d4](https://github.com/mikavilpas/tui-sandbox/commit/d5907d48d04db826fb7ca449762f28d6111f5184))
* **deps:** update dependency zod to v4.4.1 ([#1152](https://github.com/mikavilpas/tui-sandbox/issues/1152)) ([a791e6a](https://github.com/mikavilpas/tui-sandbox/commit/a791e6af866d6553c399ba772b8759dd0564655c))
* tui-sandbox-template supports `nodenext` module resolution ([#1153](https://github.com/mikavilpas/tui-sandbox/issues/1153)) ([be20919](https://github.com/mikavilpas/tui-sandbox/commit/be209194ef7cf91ae0473bc01196bfe554841eef))

## [12.5.2](https://github.com/mikavilpas/tui-sandbox/compare/library-v12.5.1...library-v12.5.2) (2026-04-30)


### Bug Fixes

* **deps:** update dependency string-width to v8.2.1 ([#1142](https://github.com/mikavilpas/tui-sandbox/issues/1142)) ([2a8c940](https://github.com/mikavilpas/tui-sandbox/commit/2a8c940937c4b098fbeec4fb24e5630d864f9f4e))

## [12.5.1](https://github.com/mikavilpas/tui-sandbox/compare/library-v12.5.0...library-v12.5.1) (2026-04-26)


### Bug Fixes

* borders around terminal error snapshots are jagged with emoji ([#1129](https://github.com/mikavilpas/tui-sandbox/issues/1129)) ([98c6ad2](https://github.com/mikavilpas/tui-sandbox/commit/98c6ad22c94467227ff19f35b8f10fbb7ec984fe))

## [12.5.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v12.4.1...library-v12.5.0) (2026-04-25)


### Features

* describe where to put a custom tui-sandbox config file ([#1127](https://github.com/mikavilpas/tui-sandbox/issues/1127)) ([01809a2](https://github.com/mikavilpas/tui-sandbox/commit/01809a23e76cce427e8752ba96799e02777aecef))


### Bug Fixes

* **deps:** update all non-major dependencies ([#1108](https://github.com/mikavilpas/tui-sandbox/issues/1108)) ([5429867](https://github.com/mikavilpas/tui-sandbox/commit/5429867c7d6775f75f32cf6e42cb112572aca4b7))

## [12.4.1](https://github.com/mikavilpas/tui-sandbox/compare/library-v12.4.0...library-v12.4.1) (2026-04-13)


### Bug Fixes

* **deps:** update dependency prettier to v3.8.2 ([#1098](https://github.com/mikavilpas/tui-sandbox/issues/1098)) ([eb65644](https://github.com/mikavilpas/tui-sandbox/commit/eb656440da4f8eb3c671206f68e5e18fddd13529))
* swap `node-pty` dependency for the more minimal `zigpty` ([#1100](https://github.com/mikavilpas/tui-sandbox/issues/1100)) ([dd92b50](https://github.com/mikavilpas/tui-sandbox/commit/dd92b503e43084ab489c151347859fda39182955))

## [12.4.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v12.3.2...library-v12.4.0) (2026-04-03)


### Features

* show terminal content in error messages on test failure ([#1068](https://github.com/mikavilpas/tui-sandbox/issues/1068)) ([6adaf3f](https://github.com/mikavilpas/tui-sandbox/commit/6adaf3fae7e8ee98d3e313b3b49fb7101d828d26))
* write `.terminal-snapshot.yaml` after each test ([#1069](https://github.com/mikavilpas/tui-sandbox/issues/1069)) ([d6b0450](https://github.com/mikavilpas/tui-sandbox/commit/d6b0450f099ff8f92687f99323d54060d6cab6d3))


### Bug Fixes

* **deps:** update all non-major dependencies ([#1034](https://github.com/mikavilpas/tui-sandbox/issues/1034)) ([3c4e96a](https://github.com/mikavilpas/tui-sandbox/commit/3c4e96a04a8cc677a184de6d82038dac28402449))
* **deps:** update all non-major dependencies ([#1048](https://github.com/mikavilpas/tui-sandbox/issues/1048)) ([ab1c9b2](https://github.com/mikavilpas/tui-sandbox/commit/ab1c9b233700fdcb849dd67d516993b010f7460f))
* **deps:** update all non-major dependencies to v11.13.0 ([#1031](https://github.com/mikavilpas/tui-sandbox/issues/1031)) ([69d8de9](https://github.com/mikavilpas/tui-sandbox/commit/69d8de9eb535dec0df3aafb1aa0963d649de50f6))
* **deps:** update all non-major dependencies to v11.13.3 ([#1033](https://github.com/mikavilpas/tui-sandbox/issues/1033)) ([76b0234](https://github.com/mikavilpas/tui-sandbox/commit/76b02343eea15088b246c5abc2d12e0f541f3272))
* **deps:** update all non-major dependencies to v11.14.1 ([#1045](https://github.com/mikavilpas/tui-sandbox/issues/1045)) ([d920785](https://github.com/mikavilpas/tui-sandbox/commit/d92078518cecd3dd2a3a25083a125bdb8f1fb9c4))
* **deps:** update all non-major dependencies to v11.15.1 ([#1057](https://github.com/mikavilpas/tui-sandbox/issues/1057)) ([b8d0d88](https://github.com/mikavilpas/tui-sandbox/commit/b8d0d8815106ea0db5b6b085f60558fdd24ae382))
* **deps:** update all non-major dependencies to v11.16.0 ([#1062](https://github.com/mikavilpas/tui-sandbox/issues/1062)) ([f9d1bea](https://github.com/mikavilpas/tui-sandbox/commit/f9d1bea3264a050f2588d7263e4ab35bd43abd5d))
* **deps:** update dependency @catppuccin/palette to v1.8.0 ([#1047](https://github.com/mikavilpas/tui-sandbox/issues/1047)) ([49ffd58](https://github.com/mikavilpas/tui-sandbox/commit/49ffd581cffa9596a549e43462df928ba34629e9))

## [12.3.2](https://github.com/mikavilpas/tui-sandbox/compare/library-v12.3.1...library-v12.3.2) (2026-03-09)


### Bug Fixes

* **deps:** update all non-major dependencies ([#1009](https://github.com/mikavilpas/tui-sandbox/issues/1009)) ([1e16ff0](https://github.com/mikavilpas/tui-sandbox/commit/1e16ff026bcfff363998dbdb2c4770480ef2eeff))

## [12.3.1](https://github.com/mikavilpas/tui-sandbox/compare/library-v12.3.0...library-v12.3.1) (2026-03-05)


### Bug Fixes

* **deps:** update all non-major dependencies ([#899](https://github.com/mikavilpas/tui-sandbox/issues/899)) ([2eb89f4](https://github.com/mikavilpas/tui-sandbox/commit/2eb89f4ca378d69c074fd00b9985aeba31e17385))
* **deps:** update all non-major dependencies ([#936](https://github.com/mikavilpas/tui-sandbox/issues/936)) ([8f34a91](https://github.com/mikavilpas/tui-sandbox/commit/8f34a9100b223b68bf42fa277c03d728dd7a8f74))
* **deps:** update all non-major dependencies ([#945](https://github.com/mikavilpas/tui-sandbox/issues/945)) ([10dfaf0](https://github.com/mikavilpas/tui-sandbox/commit/10dfaf057fba273cd783f905fd6eb627a2b4e68b))
* **deps:** update all non-major dependencies ([#998](https://github.com/mikavilpas/tui-sandbox/issues/998)) ([ef25f9d](https://github.com/mikavilpas/tui-sandbox/commit/ef25f9dc6ea3abc86548f949cb0fe2c6e7ff8aac))
* **deps:** update all non-major dependencies to v11.10.0 ([#966](https://github.com/mikavilpas/tui-sandbox/issues/966)) ([85d2c56](https://github.com/mikavilpas/tui-sandbox/commit/85d2c5699b7102644494f642003c5c60f3853063))
* **deps:** update dependency cors to v2.8.6 ([#935](https://github.com/mikavilpas/tui-sandbox/issues/935)) ([bc5767a](https://github.com/mikavilpas/tui-sandbox/commit/bc5767a8afb73abef72d849dc6bafb78548ffb1d))
* **deps:** update dependency prettier to v3.8.0 ([#920](https://github.com/mikavilpas/tui-sandbox/issues/920)) ([716a023](https://github.com/mikavilpas/tui-sandbox/commit/716a0237c28b17b056cd53a37f04acab8f0408f8))
* **deps:** update dependency prettier to v3.8.1 ([#933](https://github.com/mikavilpas/tui-sandbox/issues/933)) ([35e99f9](https://github.com/mikavilpas/tui-sandbox/commit/35e99f91c6305086a82543c70a0969dceaaa84ff))
* **deps:** update dependency zod to v4.3.5 ([#901](https://github.com/mikavilpas/tui-sandbox/issues/901)) ([1fa875d](https://github.com/mikavilpas/tui-sandbox/commit/1fa875dd30e38244b503112fff38575762d5496e))
* respond to DSR terminal query to speed up neovim nightly startup ([#1002](https://github.com/mikavilpas/tui-sandbox/issues/1002)) ([07b1180](https://github.com/mikavilpas/tui-sandbox/commit/07b11804253443d259bee972ca32fc4c29af394d))

## [12.3.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v12.2.4...library-v12.3.0) (2025-12-31)


### Features

* make assertions against the current terminal title ([#890](https://github.com/mikavilpas/tui-sandbox/issues/890)) ([d824594](https://github.com/mikavilpas/tui-sandbox/commit/d8245941da4d6b9cb2391a6a265304b178ba6940))

## [12.2.4](https://github.com/mikavilpas/tui-sandbox/compare/library-v12.2.3...library-v12.2.4) (2025-12-30)


### Bug Fixes

* terminal keyboard and mouse events are reliably sent in order ([#885](https://github.com/mikavilpas/tui-sandbox/issues/885)) ([c584857](https://github.com/mikavilpas/tui-sandbox/commit/c58485735b9f775aacab2afc65b20499a48c269c))

## [12.2.3](https://github.com/mikavilpas/tui-sandbox/compare/library-v12.2.2...library-v12.2.3) (2025-12-29)


### Bug Fixes

* neovim mouse events are processed in order ([ff3053d](https://github.com/mikavilpas/tui-sandbox/commit/ff3053d0b93cd1afdb531afb2c33991c965c678e))

## [12.2.2](https://github.com/mikavilpas/tui-sandbox/compare/library-v12.2.1...library-v12.2.2) (2025-12-29)


### Bug Fixes

* crash on mac os after node-pty 1.1.0 update ([#879](https://github.com/mikavilpas/tui-sandbox/issues/879)) ([9bc1598](https://github.com/mikavilpas/tui-sandbox/commit/9bc15986e6749d714735b6cf0a9171419f6150dd))

## [12.2.1](https://github.com/mikavilpas/tui-sandbox/compare/library-v12.2.0...library-v12.2.1) (2025-12-28)


### Bug Fixes

* crash on mac os after node-pty 1.1.0 update ([#875](https://github.com/mikavilpas/tui-sandbox/issues/875)) ([d0496e8](https://github.com/mikavilpas/tui-sandbox/commit/d0496e8d056c316e4ff8cf10bbebdc981d47ebe3))
* **deps:** update dependency node-pty to v1.1.0 ([#877](https://github.com/mikavilpas/tui-sandbox/issues/877)) ([929b935](https://github.com/mikavilpas/tui-sandbox/commit/929b935936ff2e49f9417ee166600fcaf28cc53a))

## [12.2.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v12.1.1...library-v12.2.0) (2025-12-27)


### Features

* add `tui codegen` command to update generated files ([#872](https://github.com/mikavilpas/tui-sandbox/issues/872)) ([164cefc](https://github.com/mikavilpas/tui-sandbox/commit/164cefc3ccd42d44215a49451301e1cc1e2aefc2))

## [12.1.1](https://github.com/mikavilpas/tui-sandbox/compare/library-v12.1.0...library-v12.1.1) (2025-12-25)


### Bug Fixes

* **deps:** update all non-major dependencies ([#866](https://github.com/mikavilpas/tui-sandbox/issues/866)) ([651d38c](https://github.com/mikavilpas/tui-sandbox/commit/651d38c8b12c2ee0bbf855c773b9eb87c1a41fcd))
* **deps:** update dependency @xterm/xterm to v6 ([#867](https://github.com/mikavilpas/tui-sandbox/issues/867)) ([45e2ca5](https://github.com/mikavilpas/tui-sandbox/commit/45e2ca53e8c8d4748619193a12f7cce0bae9bad7))

## [12.1.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v12.0.0...library-v12.1.0) (2025-12-24)


### Features

* **🎄🎁:** support reading the OSC52 clipboard contents in tests ([#862](https://github.com/mikavilpas/tui-sandbox/issues/862)) ([8aa995e](https://github.com/mikavilpas/tui-sandbox/commit/8aa995e97b6134b666b6d66085da23a5b22fd680))

## [12.0.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v11.11.2...library-v12.0.0) (2025-12-24)


### ⚠ BREAKING CHANGES

* clean up exports

### Bug Fixes

* **deps:** update all non-major dependencies ([#844](https://github.com/mikavilpas/tui-sandbox/issues/844)) ([2b22bc7](https://github.com/mikavilpas/tui-sandbox/commit/2b22bc771000d855e358620fc5055b72da436627))
* **deps:** update all non-major dependencies ([#858](https://github.com/mikavilpas/tui-sandbox/issues/858)) ([a6ba6bd](https://github.com/mikavilpas/tui-sandbox/commit/a6ba6bd5652a615a51a4db936b258b39e56fc7fc))
* **deps:** update dependency zod to v4.2.1 ([#848](https://github.com/mikavilpas/tui-sandbox/issues/848)) ([e748af0](https://github.com/mikavilpas/tui-sandbox/commit/e748af0b0e0cf05ce4f3a272d9ec6ae712e22e99))
* imports in generated support/tui-sandbox.ts ([#861](https://github.com/mikavilpas/tui-sandbox/issues/861)) ([f78a9cb](https://github.com/mikavilpas/tui-sandbox/commit/f78a9cb409b4433f6bf75c51aa4a704d51a3b49c))


### Code Refactoring

* clean up exports ([0f78bc0](https://github.com/mikavilpas/tui-sandbox/commit/0f78bc0d2d69a855130aa3d07e0fa0d91138603c))

## [11.11.2](https://github.com/mikavilpas/tui-sandbox/compare/library-v11.11.1...library-v11.11.2) (2025-12-17)


### Bug Fixes

* **deps:** update dependency @trpc/client to v11.8.0 ([#841](https://github.com/mikavilpas/tui-sandbox/issues/841)) ([8c669ec](https://github.com/mikavilpas/tui-sandbox/commit/8c669ec5fb7bf7bc32f1afe1751cfd8d01f2dbb1))
* **deps:** update dependency @trpc/server to v11.8.0 [security] ([#840](https://github.com/mikavilpas/tui-sandbox/issues/840)) ([b42c9fa](https://github.com/mikavilpas/tui-sandbox/commit/b42c9fac0267aba12cac76e9602284def08f6417))

## [11.11.1](https://github.com/mikavilpas/tui-sandbox/compare/library-v11.11.0...library-v11.11.1) (2025-12-16)


### Bug Fixes

* **deps:** update all non-major dependencies ([#809](https://github.com/mikavilpas/tui-sandbox/issues/809)) ([dc67c53](https://github.com/mikavilpas/tui-sandbox/commit/dc67c53a9807404af98d2a1ed215e27ab74a03aa))
* **deps:** update all non-major dependencies ([#815](https://github.com/mikavilpas/tui-sandbox/issues/815)) ([26a870a](https://github.com/mikavilpas/tui-sandbox/commit/26a870a629fa87a88d358a23e5c44296e711ac6f))
* **deps:** update all non-major dependencies to v11.7.2 ([#795](https://github.com/mikavilpas/tui-sandbox/issues/795)) ([0d3852f](https://github.com/mikavilpas/tui-sandbox/commit/0d3852f23116247a127d0ac9f18fbed43f4cb3cf))
* **deps:** update dependency express to v5.2.0 [security] ([#806](https://github.com/mikavilpas/tui-sandbox/issues/806)) ([707d345](https://github.com/mikavilpas/tui-sandbox/commit/707d3455ed98148427ad2dfdadce26314b5cb35b))
* **deps:** update dependency prettier to v3.7.0 ([#802](https://github.com/mikavilpas/tui-sandbox/issues/802)) ([2beaef3](https://github.com/mikavilpas/tui-sandbox/commit/2beaef3bc73c81db2bff11555b54855a9d8c1e4b))
* **deps:** update dependency prettier to v3.7.1 ([#803](https://github.com/mikavilpas/tui-sandbox/issues/803)) ([8a5dd6f](https://github.com/mikavilpas/tui-sandbox/commit/8a5dd6fb74ce1d46fb8c30431a55f7fd47408e80))
* **deps:** update dependency prettier to v3.7.2 ([#807](https://github.com/mikavilpas/tui-sandbox/issues/807)) ([398f960](https://github.com/mikavilpas/tui-sandbox/commit/398f960e29368f22d3f66ea2569b848283d73b3d))
* **deps:** update dependency prettier to v3.7.4 ([#819](https://github.com/mikavilpas/tui-sandbox/issues/819)) ([3b989b3](https://github.com/mikavilpas/tui-sandbox/commit/3b989b339743b3e61b253c64c736c6a98360f3aa))
* **deps:** update dependency tsx to v4.21.0 ([#812](https://github.com/mikavilpas/tui-sandbox/issues/812)) ([d1047b6](https://github.com/mikavilpas/tui-sandbox/commit/d1047b6e116dc89d50b206378d71fbbf681186fd))
* **deps:** update dependency winston to v3.19.0 ([#824](https://github.com/mikavilpas/tui-sandbox/issues/824)) ([b0b54fd](https://github.com/mikavilpas/tui-sandbox/commit/b0b54fdd35085e912d8bc03a0a76e591ef237c41))
* **deps:** update dependency zod to v4.1.13 ([#797](https://github.com/mikavilpas/tui-sandbox/issues/797)) ([0bd3218](https://github.com/mikavilpas/tui-sandbox/commit/0bd32181b3a5c1436f52641aa115a714f306dcf6))

## [11.11.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v11.10.0...library-v11.11.0) (2025-11-01)


### Features

* add `TUI_SANDBOX_TEST_ENVIRONMENT_PATH` environment variable ([#753](https://github.com/mikavilpas/tui-sandbox/issues/753)) ([1fbacf6](https://github.com/mikavilpas/tui-sandbox/commit/1fbacf600f8a810e0bdc8725626078b38b520458))


### Bug Fixes

* **deps:** update all non-major dependencies ([#748](https://github.com/mikavilpas/tui-sandbox/issues/748)) ([bb77739](https://github.com/mikavilpas/tui-sandbox/commit/bb777393395c64d95b5388da02404ebba9ed316f))

## [11.10.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v11.9.2...library-v11.10.0) (2025-10-26)


### Features

* create a symlink to the latest test-environment ([#743](https://github.com/mikavilpas/tui-sandbox/issues/743)) ([72dccf6](https://github.com/mikavilpas/tui-sandbox/commit/72dccf6de96981084f77c040e92037c2e696c092))

## [11.9.2](https://github.com/mikavilpas/tui-sandbox/compare/library-v11.9.1...library-v11.9.2) (2025-10-25)


### Bug Fixes

* **deps:** update all non-major dependencies to v11.7.0 ([#739](https://github.com/mikavilpas/tui-sandbox/issues/739)) ([40ca05e](https://github.com/mikavilpas/tui-sandbox/commit/40ca05e300664dca203e2aabeab56b30cbd9b8a3))

## [11.9.1](https://github.com/mikavilpas/tui-sandbox/compare/library-v11.9.0...library-v11.9.1) (2025-10-11)


### Bug Fixes

* neovim lua polling displays confusing error messages ([#703](https://github.com/mikavilpas/tui-sandbox/issues/703)) ([b1c2adb](https://github.com/mikavilpas/tui-sandbox/commit/b1c2adb66245f1da962814977b0145a4c4492895))

## [11.9.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v11.8.6...library-v11.9.0) (2025-10-11)


### Features

* validate NVIM_APPNAME in commandTuiNeovimExec ([8a02055](https://github.com/mikavilpas/tui-sandbox/commit/8a02055dd19813063e39873093394537f410cfd7))

## [11.8.6](https://github.com/mikavilpas/tui-sandbox/compare/library-v11.8.5...library-v11.8.6) (2025-10-06)


### Bug Fixes

* **deps:** update all non-major dependencies ([#693](https://github.com/mikavilpas/tui-sandbox/issues/693)) ([b063ec2](https://github.com/mikavilpas/tui-sandbox/commit/b063ec269da947a1bb82eef878b446dba3d75a00))

## [11.8.5](https://github.com/mikavilpas/tui-sandbox/compare/library-v11.8.4...library-v11.8.5) (2025-10-03)


### Bug Fixes

* **deps:** update all non-major dependencies ([#683](https://github.com/mikavilpas/tui-sandbox/issues/683)) ([29ace69](https://github.com/mikavilpas/tui-sandbox/commit/29ace69333645f3e0813a3c9ec3db4ccc660034c))
* **deps:** update dependency winston to v3.18.0 ([#679](https://github.com/mikavilpas/tui-sandbox/issues/679)) ([7c92218](https://github.com/mikavilpas/tui-sandbox/commit/7c922180f4c433897f43b5ec9b54561b6715ae6e))
* **deps:** update dependency winston to v3.18.1 ([#681](https://github.com/mikavilpas/tui-sandbox/issues/681)) ([d79aef7](https://github.com/mikavilpas/tui-sandbox/commit/d79aef79f9d32edcecdc85feb3a39f30a875de14))
* **deps:** update dependency winston to v3.18.2 ([#682](https://github.com/mikavilpas/tui-sandbox/issues/682)) ([33809e7](https://github.com/mikavilpas/tui-sandbox/commit/33809e748237b863a98b6af489c7f1abe33e5eb5))

## [11.8.4](https://github.com/mikavilpas/tui-sandbox/compare/library-v11.8.3...library-v11.8.4) (2025-09-28)


### Bug Fixes

* **deps:** update dependency tsx to v4.20.6 ([#675](https://github.com/mikavilpas/tui-sandbox/issues/675)) ([050e84d](https://github.com/mikavilpas/tui-sandbox/commit/050e84d17dcb897c9a872a3e4fc782a91612a32e))

## [11.8.3](https://github.com/mikavilpas/tui-sandbox/compare/library-v11.8.2...library-v11.8.3) (2025-09-25)


### Bug Fixes

* **deps:** update all non-major dependencies to v11.6.0 ([#672](https://github.com/mikavilpas/tui-sandbox/issues/672)) ([4f0893e](https://github.com/mikavilpas/tui-sandbox/commit/4f0893e277e8ece394c61a55122688ec12054523))

## [11.8.2](https://github.com/mikavilpas/tui-sandbox/compare/library-v11.8.1...library-v11.8.2) (2025-09-21)


### Bug Fixes

* avoid spamming the console with duplicate errors when polling fails ([#665](https://github.com/mikavilpas/tui-sandbox/issues/665)) ([a7b8d5e](https://github.com/mikavilpas/tui-sandbox/commit/a7b8d5ef0c8b9ea17c2569d5f4b14d0ab3272bb7))
* **deps:** update all non-major dependencies ([#646](https://github.com/mikavilpas/tui-sandbox/issues/646)) ([02b524b](https://github.com/mikavilpas/tui-sandbox/commit/02b524b7a21240cbea3885219e89e9f02bab5440))
* **deps:** update dependency type-fest to v5 ([#639](https://github.com/mikavilpas/tui-sandbox/issues/639)) ([3865200](https://github.com/mikavilpas/tui-sandbox/commit/38652001f2b6e3f4c1496ddf75f776f3be8c4b52))
* **deps:** update dependency zod to v4.1.11 ([#661](https://github.com/mikavilpas/tui-sandbox/issues/661)) ([c1c0615](https://github.com/mikavilpas/tui-sandbox/commit/c1c0615a2cacce721c9307cb2eb66e29358be895))
* **peer-deps:** bump wait-on from 9.0.0 to &gt;=9.0.0 ([#653](https://github.com/mikavilpas/tui-sandbox/issues/653)) ([c8851d1](https://github.com/mikavilpas/tui-sandbox/commit/c8851d15ddefe493086f71c4f33373a04dabdc1c))

## [11.8.1](https://github.com/mikavilpas/tui-sandbox/compare/library-v11.8.1...library-v11.8.1) (2025-09-20)


### Bug Fixes

* **deps:** update all non-major dependencies ([#646](https://github.com/mikavilpas/tui-sandbox/issues/646)) ([02b524b](https://github.com/mikavilpas/tui-sandbox/commit/02b524b7a21240cbea3885219e89e9f02bab5440))
* **deps:** update dependency type-fest to v5 ([#639](https://github.com/mikavilpas/tui-sandbox/issues/639)) ([3865200](https://github.com/mikavilpas/tui-sandbox/commit/38652001f2b6e3f4c1496ddf75f776f3be8c4b52))
* **deps:** update dependency zod to v4.1.11 ([#661](https://github.com/mikavilpas/tui-sandbox/issues/661)) ([c1c0615](https://github.com/mikavilpas/tui-sandbox/commit/c1c0615a2cacce721c9307cb2eb66e29358be895))
* **peer-deps:** bump wait-on from 9.0.0 to &gt;=9.0.0 ([#653](https://github.com/mikavilpas/tui-sandbox/issues/653)) ([c8851d1](https://github.com/mikavilpas/tui-sandbox/commit/c8851d15ddefe493086f71c4f33373a04dabdc1c))

## [11.8.1](https://github.com/mikavilpas/tui-sandbox/compare/library-v11.8.1...library-v11.8.1) (2025-09-20)


### Bug Fixes

* **deps:** update all non-major dependencies ([#646](https://github.com/mikavilpas/tui-sandbox/issues/646)) ([02b524b](https://github.com/mikavilpas/tui-sandbox/commit/02b524b7a21240cbea3885219e89e9f02bab5440))
* **deps:** update dependency type-fest to v5 ([#639](https://github.com/mikavilpas/tui-sandbox/issues/639)) ([3865200](https://github.com/mikavilpas/tui-sandbox/commit/38652001f2b6e3f4c1496ddf75f776f3be8c4b52))
* **deps:** update dependency zod to v4.1.11 ([#661](https://github.com/mikavilpas/tui-sandbox/issues/661)) ([c1c0615](https://github.com/mikavilpas/tui-sandbox/commit/c1c0615a2cacce721c9307cb2eb66e29358be895))
* **peer-deps:** bump wait-on from 9.0.0 to &gt;=9.0.0 ([#653](https://github.com/mikavilpas/tui-sandbox/issues/653)) ([c8851d1](https://github.com/mikavilpas/tui-sandbox/commit/c8851d15ddefe493086f71c4f33373a04dabdc1c))

## [11.8.1](https://github.com/mikavilpas/tui-sandbox/compare/library-v11.8.1...library-v11.8.1) (2025-09-19)


### Bug Fixes

* **deps:** update all non-major dependencies ([#646](https://github.com/mikavilpas/tui-sandbox/issues/646)) ([02b524b](https://github.com/mikavilpas/tui-sandbox/commit/02b524b7a21240cbea3885219e89e9f02bab5440))
* **deps:** update dependency type-fest to v5 ([#639](https://github.com/mikavilpas/tui-sandbox/issues/639)) ([3865200](https://github.com/mikavilpas/tui-sandbox/commit/38652001f2b6e3f4c1496ddf75f776f3be8c4b52))
* **peer-deps:** bump wait-on from 9.0.0 to &gt;=9.0.0 ([#653](https://github.com/mikavilpas/tui-sandbox/issues/653)) ([c8851d1](https://github.com/mikavilpas/tui-sandbox/commit/c8851d15ddefe493086f71c4f33373a04dabdc1c))

## [11.8.1](https://github.com/mikavilpas/tui-sandbox/compare/library-v11.8.1...library-v11.8.1) (2025-09-19)


### Bug Fixes

* **deps:** update all non-major dependencies ([#646](https://github.com/mikavilpas/tui-sandbox/issues/646)) ([02b524b](https://github.com/mikavilpas/tui-sandbox/commit/02b524b7a21240cbea3885219e89e9f02bab5440))
* **deps:** update dependency type-fest to v5 ([#639](https://github.com/mikavilpas/tui-sandbox/issues/639)) ([3865200](https://github.com/mikavilpas/tui-sandbox/commit/38652001f2b6e3f4c1496ddf75f776f3be8c4b52))
* **peer-deps:** bump wait-on from 9.0.0 to &gt;=9.0.0 ([#653](https://github.com/mikavilpas/tui-sandbox/issues/653)) ([c8851d1](https://github.com/mikavilpas/tui-sandbox/commit/c8851d15ddefe493086f71c4f33373a04dabdc1c))

## [11.8.1](https://github.com/mikavilpas/tui-sandbox/compare/library-v11.8.1...library-v11.8.1) (2025-09-19)


### Bug Fixes

* **deps:** update all non-major dependencies ([#646](https://github.com/mikavilpas/tui-sandbox/issues/646)) ([02b524b](https://github.com/mikavilpas/tui-sandbox/commit/02b524b7a21240cbea3885219e89e9f02bab5440))
* **deps:** update dependency type-fest to v5 ([#639](https://github.com/mikavilpas/tui-sandbox/issues/639)) ([3865200](https://github.com/mikavilpas/tui-sandbox/commit/38652001f2b6e3f4c1496ddf75f776f3be8c4b52))

## [11.8.1](https://github.com/mikavilpas/tui-sandbox/compare/library-v11.8.0...library-v11.8.1) (2025-09-09)


### Features

* release 11.8.1 ([716083d](https://github.com/mikavilpas/tui-sandbox/commit/716083dd8abd729b45a86a891d6b3be29f220952))

## [11.8.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v11.7.1...library-v11.8.0) (2025-09-04)


### Features

* NVIM_APPNAMEs can be specified in config for type-safe access ([#618](https://github.com/mikavilpas/tui-sandbox/issues/618)) ([d0ff4d2](https://github.com/mikavilpas/tui-sandbox/commit/d0ff4d26278203d0db83538be306602aa5ea329b))

## [11.7.1](https://github.com/mikavilpas/tui-sandbox/compare/library-v11.7.0...library-v11.7.1) (2025-09-01)


### Performance Improvements

* improve startup speed by parallelizing startup tasks ([97073dc](https://github.com/mikavilpas/tui-sandbox/commit/97073dc8a7c3975e9822ee702e89bf94c01fd550))

## [11.7.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v11.6.7...library-v11.7.0) (2025-08-31)


### Features

* add configuration file support ([#606](https://github.com/mikavilpas/tui-sandbox/issues/606)) ([5bd9aea](https://github.com/mikavilpas/tui-sandbox/commit/5bd9aea9428883233d8873ca9db8df40caf83e3c))

## [11.6.7](https://github.com/mikavilpas/tui-sandbox/compare/library-v11.6.6...library-v11.6.7) (2025-08-28)


### Bug Fixes

* avoid nodejs error about string exitCode ([#603](https://github.com/mikavilpas/tui-sandbox/issues/603)) ([be90700](https://github.com/mikavilpas/tui-sandbox/commit/be90700610ea8e177736d2cb6e28cf08b007e02b))

## [11.6.6](https://github.com/mikavilpas/tui-sandbox/compare/library-v11.6.5...library-v11.6.6) (2025-08-23)


### Bug Fixes

* `startTerminalApplication()` not returning the TestDirectory ([#598](https://github.com/mikavilpas/tui-sandbox/issues/598)) ([dc2406b](https://github.com/mikavilpas/tui-sandbox/commit/dc2406b453593b185adfc85d83b2d4b2c8807a19))

## [11.6.5](https://github.com/mikavilpas/tui-sandbox/compare/library-v11.6.4...library-v11.6.5) (2025-08-21)


### Bug Fixes

* update cypress peer dependency to include version 15 ([#595](https://github.com/mikavilpas/tui-sandbox/issues/595)) ([4938baa](https://github.com/mikavilpas/tui-sandbox/commit/4938baa53c8b5e761684368606179bbb89d2c542))

## [11.6.4](https://github.com/mikavilpas/tui-sandbox/compare/library-v11.6.3...library-v11.6.4) (2025-08-16)


### Bug Fixes

* document what `supportDA1()` does as doc comments ([#588](https://github.com/mikavilpas/tui-sandbox/issues/588)) ([26ed4c7](https://github.com/mikavilpas/tui-sandbox/commit/26ed4c7faca7020663144d7a143d35d78a127746))

## [11.6.3](https://github.com/mikavilpas/tui-sandbox/compare/library-v11.6.2...library-v11.6.3) (2025-08-08)


### Bug Fixes

* needlessly requiring pnpm in commandRun script ([#573](https://github.com/mikavilpas/tui-sandbox/issues/573)) ([5df931d](https://github.com/mikavilpas/tui-sandbox/commit/5df931d890faa2c791614fc21993cf1a576f75ea))

## [11.6.2](https://github.com/mikavilpas/tui-sandbox/compare/library-v11.6.1...library-v11.6.2) (2025-08-08)


### Bug Fixes

* not failing test run when tests fail ([#571](https://github.com/mikavilpas/tui-sandbox/issues/571)) ([b4a08bf](https://github.com/mikavilpas/tui-sandbox/commit/b4a08bff5db768223df5a792c751a29503324b64))

## [11.6.1](https://github.com/mikavilpas/tui-sandbox/compare/library-v11.6.0...library-v11.6.1) (2025-08-06)


### Bug Fixes

* enforce Node.js version &gt;= 24.0.0 or crash at runtime ([#564](https://github.com/mikavilpas/tui-sandbox/issues/564)) ([258ed59](https://github.com/mikavilpas/tui-sandbox/commit/258ed59a692da872af2da1b85a970b040415a151))

## [11.6.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v11.5.0...library-v11.6.0) (2025-08-05)


### Features

* `tui run` command for running tests ([#559](https://github.com/mikavilpas/tui-sandbox/issues/559)) ([2ca3dba](https://github.com/mikavilpas/tui-sandbox/commit/2ca3dba3da1704ecf73b7d726322fc489cf03154))

## [11.5.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v11.4.1...library-v11.5.0) (2025-08-05)


### Features

* `textIsVisibleWithColor` matches can be hovered in cypress log ([#557](https://github.com/mikavilpas/tui-sandbox/issues/557)) ([05bf204](https://github.com/mikavilpas/tui-sandbox/commit/05bf2045d6cd51d42bb84e224ac6993b19e61856))

## [11.4.1](https://github.com/mikavilpas/tui-sandbox/compare/library-v11.4.0...library-v11.4.1) (2025-08-03)


### Bug Fixes

* not being able to import from `@tui-sandbox/library/src/client` ([#550](https://github.com/mikavilpas/tui-sandbox/issues/550)) ([cbb3648](https://github.com/mikavilpas/tui-sandbox/commit/cbb3648592c951cc85bee6d37fd22de774f4334b))

## [11.4.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v11.3.3...library-v11.4.0) (2025-08-03)


### Features

* add cypress assertions for checking for text in a color ([#548](https://github.com/mikavilpas/tui-sandbox/issues/548)) ([1450931](https://github.com/mikavilpas/tui-sandbox/commit/1450931b4c4e0f4f53b3f8d126110df4ddc62c3f))

## [11.3.3](https://github.com/mikavilpas/tui-sandbox/compare/library-v11.3.2...library-v11.3.3) (2025-08-02)


### Bug Fixes

* not mentioning `tui neovim prepare` in `tui` usage instructions ([68448c5](https://github.com/mikavilpas/tui-sandbox/commit/68448c5575d753de647a82b352c0a3b6c22f424a))

## [11.3.2](https://github.com/mikavilpas/tui-sandbox/compare/library-v11.3.1...library-v11.3.2) (2025-08-02)


### Bug Fixes

* rendering emoji as truncated images ([fc6b16e](https://github.com/mikavilpas/tui-sandbox/commit/fc6b16e788ad41ab537217a2c0a5dc796c6cd48e))

## [11.3.1](https://github.com/mikavilpas/tui-sandbox/compare/library-v11.3.0...library-v11.3.1) (2025-08-02)


### Bug Fixes

* remove unused `command-exists` dependency ([e7a04ab](https://github.com/mikavilpas/tui-sandbox/commit/e7a04ab9ca2f53946fd20f493accdd02515f1696))

## [11.3.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v11.2.1...library-v11.3.0) (2025-08-01)


### Features

* `nvim.doFile()` command to load a lua file after nvim startup ([2ec6837](https://github.com/mikavilpas/tui-sandbox/commit/2ec683738082764238d6879cf3b380a5405c5e6a))

## [11.2.1](https://github.com/mikavilpas/tui-sandbox/compare/library-v11.2.0...library-v11.2.1) (2025-08-01)


### Performance Improvements

* use wildcard import for zod in json-to-zod.ts ([27cbdfb](https://github.com/mikavilpas/tui-sandbox/commit/27cbdfb26f8ea808129ca9f8ab6b64c6e6d5f02a))

## [11.2.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v11.1.0...library-v11.2.0) (2025-07-28)


### Features

* allow organizing `startupScriptModifications` in directories ([#525](https://github.com/mikavilpas/tui-sandbox/issues/525)) ([86fc817](https://github.com/mikavilpas/tui-sandbox/commit/86fc8174e9d2773164eb0fc363b7b10fd17a6f70))

## [11.1.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v11.0.2...library-v11.1.0) (2025-07-12)


### Features

* can start neovim with a different NVIM_APPNAME ([90802b1](https://github.com/mikavilpas/tui-sandbox/commit/90802b1425243cb432ebf1a5e081bb8b333404ae))

## [11.0.2](https://github.com/mikavilpas/tui-sandbox/compare/library-v11.0.1...library-v11.0.2) (2025-07-08)


### Bug Fixes

* `waitForLuaCode()` error message always saying "100 iterations" ([#501](https://github.com/mikavilpas/tui-sandbox/issues/501)) ([908f702](https://github.com/mikavilpas/tui-sandbox/commit/908f7024e4f12c82fc93b999e5a7c5e799a47496))

## [11.0.1](https://github.com/mikavilpas/tui-sandbox/compare/library-v11.0.0...library-v11.0.1) (2025-07-05)


### Bug Fixes

* don't try to show neovim :messages as they cannot be seen ([#499](https://github.com/mikavilpas/tui-sandbox/issues/499)) ([34701e2](https://github.com/mikavilpas/tui-sandbox/commit/34701e2650c2c4f34b4eaee83edee99f41ffee96))

## [11.0.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v10.7.1...library-v11.0.0) (2025-07-01)


### ⚠ BREAKING CHANGES

* This commit drops the `core-js` dependency and requires Node.js version 24.0.0 or higher.

### Code Refactoring

* drop core-js dependency, require node 24.0.0 or higher ([#493](https://github.com/mikavilpas/tui-sandbox/issues/493)) ([281d919](https://github.com/mikavilpas/tui-sandbox/commit/281d919cb35f139915dfc694115e1a5e0e022e77))

## [10.7.1](https://github.com/mikavilpas/tui-sandbox/compare/library-v10.7.0...library-v10.7.1) (2025-06-28)


### Bug Fixes

* hide debug log in neovim API ([#488](https://github.com/mikavilpas/tui-sandbox/issues/488)) ([2674734](https://github.com/mikavilpas/tui-sandbox/commit/26747342c2b384110fbd99510ead2de9df083fa4))

## [10.7.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v10.6.1...library-v10.7.0) (2025-06-27)


### Features

* reduce debug related log noise in the terminal ([#478](https://github.com/mikavilpas/tui-sandbox/issues/478)) ([dd17208](https://github.com/mikavilpas/tui-sandbox/commit/dd172088d34cb32e2cb0e31dbb0e63b4e2b266f3))

## [10.6.1](https://github.com/mikavilpas/tui-sandbox/compare/library-v10.6.0...library-v10.6.1) (2025-06-26)


### Bug Fixes

* not removing state in NeovimApplication.dispose ([#477](https://github.com/mikavilpas/tui-sandbox/issues/477)) ([fc88a67](https://github.com/mikavilpas/tui-sandbox/commit/fc88a67cd0bd0df91683a40c34690a9e314b4ebd))

## [10.6.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v10.5.1...library-v10.6.0) (2025-06-15)


### Features

* expose terminal configuration and control sequence parsing ([#471](https://github.com/mikavilpas/tui-sandbox/issues/471)) ([e63c39d](https://github.com/mikavilpas/tui-sandbox/commit/e63c39dfc947cc2f351c0879cd8f1a7e50c3758f))

## [10.5.1](https://github.com/mikavilpas/tui-sandbox/compare/library-v10.5.0...library-v10.5.1) (2025-06-15)


### Bug Fixes

* startTerminalApplication ignoring additionalEnvironmentVariables ([#469](https://github.com/mikavilpas/tui-sandbox/issues/469)) ([7144836](https://github.com/mikavilpas/tui-sandbox/commit/7144836ed7f302bc372887baa4b71f9d730981cc))

## [10.5.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v10.4.1...library-v10.5.0) (2025-06-14)


### Features

* reduce noisy logging in waitForLuaCode ([#467](https://github.com/mikavilpas/tui-sandbox/issues/467)) ([b79d80e](https://github.com/mikavilpas/tui-sandbox/commit/b79d80e2bb99461c37bc747af5c2358c6c38b84c))

## [10.4.1](https://github.com/mikavilpas/tui-sandbox/compare/library-v10.4.0...library-v10.4.1) (2025-06-14)


### Bug Fixes

* import path errors in codegen ([b82e79b](https://github.com/mikavilpas/tui-sandbox/commit/b82e79b38e86edc1426ad1c2cb8c31fc3991d61b))

## [10.4.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v10.3.0...library-v10.4.0) (2025-06-14)


### Features

* hide debug logs from neovim client ([#462](https://github.com/mikavilpas/tui-sandbox/issues/462)) ([46f447f](https://github.com/mikavilpas/tui-sandbox/commit/46f447f177ad8884ac5901ef69befb753e5561f2))

## [10.3.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v10.2.3...library-v10.3.0) (2025-05-18)


### Features

* **utils:** export the Lazy utility class ([#438](https://github.com/mikavilpas/tui-sandbox/issues/438)) ([e72218a](https://github.com/mikavilpas/tui-sandbox/commit/e72218a25dc303d42b41993d0eb74534b7ff1155))

## [10.2.3](https://github.com/mikavilpas/tui-sandbox/compare/library-v10.2.2...library-v10.2.3) (2025-05-07)


### Bug Fixes

* **deps:** allow any version of zod 4, including beta versions ([#422](https://github.com/mikavilpas/tui-sandbox/issues/422)) ([e33838e](https://github.com/mikavilpas/tui-sandbox/commit/e33838ea1c4bd3c5873b96050a14aba30557b01a))

## [10.2.2](https://github.com/mikavilpas/tui-sandbox/compare/library-v10.2.1...library-v10.2.2) (2025-05-05)


### Bug Fixes

* mark zod as a peer dependency ([#417](https://github.com/mikavilpas/tui-sandbox/issues/417)) ([b739b8e](https://github.com/mikavilpas/tui-sandbox/commit/b739b8ec350f484f1d358b75836601bed9b869f7))

## [10.2.1](https://github.com/mikavilpas/tui-sandbox/compare/library-v10.2.0...library-v10.2.1) (2025-04-13)


### Performance Improvements

* use zod v4 beta for faster type checking ([#396](https://github.com/mikavilpas/tui-sandbox/issues/396)) ([c209388](https://github.com/mikavilpas/tui-sandbox/commit/c209388009a64283e71017522b0df53a22e7429d))

## [10.2.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v10.1.0...library-v10.2.0) (2025-04-05)


### Features

* copy symlinks into test directories ([#389](https://github.com/mikavilpas/tui-sandbox/issues/389)) ([eb0f399](https://github.com/mikavilpas/tui-sandbox/commit/eb0f39909b1b5d65e7cdb75524a69a591c87da67))

## [10.1.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v10.0.0...library-v10.1.0) (2025-03-31)


### Features

* add nvim_isRunning command to check if neovim is running ([#382](https://github.com/mikavilpas/tui-sandbox/issues/382)) ([7608b56](https://github.com/mikavilpas/tui-sandbox/commit/7608b56920349a7ec8b0567b5f0a1b560e18da71))

## [10.0.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v9.6.0...library-v10.0.0) (2025-03-14)


### ⚠ BREAKING CHANGES

* Neovim dependencies are no longer installed automatically when starting the test server. Instead, you must run `pnpm tui neovim prepare` before starting the test server. Make sure you have your preparation script in place in `path/to/your/integration-tests/test-environment/.config/nvim/prepare.lua` before doing this.

### Bug Fixes

* allow waiting for neovim dependencies to be installed ([d794013](https://github.com/mikavilpas/tui-sandbox/commit/d794013e7605096418c1b7667d3f0b2e038f1e9d))

## [9.6.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v9.5.1...library-v9.6.0) (2025-03-06)


### Features

* **nvim:** allow polling until a lua expression does not raise ([#343](https://github.com/mikavilpas/tui-sandbox/issues/343)) ([dce1fed](https://github.com/mikavilpas/tui-sandbox/commit/dce1fed51e28d59a1bd3a7d0aed84427b660f61b))

## [9.5.1](https://github.com/mikavilpas/tui-sandbox/compare/library-v9.5.0...library-v9.5.1) (2025-03-02)


### Bug Fixes

* neovim client requests sometimes blocking indefinitely ([dec5a69](https://github.com/mikavilpas/tui-sandbox/commit/dec5a6922e61ca89d568f7dc53c833d597b2292c))

## [9.5.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v9.4.0...library-v9.5.0) (2025-02-23)


### Features

* report the cwd a runBlockingShellCommand was run in ([b1f26d7](https://github.com/mikavilpas/tui-sandbox/commit/b1f26d73b38b0e716833e2d894a31200d6c49e25))

## [9.4.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v9.3.0...library-v9.4.0) (2025-02-22)


### Features

* export MyStartNeovimServerArguments type to client applications ([174d0ab](https://github.com/mikavilpas/tui-sandbox/commit/174d0abc4c5d06fa40eb112923833e27e2c8d9b9))

## [9.3.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v9.2.1...library-v9.3.0) (2025-02-21)


### Features

* allow runBlockingShellCommand in relative directories ([#317](https://github.com/mikavilpas/tui-sandbox/issues/317)) ([c098672](https://github.com/mikavilpas/tui-sandbox/commit/c098672ba9f08a9236168102a406ebcb91cc8e42))

## [9.2.1](https://github.com/mikavilpas/tui-sandbox/compare/library-v9.2.0...library-v9.2.1) (2025-02-17)


### Bug Fixes

* terminal runBlockingShellCommand not waiting for assertions ([9468716](https://github.com/mikavilpas/tui-sandbox/commit/94687169e57a33a3b0b04552b50f6be11d5157d9))

## [9.2.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v9.1.10...library-v9.2.0) (2025-02-17)


### Features

* allow runBlockingShellCommand for terminal applications ([0ec2b7f](https://github.com/mikavilpas/tui-sandbox/commit/0ec2b7fa6e32e7ffec018c2de0ef6c7f3617bebe))


### Bug Fixes

* trying to get neovim messages in a terminal test ([a07176c](https://github.com/mikavilpas/tui-sandbox/commit/a07176c996f74efa65cc6a70a897e8d1f9f8a4e7))

## [9.1.10](https://github.com/mikavilpas/tui-sandbox/compare/library-v9.1.9...library-v9.1.10) (2025-02-17)


### Bug Fixes

* don't crash if neovim is not installed ([709140a](https://github.com/mikavilpas/tui-sandbox/commit/709140aadaa3943c38e8778fcb80bef8df0a2996))
* explicitly log startup errors part 2 ([f878916](https://github.com/mikavilpas/tui-sandbox/commit/f87891637505e0f160e566eba5d359e6c62bf7e4))

## [9.1.9](https://github.com/mikavilpas/tui-sandbox/compare/library-v9.1.8...library-v9.1.9) (2025-02-17)


### Bug Fixes

* explicitly log startup errors ([1c1ac35](https://github.com/mikavilpas/tui-sandbox/commit/1c1ac35a12e69ed6e3f2fc9f0bb30e5c6a284fa4))

## [9.1.8](https://github.com/mikavilpas/tui-sandbox/compare/library-v9.1.7...library-v9.1.8) (2025-02-17)


### Bug Fixes

* don't require neovim to be installed when starting ([d3b98a6](https://github.com/mikavilpas/tui-sandbox/commit/d3b98a658097e8a74f8ceb5ecba5b1c5767524f5))

## [9.1.7](https://github.com/mikavilpas/tui-sandbox/compare/library-v9.1.6...library-v9.1.7) (2025-02-17)


### Bug Fixes

* provide accurate error messages when startup fails ([3a5a955](https://github.com/mikavilpas/tui-sandbox/commit/3a5a955ae159b1f8f631ee176ddd4c4ce4a262a8))

## [9.1.6](https://github.com/mikavilpas/tui-sandbox/compare/library-v9.1.5...library-v9.1.6) (2025-02-16)


### Bug Fixes

* terminal starting in the blueprint directory ([570d192](https://github.com/mikavilpas/tui-sandbox/commit/570d1926d1474e92b56156129b4e998dcf5b573c))

## [9.1.5](https://github.com/mikavilpas/tui-sandbox/compare/library-v9.1.4...library-v9.1.5) (2025-02-15)


### Bug Fixes

* not being able to create a new test directory in a new project ([#292](https://github.com/mikavilpas/tui-sandbox/issues/292)) ([7cfadad](https://github.com/mikavilpas/tui-sandbox/commit/7cfadad4bc2a10fc3992d59db98a627fbd2ca3de))

## [9.1.4](https://github.com/mikavilpas/tui-sandbox/compare/library-v9.1.3...library-v9.1.4) (2025-02-15)


### Bug Fixes

* build an empty schema when trying to scan a nonexistent directory ([#290](https://github.com/mikavilpas/tui-sandbox/issues/290)) ([c04901f](https://github.com/mikavilpas/tui-sandbox/commit/c04901f66ed2fbe7b103ff46af59a15cec6d4df3))

## [9.1.3](https://github.com/mikavilpas/tui-sandbox/compare/library-v9.1.2...library-v9.1.3) (2025-02-15)


### Bug Fixes

* publish sourceMaps so errors errors can be traced easily ([#288](https://github.com/mikavilpas/tui-sandbox/issues/288)) ([a98ac36](https://github.com/mikavilpas/tui-sandbox/commit/a98ac36ef5d0b0f072552d3f7105abb5c6636be8))

## [9.1.2](https://github.com/mikavilpas/tui-sandbox/compare/library-v9.1.1...library-v9.1.2) (2025-02-15)


### Bug Fixes

* create cypress/support directory if it doesn't exist ([#286](https://github.com/mikavilpas/tui-sandbox/issues/286)) ([46a96b2](https://github.com/mikavilpas/tui-sandbox/commit/46a96b2df3b3495d6f074783de6fceec796b0537))

## [9.1.1](https://github.com/mikavilpas/tui-sandbox/compare/library-v9.1.0...library-v9.1.1) (2025-02-15)


### Bug Fixes

* don't needlessly require `MyTestDirectory.ts` to exist ([#284](https://github.com/mikavilpas/tui-sandbox/issues/284)) ([34a69ef](https://github.com/mikavilpas/tui-sandbox/commit/34a69ef4e67b8ee7d0d1da6b1b8baf7d3dbe367f))

## [9.1.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v9.0.1...library-v9.1.0) (2025-02-15)


### Features

* allow testing any terminal application, not just neovim ([#279](https://github.com/mikavilpas/tui-sandbox/issues/279)) ([e8e3654](https://github.com/mikavilpas/tui-sandbox/commit/e8e365419d80f6c93f36a9ff032299ce6dca0375))

## [9.0.1](https://github.com/mikavilpas/tui-sandbox/compare/library-v9.0.0...library-v9.0.1) (2025-01-24)


### Bug Fixes

* interlaced installDependencies output ([b255bcc](https://github.com/mikavilpas/tui-sandbox/commit/b255bcc24d3da7a2b55bac1b1c2473e3f7c5ea23))

## [9.0.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v8.0.2...library-v9.0.0) (2025-01-19)


### ⚠ BREAKING CHANGES

* simplify the schema for MyTestDirectory ([#251](https://github.com/mikavilpas/tui-sandbox/issues/251))

### Features

* simplify the schema for MyTestDirectory ([#251](https://github.com/mikavilpas/tui-sandbox/issues/251)) ([98f0e4f](https://github.com/mikavilpas/tui-sandbox/commit/98f0e4f9d3324a421ab6db3c81b50e6f578c0358))

## [8.0.2](https://github.com/mikavilpas/tui-sandbox/compare/library-v8.0.1...library-v8.0.2) (2025-01-18)


### Bug Fixes

* officially support cypress-14 ([#245](https://github.com/mikavilpas/tui-sandbox/issues/245)) ([b623e14](https://github.com/mikavilpas/tui-sandbox/commit/b623e1467ab3c10332b421582d9fd323244e7da5))

## [8.0.1](https://github.com/mikavilpas/tui-sandbox/compare/library-v8.0.0...library-v8.0.1) (2025-01-13)


### Bug Fixes

* relative import in cypress-support files ([#239](https://github.com/mikavilpas/tui-sandbox/issues/239)) ([cab59eb](https://github.com/mikavilpas/tui-sandbox/commit/cab59eb82e5b01b1ff190987ac6c315b37e29f25))

## [8.0.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v7.7.1...library-v8.0.0) (2025-01-13)


### ⚠ BREAKING CHANGES

* When a Neovim instance is started, tui-sandbox used to return the TestDirectory instance, which is the type-safe representation of the test directory's paths. The TestDirectory can now be found in a `.dir` property.

### Features

* make it more difficult to accidentally call unsupported cmds ([#237](https://github.com/mikavilpas/tui-sandbox/issues/237)) ([d5ca4c9](https://github.com/mikavilpas/tui-sandbox/commit/d5ca4c9c48172cf5cd0fc075fd185757508b96fe))


### Bug Fixes

* confusing error message when waiting for :messages to finish ([abc22c0](https://github.com/mikavilpas/tui-sandbox/commit/abc22c052f54a0d56fbab06ca75ee10a6f0b182f))

## [7.7.1](https://github.com/mikavilpas/tui-sandbox/compare/library-v7.7.0...library-v7.7.1) (2025-01-12)


### Bug Fixes

* warning timeouts about Neovim messages firing on success ([#231](https://github.com/mikavilpas/tui-sandbox/issues/231)) ([6b8f8af](https://github.com/mikavilpas/tui-sandbox/commit/6b8f8af56cbc201eda4988ec54a3256ac64e9ca5))

## [7.7.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v7.6.0...library-v7.7.0) (2025-01-12)


### Features

* create config-modifications directory if it doesn't exist ([1688f88](https://github.com/mikavilpas/tui-sandbox/commit/1688f88db821c73b499c1b0cb2f2ebe0fe221741))

## [7.6.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v7.5.6...library-v7.6.0) (2025-01-11)


### Features

* can run a prepare script before starting the tests ([#225](https://github.com/mikavilpas/tui-sandbox/issues/225)) ([53d1a32](https://github.com/mikavilpas/tui-sandbox/commit/53d1a32ff292f9a931a90fddceb5ec36a8dad84a))

## [7.5.6](https://github.com/mikavilpas/tui-sandbox/compare/library-v7.5.5...library-v7.5.6) (2025-01-09)


### Bug Fixes

* waiting forever for :messages to finish when neovim is stuck ([#218](https://github.com/mikavilpas/tui-sandbox/issues/218)) ([e8ef89b](https://github.com/mikavilpas/tui-sandbox/commit/e8ef89baddf36f468900ed7211bf7339e4f9042a))

## [7.5.5](https://github.com/mikavilpas/tui-sandbox/compare/library-v7.5.4...library-v7.5.5) (2025-01-01)


### Bug Fixes

* crash when using startupScriptModifications with `'` in the name ([bde5d06](https://github.com/mikavilpas/tui-sandbox/commit/bde5d06f37bc77c7276ac0db407640baeac87984))
* directory schema generation failing with unescaped chars ([bb9b89b](https://github.com/mikavilpas/tui-sandbox/commit/bb9b89b9f047cc4cd5f8a39018045d639a4dc3d2))

## [7.5.4](https://github.com/mikavilpas/tui-sandbox/compare/library-v7.5.3...library-v7.5.4) (2024-12-25)


### Bug Fixes

* remove debugger statement ([1c861a9](https://github.com/mikavilpas/tui-sandbox/commit/1c861a9f64a68f2d1776a4050d07ea4adf4fd293))

## [7.5.3](https://github.com/mikavilpas/tui-sandbox/compare/library-v7.5.2...library-v7.5.3) (2024-12-25)


### Bug Fixes

* not correctly failing tests ([2a6f737](https://github.com/mikavilpas/tui-sandbox/commit/2a6f737a5049f4f8adf8e322cc5e205b828e893a))

## [7.5.2](https://github.com/mikavilpas/tui-sandbox/compare/library-v7.5.1...library-v7.5.2) (2024-12-25)


### Bug Fixes

* not being able to throw error in Cypress.on("fail") handler ([5ec8596](https://github.com/mikavilpas/tui-sandbox/commit/5ec8596f4f13d0c3ad0bc684f66629311d5d057b))

## [7.5.1](https://github.com/mikavilpas/tui-sandbox/compare/library-v7.5.0...library-v7.5.1) (2024-12-25)


### Bug Fixes

* throw error on Cypress fail ([bbfd118](https://github.com/mikavilpas/tui-sandbox/commit/bbfd118ce1508facba8e59b0434b2bc9c67b3f45))

## [7.5.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v7.4.0...library-v7.5.0) (2024-12-24)


### Features

* when a test fails, show :messages output in the terminal ([1729dff](https://github.com/mikavilpas/tui-sandbox/commit/1729dff10b7f8c3b320621856df569a6873411d4))

## [7.4.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v7.3.0...library-v7.4.0) (2024-12-04)


### Features

* allow customizing the PORT for the test server ([#176](https://github.com/mikavilpas/tui-sandbox/issues/176)) ([a07a1ae](https://github.com/mikavilpas/tui-sandbox/commit/a07a1ae52d4ae67b323305891c3f9b2019f01bd4))

## [7.3.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v7.2.1...library-v7.3.0) (2024-11-30)


### Features

* can run a headless neovim ex-command before tests ([700d83c](https://github.com/mikavilpas/tui-sandbox/commit/700d83c6b19875e946b38ef382b9eb48e22cb5f6))

## [7.2.1](https://github.com/mikavilpas/tui-sandbox/compare/library-v7.2.0...library-v7.2.1) (2024-11-28)


### Bug Fixes

* annoying dev output when starting the server ([729d43d](https://github.com/mikavilpas/tui-sandbox/commit/729d43d5c773c3e856690ae5896fea56e138a4b9))

## [7.2.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v7.1.0...library-v7.2.0) (2024-11-24)


### Features

* add `cy.runExCommand()` to run Ex commands in Neovim ([#160](https://github.com/mikavilpas/tui-sandbox/issues/160)) ([1140f04](https://github.com/mikavilpas/tui-sandbox/commit/1140f04fcc86bd8bc90301a3505aef922c1a1f89))

## [7.1.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v7.0.1...library-v7.1.0) (2024-11-24)


### Features

* add `cy.runLuaCode()` for executing lua in the neovim instance ([#159](https://github.com/mikavilpas/tui-sandbox/issues/159)) ([04ac8eb](https://github.com/mikavilpas/tui-sandbox/commit/04ac8ebc0d95628da2ce601e361183b57804cb50))


### Bug Fixes

* remove black margins around the terminal ([ccc4ea3](https://github.com/mikavilpas/tui-sandbox/commit/ccc4ea30a5402e7c296eac9e242ba162b2e17952))

## [7.0.1](https://github.com/mikavilpas/tui-sandbox/compare/library-v7.0.0...library-v7.0.1) (2024-11-20)


### Bug Fixes

* abort test execution when shell commands fail by default ([#152](https://github.com/mikavilpas/tui-sandbox/issues/152)) ([cd8f97e](https://github.com/mikavilpas/tui-sandbox/commit/cd8f97ed2872328cc0c201d50400b4e5e81072cc))

## [7.0.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v6.1.0...library-v7.0.0) (2024-11-20)


### ⚠ BREAKING CHANGES

* it used to be the root of the test-environment, but this does not make much sense. Usually we want to operate within the unique test directory only.

### Features

* the default cwd for shell commands is the test directory ([#150](https://github.com/mikavilpas/tui-sandbox/issues/150)) ([9d8ec59](https://github.com/mikavilpas/tui-sandbox/commit/9d8ec59751bbbb831d188a26f9628b0f01bb65ed))

## [6.1.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v6.0.2...library-v6.1.0) (2024-11-19)


### Features

* neovim-client can run shell commands ([d5ae2b7](https://github.com/mikavilpas/tui-sandbox/commit/d5ae2b7be654f9e3d9b3c3e4788c292293f46bac))

## [6.0.2](https://github.com/mikavilpas/tui-sandbox/compare/library-v6.0.1...library-v6.0.2) (2024-11-18)


### Bug Fixes

* add prettier peer dependency to library package.json ([#143](https://github.com/mikavilpas/tui-sandbox/issues/143)) ([0f0bfff](https://github.com/mikavilpas/tui-sandbox/commit/0f0bfffc90d671acfe62a261b1c6f30bf1d4b36d))

## [6.0.1](https://github.com/mikavilpas/tui-sandbox/compare/library-v6.0.0...library-v6.0.1) (2024-11-17)


### Bug Fixes

* disable verbose cypress logging related to kbd&mouse input ([#141](https://github.com/mikavilpas/tui-sandbox/issues/141)) ([c170da2](https://github.com/mikavilpas/tui-sandbox/commit/c170da27053a292288cd915b02069e48b556caf1))

## [6.0.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v5.1.2...library-v6.0.0) (2024-11-17)


### ⚠ BREAKING CHANGES

* this changes the way that cypress support bindings are generated. Previously, you had to manually create a file in your cypress/support directory. Now, the file is automatically generated for you when you run `tui start`.

### Features

* automatically generate cypress support bindings on startup ([48cc416](https://github.com/mikavilpas/tui-sandbox/commit/48cc416dff628edbc850be4f31e7317c8a686217))

## [5.1.2](https://github.com/mikavilpas/tui-sandbox/compare/library-v5.1.1...library-v5.1.2) (2024-11-15)


### Bug Fixes

* startupScriptModifications were ignored entirely ([#133](https://github.com/mikavilpas/tui-sandbox/issues/133)) ([27d305a](https://github.com/mikavilpas/tui-sandbox/commit/27d305af63a9880a45900df241a8b6bf42185920))

## [5.1.1](https://github.com/mikavilpas/tui-sandbox/compare/library-v5.1.0...library-v5.1.1) (2024-11-15)


### Bug Fixes

* publish StartNeovimGenericArguments from types.ts ([#131](https://github.com/mikavilpas/tui-sandbox/issues/131)) ([d3ca31b](https://github.com/mikavilpas/tui-sandbox/commit/d3ca31bdd6eec9481840339209ec2fbc44a0f3b8))

## [5.1.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v5.0.0...library-v5.1.0) (2024-11-15)


### Features

* clean `testdirs/*` on startup ([#129](https://github.com/mikavilpas/tui-sandbox/issues/129)) ([65b3750](https://github.com/mikavilpas/tui-sandbox/commit/65b3750079118ac4dc70e05d49de02f729d6b5e1))

## [5.0.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v4.2.0...library-v5.0.0) (2024-11-14)


### ⚠ BREAKING CHANGES

* using the `test-setup.lua` file has been moved to `~/.config/nvim/init.lua` in favor of `init.lua`.

### Features

* Neovim supports the .config directory for user configuration ([#127](https://github.com/mikavilpas/tui-sandbox/issues/127)) ([d4cd7bc](https://github.com/mikavilpas/tui-sandbox/commit/d4cd7bce50e80c80ab7f1d6d786e069a173aa1d6))

## [4.2.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v4.1.0...library-v4.2.0) (2024-11-14)


### Features

* can pass environment variables to neovim from cypress tests ([#124](https://github.com/mikavilpas/tui-sandbox/issues/124)) ([1399c2e](https://github.com/mikavilpas/tui-sandbox/commit/1399c2eefd89fe7ac1fc7d17f469130a3ef7886b))

## [4.1.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v4.0.0...library-v4.1.0) (2024-11-12)


### Features

* add rgbify function to convert catppuccin colors to CSS colors ([#121](https://github.com/mikavilpas/tui-sandbox/issues/121)) ([64bc422](https://github.com/mikavilpas/tui-sandbox/commit/64bc42227e5784ecd326929e6f301124f1c0a712))

## [4.0.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v3.0.0...library-v4.0.0) (2024-11-12)


### ⚠ BREAKING CHANGES

* allow starting the server using `tui start` ([#118](https://github.com/mikavilpas/tui-sandbox/issues/118))

### Features

* allow starting the server using `tui start` ([#118](https://github.com/mikavilpas/tui-sandbox/issues/118)) ([7ac4e59](https://github.com/mikavilpas/tui-sandbox/commit/7ac4e59d5ad2fa5bf07a9fc132a92b96587ac227))

## [3.0.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v2.3.0...library-v3.0.0) (2024-11-08)


### ⚠ BREAKING CHANGES

* This change modifies the directory names in the MyTestDirectory file. To upgrade, run your tests once, and then commit the changes to that file. That's all.

### Features

* add `/` to the end of directory names to make it clear ([#114](https://github.com/mikavilpas/tui-sandbox/issues/114)) ([f40c912](https://github.com/mikavilpas/tui-sandbox/commit/f40c9129ad8ac5ec62bdf3276caead1606b2fedc))

## [2.3.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v2.2.0...library-v2.3.0) (2024-11-03)


### Features

* **wip:** allow access to neovim via a type safe socket connection ([#109](https://github.com/mikavilpas/tui-sandbox/issues/109)) ([1c4d919](https://github.com/mikavilpas/tui-sandbox/commit/1c4d9194ec8961bde0e8f84d500c27363c66a61b))

## [2.2.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v2.1.0...library-v2.2.0) (2024-11-03)


### Features

* check that neovim is available before starting the server ([#107](https://github.com/mikavilpas/tui-sandbox/issues/107)) ([bcc817f](https://github.com/mikavilpas/tui-sandbox/commit/bcc817fe25a9811cdd7b1832f6811fa4f92974bd))

## [2.1.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v2.0.2...library-v2.1.0) (2024-11-02)


### Features

* client connects to server using server-sent events ([e07765e](https://github.com/mikavilpas/tui-sandbox/commit/e07765e20dba6394538cf29b1b16463b62ba4b7a))

## [2.0.2](https://github.com/mikavilpas/tui-sandbox/compare/library-v2.0.1...library-v2.0.2) (2024-10-20)


### Bug Fixes

* zoomed in screen sizes could lose text ([#78](https://github.com/mikavilpas/tui-sandbox/issues/78)) ([4f3f659](https://github.com/mikavilpas/tui-sandbox/commit/4f3f659c404e9a93c8108f4359d049ddd573afd4))

## [2.0.1](https://github.com/mikavilpas/tui-sandbox/compare/library-v2.0.0...library-v2.0.1) (2024-10-02)


### Bug Fixes

* missing ws types ([#55](https://github.com/mikavilpas/tui-sandbox/issues/55)) ([f29863c](https://github.com/mikavilpas/tui-sandbox/commit/f29863cfe580c5418058d62aabb34eac509771ba))

## [2.0.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v1.3.0...library-v2.0.0) (2024-09-24)


### ⚠ BREAKING CHANGES

* add public client and server APIs ([#46](https://github.com/mikavilpas/tui-sandbox/issues/46))

### Features

* add public client and server APIs ([#46](https://github.com/mikavilpas/tui-sandbox/issues/46)) ([3f13f53](https://github.com/mikavilpas/tui-sandbox/commit/3f13f5386f31de9bb5bf6fc099e2e404261d31b0))

## [1.3.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v1.2.0...library-v1.3.0) (2024-09-23)


### Features

* add license (MIT) to library package ([#42](https://github.com/mikavilpas/tui-sandbox/issues/42)) ([8c72eb1](https://github.com/mikavilpas/tui-sandbox/commit/8c72eb13e17c5e6838220a5a16da0d44a6aba792))
* allow test dirs that have no contents ([#40](https://github.com/mikavilpas/tui-sandbox/issues/40)) ([863e9f0](https://github.com/mikavilpas/tui-sandbox/commit/863e9f0731b1565bf5f9afdb6834275598196f22))

## [1.2.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v1.1.0...library-v1.2.0) (2024-09-22)


### Features

* expose testEnvironmentPath in more detail ([#38](https://github.com/mikavilpas/tui-sandbox/issues/38)) ([53eedaa](https://github.com/mikavilpas/tui-sandbox/commit/53eedaaedba32924c57fe56a7bec6a6cc0140aa1))

## [1.1.0](https://github.com/mikavilpas/tui-sandbox/compare/library-v1.0.5...library-v1.1.0) (2024-09-22)


### Features

* log when building schema for test directory ([b8b0c7c](https://github.com/mikavilpas/tui-sandbox/commit/b8b0c7c1be0e0dacc9eb45c96308e706785e4a56))

## [1.0.5](https://github.com/mikavilpas/tui-sandbox/compare/library-v1.0.4...library-v1.0.5) (2024-09-22)


### Bug Fixes

* build errors ([0d7c07e](https://github.com/mikavilpas/tui-sandbox/commit/0d7c07eab5b683903026d266357e6a406212fb93))

## 1.0.4 (2024-09-22)


### Bug Fixes

* nerd font was not imported in the test environment ([4310530](https://github.com/mikavilpas/tui-sandbox/commit/431053069152baf030aa8cdc2c0f8f884f11e9c1))
* not being able to run tests inside the library package ([959da7d](https://github.com/mikavilpas/tui-sandbox/commit/959da7d48a71551edee0038fd99449fbe16747c2))
* not being able to start with a different neovim filename ([fd2c2e6](https://github.com/mikavilpas/tui-sandbox/commit/fd2c2e68d2dcbf3aed62d753312ea459da6e4668))
* unable to start without an existing directory schema ([2ab6862](https://github.com/mikavilpas/tui-sandbox/commit/2ab6862e5429c1e6e85e319296fb02506be1b4ae))


### Miscellaneous Chores

* fix release-please ([142bcff](https://github.com/mikavilpas/tui-sandbox/commit/142bcff65fbc42c69a9f8f2ee9fa725b4822fc66))
