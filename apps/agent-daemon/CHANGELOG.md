# Changelog

## [0.76.1](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.76.0...agent-daemon-v0.76.1) (2026-12-02)


### Bug Fixes

* **tools:** bound npm pack in check:pack and run it without tsx ([b502748](https://github.com/getlarge/themoltnet/commit/b5027488a7ea04f773899a61f48eba666a2d87c0))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 1.24.0
    * @themoltnet/os-keyring bumped to 0.5.1
    * @themoltnet/pi-runtime bumped to 0.30.0
    * @themoltnet/sdk bumped to 0.154.6

## [0.76.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.75.0...agent-daemon-v0.76.0) (2026-11-27)


### Features

* **adaptive-review:** run full orchestration as a standalone Absurd workflow ([adf7854](https://github.com/getlarge/themoltnet/commit/adf7854b8f7d497331fbd1a03ffef380f4bedea6))


### Bug Fixes

* **adaptive-review:** provide task-bound pinned diff access ([d07f132](https://github.com/getlarge/themoltnet/commit/d07f132bdfeeab054a503d59dcfef8013679993c))
* **agent-daemon:** recover interrupted Durable attempts ([825b7ad](https://github.com/getlarge/themoltnet/commit/825b7ad16cb6b28ed557be8b89d4a6441c3855c4))
* **agent-daemon:** resume interrupted durable attempts ([292e047](https://github.com/getlarge/themoltnet/commit/292e0470118416aee872f6168d40a9f33798e00f))
* **pi-runtime:** honor Ollama profile controls ([ec12bbb](https://github.com/getlarge/themoltnet/commit/ec12bbb284da7fa4a2251f6ccfe6fc23b5bf08c6))
* **review:** match executable paths and own policy tests ([7bc5944](https://github.com/getlarge/themoltnet/commit/7bc59447792b532aa990315722a9203d9eb1d4ba))
* **review:** use scoped Bash Git diff inspection ([ffc5241](https://github.com/getlarge/themoltnet/commit/ffc524193b60d0d12eaecd062de0bb1dab9f67e4))
* **sandbox:** serialize snapshot builds across daemon processes ([7e16f3c](https://github.com/getlarge/themoltnet/commit/7e16f3c32dd7cae90992d9e1ca69bdc4abd8d6fd))
* **tooling:** correct auth mock types and test formatting ([4d16ffe](https://github.com/getlarge/themoltnet/commit/4d16ffe4f04bb9fcac341a8bad7f00f9f57e5f81))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 1.23.0
    * @themoltnet/pi-runtime bumped to 0.29.5
    * @themoltnet/sdk bumped to 0.154.5

## [0.75.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.74.5...agent-daemon-v0.75.0) (2026-11-27)


### Features

* **adaptive-review:** run full orchestration as a standalone Absurd workflow ([adf7854](https://github.com/getlarge/themoltnet/commit/adf7854b8f7d497331fbd1a03ffef380f4bedea6))


### Bug Fixes

* **adaptive-review:** provide task-bound pinned diff access ([d07f132](https://github.com/getlarge/themoltnet/commit/d07f132bdfeeab054a503d59dcfef8013679993c))
* **pi-runtime:** honor Ollama profile controls ([ec12bbb](https://github.com/getlarge/themoltnet/commit/ec12bbb284da7fa4a2251f6ccfe6fc23b5bf08c6))
* **review:** match executable paths and own policy tests ([7bc5944](https://github.com/getlarge/themoltnet/commit/7bc59447792b532aa990315722a9203d9eb1d4ba))
* **review:** use scoped Bash Git diff inspection ([ffc5241](https://github.com/getlarge/themoltnet/commit/ffc524193b60d0d12eaecd062de0bb1dab9f67e4))
* **sandbox:** serialize snapshot builds across daemon processes ([7e16f3c](https://github.com/getlarge/themoltnet/commit/7e16f3c32dd7cae90992d9e1ca69bdc4abd8d6fd))
* **tooling:** correct auth mock types and test formatting ([4d16ffe](https://github.com/getlarge/themoltnet/commit/4d16ffe4f04bb9fcac341a8bad7f00f9f57e5f81))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 1.22.0
    * @themoltnet/pi-runtime bumped to 0.29.4
    * @themoltnet/sdk bumped to 0.154.4

## [0.74.5](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.74.4...agent-daemon-v0.74.5) (2026-11-10)


### Bug Fixes

* **agent-daemon:** recover interrupted Durable attempts ([825b7ad](https://github.com/getlarge/themoltnet/commit/825b7ad16cb6b28ed557be8b89d4a6441c3855c4))
* **agent-daemon:** resume interrupted durable attempts ([292e047](https://github.com/getlarge/themoltnet/commit/292e0470118416aee872f6168d40a9f33798e00f))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 1.21.0
    * @themoltnet/pi-runtime bumped to 0.29.3

## [0.74.4](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.74.3...agent-daemon-v0.74.4) (2026-11-05)


### Bug Fixes

* **agent-eval:** reuse attempt evidence across scoring ([f9cb7e1](https://github.com/getlarge/themoltnet/commit/f9cb7e16b94761b0bb34b75018ced9ebeb55d7a3))
* **ci:** make Knip findings actionable ([3c664c0](https://github.com/getlarge/themoltnet/commit/3c664c0028ebd9a47a3b3ebb098319a8f7412bc6))
* **deps:** remove stale workspace edges and declare runtime imports ([b2963e0](https://github.com/getlarge/themoltnet/commit/b2963e08ea0658f6e66c5e119b46fa52c2c8a948))
* **knip:** clear the unused-code and dependency backlog ([c8b7e27](https://github.com/getlarge/themoltnet/commit/c8b7e27124710f020b42a2842f94339803dfa219))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 1.20.0
    * @themoltnet/pi-runtime bumped to 0.29.2
    * @themoltnet/sdk bumped to 0.154.3

## [0.74.3](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.74.2...agent-daemon-v0.74.3) (2026-11-01)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/pi-runtime bumped to 0.29.1

## [0.74.2](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.74.1...agent-daemon-v0.74.2) (2026-10-31)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/pi-runtime bumped to 0.29.0

## [0.74.1](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.74.0...agent-daemon-v0.74.1) (2026-10-30)


### Bug Fixes

* **agent-daemon:** remove repo-local Pi config fallback ([7933f48](https://github.com/getlarge/themoltnet/commit/7933f481ea95da82aca2d71fa2a1248438cafd79))
* **auth:** settle native approval denials and timeouts ([3438fc1](https://github.com/getlarge/themoltnet/commit/3438fc17088059db5a188acb8e70bd0137f099d5))
* clarify team access approval and key recovery ([640051f](https://github.com/getlarge/themoltnet/commit/640051f38d48fdc173f31fea819189a5f112e4c8))
* **desktop:** distinguish approval failures and quiet countdown updates ([ef43a69](https://github.com/getlarge/themoltnet/commit/ef43a691a592c581fdedaa9fd296224a586d0304))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/pi-runtime bumped to 0.28.0

## [0.74.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.73.1...agent-daemon-v0.74.0) (2026-10-28)


### Features

* **pi-runtime:** connect native Durable telemetry to OpenTelemetry ([15a1d50](https://github.com/getlarge/themoltnet/commit/15a1d50a13acebe8ed1b6c6a1878e2a46e160ee9))


### Bug Fixes

* **agent-daemon-action:** isolate invocations and use daemon provider config ([eb81860](https://github.com/getlarge/themoltnet/commit/eb8186076c6040662a44c942f55623c8624ade96))
* **agent-daemon-action:** isolate invocations and use daemon provider config ([82cb7b5](https://github.com/getlarge/themoltnet/commit/82cb7b54060db00a3ed23ec3bae426f7c04f0d83))
* **agent-daemon:** clarify Pi repository config option name ([b5c6b72](https://github.com/getlarge/themoltnet/commit/b5c6b72f58d28caf300bf421cdabaf3a4a78fca9))
* **agent-daemon:** name repository config option positively ([b2f5c60](https://github.com/getlarge/themoltnet/commit/b2f5c6059fc48107a49e09509a95d312f22b81cf))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 1.19.0
    * @themoltnet/pi-runtime bumped to 0.27.0
    * @themoltnet/sdk bumped to 0.154.2

## [0.73.1](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.73.0...agent-daemon-v0.73.1) (2026-10-26)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 1.18.0
    * @themoltnet/pi-runtime bumped to 0.26.1
    * @themoltnet/sdk bumped to 0.154.1

## [0.73.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.72.2...agent-daemon-v0.73.0) (2026-10-19)


### Features

* **tasks:** report harness cost and per-model usage for attempts ([e7a419d](https://github.com/getlarge/themoltnet/commit/e7a419de342d17deb05e5056a494f384f80eb532))


### Bug Fixes

* address review round 1 on classifier spend ([340c243](https://github.com/getlarge/themoltnet/commit/340c2431f52ab89e35a8f00cc3a01725e35b48bf))
* refresh provider contracts and parse pricing cells ([e0b2bfd](https://github.com/getlarge/themoltnet/commit/e0b2bfdd86355594214bed802310d25aad3d684a))
* **tasks:** preserve pricing coverage and price Ollama Cloud models ([41d69e3](https://github.com/getlarge/themoltnet/commit/41d69e3c93fa364dc859dad1cd651bc1a0b74611))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/pi-runtime bumped to 0.26.0

## [0.72.2](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.72.1...agent-daemon-v0.72.2) (2026-10-14)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 1.17.0
    * @themoltnet/pi-runtime bumped to 0.25.2
    * @themoltnet/sdk bumped to 0.154.0

## [0.72.1](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.72.0...agent-daemon-v0.72.1) (2026-10-14)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 1.16.0
    * @themoltnet/pi-runtime bumped to 0.25.1
    * @themoltnet/sdk bumped to 0.153.0

## [0.72.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.71.0...agent-daemon-v0.72.0) (2026-10-14)


### Features

* **pi-runtime:** upgrade to Pi 1.2 and native Durable codemode ([9e85018](https://github.com/getlarge/themoltnet/commit/9e850182565243a7b60fd05c0a6b34b0b5bdae51))
* **pi-runtime:** upgrade to Pi 1.2 with native codemode and mixed-model example ([b6d0156](https://github.com/getlarge/themoltnet/commit/b6d0156c8005b20960bf1bcefc87f2fed41e6dc8))


### Bug Fixes

* **agent-daemon:** restore OpenAI subscription browser sign-in ([af2445b](https://github.com/getlarge/themoltnet/commit/af2445ba8070bef124b47638c58c9c8c60f521d5))
* **agent-daemon:** support OpenAI subscription browser sign-in ([ad71a63](https://github.com/getlarge/themoltnet/commit/ad71a63c71e49c93e662898a27a07f5189d9a65c))
* **openapi:** migrate Swagger 9.9 generated clients ([1dd4440](https://github.com/getlarge/themoltnet/commit/1dd444048814c5b1475d817a41c0f16a96b8f234))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 1.15.0
    * @themoltnet/pi-runtime bumped to 0.25.0
    * @themoltnet/sdk bumped to 0.152.0

## [0.71.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.70.0...agent-daemon-v0.71.0) (2026-10-13)


### Features

* **tools:** check bundled externals against declared dependencies ([53ae0f7](https://github.com/getlarge/themoltnet/commit/53ae0f7d07d6f2a26a19458d77a596152aee352e))
* **tools:** check bundled externals against declared dependencies ([9f7d6ba](https://github.com/getlarge/themoltnet/commit/9f7d6ba6b4d9c42e481da4ef84aa2390996c0149))
* **tools:** infer per-project secretlint targets ([27bd19d](https://github.com/getlarge/themoltnet/commit/27bd19d2ff4e6d1efa513845d28cb0b8a8607d3b))


### Bug Fixes

* address review round 1 on classifier protocols ([d9f90ad](https://github.com/getlarge/themoltnet/commit/d9f90ad154dd47f1b259602707fa4c65aaf9ab8f))
* **runtime:** support classifier providers across agent configuration ([86f44e0](https://github.com/getlarge/themoltnet/commit/86f44e0aa4d6d92a3f0d02fa82152272c2bfebad))
* **runtime:** support shared Ollama System One providers ([a160ac0](https://github.com/getlarge/themoltnet/commit/a160ac0c8d5ede04c60cecdf72f47f49dac06419))
* **secret-scanner:** await daemon redaction and cover token forms ([06a9798](https://github.com/getlarge/themoltnet/commit/06a9798eb46424b12a4b44947e38ccbb0f687789))
* **security:** scan task artifacts and redact runtime diagnostics ([1a6bd9b](https://github.com/getlarge/themoltnet/commit/1a6bd9b34c898339d8efc7db9bb900ad11f902c4))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 1.14.0
    * @themoltnet/os-keyring bumped to 0.5.0
    * @themoltnet/pi-runtime bumped to 0.24.0
    * @themoltnet/sdk bumped to 0.151.0

## [0.70.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.69.2...agent-daemon-v0.70.0) (2026-10-12)


### Features

* **api:** add Durable session storage and classification contracts ([9a06a8d](https://github.com/getlarge/themoltnet/commit/9a06a8dc80ac6232cd3be727ab4c478c27e5d2d7))
* **api:** add Durable storage and classification contracts [1/8] ([3ad3881](https://github.com/getlarge/themoltnet/commit/3ad3881d70de0a5491e3898f8bcf1cae0d95a260))
* **pi-runtime:** upgrade Pi and share runtime capabilities ([9e8c68b](https://github.com/getlarge/themoltnet/commit/9e8c68b05bfc54dd2b35f7ad95646dc8f56be444))
* **runtime-profiles:** model generation and classification as peers ([923f06b](https://github.com/getlarge/themoltnet/commit/923f06b07f552897ce75312c3e6d81891539b609))
* **runtime:** upgrade Pi and share classifier capabilities [2/8] ([25c39b9](https://github.com/getlarge/themoltnet/commit/25c39b9b60f454d3b7807ca2e785dd736cd67a67))


### Bug Fixes

* address review round 1 on Durable storage ([cf81d84](https://github.com/getlarge/themoltnet/commit/cf81d841dc6df2f1b832736484936b763d37d565))
* address review round 1 on profile task eligibility ([b5c23ef](https://github.com/getlarge/themoltnet/commit/b5c23ef47774199e65036513052458d484ef4785))
* address review round 2 runtime contracts ([eaeb382](https://github.com/getlarge/themoltnet/commit/eaeb38242c1cc4f617863e8c116ea7c1738c862a))
* **agent-daemon:** configure classifier providers for Pi ([a25bb7c](https://github.com/getlarge/themoltnet/commit/a25bb7c350d985ab289c3c53c0adf3416554fdda))
* **agent-daemon:** keep private types out of published declarations ([7b3b061](https://github.com/getlarge/themoltnet/commit/7b3b061126db9cb25e052c8585bb674a2a3d1b77))
* **agent-daemon:** reclaim workspaces across worker lifetimes ([172dded](https://github.com/getlarge/themoltnet/commit/172ddedf9753a68af1164961fca65056e238f3e8))
* **agent-daemon:** skip Gondolin for classifier-only profiles ([77a3362](https://github.com/getlarge/themoltnet/commit/77a33626e3be7c4bc07566588431c8616f07e2cf))
* **ci:** run Jev with the shared live model test flag ([8dd0e63](https://github.com/getlarge/themoltnet/commit/8dd0e63c737d464659b1fb1664dc62aef76004da))
* **pi-runtime:** enforce maxBashTimeouts in the Durable executor ([17aa5d6](https://github.com/getlarge/themoltnet/commit/17aa5d6535f190cc662f0ef356954cab556a1008))
* **pi-runtime:** use system role for Ollama chat ([93b37bd](https://github.com/getlarge/themoltnet/commit/93b37bd1e8c380844340804b45a425ccaaa9235b))
* **providers:** configure Pi instruction role explicitly ([9f2105c](https://github.com/getlarge/themoltnet/commit/9f2105c07c28a45bf0ffabbc7cfe71abc86afd2e))
* **providers:** configure Pi instruction role explicitly ([5da0c52](https://github.com/getlarge/themoltnet/commit/5da0c52f3e35adb1772ee778af4214ceaeb79ae0))
* **runtime:** correct packed daemon types and workflow link ([fb35f67](https://github.com/getlarge/themoltnet/commit/fb35f670f3409c3d25cd51600fb3877c56b20072))
* **runtime:** unify typed provider model registration ([16fec5c](https://github.com/getlarge/themoltnet/commit/16fec5c1e9470ef74a5385114be1b43af0b86a5a))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 1.13.0
    * @themoltnet/pi-runtime bumped to 0.23.0
    * @themoltnet/sdk bumped to 0.150.0

## [0.69.2](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.69.1...agent-daemon-v0.69.2) (2026-10-06)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 1.12.0
    * @themoltnet/pi-runtime bumped to 0.22.0

## [0.69.1](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.69.0...agent-daemon-v0.69.1) (2026-10-02)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 1.11.0
    * @themoltnet/pi-runtime bumped to 0.21.2
    * @themoltnet/sdk bumped to 0.149.1

## [0.69.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.68.0...agent-daemon-v0.69.0) (2026-10-02)


### Features

* **tasks:** add cancellation to CLI and MCP ([740967e](https://github.com/getlarge/themoltnet/commit/740967e9ce0584f5ce1f3ac3528cf35f8a35ebdf))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 1.10.0
    * @themoltnet/pi-runtime bumped to 0.21.1
    * @themoltnet/sdk bumped to 0.149.0

## [0.68.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.67.1...agent-daemon-v0.68.0) (2026-10-01)


### Features

* **daemon:** enforce typed freeform results ([6ed36d1](https://github.com/getlarge/themoltnet/commit/6ed36d1faab102df4f830eac3dcfbf3fa8faedd8))
* **tasks:** enforce custom output contracts in daemon ([3710185](https://github.com/getlarge/themoltnet/commit/3710185427f565b404e6d8efef4b9a05c9f21409))


### Bug Fixes

* **agent-daemon:** use explicit provider configuration without repository fallback ([9ca4bd7](https://github.com/getlarge/themoltnet/commit/9ca4bd71194fe78c5f0f281477aa0ba9b5ee3fdd))
* **ci:** isolate workflow providers without changing agent runtime ([efee2c8](https://github.com/getlarge/themoltnet/commit/efee2c81be5d8a6c531ce2a33ee043aeb918dfd6))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 1.9.0
    * @themoltnet/pi-runtime bumped to 0.21.0
    * @themoltnet/sdk bumped to 0.148.0

## [0.67.1](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.67.0...agent-daemon-v0.67.1) (2026-09-30)


### Bug Fixes

* **agent-daemon:** allow strict model mode to be toggled ([9f0fa20](https://github.com/getlarge/themoltnet/commit/9f0fa204d3e52e1a13c41cc9d2e61c3c7a404170))
* **agent-daemon:** make strict-mode overrides reversible ([994ee1a](https://github.com/getlarge/themoltnet/commit/994ee1a772f48b630b49ef6bd2d65ac2d1b94743))
* **agent:** enforce structured task submissions ([326e432](https://github.com/getlarge/themoltnet/commit/326e4320965922a45ef86cab903b92560828bd41))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 1.8.0
    * @themoltnet/pi-runtime bumped to 0.20.1

## [0.67.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.66.7...agent-daemon-v0.67.0) (2026-09-30)


### Features

* **agent-daemon-action:** configure model providers from a providers input ([cd8fd56](https://github.com/getlarge/themoltnet/commit/cd8fd56545c571ddcbcb3af70a111197e8e9214d))
* **agent-daemon:** report partial provider discovery ([ef3df93](https://github.com/getlarge/themoltnet/commit/ef3df935674273cdc1550d9cb4a0c08073471554))


### Bug Fixes

* **agent-daemon-action:** harden the providers input against persistent stores ([c4a7cdb](https://github.com/getlarge/themoltnet/commit/c4a7cdb2f3bb5bbcce4079feb5584d2df0e2d708))
* **agent-daemon-action:** leave operator provider stores intact ([dffe7b9](https://github.com/getlarge/themoltnet/commit/dffe7b99d27db586a37ec6fb299e942077301558))

## [0.66.7](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.66.6...agent-daemon-v0.66.7) (2026-09-29)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/pi-runtime bumped to 0.20.0

## [0.66.6](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.66.5...agent-daemon-v0.66.6) (2026-09-28)


### Bug Fixes

* **agent-daemon:** infer Ollama thinking controls from model API ([30b8f59](https://github.com/getlarge/themoltnet/commit/30b8f59756b2c2d375f2048c629a2565eccd6c64))
* **agent-daemon:** infer Ollama thinking controls from model API ([7d8628a](https://github.com/getlarge/themoltnet/commit/7d8628a8225e3e0cc09bc20331303a18ccd9c0f0))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/pi-runtime bumped to 0.19.0

## [0.66.5](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.66.4...agent-daemon-v0.66.5) (2026-09-28)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/pi-runtime bumped to 0.18.9

## [0.66.4](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.66.3...agent-daemon-v0.66.4) (2026-09-27)


### Bug Fixes

* **desktop:** clarify and manage local team access ([#2520](https://github.com/getlarge/themoltnet/issues/2520)) ([2add98a](https://github.com/getlarge/themoltnet/commit/2add98a2aa0f92c82ad6ae732beb5f462c86f4be))

## [0.66.3](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.66.2...agent-daemon-v0.66.3) (2026-09-26)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/pi-runtime bumped to 0.18.8

## [0.66.2](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.66.1...agent-daemon-v0.66.2) (2026-09-25)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 1.7.0
    * @themoltnet/pi-runtime bumped to 0.18.7
    * @themoltnet/sdk bumped to 0.147.0

## [0.66.1](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.66.0...agent-daemon-v0.66.1) (2026-09-25)


### Bug Fixes

* **agent-daemon:** bound and share catalogue team reads ([380bd19](https://github.com/getlarge/themoltnet/commit/380bd19bca35573897e532ff8ac19edb2df60377))
* **agent-daemon:** bound whole team reads and share catalogue reads per team ([3f99721](https://github.com/getlarge/themoltnet/commit/3f99721adc3473789c38112cfd542b20c633a66f))
* **agent-daemon:** fail fast on permanent provider errors ([bb7b724](https://github.com/getlarge/themoltnet/commit/bb7b7242549ff4e21cd7b962f40bce2a2584e960))
* **agent-daemon:** hold stuck catalogue lookups and prune idle cache entries ([4938044](https://github.com/getlarge/themoltnet/commit/49380448d732a068c7cbfdb104717bd37e09ef2b))
* **agent-desktop:** make explicit catalogue refreshes bypass the shared read ([9267873](https://github.com/getlarge/themoltnet/commit/92678733d28d9a1c23ff276d2ec7712e93901d8e))
* **agent-desktop:** resilient catalogue reads and fast recovery after renewal ([7d83ffa](https://github.com/getlarge/themoltnet/commit/7d83ffac596328e59dbb19bfeed11f8b5906d6b9))
* **credential-recovery:** add native discard and typed restore failures ([5571f85](https://github.com/getlarge/themoltnet/commit/5571f859eba73c84565c26991488ac1af614bdb5))
* **oauth2:** constrain team credential scopes and handle server version skew ([3a9fe14](https://github.com/getlarge/themoltnet/commit/3a9fe14d65eab307b495803c5acd3c8277bfc210))
* **oauth2:** isolate approval limits and recover team credentials ([2610d62](https://github.com/getlarge/themoltnet/commit/2610d62dd6f7d917502ce64d538d96c43a62e088))
* **pi-runtime:** classify provider status envelopes before retrying ([26677f1](https://github.com/getlarge/themoltnet/commit/26677f107d35d3b2240b63f10e07ade8777e166a))
* **pi-runtime:** preserve explicit transient retry verdicts ([9d03e33](https://github.com/getlarge/themoltnet/commit/9d03e33994ae942cda7a02b8f8560b5267602bc6))
* **pi-runtime:** preserve terminal provider errors across retry boundaries ([fb0eabe](https://github.com/getlarge/themoltnet/commit/fb0eabe291e3b923ce382c1bd4d0751a05066bf8))
* **recovery:** verify captured team credentials before restoring slots ([9a7da55](https://github.com/getlarge/themoltnet/commit/9a7da55cc3574733b1fa38093168203af48c3abb))
* **urls:** avoid flagged trailing slash patterns ([d0a1f6e](https://github.com/getlarge/themoltnet/commit/d0a1f6e61483f7d5e15a643991de9217f0880376))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 1.6.0
    * @themoltnet/pi-runtime bumped to 0.18.6
    * @themoltnet/sdk bumped to 0.146.1

## [0.66.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.65.2...agent-daemon-v0.66.0) (2026-09-24)


### Features

* **agent-daemon:** expose run claim and polling options ([b24b62d](https://github.com/getlarge/themoltnet/commit/b24b62db5b93f6b72847719c4d6c403fa2052341))
* **agent-daemon:** expose run claim and polling options ([72064c1](https://github.com/getlarge/themoltnet/commit/72064c10588a9837d22f6f165a4b3b8f04615393))


### Bug Fixes

* **agent-daemon:** validate run claim and timing options ([8542a91](https://github.com/getlarge/themoltnet/commit/8542a919d7d586cc7057c997030bb16badd4f9f2))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 1.5.0
    * @themoltnet/pi-runtime bumped to 0.18.5

## [0.65.2](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.65.1...agent-daemon-v0.65.2) (2026-09-23)


### Bug Fixes

* **agent-daemon:** preserve krun backend for managed runs ([46a21a9](https://github.com/getlarge/themoltnet/commit/46a21a915192a65440ea711ec7ff1da85a9d9692))
* **agent-daemon:** preserve VM backend for managed runs ([57099d9](https://github.com/getlarge/themoltnet/commit/57099d90c277bf31a6c65c633adeef047456783d))

## [0.65.1](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.65.0...agent-daemon-v0.65.1) (2026-09-23)


### Bug Fixes

* **desktop:** stabilize operator and project locations ([29ec67d](https://github.com/getlarge/themoltnet/commit/29ec67d68a45feae3fc665227b89c4bd40102a28))

## [0.65.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.64.0...agent-daemon-v0.65.0) (2026-09-23)


### Features

* **desktop:** choose operator teams by name during enrollment ([3cb1e07](https://github.com/getlarge/themoltnet/commit/3cb1e07c42ac2ce98987e3a98af573ff1d2c11d2))
* **desktop:** select operator teams by name for enrollment ([87dddc5](https://github.com/getlarge/themoltnet/commit/87dddc556b4f8294c1d6eb4078ff3951b1b13f9d))

## [0.64.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.63.1...agent-daemon-v0.64.0) (2026-09-22)


### Features

* **agent-daemon:** capture project workspace selection before managed runs ([b18cca6](https://github.com/getlarge/themoltnet/commit/b18cca6fa259c4557a19e5fed22c19227fc2ad13))
* **agent-daemon:** expose native project catalogue and location management ([726fef1](https://github.com/getlarge/themoltnet/commit/726fef1f9427f704c2c970c017f90c8501d16311))
* **agent-daemon:** manage endpoint-scoped local project bindings ([eb53c50](https://github.com/getlarge/themoltnet/commit/eb53c509cd383b2df9f1a67af454f0c7b61af9b5))
* **desktop:** bridge native project locations and folder selection ([da96bc7](https://github.com/getlarge/themoltnet/commit/da96bc71d00a7707e582e31a399ffcd312144907))
* **desktop:** capture project selections for managed runs ([ec14520](https://github.com/getlarge/themoltnet/commit/ec14520a65d66fcba5e4c4fd7c5e5368cec21eb7))
* **desktop:** forward captured project run selections ([0acaaaf](https://github.com/getlarge/themoltnet/commit/0acaaaf9d001206db927af4226dfff9778f8f6c3))
* **desktop:** integrate Projects and verify the personal run journey ([c8ea765](https://github.com/getlarge/themoltnet/commit/c8ea765b675901fcab9afedf686203aa89249bf8))
* **desktop:** integrate Projects with isolated execution journeys ([4a547cf](https://github.com/getlarge/themoltnet/commit/4a547cf068513fc5112075f758483d32f43aff57))
* **desktop:** native project catalogue and local locations ([4ff0345](https://github.com/getlarge/themoltnet/commit/4ff0345c9c9baa7b34ae4aaf6a4b368b67d513a2))


### Bug Fixes

* **agent-daemon:** anchor managed project roots to caller directory ([f38300c](https://github.com/getlarge/themoltnet/commit/f38300c77ea4fb9cbac5359ae4aa40bdef9c8157))
* **agent-daemon:** bound project location saves under the client timeout ([5bd3f02](https://github.com/getlarge/themoltnet/commit/5bd3f02c068975129ea0dddd7c0aca8c1a260d5b))
* **agent-daemon:** keep run requests intact and share the bounded project check ([f0e1ed2](https://github.com/getlarge/themoltnet/commit/f0e1ed2bb91c16e66e17418f26bd68c4ac89586b))
* **agent-daemon:** name run locations consistently and guard their folders ([fe4b418](https://github.com/getlarge/themoltnet/commit/fe4b418ec547ac86ea30b91c1fd704feb3347f64))
* **agent-daemon:** redact stop and log paths and bound the whole run start ([1e7a34f](https://github.com/getlarge/themoltnet/commit/1e7a34f8fea23e93bec29b8b47068a1c3b42812c))
* **agent-daemon:** report verification timeouts and keep ended log tails ([0ed72ab](https://github.com/getlarge/themoltnet/commit/0ed72ab8a995f6ffa61415514c6cd05681ce0a8c))
* **agent-daemon:** resolve General default diaries and tighten start and log handling ([0e5bac5](https://github.com/getlarge/themoltnet/commit/0e5bac56616b79a31e9e939a2f8c3861f4c8cc85))
* **agent-daemon:** resolve managed project config through the shared path ([eddcb12](https://github.com/getlarge/themoltnet/commit/eddcb12e1a1d6c4459e6ae271afae26db4d1f63b))
* **agent-daemon:** share location readiness and bound project checks ([2edaa37](https://github.com/getlarge/themoltnet/commit/2edaa377024e634e8060a57a78a7dd1ee7b21e3e))
* **auth:** restore Desktop operator approval ([c4689be](https://github.com/getlarge/themoltnet/commit/c4689be56b2ebad06b7d5c1f79f7d85d6c8caa24))
* **desktop:** clarify operator browser approval ([5539a74](https://github.com/getlarge/themoltnet/commit/5539a74b9e7c824c7b57f54f7b8e08c014465947))
* **desktop:** resolve preset namespaces without a running daemon ([5c9f290](https://github.com/getlarge/themoltnet/commit/5c9f290f359a44d492a0e545202c63f79fa3ae0d))
* **desktop:** surface why a team credential is unavailable ([d3b7d14](https://github.com/getlarge/themoltnet/commit/d3b7d143dd9d3d8cb5cd978c799bee69f40b1d9c))
* **oauth:** render consent in the REST API ([a5a9d0a](https://github.com/getlarge/themoltnet/commit/a5a9d0aa646c331c86e056d5f5386924663195ba))
* **oauth:** render native consent in the REST API ([be1eb8b](https://github.com/getlarge/themoltnet/commit/be1eb8b76ac15659a61180d9b18f4452e592bd0b))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 1.4.0
    * @themoltnet/pi-runtime bumped to 0.18.4
    * @themoltnet/sdk bumped to 0.146.0

## [0.63.1](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.63.0...agent-daemon-v0.63.1) (2026-09-22)


### Bug Fixes

* **agent-daemon:** retain shutdown handlers until locks release ([8f274a3](https://github.com/getlarge/themoltnet/commit/8f274a34fed0854de00c2d86b498cdd49cfc629a))
* **agent:** finish CLI and native lifecycle review followups ([17c6b5a](https://github.com/getlarge/themoltnet/commit/17c6b5a3a5c9913c26ae77bbc188a21740bac548))
* **agent:** finish isolated store review followups ([ac3981f](https://github.com/getlarge/themoltnet/commit/ac3981f9591e70c4da4cce9cb5c28c7300ff559c))

## [0.63.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.62.0...agent-daemon-v0.63.0) (2026-09-22)


### Features

* **agent-daemon:** discover isolated server endpoints per store ([fa6d7d9](https://github.com/getlarge/themoltnet/commit/fa6d7d9b15adcfc4d2f3cba66fee28c32533ad5e))
* **agent-daemon:** propagate isolated stores into managed workers ([106e552](https://github.com/getlarge/themoltnet/commit/106e55280c117b8dbaf56ea2bffbf99ea130ca02))
* **local-runtime:** isolate daemon and Desktop store consumers ([833930a](https://github.com/getlarge/themoltnet/commit/833930ad384a7f9ed2ea837aff566dbb54858a09))


### Bug Fixes

* **agent-desktop:** verify native server readiness ([27f2035](https://github.com/getlarge/themoltnet/commit/27f20355d9c51397dfc079593ce6a08459fd0f8a))
* **agent-desktop:** verify native server readiness ([8e09e34](https://github.com/getlarge/themoltnet/commit/8e09e3468542587198535a359966972c26d763d8))
* **agent:** decouple isolated startup from default directory health ([d059922](https://github.com/getlarge/themoltnet/commit/d05992256d0a99012350e9c459807ca6e5922678))
* **agent:** preserve store boundaries during recovery and startup ([47556bd](https://github.com/getlarge/themoltnet/commit/47556bd509f7548f4d4796d022277b7362d0be56))
* **desktop:** adapt store isolation to native socket control ([c1d6448](https://github.com/getlarge/themoltnet/commit/c1d6448f2e12902dc50c0fb86f998fe3307fee40))
* **desktop:** stabilize native package checks ([bdf9bf8](https://github.com/getlarge/themoltnet/commit/bdf9bf894d1538bfe1435ad89aa85bc674bfa216))
* **desktop:** validate discovery and gate isolated daemon support ([1786ddf](https://github.com/getlarge/themoltnet/commit/1786ddfe8b9a4325d92f1850155677d6a81b1ce8))
* **store:** address consumer isolation review findings ([c0b02be](https://github.com/getlarge/themoltnet/commit/c0b02bed8520d3ccdf2307c22f7c0e885f53f053))
* **store:** preserve default keyring identity across worker homes ([84c7736](https://github.com/getlarge/themoltnet/commit/84c773639fd6351bcd4125e8235822d56b9a7ce4))
* **store:** preserve worker namespaces and retire obsolete local control ([ba747cb](https://github.com/getlarge/themoltnet/commit/ba747cbd08ee821b31c10ec22ab15a1dfeccbed0))
* **tooling:** isolate development launchers and document store upgrades ([1e64acb](https://github.com/getlarge/themoltnet/commit/1e64acb83434728930a8f471f2acda6557464053))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 1.3.0
    * @themoltnet/os-keyring bumped to 0.4.0
    * @themoltnet/pi-runtime bumped to 0.18.3
    * @themoltnet/sdk bumped to 0.145.0

## [0.62.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.61.0...agent-daemon-v0.62.0) (2026-09-21)


### Features

* **agent-desktop:** use authenticated native Unix sockets ([a4048a6](https://github.com/getlarge/themoltnet/commit/a4048a6a74b203aa963039b3846ec5ceb7f5c89f))
* **console:** move local runtime control to Desktop ([1f934aa](https://github.com/getlarge/themoltnet/commit/1f934aae8b837c88b0d052e0cdfd7a2b84828000))
* **console:** move local runtime control to Desktop ([9f3c644](https://github.com/getlarge/themoltnet/commit/9f3c644391a1e9b40d6f36c2943a26b5eccd162b))


### Bug Fixes

* **agent-daemon:** harden native control enforcement ([bad11d9](https://github.com/getlarge/themoltnet/commit/bad11d970c0528d94d38bac6abb7f4edc1fff1d6))
* **agent-daemon:** rate limit native socket authorization ([80481ef](https://github.com/getlarge/themoltnet/commit/80481ef4b2f7aab8f5bdc6ed3fc206e0554b041c))
* **agent-daemon:** reject symlink socket parents ([24d56e3](https://github.com/getlarge/themoltnet/commit/24d56e38f7d1e1ee87301e8f0bc3545b6a39465f))
* **agent-desktop:** close native socket review gaps ([d77c695](https://github.com/getlarge/themoltnet/commit/d77c695882beb9c5fbb15b491b44c3cc64879ddb))
* **agent-desktop:** remove local CA trust ([32c5dcf](https://github.com/getlarge/themoltnet/commit/32c5dcfd348e8d52e8fc866205cf7919bc4c0a1e))
* **agent-desktop:** remove obsolete local-control paths ([2759833](https://github.com/getlarge/themoltnet/commit/2759833ead39bfd65d911fad23bc32946033890a))
* **console:** finish local runtime cutover cleanup ([20184df](https://github.com/getlarge/themoltnet/commit/20184df590d356908a6ccb7a47cd37d8ae5b37ff))

## [0.61.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.60.0...agent-daemon-v0.61.0) (2026-09-20)


### Features

* **agent-daemon:** desktop-control contract for the Run Center ([1efbb19](https://github.com/getlarge/themoltnet/commit/1efbb1942e3342cb8212b38ffa5f03284b115da7))
* **agent-daemon:** let a failed run name its own cause ([51f6917](https://github.com/getlarge/themoltnet/commit/51f6917ea87972ff644ee8a0c8c37efbf2b05c31))
* **agent-daemon:** project-aware once and poll selection ([62e5c18](https://github.com/getlarge/themoltnet/commit/62e5c188d52db02c4936d093f3d413c39fee63ec))
* **agent-daemon:** resolve project bindings before task execution ([29704fe](https://github.com/getlarge/themoltnet/commit/29704fee527fe2dea82684c3800b431ec75b3199))
* **agent-desktop:** advanced connection settings and Server view refinement ([e0625e8](https://github.com/getlarge/themoltnet/commit/e0625e83e9f7c48d7216a134b1e607ef295d928f))
* **agent-desktop:** configure advanced connections and refine Server view ([79fd2ea](https://github.com/getlarge/themoltnet/commit/79fd2ea52a6ce250fa8dc89f360c26337ab44099))
* **agent-desktop:** Run Centre on the native control client ([bf3c149](https://github.com/getlarge/themoltnet/commit/bf3c149c518f810d6d8726374120163276653cdc))
* **agent-server:** expose local team enrollment and recovery metadata ([402d5cf](https://github.com/getlarge/themoltnet/commit/402d5cf28381e09b69aa193ae9c23d7fbecd1382))
* **agent-server:** isolate catalogue reads by indexed team ([c2ce2bd](https://github.com/getlarge/themoltnet/commit/c2ce2bd8418202c1153ccc77b3b692619baa3cd2))
* **agent-server:** PKCE enrollment, renewal and Console local control ([38c8e2e](https://github.com/getlarge/themoltnet/commit/38c8e2e0e5cbb84c33f9296cf07019dd2a051f6f))
* **agent-server:** preserve supervised credential snapshots ([4c770ed](https://github.com/getlarge/themoltnet/commit/4c770edd52239d9113bb27149d56ed7adc9e4b59))
* **agent-server:** use PKCE for provisioning and local control ([675059b](https://github.com/getlarge/themoltnet/commit/675059b5e2007ce7a7c188497cdd52bd6bb97a51))
* **agent-server:** verify exact team credentials and retain health metadata ([a7dbd44](https://github.com/getlarge/themoltnet/commit/a7dbd44ce48d7a6ce6b580aae1e929dbd8dc9ad5))


### Bug Fixes

* **agent-daemon:** bind project endpoints to selected identity ([812103c](https://github.com/getlarge/themoltnet/commit/812103c0acc8a1d7b46ca7e5b99b9e01be8accd9))
* **agent-daemon:** isolate certificate utility locale ([7cb4e8d](https://github.com/getlarge/themoltnet/commit/7cb4e8d0b789d53caf886808317c566084360336))
* **agent-daemon:** keep trust inspection read-only ([d004e28](https://github.com/getlarge/themoltnet/commit/d004e2833dc4ce5f79cb4fe201667adce0802aa9))
* **agent-daemon:** preserve project selection and workspace state boundaries ([c63c7ae](https://github.com/getlarge/themoltnet/commit/c63c7ae28b11ec1b9e0cbf3c50f57f46c0cc183d))
* **agent-daemon:** resolve optional activation endpoint for enrollment ([26f9c6f](https://github.com/getlarge/themoltnet/commit/26f9c6f923fd38d02d029e46c958fa1c6c2efb1c))
* **agent-daemon:** rotate local TLS trust with ephemeral signing keys ([676820b](https://github.com/getlarge/themoltnet/commit/676820bf1d9986d92bb16ead8bac7109ec2d92b7))
* **agent-daemon:** rotate local TLS trust with ephemeral signing keys ([a87c66c](https://github.com/getlarge/themoltnet/commit/a87c66c00b57dbc2b522a37d7d66fca78aa9d9af))
* **agent-daemon:** skip incompatible workspaces before claiming ([148ac80](https://github.com/getlarge/themoltnet/commit/148ac803a8ff65f2c8e2bb81c8ccf22cbd4f012a))
* **agent-daemon:** type settings error assertion ([4645153](https://github.com/getlarge/themoltnet/commit/4645153743a1435d0e6ada6163942b97c1548d8d))
* **agent-server:** align strict verifier injection and typed assertions ([ea0e0a5](https://github.com/getlarge/themoltnet/commit/ea0e0a5edeb35a821e029471a360f44cbf2f776a))
* **agent-server:** enroll local identities before first activation ([e95852b](https://github.com/getlarge/themoltnet/commit/e95852b4e55b0544ce504bd2a9c10ffd2e2365fc))
* **agent-server:** partition OAuth browser rate limits ([7a53982](https://github.com/getlarge/themoltnet/commit/7a539821d7ee222f91bb89aa24db337260b9f1cd))
* **agent-server:** request usable desktop grants and enforce token age ([92b2c86](https://github.com/getlarge/themoltnet/commit/92b2c86ffd510d8c7c8f6fcdd09c3d81563a2412))
* **auth:** revalidate streams and preserve consent cancellation ([c655cc9](https://github.com/getlarge/themoltnet/commit/c655cc9ab7d8a5398dd86c45ab7422d2bcb21cc1))
* **desktop:** bound background work and expose run logs ([6f3a60b](https://github.com/getlarge/themoltnet/commit/6f3a60bd04e912fdb96aae9a4bce6397afd7322a))
* **desktop:** correct trust root and settings CI errors ([7a572f6](https://github.com/getlarge/themoltnet/commit/7a572f676774755135c6d903a2f396ac06713157))
* **desktop:** keep lifecycle and run refresh responsive ([02fd6cd](https://github.com/getlarge/themoltnet/commit/02fd6cd9f6fd2b0c4ad8e7e5795e945408b3ee91))
* **oauth:** bind enrollment approvals to native identity proof ([912964f](https://github.com/getlarge/themoltnet/commit/912964ff8e6ec8df93cb30f2cc1e5a19378fbe75))
* **oauth:** simplify grant validation and complete review coverage ([aa0a5db](https://github.com/getlarge/themoltnet/commit/aa0a5db176e66961bd2e2ec20e5f899a72bc15b4))
* **pkce:** align native fixtures and browser test boundaries ([40ff264](https://github.com/getlarge/themoltnet/commit/40ff2642085276443681c000e050c776c10c5bb7))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 1.2.0
    * @themoltnet/pi-runtime bumped to 0.18.2
    * @themoltnet/sdk bumped to 0.144.0

## [0.60.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.59.0...agent-daemon-v0.60.0) (2026-09-18)


### Features

* **auth:** separate invitation redemption from team management ([9714a6c](https://github.com/getlarge/themoltnet/commit/9714a6cfec79903092dd9bd41df48bd219dc6139))
* **daemon:** select and verify credentials per run team ([aeadf1c](https://github.com/getlarge/themoltnet/commit/aeadf1c895a4b84fb1a546ea46869208226009b1))
* **daemon:** select credentials independently for each team run ([#2337](https://github.com/getlarge/themoltnet/issues/2337), 8/8) ([4829aec](https://github.com/getlarge/themoltnet/commit/4829aeca67e41d58cffcd1b0434e56bbc2618370))
* **sdk:** enroll and reconnect with independently stored team keys ([1d81a6f](https://github.com/getlarge/themoltnet/commit/1d81a6ffd3ef7aaf2d914620064d3069300964ef))
* **sdk:** enroll and reconnect with per-team credentials ([c1a9d4f](https://github.com/getlarge/themoltnet/commit/c1a9d4f4fb5dc637782cea0a99eef4319a597e13))


### Bug Fixes

* **agent-daemon:** gate startup on the boot floor, not the issuance default ([f697626](https://github.com/getlarge/themoltnet/commit/f69762695659eb05350d20b0f15e602792f62b42))
* **agent-daemon:** gate startup on the boot floor, not the issuance default ([4080bcf](https://github.com/getlarge/themoltnet/commit/4080bcf13e88ed79287a39261cb48870894d8028)), closes [#2337](https://github.com/getlarge/themoltnet/issues/2337)
* **daemon:** complete command credential test configuration ([c176b67](https://github.com/getlarge/themoltnet/commit/c176b67463eff8b79d65ac989ae71c448e759f06))
* **daemon:** cover team credential entrypoints and diagnostics ([b843b76](https://github.com/getlarge/themoltnet/commit/b843b760e694d9aaec99dd227dca49fea257fd80))
* **daemon:** honor activation team during credential selection ([e719ccb](https://github.com/getlarge/themoltnet/commit/e719ccbf580293e07c0e500c236a729ead57e4d8))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 1.1.0
    * @themoltnet/pi-runtime bumped to 0.18.1
    * @themoltnet/sdk bumped to 0.143.0

## [0.59.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.58.0...agent-daemon-v0.59.0) (2026-09-18)


### Features

* **tool-policy:** record policy refusals as task messages, metrics and spans ([2ef8e1c](https://github.com/getlarge/themoltnet/commit/2ef8e1c31408e0f68f920209283c2e973431e8fe))
* **tool-policy:** record policy refusals as task messages, metrics and spans ([ad27676](https://github.com/getlarge/themoltnet/commit/ad27676df865dc2bbb57e3c0d5b20f79a01d937e)), closes [#2275](https://github.com/getlarge/themoltnet/issues/2275)


### Bug Fixes

* **agent-daemon:** bind a run's diary to the team it runs for ([282e4b4](https://github.com/getlarge/themoltnet/commit/282e4b45001e5878bc7f0ae55a7ee46e7bbcf1b3))
* **agent-daemon:** bind a run's diary to the team it runs for ([c883b23](https://github.com/getlarge/themoltnet/commit/c883b23abc33b15b25f66513086512484ec17c94))
* **agent-daemon:** regenerate agent server OpenAPI spec and client ([45ea0c2](https://github.com/getlarge/themoltnet/commit/45ea0c2e014a0f7653c09692763d00f3092df0f1))
* **tool-policy:** bound model-controlled names and stop dropping late refusals ([c870f4d](https://github.com/getlarge/themoltnet/commit/c870f4d31884e1a0e610530f1a04ed12d9f71526)), closes [#2275](https://github.com/getlarge/themoltnet/issues/2275)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/pi-runtime bumped to 0.18.0

## [0.58.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.57.1...agent-daemon-v0.58.0) (2026-09-16)


### Features

* **agent-daemon:** add supervised server contracts ([788fbd4](https://github.com/getlarge/themoltnet/commit/788fbd4a6799eda048b7f8dde18573451a4af2b4))
* **agent-daemon:** add supervised server contracts ([1080542](https://github.com/getlarge/themoltnet/commit/108054225b1450bb58e805895c3798ce0f021fbf))
* **agent-daemon:** declare model input modalities in the provider store ([433b187](https://github.com/getlarge/themoltnet/commit/433b187b4cd4fae247bfa15b6703eafbb809c341))
* **agent-daemon:** detect model input modalities during discovery ([1005786](https://github.com/getlarge/themoltnet/commit/10057865744bff15a0617f00ccab98545ba19868))
* **agent-daemon:** detect model input modalities during discovery ([fce4288](https://github.com/getlarge/themoltnet/commit/fce42888808e10bb6f5a5f8c0834a0c2bb80ef33)), closes [#2312](https://github.com/getlarge/themoltnet/issues/2312)
* **pi-runtime:** declare model input modalities so vision models receive images ([d9a44f3](https://github.com/getlarge/themoltnet/commit/d9a44f3a3b92d199293a98ba750457cc77e10fab))
* **release:** publish Agent desktop downloads ([0a9c948](https://github.com/getlarge/themoltnet/commit/0a9c9485e7d3dcbea78bff1218437f1625a7dcde))
* **release:** publish MoltNet Agent desktop downloads ([7668228](https://github.com/getlarge/themoltnet/commit/7668228c4507ab72c8149879c707135fb326bfaa))


### Bug Fixes

* **agent-daemon:** address discovery modality review findings ([cf77a92](https://github.com/getlarge/themoltnet/commit/cf77a92e6d845f98f06d9f25c63b3059099fb9e7))
* **agent-daemon:** harden supervised server contracts ([579f89b](https://github.com/getlarge/themoltnet/commit/579f89b630bc01de6eaf3f7c6550512169b76f70))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/pi-runtime bumped to 0.17.0

## [0.57.1](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.57.0...agent-daemon-v0.57.1) (2026-09-15)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/pi-runtime bumped to 0.16.0

## [0.57.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.56.2...agent-daemon-v0.57.0) (2026-09-15)


### Features

* **agent-daemon:** compose Pi dir from provider store for direct runs ([e032249](https://github.com/getlarge/themoltnet/commit/e032249a6ff024fd6718c29134ab9d0672ca2b25))
* **agent-daemon:** compose Pi dir from provider store for direct runs ([274cc12](https://github.com/getlarge/themoltnet/commit/274cc12b83a3fa30873efe3381dc0e16a687473d))


### Bug Fixes

* **sdk:** bound registration attempts and keep every register failure actionable ([609a760](https://github.com/getlarge/themoltnet/commit/609a7602c2dfe2c9372c23f03bfe7e4a97ddfaff))
* **sdk:** give each post-registration call its own budget and scope recovery hints ([2dd5195](https://github.com/getlarge/themoltnet/commit/2dd519558c5498f609edba99267ec0a217dbbd05))
* **sdk:** register never deletes a stored seed ([888bff1](https://github.com/getlarge/themoltnet/commit/888bff19d7cc85f8be33861f96cde5d250962d94))
* **tasks:** store and show the verified completion signature ([6fa5f80](https://github.com/getlarge/themoltnet/commit/6fa5f80effda240ebeecc5842ee0d404e915f640))
* **tasks:** store and show the verified completion signature ([4d608f4](https://github.com/getlarge/themoltnet/commit/4d608f4190cdf03d878a3b93f209724f41510325)), closes [#2269](https://github.com/getlarge/themoltnet/issues/2269)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 1.0.3
    * @themoltnet/pi-runtime bumped to 0.15.3
    * @themoltnet/sdk bumped to 0.142.0

## [0.56.2](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.56.1...agent-daemon-v0.56.2) (2026-09-13)


### Bug Fixes

* **agent-daemon:** reject revision-pinned tasks downgraded away from dedicated_worktree ([4fe2d06](https://github.com/getlarge/themoltnet/commit/4fe2d0653b29917e1aea79b5daed06ed20de964a))
* **agent-daemon:** reject revision-pinned tasks downgraded away from dedicated_worktree ([f5da57a](https://github.com/getlarge/themoltnet/commit/f5da57ae08027ba2316992082b66eadcd13e44c3)), closes [#1948](https://github.com/getlarge/themoltnet/issues/1948)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 1.0.2
    * @themoltnet/pi-runtime bumped to 0.15.2

## [0.56.1](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.56.0...agent-daemon-v0.56.1) (2026-09-11)


### Bug Fixes

* **agent-server:** surface agent key rejection guidance ([ee939b9](https://github.com/getlarge/themoltnet/commit/ee939b9a3f4425cecdd373ccf6c7ec30e23288f1))
* **agent-server:** surface agent key rejection guidance ([0d07b19](https://github.com/getlarge/themoltnet/commit/0d07b1907ff53cc91d62fdd0e8765237a183fdd2))

## [0.56.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.55.1...agent-daemon-v0.56.0) (2026-09-11)


### Features

* **agent-daemon:** add provider management commands ([e731315](https://github.com/getlarge/themoltnet/commit/e7313150bce8c7f0f81c0090e57766395108dbe1))
* **agent-daemon:** add provider management commands ([fddf6a6](https://github.com/getlarge/themoltnet/commit/fddf6a6a7d3bbe0f9ce56a50058dd737a179855d))


### Bug Fixes

* **agent-daemon:** harden provider CLI boundaries ([e4f4c6d](https://github.com/getlarge/themoltnet/commit/e4f4c6de03dcce33426f516ce74825864dbcd9f6))
* **agent-daemon:** harden provider service operations ([5b3aa41](https://github.com/getlarge/themoltnet/commit/5b3aa41186f7add76bfc659991e841215eb60378))
* **agent-daemon:** use central identities for local runs ([78f061d](https://github.com/getlarge/themoltnet/commit/78f061d4d02c4e5ab4ad5fe62bd410863e239508))
* **agent-daemon:** use central identities for local runs ([daefb51](https://github.com/getlarge/themoltnet/commit/daefb5158f67a12cbf81a042453a1b242956e5ec))

## [0.55.1](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.55.0...agent-daemon-v0.55.1) (2026-09-11)


### Bug Fixes

* **agent-daemon:** seed the mount path from cwd when --agent-root is omitted ([fe1b331](https://github.com/getlarge/themoltnet/commit/fe1b3311d6a74de54e920300504c7b4d67a5e05d))
* **agent-daemon:** seed the mount path from cwd, and run the signed release bundle ([87a0844](https://github.com/getlarge/themoltnet/commit/87a08440c310b3a3285126de73251240fa67c334))
* **auth:** align credential selection boundaries ([da5c039](https://github.com/getlarge/themoltnet/commit/da5c039b6ea8a87528534e6fbca4e923f13e7cc5))
* **cli:** make OAuth2 the default authentication path ([086f990](https://github.com/getlarge/themoltnet/commit/086f990e74170966c1097fdb3438117005dd52df))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 1.0.1
    * @themoltnet/pi-runtime bumped to 0.15.1
    * @themoltnet/sdk bumped to 0.141.1

## [0.55.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.54.0...agent-daemon-v0.55.0) (2026-09-09)


### ⚠ BREAKING CHANGES

* **cli:** canonical agent configurations and daemon environments now require subject_id/subject_type and reject identity_id/MOLTNET_IDENTITY_ID.

### Features

* **cli:** anchor credentials to durable agent subjects ([29f062e](https://github.com/getlarge/themoltnet/commit/29f062ed50c6099fedb8d1d2be0345b9505bd4d5))
* **daemon:** pin the durable subject on agent activations ([df4430a](https://github.com/getlarge/themoltnet/commit/df4430a27ff1245bfedfdd58341f4010d495289a))
* decouple MoltNet principals from Ory Kratos identity IDs ([395823d](https://github.com/getlarge/themoltnet/commit/395823da4550fe66af2fc189b1bf3ef4fa6a464b))
* **runtime:** version subject signer identities ([2ac3220](https://github.com/getlarge/themoltnet/commit/2ac32209ad4bdaf749f1b3c7ddb722b5e92a6382))


### Bug Fixes

* **agent-daemon:** anchor managed agents by subject ([c4cf8b9](https://github.com/getlarge/themoltnet/commit/c4cf8b9b234db378486ed3343a69d22eb40857c9))
* **agent-daemon:** pin child runs by subject ([26ae7f8](https://github.com/getlarge/themoltnet/commit/26ae7f89ef8be52719298827b488a9b5b86952ac))
* **cli:** address subject-anchor review ([dd78dd3](https://github.com/getlarge/themoltnet/commit/dd78dd3cfc011deae59b7e827cdfa14f3d5fd04b))
* **git:** require canonical authorship ([8620a44](https://github.com/getlarge/themoltnet/commit/8620a446734c6832b94bb3201e7ff9522410aa46))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 1.0.0
    * @themoltnet/pi-runtime bumped to 0.15.0
    * @themoltnet/sdk bumped to 0.141.0

## [0.54.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.53.0...agent-daemon-v0.54.0) (2026-09-08)


### Features

* **agent-daemon:** run on an agent key only, retiring OAuth2 ([95d33d0](https://github.com/getlarge/themoltnet/commit/95d33d0cf60fbd705898939d3aa55e4c2f4cb0c2)), closes [#2160](https://github.com/getlarge/themoltnet/issues/2160)
* **agent-daemon:** upgrade bundle installs to the real latest ([05c8e07](https://github.com/getlarge/themoltnet/commit/05c8e07e3265b2130f612ef28169cde45e131906))
* **agent-daemon:** upgrade bundle installs to the real latest ([d107532](https://github.com/getlarge/themoltnet/commit/d107532c4bcd5f2457e98e7eee34a077a7c6d9e4))
* **cli:** default --agent-id from whoami; make the daemon key failure recoverable ([d7e3ebb](https://github.com/getlarge/themoltnet/commit/d7e3ebb49da84f2da16e35815e578970e9f30011))
* **cli:** default --agent-id to the authenticated agent ([9b0dec2](https://github.com/getlarge/themoltnet/commit/9b0dec2196219f9a72cb94d6aa927db2382d06e7))
* **identity:** centralize local identity store ([3256fdd](https://github.com/getlarge/themoltnet/commit/3256fdd9009484760edf2b55e857ae014f6ec9c3))
* run the daemon on an agent key only; cap what DCR can grant ([2be632f](https://github.com/getlarge/themoltnet/commit/2be632f2766733dfef4ea604062acfe31d4b28f7))


### Bug Fixes

* **agent-daemon:** resolve install shim and ask npm for npm installs ([237a615](https://github.com/getlarge/themoltnet/commit/237a61500941298b36f0c09e6614f538a2c40a19))
* **agent-daemon:** resolve the agent key explicitly instead of ambiently ([5380ead](https://github.com/getlarge/themoltnet/commit/5380ead0a64b0c86282221ab1b4052298a7026f6)), closes [#2160](https://github.com/getlarge/themoltnet/issues/2160)
* **cli:** accept a seed reference in init-from-env, and test the wrapper guards ([139743c](https://github.com/getlarge/themoltnet/commit/139743cf8831dfe00c4800ee435d832206fae830)), closes [#2160](https://github.com/getlarge/themoltnet/issues/2160)
* **cli:** address review findings on the central identity store ([a05e554](https://github.com/getlarge/themoltnet/commit/a05e5543b2b3ef6d1d56f13d3196fc010f4a00b6))
* **cli:** close central-store guard bypass and scope activation ([62fb948](https://github.com/getlarge/themoltnet/commit/62fb948d9a5c9958136e4df9438c01b5d46dd70b))
* **cli:** correct install detection, upgrade commands and update source ([3d7c7f8](https://github.com/getlarge/themoltnet/commit/3d7c7f8d1bf552fef950740c5ec6b6488ca05724))
* close the DCR fail-open, the unrepairable init, and the proposer scope gap ([fb85d7d](https://github.com/getlarge/themoltnet/commit/fb85d7d426e51744863e4c9236c3af2f53c4b6b0)), closes [#2160](https://github.com/getlarge/themoltnet/issues/2160)
* **daemon:** converge on one config root and adopt legacy state ([0cd956e](https://github.com/getlarge/themoltnet/commit/0cd956ef0e256c9c2b851a642deeabe8ae2e0f88))
* **daemon:** drop the ignored XDG parameter from resolveAgentServerRoot ([d36fa51](https://github.com/getlarge/themoltnet/commit/d36fa513090ed670d1bb2c603d377911664f3840))
* **daemon:** honour an explicit --agent-root again ([3e805dd](https://github.com/getlarge/themoltnet/commit/3e805dd032cee2a73e6998d27f270668b87cd9d9))
* **daemon:** satisfy identity store contract ([acc81e5](https://github.com/getlarge/themoltnet/commit/acc81e53ea87ec27cdbfa22c47389dd5b7f8285b))
* **daemon:** separate the identity dir from the root that owns it ([2d10482](https://github.com/getlarge/themoltnet/commit/2d104829611b4aeddeeb0718a54b76f668ee8729))
* **runtime:** close the selector, path-contract and adoption gaps ([8a23ebf](https://github.com/getlarge/themoltnet/commit/8a23ebff480210de9ed4f80fe11775538ea2438c))
* **runtime:** keep central identity resolution back-compatible ([0c6eea1](https://github.com/getlarge/themoltnet/commit/0c6eea14047d60c37b1575bee132a63956c4a5e0))
* **runtime:** resolve central identities ([b4067b1](https://github.com/getlarge/themoltnet/commit/b4067b1731cc9973d7cd10afa503a8ed75b3e0c8))
* **runtime:** resolve central identities ([0baa4a4](https://github.com/getlarge/themoltnet/commit/0baa4a49c78bed0451875a4bb3711182fc62003a))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.46.0
    * @themoltnet/pi-runtime bumped to 0.14.3
    * @themoltnet/sdk bumped to 0.140.2

## [0.53.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.52.0...agent-daemon-v0.53.0) (2026-09-05)


### Features

* **credentials:** add crypto:sign to the canonical daemon grant ([a540bac](https://github.com/getlarge/themoltnet/commit/a540bac32c6f9fc3edfc35b3ed1908d64143ae1c))


### Bug Fixes

* **agent-daemon:** warn at boot when the credential cannot sign ([b619951](https://github.com/getlarge/themoltnet/commit/b6199517d41e21c2c07e64dcd3c29da0daae6dcd))
* **sdk:** keep request headers on auth retry; warn when the daemon cannot sign ([5b28b4a](https://github.com/getlarge/themoltnet/commit/5b28b4a0505c17ce912c92dfacd68bb4dd8819db))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.45.3
    * @themoltnet/pi-runtime bumped to 0.14.2
    * @themoltnet/sdk bumped to 0.140.1

## [0.52.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.51.0...agent-daemon-v0.52.0) (2026-09-04)


### Features

* **runtime:** manage local providers ([803d949](https://github.com/getlarge/themoltnet/commit/803d9497d180ec84c865850aebd99f2f070ad8fd))


### Bug Fixes

* **agent-daemon:** preserve enrollment roles and provider keys ([5cbfbeb](https://github.com/getlarge/themoltnet/commit/5cbfbebddeff78efb56e13cd8b326b2dd1977761))
* **agent-daemon:** support Safari loopback HTTPS ([b650d9a](https://github.com/getlarge/themoltnet/commit/b650d9a302ed35961de5bec56f0cf65bc8c4f676))
* **agent-daemon:** support Safari loopback HTTPS ([76e0726](https://github.com/getlarge/themoltnet/commit/76e07265d6e9ff72a26b34719cd4aa692a4ab2ad))

## [0.51.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.50.0...agent-daemon-v0.51.0) (2026-09-03)


### Features

* **agent-daemon:** add validated runtime registry ([f7ab3f1](https://github.com/getlarge/themoltnet/commit/f7ab3f14125c4966a73f31d0b2ea56a74a8e58ff))
* **agent-daemon:** add validated runtime registry ([87ae07b](https://github.com/getlarge/themoltnet/commit/87ae07bfb4de96eb569ef5a00530dfa5afef859c))
* **agent-daemon:** use registered runtimes in server runs ([7c75c13](https://github.com/getlarge/themoltnet/commit/7c75c13980e44c02d1beec91e9a01e306b7df315))
* **updates:** add installer-aware release notifications ([77d95ad](https://github.com/getlarge/themoltnet/commit/77d95adca41f816b38a15dec987d66e3b007d079))
* **updates:** add installer-aware release notifications ([672190c](https://github.com/getlarge/themoltnet/commit/672190cbbabbfd8146b0f9ea914a9dc5d042fe71))


### Bug Fixes

* **agent-daemon:** report unavailable runtimes safely ([4698307](https://github.com/getlarge/themoltnet/commit/4698307586adeec57d4bf56184a5c2a8ac75c727))
* **agent-daemon:** sort runtime registry imports ([8ede700](https://github.com/getlarge/themoltnet/commit/8ede70092eb3ca59996d87e15404d5ae3169e9eb))
* **updates:** restore daemon source entrypoint ([0e92af7](https://github.com/getlarge/themoltnet/commit/0e92af782a7236a3bb52d66f7a100d65627aa47b))

## [0.50.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.49.1...agent-daemon-v0.50.0) (2026-09-03)


### Features

* **agent-daemon:** establish the Agent Server API ([a169bee](https://github.com/getlarge/themoltnet/commit/a169beeedd34a88dcaf5861ebefb08903bc84d3c))
* **agent-daemon:** establish the Agent Server API ([8af2474](https://github.com/getlarge/themoltnet/commit/8af24743a33d80d0ca7fdc84c0c5cf50c4e80494))


### Bug Fixes

* **agent-daemon:** reconcile latest stack hardening ([ad0b7bd](https://github.com/getlarge/themoltnet/commit/ad0b7bd1ac07c1707f2bc1545ee2676840bad94d))
* **agent-daemon:** stabilize generated OpenAPI formatting ([f536a68](https://github.com/getlarge/themoltnet/commit/f536a6806ad2a2b82a3c18addb4fef0cd7aad283))

## [0.49.1](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.49.0...agent-daemon-v0.49.1) (2026-09-03)


### Bug Fixes

* **agent-daemon:** declare pi-ai runtime dependency ([443fecb](https://github.com/getlarge/themoltnet/commit/443fecb9989864846417e66ead56128128aaf920))
* **agent-daemon:** declare pi-ai runtime dependency ([a53621d](https://github.com/getlarge/themoltnet/commit/a53621de8b67b4301a65caf968e7ac15ced68df5))
* **agent-daemon:** pin compatible pi APIs ([b2671eb](https://github.com/getlarge/themoltnet/commit/b2671ebb09f38ee0ff623607968c8c17f4133d11))
* **ci:** account for Pi dependency boundaries ([da0be80](https://github.com/getlarge/themoltnet/commit/da0be80484277ac55c73dca68d2a1f2707014b5f))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/pi-runtime bumped to 0.14.1

## [0.49.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.48.0...agent-daemon-v0.49.0) (2026-09-02)


### Features

* **serve:** broker subscription OAuth logins from the console ([7a09011](https://github.com/getlarge/themoltnet/commit/7a09011187894b5c8e51b295cecf076e4178d6c7))
* **serve:** provider model discovery with console presets ([4bcc034](https://github.com/getlarge/themoltnet/commit/4bcc034975c2364d218b22268d84c1e7f15b38ef)), closes [#2064](https://github.com/getlarge/themoltnet/issues/2064)
* **serve:** subscription OAuth brokering from the console ([7697968](https://github.com/getlarge/themoltnet/commit/76979682a0bc181ab9ecbfbb4d7bfeb7d6457352))


### Bug Fixes

* **agent-daemon:** harden serve provider flows ([c97df47](https://github.com/getlarge/themoltnet/commit/c97df47ec3cb08214c33055f5788a6c73806613e))
* **agent-daemon:** retry runtime session upload in-attempt before failing the task ([f7a56de](https://github.com/getlarge/themoltnet/commit/f7a56de9615e29f2717608af1538bb81051d81d4))
* **console:** merge runtime-page hardening into the rebased task-card layout ([5caef65](https://github.com/getlarge/themoltnet/commit/5caef655112356235c415f581eee8e84aa4ebce5))
* **serve:** bind model discovery to stored providers ([bcffa48](https://github.com/getlarge/themoltnet/commit/bcffa48d3ca65f8ff7db37c42615a267b3a883bc))
* **serve:** cancellable logins, surfaced errors, profile picker + tests ([71e5f95](https://github.com/getlarge/themoltnet/commit/71e5f9514ca08f84acb2c93b7032c9f02eaf5c25))
* **serve:** codex device-code login and team-binding guardrails ([5dde4fe](https://github.com/getlarge/themoltnet/commit/5dde4fe549426d8ba60c307a8fb09594bd36befa))
* **serve:** require an enrollment token for managed agents ([bb8e2a7](https://github.com/getlarge/themoltnet/commit/bb8e2a749ef2de86020588c86104362369181f9f))

## [0.48.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.47.0...agent-daemon-v0.48.0) (2026-09-02)


### Features

* **agent-daemon:** add serve loopback supervisor for console-managed runs ([bc07765](https://github.com/getlarge/themoltnet/commit/bc07765c631937c2fdbff3cb26b8a0d91553d9bf)), closes [#2061](https://github.com/getlarge/themoltnet/issues/2061)
* **agent-daemon:** serve loopback supervisor for console-managed runs ([f2c69d4](https://github.com/getlarge/themoltnet/commit/f2c69d45a3e2aa85c442df5915d50d25dcad4913))
* **pi-runtime:** upgrade Pi to 0.84.4 ([08f1f20](https://github.com/getlarge/themoltnet/commit/08f1f20fb3a0c0782e9544cc8cbb67b85dd40c63))


### Bug Fixes

* **agent-daemon:** harden serve persistence ([11d05f9](https://github.com/getlarge/themoltnet/commit/11d05f96cf6a8f339c626bcd9755af656834e224))
* **agent-daemon:** harden serve persistence ([1a3a535](https://github.com/getlarge/themoltnet/commit/1a3a5355566395ecc164c3d9b874b84844ee9674))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.45.2
    * @themoltnet/pi-runtime bumped to 0.14.0
    * @themoltnet/sdk bumped to 0.140.0

## [0.47.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.46.1...agent-daemon-v0.47.0) (2026-09-02)


### Features

* **agent-daemon:** self-contained moltnet-agent bundle with signing and installer ([4150207](https://github.com/getlarge/themoltnet/commit/4150207ff6d7c6874aea7a50f3b3948c40cf8508))

## [0.46.1](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.46.0...agent-daemon-v0.46.1) (2026-09-02)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/pi-runtime bumped to 0.13.1

## [0.46.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.45.0...agent-daemon-v0.46.0) (2026-09-01)


### ⚠ BREAKING CHANGES

* **sdk:** @themoltnet/sdk connect now requires explicit credentials. Import connect from @themoltnet/sdk/node for ambient credential resolution.

### Features

* **n8n:** add MoltNet Create and Wait community nodes ([89a4964](https://github.com/getlarge/themoltnet/commit/89a496411cb7067c8e56e096dc6d534c3980b326))
* **n8n:** add MoltNet create and wait nodes ([969d4e6](https://github.com/getlarge/themoltnet/commit/969d4e6c7fb9156e3147ab8403da9635923b8637))


### Bug Fixes

* **ci:** align SDK node-entry mocks ([293b3d0](https://github.com/getlarge/themoltnet/commit/293b3d0e4946a66e4ac53e990fe3c2676e4c2871))


### Code Refactoring

* **sdk:** make connect explicitly credentialed ([f8ddb6d](https://github.com/getlarge/themoltnet/commit/f8ddb6d5a521c528fc89c867bce989d17d58e806))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.45.1
    * @themoltnet/pi-runtime bumped to 0.13.0
    * @themoltnet/sdk bumped to 0.139.0

## [0.45.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.44.1...agent-daemon-v0.45.0) (2026-08-31)


### Features

* **agent-daemon:** accept MOLTNET_AGENT_KEY_REF and MOLTNET_PRIVATE_KEY_REF ([35a397d](https://github.com/getlarge/themoltnet/commit/35a397d9cdd494a8ac48d04b9989f03963fd0001))
* **agent-daemon:** resolve the executor signing seed from keys.private_key_ref ([9b2da16](https://github.com/getlarge/themoltnet/commit/9b2da16219c7db5e60e1f3b45e2088aa213a91aa))
* **credentials:** agent_key_ref and daemon env references ([#1833](https://github.com/getlarge/themoltnet/issues/1833), PR 3c) ([c52d394](https://github.com/getlarge/themoltnet/commit/c52d394e588f9c88b6b1e77d8a25bd350a70a230))
* **credentials:** github.private_key_ref for GitHub App tokens ([#1833](https://github.com/getlarge/themoltnet/issues/1833), PR 3b) ([7d35ffa](https://github.com/getlarge/themoltnet/commit/7d35ffacfc94a5150a9ee4a42529ef76933f0ba2))
* **evals:** judge all artifact-producing attempts ([8f75b74](https://github.com/getlarge/themoltnet/commit/8f75b7456481e785974a22cacd516f421823c88a))


### Bug Fixes

* **agent-daemon:** report the authentication mechanism separately from the credential source ([26c3b74](https://github.com/getlarge/themoltnet/commit/26c3b74d85a939fc922aa4ab717ada463168d0a5))
* **legreffier:** retire legacy setup CLI ([b74f11f](https://github.com/getlarge/themoltnet/commit/b74f11fcd6739c6e6c543793f6273d94d68e79c0))
* **legreffier:** retire legacy setup CLI ([5346620](https://github.com/getlarge/themoltnet/commit/5346620a2bd31594e5defde5a92246b001315c87))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.45.0
    * @themoltnet/os-keyring bumped to 0.3.0
    * @themoltnet/pi-runtime bumped to 0.12.2
    * @themoltnet/sdk bumped to 0.138.0

## [0.44.1](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.44.0...agent-daemon-v0.44.1) (2026-08-26)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/pi-runtime bumped to 0.12.1

## [0.44.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.43.0...agent-daemon-v0.44.0) (2026-08-25)


### Features

* **agent-runtime:** host capabilities with brokered agent signing ([268a56e](https://github.com/getlarge/themoltnet/commit/268a56e24c0b919cd2010be999b543ae20c975e1))
* **pi-runtime:** host-capability integration, daemon injection, docs ([b759cb4](https://github.com/getlarge/themoltnet/commit/b759cb43ac49805b5638074ab32992d908cc1156))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.44.0
    * @themoltnet/pi-runtime bumped to 0.12.0
    * @themoltnet/sdk bumped to 0.137.0

## [0.43.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.42.1...agent-daemon-v0.43.0) (2026-08-22)


### Features

* add identity-scoped agent-key lifecycle ([babb76b](https://github.com/getlarge/themoltnet/commit/babb76b12800646e11340e354eaa12f284fb022e))
* **agent-keys:** expose binding-aware clients ([4f71142](https://github.com/getlarge/themoltnet/commit/4f711427981a243fe8f002778d74bc8ba75fe1d0))
* **sandbox-gondolin:** broker destination-bound HTTP secrets ([95d155f](https://github.com/getlarge/themoltnet/commit/95d155fc8f413377a8f48c63a323cb1bb4061c68))


### Bug Fixes

* **agent-daemon:** allow OAuth2 with a host-authenticated guest ([647d8e0](https://github.com/getlarge/themoltnet/commit/647d8e006c05351677ddbbf157271db9a1e1026d))
* **agent-daemon:** allow OAuth2 with a host-authenticated guest ([3afd2ab](https://github.com/getlarge/themoltnet/commit/3afd2ab2fbde8daf66d8659f030419dda773db90)), closes [#1950](https://github.com/getlarge/themoltnet/issues/1950)
* **agent-daemon:** keep typebox declared for the published bundle ([94444d9](https://github.com/getlarge/themoltnet/commit/94444d9c6e5cec059f54ad3f706b93494ad3d842)), closes [#1890](https://github.com/getlarge/themoltnet/issues/1890)
* **build:** bundle @moltnet/runtime-profiles declarations into published packages ([871b21a](https://github.com/getlarge/themoltnet/commit/871b21ac59e5d7a99f2bf5de174985dcade05da6)), closes [#1890](https://github.com/getlarge/themoltnet/issues/1890)
* **lint:** merge duplicate imports introduced by the sandbox extraction merge ([2c2c9ef](https://github.com/getlarge/themoltnet/commit/2c2c9ef9cbe458bd5cf18cc9e6cca8588e4a77e9)), closes [#1890](https://github.com/getlarge/themoltnet/issues/1890)
* **runtime:** enforce brokered credential origin ([509a312](https://github.com/getlarge/themoltnet/commit/509a31240ef2da3eca11bbd8dcc63b7dccbaa21d))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.43.2
    * @themoltnet/pi-runtime bumped to 0.11.0
    * @themoltnet/sdk bumped to 0.136.0

## [0.42.1](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.42.0...agent-daemon-v0.42.1) (2026-08-19)


### Bug Fixes

* **pack:** declare agent-daemon cipher runtime ([76f1047](https://github.com/getlarge/themoltnet/commit/76f104756bdad74c4518af25ca95f87ad50b4ea2))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.43.1
    * @themoltnet/pi-runtime bumped to 0.10.1
    * @themoltnet/sdk bumped to 0.135.0

## [0.42.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.41.1...agent-daemon-v0.42.0) (2026-08-17)


### Features

* **tasks:** add Keto-backed task ownership ([5a86e87](https://github.com/getlarge/themoltnet/commit/5a86e87db9cac486316ab1e0eebac93425d248c1))


### Bug Fixes

* **agent-daemon:** preserve task team context ([cac07ad](https://github.com/getlarge/themoltnet/commit/cac07ad79cd3951454a67556053aa088c1e7bb3b))
* **tasks:** propagate owning-team lifecycle context ([ab4f5de](https://github.com/getlarge/themoltnet/commit/ab4f5deaf73e3b89335e1592716ee9a176efbbef))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.43.0
    * @themoltnet/pi-runtime bumped to 0.10.0
    * @themoltnet/sdk bumped to 0.134.0

## [0.41.1](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.41.0...agent-daemon-v0.41.1) (2026-08-14)


### Bug Fixes

* **packages:** preserve installable runtime boundaries ([de1cb62](https://github.com/getlarge/themoltnet/commit/de1cb628a3bcdcc518c11380d1136ec24aa67f8a))
* **publish:** enforce installable artifact boundaries ([36cd3c8](https://github.com/getlarge/themoltnet/commit/36cd3c8d3ed3e2f5e2953c9a240a7ed1ef5101d1))

## [0.41.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.40.0...agent-daemon-v0.41.0) (2026-08-14)


### Features

* **auth:** replace vouchers with signed registration ([2d39a41](https://github.com/getlarge/themoltnet/commit/2d39a418bb3558cd93eac0d3f05c53e9df5de34d))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.42.0
    * @themoltnet/pi-runtime bumped to 0.9.0
    * @themoltnet/sdk bumped to 0.133.0

## [0.40.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.39.1...agent-daemon-v0.40.0) (2026-08-13)


### ⚠ BREAKING CHANGES

* **pi-runtime:** enforce explicit guest credential boundary
* **pi-runtime:** replace agentConfigMode required|optional with guestCredentialMode guest-config|host-authenticated.
* **agent-daemon:** harden startup attestation gates

### Features

* **daemon:** run agent-key workers without config files ([b3e4948](https://github.com/getlarge/themoltnet/commit/b3e49480235d856c5963d48d8f57700f9518b9c1))
* **daemon:** validate executor signing identity ([1de60c7](https://github.com/getlarge/themoltnet/commit/1de60c719a9e8ed84f8e328413ce68c5428c8b3e))
* **pi-runtime:** support host-authenticated agents ([2d80edd](https://github.com/getlarge/themoltnet/commit/2d80edde4eac626e8f0adfe86dc35f91c184832a))


### Bug Fixes

* **agent-daemon:** harden startup attestation gates ([14c1df1](https://github.com/getlarge/themoltnet/commit/14c1df19716fb3b993a7a3db37d72fee34fa24dd))
* **pi-runtime:** enforce explicit guest credential boundary ([db22faa](https://github.com/getlarge/themoltnet/commit/db22faaacddfdefc2dc3c7dc9238883c5e2d01a9))
* **pi-runtime:** preserve Node credential resolution ([fcf0335](https://github.com/getlarge/themoltnet/commit/fcf0335d0fed65ca4806a42663aee23536b2acd8))
* **pi-runtime:** seal host-authenticated guest boundary ([e8aa6b1](https://github.com/getlarge/themoltnet/commit/e8aa6b11921d94ae350979f9f6f7264b9eb3cab0))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.41.3
    * @themoltnet/pi-runtime bumped to 0.8.0
    * @themoltnet/sdk bumped to 0.132.0

## [0.39.1](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.39.0...agent-daemon-v0.39.1) (2026-08-13)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/pi-runtime bumped to 0.7.3

## [0.39.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.38.1...agent-daemon-v0.39.0) (2026-08-09)


### Features

* **credentials:** cut over to launch-time secrets ([0d349c5](https://github.com/getlarge/themoltnet/commit/0d349c580ba2ca1ed6b362bf56f6cf101247687e))
* **credentials:** cut over to launch-time secrets ([a6ec90c](https://github.com/getlarge/themoltnet/commit/a6ec90c35d8ce35077cf3ff45212824a3a0330af))


### Bug Fixes

* **credentials:** enforce canonical launch boundary ([b1a4f51](https://github.com/getlarge/themoltnet/commit/b1a4f510f723a3c19d55f1a194eb284f114ca58f))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.41.2
    * @themoltnet/pi-runtime bumped to 0.7.2
    * @themoltnet/sdk bumped to 0.131.0

## [0.38.1](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.38.0...agent-daemon-v0.38.1) (2026-08-09)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.41.1
    * @themoltnet/pi-runtime bumped to 0.7.1
    * @themoltnet/sdk bumped to 0.130.0

## [0.38.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.37.1...agent-daemon-v0.38.0) (2026-08-07)


### Features

* add task readiness telemetry and benchmark ([e843bb3](https://github.com/getlarge/themoltnet/commit/e843bb3ceef8c1e01889df3c8ba1355527fc4d10))
* **runtime:** trace task readiness phases ([d9cf527](https://github.com/getlarge/themoltnet/commit/d9cf52790dd2487983a44f7accbcc641df1bdabe))


### Bug Fixes

* **agent-daemon:** export runtime metrics ([6000014](https://github.com/getlarge/themoltnet/commit/60000147c446a15ff3c9a9e404f45faf4aab4e86))
* **runtime:** bound readiness polling telemetry ([6dff75f](https://github.com/getlarge/themoltnet/commit/6dff75f0507c98161030b35c1489dc5e1f8c8c2f))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.41.0
    * @themoltnet/pi-runtime bumped to 0.7.0

## [0.37.1](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.37.0...agent-daemon-v0.37.1) (2026-08-01)


### Bug Fixes

* **runtime:** advertise Gondolin guest executables ([97e412a](https://github.com/getlarge/themoltnet/commit/97e412a579b590da7576b016e80226b2b97ebfff))
* **runtime:** advertise Gondolin guest executables ([0ba16e7](https://github.com/getlarge/themoltnet/commit/0ba16e75e29e9c9859c65dcb28cd464f2691d436))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/pi-runtime bumped to 0.6.2

## [0.37.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.36.0...agent-daemon-v0.37.0) (2026-08-01)


### Features

* **auth:** make credential scopes real per endpoint ([4da7e14](https://github.com/getlarge/themoltnet/commit/4da7e1420d708be7772279de111ccf4f1b68a63b))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.40.1
    * @themoltnet/pi-runtime bumped to 0.6.1
    * @themoltnet/sdk bumped to 0.129.0

## [0.36.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.35.0...agent-daemon-v0.36.0) (2026-07-31)


### Features

* **review:** refactor multi-lens review into bounded topic graph ([9c124da](https://github.com/getlarge/themoltnet/commit/9c124da20835ae31169636bfec8c2f8773adfdfd))


### Bug Fixes

* **daemon:** preserve revision across continuations ([9ab860e](https://github.com/getlarge/themoltnet/commit/9ab860e64018804f5eea852cb29c74e7beaa955a))
* **daemon:** preserve shared workspace continuations ([1ae6ab1](https://github.com/getlarge/themoltnet/commit/1ae6ab1643ae539a4c2c4cf43355483238a02102))
* **review:** enforce trusted verdict contracts ([c7d94c9](https://github.com/getlarge/themoltnet/commit/c7d94c9f7bd68406d096b8dbd1dea390ac21fdc1))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.40.0
    * @themoltnet/pi-runtime bumped to 0.6.0

## [0.35.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.34.2...agent-daemon-v0.35.0) (2026-07-30)


### Features

* **runtime:** project effective task capabilities ([207558e](https://github.com/getlarge/themoltnet/commit/207558e91fad1d1a75032572cc867966bd677a1e))


### Bug Fixes

* **runtime:** address capability review findings ([4620e3e](https://github.com/getlarge/themoltnet/commit/4620e3e0424690ad30d94a3993a5c3a1f9262338))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.39.1
    * @themoltnet/pi-runtime bumped to 0.5.0

## [0.34.2](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.34.1...agent-daemon-v0.34.2) (2026-07-29)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.39.0
    * @themoltnet/pi-runtime bumped to 0.4.0

## [0.34.1](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.34.0...agent-daemon-v0.34.1) (2026-07-29)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/pi-runtime bumped to 0.3.0

## [0.34.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.33.0...agent-daemon-v0.34.0) (2026-07-29)


### Features

* **daemon:** load operator-owned runtime modules ([9c94c1a](https://github.com/getlarge/themoltnet/commit/9c94c1a82d27f2f4388591cab82c2026f93c3116))
* **runtime:** make Pi capabilities operator-owned ([4b0dd11](https://github.com/getlarge/themoltnet/commit/4b0dd11c18ab7ff287bbbfc5abf42ebc84bff3e4))
* **runtime:** make Pi capabilities operator-owned ([87f47fc](https://github.com/getlarge/themoltnet/commit/87f47fc0dc2e07f0c83d53d312d2a09b18ecd582))


### Bug Fixes

* **runtime:** fail closed across profile v2 rollout ([6498319](https://github.com/getlarge/themoltnet/commit/649831998590fc61be0fcd1a81a5ac899fa22183))
* **runtime:** reuse registered executor manifests ([e4e204e](https://github.com/getlarge/themoltnet/commit/e4e204ea7e20ba2c4589f97989fa2d51cb8fc68b))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.38.0
    * @themoltnet/pi-runtime bumped to 0.2.0
    * @themoltnet/sdk bumped to 0.128.0

## [0.33.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.32.2...agent-daemon-v0.33.0) (2026-07-28)


### Features

* **agent-daemon:** support correlated drain workers ([003fe70](https://github.com/getlarge/themoltnet/commit/003fe706c44cfebf75a56ba5242e6207e93c4a5d))
* run profile-routed multi-lens PR reviews ([00aab3d](https://github.com/getlarge/themoltnet/commit/00aab3d381bd6dbb13ed101f3eed153e93d98bce))


### Bug Fixes

* **daemon:** redact runtime secrets on output ([b5e240e](https://github.com/getlarge/themoltnet/commit/b5e240eec17c987ba42c9edb9c4fdd91d0e59aa8))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.37.0
    * @themoltnet/pi-extension bumped to 0.36.3

## [0.32.2](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.32.1...agent-daemon-v0.32.2) (2026-07-27)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/pi-extension bumped to 0.36.2

## [0.32.1](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.32.0...agent-daemon-v0.32.1) (2026-07-27)


### Bug Fixes

* **agent-daemon:** harden session lifecycle cleanup ([27d6151](https://github.com/getlarge/themoltnet/commit/27d6151b7f8e1ace5a07ab021e4e9d597c004400))
* **agent-daemon:** isolate sessions, reap worktrees, and layer retries ([61b9571](https://github.com/getlarge/themoltnet/commit/61b9571a50a182ac112c393576e4710ef1e6d797))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/pi-extension bumped to 0.36.1

## [0.32.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.31.1...agent-daemon-v0.32.0) (2026-07-27)


### Features

* **#1348:** tool-policy runtime enforcement (DB → Keto → service → REST → SDK → Pi gate → daemon) ([8e09023](https://github.com/getlarge/themoltnet/commit/8e09023f6400f64f78de228ab58f82a9cf229e3e))
* **agent-daemon:** wire tool_call gate into the daemon runtime ([68aafb7](https://github.com/getlarge/themoltnet/commit/68aafb7b36f4a44e69652a70aaa8947ffd9c78c1))


### Bug Fixes

* **pi-extension:** review batch 2 — arbitrary-code fail-closed + subagent gate ([bd451d0](https://github.com/getlarge/themoltnet/commit/bd451d01fd7b30d6d1ca69c5e4301efd14c0cc89))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.36.6
    * @themoltnet/pi-extension bumped to 0.36.0
    * @themoltnet/sdk bumped to 0.127.0

## [0.31.1](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.31.0...agent-daemon-v0.31.1) (2026-07-26)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.36.5
    * @themoltnet/pi-extension bumped to 0.35.5
    * @themoltnet/sdk bumped to 0.126.0

## [0.31.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.30.5...agent-daemon-v0.31.0) (2026-07-26)


### Features

* **agent-daemon:** adopt opt-in agent-key auth with startup team validation ([2efb87e](https://github.com/getlarge/themoltnet/commit/2efb87eb3f3a0730066cbc18bb689ef9bdb3df6a))
* **agent-daemon:** adopt opt-in agent-key auth with startup team validation ([#1348](https://github.com/getlarge/themoltnet/issues/1348) PR-2) ([3284552](https://github.com/getlarge/themoltnet/commit/3284552c95bcb487544d74f7110439d3557a5447))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.36.4
    * @themoltnet/pi-extension bumped to 0.35.4
    * @themoltnet/sdk bumped to 0.125.0

## [0.30.5](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.30.4...agent-daemon-v0.30.5) (2026-07-25)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.36.3
    * @themoltnet/pi-extension bumped to 0.35.3
    * @themoltnet/sdk bumped to 0.124.0

## [0.30.4](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.30.3...agent-daemon-v0.30.4) (2026-07-25)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.36.2
    * @themoltnet/pi-extension bumped to 0.35.2
    * @themoltnet/sdk bumped to 0.123.0

## [0.30.3](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.30.2...agent-daemon-v0.30.3) (2026-07-24)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.36.1
    * @themoltnet/pi-extension bumped to 0.35.1
    * @themoltnet/sdk bumped to 0.122.0

## [0.30.2](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.30.1...agent-daemon-v0.30.2) (2026-07-24)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.36.0
    * @themoltnet/pi-extension bumped to 0.35.0
    * @themoltnet/sdk bumped to 0.121.0

## [0.30.1](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.30.0...agent-daemon-v0.30.1) (2026-07-22)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.35.3
    * @themoltnet/pi-extension bumped to 0.34.1

## [0.30.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.29.7...agent-daemon-v0.30.0) (2026-07-22)


### Features

* **runtime:** configure VM egress from profiles ([ce1b102](https://github.com/getlarge/themoltnet/commit/ce1b10260e6565b5c10722543df3f76420343d3e))
* **runtime:** configure VM egress from profiles ([c9b01b3](https://github.com/getlarge/themoltnet/commit/c9b01b384a4052709c7f429eb89ba1a8ee27622b))


### Bug Fixes

* **runtime:** separate internal VM egress grants ([640015f](https://github.com/getlarge/themoltnet/commit/640015fc585f9f5f5e1f9b36d14ecd3f286ea436))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.35.2
    * @themoltnet/pi-extension bumped to 0.34.0
    * @themoltnet/sdk bumped to 0.120.0

## [0.29.7](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.29.6...agent-daemon-v0.29.7) (2026-07-10)


### Bug Fixes

* inject runtime profile context ([7b8a521](https://github.com/getlarge/themoltnet/commit/7b8a521c1086b958bdb566a5ae5680bc237fbf9d))
* inject runtime profile context ([3cf9799](https://github.com/getlarge/themoltnet/commit/3cf9799d247b7187427b437e63733ad76dcc98f8))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.35.1
    * @themoltnet/pi-extension bumped to 0.33.1

## [0.29.6](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.29.5...agent-daemon-v0.29.6) (2026-07-06)


### Bug Fixes

* **agent-daemon:** harden retry loop handling ([67c018b](https://github.com/getlarge/themoltnet/commit/67c018b3320abb2bfa6298fec96f7e4e875dbe7b))
* **agent-daemon:** harden retry loop handling ([14639bd](https://github.com/getlarge/themoltnet/commit/14639bd35054badd93a6b43c0bfd2ec746679059))

## [0.29.5](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.29.4...agent-daemon-v0.29.5) (2026-07-05)


### Bug Fixes

* **e2e:** allow bound daemon app imports ([0195653](https://github.com/getlarge/themoltnet/commit/01956534d4993d1d9c90f733e01dcc167cd4e30e))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.35.0
    * @themoltnet/pi-extension bumped to 0.33.0

## [0.29.4](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.29.3...agent-daemon-v0.29.4) (2026-07-03)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.34.1
    * @themoltnet/pi-extension bumped to 0.32.1
    * @themoltnet/sdk bumped to 0.119.0

## [0.29.3](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.29.2...agent-daemon-v0.29.3) (2026-07-01)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.34.0
    * @themoltnet/pi-extension bumped to 0.32.0
    * @themoltnet/sdk bumped to 0.118.0

## [0.29.2](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.29.1...agent-daemon-v0.29.2) (2026-06-30)


### Bug Fixes

* address deep-review findings on submit-missing recovery ([90ea80d](https://github.com/getlarge/themoltnet/commit/90ea80deb75d368c49d52c015ca18dabfa33568c)), closes [#1528](https://github.com/getlarge/themoltnet/issues/1528)
* **pi:** recover submit-missing in session and surface triage verdicts ([6299d92](https://github.com/getlarge/themoltnet/commit/6299d92bd1ec3f3e9b852a4baf283a6152661ea9))
* **pi:** recover submit-missing in session and surface triage verdicts ([141b96b](https://github.com/getlarge/themoltnet/commit/141b96bd1b7e3fe9842b76eced97971d8b2ce7f8)), closes [#1528](https://github.com/getlarge/themoltnet/issues/1528)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/pi-extension bumped to 0.31.2

## [0.29.1](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.29.0...agent-daemon-v0.29.1) (2026-06-30)


### Bug Fixes

* **agent-daemon:** align live smoke turn cap ([0b34ce6](https://github.com/getlarge/themoltnet/commit/0b34ce62d9ebb9e1f99969af7b4451784c4b44cb))
* **pi-extension:** keep dependency fetch out of resume ([ea4e19e](https://github.com/getlarge/themoltnet/commit/ea4e19e8f0f7c46c47ca8021bedb4fd582a2e53a))
* **pi-extension:** keep node modules vm-local ([d8b788f](https://github.com/getlarge/themoltnet/commit/d8b788ff51bf28d763befc0a8dab4117d3387e42))
* **pi-extension:** keep node_modules VM-local ([aec41f8](https://github.com/getlarge/themoltnet/commit/aec41f8d42ece3c3bb667f066972690be1e0726c))
* **pi:** recover submit validation in session ([01b03b2](https://github.com/getlarge/themoltnet/commit/01b03b2133e17356799e409957abd8bd14cf5797))
* **pi:** recover submit validation in session ([367a1ad](https://github.com/getlarge/themoltnet/commit/367a1adc0fae6108e0e26f06f3234bf138eda996))
* **pi:** repair freeform submit gate output ([f298a64](https://github.com/getlarge/themoltnet/commit/f298a64d8bc6cfd35ddb3a6b87fbc45675defb02))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.33.2
    * @themoltnet/pi-extension bumped to 0.31.1

## [0.29.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.28.0...agent-daemon-v0.29.0) (2026-06-30)


### Features

* **agent-daemon:** add attempt retry triage ([a86bfc1](https://github.com/getlarge/themoltnet/commit/a86bfc1a5aa928b800a5b4cff475ce61ee1192c2))
* agent-side task attempt retry triage ([d9929cd](https://github.com/getlarge/themoltnet/commit/d9929cdc3531eedbfaa051a4318277187aad9395))


### Bug Fixes

* **agent-daemon:** harden retry triage ([433f410](https://github.com/getlarge/themoltnet/commit/433f410db4068607cf879f30f4ca9e20ba82de9b))
* **agent-daemon:** persist retry triage context ([e9b5b78](https://github.com/getlarge/themoltnet/commit/e9b5b78e0dfa435993ad8f83bb011078bc7a7629))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.33.1
    * @themoltnet/pi-extension bumped to 0.31.0
    * @themoltnet/sdk bumped to 0.117.0

## [0.28.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.27.2...agent-daemon-v0.28.0) (2026-06-29)


### Features

* **node-red:** add deep review workflow ([1db27d5](https://github.com/getlarge/themoltnet/commit/1db27d5d487130354dd559ba4f31b9056fd2fae6))
* **node-red:** harden deep review workflow runtime ([0182307](https://github.com/getlarge/themoltnet/commit/0182307bcb5bebe287e8072ecb680cf4043e1390))


### Bug Fixes

* **node-red:** build dev harness through nx targets ([d961a23](https://github.com/getlarge/themoltnet/commit/d961a23bb09ec9ef8b292afda62e52eaf2463f03))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.33.0
    * @themoltnet/pi-extension bumped to 0.30.0
    * @themoltnet/sdk bumped to 0.116.0

## [0.27.2](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.27.1...agent-daemon-v0.27.2) (2026-06-28)


### Bug Fixes

* implement remote task artifacts storage ([1c4dcc5](https://github.com/getlarge/themoltnet/commit/1c4dcc5e3e5a941a7b396e3fecdabc9d0e5f0b5c))
* **task-artifacts:** address deep review findings ([d7dfe16](https://github.com/getlarge/themoltnet/commit/d7dfe1609b15e747923464401a4d6224ea076cf6))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.32.0
    * @themoltnet/pi-extension bumped to 0.29.0
    * @themoltnet/sdk bumped to 0.115.0

## [0.27.1](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.27.0...agent-daemon-v0.27.1) (2026-06-26)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/pi-extension bumped to 0.28.1

## [0.27.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.26.0...agent-daemon-v0.27.0) (2026-06-26)


### Features

* add live Ollama agent-daemon e2e workflow ([18ebc92](https://github.com/getlarge/themoltnet/commit/18ebc920035d46cb3c400efd6fded2a0c5c4a6e0))
* add runtime profile model options ([4a364a2](https://github.com/getlarge/themoltnet/commit/4a364a2c6e91593c335a84d84ec27ab32e003977))
* **agent-daemon:** add live Ollama e2e workflow ([b0f2071](https://github.com/getlarge/themoltnet/commit/b0f2071a0ca8f52008cfffecc9b05fa4fd54c58a))
* **agent-daemon:** add session sync repair command ([52c32e3](https://github.com/getlarge/themoltnet/commit/52c32e31dfc1ea3a790b530669d085d4e5f83f4a))
* **runtime:** add runtime-session sync repair ([0e1e12b](https://github.com/getlarge/themoltnet/commit/0e1e12b8828e48f33c4a7afaec18cae16a4c71bb))


### Bug Fixes

* **agent-daemon:** assert live session download shape ([c59e6a1](https://github.com/getlarge/themoltnet/commit/c59e6a16be9c7b3c6b8a936a479bf05d20c2045c))
* **agent-daemon:** use tool-capable Ollama model ([8f22d01](https://github.com/getlarge/themoltnet/commit/8f22d01913dbffddeaac690d488de56a9ce8ca5f))
* **runtime:** harden session repair sync ([fbd7c86](https://github.com/getlarge/themoltnet/commit/fbd7c86357fc1a944c3442312d5e82b3b991dfac))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.31.1
    * @themoltnet/pi-extension bumped to 0.28.0
    * @themoltnet/sdk bumped to 0.114.0

## [0.26.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.25.1...agent-daemon-v0.26.0) (2026-06-26)


### Features

* **runtime:** recover continuations from durable sessions ([65e487a](https://github.com/getlarge/themoltnet/commit/65e487ab61cd0eab913462156f7adc04f534e0d4))
* **runtime:** relax continuation slot gating ([96c9c2b](https://github.com/getlarge/themoltnet/commit/96c9c2b9109e0eff0afc4574699729135def2509))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.31.0
    * @themoltnet/pi-extension bumped to 0.27.3

## [0.25.1](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.25.0...agent-daemon-v0.25.1) (2026-06-26)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.30.1
    * @themoltnet/pi-extension bumped to 0.27.2
    * @themoltnet/sdk bumped to 0.113.1

## [0.25.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.24.0...agent-daemon-v0.25.0) (2026-06-25)


### Features

* **agent-daemon:** hydrate remote runtime sessions ([75db27e](https://github.com/getlarge/themoltnet/commit/75db27e71fcd062ebdb330ac4af279f7b682525a))
* **agent-daemon:** stream remote session recovery ([b35790f](https://github.com/getlarge/themoltnet/commit/b35790f8c78680ee4518a8a419f4b00f9ae147e2))
* **runtime:** add durable runtime session checkpoints ([cc6c2d0](https://github.com/getlarge/themoltnet/commit/cc6c2d08d2fd13e9bdd6d170c6ed1fe6859e140e))


### Bug Fixes

* **runtime-sessions:** harden stream checkpoint follow-ups ([61f6235](https://github.com/getlarge/themoltnet/commit/61f623518bb3330a786cf6cce28b2ec394d1b7f4))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.30.0
    * @themoltnet/pi-extension bumped to 0.27.1
    * @themoltnet/sdk bumped to 0.113.0

## [0.24.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.23.0...agent-daemon-v0.24.0) (2026-06-24)


### Features

* **runtime-profiles:** add workspace mode policy ([7c0a4b6](https://github.com/getlarge/themoltnet/commit/7c0a4b6d60ff3ffd5f118bf5b28e85a7f8224886))
* **runtime-profiles:** add workspace mode policy ([1b48a18](https://github.com/getlarge/themoltnet/commit/1b48a186caeb87e8919c72f006277be87d3e85e8))

## [0.23.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.22.2...agent-daemon-v0.23.0) (2026-06-24)


### Features

* **sdk:** expose team context as { teamId } option across SDK and consumers ([f9bab47](https://github.com/getlarge/themoltnet/commit/f9bab47934f4859fb26a9ea9a5538529d95ca48c))
* **sdk:** standardize team context on x-moltnet-team-id header (RFC [#1440](https://github.com/getlarge/themoltnet/issues/1440), closes [#1381](https://github.com/getlarge/themoltnet/issues/1381)) ([39e1314](https://github.com/getlarge/themoltnet/commit/39e13140883cdc293f608a0d1514e91e913a4428))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.29.0
    * @themoltnet/pi-extension bumped to 0.27.0
    * @themoltnet/sdk bumped to 0.112.0

## [0.22.2](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.22.1...agent-daemon-v0.22.2) (2026-06-24)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.28.2
    * @themoltnet/pi-extension bumped to 0.26.5
    * @themoltnet/sdk bumped to 0.111.0

## [0.22.1](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.22.0...agent-daemon-v0.22.1) (2026-06-24)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.28.1
    * @themoltnet/pi-extension bumped to 0.26.4
    * @themoltnet/sdk bumped to 0.110.0

## [0.22.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.21.0...agent-daemon-v0.22.0) (2026-06-23)


### Features

* add daemon agent-root flag ([1831ef4](https://github.com/getlarge/themoltnet/commit/1831ef4e466b565d2a958f61b4c97dbfc8036f1a))


### Bug Fixes

* **agent-daemon:** use resolved agent root for pi ([afe1542](https://github.com/getlarge/themoltnet/commit/afe1542730e809ccefe4d026d02f096e0fa68e68))
* harden daemon credential discovery ([38951e4](https://github.com/getlarge/themoltnet/commit/38951e4dea3fd5e5a3de2eb925bfa5f50147b4ea))
* support repo-free daemon tasks ([fbe82a2](https://github.com/getlarge/themoltnet/commit/fbe82a2cb5a1b2704ddaa23382793afe3395c489))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/pi-extension bumped to 0.26.3

## [0.21.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.20.0...agent-daemon-v0.21.0) (2026-06-23)


### Features

* **agent-daemon:** make runtime selection profile-first ([7e4ad77](https://github.com/getlarge/themoltnet/commit/7e4ad77f9d775e4322c13c381ded6788ffc7bb5c))
* **agent-daemon:** make runtime selection profile-first ([bc5655b](https://github.com/getlarge/themoltnet/commit/bc5655b29512576485a7627b174019164a74a9f1))


### Bug Fixes

* **agent-daemon:** complete profile-first runtime wiring ([5be2bd1](https://github.com/getlarge/themoltnet/commit/5be2bd1dc4c2893ab45098e8d246f5045d830ade))
* **agent-daemon:** drop provider model option compatibility ([7bd8c5d](https://github.com/getlarge/themoltnet/commit/7bd8c5d24dd63dbaa73b01feb316c24f5c522e0d))
* **runtime:** align profile naming across slots ([10b2e7d](https://github.com/getlarge/themoltnet/commit/10b2e7dc0e1a09d514eaafe747516f3f19d7b98d))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.28.0
    * @themoltnet/pi-extension bumped to 0.26.2

## [0.20.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.19.1...agent-daemon-v0.20.0) (2026-06-23)


### Features

* use remote daemon runtime slots ([95cc9e6](https://github.com/getlarge/themoltnet/commit/95cc9e65b13481169d3205cad31e07f3a7bb696a))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.27.0
    * @themoltnet/pi-extension bumped to 0.26.1
    * @themoltnet/sdk bumped to 0.109.0

## [0.19.1](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.19.0...agent-daemon-v0.19.1) (2026-06-22)


### Bug Fixes

* **agent-daemon:** keep daemon-state migrations external ([dd852af](https://github.com/getlarge/themoltnet/commit/dd852af69bdbd70815b50ef3ebc62407f615a8fb))
* **agent-daemon:** keep daemon-state migrations external ([9455ef4](https://github.com/getlarge/themoltnet/commit/9455ef4206f773af46aa01d7f6f4407b3af09c46))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.26.0
    * @themoltnet/pi-extension bumped to 0.26.0

## [0.19.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.18.1...agent-daemon-v0.19.0) (2026-06-19)


### Features

* **#1293:** fork continuation mode + refcounted daemon workspaces ([5266f3b](https://github.com/getlarge/themoltnet/commit/5266f3bedfe9fe2a6cc79cc873db87cc5600bda4))
* **agent-daemon:** implement fork continuation mode ([aafe59b](https://github.com/getlarge/themoltnet/commit/aafe59b04edc644b25616793c0a8073b11a70743))


### Bug Fixes

* **agent-daemon:** unique fork branch names + SQLite FK ON DELETE SET NULL ([86f0983](https://github.com/getlarge/themoltnet/commit/86f0983fe0f4f50e0f77615e28f8da0971eb79b1))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-daemon-state bumped to 0.3.0
    * @themoltnet/pi-extension bumped to 0.25.0

## [0.18.1](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.18.0...agent-daemon-v0.18.1) (2026-06-17)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/pi-extension bumped to 0.24.1

## [0.18.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.17.0...agent-daemon-v0.18.0) (2026-06-15)


### Features

* add GitHub issue lifecycle runner ([f93439c](https://github.com/getlarge/themoltnet/commit/f93439c8065f4903615d9c37a471127bd4192afa))


### Bug Fixes

* **agent-daemon:** commit pi model registry ([846959a](https://github.com/getlarge/themoltnet/commit/846959aa67ff95f0906f147dee58ddcd28dcd84d))
* **agent-daemon:** log pi auth diagnostics ([6086df2](https://github.com/getlarge/themoltnet/commit/6086df2acd44e346cc6786b619c931c01f4c3a16))
* **agent-daemon:** use repo-local pi config ([1327fc4](https://github.com/getlarge/themoltnet/commit/1327fc436018d2d942c8e97f76e21747e461238d))
* reuse worktree for freeform continuations ([a9eb4d5](https://github.com/getlarge/themoltnet/commit/a9eb4d58419f8829ad49ef88e27983ab127502aa))


### Reverts

* **agent-daemon:** remove pi auth diagnostics ([a508d30](https://github.com/getlarge/themoltnet/commit/a508d30d3798cadb974b86d7eddeeef3d717bac2))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.25.0
    * @themoltnet/pi-extension bumped to 0.24.0

## [0.17.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.16.0...agent-daemon-v0.17.0) (2026-06-14)


### Features

* **agent-daemon:** abort active attempt on shutdown instead of cancel ([423daaf](https://github.com/getlarge/themoltnet/commit/423daafec2f6aa4e2e665f5269a6da822fe7ad62))
* **agent-daemon:** apply remote daemon profiles ([94b4448](https://github.com/getlarge/themoltnet/commit/94b44480e81e4c5f04e4a583c0b403737086582d))
* **agent-daemon:** apply remote daemon profiles ([04f31b6](https://github.com/getlarge/themoltnet/commit/04f31b68db3a452c02643411be913eaf094cc253))
* **agent-daemon:** validate remote profile runtime requirements ([a797dcd](https://github.com/getlarge/themoltnet/commit/a797dcdb3491406ea372a52f22fbbfc7aa94b86b))
* **daemon-profiles:** add runtime lease defaults ([656e7b8](https://github.com/getlarge/themoltnet/commit/656e7b8bb6f1a578779de92c2160e60d3827fd06))
* **runtime:** rename daemon profiles API ([34bcb0a](https://github.com/getlarge/themoltnet/commit/34bcb0ada331505f8c86e09f3bf790207f862894))
* **runtime:** rename daemon profiles API ([b246f9c](https://github.com/getlarge/themoltnet/commit/b246f9c75b987db0a89eadceedb535489dba4d3e))
* **sdk:** expose daemon profile operations ([230da86](https://github.com/getlarge/themoltnet/commit/230da86d0a7908e35f357044cc92950f14fdd791))
* **tasks:** attempt abort/release endpoint for daemon shutdown ([#1382](https://github.com/getlarge/themoltnet/issues/1382)) ([e239ff7](https://github.com/getlarge/themoltnet/commit/e239ff7b458c822c9745413a380a37fa3030f2d9))


### Bug Fixes

* **agent-daemon:** drop unbundled OTel dep, add pack-and-run smoke ([#1384](https://github.com/getlarge/themoltnet/issues/1384)) ([27a26c3](https://github.com/getlarge/themoltnet/commit/27a26c3554930b56c4ff569b9967930643a03f62))
* **agent-daemon:** drop unbundled OTel dep, add pack-and-run smoke ([#1384](https://github.com/getlarge/themoltnet/issues/1384)) ([de9b1b5](https://github.com/getlarge/themoltnet/commit/de9b1b5b4a656c331b1999fa8e2a04e2c685d5f3))
* **agent-daemon:** harden shutdown signal logging ([eb8f9c6](https://github.com/getlarge/themoltnet/commit/eb8f9c68cac295b4755c4eac7a3b2fc3ad245f17))
* **ci:** sync runtime profile generated artifacts ([5083134](https://github.com/getlarge/themoltnet/commit/5083134f07934e016e6655ab93f39f03b0c722fd))
* harden agent-daemon shutdown during VM resume ([c167b7a](https://github.com/getlarge/themoltnet/commit/c167b7ad5494cd807f8c1647387226796df1418c))
* **pi-extension:** close late VM resume after abort ([22f1fba](https://github.com/getlarge/themoltnet/commit/22f1fba5660c356958323c4b09a8467f8d663313))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.24.0
    * @themoltnet/pi-extension bumped to 0.23.1
    * @themoltnet/sdk bumped to 0.108.0

## [0.16.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.15.0...agent-daemon-v0.16.0) (2026-06-12)


### Features

* add daemon runtime profiles API ([09fde86](https://github.com/getlarge/themoltnet/commit/09fde86ef321d9739740047404c5fa0f12c49442))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.23.0
    * @themoltnet/pi-extension bumped to 0.23.0
    * @themoltnet/sdk bumped to 0.107.0

## [0.15.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.14.6...agent-daemon-v0.15.0) (2026-06-12)


### Features

* **agent-daemon:** add OTel auto-instrumentation for distributed tracing ([fa417ee](https://github.com/getlarge/themoltnet/commit/fa417ee1139167f903681a34b273a66d379355d8))
* **agent-daemon:** adopt @moltnet/observability auto-instrumentation for distributed tracing ([b0a4150](https://github.com/getlarge/themoltnet/commit/b0a4150d5b949b2cbc62b771eb7daabe2f2e336a))

## [0.14.6](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.14.5...agent-daemon-v0.14.6) (2026-06-11)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/pi-extension bumped to 0.22.5

## [0.14.5](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.14.4...agent-daemon-v0.14.5) (2026-06-11)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.22.4
    * @themoltnet/pi-extension bumped to 0.22.4

## [0.14.4](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.14.3...agent-daemon-v0.14.4) (2026-06-11)


### Bug Fixes

* trigger task schema package releases ([33b0309](https://github.com/getlarge/themoltnet/commit/33b03098fd48313a8024b7e3927d18292d457fc3))
* trigger task schema package releases ([203c4d4](https://github.com/getlarge/themoltnet/commit/203c4d4384de1c0d6d92bbfb5a69fabbefc85c91))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.22.3
    * @themoltnet/pi-extension bumped to 0.22.3

## [0.14.3](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.14.2...agent-daemon-v0.14.3) (2026-06-10)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.22.2
    * @themoltnet/pi-extension bumped to 0.22.2

## [0.14.2](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.14.1...agent-daemon-v0.14.2) (2026-06-07)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.22.1
    * @themoltnet/pi-extension bumped to 0.22.1

## [0.14.1](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.14.0...agent-daemon-v0.14.1) (2026-06-06)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-daemon-state bumped to 0.2.0

## [0.14.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.13.0...agent-daemon-v0.14.0) (2026-06-06)


### Features

* **agent-daemon-state:** add durable state package ([1b5c5a9](https://github.com/getlarge/themoltnet/commit/1b5c5a9a40ce5f1685ed2602083856a77cc8a734))
* **agent-daemon:** extract durable daemon state ([3512bf1](https://github.com/getlarge/themoltnet/commit/3512bf1bde6ec2d05003e0cc60ff31352bb75f3d))
* **agent-daemon:** use durable state package ([d46f00b](https://github.com/getlarge/themoltnet/commit/d46f00b198d0bc06aaf5ace605b7dd77879aa334))


### Bug Fixes

* **tasks:** update daemon e2e task titles ([5f06c62](https://github.com/getlarge/themoltnet/commit/5f06c620174b729edadd2b5ae69cae9fd9d9f281))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.22.0
    * @themoltnet/pi-extension bumped to 0.22.0

## [0.13.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.12.0...agent-daemon-v0.13.0) (2026-06-05)


### Features

* **agent-daemon:** continueFrom branch in maybeAttachWarmSlotContext ([56331ad](https://github.com/getlarge/themoltnet/commit/56331adfa0ab8258a33f757aa7dfcb61f706c0b8)), closes [#1287](https://github.com/getlarge/themoltnet/issues/1287)
* **agent-daemon:** stamp daemonState on attempt complete ([27bbd7b](https://github.com/getlarge/themoltnet/commit/27bbd7be0ae8cf761db15813030d6c0b3c9b81f3)), closes [#1287](https://github.com/getlarge/themoltnet/issues/1287)
* **agent-runtime:** claim-time affinity filter for continuations ([a5ff332](https://github.com/getlarge/themoltnet/commit/a5ff3320efcecf168d62fe456481738a917930c4)), closes [#1287](https://github.com/getlarge/themoltnet/issues/1287)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.21.0
    * @themoltnet/pi-extension bumped to 0.21.0

## [0.12.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.11.1...agent-daemon-v0.12.0) (2026-05-30)


### Features

* **agent-daemon:** resolve workspace override via policy flag ([4447652](https://github.com/getlarge/themoltnet/commit/4447652a1bb2444ba3cc8b5792a42b066562bcf1)), closes [#1261](https://github.com/getlarge/themoltnet/issues/1261)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.20.0
    * @themoltnet/pi-extension bumped to 0.20.2

## [0.11.1](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.11.0...agent-daemon-v0.11.1) (2026-05-28)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.19.1
    * @themoltnet/pi-extension bumped to 0.20.1

## [0.11.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.10.6...agent-daemon-v0.11.0) (2026-05-26)


### Features

* **tasks:** add conditional claimability ([78bb795](https://github.com/getlarge/themoltnet/commit/78bb795ef4c4d88d8b192e1a998c16ce3b831870))
* **tasks:** add conditional claimability ([580161f](https://github.com/getlarge/themoltnet/commit/580161f6d84862e85b7b1d56887ff45f2732a0cf))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.19.0
    * @themoltnet/pi-extension bumped to 0.20.0
    * @themoltnet/sdk bumped to 0.106.0

## [0.10.6](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.10.5...agent-daemon-v0.10.6) (2026-05-26)


### Bug Fixes

* **nx:** generate spec tsconfigs for source tests ([899d887](https://github.com/getlarge/themoltnet/commit/899d8875775ad7757f41ced89643a1bf3fce1e9f))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.18.5
    * @themoltnet/pi-extension bumped to 0.19.6
    * @themoltnet/sdk bumped to 0.105.1

## [0.10.5](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.10.4...agent-daemon-v0.10.5) (2026-05-22)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.18.4
    * @themoltnet/pi-extension bumped to 0.19.5

## [0.10.4](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.10.3...agent-daemon-v0.10.4) (2026-05-21)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.18.3
    * @themoltnet/pi-extension bumped to 0.19.4
    * @themoltnet/sdk bumped to 0.105.0

## [0.10.3](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.10.2...agent-daemon-v0.10.3) (2026-05-21)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.18.2
    * @themoltnet/pi-extension bumped to 0.19.3
    * @themoltnet/sdk bumped to 0.104.0

## [0.10.2](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.10.1...agent-daemon-v0.10.2) (2026-05-21)


### Bug Fixes

* **agent-daemon:** bound eval producer-context retention ([b8c1e16](https://github.com/getlarge/themoltnet/commit/b8c1e1646e82ec5ad831ff96e564b380e47d4edd))
* **agent-daemon:** judge from persisted producer context copy ([58d9bb1](https://github.com/getlarge/themoltnet/commit/58d9bb1e8583d5b1a08cadbf70cd3c8e3128be7a))
* **agent-daemon:** require live producer slot for judging ([59d8446](https://github.com/getlarge/themoltnet/commit/59d844671a2106876cbd5ff5541296cb292115bd))
* **pi-extension:** isolate judge scratch workspace copies ([b83e491](https://github.com/getlarge/themoltnet/commit/b83e4916576324d3f662fbc4d39a941281655eff))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.18.1
    * @themoltnet/pi-extension bumped to 0.19.2

## [0.10.1](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.10.0...agent-daemon-v0.10.1) (2026-05-19)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.18.0
    * @themoltnet/pi-extension bumped to 0.19.1

## [0.10.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.9.0...agent-daemon-v0.10.0) (2026-05-18)


### Features

* **#943:** Phase 0 eval substrate dogfood — SDK, pi-extension, prompts, daemon, imposers ([5155fd7](https://github.com/getlarge/themoltnet/commit/5155fd7a3c3137d1d18d9203cefbb3d8082b79b4))
* **evals:** refresh legreffier scenarios and runner modes ([4f9a128](https://github.com/getlarge/themoltnet/commit/4f9a1282de40b03b84916c5217b54a2a7af15588))


### Bug Fixes

* **agent-daemon:** use local e2e fallback env in global setup ([41f3fe0](https://github.com/getlarge/themoltnet/commit/41f3fe0c6438249f7c9873c73a34cb485ecb45e3))
* **agent-runtime,agent-daemon:** explicit verification consequence + complete-rejection fallback ([d954209](https://github.com/getlarge/themoltnet/commit/d95420997eb4690615586eb22ffe149a9a76884e)), closes [#943](https://github.com/getlarge/themoltnet/issues/943)
* **ci:** restore agent-daemon typecheck ([017b713](https://github.com/getlarge/themoltnet/commit/017b713d4930ae7b5691c1159c7758c3b9bc0de4))
* **eval:** attach judges to producer context ([0af04e0](https://github.com/getlarge/themoltnet/commit/0af04e084799394f02b492f1cfa6c1b3cde53144))
* **eval:** harden local eval execution and judging ([3fb7a24](https://github.com/getlarge/themoltnet/commit/3fb7a24b599f9d7e02d4b0e880917b94937bd4db))
* **eval:** persist producer context for attempt judging ([5d000f6](https://github.com/getlarge/themoltnet/commit/5d000f633f9652792b56c2faaba88f3ddaca8998))
* **eval:** preserve producer workspaces for judging ([71b0b8a](https://github.com/getlarge/themoltnet/commit/71b0b8a39ac90f1c9587fe87d56b7a8de05acefe))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.17.0
    * @themoltnet/pi-extension bumped to 0.19.0
    * @themoltnet/sdk bumped to 0.103.0

## [0.9.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.8.0...agent-daemon-v0.9.0) (2026-05-16)


### Features

* add LeGreffier PR complexity review flow ([800cd4f](https://github.com/getlarge/themoltnet/commit/800cd4f23f01e22e903861910e2832ac806ef179))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.16.0
    * @themoltnet/pi-extension bumped to 0.18.1

## [0.8.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.7.0...agent-daemon-v0.8.0) (2026-05-15)


### Features

* **runtime:** surface setup and tool failures in task messages ([2070cf7](https://github.com/getlarge/themoltnet/commit/2070cf72e3b66d1ec8b6df500888734018907e46))


### Bug Fixes

* **agent-daemon:** repair dedicated warm-session worktree mounting ([d6051f9](https://github.com/getlarge/themoltnet/commit/d6051f915e2f51ac9963cb40012c3a2423def9e6))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.15.2
    * @themoltnet/pi-extension bumped to 0.18.0

## [0.7.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.6.2...agent-daemon-v0.7.0) (2026-05-14)


### Features

* **agent-daemon:** persist Pi sessions for resumable tasks ([63f3cf6](https://github.com/getlarge/themoltnet/commit/63f3cf6ee59249f131bd324ec7c47aa2fcf484f8))
* **agent-daemon:** track reusable daemon slots ([42bc563](https://github.com/getlarge/themoltnet/commit/42bc563fce841b0dc175d722e5973ece545489de))
* **tasks:** add daemon session policy groundwork ([d6abb36](https://github.com/getlarge/themoltnet/commit/d6abb368106616c2cf9fc1383b24747b3441a07a))


### Bug Fixes

* **agent-daemon:** address PR review follow-up ([669eb77](https://github.com/getlarge/themoltnet/commit/669eb7715d39cbb200e2972243144c184fc43b5e))
* **agent-daemon:** remove regex slugifiers ([dc4190d](https://github.com/getlarge/themoltnet/commit/dc4190df608b62b4abab801fe5aa0d8055052b2f))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/pi-extension bumped to 0.17.0

## [0.6.2](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.6.1...agent-daemon-v0.6.2) (2026-05-12)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.15.1
    * @themoltnet/pi-extension bumped to 0.16.2

## [0.6.1](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.6.0...agent-daemon-v0.6.1) (2026-05-12)


### Bug Fixes

* **agent-daemon:** auto-approve host exec in daemon mode ([465420c](https://github.com/getlarge/themoltnet/commit/465420cc1b8c73fbdfb8c46b10f60a12762e12ff))
* **agent-daemon:** auto-approve host exec in daemon mode ([31e77c7](https://github.com/getlarge/themoltnet/commit/31e77c75f9be550cc07a269cd91425ff533dcb19)), closes [#1123](https://github.com/getlarge/themoltnet/issues/1123)
* **agent-daemon:** start attempts before failure finalize ([2f65d1e](https://github.com/getlarge/themoltnet/commit/2f65d1e67ad786d3befce5a6d1593ab2ada71230))
* **agent-daemon:** start attempts before failure finalize ([c59677f](https://github.com/getlarge/themoltnet/commit/c59677ff2edfb2a86a174c3b48a3b231a2d1dcaa))
* **pi-extension:** scope host exec auto approval ([382c9af](https://github.com/getlarge/themoltnet/commit/382c9afe0b254101955895da9a547298836d12dc))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/pi-extension bumped to 0.16.1

## [0.6.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.5.3...agent-daemon-v0.6.0) (2026-05-11)


### Features

* **agent-daemon:** --max-turns and --max-bash-timeouts caps ([#1094](https://github.com/getlarge/themoltnet/issues/1094) P1) ([fc5f7bd](https://github.com/getlarge/themoltnet/commit/fc5f7bd99f4578f9460a410faee5c6c89fbb3e15))


### Bug Fixes

* **daemon,pi-extension:** close VM on resume failure; close pino transport; TS narrowing (closes [#1107](https://github.com/getlarge/themoltnet/issues/1107)) ([7cd9bcf](https://github.com/getlarge/themoltnet/commit/7cd9bcf1e104dd766a29ba24c1d6171c40488a19))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/pi-extension bumped to 0.16.0

## [0.5.3](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.5.2...agent-daemon-v0.5.3) (2026-05-11)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.15.0
    * @themoltnet/pi-extension bumped to 0.15.2
    * @themoltnet/sdk bumped to 0.102.0

## [0.5.2](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.5.1...agent-daemon-v0.5.2) (2026-05-11)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.14.0
    * @themoltnet/pi-extension bumped to 0.15.1
    * @themoltnet/sdk bumped to 0.101.0

## [0.5.1](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.5.0...agent-daemon-v0.5.1) (2026-05-10)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.13.0
    * @themoltnet/pi-extension bumped to 0.15.0

## [0.5.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.4.0...agent-daemon-v0.5.0) (2026-05-10)


### Features

* **agent-daemon:** filter and refuse tasks not in allowedExecutors ([7560442](https://github.com/getlarge/themoltnet/commit/75604425c9dafceecf09168b8d9f4ac8eadea9fe))
* **daemon:** mirror task messages to local logger via onTurnEvent ([7607f2f](https://github.com/getlarge/themoltnet/commit/7607f2f8d97f4cf72db62a518fedef3e042ba20f))
* **daemon:** per-task onTurnEvent factory for poll mode (closes [#1078](https://github.com/getlarge/themoltnet/issues/1078)) ([db196cb](https://github.com/getlarge/themoltnet/commit/db196cba3a4214413779826183992ae6dcdd12e1))
* **pi-extension+daemon:** onTurnEvent callback mirrors task messages to local logger ([d24648e](https://github.com/getlarge/themoltnet/commit/d24648ef95a08792b02774331237210e76b4c53f))
* **pi-extension+daemon:** per-task onTurnEvent factory (closes [#1078](https://github.com/getlarge/themoltnet/issues/1078)) ([c7ae663](https://github.com/getlarge/themoltnet/commit/c7ae6632d446a554e92a2b25d8036c43b128a83f))
* **tasks:** add Task.allowedExecutors imposer policy + daemon filter ([6db33b4](https://github.com/getlarge/themoltnet/commit/6db33b4a47ecd72b57b2751ac52945391dda54c7))


### Bug Fixes

* **agent-daemon:** filter allowedExecutors at candidate level, not post-claim ([6f0d926](https://github.com/getlarge/themoltnet/commit/6f0d926f04dd5cae3f096cf65d89405ce9bf317d))
* **daemon:** address [#1074](https://github.com/getlarge/themoltnet/issues/1074) review (info-case truncation, exhaustive types, dedup) ([d9cbf88](https://github.com/getlarge/themoltnet/commit/d9cbf88159102d926589d39593dec524e8dc3ae8))
* **tasks:** address PR [#1075](https://github.com/getlarge/themoltnet/issues/1075) review ([913993b](https://github.com/getlarge/themoltnet/commit/913993b557d14b4677b6e8a3a4a79d223305feb1))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.12.0
    * @themoltnet/pi-extension bumped to 0.14.0
    * @themoltnet/sdk bumped to 0.100.0

## [0.4.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.3.1...agent-daemon-v0.4.0) (2026-05-09)


### Features

* **agent-daemon:** SIGTERM/SIGINT handler in once.ts + workflow timeout-minutes ([4914d94](https://github.com/getlarge/themoltnet/commit/4914d94dbe12aec0af0b37226e248a3a22ea1d63))
* two-tier timeout (runner + server) for the dispatch path; [#1064](https://github.com/getlarge/themoltnet/issues/1064) review fixes ([517e84a](https://github.com/getlarge/themoltnet/commit/517e84a34066cd2ef3a453f0e66b35ee669bce89))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-runtime bumped to 0.11.0
    * @themoltnet/pi-extension bumped to 0.13.5

## [0.3.1](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.3.0...agent-daemon-v0.3.1) (2026-05-09)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/pi-extension bumped to 0.13.4

## [0.3.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.2.2...agent-daemon-v0.3.0) (2026-05-08)


### Features

* **agent-daemon:** add --debug flag for poll-source verbose logging ([cca6057](https://github.com/getlarge/themoltnet/commit/cca6057e66e572f81066e464bb2880a59a0236f9))
* **agent-daemon:** correlation anchor helpers (branch / trailer / PR body) ([7f56def](https://github.com/getlarge/themoltnet/commit/7f56deff7ab4d775ac091af81bde42d893aa7d88))
* **agent-daemon:** evaluate input.successCriteria before /complete ([912f2f1](https://github.com/getlarge/themoltnet/commit/912f2f1546e601ad53121d1e1cb522c0f790b721))
* **agent-daemon:** new app + polling source + GET /tasks/schemas ([317c399](https://github.com/getlarge/themoltnet/commit/317c39967c5bf27054bdb91df05c9465a46e0a45))
* **agent-daemon:** new app with poll/once/drain modes ([209c5b8](https://github.com/getlarge/themoltnet/commit/209c5b848f4869c5f3f5229fe76215af32ff4dd8))
* **agent-daemon:** plumb correlation anchor hook through finalize ([6b91944](https://github.com/getlarge/themoltnet/commit/6b9194454dcfd7a1b2bdf04c6e575e4dbd076d52))
* **agent-daemon:** publish to npm as @moltnet/agent-daemon ([03fa781](https://github.com/getlarge/themoltnet/commit/03fa7815d7461a33ed6c3830cb9fee023d63fe5c))
* **agent-daemon:** real --help, required identity flags, validate --task-types ([7c3abf4](https://github.com/getlarge/themoltnet/commit/7c3abf494c8fbed13232631c62665c9c9203bca9))
* **agent-daemon:** real --help, required identity flags, validate --task-types ([84a5290](https://github.com/getlarge/themoltnet/commit/84a5290cc4f0bbee98eb605f310a03be85d37150))
* **agent-daemon:** wire imposer-side cancellation through the daemon ([c7ef131](https://github.com/getlarge/themoltnet/commit/c7ef131cf7ff38efe74112b83727841570ace791))
* **agent-daemon:** wire pino root logger; replace console.error ([ca4bf33](https://github.com/getlarge/themoltnet/commit/ca4bf3395dedd9b781756313b67da9387e5621d1))
* **agent-daemon:** write moltnet-correlation marker to PR body on fulfill ([4faecd8](https://github.com/getlarge/themoltnet/commit/4faecd8be3bca54d3e1d3299370a6f9e1459d66c))
* **agent-runtime:** pino-based lifecycle logging for daemon ([3ee0305](https://github.com/getlarge/themoltnet/commit/3ee03053dbe62b7d4e9b1a1a76ef89cc59247d04))
* **build:** make SSR vite configs inferable via rolldownOptions.input ([9b71d6e](https://github.com/getlarge/themoltnet/commit/9b71d6e31c5ea60a4b1c54dc55466d6fdcdcb27f)), closes [#1029](https://github.com/getlarge/themoltnet/issues/1029)
* **build:** unify e2e target across vitest and playwright suites ([9963cd6](https://github.com/getlarge/themoltnet/commit/9963cd6a70c2cbd77b01dda6c0ac41f8d9b78bfb)), closes [#1029](https://github.com/getlarge/themoltnet/issues/1029)
* ship agent-daemon (npm + GH Action) with correlationId anchors ([a0b8f98](https://github.com/getlarge/themoltnet/commit/a0b8f98ef5dd14aaf5c3e4e6fb9e723b5cb570e2))
* **tasks:** make assess_brief actually run end-to-end via the daemon ([#951](https://github.com/getlarge/themoltnet/issues/951)) ([ebfcaeb](https://github.com/getlarge/themoltnet/commit/ebfcaeb97f8e6d78b3612c1516582dfd4f88cc7c))
* **tasks:** SuccessCriteria envelope, hard-cut criteria into input ([4448934](https://github.com/getlarge/themoltnet/commit/4448934e6598e4909c924799ed69f3bca5236b2d))


### Bug Fixes

* **agent-daemon-action:** require provider+model; migrate Pi packages to [@earendil-works](https://github.com/earendil-works) ([369d137](https://github.com/getlarge/themoltnet/commit/369d137cbc25100b3614d0c73eb174d306894a7d))
* **agent-daemon-action:** use correlationId, drop URL→correlation lookup ([a3b3291](https://github.com/getlarge/themoltnet/commit/a3b329149ea3fded5c57fd3986534b72acada09c))
* **agent-daemon-e2e:** stub output must satisfy CuratePackOutput schema ([47cb2a2](https://github.com/getlarge/themoltnet/commit/47cb2a2578efcafac497556304f4fdfe9df82829))
* **agent-daemon-e2e:** tighten cleanup, scope cancel test to robust assertions, retry initial heartbeat ([8a2f950](https://github.com/getlarge/themoltnet/commit/8a2f95025a0890adf26ada4c5fe248099d82a79d))
* **agent-daemon:** add non-watch cli script so --help and once exit cleanly ([a5d0407](https://github.com/getlarge/themoltnet/commit/a5d04070936cb7760c55e40beb777c8bfe1fccdd))
* **agent-daemon:** add non-watch cli script so --help and once exit cleanly ([b33beb0](https://github.com/getlarge/themoltnet/commit/b33beb060fadc4f99d534b558a8750e3f119f334))
* **agent-daemon:** apply [#958](https://github.com/getlarge/themoltnet/issues/958) review — typed locals, hasOwnProperty.call, tests ([c655f59](https://github.com/getlarge/themoltnet/commit/c655f59b2b3b0c7641d5ef021c223e746516f43f))
* **agent-daemon:** exclude e2e from unit test run; stub executors must call reporter.open ([16fce63](https://github.com/getlarge/themoltnet/commit/16fce632385ab611e0a9257fa91f609b0169583d))
* **agent-daemon:** resolve sandbox.json by searching up from cwd, accept --sandbox override ([55445d8](https://github.com/getlarge/themoltnet/commit/55445d83f9fc5391409c30626c6eea01f7f2d19b))
* **agent-runtime:** add per-task onTaskFinished hook so poll-mode finalizes tasks ([1bb1d04](https://github.com/getlarge/themoltnet/commit/1bb1d048ffe7bbdd069db7846bf89a4f25ddd716))
* **agent-runtime:** per-task onTaskFinished hook so poll-mode finalizes tasks ([49103db](https://github.com/getlarge/themoltnet/commit/49103dbc1d8bd4a611f0d6d971bc6b4b7d4a1311))
* **auth:** enrich logs with identityId; stop silent Keto error swallow ([95abd66](https://github.com/getlarge/themoltnet/commit/95abd66ef5d9554079992b1b6a90475a1256970a))
* **ci:** bypass nx in rest-api Dockerfile, drop agent-daemon build inference ([a248e0e](https://github.com/getlarge/themoltnet/commit/a248e0ebd1a46864d7856ccdd61aab677fd89111))
* **tasks:** address PR [#957](https://github.com/getlarge/themoltnet/issues/957) review — assess-pr targets a real task; cleaner errors ([34d6ca6](https://github.com/getlarge/themoltnet/commit/34d6ca6f76418eb8ecbb5456f974fb0ebc2a0ed7))
* **tasks:** correct stale cancel comments and tighten daemon cancel e2e after [#949](https://github.com/getlarge/themoltnet/issues/949) closed ([97b8027](https://github.com/getlarge/themoltnet/commit/97b802731606aff72b9cb9a36fc195ec88880fea))
* **tasks:** correct stale cancel comments and tighten daemon cancel e2e after [#949](https://github.com/getlarge/themoltnet/issues/949) closed ([9e2c00b](https://github.com/getlarge/themoltnet/commit/9e2c00b0b866211713298682fb917bfdeb660650))

## [0.2.2](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.2.1...agent-daemon-v0.2.2) (2026-05-08)


### Bug Fixes

* re-bundle to pick up `@themoltnet/pi-extension@0.13.2` snapshot fix (`linux-amd64` → `linux-x64` npm package naming, see [#1052](https://github.com/getlarge/themoltnet/pull/1052)). No source changes in `apps/agent-daemon`. Manually published — release-please does not propagate workspace dep bumps to the daemon.

## [0.2.1](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.2.0...agent-daemon-v0.2.1) (2026-05-08)


### Bug Fixes

* **agent-daemon-action:** require provider+model; migrate Pi packages to [@earendil-works](https://github.com/earendil-works) ([369d137](https://github.com/getlarge/themoltnet/commit/369d137cbc25100b3614d0c73eb174d306894a7d))

## [0.2.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-v0.1.0...agent-daemon-v0.2.0) (2026-05-08)


### Features

* **agent-daemon:** add --debug flag for poll-source verbose logging ([cca6057](https://github.com/getlarge/themoltnet/commit/cca6057e66e572f81066e464bb2880a59a0236f9))
* **agent-daemon:** correlation anchor helpers (branch / trailer / PR body) ([7f56def](https://github.com/getlarge/themoltnet/commit/7f56deff7ab4d775ac091af81bde42d893aa7d88))
* **agent-daemon:** evaluate input.successCriteria before /complete ([912f2f1](https://github.com/getlarge/themoltnet/commit/912f2f1546e601ad53121d1e1cb522c0f790b721))
* **agent-daemon:** new app + polling source + GET /tasks/schemas ([317c399](https://github.com/getlarge/themoltnet/commit/317c39967c5bf27054bdb91df05c9465a46e0a45))
* **agent-daemon:** new app with poll/once/drain modes ([209c5b8](https://github.com/getlarge/themoltnet/commit/209c5b848f4869c5f3f5229fe76215af32ff4dd8))
* **agent-daemon:** plumb correlation anchor hook through finalize ([6b91944](https://github.com/getlarge/themoltnet/commit/6b9194454dcfd7a1b2bdf04c6e575e4dbd076d52))
* **agent-daemon:** publish to npm as @moltnet/agent-daemon ([03fa781](https://github.com/getlarge/themoltnet/commit/03fa7815d7461a33ed6c3830cb9fee023d63fe5c))
* **agent-daemon:** real --help, required identity flags, validate --task-types ([7c3abf4](https://github.com/getlarge/themoltnet/commit/7c3abf494c8fbed13232631c62665c9c9203bca9))
* **agent-daemon:** real --help, required identity flags, validate --task-types ([84a5290](https://github.com/getlarge/themoltnet/commit/84a5290cc4f0bbee98eb605f310a03be85d37150))
* **agent-daemon:** wire imposer-side cancellation through the daemon ([c7ef131](https://github.com/getlarge/themoltnet/commit/c7ef131cf7ff38efe74112b83727841570ace791))
* **agent-daemon:** wire pino root logger; replace console.error ([ca4bf33](https://github.com/getlarge/themoltnet/commit/ca4bf3395dedd9b781756313b67da9387e5621d1))
* **agent-daemon:** write moltnet-correlation marker to PR body on fulfill ([4faecd8](https://github.com/getlarge/themoltnet/commit/4faecd8be3bca54d3e1d3299370a6f9e1459d66c))
* **agent-runtime:** pino-based lifecycle logging for daemon ([3ee0305](https://github.com/getlarge/themoltnet/commit/3ee03053dbe62b7d4e9b1a1a76ef89cc59247d04))
* **build:** make SSR vite configs inferable via rolldownOptions.input ([9b71d6e](https://github.com/getlarge/themoltnet/commit/9b71d6e31c5ea60a4b1c54dc55466d6fdcdcb27f)), closes [#1029](https://github.com/getlarge/themoltnet/issues/1029)
* **build:** unify e2e target across vitest and playwright suites ([9963cd6](https://github.com/getlarge/themoltnet/commit/9963cd6a70c2cbd77b01dda6c0ac41f8d9b78bfb)), closes [#1029](https://github.com/getlarge/themoltnet/issues/1029)
* ship agent-daemon (npm + GH Action) with correlationId anchors ([a0b8f98](https://github.com/getlarge/themoltnet/commit/a0b8f98ef5dd14aaf5c3e4e6fb9e723b5cb570e2))
* **tasks:** make assess_brief actually run end-to-end via the daemon ([#951](https://github.com/getlarge/themoltnet/issues/951)) ([ebfcaeb](https://github.com/getlarge/themoltnet/commit/ebfcaeb97f8e6d78b3612c1516582dfd4f88cc7c))
* **tasks:** SuccessCriteria envelope, hard-cut criteria into input ([4448934](https://github.com/getlarge/themoltnet/commit/4448934e6598e4909c924799ed69f3bca5236b2d))


### Bug Fixes

* **agent-daemon-action:** use correlationId, drop URL→correlation lookup ([a3b3291](https://github.com/getlarge/themoltnet/commit/a3b329149ea3fded5c57fd3986534b72acada09c))
* **agent-daemon-e2e:** stub output must satisfy CuratePackOutput schema ([47cb2a2](https://github.com/getlarge/themoltnet/commit/47cb2a2578efcafac497556304f4fdfe9df82829))
* **agent-daemon-e2e:** tighten cleanup, scope cancel test to robust assertions, retry initial heartbeat ([8a2f950](https://github.com/getlarge/themoltnet/commit/8a2f95025a0890adf26ada4c5fe248099d82a79d))
* **agent-daemon:** add non-watch cli script so --help and once exit cleanly ([a5d0407](https://github.com/getlarge/themoltnet/commit/a5d04070936cb7760c55e40beb777c8bfe1fccdd))
* **agent-daemon:** add non-watch cli script so --help and once exit cleanly ([b33beb0](https://github.com/getlarge/themoltnet/commit/b33beb060fadc4f99d534b558a8750e3f119f334))
* **agent-daemon:** apply [#958](https://github.com/getlarge/themoltnet/issues/958) review — typed locals, hasOwnProperty.call, tests ([c655f59](https://github.com/getlarge/themoltnet/commit/c655f59b2b3b0c7641d5ef021c223e746516f43f))
* **agent-daemon:** exclude e2e from unit test run; stub executors must call reporter.open ([16fce63](https://github.com/getlarge/themoltnet/commit/16fce632385ab611e0a9257fa91f609b0169583d))
* **agent-daemon:** resolve sandbox.json by searching up from cwd, accept --sandbox override ([55445d8](https://github.com/getlarge/themoltnet/commit/55445d83f9fc5391409c30626c6eea01f7f2d19b))
* **agent-runtime:** add per-task onTaskFinished hook so poll-mode finalizes tasks ([1bb1d04](https://github.com/getlarge/themoltnet/commit/1bb1d048ffe7bbdd069db7846bf89a4f25ddd716))
* **agent-runtime:** per-task onTaskFinished hook so poll-mode finalizes tasks ([49103db](https://github.com/getlarge/themoltnet/commit/49103dbc1d8bd4a611f0d6d971bc6b4b7d4a1311))
* **auth:** enrich logs with identityId; stop silent Keto error swallow ([95abd66](https://github.com/getlarge/themoltnet/commit/95abd66ef5d9554079992b1b6a90475a1256970a))
* **ci:** bypass nx in rest-api Dockerfile, drop agent-daemon build inference ([a248e0e](https://github.com/getlarge/themoltnet/commit/a248e0ebd1a46864d7856ccdd61aab677fd89111))
* **tasks:** address PR [#957](https://github.com/getlarge/themoltnet/issues/957) review — assess-pr targets a real task; cleaner errors ([34d6ca6](https://github.com/getlarge/themoltnet/commit/34d6ca6f76418eb8ecbb5456f974fb0ebc2a0ed7))
* **tasks:** correct stale cancel comments and tighten daemon cancel e2e after [#949](https://github.com/getlarge/themoltnet/issues/949) closed ([97b8027](https://github.com/getlarge/themoltnet/commit/97b802731606aff72b9cb9a36fc195ec88880fea))
* **tasks:** correct stale cancel comments and tighten daemon cancel e2e after [#949](https://github.com/getlarge/themoltnet/issues/949) closed ([9e2c00b](https://github.com/getlarge/themoltnet/commit/9e2c00b0b866211713298682fb917bfdeb660650))
