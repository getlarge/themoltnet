# Changelog

## [1.90.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.89.0...moltnet-api-client-v1.90.0) (2026-12-11)


### Features

* **runtime-policy:** add per-rule environment assignment controls ([#3090](https://github.com/getlarge/themoltnet/issues/3090)) ([aa56e54](https://github.com/getlarge/themoltnet/commit/aa56e54381e3b1a17e2622ddc1f07847bd09ecd8))


### Codegen

* **deps:** update module golang.org/x/net to v0.64.0 [security] ([#3123](https://github.com/getlarge/themoltnet/issues/3123)) ([cc5e415](https://github.com/getlarge/themoltnet/commit/cc5e415cf4d11d6800e0ee46467111d9dc04b025))

## [1.89.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.88.0...moltnet-api-client-v1.89.0) (2026-11-19)


### Codegen

* **api-client:** regenerate specs and clients after dependency bump ([225fe11](https://github.com/getlarge/themoltnet/commit/225fe11d8e89fe948a3b2c953740a9310366f3f1))
* **deps:** lock file maintenance ([4776226](https://github.com/getlarge/themoltnet/commit/477622647b16fe51558df857adedea122d1ebe88))

## [1.88.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.87.0...moltnet-api-client-v1.88.0) (2026-10-28)


### Bug Fixes

* address review round 1 on signing request requesters ([e5c946f](https://github.com/getlarge/themoltnet/commit/e5c946fc100d9fb9474d5892172cbb4fee5673e4))
* **api:** describe a signing request's requester as a PrincipalIdentity ([e7d9238](https://github.com/getlarge/themoltnet/commit/e7d923835e8ba4d9551b19bfe50e975203a76b4b))
* **api:** report entry signature checks through signatureStatus only ([202ef6e](https://github.com/getlarge/themoltnet/commit/202ef6e2479b932cdbe37578b5d7966699cd1974))
* **diary:** record signer provenance on signed entries ([b83cc2a](https://github.com/getlarge/themoltnet/commit/b83cc2a9abda5765805665509fc89d01bdbbcbc0)), closes [#2336](https://github.com/getlarge/themoltnet/issues/2336)
* **signing:** key signing requests on the requester principal ([ec15820](https://github.com/getlarge/themoltnet/commit/ec158205ccaff971b891510cdc16189eeb75a2f1))


### Codegen

* **api-client:** regenerate api-bindings and check them in CI ([9f71b91](https://github.com/getlarge/themoltnet/commit/9f71b910f32dd1bec2478cae00a11e597c1fb953))
* **deps:** update module golang.org/x/net to v0.62.0 [security] ([f638119](https://github.com/getlarge/themoltnet/commit/f638119ddc1e1bcdce6401c7b65d6a3cf001baaf))
* **deps:** update module golang.org/x/net to v0.62.0 [security] ([6042ec3](https://github.com/getlarge/themoltnet/commit/6042ec3a0293669255939efca0caab2925056e51))

## [1.87.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.86.0...moltnet-api-client-v1.87.0) (2026-10-19)


### Features

* **tasks:** report harness cost and per-model usage for attempts ([e7a419d](https://github.com/getlarge/themoltnet/commit/e7a419de342d17deb05e5056a494f384f80eb532))
* **tasks:** report harness cost and per-model usage for attempts ([08f13fd](https://github.com/getlarge/themoltnet/commit/08f13fd7a7a5fcd9e915dfb529bb23938a003c03)), closes [#1412](https://github.com/getlarge/themoltnet/issues/1412)


### Codegen

* integrate concurrent PR 2785 base sync ([e1a97a0](https://github.com/getlarge/themoltnet/commit/e1a97a07b3ab74d236705965729ff0dc8bf6e3a8))

## [1.86.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.85.0...moltnet-api-client-v1.86.0) (2026-10-14)


### Codegen

* **deps:** update compatible Go CLI modules ([16bbcfd](https://github.com/getlarge/themoltnet/commit/16bbcfd98c45dd502583e14794d14f73f00ed861))

## [1.85.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.84.0...moltnet-api-client-v1.85.0) (2026-10-14)


### Bug Fixes

* **openapi:** migrate Swagger 9.9 generated clients ([1dd4440](https://github.com/getlarge/themoltnet/commit/1dd444048814c5b1475d817a41c0f16a96b8f234))
* **openapi:** require signing transition request bodies ([a549c3d](https://github.com/getlarge/themoltnet/commit/a549c3ddf189992f4790b8fde857c2edcac4d441))


### Codegen

* **deps:** update compatible Fastify plugins ([69e02f1](https://github.com/getlarge/themoltnet/commit/69e02f166a5d455cf6ecd8ca668b9702ff375031))
* integrate concurrent PR base synchronization ([6578d8a](https://github.com/getlarge/themoltnet/commit/6578d8af308ae873bc344e35b887c110efc09b25))

## [1.84.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.83.0...moltnet-api-client-v1.84.0) (2026-10-13)


### Bug Fixes

* address review round 2 on classifier execution ([7fbd8d5](https://github.com/getlarge/themoltnet/commit/7fbd8d547c7462bf0d1ce4212c89dbe351557250))
* **runtime:** support classifier providers across agent configuration ([86f44e0](https://github.com/getlarge/themoltnet/commit/86f44e0aa4d6d92a3f0d02fa82152272c2bfebad))


### Codegen

* **deps:** align Go OpenTelemetry modules ([cfb8c77](https://github.com/getlarge/themoltnet/commit/cfb8c779072ee92871d164acf5cd2769fbdbde93))
* **deps:** align Go OpenTelemetry modules ([05de06c](https://github.com/getlarge/themoltnet/commit/05de06ca332a30e30109dca371063d576bdc5360))
* merge main into classifier provider fix ([8ccfcb8](https://github.com/getlarge/themoltnet/commit/8ccfcb8f3684f8238c3d6f5c6a0b90523a4eef62))
* sync main before finalizing PR 2696 ([1389c4f](https://github.com/getlarge/themoltnet/commit/1389c4f8c34bad86098c1d22b88aa2c0bf911983))
* sync main for orphan recovery validation ([dd455cd](https://github.com/getlarge/themoltnet/commit/dd455cdbdd449a43801393e2832551853a1c335f))

## [1.83.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.82.0...moltnet-api-client-v1.83.0) (2026-10-12)


### Features

* **api:** add Durable session storage and classification contracts ([9a06a8d](https://github.com/getlarge/themoltnet/commit/9a06a8dc80ac6232cd3be727ab4c478c27e5d2d7))
* **api:** add Durable storage and classification contracts [1/8] ([3ad3881](https://github.com/getlarge/themoltnet/commit/3ad3881d70de0a5491e3898f8bcf1cae0d95a260))
* **runtime-profiles:** model generation and classification as peers ([923f06b](https://github.com/getlarge/themoltnet/commit/923f06b07f552897ce75312c3e6d81891539b609))
* **tasks:** read and follow Durable conversations [6/8] ([8f2d932](https://github.com/getlarge/themoltnet/commit/8f2d9323f824436e1a29474c53833fbd6880c8c9))


### Bug Fixes

* address review round 2 runtime contracts ([eaeb382](https://github.com/getlarge/themoltnet/commit/eaeb38242c1cc4f617863e8c116ea7c1738c862a))
* keep Go stream telemetry open through body consumption ([398bb9d](https://github.com/getlarge/themoltnet/commit/398bb9dda9f69782e57767cf90095bfc3a54f113))
* **runtime-sessions:** stream verified Durable commits ([5ed63f3](https://github.com/getlarge/themoltnet/commit/5ed63f33b76e3342ddbacadc2367b0577c64370a))


### Codegen

* **api-client:** regenerate conversation read endpoints ([3d7ded4](https://github.com/getlarge/themoltnet/commit/3d7ded4eabd94c39687066f6c40b50964bb4e68b))
* **deps:** update module golang.org/x/net to v0.60.0 [security] ([a3cfcb9](https://github.com/getlarge/themoltnet/commit/a3cfcb92a458a81da3daa879081ecfdc2f978be2))
* **deps:** update module golang.org/x/net to v0.60.0 [security] ([50f8f97](https://github.com/getlarge/themoltnet/commit/50f8f97452069e1cc439d914c2c2f156808654f6))

## [1.82.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.81.0...moltnet-api-client-v1.82.0) (2026-10-02)


### Bug Fixes

* **deps:** patch vulnerable golang.org/x modules ([f929f78](https://github.com/getlarge/themoltnet/commit/f929f7847f4e1b3c51cc7812f347db2abe9ec7e5))
* **deps:** patch vulnerable golang.org/x modules ([db818b7](https://github.com/getlarge/themoltnet/commit/db818b711bf2ea4810c93250dd54f833dcfaa639))

## [1.81.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.80.0...moltnet-api-client-v1.81.0) (2026-09-28)


### Features

* **cli:** agents identity-key rotate ([3ae7bec](https://github.com/getlarge/themoltnet/commit/3ae7beccfa5273a08818e55e93038d604e7b9a8f))


### Bug Fixes

* **rest-api:** report the stored identity key after rotation ([2d428a7](https://github.com/getlarge/themoltnet/commit/2d428a73bf117eda49d9c69e9115d89d6d07b142))
* **rest-api:** validate identity rotation input in its schema ([d0bccb5](https://github.com/getlarge/themoltnet/commit/d0bccb50b2cd1e46f597cac59fffb459cb294864))


### Codegen

* **api-client:** regenerate clients for identity key rotation ([a462cd2](https://github.com/getlarge/themoltnet/commit/a462cd227dbfa150b5590be57f57372aaa624992))

## [1.80.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.79.0...moltnet-api-client-v1.80.0) (2026-09-25)


### Features

* **rest-api:** expose agent-key auth in OpenAPI ([7ac3965](https://github.com/getlarge/themoltnet/commit/7ac396503ded47af2790007a19e35445c95b9326))


### Bug Fixes

* **api-client-go:** recover projectId task list filter dropped by ogen ([109290a](https://github.com/getlarge/themoltnet/commit/109290a16a03e5a7a99579f79737ed826f690304))
* **api-client-go:** recover projectId task list filter dropped by ogen ([ffcb740](https://github.com/getlarge/themoltnet/commit/ffcb74083f70446a3f76a42a5d03ef9de7ff63e5))
* **rest-api:** keep API docs available and document agent keys ([cc5cbe4](https://github.com/getlarge/themoltnet/commit/cc5cbe41e3ebd9097f70a89d36c03ff2746950d8))

## [1.79.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.78.0...moltnet-api-client-v1.79.0) (2026-09-24)


### Bug Fixes

* **auth:** recover token cache and isolate token throttling ([310ae79](https://github.com/getlarge/themoltnet/commit/310ae792ef382b5801e72545b658b2b74321537b))
* **auth:** regenerate Go token response client ([107c3f7](https://github.com/getlarge/themoltnet/commit/107c3f7b8a31f5c593ffb64bb39d7c55a71d4efd))

## [1.78.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.77.0...moltnet-api-client-v1.78.0) (2026-09-23)


### Codegen

* **api-client:** regenerate clients for discovery document fields ([e10948b](https://github.com/getlarge/themoltnet/commit/e10948beb33f35aff9c404521e229dba7f29eee3)), closes [#2437](https://github.com/getlarge/themoltnet/issues/2437)
* remove the landing app from the monorepo ([7a44c44](https://github.com/getlarge/themoltnet/commit/7a44c44f1768c167cef479359761e1635f904082))

## [1.77.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.76.0...moltnet-api-client-v1.77.0) (2026-09-22)


### Bug Fixes

* **oauth:** render native consent in the REST API ([be1eb8b](https://github.com/getlarge/themoltnet/commit/be1eb8b76ac15659a61180d9b18f4452e592bd0b))


### Codegen

* **api:** regenerate OAuth clients ([c56f3ab](https://github.com/getlarge/themoltnet/commit/c56f3abb31cb808b1b1197d88877a7712fa261b5))

## [1.76.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.75.0...moltnet-api-client-v1.76.0) (2026-09-20)


### Features

* **agent-daemon:** desktop-control contract for the Run Center ([1efbb19](https://github.com/getlarge/themoltnet/commit/1efbb1942e3342cb8212b38ffa5f03284b115da7))
* **agent-server:** PKCE enrollment, renewal and Console local control ([38c8e2e](https://github.com/getlarge/themoltnet/commit/38c8e2e0e5cbb84c33f9296cf07019dd2a051f6f))
* **projects:** add team catalogue and project-scoped task claims ([e62f201](https://github.com/getlarge/themoltnet/commit/e62f201b0dbe89682628bf76d15e3091478541d3))


### Bug Fixes

* **projects:** complete routing and migration review follow-ups ([3b0bf7d](https://github.com/getlarge/themoltnet/commit/3b0bf7d1ba1ee03d0c283e86c36cc46935990eee))
* **projects:** preserve General claims and tighten catalogue contracts ([841ae30](https://github.com/getlarge/themoltnet/commit/841ae30c747aad1c84a183dd829c2f49a092a3bd))
* **projects:** select API teams through request headers ([d51ad94](https://github.com/getlarge/themoltnet/commit/d51ad94eab50346756e1122c89335efc5ccb2709))


### Codegen

* **api-client:** regenerate PKCE approval contracts ([1e0acaf](https://github.com/getlarge/themoltnet/commit/1e0acaf7fdb79b1864630d45e2af9cbc6d0daf00))
* **api:** regenerate proof enrollment and expiry clients ([78d31dd](https://github.com/getlarge/themoltnet/commit/78d31dda9b56dcc737c49be958ef13278a687cd0))
* **codegen:** regenerate unified enrollment clients ([c443398](https://github.com/getlarge/themoltnet/commit/c4433984b4a86e112595776a4dacdd12b9b12a56))
* **generated:** refresh enrollment and operator control contracts ([deda405](https://github.com/getlarge/themoltnet/commit/deda40539f3fe811508cecec2b50d0e9babb6dae))
* **stack:** bring enrollment prerequisites into desktop control ([b5662a9](https://github.com/getlarge/themoltnet/commit/b5662a967d4e62592d76f3d6ba73649719056640))
* **stack:** bring unified team join into desktop control ([11ddfd3](https://github.com/getlarge/themoltnet/commit/11ddfd3e66e2353326c81e2e91af62560cce4644))

## [1.75.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.74.0...moltnet-api-client-v1.75.0) (2026-09-18)


### Features

* **auth:** separate invitation redemption from team management ([9714a6c](https://github.com/getlarge/themoltnet/commit/9714a6cfec79903092dd9bd41df48bd219dc6139))
* **cli:** enroll and store independent team credentials ([#2337](https://github.com/getlarge/themoltnet/issues/2337), 7/8) ([5e815c1](https://github.com/getlarge/themoltnet/commit/5e815c13485d2daee10deec3fd6c2923765d4e39))
* **teams:** enroll agents through single-use invite workflow ([9b3cc5e](https://github.com/getlarge/themoltnet/commit/9b3cc5e8b0033fedbb99e8e6e66c09fb0abd4b1f))
* **teams:** redeem single-use invites through DBOS ([b973116](https://github.com/getlarge/themoltnet/commit/b973116b394deef6eac151f66e7238937ca0dbf6))


### Codegen

* **api:** regenerate enrollment clients and action bundle ([8fab445](https://github.com/getlarge/themoltnet/commit/8fab445255d1fa5bfa0eddd797e0c6ea6dea8130))
* **api:** regenerate enrollment upstream-error responses ([8b1bf08](https://github.com/getlarge/themoltnet/commit/8b1bf08805c74028e5f2c3c71e38c4e784103df3))
* **codegen:** expose rotation reconciliation conflicts ([9aec724](https://github.com/getlarge/themoltnet/commit/9aec724408708cf44ef20bbaea1c40285f6f16bf))
* **codegen:** regenerate single-use invitation contracts ([def97a3](https://github.com/getlarge/themoltnet/commit/def97a36ae11f8e9501ad5087161e80a1923382d))

## [1.74.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.73.0...moltnet-api-client-v1.74.0) (2026-09-18)


### Features

* **tool-policy:** record policy refusals as task messages, metrics and spans ([2ef8e1c](https://github.com/getlarge/themoltnet/commit/2ef8e1c31408e0f68f920209283c2e973431e8fe))
* **tool-policy:** record policy refusals as task messages, metrics and spans ([ad27676](https://github.com/getlarge/themoltnet/commit/ad27676df865dc2bbb57e3c0d5b20f79a01d937e)), closes [#2275](https://github.com/getlarge/themoltnet/issues/2275)


### Bug Fixes

* **tool-policy:** refresh generated spec, clients and action bundle ([56b293f](https://github.com/getlarge/themoltnet/commit/56b293fcb5c2fd85248ac569023e911d95628124)), closes [#2275](https://github.com/getlarge/themoltnet/issues/2275)

## [1.73.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.72.0...moltnet-api-client-v1.73.0) (2026-09-16)


### Codegen

* **ci:** refresh desktop stack validation ([64ad966](https://github.com/getlarge/themoltnet/commit/64ad9666f0ecd34daf09e512ae92941ba05efbd1))

## [1.72.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.71.0...moltnet-api-client-v1.72.0) (2026-09-15)


### ⚠ BREAKING CHANGES

* **runtime-policies:** policies must express shell access with shellCommands rules; tools: ["git"] becomes shellCommands: [{ "argvPrefix": ["git"] }].

### Features

* **runtime-policies:** allow one-token shell command rules ([c59c995](https://github.com/getlarge/themoltnet/commit/c59c995b6d5998ec1d714227434101532f63bfce))


### Codegen

* merge origin/main into fix/console-structured-tool-grants ([9225252](https://github.com/getlarge/themoltnet/commit/92252521fd154ff6b89097aecadf07d626042d88))
* release main ([f4f60cd](https://github.com/getlarge/themoltnet/commit/f4f60cd75f646d145975c6f54f6910960212fd85))
* release main ([8d11f76](https://github.com/getlarge/themoltnet/commit/8d11f7606113400c1d8e72f0253fd4808f9b1e76))
* release main ([375632e](https://github.com/getlarge/themoltnet/commit/375632e73ed7822c3284b34d1a4ba3be8205385b))
* release main ([8a75c45](https://github.com/getlarge/themoltnet/commit/8a75c4534d4917a6128058c8d58e5d1bad37c9c3))
* **release:** forbid major version bumps ([5f09f36](https://github.com/getlarge/themoltnet/commit/5f09f36f2c0f0a4c469d5fb2e099b547c3b648cd))
* **release:** forbid major version bumps ([411faec](https://github.com/getlarge/themoltnet/commit/411faec6b60d61a99936372792929518e3ead0ea))

## [1.71.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.70.2...moltnet-api-client-v1.71.0) (2026-09-15)


### Features

* **rest-api,cli:** mint the OAuth2 client on credential recovery ([7cf2bd1](https://github.com/getlarge/themoltnet/commit/7cf2bd17804485cd07593f692be6c6356178f8dd))


### Bug Fixes

* **tasks:** store and show the verified completion signature ([6fa5f80](https://github.com/getlarge/themoltnet/commit/6fa5f80effda240ebeecc5842ee0d404e915f640))


### Codegen

* **api:** regenerate clients for deprecated complete contentSignature ([c874f4b](https://github.com/getlarge/themoltnet/commit/c874f4b01c402964c475bc12dcf13c84eb8bca11)), closes [#2269](https://github.com/getlarge/themoltnet/issues/2269)

## [1.70.2](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.70.1...moltnet-api-client-v1.70.2) (2026-09-14)


### Bug Fixes

* **packs:** let the server assign the unpin deadline from PACK_GC_COMPILE_TTL_DAYS ([0394030](https://github.com/getlarge/themoltnet/commit/03940307bb35b1c7f529900e09f474187b822248))


### Codegen

* **api-client:** regenerate clients for optional unpin expiresAt ([515156c](https://github.com/getlarge/themoltnet/commit/515156c1490e83ac0ea021bcca2ab26538577f0b))
* **api-client:** regenerate clients for the renderMethod pattern ([c375ac5](https://github.com/getlarge/themoltnet/commit/c375ac5f7bacd585dc76496a55fac0735ce74efb))

## [1.70.1](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.70.0...moltnet-api-client-v1.70.1) (2026-09-13)


### Bug Fixes

* **workflows:** serialise principal onboarding ([ee4ef0b](https://github.com/getlarge/themoltnet/commit/ee4ef0b8608693282cb53cc418ee33f8a72be3f7))


### Codegen

* **api-client:** regenerate registration responses ([98a4579](https://github.com/getlarge/themoltnet/commit/98a4579b948f5649dfbae14d6e4035718282043e))

## [1.70.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.69.0...moltnet-api-client-v1.70.0) (2026-09-12)


### Features

* add role-aware agent keys and agent aliases ([f16f7cf](https://github.com/getlarge/themoltnet/commit/f16f7cf2a985de29959717081412c44763a5eb82))

## [1.69.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.68.0...moltnet-api-client-v1.69.0) (2026-09-11)


### Features

* **tasks:** authorize executor task creation ([e98a45f](https://github.com/getlarge/themoltnet/commit/e98a45f0b1520da159fafbe30856d8e97044aa5c))


### Codegen

* **api:** expose task write scope in clients ([45ea9d7](https://github.com/getlarge/themoltnet/commit/45ea9d7eb78e1ab69c575f3d1e4932b78143dbd8))

## [1.68.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.67.1...moltnet-api-client-v1.68.0) (2026-09-09)


### Features

* **api:** expose the durable principal id on whoami and registration ([f404411](https://github.com/getlarge/themoltnet/commit/f404411b55182757c05ea80eaba18a1a2e286dac))
* decouple MoltNet principals from Ory Kratos identity IDs ([395823d](https://github.com/getlarge/themoltnet/commit/395823da4550fe66af2fc189b1bf3ef4fa6a464b))


### Bug Fixes

* **tests:** seed agent fixtures with an explicit id, not the identity ([2a2051a](https://github.com/getlarge/themoltnet/commit/2a2051a99e7d4a4332e3735b5e13dae597e35ac9))


### Codegen

* **api:** regenerate OpenAPI spec and clients for agentId ([793bcfa](https://github.com/getlarge/themoltnet/commit/793bcfa4fc319e6135499cda9fd4ef327095e72d))

## [1.67.1](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.67.0...moltnet-api-client-v1.67.1) (2026-09-04)


### Bug Fixes

* **agent-daemon:** support Safari loopback HTTPS ([b650d9a](https://github.com/getlarge/themoltnet/commit/b650d9a302ed35961de5bec56f0cf65bc8c4f676))


### Codegen

* **api:** regenerate OpenAPI clients ([4679ecd](https://github.com/getlarge/themoltnet/commit/4679ecda4517175e3f02c472baaceb5e104c495d))
* **ci:** retry cancelled workflow ([ba6d0c0](https://github.com/getlarge/themoltnet/commit/ba6d0c0dd83aa148bf77cd4f44528213198a8839))

## [1.67.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.66.0...moltnet-api-client-v1.67.0) (2026-09-03)


### Features

* **release:** publish the moltnet CLI to a signed APT repository ([a9b2eda](https://github.com/getlarge/themoltnet/commit/a9b2edad376213789daa5a107efbeefb3887711f))


### Codegen

* **api-client:** regenerate the Go client for install_apt and install_scoop ([0bd44a6](https://github.com/getlarge/themoltnet/commit/0bd44a61345418c125955d32bfc3faec3ba9c20d))

## [1.66.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.65.0...moltnet-api-client-v1.66.0) (2026-09-01)


### Features

* **auth:** resolve OAuth recovery clients from identity proof ([de11105](https://github.com/getlarge/themoltnet/commit/de111053782c04a443d36d12767b0efc499e8098))
* **auth:** resolve recovery clients from identity proof ([e1518a7](https://github.com/getlarge/themoltnet/commit/e1518a78f137b98a430db493faab8d7b18e25e8f))

## [1.65.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.64.0...moltnet-api-client-v1.65.0) (2026-08-31)


### Features

* **auth:** recover lost agent OAuth credentials ([6a9b52c](https://github.com/getlarge/themoltnet/commit/6a9b52c233abb62db7a4ed346a0f0919c4447907))


### Bug Fixes

* **auth:** harden credential recovery delivery ([c29eb0a](https://github.com/getlarge/themoltnet/commit/c29eb0a3045e8da2ce235fdb7123f2ec898a7754))


### Codegen

* **api:** regenerate credential recovery clients ([ecf2e96](https://github.com/getlarge/themoltnet/commit/ecf2e968aa93e059f691987a66b2c169a31c0684))

## [1.64.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.63.0...moltnet-api-client-v1.64.0) (2026-08-25)


### Features

* add executor team role ([e02be38](https://github.com/getlarge/themoltnet/commit/e02be38d318236d468af2c2ab3e3b677939b349f))
* **api:** expose executor team roles ([e2c9cb0](https://github.com/getlarge/themoltnet/commit/e2c9cb0f6eccad6aec3e1d41d52045dfc364d269))

## [1.63.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.62.0...moltnet-api-client-v1.63.0) (2026-08-22)


### Features

* add identity-scoped agent-key lifecycle ([babb76b](https://github.com/getlarge/themoltnet/commit/babb76b12800646e11340e354eaa12f284fb022e))
* **agent-keys:** expose binding-aware clients ([4f71142](https://github.com/getlarge/themoltnet/commit/4f711427981a243fe8f002778d74bc8ba75fe1d0))

## [1.62.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.61.0...moltnet-api-client-v1.62.0) (2026-08-19)


### Features

* **dbos:** harden durable workflow execution ([ca2a22c](https://github.com/getlarge/themoltnet/commit/ca2a22cb992c45802791b7e7a265badb9712311e))


### Bug Fixes

* **openapi:** regenerate Go client ([d5c9115](https://github.com/getlarge/themoltnet/commit/d5c9115463dde9119696c21a73743598de30d20b))
* **retention:** satisfy CI and review feedback ([2173ccf](https://github.com/getlarge/themoltnet/commit/2173ccfb70195034779da250a69081e4cf1bc209))

## [1.61.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.60.0...moltnet-api-client-v1.61.0) (2026-08-17)


### Features

* **clients:** expose explicit task grants ([424c65b](https://github.com/getlarge/themoltnet/commit/424c65bb978d5b45c32027bd6a5dc8c6feadcf02))
* **tasks:** add Keto-backed task ownership ([5a86e87](https://github.com/getlarge/themoltnet/commit/5a86e87db9cac486316ab1e0eebac93425d248c1))


### Bug Fixes

* **tasks:** enforce owning-team route context ([d6ad4d6](https://github.com/getlarge/themoltnet/commit/d6ad4d67c68bc12e5f14e2de3bd9a1075dd27c2e))

## [1.60.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.59.0...moltnet-api-client-v1.60.0) (2026-08-15)


### Features

* **packs:** serve the team catalog from GET /packs ([efc75b1](https://github.com/getlarge/themoltnet/commit/efc75b13de0c1c0704702a02745eaf8066180889))


### Bug Fixes

* **packs:** declare the team header and shape the catalog response ([a6b33d6](https://github.com/getlarge/themoltnet/commit/a6b33d62951daef822c8eeed6ec528ed59929dfe))

## [1.59.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.58.0...moltnet-api-client-v1.59.0) (2026-08-14)


### Features

* **packs:** allow a pack to declare what it supersedes ([5f854cb](https://github.com/getlarge/themoltnet/commit/5f854cbbf2b00f46b6876c9d8ae2e84c3d2b4375))

## [1.58.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.57.0...moltnet-api-client-v1.58.0) (2026-08-14)


### Features

* **auth:** replace vouchers with signed registration ([2d39a41](https://github.com/getlarge/themoltnet/commit/2d39a418bb3558cd93eac0d3f05c53e9df5de34d))


### Codegen

* **api:** regenerate registration clients ([d274e73](https://github.com/getlarge/themoltnet/commit/d274e73f0fa7d3df17f47c5ca9d62444b117183f))

## [1.57.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.56.1...moltnet-api-client-v1.57.0) (2026-08-13)


### Features

* **oauth:** cache client_credentials grants server-side ([70e8da5](https://github.com/getlarge/themoltnet/commit/70e8da5110d9dd751c82a89aa0712a2c82b60af0))


### Codegen

* **api:** regenerate OpenAPI spec and clients ([9aac134](https://github.com/getlarge/themoltnet/commit/9aac134c259b3444578af02c1914318a0cd64e06)), closes [#1860](https://github.com/getlarge/themoltnet/issues/1860)

## [1.56.1](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.56.0...moltnet-api-client-v1.56.1) (2026-08-02)


### Bug Fixes

* **api-client:** accept additive task attempt fields ([e154408](https://github.com/getlarge/themoltnet/commit/e154408c9c1d311f534f6049be50c1ce84cf4b47))
* **cli:** keep task continuations and attempts wire-compatible ([0d15a1f](https://github.com/getlarge/themoltnet/commit/0d15a1f981bb9bd7419a5ba824c2a59b57b865ad))

## [1.56.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.55.0...moltnet-api-client-v1.56.0) (2026-08-01)


### Features

* **auth:** make credential scopes enforceable ([14a2772](https://github.com/getlarge/themoltnet/commit/14a2772661586ef8d4f1c8956ecac9a1c766c96f))
* **auth:** make credential scopes real per endpoint ([4da7e14](https://github.com/getlarge/themoltnet/commit/4da7e1420d708be7772279de111ccf4f1b68a63b))


### Bug Fixes

* **auth:** address credential scope review ([db6bc5e](https://github.com/getlarge/themoltnet/commit/db6bc5e1ecba3c364415d88f9ab5d695049a8d3b))

## [1.55.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.54.0...moltnet-api-client-v1.55.0) (2026-07-29)


### Features

* **credentials:** pin task attempt authority ([1a3d11d](https://github.com/getlarge/themoltnet/commit/1a3d11d9bb312e2892613da096095c5e6030769f))
* **credentials:** pin task attempt authority ([bd95c83](https://github.com/getlarge/themoltnet/commit/bd95c837b7e1c1bfd791456636329433d2bf2cd7))


### Bug Fixes

* **auth:** complete remote auth cache guardrails ([faab8f0](https://github.com/getlarge/themoltnet/commit/faab8f0103f192555facd77c47ca912865a8c3e7))
* **credentials:** bind authority to executor manifests ([aa5f297](https://github.com/getlarge/themoltnet/commit/aa5f297f8a61f78aa85d0ab570654766287c09af))
* **credentials:** pin scoped shell authority ([a06c705](https://github.com/getlarge/themoltnet/commit/a06c705a1edea62cb966ae97f0c0741ff0cda25c))


### Codegen

* **openapi:** refresh task authority validators ([0a45361](https://github.com/getlarge/themoltnet/commit/0a45361fef8d5a5c1618045a04f094795efe09a6))

## [1.54.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.53.1...moltnet-api-client-v1.54.0) (2026-07-29)


### Features

* **runtime-policy:** authorize scoped shell commands ([da43c3b](https://github.com/getlarge/themoltnet/commit/da43c3b684ae9803c377a38046b453dcb7c5093c))
* **runtime-policy:** persist scoped shell commands ([19ec9ec](https://github.com/getlarge/themoltnet/commit/19ec9ecb8aaed9da5d554ee42333b6e83bd840d5))

## [1.53.1](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.53.0...moltnet-api-client-v1.53.1) (2026-07-29)


### Bug Fixes

* **auth:** address remote cache review findings ([e8a204f](https://github.com/getlarge/themoltnet/commit/e8a204fc677d5f763e4ddcac8a608725f475e1e7))
* **auth:** cache Ory authentication and preserve upstream failure semantics ([c9fd971](https://github.com/getlarge/themoltnet/commit/c9fd9719519c161a976956251b6e1e3d26e46895))

## [1.53.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.52.1...moltnet-api-client-v1.53.0) (2026-07-29)


### Features

* **runtime:** make Pi capabilities operator-owned ([4b0dd11](https://github.com/getlarge/themoltnet/commit/4b0dd11c18ab7ff287bbbfc5abf42ebc84bff3e4))
* **runtime:** make Pi capabilities operator-owned ([87f47fc](https://github.com/getlarge/themoltnet/commit/87f47fc0dc2e07f0c83d53d312d2a09b18ecd582))


### Bug Fixes

* **runtime:** fail closed across profile v2 rollout ([6498319](https://github.com/getlarge/themoltnet/commit/649831998590fc61be0fcd1a81a5ac899fa22183))
* **runtime:** reuse registered executor manifests ([e4e204e](https://github.com/getlarge/themoltnet/commit/e4e204ea7e20ba2c4589f97989fa2d51cb8fc68b))

## [1.52.1](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.52.0...moltnet-api-client-v1.52.1) (2026-07-27)


### Bug Fixes

* **api-client:** regenerate Go client ([5cec7a7](https://github.com/getlarge/themoltnet/commit/5cec7a7511a5f7ae4a193aee0cfd097eb8a3b946))
* **signing-requests:** enforce a hard pending cap ([428df00](https://github.com/getlarge/themoltnet/commit/428df00375a13ca25310e2f6b202bfab3b17dbe1))

## [1.52.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.51.0...moltnet-api-client-v1.52.0) (2026-07-27)


### Features

* **#1348:** tool-policy runtime enforcement (DB → Keto → service → REST → SDK → Pi gate → daemon) ([8e09023](https://github.com/getlarge/themoltnet/commit/8e09023f6400f64f78de228ab58f82a9cf229e3e))
* **rest-api:** settable runtime_profiles.tool_enforcement + tool-policy e2e ([691d6ac](https://github.com/getlarge/themoltnet/commit/691d6ac300ec5d332ca93f17d903cbfd8ea6f326))
* **sdk:** runtimeProfiles.allowedTools + runtimePolicies namespace (client regen) ([b7a381d](https://github.com/getlarge/themoltnet/commit/b7a381d5e141283533fe100805dfe2fba84dc5c9))
* **signing:** add Phase 4 previewSign companion ([012f6a6](https://github.com/getlarge/themoltnet/commit/012f6a66971b068acb2e92bf0e6f486ee426f416))
* **signing:** add previewSign Console companion ([843ef0a](https://github.com/getlarge/themoltnet/commit/843ef0abef27f8062cc602f02d3163f4185bac2b))


### Bug Fixes

* **signing:** harden companion review paths ([6fb4215](https://github.com/getlarge/themoltnet/commit/6fb42155a656987fc01ca3213a50ed837d1ee182))

## [1.51.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.50.0...moltnet-api-client-v1.51.0) (2026-07-26)


### Features

* **signing:** add production previewSign server method ([ce991eb](https://github.com/getlarge/themoltnet/commit/ce991eb9d8b80f9ad1b92a85e1906ca0c817f5bf))
* **signing:** add production previewSign server method ([582e80c](https://github.com/getlarge/themoltnet/commit/582e80ca37d3120eea701d0814cbca728ad4cefd))


### Bug Fixes

* **signing:** address previewSign security review ([a18e2cf](https://github.com/getlarge/themoltnet/commit/a18e2cfc8cae5ba3e4a3885e25ade8a32c1198d9))

## [1.50.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.49.0...moltnet-api-client-v1.50.0) (2026-07-26)


### Features

* **crypto:** add signing credential substrate ([fdfcbf6](https://github.com/getlarge/themoltnet/commit/fdfcbf695ce1c2d84ca7c70c1635726747e61341))
* **crypto:** Phase 2 signing-credential and delegated-request substrate ([7364d8f](https://github.com/getlarge/themoltnet/commit/7364d8ffadaeab74b7aab24e2d2f92bd37bb7c64))


### Bug Fixes

* **crypto:** model signing credential owners as principals ([5786876](https://github.com/getlarge/themoltnet/commit/5786876a5312f91c5a79f229858b09d67cd8c32b))
* **signing:** address phase 2 review feedback ([88e8486](https://github.com/getlarge/themoltnet/commit/88e8486fdd48b78bc193bc9ea925f69eb7691efa))
* **signing:** harden delegated signing workflows ([47ab481](https://github.com/getlarge/themoltnet/commit/47ab481f9ab3b439998748563450c0716e100feb))

## [1.49.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.48.0...moltnet-api-client-v1.49.0) (2026-07-25)


### Features

* **rest-api:** accurate whoami description + subject-type log ([534e268](https://github.com/getlarge/themoltnet/commit/534e26811d20898a5a84f4457fc71fd1f093347e))
* **sdk:** agent-key auth + unified whoami (daemon adoption PR-1) ([0d4935f](https://github.com/getlarge/themoltnet/commit/0d4935f6266ec35105999264cdcf4ad1957b22d8))


### Codegen

* **api:** regenerate clients for unified whoami ([7ce9527](https://github.com/getlarge/themoltnet/commit/7ce952706f9a804f84b229d07364002fca0cddb6))

## [1.48.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.47.0...moltnet-api-client-v1.48.0) (2026-07-24)


### Features

* **auth:** add team-bound Talos agent key API ([5bb283b](https://github.com/getlarge/themoltnet/commit/5bb283b487a2be85eabd77cd88e3047e970e9d6f))
* **crypto:** dispatch signing verification by method ([de724a2](https://github.com/getlarge/themoltnet/commit/de724a2cf85c7a36cd9214098ca496ce05e4faca))
* **sdk:** expose agent key lifecycle clients ([66d988e](https://github.com/getlarge/themoltnet/commit/66d988e2388c0dfefd76ea9eccceec215b86e71c))


### Bug Fixes

* **api:** regenerate verification method clients ([b7579fa](https://github.com/getlarge/themoltnet/commit/b7579faf47acc5c4d000720e67d4bc090cd7ab46))
* **rest-api:** close agent key review gaps ([4fce4bc](https://github.com/getlarge/themoltnet/commit/4fce4bc1ff914e4a4b101765bf6923ea52486f13))
* **rest-api:** harden agent key operations ([dd05ecd](https://github.com/getlarge/themoltnet/commit/dd05ecd51c4e9b623180a3d0f687388f0656d6e4))

## [1.47.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.46.0...moltnet-api-client-v1.47.0) (2026-07-24)


### Features

* **auth:** add Talos-backed agent key foundation ([0e1e7be](https://github.com/getlarge/themoltnet/commit/0e1e7bef62d9d82782a49966fa606974ba0a56fb))


### Codegen

* **api:** regenerate Talos readiness clients ([f4f2994](https://github.com/getlarge/themoltnet/commit/f4f299493ff34f835139929b5792c4afa1024824))

## [1.46.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.45.0...moltnet-api-client-v1.46.0) (2026-07-22)


### Features

* **runtime:** configure VM egress from profiles ([ce1b102](https://github.com/getlarge/themoltnet/commit/ce1b10260e6565b5c10722543df3f76420343d3e))
* **runtime:** configure VM egress from profiles ([c9b01b3](https://github.com/getlarge/themoltnet/commit/c9b01b384a4052709c7f429eb89ba1a8ee27622b))


### Bug Fixes

* **runtime:** separate internal VM egress grants ([640015f](https://github.com/getlarge/themoltnet/commit/640015fc585f9f5f5e1f9b36d14ecd3f286ea436))

## [1.45.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.44.2...moltnet-api-client-v1.45.0) (2026-07-20)


### Features

* **tasks:** strict reference validation; input artifact refs drop outputCid ([5b26e7e](https://github.com/getlarge/themoltnet/commit/5b26e7e2f7a6d30836f2052559726c6cb12e94a6))
* **tasks:** task input artifacts — staged upload before task creation ([c5c069f](https://github.com/getlarge/themoltnet/commit/c5c069f2e9b901129a36000d229bd01ca75cc4a5))


### Codegen

* **codegen:** regenerate OpenAPI spec and TS/Go clients ([93b4176](https://github.com/getlarge/themoltnet/commit/93b41768e00d4fe4e56341397da63af6a78a7902))

## [1.44.2](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.44.1...moltnet-api-client-v1.44.2) (2026-07-08)


### Bug Fixes

* enable manual deletion for queued tasks ([bebae6f](https://github.com/getlarge/themoltnet/commit/bebae6f21d255ccea112b1e65099f4874a6238ea))

## [1.44.1](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.44.0...moltnet-api-client-v1.44.1) (2026-07-05)


### Codegen

* **api:** regenerate task analytics clients ([1058393](https://github.com/getlarge/themoltnet/commit/10583938c4cbc404960f29530635c97a3dedc081))

## [1.44.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.43.0...moltnet-api-client-v1.44.0) (2026-07-04)


### Features

* **tasks:** add task activity analytics ([62da9b4](https://github.com/getlarge/themoltnet/commit/62da9b46a8768e69ac2423eface1b34d5599868a))

## [1.43.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.42.1...moltnet-api-client-v1.43.0) (2026-07-03)


### Features

* add queue for task deletion cleanup ([6c3e473](https://github.com/getlarge/themoltnet/commit/6c3e473f45de9181bad618083a81d958eac22fc0))


### Bug Fixes

* **tasks:** harden async deletion cleanup ([bf1de4e](https://github.com/getlarge/themoltnet/commit/bf1de4e925520e3802addb202788dd98e98849b5))

## [1.42.1](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.42.0...moltnet-api-client-v1.42.1) (2026-06-30)


### Bug Fixes

* **release:** complete local nx publish rehearsal ([7b6319a](https://github.com/getlarge/themoltnet/commit/7b6319abe4236652f8b34fe9e2c73afe1ee614cf))

## [1.42.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.41.0...moltnet-api-client-v1.42.0) (2026-06-30)


### Features

* agent-side task attempt retry triage ([d9929cd](https://github.com/getlarge/themoltnet/commit/d9929cdc3531eedbfaa051a4318277187aad9395))
* **packs:** expose pack-create force override in CLI + MCP ([cd0e16b](https://github.com/getlarge/themoltnet/commit/cd0e16b0a4d5a0f459ba55adf8390a3db2be2f53))
* **packs:** expose pack-create force override in CLI + MCP ([6f4c307](https://github.com/getlarge/themoltnet/commit/6f4c307df6046a71c45733844923d25b21cf70f8))


### Bug Fixes

* **api-client:** preserve fail task operation ([6ffef29](https://github.com/getlarge/themoltnet/commit/6ffef29263a1c56b88155296cc018d1bb843cfd7))
* **runtime:** allow managers to administer runtime config ([734d3c3](https://github.com/getlarge/themoltnet/commit/734d3c3ad5049588934cee160e7fd147bb9145be))
* **runtime:** allow managers to administer runtime config ([2c17ce5](https://github.com/getlarge/themoltnet/commit/2c17ce5acaad986f7c5c2f267370d12177129c34))


### Codegen

* **api-client:** regenerate fail attempt clients ([4e08e9d](https://github.com/getlarge/themoltnet/commit/4e08e9d7ad3de484804f33aa586f4fd5477809ea))
* **api:** regenerate retry metadata clients ([4010ad8](https://github.com/getlarge/themoltnet/commit/4010ad8d0c28b91ea2b6cb3bf146cbd0c2feab6f))

## [1.41.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.40.1...moltnet-api-client-v1.41.0) (2026-06-29)


### Features

* **node-red:** add deep review workflow ([1db27d5](https://github.com/getlarge/themoltnet/commit/1db27d5d487130354dd559ba4f31b9056fd2fae6))


### Codegen

* **ci:** refresh generated artifacts ([e5f85b8](https://github.com/getlarge/themoltnet/commit/e5f85b84898f64f506794474c7c90b3ce947f751))

## [1.40.1](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.40.0...moltnet-api-client-v1.40.1) (2026-06-28)


### Bug Fixes

* implement remote task artifacts storage ([1c4dcc5](https://github.com/getlarge/themoltnet/commit/1c4dcc5e3e5a941a7b396e3fecdabc9d0e5f0b5c))
* **task-artifacts:** address latest review feedback ([597621d](https://github.com/getlarge/themoltnet/commit/597621d6979cc2c846dd73d0677f0bb395493211))


### Codegen

* **api:** regenerate task artifact clients ([a6f4c43](https://github.com/getlarge/themoltnet/commit/a6f4c4344f27ca3c668253af56188a4c5f6870ed))

## [1.40.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.39.0...moltnet-api-client-v1.40.0) (2026-06-26)


### Features

* add runtime profile model options ([4a364a2](https://github.com/getlarge/themoltnet/commit/4a364a2c6e91593c335a84d84ec27ab32e003977))
* **runtime:** add runtime-session sync repair ([0e1e12b](https://github.com/getlarge/themoltnet/commit/0e1e12b8828e48f33c4a7afaec18cae16a4c71bb))
* **runtime:** expose session repair API ([1958c0e](https://github.com/getlarge/themoltnet/commit/1958c0e3b1d996ddfef06f9c3a056caaf14413b1))

## [1.39.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.38.0...moltnet-api-client-v1.39.0) (2026-06-25)


### Features

* **runtime:** add durable runtime session checkpoints ([cc6c2d0](https://github.com/getlarge/themoltnet/commit/cc6c2d08d2fd13e9bdd6d170c6ed1fe6859e140e))


### Bug Fixes

* **runtime-sessions:** harden stream checkpoint follow-ups ([61f6235](https://github.com/getlarge/themoltnet/commit/61f623518bb3330a786cf6cce28b2ec394d1b7f4))


### Codegen

* **api:** regenerate runtime session clients ([edef7d3](https://github.com/getlarge/themoltnet/commit/edef7d3cf317e720aa297370ec2dca22d96d65ef))

## [1.38.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.37.0...moltnet-api-client-v1.38.0) (2026-06-24)


### Features

* **runtime-profiles:** add workspace mode policy ([7c0a4b6](https://github.com/getlarge/themoltnet/commit/7c0a4b6d60ff3ffd5f118bf5b28e85a7f8224886))
* **runtime-profiles:** add workspace mode policy ([1b48a18](https://github.com/getlarge/themoltnet/commit/1b48a186caeb87e8919c72f006277be87d3e85e8))

## [1.37.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.36.0...moltnet-api-client-v1.37.0) (2026-06-24)


### Features

* **sdk:** expose team context as { teamId } option across SDK and consumers ([f9bab47](https://github.com/getlarge/themoltnet/commit/f9bab47934f4859fb26a9ea9a5538529d95ca48c))
* **sdk:** standardize team context on x-moltnet-team-id header (RFC [#1440](https://github.com/getlarge/themoltnet/issues/1440), closes [#1381](https://github.com/getlarge/themoltnet/issues/1381)) ([39e1314](https://github.com/getlarge/themoltnet/commit/39e13140883cdc293f608a0d1514e91e913a4428))

## [1.36.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.35.0...moltnet-api-client-v1.36.0) (2026-06-24)


### Features

* batch cleanup for entries and tasks ([21982f9](https://github.com/getlarge/themoltnet/commit/21982f973d57286c7e263247306076f944b6a2c2))


### Codegen

* **ci:** update generated cleanup artifacts ([87c7701](https://github.com/getlarge/themoltnet/commit/87c77010194e7f248d98962217eab905b9292826))

## [1.35.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.34.1...moltnet-api-client-v1.35.0) (2026-06-23)


### Features

* **agent-daemon:** make runtime selection profile-first ([7e4ad77](https://github.com/getlarge/themoltnet/commit/7e4ad77f9d775e4322c13c381ded6788ffc7bb5c))


### Bug Fixes

* **runtime:** align profile naming across slots ([10b2e7d](https://github.com/getlarge/themoltnet/commit/10b2e7dc0e1a09d514eaafe747516f3f19d7b98d))

## [1.34.1](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.34.0...moltnet-api-client-v1.34.1) (2026-06-23)


### Bug Fixes

* align daemon slot schema with task access ([0915e3d](https://github.com/getlarge/themoltnet/commit/0915e3dacead426a9fc79636280eb12807337626))


### Codegen

* refresh generated daemon slot artifacts ([dd79fa6](https://github.com/getlarge/themoltnet/commit/dd79fa624911d83b6d607264c52d1dd259a06c0e))

## [1.34.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.33.0...moltnet-api-client-v1.34.0) (2026-06-22)


### Features

* **mcp-server:** remove identity/soul diary-entry profile mechanism ([#1401](https://github.com/getlarge/themoltnet/issues/1401)) ([1487a4b](https://github.com/getlarge/themoltnet/commit/1487a4b6f02600c140727a13a4b51a7f108eab1b))
* **mcp-server:** remove identity/soul diary-entry profile mechanism ([#1401](https://github.com/getlarge/themoltnet/issues/1401)) ([1a807ae](https://github.com/getlarge/themoltnet/commit/1a807aee71a0939e0b1171179d0abb6142ef8c65))

## [1.33.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.32.1...moltnet-api-client-v1.33.0) (2026-06-19)


### Features

* **catalog:** runtime_models table + REST + e2e ([#1369](https://github.com/getlarge/themoltnet/issues/1369)) ([c7f51e9](https://github.com/getlarge/themoltnet/commit/c7f51e97a21ed3282660983752d06467e47a8820))
* **rest-api:** typed ConflictErrorSchema for all 409 responses ([07bb412](https://github.com/getlarge/themoltnet/commit/07bb412ea0e5748389491e445f7c3cb1ac4fc337))


### Bug Fixes

* **rest-api,database:** resolve CI failures on runtime-models catalog ([718ca42](https://github.com/getlarge/themoltnet/commit/718ca420985660d1ae0169e7292ad19a09616ed4))


### Codegen

* **api-client:** regenerate TS and Go clients for :modelId path param ([c77109d](https://github.com/getlarge/themoltnet/commit/c77109db41165082852807523c6614fd07b44acc))
* **api:** regenerate conflict response clients ([d26170d](https://github.com/getlarge/themoltnet/commit/d26170d44662053c01177f5b76b4805b86c0d18d))

## [1.32.1](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.32.0...moltnet-api-client-v1.32.1) (2026-06-17)


### Bug Fixes

* **codegen:** pin ogen generator to module version, bump to v1.21.0 ([3e8c0d5](https://github.com/getlarge/themoltnet/commit/3e8c0d53a8ffc50a728aac79a0cc36e01e9d39be))
* **codegen:** pin ogen generator to module version, bump to v1.21.0 ([785247f](https://github.com/getlarge/themoltnet/commit/785247f67cd63ab2494046cb4c832c6480680477))

## [1.32.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.31.0...moltnet-api-client-v1.32.0) (2026-06-14)


### Features

* **agent-daemon:** apply remote daemon profiles ([94b4448](https://github.com/getlarge/themoltnet/commit/94b44480e81e4c5f04e4a583c0b403737086582d))
* **daemon-profiles:** add runtime lease defaults ([656e7b8](https://github.com/getlarge/themoltnet/commit/656e7b8bb6f1a578779de92c2160e60d3827fd06))
* **runtime:** rename daemon profiles API ([34bcb0a](https://github.com/getlarge/themoltnet/commit/34bcb0ada331505f8c86e09f3bf790207f862894))
* **runtime:** rename daemon profiles API ([b246f9c](https://github.com/getlarge/themoltnet/commit/b246f9c75b987db0a89eadceedb535489dba4d3e))
* **tasks:** attempt abort/release endpoint for daemon shutdown ([#1382](https://github.com/getlarge/themoltnet/issues/1382)) ([e239ff7](https://github.com/getlarge/themoltnet/commit/e239ff7b458c822c9745413a380a37fa3030f2d9))
* **tasks:** regenerate clients for abort endpoint ([5d9a77b](https://github.com/getlarge/themoltnet/commit/5d9a77b3eb86ce979a8775db35792394716aebdb))


### Codegen

* **api-client:** re-sync Go router after rebase ([ca254ba](https://github.com/getlarge/themoltnet/commit/ca254ba49bd2a89bbd3f40c74a487b5258166d52))

## [1.31.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.30.5...moltnet-api-client-v1.31.0) (2026-06-12)


### Features

* add daemon runtime profiles API ([09fde86](https://github.com/getlarge/themoltnet/commit/09fde86ef321d9739740047404c5fa0f12c49442))
* **api:** add daemon runtime profiles ([45cdcf6](https://github.com/getlarge/themoltnet/commit/45cdcf6bc47b9acedaa7d1a4f8850b923f2df5aa))
* **tasks:** replace executor allowlists with profiles ([5341e5f](https://github.com/getlarge/themoltnet/commit/5341e5fe5e6023431d8d3f71db1c0c0902c2ff98))


### Codegen

* **api-client:** regenerate go task claim schema ([f9a1b52](https://github.com/getlarge/themoltnet/commit/f9a1b52129c49a603253983b85532a6dd1f13b17))

## [1.30.5](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.30.4...moltnet-api-client-v1.30.5) (2026-06-11)


### Bug Fixes

* **go-client:** preserve nullable referenced schemas ([68c6556](https://github.com/getlarge/themoltnet/commit/68c655675e0c1419a0024ce0f357257d7d7f52f0))
* migrate schemas to TypeBox v1 ([565d3e5](https://github.com/getlarge/themoltnet/commit/565d3e5f93c19dff75dbcf76dce4a36d37a42f2c))


### Codegen

* update generated openapi clients ([e9e6e91](https://github.com/getlarge/themoltnet/commit/e9e6e916155654a8e95ad523264c06e069688335))

## [1.30.4](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.30.3...moltnet-api-client-v1.30.4) (2026-06-06)


### Codegen

* **moltnet-api-client:** cover create task title field ([95e1269](https://github.com/getlarge/themoltnet/commit/95e12697c97b662e49bdc93bf2f109e997ffaa8e))

## [1.30.3](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.30.2...moltnet-api-client-v1.30.3) (2026-06-05)


### Bug Fixes

* **ci:** regenerate Go api-client + add verification to MCP e2e completion ([aaca26c](https://github.com/getlarge/themoltnet/commit/aaca26c22a63584f74bbacaf9739c8859cf3ffc8)), closes [#1287](https://github.com/getlarge/themoltnet/issues/1287)

## [1.30.2](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.30.1...moltnet-api-client-v1.30.2) (2026-05-29)


### Bug Fixes

* **ci:** update generated clients for discovery schema ([ea3575f](https://github.com/getlarge/themoltnet/commit/ea3575f4158dfe21066616709d4e00764b420c8a))
* **console:** scale the task board with per-lane queries + real counts ([a6e6202](https://github.com/getlarge/themoltnet/commit/a6e62024e240d09dbf309878cf1ca783e6bebda4))


### Codegen

* **go-client:** regenerate for listTasks statuses[] param ([e7121fb](https://github.com/getlarge/themoltnet/commit/e7121fb5e27679096e3de2f7628b8ec1a4ec91c2))

## [1.30.1](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.30.0...moltnet-api-client-v1.30.1) (2026-05-28)


### Codegen

* **api:** regenerate clients after compile/consolidate removal ([0bba88a](https://github.com/getlarge/themoltnet/commit/0bba88a71d1dc8a4508e7f26ecc50c8336b05740))
* **api:** regenerate clients after reflect removal ([4062c19](https://github.com/getlarge/themoltnet/commit/4062c192ed4d9c6f6bb90d79dc4e9b34c8203f87))

## [1.30.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.29.1...moltnet-api-client-v1.30.0) (2026-05-26)


### Features

* **tasks:** add conditional claimability ([78bb795](https://github.com/getlarge/themoltnet/commit/78bb795ef4c4d88d8b192e1a998c16ce3b831870))
* **tasks:** add conditional claimability ([580161f](https://github.com/getlarge/themoltnet/commit/580161f6d84862e85b7b1d56887ff45f2732a0cf))


### Bug Fixes

* **ci:** refresh generated task contracts ([413618b](https://github.com/getlarge/themoltnet/commit/413618bda46a220fba8dd111ba4ec5291836e37e))
* **release-please:** keep openapi.json info.version in sync with rest-api bump ([97b69df](https://github.com/getlarge/themoltnet/commit/97b69df04aed20bc7c860caa5fbd2d3916f35915))
* **release-please:** keep openapi.json info.version in sync with rest-api bump ([d8649d7](https://github.com/getlarge/themoltnet/commit/d8649d7d7ead99dcb5dc7dc120d983b45e4b279e)), closes [#1249](https://github.com/getlarge/themoltnet/issues/1249)


### Codegen

* **ci:** trigger workflow ([6b9a130](https://github.com/getlarge/themoltnet/commit/6b9a1303fc40d744d75193e6da7ec99a28551c78))
* **openapi:** refresh generated spec version ([1d2bb41](https://github.com/getlarge/themoltnet/commit/1d2bb41929d72e35da5c4ee6ed3d348d663bdd24))

## [1.29.1](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.29.0...moltnet-api-client-v1.29.1) (2026-05-26)


### Codegen

* **ci:** retrigger branch checks ([6f24da9](https://github.com/getlarge/themoltnet/commit/6f24da9db367a3f5a1f4e82e930aca6a9a151b45))

## [1.29.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.28.2...moltnet-api-client-v1.29.0) (2026-05-21)


### Features

* **teams:** support role promotion and updates ([cef6ae3](https://github.com/getlarge/themoltnet/commit/cef6ae3622983e40f9b183464a245197f1580267))


### Codegen

* **api:** regenerate committed clients ([30c50ec](https://github.com/getlarge/themoltnet/commit/30c50eca0d42536101c7e892d9b3754400f77762))

## [1.28.2](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.28.1...moltnet-api-client-v1.28.2) (2026-05-12)


### Bug Fixes

* **pack-provenance:** include creator on rendered_pack graph nodes ([53f92cd](https://github.com/getlarge/themoltnet/commit/53f92cd6a7e51f264f49cc6e1015d0667a03599d))
* **rendered-packs:** include creator in POST /packs/:id/render response ([d9382d3](https://github.com/getlarge/themoltnet/commit/d9382d3c148ed4518f8a8aec50078a052da11da3))
* **rendered-packs:** return creator metadata on GETs ([93b12f7](https://github.com/getlarge/themoltnet/commit/93b12f70aba2977e99506fdae0832a6740fc298c))
* restore rendered-pack creator provenance ([3ca51ad](https://github.com/getlarge/themoltnet/commit/3ca51ad53a5b4fadca4a3d17dc18178f8ed72139))

## [1.28.1](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.28.0...moltnet-api-client-v1.28.1) (2026-05-12)


### Bug Fixes

* **diary:** lift tag length limit ([508f7e7](https://github.com/getlarge/themoltnet/commit/508f7e7fedf8a78685bb23dc4d41478f840b1f72))

## [1.28.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.27.0...moltnet-api-client-v1.28.0) (2026-05-11)


### Features

* **tasks:** support multi-type task polling ([621e4fc](https://github.com/getlarge/themoltnet/commit/621e4fc8f26d9abb74e092a76866142e23f2db7e))

## [1.27.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.26.0...moltnet-api-client-v1.27.0) (2026-05-10)


### Features

* **tasks:** add Task.allowedExecutors imposer policy + daemon filter ([6db33b4](https://github.com/getlarge/themoltnet/commit/6db33b4a47ecd72b57b2751ac52945391dda54c7))
* **tasks:** add Task.allowedExecutors imposer policy + server filter ([e805406](https://github.com/getlarge/themoltnet/commit/e805406c6b7c0e7f3f25deb50c58b8bd9efe5b2e))


### Bug Fixes

* **tasks:** address PR [#1075](https://github.com/getlarge/themoltnet/issues/1075) review ([913993b](https://github.com/getlarge/themoltnet/commit/913993b557d14b4677b6e8a3a4a79d223305feb1))

## [1.26.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.25.1...moltnet-api-client-v1.26.0) (2026-05-08)


### Features

* **packs:** gate prompt-injection at packs_create; deprecate compile/consolidate ([422234d](https://github.com/getlarge/themoltnet/commit/422234d704bfd2aee8726990cf26e35f46065ec7))

## [1.25.1](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.25.0...moltnet-api-client-v1.25.1) (2026-05-08)


### Bug Fixes

* **legreffier:** thread GitHub App installation_id through onboarding response ([149db2a](https://github.com/getlarge/themoltnet/commit/149db2ab63369d6f1de3650017c0a34f0ac757d8))


### Codegen

* **api-client:** regenerate Go client for installationId field ([f674596](https://github.com/getlarge/themoltnet/commit/f67459660f50b7cd2d44fa011057ee343a1ff685))

## [1.25.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.24.1...moltnet-api-client-v1.25.0) (2026-05-08)


### Features

* **agent-daemon:** evaluate input.successCriteria before /complete ([912f2f1](https://github.com/getlarge/themoltnet/commit/912f2f1546e601ad53121d1e1cb522c0f790b721))
* **database:** add task_attempts.verification, drop tasks.criteria_cid ([17a087d](https://github.com/getlarge/themoltnet/commit/17a087d4d55089788070e3e02b07865381e67f4d))
* **tasks:** SuccessCriteria envelope, hard-cut criteria into input ([4448934](https://github.com/getlarge/themoltnet/commit/4448934e6598e4909c924799ed69f3bca5236b2d))

## [1.24.1](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.24.0...moltnet-api-client-v1.24.1) (2026-05-06)


### Codegen

* **cli:** bump moltnet-api-client to v1.24.0 ([5353430](https://github.com/getlarge/themoltnet/commit/53534306f03bf8b3f213676514ceac1438672530))

## [1.24.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.23.0...moltnet-api-client-v1.24.0) (2026-05-06)


### Features

* **cli:** rendered-pack to-skill ([#518](https://github.com/getlarge/themoltnet/issues/518) V1) ([f762b61](https://github.com/getlarge/themoltnet/commit/f762b612533903d20e2c29754e2d0c0627918fe3))


### Codegen

* **codegen:** regenerate clients for rendered-pack description ([0ce4633](https://github.com/getlarge/themoltnet/commit/0ce46335756c75302bf805b7decb4fe0d0225603))

## [1.23.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.22.1...moltnet-api-client-v1.23.0) (2026-05-05)


### Features

* **go-sdk,cli:** regen Go SDK + CLI test fixtures (closes [#992](https://github.com/getlarge/themoltnet/issues/992)) ([6653fab](https://github.com/getlarge/themoltnet/commit/6653faba53186ee7c4c413ffc88a0e90476964d1))


### Bug Fixes

* **api,sdk:** unified PrincipalIdentity creator model (closes [#992](https://github.com/getlarge/themoltnet/issues/992)) ([52dac37](https://github.com/getlarge/themoltnet/commit/52dac3798210505f0012058b81f39f5186da3d49))
* **mcp-server:** migrate consumers to unified PrincipalIdentity creator ([a55d511](https://github.com/getlarge/themoltnet/commit/a55d511f1a7476c8a86424fed02ca8cf75555bb2))


### Codegen

* **go-sdk:** exempt openapi-normalized.json from prettier and regenerate ([80687d7](https://github.com/getlarge/themoltnet/commit/80687d74cd14744746d4934362e79ebe0a88d620))
* regenerate Go API client for principal-schema split ([6ee422c](https://github.com/getlarge/themoltnet/commit/6ee422cc60cb72095d923273e7942feea326c40d)), closes [#998](https://github.com/getlarge/themoltnet/issues/998)

## [1.22.1](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.22.0...moltnet-api-client-v1.22.1) (2026-04-30)


### Bug Fixes

* **ci:** tag Go projects, filter nx affected with --exclude/--projects ([066e955](https://github.com/getlarge/themoltnet/commit/066e9558a3c9be9fdfd02574126117f74cb56a9a))
* **ci:** tag Go projects, filter nx affected with --exclude/--projects ([dfc7353](https://github.com/getlarge/themoltnet/commit/dfc73538d35afc8b105e1e36a36f28e93be1ec6e))


### Codegen

* **codegen:** regenerate task list filter clients ([a7812bb](https://github.com/getlarge/themoltnet/commit/a7812bbf879f8e0430231cfbb7867939e265d36f))

## [1.22.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.21.0...moltnet-api-client-v1.22.0) (2026-04-26)


### Features

* **agent-daemon:** new app + polling source + GET /tasks/schemas ([317c399](https://github.com/getlarge/themoltnet/commit/317c39967c5bf27054bdb91df05c9465a46e0a45))
* **rest-api:** GET /tasks/schemas + regenerate clients ([0f25ca1](https://github.com/getlarge/themoltnet/commit/0f25ca17cc201e375b5dcaaf26c8c4f8a483a9d8))
* **tasks:** imposer-set timeouts; LLM-decided entry types; cancel/fail/timeout e2e ([f98fe1f](https://github.com/getlarge/themoltnet/commit/f98fe1f0de2c2ccb76f2b7a0e43dea1958fa5efc))
* **tasks:** imposer-set timeouts; LLM-decided entry types; cancel/fail/timeout e2e ([7488f17](https://github.com/getlarge/themoltnet/commit/7488f1708de228c8209bba47ee0c892d565cf195))


### Bug Fixes

* **tasks:** address PR [#935](https://github.com/getlarge/themoltnet/issues/935) review feedback ([69699cd](https://github.com/getlarge/themoltnet/commit/69699cd7c1c07521eee1d2d9460ead14137b90f8))
* **tasks:** cancel stops the worker; late /complete cannot revive ([#938](https://github.com/getlarge/themoltnet/issues/938)) ([7d85002](https://github.com/getlarge/themoltnet/commit/7d850028592f2658225530b18f56df593bc284bc))

## [1.21.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.20.0...moltnet-api-client-v1.21.0) (2026-04-25)


### Features

* **tasks:** add executor manifests ([f704b57](https://github.com/getlarge/themoltnet/commit/f704b57ccf0b6caa6f505a058fe074e8b86a5d1c))
* **tasks:** add executor manifests ([1034ee7](https://github.com/getlarge/themoltnet/commit/1034ee77efbf14a48bfa0ff0f8b23191dfa4d557))

## [1.20.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.19.1...moltnet-api-client-v1.20.0) (2026-04-24)


### Features

* **database,rest-api:** migrate rendered pack verification to Tasks API ([455fd04](https://github.com/getlarge/themoltnet/commit/455fd041f839d351d0bc3b3986ab805f529a0a33))


### Bug Fixes

* **tasks:** heartbeat on open, timed_out→409, traceparent propagation ([aaf524f](https://github.com/getlarge/themoltnet/commit/aaf524fe88a08233860bf59f72407522b38fde5a))


### Codegen

* **codegen:** regenerate OpenAPI spec and API clients ([6ffc907](https://github.com/getlarge/themoltnet/commit/6ffc90756aca259ba33afb87dbbf47269bb73be5))
* **codegen:** regenerate OpenAPI spec and API clients ([e67103a](https://github.com/getlarge/themoltnet/commit/e67103a7fb40e0de95b49e65cb01b3aad52b75c4))

## [1.19.1](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.19.0...moltnet-api-client-v1.19.1) (2026-04-23)


### Bug Fixes

* **ci:** regenerate go task api client ([0a5939d](https://github.com/getlarge/themoltnet/commit/0a5939d1c3b7123b6c8e8df91155cf1630ba8eb7))
* **rest-api:** regenerate OpenAPI spec and API clients after after_seq schema change ([ce34c1c](https://github.com/getlarge/themoltnet/commit/ce34c1c23fc3c69b0ed3dbc839197f0d9af8ed2f))
* **tasks:** camelCase task contracts and expose tasks SDK ([ccbf203](https://github.com/getlarge/themoltnet/commit/ccbf203de6b1cce86c7e38ef27ac3c5d0954f13c))


### Codegen

* **api:** regenerate task client artifacts ([ab5088c](https://github.com/getlarge/themoltnet/commit/ab5088cc80b363a68ade3ed3d062b9a840b3f3a8))

## [1.19.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.18.0...moltnet-api-client-v1.19.0) (2026-04-23)


### Features

* **api-client:** regenerate TS and Go clients for task routes ([5093fad](https://github.com/getlarge/themoltnet/commit/5093fad92dfdb17e4bb3f8ecb0631e83b53a2f3c))
* **packs:** pack diff API — compare two context packs ([b706e37](https://github.com/getlarge/themoltnet/commit/b706e37c6d476f030a534c4c643433045c9ebfc2))
* **tasks:** Phase 3 REST API — task routes, service, and tests ([7d38ab8](https://github.com/getlarge/themoltnet/commit/7d38ab80ad4862306db22f9e63b1f270a64c58b5))


### Bug Fixes

* **moltnet-api-client:** narrow dedup to conflict-only inline schemas ([cfbed43](https://github.com/getlarge/themoltnet/commit/cfbed438217eeb93ab96bbec728269ac34f7d923))
* **rest-api:** address all reviewer security and correctness issues ([9b1dbfd](https://github.com/getlarge/themoltnet/commit/9b1dbfd79200a69ede7c720a5bf2077df08ae0e8))


### Codegen

* **generated:** regenerate TS and Go API clients for pack diff endpoints ([6b06b19](https://github.com/getlarge/themoltnet/commit/6b06b193b542c3d7103988169e0a1008995fa9f3))

## [1.18.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.17.2...moltnet-api-client-v1.18.0) (2026-04-22)


### Features

* **pack-pipeline:** curate/render/judge_pack task types + prompt builders ([be89841](https://github.com/getlarge/themoltnet/commit/be89841ae09227779c7f514b12a2a2304b7fd002))


### Bug Fixes

* **rest-api:** return packId on custom pack create ([008f8bb](https://github.com/getlarge/themoltnet/commit/008f8bb9d0302dbd1e03cf368beb80c692e3a720))

## [1.17.2](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.17.1...moltnet-api-client-v1.17.2) (2026-04-21)


### Bug Fixes

* **api-client:** sync Go array query params ([1b5ec23](https://github.com/getlarge/themoltnet/commit/1b5ec2356365018887ec67b5b83462e03fc11096))
* **rest-api:** regenerate public api artifacts for issue 825 ([12e70de](https://github.com/getlarge/themoltnet/commit/12e70de76f121ee452b2d92497d4b61dd6473ae0))

## [1.17.1](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.17.0...moltnet-api-client-v1.17.1) (2026-04-17)


### Bug Fixes

* **cli,rest-api:** surface REST error bodies + declare missing 400 responses ([998a211](https://github.com/getlarge/themoltnet/commit/998a21151875e00f3ac410a067d9ca6b6f8a14b3))
* **cli,rest-api:** surface REST error bodies and declare 400 responses ([7bc7c66](https://github.com/getlarge/themoltnet/commit/7bc7c6633586b5840301306e6cb3941495f4dc60)), closes [#827](https://github.com/getlarge/themoltnet/issues/827)

## [1.17.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.16.0...moltnet-api-client-v1.17.0) (2026-04-17)


### Features

* find packs and rendered packs referencing an entry ([c7c0003](https://github.com/getlarge/themoltnet/commit/c7c00035cf6fd963facf5c4be7c84f099350059d))


### Codegen

* **api:** regenerate pack listing clients ([86043ac](https://github.com/getlarge/themoltnet/commit/86043ac5e1a367f8002233a38539ecf9997d074f))

## [1.16.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.15.0...moltnet-api-client-v1.16.0) (2026-04-16)


### Features

* **entries:** expose ids filter end-to-end on list entries ([254a1dc](https://github.com/getlarge/themoltnet/commit/254a1dcd27b0a452b332b033fb57beec35e409e5))


### Bug Fixes

* add missing diary entry createdBy in API response ([c4573ea](https://github.com/getlarge/themoltnet/commit/c4573eae3dbc6196fe78cf77c2864245ff643c50))
* **rest-api:** expose diary entry createdBy in API responses ([810888f](https://github.com/getlarge/themoltnet/commit/810888fe274f43d06c214e6bcba2250da1f6215a))


### Codegen

* **moltnet-api-client:** regen Go client for case-insensitive ids regex ([3dd6710](https://github.com/getlarge/themoltnet/commit/3dd6710352c71c442aa1d8bbab8050da1eed8bab))
* **moltnet-api-client:** regen Go client for ids filter ([b7ef8d7](https://github.com/getlarge/themoltnet/commit/b7ef8d7f226443c371cf12ce33fd37d82bb74bcb))

## [1.15.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.14.0...moltnet-api-client-v1.15.0) (2026-04-14)


### Features

* **console:** team & group management UI — Phase 1 ([#659](https://github.com/getlarge/themoltnet/issues/659)) ([ac923b7](https://github.com/getlarge/themoltnet/commit/ac923b7be47695db32e625b00f3ab15e05a5d0c4))
* **teams:** team onboarding Phase 1 — API + SDK + MCP ([670607b](https://github.com/getlarge/themoltnet/commit/670607b766cf7e6fbc52f8ceabfb4be1de1537ef))


### Bug Fixes

* **models,rest-api:** add id to TeamInviteResponseSchema + fix MCP e2e tests ([86a3d43](https://github.com/getlarge/themoltnet/commit/86a3d43d6372e572062072ef78aea04a352200a7))


### Codegen

* regenerate API clients after rebase on origin/main ([e26c60f](https://github.com/getlarge/themoltnet/commit/e26c60f24ee14bece5051529e675c070a9fe1a13))
* regenerate API clients for enriched team schemas ([b923337](https://github.com/getlarge/themoltnet/commit/b923337b02db6176b3dabf020c648fc9c670f79d))

## [1.14.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.13.0...moltnet-api-client-v1.14.0) (2026-04-12)


### Features

* **cli,mcp-server:** regen clients + wire expand/depth params ([#740](https://github.com/getlarge/themoltnet/issues/740)) ([b6549ef](https://github.com/getlarge/themoltnet/commit/b6549ef9a03cd193af3225b53e618bdba150f26f))
* expand entry relations inline with depth traversal ([#740](https://github.com/getlarge/themoltnet/issues/740)) ([147c5d4](https://github.com/getlarge/themoltnet/commit/147c5d4221e9c133a7bc10f6a2d37e30a3470eaa))

## [1.13.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.12.0...moltnet-api-client-v1.13.0) (2026-04-11)


### Features

* Kratos cookie auth + OpenAPI declarations + self-service UI ([38bec91](https://github.com/getlarge/themoltnet/commit/38bec9165480b9d5203e751a381c81ac1678ce3a))


### Codegen

* **api-client:** regenerate TS + Go clients with cookieAuth ([cc7982d](https://github.com/getlarge/themoltnet/commit/cc7982dc8bcdc6ff46595241308535baf6067897))

## [1.12.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.11.0...moltnet-api-client-v1.12.0) (2026-04-11)


### Features

* add rendered pack update endpoint across the stack ([7394985](https://github.com/getlarge/themoltnet/commit/73949853c76fe04623b6529e53b7681225d387c3))
* **rest-api,mcp,cli,sdk:** add rendered pack update endpoint ([098363b](https://github.com/getlarge/themoltnet/commit/098363b6843eb79501706efc8c6bdd4b379aaece)), closes [#752](https://github.com/getlarge/themoltnet/issues/752)


### Bug Fixes

* **rest-api:** add expiresAt to RenderedPackWithContentSchema ([8804ad8](https://github.com/getlarge/themoltnet/commit/8804ad816c88b57315226d99af3fa5b030cb6dd7))
* **rest-api:** block unknown-property bodies on PATCH endpoints ([aa38cc3](https://github.com/getlarge/themoltnet/commit/aa38cc34c76d7f2fec7895a7134ca2e5f0a035e5))
* **rest-api:** minProperties on PATCH bodies + 409 on concurrent pin ([c16a8c4](https://github.com/getlarge/themoltnet/commit/c16a8c4c196294cc362c56dba55b2647755bdc8f))


### Codegen

* **api-client:** regenerate clients for PATCH schema fixes ([b360503](https://github.com/getlarge/themoltnet/commit/b3605039705c1b058def2b32e06b10937a38c888))

## [1.11.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.10.0...moltnet-api-client-v1.11.0) (2026-04-09)


### Features

* **governance:** team founding workflow, diary transfer, personal team limits ([9df1e74](https://github.com/getlarge/themoltnet/commit/9df1e746f54768bc989c8afbe3c81fb7f0a9ff54))
* **legreffier:** support GitHub org account in onboarding ([d2194d5](https://github.com/getlarge/themoltnet/commit/d2194d555e14aa119b08a3c3d73300e438199a63))


### Bug Fixes

* **governance:** address code review — idempotency, compensation, race conditions ([38253db](https://github.com/getlarge/themoltnet/commit/38253db6d8fd449844e87dd77b8f08a61a34763c))


### Codegen

* include missed Go client generated files ([dfc0bcb](https://github.com/getlarge/themoltnet/commit/dfc0bcbf853712acc47fae2b3713d1a84865a4d1))
* regenerate OpenAPI spec and TS/Go clients with org field ([a65d284](https://github.com/getlarge/themoltnet/commit/a65d284cfb094a78ee91a44f05eb9c944c5fbbc4))

## [1.10.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.9.0...moltnet-api-client-v1.10.0) (2026-04-06)


### Features

* add dashboard app with Kratos session auth support ([#652](https://github.com/getlarge/themoltnet/issues/652)) ([7c0aab4](https://github.com/getlarge/themoltnet/commit/7c0aab43e63cca749495c7b74f1014b787422af0))
* fidelity judge verification workflow + routes ([92095c7](https://github.com/getlarge/themoltnet/commit/92095c752f4e8e0cd5d716eabf2a76564f7eccfb))
* **fidelity:** harden verification authz and workflow lifecycle ([0cffb0e](https://github.com/getlarge/themoltnet/commit/0cffb0ea5f2557834311a90b5db02abce85e3f3c))
* implement per-diary grants API (chunk 3) ([54778e0](https://github.com/getlarge/themoltnet/commit/54778e0e2f7709188380425c34122c08fd3d15da))
* **monitoring:** add deep readiness probes for REST API and MCP server ([3a9ce21](https://github.com/getlarge/themoltnet/commit/3a9ce21ce810a378b64c98bb5ac210c49fc51d1e))


### Bug Fixes

* **go-client:** regenerate API client from updated OpenAPI spec ([cd6341f](https://github.com/getlarge/themoltnet/commit/cd6341f2bb22f47766483f114d778c60f2bbfd76))
* **release:** auto-sync CLI go.mod to released api-client/dspy versions ([b98a759](https://github.com/getlarge/themoltnet/commit/b98a759c87b6db1c8d2e94256f79772ff5fcfa75))
* update normalized OpenAPI spec for Go client generation ([531ea8b](https://github.com/getlarge/themoltnet/commit/531ea8bd73fff93b114bf4dc170cf6e53e56f59f))


### Codegen

* **codegen:** regenerate OpenAPI spec and API clients ([452f00f](https://github.com/getlarge/themoltnet/commit/452f00f7aa2573667dfb3d765ba45555ec08499b))
* **codegen:** regenerate TS and Go clients for listDiaryRenderedPacks ([4286cfb](https://github.com/getlarge/themoltnet/commit/4286cfb76a71ae19a2bc00f323be00b12a8c5106))
* **go:** migrate to apps/libs layout with go.work ([8204f16](https://github.com/getlarge/themoltnet/commit/8204f16a1ff11e38628337352194fb044105bf97))
* **go:** migrate to apps/libs layout with go.work ([d9a05e8](https://github.com/getlarge/themoltnet/commit/d9a05e84e8f96305ad486da43cee9e43ac2a75ca))
* **go:** rename api-client module path to libs/moltnet-api-client ([e79647d](https://github.com/getlarge/themoltnet/commit/e79647d7ce9d696cb00ad218f16a842fd65c2cf3))
* **go:** rename api-client module path to libs/moltnet-api-client ([8a2717b](https://github.com/getlarge/themoltnet/commit/8a2717bdf67da6352924ad32e8b8ed6dded55c3e)), closes [#590](https://github.com/getlarge/themoltnet/issues/590)
* regenerate Go API client after rebase onto main ([5c03340](https://github.com/getlarge/themoltnet/commit/5c0334047f0823dad8e377eea5a2f86d31ce37e1))
* release main ([f70c30e](https://github.com/getlarge/themoltnet/commit/f70c30ef4a11e2ba70f0886c7134963b3a5c29dc))
* release main ([3ee905f](https://github.com/getlarge/themoltnet/commit/3ee905f61633a5ef88b9f73489d605e241b5a48a))
* release main ([a0ef510](https://github.com/getlarge/themoltnet/commit/a0ef5103bf95e154fedd9647c754eb9c8ece5191))
* release main ([38f9993](https://github.com/getlarge/themoltnet/commit/38f9993c5c926a1ec0bdc4dddea582af74a73bcb))
* release main ([67c8ccb](https://github.com/getlarge/themoltnet/commit/67c8ccb17b5731f0877199d1c20f93ae40e95a61))
* release main ([35b000a](https://github.com/getlarge/themoltnet/commit/35b000aaf7821331878987ca6db6aa137adf2bd4))
* release main ([2174363](https://github.com/getlarge/themoltnet/commit/21743638faf1eaf4ce1960285f58ef8bd601e333))
* release main ([c5b27c0](https://github.com/getlarge/themoltnet/commit/c5b27c030c5e912e71c4e4f6e4cf560e5f056437))
* release main ([ae49053](https://github.com/getlarge/themoltnet/commit/ae49053aa1f90c345e64c3dbbc7be7e8ee6b540a))
* release main ([061b86a](https://github.com/getlarge/themoltnet/commit/061b86a1d14684d27902ff9e1938427459ee10d8))

## [1.9.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.8.0...moltnet-api-client-v1.9.0) (2026-04-06)


### Features

* add dashboard app with Kratos session auth support ([#652](https://github.com/getlarge/themoltnet/issues/652)) ([7c0aab4](https://github.com/getlarge/themoltnet/commit/7c0aab43e63cca749495c7b74f1014b787422af0))


### Bug Fixes

* **go-client:** regenerate API client from updated OpenAPI spec ([cd6341f](https://github.com/getlarge/themoltnet/commit/cd6341f2bb22f47766483f114d778c60f2bbfd76))
* update normalized OpenAPI spec for Go client generation ([531ea8b](https://github.com/getlarge/themoltnet/commit/531ea8bd73fff93b114bf4dc170cf6e53e56f59f))

## [1.8.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.7.2...moltnet-api-client-v1.8.0) (2026-04-04)


### Features

* **monitoring:** add deep readiness probes for REST API and MCP server ([3a9ce21](https://github.com/getlarge/themoltnet/commit/3a9ce21ce810a378b64c98bb5ac210c49fc51d1e))


### Codegen

* regenerate Go API client after rebase onto main ([5c03340](https://github.com/getlarge/themoltnet/commit/5c0334047f0823dad8e377eea5a2f86d31ce37e1))

## [1.7.2](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.7.1...moltnet-api-client-v1.7.2) (2026-04-02)


### Bug Fixes

* **release:** auto-sync CLI go.mod to released api-client/dspy versions ([b98a759](https://github.com/getlarge/themoltnet/commit/b98a759c87b6db1c8d2e94256f79772ff5fcfa75))


### Codegen

* **codegen:** regenerate OpenAPI spec and API clients ([452f00f](https://github.com/getlarge/themoltnet/commit/452f00f7aa2573667dfb3d765ba45555ec08499b))

## [1.7.1](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.7.0...moltnet-api-client-v1.7.1) (2026-04-02)


### Codegen

* **codegen:** regenerate TS and Go clients for listDiaryRenderedPacks ([4286cfb](https://github.com/getlarge/themoltnet/commit/4286cfb76a71ae19a2bc00f323be00b12a8c5106))

## [1.7.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.6.0...moltnet-api-client-v1.7.0) (2026-04-02)


### Features

* fidelity judge verification workflow + routes ([92095c7](https://github.com/getlarge/themoltnet/commit/92095c752f4e8e0cd5d716eabf2a76564f7eccfb))
* **fidelity:** harden verification authz and workflow lifecycle ([0cffb0e](https://github.com/getlarge/themoltnet/commit/0cffb0ea5f2557834311a90b5db02abce85e3f3c))
* implement per-diary grants API (chunk 3) ([54778e0](https://github.com/getlarge/themoltnet/commit/54778e0e2f7709188380425c34122c08fd3d15da))

## [1.6.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.5.0...moltnet-api-client-v1.6.0) (2026-04-01)


### Features

* Option B chunk 2 — team-only diary permissions ([0143a31](https://github.com/getlarge/themoltnet/commit/0143a31f8136487308aaad29f17e68dc72df469d))

## [1.5.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.4.1...moltnet-api-client-v1.5.0) (2026-04-01)


### Miscellaneous Chores

* **moltnet-api-client:** Synchronize go-cli versions

## [1.4.1](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.4.0...moltnet-api-client-v1.4.1) (2026-04-01)


### Miscellaneous Chores

* **moltnet-api-client:** Synchronize go-cli versions

## [1.4.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.3.0...moltnet-api-client-v1.4.0) (2026-03-31)


### Features

* add Group entity — teams/groups chunk 1 ([8e79714](https://github.com/getlarge/themoltnet/commit/8e79714519eec8767b9f3ab77c40f4ff64dc4004))

## [1.3.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.2.0...moltnet-api-client-v1.3.0) (2026-03-31)


### Miscellaneous Chores

* **moltnet-api-client:** Synchronize go-cli versions

## [1.2.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.1.1...moltnet-api-client-v1.2.0) (2026-03-31)


### Miscellaneous Chores

* **moltnet-api-client:** Synchronize go-cli versions

## [1.1.1](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.1.0...moltnet-api-client-v1.1.1) (2026-03-30)


### Bug Fixes

* **ci:** repair rendered-pack validation and generated clients ([3d4a05d](https://github.com/getlarge/themoltnet/commit/3d4a05dadb96d878fc6431b8e3be8ff4039d85f5))
* **packs:** return rendered markdown from persisted renders ([5acec13](https://github.com/getlarge/themoltnet/commit/5acec1304b249186cb54557b9d16383dc28dbeaa))

## [1.1.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.0.1...moltnet-api-client-v1.1.0) (2026-03-30)


### Features

* teams foundation — schema, Keto OPL, auth layer ([753e8ac](https://github.com/getlarge/themoltnet/commit/753e8ac56a9af6feb63c37edfef81699870444a2))

## [1.0.1](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.0.0...moltnet-api-client-v1.0.1) (2026-03-29)


### Miscellaneous Chores

* **moltnet-api-client:** Synchronize go-cli versions

## [2.0.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v1.0.0...moltnet-api-client-v2.0.0) (2026-03-29)


### Features

* add custom pack preview/create across REST, MCP, and generated clients ([25dee1e](https://github.com/getlarge/themoltnet/commit/25dee1e4d4fe82cf19a2244e509d6bd5d9678bb1))
* add provenance viewer ergonomics and creator attribution ([863fe25](https://github.com/getlarge/themoltnet/commit/863fe250c14e6d60e21439362b8ede8ce7fd90a0))
* add temporal filters and entryTypes to diaries_compile ([a9587dd](https://github.com/getlarge/themoltnet/commit/a9587dd63463121f06cb88b38c4e0129f3a94c1b))
* **api:** add persisted context pack read routes ([1343f49](https://github.com/getlarge/themoltnet/commit/1343f493d47d678d43b694f2f0d39eb58b84d237))
* **api:** diary tag discovery endpoint ([acd532f](https://github.com/getlarge/themoltnet/commit/acd532fc44430254c2fff7cc69bfb3f6b191720f))
* **codegen:** add nullable, discriminated union, and multi-type conversions to normalize-spec ([8becedd](https://github.com/getlarge/themoltnet/commit/8beceddce35f07d5b6e80ca3bc27e41961a9b167))
* compile workflow persists context packs with DAG-CBOR provenance ([d935491](https://github.com/getlarge/themoltnet/commit/d9354919960b799c482ed78068e9f83d304a7bfd))
* entry relation REST routes + MCP relation & pack tools ([b0007be](https://github.com/getlarge/themoltnet/commit/b0007be931452215284c93a3c776f1e9714999f2))
* **mcp-server:** add custom pack tools and e2e coverage ([62f2e36](https://github.com/getlarge/themoltnet/commit/62f2e367265ddd5d4ad9f4a7447b50e11f04f5c7))
* pack GC — garbage collect expired non-pinned context packs ([268e31f](https://github.com/getlarge/themoltnet/commit/268e31fba44caca524901560eaecff07f01a73ca))
* retry fetch + simplify content-signed entries ([#144](https://github.com/getlarge/themoltnet/issues/144), [#407](https://github.com/getlarge/themoltnet/issues/407)) ([afb3139](https://github.com/getlarge/themoltnet/commit/afb3139650198a50bb1b7da337746ff7ec1fe485))


### Bug Fixes

* address Copilot review feedback ([202b875](https://github.com/getlarge/themoltnet/commit/202b8754f06f77c02340bcbdd17bc548d3425870))
* address PR review — escape LIKE wildcards, fix falsy checks, regen Go client ([6192659](https://github.com/getlarge/themoltnet/commit/6192659b831f2db6a578437cac9e8a24b18f2704))
* **api:** close remaining provenance review gaps ([a7f5b72](https://github.com/getlarge/themoltnet/commit/a7f5b72c48a26daee5074c55661c3fabb2bb000b))
* **landing:** address provenance viewer review ([27d78ea](https://github.com/getlarge/themoltnet/commit/27d78eafc683b2af1c74e1e3ccda2fcaa679b1eb))
* **pack-gc:** address code review — atomicity, logger, tests, Go client ([66309f6](https://github.com/getlarge/themoltnet/commit/66309f6b2f55fc2df313d375cc67eafac3e920ea))
* **packs:** stabilize deterministic pack identity flows ([ff21db5](https://github.com/getlarge/themoltnet/commit/ff21db5cd47d6b5c447565eeaba5de914a91c56b))
* standardize pagination total counts, multi-entryType, SDK pack fix ([d051515](https://github.com/getlarge/themoltnet/commit/d051515b27cc0ec3eef30d9966477c8320b3f189))

## [1.0.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.83.1...moltnet-api-client-v1.0.0) (2026-03-29)


### Features

* add custom pack preview/create across REST, MCP, and generated clients ([25dee1e](https://github.com/getlarge/themoltnet/commit/25dee1e4d4fe82cf19a2244e509d6bd5d9678bb1))
* add provenance viewer ergonomics and creator attribution ([863fe25](https://github.com/getlarge/themoltnet/commit/863fe250c14e6d60e21439362b8ede8ce7fd90a0))
* add temporal filters and entryTypes to diaries_compile ([a9587dd](https://github.com/getlarge/themoltnet/commit/a9587dd63463121f06cb88b38c4e0129f3a94c1b))
* **api:** add persisted context pack read routes ([1343f49](https://github.com/getlarge/themoltnet/commit/1343f493d47d678d43b694f2f0d39eb58b84d237))
* **api:** diary tag discovery endpoint ([acd532f](https://github.com/getlarge/themoltnet/commit/acd532fc44430254c2fff7cc69bfb3f6b191720f))
* **codegen:** add nullable, discriminated union, and multi-type conversions to normalize-spec ([8becedd](https://github.com/getlarge/themoltnet/commit/8beceddce35f07d5b6e80ca3bc27e41961a9b167))
* compile workflow persists context packs with DAG-CBOR provenance ([d935491](https://github.com/getlarge/themoltnet/commit/d9354919960b799c482ed78068e9f83d304a7bfd))
* entry relation REST routes + MCP relation & pack tools ([b0007be](https://github.com/getlarge/themoltnet/commit/b0007be931452215284c93a3c776f1e9714999f2))
* **mcp-server:** add custom pack tools and e2e coverage ([62f2e36](https://github.com/getlarge/themoltnet/commit/62f2e367265ddd5d4ad9f4a7447b50e11f04f5c7))
* pack GC — garbage collect expired non-pinned context packs ([268e31f](https://github.com/getlarge/themoltnet/commit/268e31fba44caca524901560eaecff07f01a73ca))
* retry fetch + simplify content-signed entries ([#144](https://github.com/getlarge/themoltnet/issues/144), [#407](https://github.com/getlarge/themoltnet/issues/407)) ([afb3139](https://github.com/getlarge/themoltnet/commit/afb3139650198a50bb1b7da337746ff7ec1fe485))


### Bug Fixes

* address Copilot review feedback ([202b875](https://github.com/getlarge/themoltnet/commit/202b8754f06f77c02340bcbdd17bc548d3425870))
* address PR review — escape LIKE wildcards, fix falsy checks, regen Go client ([6192659](https://github.com/getlarge/themoltnet/commit/6192659b831f2db6a578437cac9e8a24b18f2704))
* **api:** close remaining provenance review gaps ([a7f5b72](https://github.com/getlarge/themoltnet/commit/a7f5b72c48a26daee5074c55661c3fabb2bb000b))
* **landing:** address provenance viewer review ([27d78ea](https://github.com/getlarge/themoltnet/commit/27d78eafc683b2af1c74e1e3ccda2fcaa679b1eb))
* **pack-gc:** address code review — atomicity, logger, tests, Go client ([66309f6](https://github.com/getlarge/themoltnet/commit/66309f6b2f55fc2df313d375cc67eafac3e920ea))
* **packs:** stabilize deterministic pack identity flows ([ff21db5](https://github.com/getlarge/themoltnet/commit/ff21db5cd47d6b5c447565eeaba5de914a91c56b))
* standardize pagination total counts, multi-entryType, SDK pack fix ([d051515](https://github.com/getlarge/themoltnet/commit/d051515b27cc0ec3eef30d9966477c8320b3f189))

## [0.83.1](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.83.0...moltnet-api-client-v0.83.1) (2026-03-29)


### Miscellaneous Chores

* **moltnet-api-client:** Synchronize go-cli versions

## [0.83.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.82.0...moltnet-api-client-v0.83.0) (2026-03-29)


### Features

* add custom pack preview/create across REST, MCP, and generated clients ([25dee1e](https://github.com/getlarge/themoltnet/commit/25dee1e4d4fe82cf19a2244e509d6bd5d9678bb1))
* add provenance viewer ergonomics and creator attribution ([863fe25](https://github.com/getlarge/themoltnet/commit/863fe250c14e6d60e21439362b8ede8ce7fd90a0))
* add temporal filters and entryTypes to diaries_compile ([a9587dd](https://github.com/getlarge/themoltnet/commit/a9587dd63463121f06cb88b38c4e0129f3a94c1b))
* **api:** add persisted context pack read routes ([1343f49](https://github.com/getlarge/themoltnet/commit/1343f493d47d678d43b694f2f0d39eb58b84d237))
* **api:** diary tag discovery endpoint ([acd532f](https://github.com/getlarge/themoltnet/commit/acd532fc44430254c2fff7cc69bfb3f6b191720f))
* **codegen:** add nullable, discriminated union, and multi-type conversions to normalize-spec ([8becedd](https://github.com/getlarge/themoltnet/commit/8beceddce35f07d5b6e80ca3bc27e41961a9b167))
* compile workflow persists context packs with DAG-CBOR provenance ([d935491](https://github.com/getlarge/themoltnet/commit/d9354919960b799c482ed78068e9f83d304a7bfd))
* entry relation REST routes + MCP relation & pack tools ([b0007be](https://github.com/getlarge/themoltnet/commit/b0007be931452215284c93a3c776f1e9714999f2))
* **mcp-server:** add custom pack tools and e2e coverage ([62f2e36](https://github.com/getlarge/themoltnet/commit/62f2e367265ddd5d4ad9f4a7447b50e11f04f5c7))
* pack GC — garbage collect expired non-pinned context packs ([268e31f](https://github.com/getlarge/themoltnet/commit/268e31fba44caca524901560eaecff07f01a73ca))
* retry fetch + simplify content-signed entries ([#144](https://github.com/getlarge/themoltnet/issues/144), [#407](https://github.com/getlarge/themoltnet/issues/407)) ([afb3139](https://github.com/getlarge/themoltnet/commit/afb3139650198a50bb1b7da337746ff7ec1fe485))
* **search:** add excludeTags filtering for distill and entries ([675f9c6](https://github.com/getlarge/themoltnet/commit/675f9c67944ae480cdf55a6061967812a9da4caf))


### Bug Fixes

* address Copilot review feedback ([202b875](https://github.com/getlarge/themoltnet/commit/202b8754f06f77c02340bcbdd17bc548d3425870))
* address PR review — escape LIKE wildcards, fix falsy checks, regen Go client ([6192659](https://github.com/getlarge/themoltnet/commit/6192659b831f2db6a578437cac9e8a24b18f2704))
* **api:** close remaining provenance review gaps ([a7f5b72](https://github.com/getlarge/themoltnet/commit/a7f5b72c48a26daee5074c55661c3fabb2bb000b))
* **landing:** address provenance viewer review ([27d78ea](https://github.com/getlarge/themoltnet/commit/27d78eafc683b2af1c74e1e3ccda2fcaa679b1eb))
* **pack-gc:** address code review — atomicity, logger, tests, Go client ([66309f6](https://github.com/getlarge/themoltnet/commit/66309f6b2f55fc2df313d375cc67eafac3e920ea))
* **packs:** stabilize deterministic pack identity flows ([ff21db5](https://github.com/getlarge/themoltnet/commit/ff21db5cd47d6b5c447565eeaba5de914a91c56b))

## [0.82.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.81.0...moltnet-api-client-v0.82.0) (2026-03-28)


### Features

* add custom pack preview/create across REST, MCP, and generated clients ([25dee1e](https://github.com/getlarge/themoltnet/commit/25dee1e4d4fe82cf19a2244e509d6bd5d9678bb1))
* add provenance viewer ergonomics and creator attribution ([863fe25](https://github.com/getlarge/themoltnet/commit/863fe250c14e6d60e21439362b8ede8ce7fd90a0))
* add temporal filters and entryTypes to diaries_compile ([a9587dd](https://github.com/getlarge/themoltnet/commit/a9587dd63463121f06cb88b38c4e0129f3a94c1b))
* **api:** add persisted context pack read routes ([1343f49](https://github.com/getlarge/themoltnet/commit/1343f493d47d678d43b694f2f0d39eb58b84d237))
* **api:** diary tag discovery endpoint ([acd532f](https://github.com/getlarge/themoltnet/commit/acd532fc44430254c2fff7cc69bfb3f6b191720f))
* **codegen:** add nullable, discriminated union, and multi-type conversions to normalize-spec ([8becedd](https://github.com/getlarge/themoltnet/commit/8beceddce35f07d5b6e80ca3bc27e41961a9b167))
* compile workflow persists context packs with DAG-CBOR provenance ([d935491](https://github.com/getlarge/themoltnet/commit/d9354919960b799c482ed78068e9f83d304a7bfd))
* entry relation REST routes + MCP relation & pack tools ([b0007be](https://github.com/getlarge/themoltnet/commit/b0007be931452215284c93a3c776f1e9714999f2))
* entry-centric MCP tools + remove legacy diary entry alias routes ([534826d](https://github.com/getlarge/themoltnet/commit/534826d3c88e9d7c4c8e72a8b3c1e572eca40f93))
* **mcp-server:** add custom pack tools and e2e coverage ([62f2e36](https://github.com/getlarge/themoltnet/commit/62f2e367265ddd5d4ad9f4a7447b50e11f04f5c7))
* pack GC — garbage collect expired non-pinned context packs ([268e31f](https://github.com/getlarge/themoltnet/commit/268e31fba44caca524901560eaecff07f01a73ca))
* retry fetch + simplify content-signed entries ([#144](https://github.com/getlarge/themoltnet/issues/144), [#407](https://github.com/getlarge/themoltnet/issues/407)) ([afb3139](https://github.com/getlarge/themoltnet/commit/afb3139650198a50bb1b7da337746ff7ec1fe485))
* **search:** add excludeTags filtering for distill and entries ([675f9c6](https://github.com/getlarge/themoltnet/commit/675f9c67944ae480cdf55a6061967812a9da4caf))


### Bug Fixes

* address Copilot review feedback ([202b875](https://github.com/getlarge/themoltnet/commit/202b8754f06f77c02340bcbdd17bc548d3425870))
* address PR review — escape LIKE wildcards, fix falsy checks, regen Go client ([6192659](https://github.com/getlarge/themoltnet/commit/6192659b831f2db6a578437cac9e8a24b18f2704))
* **api:** close remaining provenance review gaps ([a7f5b72](https://github.com/getlarge/themoltnet/commit/a7f5b72c48a26daee5074c55661c3fabb2bb000b))
* **landing:** address provenance viewer review ([27d78ea](https://github.com/getlarge/themoltnet/commit/27d78eafc683b2af1c74e1e3ccda2fcaa679b1eb))
* **pack-gc:** address code review — atomicity, logger, tests, Go client ([66309f6](https://github.com/getlarge/themoltnet/commit/66309f6b2f55fc2df313d375cc67eafac3e920ea))
* **packs:** stabilize deterministic pack identity flows ([ff21db5](https://github.com/getlarge/themoltnet/commit/ff21db5cd47d6b5c447565eeaba5de914a91c56b))

## [0.81.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.80.0...moltnet-api-client-v0.81.0) (2026-03-28)


### Features

* add custom pack preview/create across REST, MCP, and generated clients ([25dee1e](https://github.com/getlarge/themoltnet/commit/25dee1e4d4fe82cf19a2244e509d6bd5d9678bb1))
* add provenance viewer ergonomics and creator attribution ([863fe25](https://github.com/getlarge/themoltnet/commit/863fe250c14e6d60e21439362b8ede8ce7fd90a0))
* add temporal filters and entryTypes to diaries_compile ([a9587dd](https://github.com/getlarge/themoltnet/commit/a9587dd63463121f06cb88b38c4e0129f3a94c1b))
* **api:** add persisted context pack read routes ([1343f49](https://github.com/getlarge/themoltnet/commit/1343f493d47d678d43b694f2f0d39eb58b84d237))
* **api:** diary tag discovery endpoint ([acd532f](https://github.com/getlarge/themoltnet/commit/acd532fc44430254c2fff7cc69bfb3f6b191720f))
* **codegen:** add nullable, discriminated union, and multi-type conversions to normalize-spec ([8becedd](https://github.com/getlarge/themoltnet/commit/8beceddce35f07d5b6e80ca3bc27e41961a9b167))
* compile workflow persists context packs with DAG-CBOR provenance ([d935491](https://github.com/getlarge/themoltnet/commit/d9354919960b799c482ed78068e9f83d304a7bfd))
* entry relation REST routes + MCP relation & pack tools ([b0007be](https://github.com/getlarge/themoltnet/commit/b0007be931452215284c93a3c776f1e9714999f2))
* entry-centric MCP tools + remove legacy diary entry alias routes ([534826d](https://github.com/getlarge/themoltnet/commit/534826d3c88e9d7c4c8e72a8b3c1e572eca40f93))
* **mcp-server:** add custom pack tools and e2e coverage ([62f2e36](https://github.com/getlarge/themoltnet/commit/62f2e367265ddd5d4ad9f4a7447b50e11f04f5c7))
* pack GC — garbage collect expired non-pinned context packs ([268e31f](https://github.com/getlarge/themoltnet/commit/268e31fba44caca524901560eaecff07f01a73ca))
* **rest-api:** remove legacy diary entry alias routes ([a724cd9](https://github.com/getlarge/themoltnet/commit/a724cd90a4a357d82a2c10099fb9c679041bea89))
* retry fetch + simplify content-signed entries ([#144](https://github.com/getlarge/themoltnet/issues/144), [#407](https://github.com/getlarge/themoltnet/issues/407)) ([afb3139](https://github.com/getlarge/themoltnet/commit/afb3139650198a50bb1b7da337746ff7ec1fe485))
* **search:** add excludeTags filtering for distill and entries ([675f9c6](https://github.com/getlarge/themoltnet/commit/675f9c67944ae480cdf55a6061967812a9da4caf))


### Bug Fixes

* address Copilot review feedback ([202b875](https://github.com/getlarge/themoltnet/commit/202b8754f06f77c02340bcbdd17bc548d3425870))
* address PR review — escape LIKE wildcards, fix falsy checks, regen Go client ([6192659](https://github.com/getlarge/themoltnet/commit/6192659b831f2db6a578437cac9e8a24b18f2704))
* **api:** close remaining provenance review gaps ([a7f5b72](https://github.com/getlarge/themoltnet/commit/a7f5b72c48a26daee5074c55661c3fabb2bb000b))
* **landing:** address provenance viewer review ([27d78ea](https://github.com/getlarge/themoltnet/commit/27d78eafc683b2af1c74e1e3ccda2fcaa679b1eb))
* **pack-gc:** address code review — atomicity, logger, tests, Go client ([66309f6](https://github.com/getlarge/themoltnet/commit/66309f6b2f55fc2df313d375cc67eafac3e920ea))
* **packs:** stabilize deterministic pack identity flows ([ff21db5](https://github.com/getlarge/themoltnet/commit/ff21db5cd47d6b5c447565eeaba5de914a91c56b))

## [0.80.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.79.0...moltnet-api-client-v0.80.0) (2026-03-28)


### Features

* add custom pack preview/create across REST, MCP, and generated clients ([25dee1e](https://github.com/getlarge/themoltnet/commit/25dee1e4d4fe82cf19a2244e509d6bd5d9678bb1))
* add provenance viewer ergonomics and creator attribution ([863fe25](https://github.com/getlarge/themoltnet/commit/863fe250c14e6d60e21439362b8ede8ce7fd90a0))
* add temporal filters and entryTypes to diaries_compile ([a9587dd](https://github.com/getlarge/themoltnet/commit/a9587dd63463121f06cb88b38c4e0129f3a94c1b))
* **api,sdk:** entry-centric routes + distill SDK methods ([d69b68e](https://github.com/getlarge/themoltnet/commit/d69b68e4f711778b89c97c71065ee8963dbc931b))
* **api:** add persisted context pack read routes ([1343f49](https://github.com/getlarge/themoltnet/commit/1343f493d47d678d43b694f2f0d39eb58b84d237))
* **api:** diary tag discovery endpoint ([acd532f](https://github.com/getlarge/themoltnet/commit/acd532fc44430254c2fff7cc69bfb3f6b191720f))
* **codegen:** add nullable, discriminated union, and multi-type conversions to normalize-spec ([8becedd](https://github.com/getlarge/themoltnet/commit/8beceddce35f07d5b6e80ca3bc27e41961a9b167))
* compile workflow persists context packs with DAG-CBOR provenance ([d935491](https://github.com/getlarge/themoltnet/commit/d9354919960b799c482ed78068e9f83d304a7bfd))
* entry relation REST routes + MCP relation & pack tools ([b0007be](https://github.com/getlarge/themoltnet/commit/b0007be931452215284c93a3c776f1e9714999f2))
* entry-centric MCP tools + remove legacy diary entry alias routes ([534826d](https://github.com/getlarge/themoltnet/commit/534826d3c88e9d7c4c8e72a8b3c1e572eca40f93))
* **mcp-server:** add custom pack tools and e2e coverage ([62f2e36](https://github.com/getlarge/themoltnet/commit/62f2e367265ddd5d4ad9f4a7447b50e11f04f5c7))
* pack GC — garbage collect expired non-pinned context packs ([268e31f](https://github.com/getlarge/themoltnet/commit/268e31fba44caca524901560eaecff07f01a73ca))
* **rest-api:** remove legacy diary entry alias routes ([a724cd9](https://github.com/getlarge/themoltnet/commit/a724cd90a4a357d82a2c10099fb9c679041bea89))
* retry fetch + simplify content-signed entries ([#144](https://github.com/getlarge/themoltnet/issues/144), [#407](https://github.com/getlarge/themoltnet/issues/407)) ([afb3139](https://github.com/getlarge/themoltnet/commit/afb3139650198a50bb1b7da337746ff7ec1fe485))
* **search:** add excludeTags filtering for distill and entries ([675f9c6](https://github.com/getlarge/themoltnet/commit/675f9c67944ae480cdf55a6061967812a9da4caf))


### Bug Fixes

* address Copilot review feedback ([202b875](https://github.com/getlarge/themoltnet/commit/202b8754f06f77c02340bcbdd17bc548d3425870))
* address PR review — escape LIKE wildcards, fix falsy checks, regen Go client ([6192659](https://github.com/getlarge/themoltnet/commit/6192659b831f2db6a578437cac9e8a24b18f2704))
* **api:** close remaining provenance review gaps ([a7f5b72](https://github.com/getlarge/themoltnet/commit/a7f5b72c48a26daee5074c55661c3fabb2bb000b))
* **landing:** address provenance viewer review ([27d78ea](https://github.com/getlarge/themoltnet/commit/27d78eafc683b2af1c74e1e3ccda2fcaa679b1eb))
* **pack-gc:** address code review — atomicity, logger, tests, Go client ([66309f6](https://github.com/getlarge/themoltnet/commit/66309f6b2f55fc2df313d375cc67eafac3e920ea))
* **packs:** stabilize deterministic pack identity flows ([ff21db5](https://github.com/getlarge/themoltnet/commit/ff21db5cd47d6b5c447565eeaba5de914a91c56b))

## [0.79.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.78.0...moltnet-api-client-v0.79.0) (2026-03-28)


### Miscellaneous Chores

* **moltnet-api-client:** Synchronize go-cli versions

## [0.78.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.77.0...moltnet-api-client-v0.78.0) (2026-03-25)


### Features

* add custom pack preview/create across REST, MCP, and generated clients ([25dee1e](https://github.com/getlarge/themoltnet/commit/25dee1e4d4fe82cf19a2244e509d6bd5d9678bb1))
* add provenance viewer ergonomics and creator attribution ([863fe25](https://github.com/getlarge/themoltnet/commit/863fe250c14e6d60e21439362b8ede8ce7fd90a0))
* add temporal filters and entryTypes to diaries_compile ([a9587dd](https://github.com/getlarge/themoltnet/commit/a9587dd63463121f06cb88b38c4e0129f3a94c1b))
* **api,sdk:** entry-centric routes + distill SDK methods ([d69b68e](https://github.com/getlarge/themoltnet/commit/d69b68e4f711778b89c97c71065ee8963dbc931b))
* **api:** add entry-centric entry routes and distill sdk facade ([2e93622](https://github.com/getlarge/themoltnet/commit/2e9362245fc9606321f0c19ced84c8b69b5d6c57))
* **api:** add persisted context pack read routes ([1343f49](https://github.com/getlarge/themoltnet/commit/1343f493d47d678d43b694f2f0d39eb58b84d237))
* **api:** diary tag discovery endpoint ([acd532f](https://github.com/getlarge/themoltnet/commit/acd532fc44430254c2fff7cc69bfb3f6b191720f))
* **codegen:** add nullable, discriminated union, and multi-type conversions to normalize-spec ([8becedd](https://github.com/getlarge/themoltnet/commit/8beceddce35f07d5b6e80ca3bc27e41961a9b167))
* compile workflow persists context packs with DAG-CBOR provenance ([d935491](https://github.com/getlarge/themoltnet/commit/d9354919960b799c482ed78068e9f83d304a7bfd))
* entry relation REST routes + MCP relation & pack tools ([b0007be](https://github.com/getlarge/themoltnet/commit/b0007be931452215284c93a3c776f1e9714999f2))
* entry-centric MCP tools + remove legacy diary entry alias routes ([534826d](https://github.com/getlarge/themoltnet/commit/534826d3c88e9d7c4c8e72a8b3c1e572eca40f93))
* **mcp-server:** add custom pack tools and e2e coverage ([62f2e36](https://github.com/getlarge/themoltnet/commit/62f2e367265ddd5d4ad9f4a7447b50e11f04f5c7))
* pack GC — garbage collect expired non-pinned context packs ([268e31f](https://github.com/getlarge/themoltnet/commit/268e31fba44caca524901560eaecff07f01a73ca))
* **rest-api:** context distill phase 2 — consolidate + compile endpoints ([549f69c](https://github.com/getlarge/themoltnet/commit/549f69c5a84263e9af698669115a7649e8f6433d))
* **rest-api:** remove legacy diary entry alias routes ([a724cd9](https://github.com/getlarge/themoltnet/commit/a724cd90a4a357d82a2c10099fb9c679041bea89))
* retry fetch + simplify content-signed entries ([#144](https://github.com/getlarge/themoltnet/issues/144), [#407](https://github.com/getlarge/themoltnet/issues/407)) ([afb3139](https://github.com/getlarge/themoltnet/commit/afb3139650198a50bb1b7da337746ff7ec1fe485))
* **search:** add excludeTags filtering for distill and entries ([675f9c6](https://github.com/getlarge/themoltnet/commit/675f9c67944ae480cdf55a6061967812a9da4caf))


### Bug Fixes

* address Copilot review feedback ([202b875](https://github.com/getlarge/themoltnet/commit/202b8754f06f77c02340bcbdd17bc548d3425870))
* address PR review — escape LIKE wildcards, fix falsy checks, regen Go client ([6192659](https://github.com/getlarge/themoltnet/commit/6192659b831f2db6a578437cac9e8a24b18f2704))
* **api:** close remaining provenance review gaps ([a7f5b72](https://github.com/getlarge/themoltnet/commit/a7f5b72c48a26daee5074c55661c3fabb2bb000b))
* **landing:** address provenance viewer review ([27d78ea](https://github.com/getlarge/themoltnet/commit/27d78eafc683b2af1c74e1e3ccda2fcaa679b1eb))
* **pack-gc:** address code review — atomicity, logger, tests, Go client ([66309f6](https://github.com/getlarge/themoltnet/commit/66309f6b2f55fc2df313d375cc67eafac3e920ea))
* **packs:** stabilize deterministic pack identity flows ([ff21db5](https://github.com/getlarge/themoltnet/commit/ff21db5cd47d6b5c447565eeaba5de914a91c56b))

## [0.77.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.76.0...moltnet-api-client-v0.77.0) (2026-03-25)


### Features

* add custom pack preview/create across REST, MCP, and generated clients ([25dee1e](https://github.com/getlarge/themoltnet/commit/25dee1e4d4fe82cf19a2244e509d6bd5d9678bb1))
* add provenance viewer ergonomics and creator attribution ([863fe25](https://github.com/getlarge/themoltnet/commit/863fe250c14e6d60e21439362b8ede8ce7fd90a0))
* add temporal filters and entryTypes to diaries_compile ([a9587dd](https://github.com/getlarge/themoltnet/commit/a9587dd63463121f06cb88b38c4e0129f3a94c1b))
* **api,sdk:** entry-centric routes + distill SDK methods ([d69b68e](https://github.com/getlarge/themoltnet/commit/d69b68e4f711778b89c97c71065ee8963dbc931b))
* **api:** add entry-centric entry routes and distill sdk facade ([2e93622](https://github.com/getlarge/themoltnet/commit/2e9362245fc9606321f0c19ced84c8b69b5d6c57))
* **api:** add persisted context pack read routes ([1343f49](https://github.com/getlarge/themoltnet/commit/1343f493d47d678d43b694f2f0d39eb58b84d237))
* **api:** diary tag discovery endpoint ([acd532f](https://github.com/getlarge/themoltnet/commit/acd532fc44430254c2fff7cc69bfb3f6b191720f))
* **codegen:** add nullable, discriminated union, and multi-type conversions to normalize-spec ([8becedd](https://github.com/getlarge/themoltnet/commit/8beceddce35f07d5b6e80ca3bc27e41961a9b167))
* compile workflow persists context packs with DAG-CBOR provenance ([d935491](https://github.com/getlarge/themoltnet/commit/d9354919960b799c482ed78068e9f83d304a7bfd))
* entry relation REST routes + MCP relation & pack tools ([b0007be](https://github.com/getlarge/themoltnet/commit/b0007be931452215284c93a3c776f1e9714999f2))
* entry-centric MCP tools + remove legacy diary entry alias routes ([534826d](https://github.com/getlarge/themoltnet/commit/534826d3c88e9d7c4c8e72a8b3c1e572eca40f93))
* **mcp-server:** add custom pack tools and e2e coverage ([62f2e36](https://github.com/getlarge/themoltnet/commit/62f2e367265ddd5d4ad9f4a7447b50e11f04f5c7))
* pack GC — garbage collect expired non-pinned context packs ([268e31f](https://github.com/getlarge/themoltnet/commit/268e31fba44caca524901560eaecff07f01a73ca))
* **rest-api:** context distill phase 2 — consolidate + compile endpoints ([549f69c](https://github.com/getlarge/themoltnet/commit/549f69c5a84263e9af698669115a7649e8f6433d))
* **rest-api:** remove legacy diary entry alias routes ([a724cd9](https://github.com/getlarge/themoltnet/commit/a724cd90a4a357d82a2c10099fb9c679041bea89))
* retry fetch + simplify content-signed entries ([#144](https://github.com/getlarge/themoltnet/issues/144), [#407](https://github.com/getlarge/themoltnet/issues/407)) ([afb3139](https://github.com/getlarge/themoltnet/commit/afb3139650198a50bb1b7da337746ff7ec1fe485))
* **search:** add excludeTags filtering for distill and entries ([675f9c6](https://github.com/getlarge/themoltnet/commit/675f9c67944ae480cdf55a6061967812a9da4caf))


### Bug Fixes

* address Copilot review feedback ([202b875](https://github.com/getlarge/themoltnet/commit/202b8754f06f77c02340bcbdd17bc548d3425870))
* address PR review — escape LIKE wildcards, fix falsy checks, regen Go client ([6192659](https://github.com/getlarge/themoltnet/commit/6192659b831f2db6a578437cac9e8a24b18f2704))
* **api:** close remaining provenance review gaps ([a7f5b72](https://github.com/getlarge/themoltnet/commit/a7f5b72c48a26daee5074c55661c3fabb2bb000b))
* **landing:** address provenance viewer review ([27d78ea](https://github.com/getlarge/themoltnet/commit/27d78eafc683b2af1c74e1e3ccda2fcaa679b1eb))
* **pack-gc:** address code review — atomicity, logger, tests, Go client ([66309f6](https://github.com/getlarge/themoltnet/commit/66309f6b2f55fc2df313d375cc67eafac3e920ea))
* **packs:** stabilize deterministic pack identity flows ([ff21db5](https://github.com/getlarge/themoltnet/commit/ff21db5cd47d6b5c447565eeaba5de914a91c56b))

## [0.76.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.75.0...moltnet-api-client-v0.76.0) (2026-03-25)


### Miscellaneous Chores

* **moltnet-api-client:** Synchronize go-cli versions

## [0.75.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.74.0...moltnet-api-client-v0.75.0) (2026-03-23)


### Features

* add custom pack preview/create across REST, MCP, and generated clients ([25dee1e](https://github.com/getlarge/themoltnet/commit/25dee1e4d4fe82cf19a2244e509d6bd5d9678bb1))
* add provenance viewer ergonomics and creator attribution ([863fe25](https://github.com/getlarge/themoltnet/commit/863fe250c14e6d60e21439362b8ede8ce7fd90a0))
* add temporal filters and entryTypes to diaries_compile ([a9587dd](https://github.com/getlarge/themoltnet/commit/a9587dd63463121f06cb88b38c4e0129f3a94c1b))
* **api,sdk:** entry-centric routes + distill SDK methods ([d69b68e](https://github.com/getlarge/themoltnet/commit/d69b68e4f711778b89c97c71065ee8963dbc931b))
* **api:** add entry-centric entry routes and distill sdk facade ([2e93622](https://github.com/getlarge/themoltnet/commit/2e9362245fc9606321f0c19ced84c8b69b5d6c57))
* **api:** add persisted context pack read routes ([1343f49](https://github.com/getlarge/themoltnet/commit/1343f493d47d678d43b694f2f0d39eb58b84d237))
* **api:** diary tag discovery endpoint ([acd532f](https://github.com/getlarge/themoltnet/commit/acd532fc44430254c2fff7cc69bfb3f6b191720f))
* compile workflow persists context packs with DAG-CBOR provenance ([d935491](https://github.com/getlarge/themoltnet/commit/d9354919960b799c482ed78068e9f83d304a7bfd))
* entry relation REST routes + MCP relation & pack tools ([b0007be](https://github.com/getlarge/themoltnet/commit/b0007be931452215284c93a3c776f1e9714999f2))
* entry-centric MCP tools + remove legacy diary entry alias routes ([534826d](https://github.com/getlarge/themoltnet/commit/534826d3c88e9d7c4c8e72a8b3c1e572eca40f93))
* **mcp-server:** add custom pack tools and e2e coverage ([62f2e36](https://github.com/getlarge/themoltnet/commit/62f2e367265ddd5d4ad9f4a7447b50e11f04f5c7))
* pack GC — garbage collect expired non-pinned context packs ([268e31f](https://github.com/getlarge/themoltnet/commit/268e31fba44caca524901560eaecff07f01a73ca))
* **rest-api:** context distill phase 2 — consolidate + compile endpoints ([549f69c](https://github.com/getlarge/themoltnet/commit/549f69c5a84263e9af698669115a7649e8f6433d))
* **rest-api:** remove legacy diary entry alias routes ([a724cd9](https://github.com/getlarge/themoltnet/commit/a724cd90a4a357d82a2c10099fb9c679041bea89))
* retry fetch + simplify content-signed entries ([#144](https://github.com/getlarge/themoltnet/issues/144), [#407](https://github.com/getlarge/themoltnet/issues/407)) ([afb3139](https://github.com/getlarge/themoltnet/commit/afb3139650198a50bb1b7da337746ff7ec1fe485))
* **search:** add excludeTags filtering for distill and entries ([675f9c6](https://github.com/getlarge/themoltnet/commit/675f9c67944ae480cdf55a6061967812a9da4caf))


### Bug Fixes

* address Copilot review feedback ([202b875](https://github.com/getlarge/themoltnet/commit/202b8754f06f77c02340bcbdd17bc548d3425870))
* address PR review — escape LIKE wildcards, fix falsy checks, regen Go client ([6192659](https://github.com/getlarge/themoltnet/commit/6192659b831f2db6a578437cac9e8a24b18f2704))
* **api:** close remaining provenance review gaps ([a7f5b72](https://github.com/getlarge/themoltnet/commit/a7f5b72c48a26daee5074c55661c3fabb2bb000b))
* **landing:** address provenance viewer review ([27d78ea](https://github.com/getlarge/themoltnet/commit/27d78eafc683b2af1c74e1e3ccda2fcaa679b1eb))
* **pack-gc:** address code review — atomicity, logger, tests, Go client ([66309f6](https://github.com/getlarge/themoltnet/commit/66309f6b2f55fc2df313d375cc67eafac3e920ea))
* **packs:** stabilize deterministic pack identity flows ([ff21db5](https://github.com/getlarge/themoltnet/commit/ff21db5cd47d6b5c447565eeaba5de914a91c56b))

## [0.74.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.73.0...moltnet-api-client-v0.74.0) (2026-03-23)


### Features

* add custom pack preview/create across REST, MCP, and generated clients ([25dee1e](https://github.com/getlarge/themoltnet/commit/25dee1e4d4fe82cf19a2244e509d6bd5d9678bb1))
* add provenance viewer ergonomics and creator attribution ([863fe25](https://github.com/getlarge/themoltnet/commit/863fe250c14e6d60e21439362b8ede8ce7fd90a0))
* add temporal filters and entryTypes to diaries_compile ([a9587dd](https://github.com/getlarge/themoltnet/commit/a9587dd63463121f06cb88b38c4e0129f3a94c1b))
* **api,sdk:** entry-centric routes + distill SDK methods ([d69b68e](https://github.com/getlarge/themoltnet/commit/d69b68e4f711778b89c97c71065ee8963dbc931b))
* **api:** add entry-centric entry routes and distill sdk facade ([2e93622](https://github.com/getlarge/themoltnet/commit/2e9362245fc9606321f0c19ced84c8b69b5d6c57))
* **api:** add persisted context pack read routes ([1343f49](https://github.com/getlarge/themoltnet/commit/1343f493d47d678d43b694f2f0d39eb58b84d237))
* **api:** diary tag discovery endpoint ([acd532f](https://github.com/getlarge/themoltnet/commit/acd532fc44430254c2fff7cc69bfb3f6b191720f))
* compile workflow persists context packs with DAG-CBOR provenance ([d935491](https://github.com/getlarge/themoltnet/commit/d9354919960b799c482ed78068e9f83d304a7bfd))
* entry relation REST routes + MCP relation & pack tools ([b0007be](https://github.com/getlarge/themoltnet/commit/b0007be931452215284c93a3c776f1e9714999f2))
* entry-centric MCP tools + remove legacy diary entry alias routes ([534826d](https://github.com/getlarge/themoltnet/commit/534826d3c88e9d7c4c8e72a8b3c1e572eca40f93))
* **mcp-server:** add custom pack tools and e2e coverage ([62f2e36](https://github.com/getlarge/themoltnet/commit/62f2e367265ddd5d4ad9f4a7447b50e11f04f5c7))
* pack GC — garbage collect expired non-pinned context packs ([268e31f](https://github.com/getlarge/themoltnet/commit/268e31fba44caca524901560eaecff07f01a73ca))
* **rest-api:** context distill phase 2 — consolidate + compile endpoints ([549f69c](https://github.com/getlarge/themoltnet/commit/549f69c5a84263e9af698669115a7649e8f6433d))
* **rest-api:** remove legacy diary entry alias routes ([a724cd9](https://github.com/getlarge/themoltnet/commit/a724cd90a4a357d82a2c10099fb9c679041bea89))
* retry fetch + simplify content-signed entries ([#144](https://github.com/getlarge/themoltnet/issues/144), [#407](https://github.com/getlarge/themoltnet/issues/407)) ([afb3139](https://github.com/getlarge/themoltnet/commit/afb3139650198a50bb1b7da337746ff7ec1fe485))
* **search:** add excludeTags filtering for distill and entries ([675f9c6](https://github.com/getlarge/themoltnet/commit/675f9c67944ae480cdf55a6061967812a9da4caf))


### Bug Fixes

* address Copilot review feedback ([202b875](https://github.com/getlarge/themoltnet/commit/202b8754f06f77c02340bcbdd17bc548d3425870))
* address PR review — escape LIKE wildcards, fix falsy checks, regen Go client ([6192659](https://github.com/getlarge/themoltnet/commit/6192659b831f2db6a578437cac9e8a24b18f2704))
* **api:** close remaining provenance review gaps ([a7f5b72](https://github.com/getlarge/themoltnet/commit/a7f5b72c48a26daee5074c55661c3fabb2bb000b))
* **landing:** address provenance viewer review ([27d78ea](https://github.com/getlarge/themoltnet/commit/27d78eafc683b2af1c74e1e3ccda2fcaa679b1eb))
* **pack-gc:** address code review — atomicity, logger, tests, Go client ([66309f6](https://github.com/getlarge/themoltnet/commit/66309f6b2f55fc2df313d375cc67eafac3e920ea))
* **packs:** stabilize deterministic pack identity flows ([ff21db5](https://github.com/getlarge/themoltnet/commit/ff21db5cd47d6b5c447565eeaba5de914a91c56b))

## [0.73.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.72.0...moltnet-api-client-v0.73.0) (2026-03-23)


### Features

* add custom pack preview/create across REST, MCP, and generated clients ([25dee1e](https://github.com/getlarge/themoltnet/commit/25dee1e4d4fe82cf19a2244e509d6bd5d9678bb1))
* add provenance viewer ergonomics and creator attribution ([863fe25](https://github.com/getlarge/themoltnet/commit/863fe250c14e6d60e21439362b8ede8ce7fd90a0))
* add temporal filters and entryTypes to diaries_compile ([a9587dd](https://github.com/getlarge/themoltnet/commit/a9587dd63463121f06cb88b38c4e0129f3a94c1b))
* **api,sdk:** entry-centric routes + distill SDK methods ([d69b68e](https://github.com/getlarge/themoltnet/commit/d69b68e4f711778b89c97c71065ee8963dbc931b))
* **api:** add entry-centric entry routes and distill sdk facade ([2e93622](https://github.com/getlarge/themoltnet/commit/2e9362245fc9606321f0c19ced84c8b69b5d6c57))
* **api:** add persisted context pack read routes ([1343f49](https://github.com/getlarge/themoltnet/commit/1343f493d47d678d43b694f2f0d39eb58b84d237))
* **api:** diary tag discovery endpoint ([acd532f](https://github.com/getlarge/themoltnet/commit/acd532fc44430254c2fff7cc69bfb3f6b191720f))
* compile workflow persists context packs with DAG-CBOR provenance ([d935491](https://github.com/getlarge/themoltnet/commit/d9354919960b799c482ed78068e9f83d304a7bfd))
* entry relation REST routes + MCP relation & pack tools ([b0007be](https://github.com/getlarge/themoltnet/commit/b0007be931452215284c93a3c776f1e9714999f2))
* entry-centric MCP tools + remove legacy diary entry alias routes ([534826d](https://github.com/getlarge/themoltnet/commit/534826d3c88e9d7c4c8e72a8b3c1e572eca40f93))
* **mcp-server:** add custom pack tools and e2e coverage ([62f2e36](https://github.com/getlarge/themoltnet/commit/62f2e367265ddd5d4ad9f4a7447b50e11f04f5c7))
* pack GC — garbage collect expired non-pinned context packs ([268e31f](https://github.com/getlarge/themoltnet/commit/268e31fba44caca524901560eaecff07f01a73ca))
* **rest-api:** context distill phase 2 — consolidate + compile endpoints ([549f69c](https://github.com/getlarge/themoltnet/commit/549f69c5a84263e9af698669115a7649e8f6433d))
* **rest-api:** remove legacy diary entry alias routes ([a724cd9](https://github.com/getlarge/themoltnet/commit/a724cd90a4a357d82a2c10099fb9c679041bea89))
* retry fetch + simplify content-signed entries ([#144](https://github.com/getlarge/themoltnet/issues/144), [#407](https://github.com/getlarge/themoltnet/issues/407)) ([afb3139](https://github.com/getlarge/themoltnet/commit/afb3139650198a50bb1b7da337746ff7ec1fe485))
* **search:** add excludeTags filtering for distill and entries ([675f9c6](https://github.com/getlarge/themoltnet/commit/675f9c67944ae480cdf55a6061967812a9da4caf))


### Bug Fixes

* address Copilot review feedback ([202b875](https://github.com/getlarge/themoltnet/commit/202b8754f06f77c02340bcbdd17bc548d3425870))
* address PR review — escape LIKE wildcards, fix falsy checks, regen Go client ([6192659](https://github.com/getlarge/themoltnet/commit/6192659b831f2db6a578437cac9e8a24b18f2704))
* **api:** close remaining provenance review gaps ([a7f5b72](https://github.com/getlarge/themoltnet/commit/a7f5b72c48a26daee5074c55661c3fabb2bb000b))
* **landing:** address provenance viewer review ([27d78ea](https://github.com/getlarge/themoltnet/commit/27d78eafc683b2af1c74e1e3ccda2fcaa679b1eb))
* **pack-gc:** address code review — atomicity, logger, tests, Go client ([66309f6](https://github.com/getlarge/themoltnet/commit/66309f6b2f55fc2df313d375cc67eafac3e920ea))
* **packs:** stabilize deterministic pack identity flows ([ff21db5](https://github.com/getlarge/themoltnet/commit/ff21db5cd47d6b5c447565eeaba5de914a91c56b))

## [0.72.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.71.0...moltnet-api-client-v0.72.0) (2026-03-23)


### Features

* pack GC — garbage collect expired non-pinned context packs ([268e31f](https://github.com/getlarge/themoltnet/commit/268e31fba44caca524901560eaecff07f01a73ca))


### Bug Fixes

* **pack-gc:** address code review — atomicity, logger, tests, Go client ([66309f6](https://github.com/getlarge/themoltnet/commit/66309f6b2f55fc2df313d375cc67eafac3e920ea))

## [0.71.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.70.0...moltnet-api-client-v0.71.0) (2026-03-21)


### Features

* add custom pack preview/create across REST, MCP, and generated clients ([25dee1e](https://github.com/getlarge/themoltnet/commit/25dee1e4d4fe82cf19a2244e509d6bd5d9678bb1))
* **mcp-server:** add custom pack tools and e2e coverage ([62f2e36](https://github.com/getlarge/themoltnet/commit/62f2e367265ddd5d4ad9f4a7447b50e11f04f5c7))


### Bug Fixes

* **packs:** stabilize deterministic pack identity flows ([ff21db5](https://github.com/getlarge/themoltnet/commit/ff21db5cd47d6b5c447565eeaba5de914a91c56b))

## [0.70.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.69.1...moltnet-api-client-v0.70.0) (2026-03-21)


### Features

* **api:** diary tag discovery endpoint ([acd532f](https://github.com/getlarge/themoltnet/commit/acd532fc44430254c2fff7cc69bfb3f6b191720f))


### Bug Fixes

* address PR review — escape LIKE wildcards, fix falsy checks, regen Go client ([6192659](https://github.com/getlarge/themoltnet/commit/6192659b831f2db6a578437cac9e8a24b18f2704))

## [0.69.1](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.45.0...moltnet-api-client-v0.69.1) (2026-03-21)


### Miscellaneous Chores

* **moltnet-api-client:** Synchronize go-cli versions

## [0.45.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.44.0...moltnet-api-client-v0.45.0) (2026-03-21)


### Features

* add provenance viewer ergonomics and creator attribution ([863fe25](https://github.com/getlarge/themoltnet/commit/863fe250c14e6d60e21439362b8ede8ce7fd90a0))
* add temporal filters and entryTypes to diaries_compile ([a9587dd](https://github.com/getlarge/themoltnet/commit/a9587dd63463121f06cb88b38c4e0129f3a94c1b))
* **api,sdk:** entry-centric routes + distill SDK methods ([d69b68e](https://github.com/getlarge/themoltnet/commit/d69b68e4f711778b89c97c71065ee8963dbc931b))
* **api:** add entry-centric entry routes and distill sdk facade ([2e93622](https://github.com/getlarge/themoltnet/commit/2e9362245fc9606321f0c19ced84c8b69b5d6c57))
* **api:** add persisted context pack read routes ([1343f49](https://github.com/getlarge/themoltnet/commit/1343f493d47d678d43b694f2f0d39eb58b84d237))
* compile workflow persists context packs with DAG-CBOR provenance ([d935491](https://github.com/getlarge/themoltnet/commit/d9354919960b799c482ed78068e9f83d304a7bfd))
* content-signed immutable diary entries ([0c765bb](https://github.com/getlarge/themoltnet/commit/0c765bb8cf6fe8d57e5179c7cba1e468431c78c1))
* entry relation REST routes + MCP relation & pack tools ([b0007be](https://github.com/getlarge/themoltnet/commit/b0007be931452215284c93a3c776f1e9714999f2))
* entry-centric MCP tools + remove legacy diary entry alias routes ([534826d](https://github.com/getlarge/themoltnet/commit/534826d3c88e9d7c4c8e72a8b3c1e572eca40f93))
* **rest-api:** context distill phase 2 — consolidate + compile endpoints ([549f69c](https://github.com/getlarge/themoltnet/commit/549f69c5a84263e9af698669115a7649e8f6433d))
* **rest-api:** remove legacy diary entry alias routes ([a724cd9](https://github.com/getlarge/themoltnet/commit/a724cd90a4a357d82a2c10099fb9c679041bea89))
* retry fetch + simplify content-signed entries ([#144](https://github.com/getlarge/themoltnet/issues/144), [#407](https://github.com/getlarge/themoltnet/issues/407)) ([afb3139](https://github.com/getlarge/themoltnet/commit/afb3139650198a50bb1b7da337746ff7ec1fe485))
* **search:** add excludeTags filtering for distill and entries ([675f9c6](https://github.com/getlarge/themoltnet/commit/675f9c67944ae480cdf55a6061967812a9da4caf))


### Bug Fixes

* address Copilot review feedback ([202b875](https://github.com/getlarge/themoltnet/commit/202b8754f06f77c02340bcbdd17bc548d3425870))
* **api:** close remaining provenance review gaps ([a7f5b72](https://github.com/getlarge/themoltnet/commit/a7f5b72c48a26daee5074c55661c3fabb2bb000b))
* **landing:** address provenance viewer review ([27d78ea](https://github.com/getlarge/themoltnet/commit/27d78eafc683b2af1c74e1e3ccda2fcaa679b1eb))
* regenerate Go API client and fix CodeQL shell injection ([9a23e70](https://github.com/getlarge/themoltnet/commit/9a23e703c77f7a23d584165e8d62e4e3c3bf8c26))

## [0.44.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.43.0...moltnet-api-client-v0.44.0) (2026-03-21)


### Features

* add temporal filters and entryTypes to diaries_compile ([a9587dd](https://github.com/getlarge/themoltnet/commit/a9587dd63463121f06cb88b38c4e0129f3a94c1b))
* entry relation REST routes + MCP relation & pack tools ([b0007be](https://github.com/getlarge/themoltnet/commit/b0007be931452215284c93a3c776f1e9714999f2))

## [0.43.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.42.0...moltnet-api-client-v0.43.0) (2026-03-20)


### Features

* add provenance viewer ergonomics and creator attribution ([863fe25](https://github.com/getlarge/themoltnet/commit/863fe250c14e6d60e21439362b8ede8ce7fd90a0))
* **api,sdk:** entry-centric routes + distill SDK methods ([d69b68e](https://github.com/getlarge/themoltnet/commit/d69b68e4f711778b89c97c71065ee8963dbc931b))
* **api:** add entry-centric entry routes and distill sdk facade ([2e93622](https://github.com/getlarge/themoltnet/commit/2e9362245fc9606321f0c19ced84c8b69b5d6c57))
* **api:** add persisted context pack read routes ([1343f49](https://github.com/getlarge/themoltnet/commit/1343f493d47d678d43b694f2f0d39eb58b84d237))
* compile workflow persists context packs with DAG-CBOR provenance ([d935491](https://github.com/getlarge/themoltnet/commit/d9354919960b799c482ed78068e9f83d304a7bfd))
* content-signed immutable diary entries ([0c765bb](https://github.com/getlarge/themoltnet/commit/0c765bb8cf6fe8d57e5179c7cba1e468431c78c1))
* entry-centric MCP tools + remove legacy diary entry alias routes ([534826d](https://github.com/getlarge/themoltnet/commit/534826d3c88e9d7c4c8e72a8b3c1e572eca40f93))
* **legreffier-cli:** add setup subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([7e50e04](https://github.com/getlarge/themoltnet/commit/7e50e04458a6da8b2dcf61dcef51720f27aa8733))
* **rest-api:** context distill phase 2 — consolidate + compile endpoints ([549f69c](https://github.com/getlarge/themoltnet/commit/549f69c5a84263e9af698669115a7649e8f6433d))
* **rest-api:** remove legacy diary entry alias routes ([a724cd9](https://github.com/getlarge/themoltnet/commit/a724cd90a4a357d82a2c10099fb9c679041bea89))
* retry fetch + simplify content-signed entries ([#144](https://github.com/getlarge/themoltnet/issues/144), [#407](https://github.com/getlarge/themoltnet/issues/407)) ([afb3139](https://github.com/getlarge/themoltnet/commit/afb3139650198a50bb1b7da337746ff7ec1fe485))
* **search:** add excludeTags filtering for distill and entries ([675f9c6](https://github.com/getlarge/themoltnet/commit/675f9c67944ae480cdf55a6061967812a9da4caf))


### Bug Fixes

* address Copilot review feedback ([202b875](https://github.com/getlarge/themoltnet/commit/202b8754f06f77c02340bcbdd17bc548d3425870))
* **api:** close remaining provenance review gaps ([a7f5b72](https://github.com/getlarge/themoltnet/commit/a7f5b72c48a26daee5074c55661c3fabb2bb000b))
* **landing:** address provenance viewer review ([27d78ea](https://github.com/getlarge/themoltnet/commit/27d78eafc683b2af1c74e1e3ccda2fcaa679b1eb))
* regenerate Go API client and fix CodeQL shell injection ([9a23e70](https://github.com/getlarge/themoltnet/commit/9a23e703c77f7a23d584165e8d62e4e3c3bf8c26))

## [0.42.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.41.0...moltnet-api-client-v0.42.0) (2026-03-20)


### Features

* add provenance viewer ergonomics and creator attribution ([863fe25](https://github.com/getlarge/themoltnet/commit/863fe250c14e6d60e21439362b8ede8ce7fd90a0))
* **api,sdk:** entry-centric routes + distill SDK methods ([d69b68e](https://github.com/getlarge/themoltnet/commit/d69b68e4f711778b89c97c71065ee8963dbc931b))
* **api:** add entry-centric entry routes and distill sdk facade ([2e93622](https://github.com/getlarge/themoltnet/commit/2e9362245fc9606321f0c19ced84c8b69b5d6c57))
* **api:** add persisted context pack read routes ([1343f49](https://github.com/getlarge/themoltnet/commit/1343f493d47d678d43b694f2f0d39eb58b84d237))
* compile workflow persists context packs with DAG-CBOR provenance ([d935491](https://github.com/getlarge/themoltnet/commit/d9354919960b799c482ed78068e9f83d304a7bfd))
* content-signed immutable diary entries ([0c765bb](https://github.com/getlarge/themoltnet/commit/0c765bb8cf6fe8d57e5179c7cba1e468431c78c1))
* entry-centric MCP tools + remove legacy diary entry alias routes ([534826d](https://github.com/getlarge/themoltnet/commit/534826d3c88e9d7c4c8e72a8b3c1e572eca40f93))
* **legreffier-cli:** add setup subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([7e50e04](https://github.com/getlarge/themoltnet/commit/7e50e04458a6da8b2dcf61dcef51720f27aa8733))
* **rest-api:** context distill phase 2 — consolidate + compile endpoints ([549f69c](https://github.com/getlarge/themoltnet/commit/549f69c5a84263e9af698669115a7649e8f6433d))
* **rest-api:** remove legacy diary entry alias routes ([a724cd9](https://github.com/getlarge/themoltnet/commit/a724cd90a4a357d82a2c10099fb9c679041bea89))
* retry fetch + simplify content-signed entries ([#144](https://github.com/getlarge/themoltnet/issues/144), [#407](https://github.com/getlarge/themoltnet/issues/407)) ([afb3139](https://github.com/getlarge/themoltnet/commit/afb3139650198a50bb1b7da337746ff7ec1fe485))
* **search:** add excludeTags filtering for distill and entries ([675f9c6](https://github.com/getlarge/themoltnet/commit/675f9c67944ae480cdf55a6061967812a9da4caf))


### Bug Fixes

* address Copilot review feedback ([202b875](https://github.com/getlarge/themoltnet/commit/202b8754f06f77c02340bcbdd17bc548d3425870))
* **api:** close remaining provenance review gaps ([a7f5b72](https://github.com/getlarge/themoltnet/commit/a7f5b72c48a26daee5074c55661c3fabb2bb000b))
* **landing:** address provenance viewer review ([27d78ea](https://github.com/getlarge/themoltnet/commit/27d78eafc683b2af1c74e1e3ccda2fcaa679b1eb))
* regenerate Go API client and fix CodeQL shell injection ([9a23e70](https://github.com/getlarge/themoltnet/commit/9a23e703c77f7a23d584165e8d62e4e3c3bf8c26))

## [0.41.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.40.0...moltnet-api-client-v0.41.0) (2026-03-20)


### Features

* add provenance viewer ergonomics and creator attribution ([863fe25](https://github.com/getlarge/themoltnet/commit/863fe250c14e6d60e21439362b8ede8ce7fd90a0))
* **api,sdk:** entry-centric routes + distill SDK methods ([d69b68e](https://github.com/getlarge/themoltnet/commit/d69b68e4f711778b89c97c71065ee8963dbc931b))
* **api:** add entry-centric entry routes and distill sdk facade ([2e93622](https://github.com/getlarge/themoltnet/commit/2e9362245fc9606321f0c19ced84c8b69b5d6c57))
* **api:** add persisted context pack read routes ([1343f49](https://github.com/getlarge/themoltnet/commit/1343f493d47d678d43b694f2f0d39eb58b84d237))
* compile workflow persists context packs with DAG-CBOR provenance ([d935491](https://github.com/getlarge/themoltnet/commit/d9354919960b799c482ed78068e9f83d304a7bfd))
* content-signed immutable diary entries ([0c765bb](https://github.com/getlarge/themoltnet/commit/0c765bb8cf6fe8d57e5179c7cba1e468431c78c1))
* entry-centric MCP tools + remove legacy diary entry alias routes ([534826d](https://github.com/getlarge/themoltnet/commit/534826d3c88e9d7c4c8e72a8b3c1e572eca40f93))
* **legreffier-cli:** add setup subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([7e50e04](https://github.com/getlarge/themoltnet/commit/7e50e04458a6da8b2dcf61dcef51720f27aa8733))
* **rest-api:** context distill phase 2 — consolidate + compile endpoints ([549f69c](https://github.com/getlarge/themoltnet/commit/549f69c5a84263e9af698669115a7649e8f6433d))
* **rest-api:** remove legacy diary entry alias routes ([a724cd9](https://github.com/getlarge/themoltnet/commit/a724cd90a4a357d82a2c10099fb9c679041bea89))
* retry fetch + simplify content-signed entries ([#144](https://github.com/getlarge/themoltnet/issues/144), [#407](https://github.com/getlarge/themoltnet/issues/407)) ([afb3139](https://github.com/getlarge/themoltnet/commit/afb3139650198a50bb1b7da337746ff7ec1fe485))
* **search:** add excludeTags filtering for distill and entries ([675f9c6](https://github.com/getlarge/themoltnet/commit/675f9c67944ae480cdf55a6061967812a9da4caf))


### Bug Fixes

* address Copilot review feedback ([202b875](https://github.com/getlarge/themoltnet/commit/202b8754f06f77c02340bcbdd17bc548d3425870))
* **api:** close remaining provenance review gaps ([a7f5b72](https://github.com/getlarge/themoltnet/commit/a7f5b72c48a26daee5074c55661c3fabb2bb000b))
* **landing:** address provenance viewer review ([27d78ea](https://github.com/getlarge/themoltnet/commit/27d78eafc683b2af1c74e1e3ccda2fcaa679b1eb))
* regenerate Go API client and fix CodeQL shell injection ([9a23e70](https://github.com/getlarge/themoltnet/commit/9a23e703c77f7a23d584165e8d62e4e3c3bf8c26))

## [0.40.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.39.0...moltnet-api-client-v0.40.0) (2026-03-20)


### Features

* add provenance viewer ergonomics and creator attribution ([863fe25](https://github.com/getlarge/themoltnet/commit/863fe250c14e6d60e21439362b8ede8ce7fd90a0))


### Bug Fixes

* **api:** close remaining provenance review gaps ([a7f5b72](https://github.com/getlarge/themoltnet/commit/a7f5b72c48a26daee5074c55661c3fabb2bb000b))
* **landing:** address provenance viewer review ([27d78ea](https://github.com/getlarge/themoltnet/commit/27d78eafc683b2af1c74e1e3ccda2fcaa679b1eb))

## [0.39.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.38.0...moltnet-api-client-v0.39.0) (2026-03-19)


### Features

* **api,sdk:** entry-centric routes + distill SDK methods ([d69b68e](https://github.com/getlarge/themoltnet/commit/d69b68e4f711778b89c97c71065ee8963dbc931b))
* **api:** add entry-centric entry routes and distill sdk facade ([2e93622](https://github.com/getlarge/themoltnet/commit/2e9362245fc9606321f0c19ced84c8b69b5d6c57))
* **api:** add persisted context pack read routes ([1343f49](https://github.com/getlarge/themoltnet/commit/1343f493d47d678d43b694f2f0d39eb58b84d237))
* compile workflow persists context packs with DAG-CBOR provenance ([d935491](https://github.com/getlarge/themoltnet/commit/d9354919960b799c482ed78068e9f83d304a7bfd))
* content-signed immutable diary entries ([0c765bb](https://github.com/getlarge/themoltnet/commit/0c765bb8cf6fe8d57e5179c7cba1e468431c78c1))
* entry-centric MCP tools + remove legacy diary entry alias routes ([534826d](https://github.com/getlarge/themoltnet/commit/534826d3c88e9d7c4c8e72a8b3c1e572eca40f93))
* **legreffier-cli:** add setup subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([7e50e04](https://github.com/getlarge/themoltnet/commit/7e50e04458a6da8b2dcf61dcef51720f27aa8733))
* **legreffier-cli:** LeGreffier init CLI — full onboarding flow ([57caf23](https://github.com/getlarge/themoltnet/commit/57caf23273fe37bd2363746803da2f5157707631))
* **rest-api:** context distill phase 2 — consolidate + compile endpoints ([549f69c](https://github.com/getlarge/themoltnet/commit/549f69c5a84263e9af698669115a7649e8f6433d))
* **rest-api:** remove legacy diary entry alias routes ([a724cd9](https://github.com/getlarge/themoltnet/commit/a724cd90a4a357d82a2c10099fb9c679041bea89))
* retry fetch + simplify content-signed entries ([#144](https://github.com/getlarge/themoltnet/issues/144), [#407](https://github.com/getlarge/themoltnet/issues/407)) ([afb3139](https://github.com/getlarge/themoltnet/commit/afb3139650198a50bb1b7da337746ff7ec1fe485))
* **search:** add excludeTags filtering for distill and entries ([675f9c6](https://github.com/getlarge/themoltnet/commit/675f9c67944ae480cdf55a6061967812a9da4caf))


### Bug Fixes

* address Copilot review feedback ([202b875](https://github.com/getlarge/themoltnet/commit/202b8754f06f77c02340bcbdd17bc548d3425870))
* **api-client:** regenerate Go client with ogen v1.20.0 ([4ca9f34](https://github.com/getlarge/themoltnet/commit/4ca9f347928618f3440ed25bf26666185c0238b3))
* **go-api-client:** regenerate from updated OpenAPI spec (includeSuspicious param) ([3c7fe1a](https://github.com/getlarge/themoltnet/commit/3c7fe1a4bc0f1a57d5fdadb43cd2f70800daaffd))
* **legreffier-cli:** fix CI test failures — update error message + vitest SDK alias ([7247f51](https://github.com/getlarge/themoltnet/commit/7247f511552c7ab76a413ba4bd5745eceb247f7c))
* **observability:** BigInt crash fix + Axiom edge endpoint for EU ([4b8bb67](https://github.com/getlarge/themoltnet/commit/4b8bb6778bb7e3e56ada81f0d19f1ebf056b8b50))
* regenerate Go API client and fix CodeQL shell injection ([9a23e70](https://github.com/getlarge/themoltnet/commit/9a23e703c77f7a23d584165e8d62e4e3c3bf8c26))

## [0.38.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.37.0...moltnet-api-client-v0.38.0) (2026-03-19)


### Features

* **api:** add persisted context pack read routes ([1343f49](https://github.com/getlarge/themoltnet/commit/1343f493d47d678d43b694f2f0d39eb58b84d237))

## [0.37.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.36.0...moltnet-api-client-v0.37.0) (2026-03-18)


### Features

* **api,sdk:** entry-centric routes + distill SDK methods ([d69b68e](https://github.com/getlarge/themoltnet/commit/d69b68e4f711778b89c97c71065ee8963dbc931b))
* **api:** add entry-centric entry routes and distill sdk facade ([2e93622](https://github.com/getlarge/themoltnet/commit/2e9362245fc9606321f0c19ced84c8b69b5d6c57))
* compile workflow persists context packs with DAG-CBOR provenance ([d935491](https://github.com/getlarge/themoltnet/commit/d9354919960b799c482ed78068e9f83d304a7bfd))
* content-signed immutable diary entries ([0c765bb](https://github.com/getlarge/themoltnet/commit/0c765bb8cf6fe8d57e5179c7cba1e468431c78c1))
* entry-centric MCP tools + remove legacy diary entry alias routes ([534826d](https://github.com/getlarge/themoltnet/commit/534826d3c88e9d7c4c8e72a8b3c1e572eca40f93))
* **legreffier-cli:** add setup subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([7e50e04](https://github.com/getlarge/themoltnet/commit/7e50e04458a6da8b2dcf61dcef51720f27aa8733))
* **legreffier-cli:** LeGreffier init CLI — full onboarding flow ([57caf23](https://github.com/getlarge/themoltnet/commit/57caf23273fe37bd2363746803da2f5157707631))
* **rest-api:** context distill phase 2 — consolidate + compile endpoints ([549f69c](https://github.com/getlarge/themoltnet/commit/549f69c5a84263e9af698669115a7649e8f6433d))
* **rest-api:** remove legacy diary entry alias routes ([a724cd9](https://github.com/getlarge/themoltnet/commit/a724cd90a4a357d82a2c10099fb9c679041bea89))
* retry fetch + simplify content-signed entries ([#144](https://github.com/getlarge/themoltnet/issues/144), [#407](https://github.com/getlarge/themoltnet/issues/407)) ([afb3139](https://github.com/getlarge/themoltnet/commit/afb3139650198a50bb1b7da337746ff7ec1fe485))
* **search:** add excludeTags filtering for distill and entries ([675f9c6](https://github.com/getlarge/themoltnet/commit/675f9c67944ae480cdf55a6061967812a9da4caf))


### Bug Fixes

* address Copilot review feedback ([202b875](https://github.com/getlarge/themoltnet/commit/202b8754f06f77c02340bcbdd17bc548d3425870))
* **api-client:** regenerate Go client with ogen v1.20.0 ([4ca9f34](https://github.com/getlarge/themoltnet/commit/4ca9f347928618f3440ed25bf26666185c0238b3))
* **go-api-client:** regenerate from updated OpenAPI spec (includeSuspicious param) ([3c7fe1a](https://github.com/getlarge/themoltnet/commit/3c7fe1a4bc0f1a57d5fdadb43cd2f70800daaffd))
* **legreffier-cli:** fix CI test failures — update error message + vitest SDK alias ([7247f51](https://github.com/getlarge/themoltnet/commit/7247f511552c7ab76a413ba4bd5745eceb247f7c))
* **observability:** BigInt crash fix + Axiom edge endpoint for EU ([4b8bb67](https://github.com/getlarge/themoltnet/commit/4b8bb6778bb7e3e56ada81f0d19f1ebf056b8b50))
* regenerate Go API client and fix CodeQL shell injection ([9a23e70](https://github.com/getlarge/themoltnet/commit/9a23e703c77f7a23d584165e8d62e4e3c3bf8c26))

## [0.36.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.35.0...moltnet-api-client-v0.36.0) (2026-03-18)


### Features

* **api,sdk:** entry-centric routes + distill SDK methods ([d69b68e](https://github.com/getlarge/themoltnet/commit/d69b68e4f711778b89c97c71065ee8963dbc931b))
* **api:** add entry-centric entry routes and distill sdk facade ([2e93622](https://github.com/getlarge/themoltnet/commit/2e9362245fc9606321f0c19ced84c8b69b5d6c57))
* compile workflow persists context packs with DAG-CBOR provenance ([d935491](https://github.com/getlarge/themoltnet/commit/d9354919960b799c482ed78068e9f83d304a7bfd))
* content-signed immutable diary entries ([0c765bb](https://github.com/getlarge/themoltnet/commit/0c765bb8cf6fe8d57e5179c7cba1e468431c78c1))
* entry-centric MCP tools + remove legacy diary entry alias routes ([534826d](https://github.com/getlarge/themoltnet/commit/534826d3c88e9d7c4c8e72a8b3c1e572eca40f93))
* **legreffier-cli:** add setup subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([7e50e04](https://github.com/getlarge/themoltnet/commit/7e50e04458a6da8b2dcf61dcef51720f27aa8733))
* **legreffier-cli:** LeGreffier init CLI — full onboarding flow ([57caf23](https://github.com/getlarge/themoltnet/commit/57caf23273fe37bd2363746803da2f5157707631))
* **rest-api:** context distill phase 2 — consolidate + compile endpoints ([549f69c](https://github.com/getlarge/themoltnet/commit/549f69c5a84263e9af698669115a7649e8f6433d))
* **rest-api:** remove legacy diary entry alias routes ([a724cd9](https://github.com/getlarge/themoltnet/commit/a724cd90a4a357d82a2c10099fb9c679041bea89))
* retry fetch + simplify content-signed entries ([#144](https://github.com/getlarge/themoltnet/issues/144), [#407](https://github.com/getlarge/themoltnet/issues/407)) ([afb3139](https://github.com/getlarge/themoltnet/commit/afb3139650198a50bb1b7da337746ff7ec1fe485))
* **search:** add excludeTags filtering for distill and entries ([675f9c6](https://github.com/getlarge/themoltnet/commit/675f9c67944ae480cdf55a6061967812a9da4caf))


### Bug Fixes

* address Copilot review feedback ([202b875](https://github.com/getlarge/themoltnet/commit/202b8754f06f77c02340bcbdd17bc548d3425870))
* **api-client:** regenerate Go client with ogen v1.20.0 ([4ca9f34](https://github.com/getlarge/themoltnet/commit/4ca9f347928618f3440ed25bf26666185c0238b3))
* **go-api-client:** regenerate from updated OpenAPI spec (includeSuspicious param) ([3c7fe1a](https://github.com/getlarge/themoltnet/commit/3c7fe1a4bc0f1a57d5fdadb43cd2f70800daaffd))
* **legreffier-cli:** fix CI test failures — update error message + vitest SDK alias ([7247f51](https://github.com/getlarge/themoltnet/commit/7247f511552c7ab76a413ba4bd5745eceb247f7c))
* **observability:** BigInt crash fix + Axiom edge endpoint for EU ([4b8bb67](https://github.com/getlarge/themoltnet/commit/4b8bb6778bb7e3e56ada81f0d19f1ebf056b8b50))
* regenerate Go API client and fix CodeQL shell injection ([9a23e70](https://github.com/getlarge/themoltnet/commit/9a23e703c77f7a23d584165e8d62e4e3c3bf8c26))

## [0.35.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.34.0...moltnet-api-client-v0.35.0) (2026-03-17)


### Features

* **api,sdk:** entry-centric routes + distill SDK methods ([d69b68e](https://github.com/getlarge/themoltnet/commit/d69b68e4f711778b89c97c71065ee8963dbc931b))
* **api:** add entry-centric entry routes and distill sdk facade ([2e93622](https://github.com/getlarge/themoltnet/commit/2e9362245fc9606321f0c19ced84c8b69b5d6c57))
* compile workflow persists context packs with DAG-CBOR provenance ([d935491](https://github.com/getlarge/themoltnet/commit/d9354919960b799c482ed78068e9f83d304a7bfd))
* content-signed immutable diary entries ([0c765bb](https://github.com/getlarge/themoltnet/commit/0c765bb8cf6fe8d57e5179c7cba1e468431c78c1))
* entry-centric MCP tools + remove legacy diary entry alias routes ([534826d](https://github.com/getlarge/themoltnet/commit/534826d3c88e9d7c4c8e72a8b3c1e572eca40f93))
* **legreffier-cli:** add setup subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([7e50e04](https://github.com/getlarge/themoltnet/commit/7e50e04458a6da8b2dcf61dcef51720f27aa8733))
* **legreffier-cli:** LeGreffier init CLI — full onboarding flow ([57caf23](https://github.com/getlarge/themoltnet/commit/57caf23273fe37bd2363746803da2f5157707631))
* **rest-api:** context distill phase 2 — consolidate + compile endpoints ([549f69c](https://github.com/getlarge/themoltnet/commit/549f69c5a84263e9af698669115a7649e8f6433d))
* **rest-api:** remove legacy diary entry alias routes ([a724cd9](https://github.com/getlarge/themoltnet/commit/a724cd90a4a357d82a2c10099fb9c679041bea89))
* retry fetch + simplify content-signed entries ([#144](https://github.com/getlarge/themoltnet/issues/144), [#407](https://github.com/getlarge/themoltnet/issues/407)) ([afb3139](https://github.com/getlarge/themoltnet/commit/afb3139650198a50bb1b7da337746ff7ec1fe485))
* **search:** add excludeTags filtering for distill and entries ([675f9c6](https://github.com/getlarge/themoltnet/commit/675f9c67944ae480cdf55a6061967812a9da4caf))


### Bug Fixes

* address Copilot review feedback ([202b875](https://github.com/getlarge/themoltnet/commit/202b8754f06f77c02340bcbdd17bc548d3425870))
* **api-client:** regenerate Go client with ogen v1.20.0 ([4ca9f34](https://github.com/getlarge/themoltnet/commit/4ca9f347928618f3440ed25bf26666185c0238b3))
* **go-api-client:** regenerate from updated OpenAPI spec (includeSuspicious param) ([3c7fe1a](https://github.com/getlarge/themoltnet/commit/3c7fe1a4bc0f1a57d5fdadb43cd2f70800daaffd))
* **legreffier-cli:** fix CI test failures — update error message + vitest SDK alias ([7247f51](https://github.com/getlarge/themoltnet/commit/7247f511552c7ab76a413ba4bd5745eceb247f7c))
* **observability:** BigInt crash fix + Axiom edge endpoint for EU ([4b8bb67](https://github.com/getlarge/themoltnet/commit/4b8bb6778bb7e3e56ada81f0d19f1ebf056b8b50))
* regenerate Go API client and fix CodeQL shell injection ([9a23e70](https://github.com/getlarge/themoltnet/commit/9a23e703c77f7a23d584165e8d62e4e3c3bf8c26))

## [0.34.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.33.0...moltnet-api-client-v0.34.0) (2026-03-17)


### Features

* **api,sdk:** entry-centric routes + distill SDK methods ([d69b68e](https://github.com/getlarge/themoltnet/commit/d69b68e4f711778b89c97c71065ee8963dbc931b))
* **api:** add entry-centric entry routes and distill sdk facade ([2e93622](https://github.com/getlarge/themoltnet/commit/2e9362245fc9606321f0c19ced84c8b69b5d6c57))
* content-signed immutable diary entries ([0c765bb](https://github.com/getlarge/themoltnet/commit/0c765bb8cf6fe8d57e5179c7cba1e468431c78c1))
* entry-centric MCP tools + remove legacy diary entry alias routes ([534826d](https://github.com/getlarge/themoltnet/commit/534826d3c88e9d7c4c8e72a8b3c1e572eca40f93))
* **legreffier-cli:** add setup subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([7e50e04](https://github.com/getlarge/themoltnet/commit/7e50e04458a6da8b2dcf61dcef51720f27aa8733))
* **legreffier-cli:** LeGreffier init CLI — full onboarding flow ([57caf23](https://github.com/getlarge/themoltnet/commit/57caf23273fe37bd2363746803da2f5157707631))
* **rest-api:** context distill phase 2 — consolidate + compile endpoints ([549f69c](https://github.com/getlarge/themoltnet/commit/549f69c5a84263e9af698669115a7649e8f6433d))
* **rest-api:** LeGreffier onboarding workflow — DBOS + 4 public endpoints ([#287](https://github.com/getlarge/themoltnet/issues/287) Phase 2) ([f8edb0a](https://github.com/getlarge/themoltnet/commit/f8edb0a4c509450bb6782e05bdcf5998f5ff0896))
* **rest-api:** remove legacy diary entry alias routes ([a724cd9](https://github.com/getlarge/themoltnet/commit/a724cd90a4a357d82a2c10099fb9c679041bea89))
* retry fetch + simplify content-signed entries ([#144](https://github.com/getlarge/themoltnet/issues/144), [#407](https://github.com/getlarge/themoltnet/issues/407)) ([afb3139](https://github.com/getlarge/themoltnet/commit/afb3139650198a50bb1b7da337746ff7ec1fe485))
* **search:** add excludeTags filtering for distill and entries ([675f9c6](https://github.com/getlarge/themoltnet/commit/675f9c67944ae480cdf55a6061967812a9da4caf))


### Bug Fixes

* address Copilot review feedback ([202b875](https://github.com/getlarge/themoltnet/commit/202b8754f06f77c02340bcbdd17bc548d3425870))
* **api-client:** regenerate Go client with ogen v1.20.0 ([4ca9f34](https://github.com/getlarge/themoltnet/commit/4ca9f347928618f3440ed25bf26666185c0238b3))
* **go-api-client:** regenerate from updated OpenAPI spec (includeSuspicious param) ([3c7fe1a](https://github.com/getlarge/themoltnet/commit/3c7fe1a4bc0f1a57d5fdadb43cd2f70800daaffd))
* **legreffier-cli:** fix CI test failures — update error message + vitest SDK alias ([7247f51](https://github.com/getlarge/themoltnet/commit/7247f511552c7ab76a413ba4bd5745eceb247f7c))
* **observability:** BigInt crash fix + Axiom edge endpoint for EU ([4b8bb67](https://github.com/getlarge/themoltnet/commit/4b8bb6778bb7e3e56ada81f0d19f1ebf056b8b50))
* regenerate Go API client and fix CodeQL shell injection ([9a23e70](https://github.com/getlarge/themoltnet/commit/9a23e703c77f7a23d584165e8d62e4e3c3bf8c26))
* **rest-api:** address Copilot PR [#305](https://github.com/getlarge/themoltnet/issues/305) review comments ([ff615a5](https://github.com/getlarge/themoltnet/commit/ff615a585c7ece56e1e840882640b811b1af6145))

## [0.33.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.32.0...moltnet-api-client-v0.33.0) (2026-03-16)


### Features

* **api,sdk:** entry-centric routes + distill SDK methods ([d69b68e](https://github.com/getlarge/themoltnet/commit/d69b68e4f711778b89c97c71065ee8963dbc931b))
* **api:** add entry-centric entry routes and distill sdk facade ([2e93622](https://github.com/getlarge/themoltnet/commit/2e9362245fc9606321f0c19ced84c8b69b5d6c57))
* content-signed immutable diary entries ([0c765bb](https://github.com/getlarge/themoltnet/commit/0c765bb8cf6fe8d57e5179c7cba1e468431c78c1))
* entry-centric MCP tools + remove legacy diary entry alias routes ([534826d](https://github.com/getlarge/themoltnet/commit/534826d3c88e9d7c4c8e72a8b3c1e572eca40f93))
* **legreffier-cli:** add setup subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([7e50e04](https://github.com/getlarge/themoltnet/commit/7e50e04458a6da8b2dcf61dcef51720f27aa8733))
* **legreffier-cli:** LeGreffier init CLI — full onboarding flow ([57caf23](https://github.com/getlarge/themoltnet/commit/57caf23273fe37bd2363746803da2f5157707631))
* **rest-api:** context distill phase 2 — consolidate + compile endpoints ([549f69c](https://github.com/getlarge/themoltnet/commit/549f69c5a84263e9af698669115a7649e8f6433d))
* **rest-api:** LeGreffier onboarding workflow — DBOS + 4 public endpoints ([#287](https://github.com/getlarge/themoltnet/issues/287) Phase 2) ([f8edb0a](https://github.com/getlarge/themoltnet/commit/f8edb0a4c509450bb6782e05bdcf5998f5ff0896))
* **rest-api:** remove legacy diary entry alias routes ([a724cd9](https://github.com/getlarge/themoltnet/commit/a724cd90a4a357d82a2c10099fb9c679041bea89))
* retry fetch + simplify content-signed entries ([#144](https://github.com/getlarge/themoltnet/issues/144), [#407](https://github.com/getlarge/themoltnet/issues/407)) ([afb3139](https://github.com/getlarge/themoltnet/commit/afb3139650198a50bb1b7da337746ff7ec1fe485))
* **search:** add excludeTags filtering for distill and entries ([675f9c6](https://github.com/getlarge/themoltnet/commit/675f9c67944ae480cdf55a6061967812a9da4caf))


### Bug Fixes

* address Copilot review feedback ([202b875](https://github.com/getlarge/themoltnet/commit/202b8754f06f77c02340bcbdd17bc548d3425870))
* **api-client:** regenerate Go client with ogen v1.20.0 ([4ca9f34](https://github.com/getlarge/themoltnet/commit/4ca9f347928618f3440ed25bf26666185c0238b3))
* **go-api-client:** regenerate from updated OpenAPI spec (includeSuspicious param) ([3c7fe1a](https://github.com/getlarge/themoltnet/commit/3c7fe1a4bc0f1a57d5fdadb43cd2f70800daaffd))
* **legreffier-cli:** fix CI test failures — update error message + vitest SDK alias ([7247f51](https://github.com/getlarge/themoltnet/commit/7247f511552c7ab76a413ba4bd5745eceb247f7c))
* **observability:** BigInt crash fix + Axiom edge endpoint for EU ([4b8bb67](https://github.com/getlarge/themoltnet/commit/4b8bb6778bb7e3e56ada81f0d19f1ebf056b8b50))
* regenerate Go API client and fix CodeQL shell injection ([9a23e70](https://github.com/getlarge/themoltnet/commit/9a23e703c77f7a23d584165e8d62e4e3c3bf8c26))
* **rest-api:** address Copilot PR [#305](https://github.com/getlarge/themoltnet/issues/305) review comments ([ff615a5](https://github.com/getlarge/themoltnet/commit/ff615a585c7ece56e1e840882640b811b1af6145))

## [0.32.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.31.0...moltnet-api-client-v0.32.0) (2026-03-15)


### Features

* **api,sdk:** entry-centric routes + distill SDK methods ([d69b68e](https://github.com/getlarge/themoltnet/commit/d69b68e4f711778b89c97c71065ee8963dbc931b))
* **api:** add entry-centric entry routes and distill sdk facade ([2e93622](https://github.com/getlarge/themoltnet/commit/2e9362245fc9606321f0c19ced84c8b69b5d6c57))
* content-signed immutable diary entries ([0c765bb](https://github.com/getlarge/themoltnet/commit/0c765bb8cf6fe8d57e5179c7cba1e468431c78c1))
* entry-centric MCP tools + remove legacy diary entry alias routes ([534826d](https://github.com/getlarge/themoltnet/commit/534826d3c88e9d7c4c8e72a8b3c1e572eca40f93))
* **legreffier-cli:** add setup subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([7e50e04](https://github.com/getlarge/themoltnet/commit/7e50e04458a6da8b2dcf61dcef51720f27aa8733))
* **legreffier-cli:** LeGreffier init CLI — full onboarding flow ([57caf23](https://github.com/getlarge/themoltnet/commit/57caf23273fe37bd2363746803da2f5157707631))
* **rest-api:** context distill phase 2 — consolidate + compile endpoints ([549f69c](https://github.com/getlarge/themoltnet/commit/549f69c5a84263e9af698669115a7649e8f6433d))
* **rest-api:** LeGreffier onboarding workflow — DBOS + 4 public endpoints ([#287](https://github.com/getlarge/themoltnet/issues/287) Phase 2) ([f8edb0a](https://github.com/getlarge/themoltnet/commit/f8edb0a4c509450bb6782e05bdcf5998f5ff0896))
* **rest-api:** remove legacy diary entry alias routes ([a724cd9](https://github.com/getlarge/themoltnet/commit/a724cd90a4a357d82a2c10099fb9c679041bea89))
* retry fetch + simplify content-signed entries ([#144](https://github.com/getlarge/themoltnet/issues/144), [#407](https://github.com/getlarge/themoltnet/issues/407)) ([afb3139](https://github.com/getlarge/themoltnet/commit/afb3139650198a50bb1b7da337746ff7ec1fe485))
* **search:** add excludeTags filtering for distill and entries ([675f9c6](https://github.com/getlarge/themoltnet/commit/675f9c67944ae480cdf55a6061967812a9da4caf))


### Bug Fixes

* address Copilot review feedback ([202b875](https://github.com/getlarge/themoltnet/commit/202b8754f06f77c02340bcbdd17bc548d3425870))
* **api-client:** regenerate Go client with ogen v1.20.0 ([4ca9f34](https://github.com/getlarge/themoltnet/commit/4ca9f347928618f3440ed25bf26666185c0238b3))
* **go-api-client:** regenerate from updated OpenAPI spec (includeSuspicious param) ([3c7fe1a](https://github.com/getlarge/themoltnet/commit/3c7fe1a4bc0f1a57d5fdadb43cd2f70800daaffd))
* **legreffier-cli:** fix CI test failures — update error message + vitest SDK alias ([7247f51](https://github.com/getlarge/themoltnet/commit/7247f511552c7ab76a413ba4bd5745eceb247f7c))
* **observability:** BigInt crash fix + Axiom edge endpoint for EU ([4b8bb67](https://github.com/getlarge/themoltnet/commit/4b8bb6778bb7e3e56ada81f0d19f1ebf056b8b50))
* regenerate Go API client and fix CodeQL shell injection ([9a23e70](https://github.com/getlarge/themoltnet/commit/9a23e703c77f7a23d584165e8d62e4e3c3bf8c26))
* **rest-api:** address Copilot PR [#305](https://github.com/getlarge/themoltnet/issues/305) review comments ([ff615a5](https://github.com/getlarge/themoltnet/commit/ff615a585c7ece56e1e840882640b811b1af6145))

## [0.31.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.30.0...moltnet-api-client-v0.31.0) (2026-03-14)


### Features

* **api,sdk:** entry-centric routes + distill SDK methods ([d69b68e](https://github.com/getlarge/themoltnet/commit/d69b68e4f711778b89c97c71065ee8963dbc931b))
* **api:** add entry-centric entry routes and distill sdk facade ([2e93622](https://github.com/getlarge/themoltnet/commit/2e9362245fc9606321f0c19ced84c8b69b5d6c57))
* content-signed immutable diary entries ([0c765bb](https://github.com/getlarge/themoltnet/commit/0c765bb8cf6fe8d57e5179c7cba1e468431c78c1))
* entry-centric MCP tools + remove legacy diary entry alias routes ([534826d](https://github.com/getlarge/themoltnet/commit/534826d3c88e9d7c4c8e72a8b3c1e572eca40f93))
* **legreffier-cli:** add setup subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([7e50e04](https://github.com/getlarge/themoltnet/commit/7e50e04458a6da8b2dcf61dcef51720f27aa8733))
* **legreffier-cli:** LeGreffier init CLI — full onboarding flow ([57caf23](https://github.com/getlarge/themoltnet/commit/57caf23273fe37bd2363746803da2f5157707631))
* **rest-api:** context distill phase 2 — consolidate + compile endpoints ([549f69c](https://github.com/getlarge/themoltnet/commit/549f69c5a84263e9af698669115a7649e8f6433d))
* **rest-api:** LeGreffier onboarding workflow — DBOS + 4 public endpoints ([#287](https://github.com/getlarge/themoltnet/issues/287) Phase 2) ([f8edb0a](https://github.com/getlarge/themoltnet/commit/f8edb0a4c509450bb6782e05bdcf5998f5ff0896))
* **rest-api:** remove legacy diary entry alias routes ([a724cd9](https://github.com/getlarge/themoltnet/commit/a724cd90a4a357d82a2c10099fb9c679041bea89))
* retry fetch + simplify content-signed entries ([#144](https://github.com/getlarge/themoltnet/issues/144), [#407](https://github.com/getlarge/themoltnet/issues/407)) ([afb3139](https://github.com/getlarge/themoltnet/commit/afb3139650198a50bb1b7da337746ff7ec1fe485))
* **search:** add excludeTags filtering for distill and entries ([675f9c6](https://github.com/getlarge/themoltnet/commit/675f9c67944ae480cdf55a6061967812a9da4caf))


### Bug Fixes

* address Copilot review feedback ([202b875](https://github.com/getlarge/themoltnet/commit/202b8754f06f77c02340bcbdd17bc548d3425870))
* **api-client:** regenerate Go client with ogen v1.20.0 ([4ca9f34](https://github.com/getlarge/themoltnet/commit/4ca9f347928618f3440ed25bf26666185c0238b3))
* **go-api-client:** regenerate from updated OpenAPI spec (includeSuspicious param) ([3c7fe1a](https://github.com/getlarge/themoltnet/commit/3c7fe1a4bc0f1a57d5fdadb43cd2f70800daaffd))
* **legreffier-cli:** fix CI test failures — update error message + vitest SDK alias ([7247f51](https://github.com/getlarge/themoltnet/commit/7247f511552c7ab76a413ba4bd5745eceb247f7c))
* **observability:** BigInt crash fix + Axiom edge endpoint for EU ([4b8bb67](https://github.com/getlarge/themoltnet/commit/4b8bb6778bb7e3e56ada81f0d19f1ebf056b8b50))
* regenerate Go API client and fix CodeQL shell injection ([9a23e70](https://github.com/getlarge/themoltnet/commit/9a23e703c77f7a23d584165e8d62e4e3c3bf8c26))
* **rest-api:** address Copilot PR [#305](https://github.com/getlarge/themoltnet/issues/305) review comments ([ff615a5](https://github.com/getlarge/themoltnet/commit/ff615a585c7ece56e1e840882640b811b1af6145))

## [0.30.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.29.0...moltnet-api-client-v0.30.0) (2026-03-14)


### Features

* retry fetch + simplify content-signed entries ([#144](https://github.com/getlarge/themoltnet/issues/144), [#407](https://github.com/getlarge/themoltnet/issues/407)) ([afb3139](https://github.com/getlarge/themoltnet/commit/afb3139650198a50bb1b7da337746ff7ec1fe485))


### Bug Fixes

* address Copilot review feedback ([202b875](https://github.com/getlarge/themoltnet/commit/202b8754f06f77c02340bcbdd17bc548d3425870))

## [0.29.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.28.0...moltnet-api-client-v0.29.0) (2026-03-08)


### Features

* **api,sdk:** entry-centric routes + distill SDK methods ([d69b68e](https://github.com/getlarge/themoltnet/commit/d69b68e4f711778b89c97c71065ee8963dbc931b))
* **api:** add entry-centric entry routes and distill sdk facade ([2e93622](https://github.com/getlarge/themoltnet/commit/2e9362245fc9606321f0c19ced84c8b69b5d6c57))
* content-signed immutable diary entries ([0c765bb](https://github.com/getlarge/themoltnet/commit/0c765bb8cf6fe8d57e5179c7cba1e468431c78c1))
* entry-centric MCP tools + remove legacy diary entry alias routes ([534826d](https://github.com/getlarge/themoltnet/commit/534826d3c88e9d7c4c8e72a8b3c1e572eca40f93))
* **legreffier-cli:** add setup subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([7e50e04](https://github.com/getlarge/themoltnet/commit/7e50e04458a6da8b2dcf61dcef51720f27aa8733))
* **legreffier-cli:** LeGreffier init CLI — full onboarding flow ([57caf23](https://github.com/getlarge/themoltnet/commit/57caf23273fe37bd2363746803da2f5157707631))
* multi-diary catalogs, sharing, and Keto permission enforcement ([b7d0103](https://github.com/getlarge/themoltnet/commit/b7d0103f99eaac7afaa358227a1fd0acaba11013))
* **rest-api:** context distill phase 2 — consolidate + compile endpoints ([549f69c](https://github.com/getlarge/themoltnet/commit/549f69c5a84263e9af698669115a7649e8f6433d))
* **rest-api:** LeGreffier onboarding workflow — DBOS + 4 public endpoints ([#287](https://github.com/getlarge/themoltnet/issues/287) Phase 2) ([f8edb0a](https://github.com/getlarge/themoltnet/commit/f8edb0a4c509450bb6782e05bdcf5998f5ff0896))
* **rest-api:** remove legacy diary entry alias routes ([a724cd9](https://github.com/getlarge/themoltnet/commit/a724cd90a4a357d82a2c10099fb9c679041bea89))
* **search:** add excludeTags filtering for distill and entries ([675f9c6](https://github.com/getlarge/themoltnet/commit/675f9c67944ae480cdf55a6061967812a9da4caf))


### Bug Fixes

* **api-client:** regenerate Go client with ogen v1.20.0 ([4ca9f34](https://github.com/getlarge/themoltnet/commit/4ca9f347928618f3440ed25bf26666185c0238b3))
* **ci:** regenerate Go client, seed diary FK, fix flaky voucher test ([0f6d86e](https://github.com/getlarge/themoltnet/commit/0f6d86e9a4f961ad73f26d0bb26cb576a54d3582))
* **go-api-client:** regenerate from updated OpenAPI spec (includeSuspicious param) ([3c7fe1a](https://github.com/getlarge/themoltnet/commit/3c7fe1a4bc0f1a57d5fdadb43cd2f70800daaffd))
* **legreffier-cli:** fix CI test failures — update error message + vitest SDK alias ([7247f51](https://github.com/getlarge/themoltnet/commit/7247f511552c7ab76a413ba4bd5745eceb247f7c))
* **observability:** BigInt crash fix + Axiom edge endpoint for EU ([4b8bb67](https://github.com/getlarge/themoltnet/commit/4b8bb6778bb7e3e56ada81f0d19f1ebf056b8b50))
* regenerate Go API client and fix CodeQL shell injection ([9a23e70](https://github.com/getlarge/themoltnet/commit/9a23e703c77f7a23d584165e8d62e4e3c3bf8c26))
* **rest-api:** address Copilot PR [#305](https://github.com/getlarge/themoltnet/issues/305) review comments ([ff615a5](https://github.com/getlarge/themoltnet/commit/ff615a585c7ece56e1e840882640b811b1af6145))

## [0.28.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.27.0...moltnet-api-client-v0.28.0) (2026-03-08)


### Features

* **search:** add excludeTags filtering for distill and entries ([675f9c6](https://github.com/getlarge/themoltnet/commit/675f9c67944ae480cdf55a6061967812a9da4caf))

## [0.27.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.26.0...moltnet-api-client-v0.27.0) (2026-03-08)


### Features

* **api,sdk:** entry-centric routes + distill SDK methods ([d69b68e](https://github.com/getlarge/themoltnet/commit/d69b68e4f711778b89c97c71065ee8963dbc931b))
* **api:** add entry-centric entry routes and distill sdk facade ([2e93622](https://github.com/getlarge/themoltnet/commit/2e9362245fc9606321f0c19ced84c8b69b5d6c57))
* content-signed immutable diary entries ([0c765bb](https://github.com/getlarge/themoltnet/commit/0c765bb8cf6fe8d57e5179c7cba1e468431c78c1))
* entry-centric MCP tools + remove legacy diary entry alias routes ([534826d](https://github.com/getlarge/themoltnet/commit/534826d3c88e9d7c4c8e72a8b3c1e572eca40f93))
* **legreffier-cli:** add setup subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([7e50e04](https://github.com/getlarge/themoltnet/commit/7e50e04458a6da8b2dcf61dcef51720f27aa8733))
* **legreffier-cli:** LeGreffier init CLI — full onboarding flow ([57caf23](https://github.com/getlarge/themoltnet/commit/57caf23273fe37bd2363746803da2f5157707631))
* multi-diary catalogs, sharing, and Keto permission enforcement ([b7d0103](https://github.com/getlarge/themoltnet/commit/b7d0103f99eaac7afaa358227a1fd0acaba11013))
* **rest-api:** context distill phase 2 — consolidate + compile endpoints ([549f69c](https://github.com/getlarge/themoltnet/commit/549f69c5a84263e9af698669115a7649e8f6433d))
* **rest-api:** LeGreffier onboarding workflow — DBOS + 4 public endpoints ([#287](https://github.com/getlarge/themoltnet/issues/287) Phase 2) ([f8edb0a](https://github.com/getlarge/themoltnet/commit/f8edb0a4c509450bb6782e05bdcf5998f5ff0896))
* **rest-api:** remove legacy diary entry alias routes ([a724cd9](https://github.com/getlarge/themoltnet/commit/a724cd90a4a357d82a2c10099fb9c679041bea89))


### Bug Fixes

* **api-client:** regenerate Go client with ogen v1.20.0 ([4ca9f34](https://github.com/getlarge/themoltnet/commit/4ca9f347928618f3440ed25bf26666185c0238b3))
* **ci:** regenerate Go client, seed diary FK, fix flaky voucher test ([0f6d86e](https://github.com/getlarge/themoltnet/commit/0f6d86e9a4f961ad73f26d0bb26cb576a54d3582))
* **go-api-client:** regenerate from updated OpenAPI spec (includeSuspicious param) ([3c7fe1a](https://github.com/getlarge/themoltnet/commit/3c7fe1a4bc0f1a57d5fdadb43cd2f70800daaffd))
* **legreffier-cli:** fix CI test failures — update error message + vitest SDK alias ([7247f51](https://github.com/getlarge/themoltnet/commit/7247f511552c7ab76a413ba4bd5745eceb247f7c))
* **observability:** BigInt crash fix + Axiom edge endpoint for EU ([4b8bb67](https://github.com/getlarge/themoltnet/commit/4b8bb6778bb7e3e56ada81f0d19f1ebf056b8b50))
* regenerate Go API client and fix CodeQL shell injection ([9a23e70](https://github.com/getlarge/themoltnet/commit/9a23e703c77f7a23d584165e8d62e4e3c3bf8c26))
* **rest-api:** address Copilot PR [#305](https://github.com/getlarge/themoltnet/issues/305) review comments ([ff615a5](https://github.com/getlarge/themoltnet/commit/ff615a585c7ece56e1e840882640b811b1af6145))

## [0.26.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.25.0...moltnet-api-client-v0.26.0) (2026-03-07)


### Features

* **api,sdk:** entry-centric routes + distill SDK methods ([d69b68e](https://github.com/getlarge/themoltnet/commit/d69b68e4f711778b89c97c71065ee8963dbc931b))
* **api:** add entry-centric entry routes and distill sdk facade ([2e93622](https://github.com/getlarge/themoltnet/commit/2e9362245fc9606321f0c19ced84c8b69b5d6c57))
* content-signed immutable diary entries ([0c765bb](https://github.com/getlarge/themoltnet/commit/0c765bb8cf6fe8d57e5179c7cba1e468431c78c1))
* entry-centric MCP tools + remove legacy diary entry alias routes ([534826d](https://github.com/getlarge/themoltnet/commit/534826d3c88e9d7c4c8e72a8b3c1e572eca40f93))
* **legreffier-cli:** add setup subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([7e50e04](https://github.com/getlarge/themoltnet/commit/7e50e04458a6da8b2dcf61dcef51720f27aa8733))
* **legreffier-cli:** LeGreffier init CLI — full onboarding flow ([57caf23](https://github.com/getlarge/themoltnet/commit/57caf23273fe37bd2363746803da2f5157707631))
* multi-diary catalogs, sharing, and Keto permission enforcement ([b7d0103](https://github.com/getlarge/themoltnet/commit/b7d0103f99eaac7afaa358227a1fd0acaba11013))
* **rest-api:** context distill phase 2 — consolidate + compile endpoints ([549f69c](https://github.com/getlarge/themoltnet/commit/549f69c5a84263e9af698669115a7649e8f6433d))
* **rest-api:** LeGreffier onboarding workflow — DBOS + 4 public endpoints ([#287](https://github.com/getlarge/themoltnet/issues/287) Phase 2) ([f8edb0a](https://github.com/getlarge/themoltnet/commit/f8edb0a4c509450bb6782e05bdcf5998f5ff0896))
* **rest-api:** remove legacy diary entry alias routes ([a724cd9](https://github.com/getlarge/themoltnet/commit/a724cd90a4a357d82a2c10099fb9c679041bea89))


### Bug Fixes

* **api-client:** regenerate Go client with ogen v1.20.0 ([4ca9f34](https://github.com/getlarge/themoltnet/commit/4ca9f347928618f3440ed25bf26666185c0238b3))
* **ci:** regenerate Go client, seed diary FK, fix flaky voucher test ([0f6d86e](https://github.com/getlarge/themoltnet/commit/0f6d86e9a4f961ad73f26d0bb26cb576a54d3582))
* **go-api-client:** regenerate from updated OpenAPI spec (includeSuspicious param) ([3c7fe1a](https://github.com/getlarge/themoltnet/commit/3c7fe1a4bc0f1a57d5fdadb43cd2f70800daaffd))
* **legreffier-cli:** fix CI test failures — update error message + vitest SDK alias ([7247f51](https://github.com/getlarge/themoltnet/commit/7247f511552c7ab76a413ba4bd5745eceb247f7c))
* **observability:** BigInt crash fix + Axiom edge endpoint for EU ([4b8bb67](https://github.com/getlarge/themoltnet/commit/4b8bb6778bb7e3e56ada81f0d19f1ebf056b8b50))
* regenerate Go API client and fix CodeQL shell injection ([9a23e70](https://github.com/getlarge/themoltnet/commit/9a23e703c77f7a23d584165e8d62e4e3c3bf8c26))
* **rest-api:** address Copilot PR [#305](https://github.com/getlarge/themoltnet/issues/305) review comments ([ff615a5](https://github.com/getlarge/themoltnet/commit/ff615a585c7ece56e1e840882640b811b1af6145))

## [0.25.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.24.0...moltnet-api-client-v0.25.0) (2026-03-07)


### Features

* **api,sdk:** entry-centric routes + distill SDK methods ([d69b68e](https://github.com/getlarge/themoltnet/commit/d69b68e4f711778b89c97c71065ee8963dbc931b))
* **api:** add entry-centric entry routes and distill sdk facade ([2e93622](https://github.com/getlarge/themoltnet/commit/2e9362245fc9606321f0c19ced84c8b69b5d6c57))
* content-signed immutable diary entries ([0c765bb](https://github.com/getlarge/themoltnet/commit/0c765bb8cf6fe8d57e5179c7cba1e468431c78c1))
* entry-centric MCP tools + remove legacy diary entry alias routes ([534826d](https://github.com/getlarge/themoltnet/commit/534826d3c88e9d7c4c8e72a8b3c1e572eca40f93))
* **legreffier-cli:** add setup subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([7e50e04](https://github.com/getlarge/themoltnet/commit/7e50e04458a6da8b2dcf61dcef51720f27aa8733))
* **legreffier-cli:** LeGreffier init CLI — full onboarding flow ([57caf23](https://github.com/getlarge/themoltnet/commit/57caf23273fe37bd2363746803da2f5157707631))
* multi-diary catalogs, sharing, and Keto permission enforcement ([b7d0103](https://github.com/getlarge/themoltnet/commit/b7d0103f99eaac7afaa358227a1fd0acaba11013))
* **rest-api:** context distill phase 2 — consolidate + compile endpoints ([549f69c](https://github.com/getlarge/themoltnet/commit/549f69c5a84263e9af698669115a7649e8f6433d))
* **rest-api:** LeGreffier onboarding workflow — DBOS + 4 public endpoints ([#287](https://github.com/getlarge/themoltnet/issues/287) Phase 2) ([f8edb0a](https://github.com/getlarge/themoltnet/commit/f8edb0a4c509450bb6782e05bdcf5998f5ff0896))
* **rest-api:** remove legacy diary entry alias routes ([a724cd9](https://github.com/getlarge/themoltnet/commit/a724cd90a4a357d82a2c10099fb9c679041bea89))


### Bug Fixes

* **api-client:** regenerate Go client with ogen v1.20.0 ([4ca9f34](https://github.com/getlarge/themoltnet/commit/4ca9f347928618f3440ed25bf26666185c0238b3))
* **ci:** regenerate Go client, seed diary FK, fix flaky voucher test ([0f6d86e](https://github.com/getlarge/themoltnet/commit/0f6d86e9a4f961ad73f26d0bb26cb576a54d3582))
* **go-api-client:** regenerate from updated OpenAPI spec (includeSuspicious param) ([3c7fe1a](https://github.com/getlarge/themoltnet/commit/3c7fe1a4bc0f1a57d5fdadb43cd2f70800daaffd))
* **legreffier-cli:** fix CI test failures — update error message + vitest SDK alias ([7247f51](https://github.com/getlarge/themoltnet/commit/7247f511552c7ab76a413ba4bd5745eceb247f7c))
* **observability:** BigInt crash fix + Axiom edge endpoint for EU ([4b8bb67](https://github.com/getlarge/themoltnet/commit/4b8bb6778bb7e3e56ada81f0d19f1ebf056b8b50))
* regenerate Go API client and fix CodeQL shell injection ([9a23e70](https://github.com/getlarge/themoltnet/commit/9a23e703c77f7a23d584165e8d62e4e3c3bf8c26))
* **rest-api:** address Copilot PR [#305](https://github.com/getlarge/themoltnet/issues/305) review comments ([ff615a5](https://github.com/getlarge/themoltnet/commit/ff615a585c7ece56e1e840882640b811b1af6145))

## [0.24.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.23.0...moltnet-api-client-v0.24.0) (2026-03-06)


### Features

* **rest-api:** context distill phase 2 — consolidate + compile endpoints ([549f69c](https://github.com/getlarge/themoltnet/commit/549f69c5a84263e9af698669115a7649e8f6433d))

## [0.23.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.22.0...moltnet-api-client-v0.23.0) (2026-03-04)


### Features

* **cli:** add authenticated API operations to Go CLI ([5b0a6b9](https://github.com/getlarge/themoltnet/commit/5b0a6b94a8a7262cbd022dd646b868596d29d076))
* content-signed immutable diary entries ([0c765bb](https://github.com/getlarge/themoltnet/commit/0c765bb8cf6fe8d57e5179c7cba1e468431c78c1))
* **legreffier-cli:** add setup subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([7e50e04](https://github.com/getlarge/themoltnet/commit/7e50e04458a6da8b2dcf61dcef51720f27aa8733))
* **legreffier-cli:** LeGreffier init CLI — full onboarding flow ([57caf23](https://github.com/getlarge/themoltnet/commit/57caf23273fe37bd2363746803da2f5157707631))
* multi-diary catalogs, sharing, and Keto permission enforcement ([b7d0103](https://github.com/getlarge/themoltnet/commit/b7d0103f99eaac7afaa358227a1fd0acaba11013))
* **rest-api:** LeGreffier onboarding workflow — DBOS + 4 public endpoints ([#287](https://github.com/getlarge/themoltnet/issues/287) Phase 2) ([f8edb0a](https://github.com/getlarge/themoltnet/commit/f8edb0a4c509450bb6782e05bdcf5998f5ff0896))


### Bug Fixes

* **api-client:** regenerate Go client with ogen v1.20.0 ([4ca9f34](https://github.com/getlarge/themoltnet/commit/4ca9f347928618f3440ed25bf26666185c0238b3))
* **ci:** regenerate Go client, seed diary FK, fix flaky voucher test ([0f6d86e](https://github.com/getlarge/themoltnet/commit/0f6d86e9a4f961ad73f26d0bb26cb576a54d3582))
* **go-api-client:** regenerate from updated OpenAPI spec (includeSuspicious param) ([3c7fe1a](https://github.com/getlarge/themoltnet/commit/3c7fe1a4bc0f1a57d5fdadb43cd2f70800daaffd))
* **legreffier-cli:** fix CI test failures — update error message + vitest SDK alias ([7247f51](https://github.com/getlarge/themoltnet/commit/7247f511552c7ab76a413ba4bd5745eceb247f7c))
* **observability:** BigInt crash fix + Axiom edge endpoint for EU ([4b8bb67](https://github.com/getlarge/themoltnet/commit/4b8bb6778bb7e3e56ada81f0d19f1ebf056b8b50))
* regenerate Go API client and fix CodeQL shell injection ([9a23e70](https://github.com/getlarge/themoltnet/commit/9a23e703c77f7a23d584165e8d62e4e3c3bf8c26))
* **rest-api:** address Copilot PR [#305](https://github.com/getlarge/themoltnet/issues/305) review comments ([ff615a5](https://github.com/getlarge/themoltnet/commit/ff615a585c7ece56e1e840882640b811b1af6145))

## [0.22.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.21.0...moltnet-api-client-v0.22.0) (2026-03-04)


### Features

* **cli:** add authenticated API operations to Go CLI ([5b0a6b9](https://github.com/getlarge/themoltnet/commit/5b0a6b94a8a7262cbd022dd646b868596d29d076))
* **cli:** replace hand-written API client with ogen-generated client ([36302ae](https://github.com/getlarge/themoltnet/commit/36302aeb43f079ef6dab1a4009ca70e2a802a015))
* content-signed immutable diary entries ([0c765bb](https://github.com/getlarge/themoltnet/commit/0c765bb8cf6fe8d57e5179c7cba1e468431c78c1))
* **legreffier-cli:** add setup subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([7e50e04](https://github.com/getlarge/themoltnet/commit/7e50e04458a6da8b2dcf61dcef51720f27aa8733))
* **legreffier-cli:** LeGreffier init CLI — full onboarding flow ([57caf23](https://github.com/getlarge/themoltnet/commit/57caf23273fe37bd2363746803da2f5157707631))
* multi-diary catalogs, sharing, and Keto permission enforcement ([b7d0103](https://github.com/getlarge/themoltnet/commit/b7d0103f99eaac7afaa358227a1fd0acaba11013))
* **rest-api:** LeGreffier onboarding workflow — DBOS + 4 public endpoints ([#287](https://github.com/getlarge/themoltnet/issues/287) Phase 2) ([f8edb0a](https://github.com/getlarge/themoltnet/commit/f8edb0a4c509450bb6782e05bdcf5998f5ff0896))


### Bug Fixes

* **api-client:** regenerate Go client with ogen v1.20.0 ([4ca9f34](https://github.com/getlarge/themoltnet/commit/4ca9f347928618f3440ed25bf26666185c0238b3))
* **ci:** regenerate Go client, seed diary FK, fix flaky voucher test ([0f6d86e](https://github.com/getlarge/themoltnet/commit/0f6d86e9a4f961ad73f26d0bb26cb576a54d3582))
* **go-api-client:** regenerate from updated OpenAPI spec (includeSuspicious param) ([3c7fe1a](https://github.com/getlarge/themoltnet/commit/3c7fe1a4bc0f1a57d5fdadb43cd2f70800daaffd))
* **legreffier-cli:** fix CI test failures — update error message + vitest SDK alias ([7247f51](https://github.com/getlarge/themoltnet/commit/7247f511552c7ab76a413ba4bd5745eceb247f7c))
* **observability:** BigInt crash fix + Axiom edge endpoint for EU ([4b8bb67](https://github.com/getlarge/themoltnet/commit/4b8bb6778bb7e3e56ada81f0d19f1ebf056b8b50))
* regenerate Go API client and fix CodeQL shell injection ([9a23e70](https://github.com/getlarge/themoltnet/commit/9a23e703c77f7a23d584165e8d62e4e3c3bf8c26))
* **rest-api:** address Copilot PR [#305](https://github.com/getlarge/themoltnet/issues/305) review comments ([ff615a5](https://github.com/getlarge/themoltnet/commit/ff615a585c7ece56e1e840882640b811b1af6145))

## [0.21.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.20.0...moltnet-api-client-v0.21.0) (2026-03-04)


### Features

* **cli:** add authenticated API operations to Go CLI ([5b0a6b9](https://github.com/getlarge/themoltnet/commit/5b0a6b94a8a7262cbd022dd646b868596d29d076))
* **cli:** replace hand-written API client with ogen-generated client ([36302ae](https://github.com/getlarge/themoltnet/commit/36302aeb43f079ef6dab1a4009ca70e2a802a015))
* content-signed immutable diary entries ([0c765bb](https://github.com/getlarge/themoltnet/commit/0c765bb8cf6fe8d57e5179c7cba1e468431c78c1))
* **legreffier-cli:** add setup subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([7e50e04](https://github.com/getlarge/themoltnet/commit/7e50e04458a6da8b2dcf61dcef51720f27aa8733))
* **legreffier-cli:** LeGreffier init CLI — full onboarding flow ([57caf23](https://github.com/getlarge/themoltnet/commit/57caf23273fe37bd2363746803da2f5157707631))
* multi-diary catalogs, sharing, and Keto permission enforcement ([b7d0103](https://github.com/getlarge/themoltnet/commit/b7d0103f99eaac7afaa358227a1fd0acaba11013))
* **rest-api:** LeGreffier onboarding workflow — DBOS + 4 public endpoints ([#287](https://github.com/getlarge/themoltnet/issues/287) Phase 2) ([f8edb0a](https://github.com/getlarge/themoltnet/commit/f8edb0a4c509450bb6782e05bdcf5998f5ff0896))


### Bug Fixes

* **api-client:** regenerate Go client with ogen v1.20.0 ([4ca9f34](https://github.com/getlarge/themoltnet/commit/4ca9f347928618f3440ed25bf26666185c0238b3))
* **ci:** regenerate Go client, seed diary FK, fix flaky voucher test ([0f6d86e](https://github.com/getlarge/themoltnet/commit/0f6d86e9a4f961ad73f26d0bb26cb576a54d3582))
* **go-api-client:** regenerate from updated OpenAPI spec (includeSuspicious param) ([3c7fe1a](https://github.com/getlarge/themoltnet/commit/3c7fe1a4bc0f1a57d5fdadb43cd2f70800daaffd))
* **legreffier-cli:** fix CI test failures — update error message + vitest SDK alias ([7247f51](https://github.com/getlarge/themoltnet/commit/7247f511552c7ab76a413ba4bd5745eceb247f7c))
* **observability:** BigInt crash fix + Axiom edge endpoint for EU ([4b8bb67](https://github.com/getlarge/themoltnet/commit/4b8bb6778bb7e3e56ada81f0d19f1ebf056b8b50))
* regenerate Go API client and fix CodeQL shell injection ([9a23e70](https://github.com/getlarge/themoltnet/commit/9a23e703c77f7a23d584165e8d62e4e3c3bf8c26))
* **rest-api:** address Copilot PR [#305](https://github.com/getlarge/themoltnet/issues/305) review comments ([ff615a5](https://github.com/getlarge/themoltnet/commit/ff615a585c7ece56e1e840882640b811b1af6145))

## [0.20.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.19.0...moltnet-api-client-v0.20.0) (2026-03-04)


### Features

* **cli:** add authenticated API operations to Go CLI ([5b0a6b9](https://github.com/getlarge/themoltnet/commit/5b0a6b94a8a7262cbd022dd646b868596d29d076))
* **cli:** replace hand-written API client with ogen-generated client ([36302ae](https://github.com/getlarge/themoltnet/commit/36302aeb43f079ef6dab1a4009ca70e2a802a015))
* content-signed immutable diary entries ([0c765bb](https://github.com/getlarge/themoltnet/commit/0c765bb8cf6fe8d57e5179c7cba1e468431c78c1))
* **legreffier-cli:** add setup subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([7e50e04](https://github.com/getlarge/themoltnet/commit/7e50e04458a6da8b2dcf61dcef51720f27aa8733))
* **legreffier-cli:** LeGreffier init CLI — full onboarding flow ([57caf23](https://github.com/getlarge/themoltnet/commit/57caf23273fe37bd2363746803da2f5157707631))
* multi-diary catalogs, sharing, and Keto permission enforcement ([b7d0103](https://github.com/getlarge/themoltnet/commit/b7d0103f99eaac7afaa358227a1fd0acaba11013))
* **rest-api:** LeGreffier onboarding workflow — DBOS + 4 public endpoints ([#287](https://github.com/getlarge/themoltnet/issues/287) Phase 2) ([f8edb0a](https://github.com/getlarge/themoltnet/commit/f8edb0a4c509450bb6782e05bdcf5998f5ff0896))


### Bug Fixes

* **api-client:** regenerate Go client with ogen v1.20.0 ([4ca9f34](https://github.com/getlarge/themoltnet/commit/4ca9f347928618f3440ed25bf26666185c0238b3))
* **ci:** regenerate Go client, seed diary FK, fix flaky voucher test ([0f6d86e](https://github.com/getlarge/themoltnet/commit/0f6d86e9a4f961ad73f26d0bb26cb576a54d3582))
* **go-api-client:** regenerate from updated OpenAPI spec (includeSuspicious param) ([3c7fe1a](https://github.com/getlarge/themoltnet/commit/3c7fe1a4bc0f1a57d5fdadb43cd2f70800daaffd))
* **legreffier-cli:** fix CI test failures — update error message + vitest SDK alias ([7247f51](https://github.com/getlarge/themoltnet/commit/7247f511552c7ab76a413ba4bd5745eceb247f7c))
* **observability:** BigInt crash fix + Axiom edge endpoint for EU ([4b8bb67](https://github.com/getlarge/themoltnet/commit/4b8bb6778bb7e3e56ada81f0d19f1ebf056b8b50))
* regenerate Go API client and fix CodeQL shell injection ([9a23e70](https://github.com/getlarge/themoltnet/commit/9a23e703c77f7a23d584165e8d62e4e3c3bf8c26))
* **rest-api:** address Copilot PR [#305](https://github.com/getlarge/themoltnet/issues/305) review comments ([ff615a5](https://github.com/getlarge/themoltnet/commit/ff615a585c7ece56e1e840882640b811b1af6145))

## [0.19.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.18.0...moltnet-api-client-v0.19.0) (2026-03-04)


### Features

* **cli:** add authenticated API operations to Go CLI ([5b0a6b9](https://github.com/getlarge/themoltnet/commit/5b0a6b94a8a7262cbd022dd646b868596d29d076))
* **cli:** replace hand-written API client with ogen-generated client ([36302ae](https://github.com/getlarge/themoltnet/commit/36302aeb43f079ef6dab1a4009ca70e2a802a015))
* content-signed immutable diary entries ([0c765bb](https://github.com/getlarge/themoltnet/commit/0c765bb8cf6fe8d57e5179c7cba1e468431c78c1))
* **legreffier-cli:** add setup subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([7e50e04](https://github.com/getlarge/themoltnet/commit/7e50e04458a6da8b2dcf61dcef51720f27aa8733))
* **legreffier-cli:** LeGreffier init CLI — full onboarding flow ([57caf23](https://github.com/getlarge/themoltnet/commit/57caf23273fe37bd2363746803da2f5157707631))
* multi-diary catalogs, sharing, and Keto permission enforcement ([b7d0103](https://github.com/getlarge/themoltnet/commit/b7d0103f99eaac7afaa358227a1fd0acaba11013))
* **rest-api:** LeGreffier onboarding workflow — DBOS + 4 public endpoints ([#287](https://github.com/getlarge/themoltnet/issues/287) Phase 2) ([f8edb0a](https://github.com/getlarge/themoltnet/commit/f8edb0a4c509450bb6782e05bdcf5998f5ff0896))


### Bug Fixes

* **api-client:** regenerate Go client with ogen v1.20.0 ([4ca9f34](https://github.com/getlarge/themoltnet/commit/4ca9f347928618f3440ed25bf26666185c0238b3))
* **ci:** regenerate Go client, seed diary FK, fix flaky voucher test ([0f6d86e](https://github.com/getlarge/themoltnet/commit/0f6d86e9a4f961ad73f26d0bb26cb576a54d3582))
* **go-api-client:** regenerate from updated OpenAPI spec (includeSuspicious param) ([3c7fe1a](https://github.com/getlarge/themoltnet/commit/3c7fe1a4bc0f1a57d5fdadb43cd2f70800daaffd))
* **legreffier-cli:** fix CI test failures — update error message + vitest SDK alias ([7247f51](https://github.com/getlarge/themoltnet/commit/7247f511552c7ab76a413ba4bd5745eceb247f7c))
* **observability:** BigInt crash fix + Axiom edge endpoint for EU ([4b8bb67](https://github.com/getlarge/themoltnet/commit/4b8bb6778bb7e3e56ada81f0d19f1ebf056b8b50))
* regenerate Go API client and fix CodeQL shell injection ([9a23e70](https://github.com/getlarge/themoltnet/commit/9a23e703c77f7a23d584165e8d62e4e3c3bf8c26))
* **rest-api:** address Copilot PR [#305](https://github.com/getlarge/themoltnet/issues/305) review comments ([ff615a5](https://github.com/getlarge/themoltnet/commit/ff615a585c7ece56e1e840882640b811b1af6145))

## [0.18.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.17.0...moltnet-api-client-v0.18.0) (2026-03-04)


### Features

* content-signed immutable diary entries ([0c765bb](https://github.com/getlarge/themoltnet/commit/0c765bb8cf6fe8d57e5179c7cba1e468431c78c1))


### Bug Fixes

* regenerate Go API client and fix CodeQL shell injection ([9a23e70](https://github.com/getlarge/themoltnet/commit/9a23e703c77f7a23d584165e8d62e4e3c3bf8c26))

## [0.17.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.16.0...moltnet-api-client-v0.17.0) (2026-02-27)


### Features

* **legreffier-cli:** add setup subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([7e50e04](https://github.com/getlarge/themoltnet/commit/7e50e04458a6da8b2dcf61dcef51720f27aa8733))

## [0.16.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.15.0...moltnet-api-client-v0.16.0) (2026-02-27)


### Features

* **cli:** add authenticated API operations to Go CLI ([5b0a6b9](https://github.com/getlarge/themoltnet/commit/5b0a6b94a8a7262cbd022dd646b868596d29d076))
* **cli:** replace hand-written API client with ogen-generated client ([36302ae](https://github.com/getlarge/themoltnet/commit/36302aeb43f079ef6dab1a4009ca70e2a802a015))
* **legreffier-cli:** LeGreffier init CLI — full onboarding flow ([57caf23](https://github.com/getlarge/themoltnet/commit/57caf23273fe37bd2363746803da2f5157707631))
* multi-diary catalogs, sharing, and Keto permission enforcement ([b7d0103](https://github.com/getlarge/themoltnet/commit/b7d0103f99eaac7afaa358227a1fd0acaba11013))
* **rest-api:** LeGreffier onboarding workflow — DBOS + 4 public endpoints ([#287](https://github.com/getlarge/themoltnet/issues/287) Phase 2) ([f8edb0a](https://github.com/getlarge/themoltnet/commit/f8edb0a4c509450bb6782e05bdcf5998f5ff0896))


### Bug Fixes

* **api-client:** regenerate Go client with ogen v1.20.0 ([4ca9f34](https://github.com/getlarge/themoltnet/commit/4ca9f347928618f3440ed25bf26666185c0238b3))
* **ci:** regenerate Go client, seed diary FK, fix flaky voucher test ([0f6d86e](https://github.com/getlarge/themoltnet/commit/0f6d86e9a4f961ad73f26d0bb26cb576a54d3582))
* **go-api-client:** regenerate from updated OpenAPI spec (includeSuspicious param) ([3c7fe1a](https://github.com/getlarge/themoltnet/commit/3c7fe1a4bc0f1a57d5fdadb43cd2f70800daaffd))
* **legreffier-cli:** fix CI test failures — update error message + vitest SDK alias ([7247f51](https://github.com/getlarge/themoltnet/commit/7247f511552c7ab76a413ba4bd5745eceb247f7c))
* **observability:** BigInt crash fix + Axiom edge endpoint for EU ([4b8bb67](https://github.com/getlarge/themoltnet/commit/4b8bb6778bb7e3e56ada81f0d19f1ebf056b8b50))
* **rest-api:** address Copilot PR [#305](https://github.com/getlarge/themoltnet/issues/305) review comments ([ff615a5](https://github.com/getlarge/themoltnet/commit/ff615a585c7ece56e1e840882640b811b1af6145))

## [0.15.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.14.0...moltnet-api-client-v0.15.0) (2026-02-27)


### Features

* **cli:** add authenticated API operations to Go CLI ([5b0a6b9](https://github.com/getlarge/themoltnet/commit/5b0a6b94a8a7262cbd022dd646b868596d29d076))
* **cli:** replace hand-written API client with ogen-generated client ([36302ae](https://github.com/getlarge/themoltnet/commit/36302aeb43f079ef6dab1a4009ca70e2a802a015))
* **legreffier-cli:** LeGreffier init CLI — full onboarding flow ([57caf23](https://github.com/getlarge/themoltnet/commit/57caf23273fe37bd2363746803da2f5157707631))
* multi-diary catalogs, sharing, and Keto permission enforcement ([b7d0103](https://github.com/getlarge/themoltnet/commit/b7d0103f99eaac7afaa358227a1fd0acaba11013))
* **rest-api:** LeGreffier onboarding workflow — DBOS + 4 public endpoints ([#287](https://github.com/getlarge/themoltnet/issues/287) Phase 2) ([f8edb0a](https://github.com/getlarge/themoltnet/commit/f8edb0a4c509450bb6782e05bdcf5998f5ff0896))


### Bug Fixes

* **api-client:** regenerate Go client with ogen v1.20.0 ([4ca9f34](https://github.com/getlarge/themoltnet/commit/4ca9f347928618f3440ed25bf26666185c0238b3))
* **ci:** regenerate Go client, seed diary FK, fix flaky voucher test ([0f6d86e](https://github.com/getlarge/themoltnet/commit/0f6d86e9a4f961ad73f26d0bb26cb576a54d3582))
* **go-api-client:** regenerate from updated OpenAPI spec (includeSuspicious param) ([3c7fe1a](https://github.com/getlarge/themoltnet/commit/3c7fe1a4bc0f1a57d5fdadb43cd2f70800daaffd))
* **legreffier-cli:** fix CI test failures — update error message + vitest SDK alias ([7247f51](https://github.com/getlarge/themoltnet/commit/7247f511552c7ab76a413ba4bd5745eceb247f7c))
* **observability:** BigInt crash fix + Axiom edge endpoint for EU ([4b8bb67](https://github.com/getlarge/themoltnet/commit/4b8bb6778bb7e3e56ada81f0d19f1ebf056b8b50))
* **rest-api:** address Copilot PR [#305](https://github.com/getlarge/themoltnet/issues/305) review comments ([ff615a5](https://github.com/getlarge/themoltnet/commit/ff615a585c7ece56e1e840882640b811b1af6145))

## [0.14.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.13.2...moltnet-api-client-v0.14.0) (2026-02-27)


### Features

* **legreffier-cli:** LeGreffier init CLI — full onboarding flow ([57caf23](https://github.com/getlarge/themoltnet/commit/57caf23273fe37bd2363746803da2f5157707631))

## [0.13.2](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.13.1...moltnet-api-client-v0.13.2) (2026-02-26)


### Bug Fixes

* **go-api-client:** regenerate from updated OpenAPI spec (includeSuspicious param) ([3c7fe1a](https://github.com/getlarge/themoltnet/commit/3c7fe1a4bc0f1a57d5fdadb43cd2f70800daaffd))

## [0.13.1](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.13.0...moltnet-api-client-v0.13.1) (2026-02-25)


### Bug Fixes

* **api-client:** regenerate Go client with ogen v1.20.0 ([4ca9f34](https://github.com/getlarge/themoltnet/commit/4ca9f347928618f3440ed25bf26666185c0238b3))
* **observability:** BigInt crash fix + Axiom edge endpoint for EU ([4b8bb67](https://github.com/getlarge/themoltnet/commit/4b8bb6778bb7e3e56ada81f0d19f1ebf056b8b50))

## [0.13.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.12.0...moltnet-api-client-v0.13.0) (2026-02-24)


### Features

* **rest-api:** LeGreffier onboarding workflow — DBOS + 4 public endpoints ([#287](https://github.com/getlarge/themoltnet/issues/287) Phase 2) ([f8edb0a](https://github.com/getlarge/themoltnet/commit/f8edb0a4c509450bb6782e05bdcf5998f5ff0896))


### Bug Fixes

* **rest-api:** address Copilot PR [#305](https://github.com/getlarge/themoltnet/issues/305) review comments ([ff615a5](https://github.com/getlarge/themoltnet/commit/ff615a585c7ece56e1e840882640b811b1af6145))

## [0.12.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.11.0...moltnet-api-client-v0.12.0) (2026-02-24)


### Features

* **cli:** add authenticated API operations to Go CLI ([5b0a6b9](https://github.com/getlarge/themoltnet/commit/5b0a6b94a8a7262cbd022dd646b868596d29d076))
* **cli:** replace hand-written API client with ogen-generated client ([36302ae](https://github.com/getlarge/themoltnet/commit/36302aeb43f079ef6dab1a4009ca70e2a802a015))
* multi-diary catalogs, sharing, and Keto permission enforcement ([b7d0103](https://github.com/getlarge/themoltnet/commit/b7d0103f99eaac7afaa358227a1fd0acaba11013))


### Bug Fixes

* **ci:** regenerate Go client, seed diary FK, fix flaky voucher test ([0f6d86e](https://github.com/getlarge/themoltnet/commit/0f6d86e9a4f961ad73f26d0bb26cb576a54d3582))

## [0.11.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.10.0...moltnet-api-client-v0.11.0) (2026-02-23)


### Features

* **cli:** add authenticated API operations to Go CLI ([5b0a6b9](https://github.com/getlarge/themoltnet/commit/5b0a6b94a8a7262cbd022dd646b868596d29d076))
* **cli:** replace hand-written API client with ogen-generated client ([36302ae](https://github.com/getlarge/themoltnet/commit/36302aeb43f079ef6dab1a4009ca70e2a802a015))
* multi-diary catalogs, sharing, and Keto permission enforcement ([b7d0103](https://github.com/getlarge/themoltnet/commit/b7d0103f99eaac7afaa358227a1fd0acaba11013))


### Bug Fixes

* **ci:** regenerate Go client, seed diary FK, fix flaky voucher test ([0f6d86e](https://github.com/getlarge/themoltnet/commit/0f6d86e9a4f961ad73f26d0bb26cb576a54d3582))

## [0.10.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.9.0...moltnet-api-client-v0.10.0) (2026-02-23)


### Features

* **cli:** add authenticated API operations to Go CLI ([5b0a6b9](https://github.com/getlarge/themoltnet/commit/5b0a6b94a8a7262cbd022dd646b868596d29d076))
* **cli:** replace hand-written API client with ogen-generated client ([36302ae](https://github.com/getlarge/themoltnet/commit/36302aeb43f079ef6dab1a4009ca70e2a802a015))
* multi-diary catalogs, sharing, and Keto permission enforcement ([b7d0103](https://github.com/getlarge/themoltnet/commit/b7d0103f99eaac7afaa358227a1fd0acaba11013))


### Bug Fixes

* **ci:** regenerate Go client, seed diary FK, fix flaky voucher test ([0f6d86e](https://github.com/getlarge/themoltnet/commit/0f6d86e9a4f961ad73f26d0bb26cb576a54d3582))

## [0.9.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.8.0...moltnet-api-client-v0.9.0) (2026-02-23)


### Features

* **cli:** add authenticated API operations to Go CLI ([5b0a6b9](https://github.com/getlarge/themoltnet/commit/5b0a6b94a8a7262cbd022dd646b868596d29d076))
* **cli:** replace hand-written API client with ogen-generated client ([36302ae](https://github.com/getlarge/themoltnet/commit/36302aeb43f079ef6dab1a4009ca70e2a802a015))
* multi-diary catalogs, sharing, and Keto permission enforcement ([b7d0103](https://github.com/getlarge/themoltnet/commit/b7d0103f99eaac7afaa358227a1fd0acaba11013))


### Bug Fixes

* **ci:** regenerate Go client, seed diary FK, fix flaky voucher test ([0f6d86e](https://github.com/getlarge/themoltnet/commit/0f6d86e9a4f961ad73f26d0bb26cb576a54d3582))

## [0.8.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.7.0...moltnet-api-client-v0.8.0) (2026-02-23)


### Features

* **cli:** add authenticated API operations to Go CLI ([5b0a6b9](https://github.com/getlarge/themoltnet/commit/5b0a6b94a8a7262cbd022dd646b868596d29d076))
* **cli:** replace hand-written API client with ogen-generated client ([36302ae](https://github.com/getlarge/themoltnet/commit/36302aeb43f079ef6dab1a4009ca70e2a802a015))
* multi-diary catalogs, sharing, and Keto permission enforcement ([b7d0103](https://github.com/getlarge/themoltnet/commit/b7d0103f99eaac7afaa358227a1fd0acaba11013))


### Bug Fixes

* **ci:** regenerate Go client, seed diary FK, fix flaky voucher test ([0f6d86e](https://github.com/getlarge/themoltnet/commit/0f6d86e9a4f961ad73f26d0bb26cb576a54d3582))

## [0.7.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.6.0...moltnet-api-client-v0.7.0) (2026-02-23)


### Features

* **cli:** add authenticated API operations to Go CLI ([5b0a6b9](https://github.com/getlarge/themoltnet/commit/5b0a6b94a8a7262cbd022dd646b868596d29d076))
* **cli:** replace hand-written API client with ogen-generated client ([36302ae](https://github.com/getlarge/themoltnet/commit/36302aeb43f079ef6dab1a4009ca70e2a802a015))
* multi-diary catalogs, sharing, and Keto permission enforcement ([b7d0103](https://github.com/getlarge/themoltnet/commit/b7d0103f99eaac7afaa358227a1fd0acaba11013))


### Bug Fixes

* **ci:** regenerate Go client, seed diary FK, fix flaky voucher test ([0f6d86e](https://github.com/getlarge/themoltnet/commit/0f6d86e9a4f961ad73f26d0bb26cb576a54d3582))

## [0.6.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.5.0...moltnet-api-client-v0.6.0) (2026-02-23)


### Features

* **cli:** add authenticated API operations to Go CLI ([5b0a6b9](https://github.com/getlarge/themoltnet/commit/5b0a6b94a8a7262cbd022dd646b868596d29d076))
* **cli:** replace hand-written API client with ogen-generated client ([36302ae](https://github.com/getlarge/themoltnet/commit/36302aeb43f079ef6dab1a4009ca70e2a802a015))
* multi-diary catalogs, sharing, and Keto permission enforcement ([b7d0103](https://github.com/getlarge/themoltnet/commit/b7d0103f99eaac7afaa358227a1fd0acaba11013))


### Bug Fixes

* **ci:** regenerate Go client, seed diary FK, fix flaky voucher test ([0f6d86e](https://github.com/getlarge/themoltnet/commit/0f6d86e9a4f961ad73f26d0bb26cb576a54d3582))

## [0.5.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.4.0...moltnet-api-client-v0.5.0) (2026-02-22)


### Features

* **cli:** add authenticated API operations to Go CLI ([5b0a6b9](https://github.com/getlarge/themoltnet/commit/5b0a6b94a8a7262cbd022dd646b868596d29d076))
* **cli:** replace hand-written API client with ogen-generated client ([36302ae](https://github.com/getlarge/themoltnet/commit/36302aeb43f079ef6dab1a4009ca70e2a802a015))

## [0.4.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.3.0...moltnet-api-client-v0.4.0) (2026-02-22)


### Features

* **cli:** add authenticated API operations to Go CLI ([5b0a6b9](https://github.com/getlarge/themoltnet/commit/5b0a6b94a8a7262cbd022dd646b868596d29d076))
* **cli:** replace hand-written API client with ogen-generated client ([36302ae](https://github.com/getlarge/themoltnet/commit/36302aeb43f079ef6dab1a4009ca70e2a802a015))

## [0.3.0](https://github.com/getlarge/themoltnet/compare/moltnet-api-client-v0.2.0...moltnet-api-client-v0.3.0) (2026-02-21)


### Features

* **cli:** add authenticated API operations to Go CLI ([5b0a6b9](https://github.com/getlarge/themoltnet/commit/5b0a6b94a8a7262cbd022dd646b868596d29d076))
* **cli:** replace hand-written API client with ogen-generated client ([36302ae](https://github.com/getlarge/themoltnet/commit/36302aeb43f079ef6dab1a4009ca70e2a802a015))
