# Changelog

## [1.24.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v1.23.0...agent-runtime-v1.24.0) (2026-12-02)


### Bug Fixes

* **tools:** bound npm pack in check:pack and run it without tsx ([b502748](https://github.com/getlarge/themoltnet/commit/b5027488a7ea04f773899a61f48eba666a2d87c0))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.154.6

## [1.23.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v1.22.0...agent-runtime-v1.23.0) (2026-11-27)


### Bug Fixes

* **agent-daemon:** recover interrupted Durable attempts ([825b7ad](https://github.com/getlarge/themoltnet/commit/825b7ad16cb6b28ed557be8b89d4a6441c3855c4))
* **agent-daemon:** resume interrupted durable attempts ([292e047](https://github.com/getlarge/themoltnet/commit/292e0470118416aee872f6168d40a9f33798e00f))
* **agent-runtime:** require confirmed teardown before recovery ([60f4d4e](https://github.com/getlarge/themoltnet/commit/60f4d4ed3d2e7be1bd9a10d029e8249c897abf2e))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.154.5

## [1.22.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v1.21.0...agent-runtime-v1.22.0) (2026-11-27)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.154.4

## [1.21.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v1.20.0...agent-runtime-v1.21.0) (2026-11-10)


### Bug Fixes

* **agent-daemon:** recover interrupted Durable attempts ([825b7ad](https://github.com/getlarge/themoltnet/commit/825b7ad16cb6b28ed557be8b89d4a6441c3855c4))
* **agent-daemon:** resume interrupted durable attempts ([292e047](https://github.com/getlarge/themoltnet/commit/292e0470118416aee872f6168d40a9f33798e00f))
* **agent-runtime:** require confirmed teardown before recovery ([60f4d4e](https://github.com/getlarge/themoltnet/commit/60f4d4ed3d2e7be1bd9a10d029e8249c897abf2e))

## [1.20.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v1.19.0...agent-runtime-v1.20.0) (2026-11-05)


### Bug Fixes

* **pi-runtime:** reserve running time for structured submission ([a972024](https://github.com/getlarge/themoltnet/commit/a97202485d0acf629d4d553f075e8203fa965bc8))
* **pi-runtime:** reserve task time for structured submission ([1096c20](https://github.com/getlarge/themoltnet/commit/1096c20f0419fd3e1e2b918a16b2c7c7d2b8ad28))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.154.3

## [1.19.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v1.18.0...agent-runtime-v1.19.0) (2026-10-28)


### Bug Fixes

* address review round 1 on signing request requesters ([e5c946f](https://github.com/getlarge/themoltnet/commit/e5c946fc100d9fb9474d5892172cbb4fee5673e4))
* address review round 2 on signing request requesters ([42875c2](https://github.com/getlarge/themoltnet/commit/42875c23053520229b4f283dd0f42f9f62a08b1e))
* **api:** describe a signing request's requester as a PrincipalIdentity ([e7d9238](https://github.com/getlarge/themoltnet/commit/e7d923835e8ba4d9551b19bfe50e975203a76b4b))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.154.2

## [1.18.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v1.17.0...agent-runtime-v1.18.0) (2026-10-26)


### Bug Fixes

* **runtime:** retry transient API errors before task execution and while awaiting outcomes ([785a78d](https://github.com/getlarge/themoltnet/commit/785a78dba5cfcd0721e97453daa4a64a34dc62ce))
* **runtime:** retry transient API errors before task execution and while awaiting outcomes ([a8ffb4e](https://github.com/getlarge/themoltnet/commit/a8ffb4e0c709beef775fe2ceb06caddfbecc2edc))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.154.1

## [1.17.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v1.16.0...agent-runtime-v1.17.0) (2026-10-14)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.154.0

## [1.16.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v1.15.0...agent-runtime-v1.16.0) (2026-10-14)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.153.0

## [1.15.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v1.14.0...agent-runtime-v1.15.0) (2026-10-14)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.152.0

## [1.14.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v1.13.0...agent-runtime-v1.14.0) (2026-10-13)


### Bug Fixes

* route agent credentials correctly and reconcile terminal attempts ([769a0b7](https://github.com/getlarge/themoltnet/commit/769a0b7d57e1ca3e98e607197b482816ae0f2c59))
* **runtime:** reconcile terminal attempts after Durable interruption ([3fdcb35](https://github.com/getlarge/themoltnet/commit/3fdcb35d9b0528af676d21cda39050806ee5de75))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.151.0

## [1.13.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v1.12.0...agent-runtime-v1.13.0) (2026-10-12)


### Features

* **api:** add Durable storage and classification contracts [1/8] ([3ad3881](https://github.com/getlarge/themoltnet/commit/3ad3881d70de0a5491e3898f8bcf1cae0d95a260))
* **pi-runtime:** upgrade Pi and share runtime capabilities ([9e8c68b](https://github.com/getlarge/themoltnet/commit/9e8c68b05bfc54dd2b35f7ad95646dc8f56be444))
* **runtime-profiles:** model generation and classification as peers ([923f06b](https://github.com/getlarge/themoltnet/commit/923f06b07f552897ce75312c3e6d81891539b609))
* **runtime:** upgrade Pi and share classifier capabilities [2/8] ([25c39b9](https://github.com/getlarge/themoltnet/commit/25c39b9b60f454d3b7807ca2e785dd736cd67a67))
* **tasks:** read and follow Durable conversations [6/8] ([8f2d932](https://github.com/getlarge/themoltnet/commit/8f2d9323f824436e1a29474c53833fbd6880c8c9))


### Bug Fixes

* address review round 1 on profile task eligibility ([b5c23ef](https://github.com/getlarge/themoltnet/commit/b5c23ef47774199e65036513052458d484ef4785))
* **agent-runtime:** bound comma repair and decode scalar submit fields strictly ([5376b94](https://github.com/getlarge/themoltnet/commit/5376b941d1f173fddc708a30c889cc203c548ef1))
* **runtime:** finish submit-output follow-ups from [#2641](https://github.com/getlarge/themoltnet/issues/2641) ([269154b](https://github.com/getlarge/themoltnet/commit/269154b498b6cd8f8709f17684de80cbca4f1dc4))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.150.0

## [1.12.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v1.11.0...agent-runtime-v1.12.0) (2026-10-06)


### Features

* **pi-runtime:** repair JSON strings in submit arguments ([df59568](https://github.com/getlarge/themoltnet/commit/df59568ed479ae78056f40fee0b1114d2932c13e))
* **runtime:** add private complete JSON repair library ([9e26705](https://github.com/getlarge/themoltnet/commit/9e26705d79694f117f3c89bfcef653753238feb1))
* **runtime:** align submit output against task schema ([f2db13e](https://github.com/getlarge/themoltnet/commit/f2db13e8bb28e1aac3530054d878aad95dac768f))
* **runtime:** align submit output and measure model structure ([9a3e848](https://github.com/getlarge/themoltnet/commit/9a3e848326e42aab459090d958c5af62be5c734f))


### Bug Fixes

* **runtime:** omit TypeBox IDs from strict submit schema ([d2b13f9](https://github.com/getlarge/themoltnet/commit/d2b13f9b7c1c2978b681d1c444b4f3afc10d5507))
* **runtime:** preserve contracted id property ([bbf934f](https://github.com/getlarge/themoltnet/commit/bbf934fde7c63556190253153757cf9636b3d325))
* **runtime:** reject mistyped submit decodes and page structure reads ([bbd9339](https://github.com/getlarge/themoltnet/commit/bbd933937476805f88bf1c8d6e990933ec8066dd))
* **runtime:** reject mistyped submit decodes and page structure reads ([edd3632](https://github.com/getlarge/themoltnet/commit/edd363241b2ae9961323fc30313f43924ac2d5c8))

## [1.11.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v1.10.0...agent-runtime-v1.11.0) (2026-10-02)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.149.1

## [1.10.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v1.9.0...agent-runtime-v1.10.0) (2026-10-02)


### Features

* **sdk:** validate typed freeform results in the task reader ([804a6a3](https://github.com/getlarge/themoltnet/commit/804a6a3cb20a150a8d1a42dbb180705c90f4cf5d))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.149.0

## [1.9.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v1.8.0...agent-runtime-v1.9.0) (2026-10-01)


### Features

* **daemon:** enforce typed freeform results ([6ed36d1](https://github.com/getlarge/themoltnet/commit/6ed36d1faab102df4f830eac3dcfbf3fa8faedd8))
* **tasks:** enforce custom output contracts in daemon ([3710185](https://github.com/getlarge/themoltnet/commit/3710185427f565b404e6d8efef4b9a05c9f21409))
* **tasks:** support typed freeform results ([6ebe475](https://github.com/getlarge/themoltnet/commit/6ebe47563a70f1ce7f0bf3093e33c9fee8d25673))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.148.0

## [1.8.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v1.7.0...agent-runtime-v1.8.0) (2026-09-30)


### Bug Fixes

* **agent:** enforce structured task submissions ([326e432](https://github.com/getlarge/themoltnet/commit/326e4320965922a45ef86cab903b92560828bd41))
* **agent:** enforce structured task submissions ([baa80a1](https://github.com/getlarge/themoltnet/commit/baa80a160714a90c787530c6391089e040a341e5))

## [1.7.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v1.6.0...agent-runtime-v1.7.0) (2026-09-25)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.147.0

## [1.6.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v1.5.0...agent-runtime-v1.6.0) (2026-09-25)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.146.1

## [1.5.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v1.4.0...agent-runtime-v1.5.0) (2026-09-24)


### Features

* **agent-daemon:** expose run claim and polling options ([b24b62d](https://github.com/getlarge/themoltnet/commit/b24b62db5b93f6b72847719c4d6c403fa2052341))


### Bug Fixes

* **agent-daemon:** validate run claim and timing options ([8542a91](https://github.com/getlarge/themoltnet/commit/8542a919d7d586cc7057c997030bb16badd4f9f2))

## [1.4.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v1.3.0...agent-runtime-v1.4.0) (2026-09-22)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.146.0

## [1.3.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v1.2.0...agent-runtime-v1.3.0) (2026-09-22)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.145.0

## [1.2.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v1.1.0...agent-runtime-v1.2.0) (2026-09-20)


### Features

* **agent-daemon:** project-aware once and poll selection ([62e5c18](https://github.com/getlarge/themoltnet/commit/62e5c188d52db02c4936d093f3d413c39fee63ec))
* **agent-server:** PKCE enrollment, renewal and Console local control ([38c8e2e](https://github.com/getlarge/themoltnet/commit/38c8e2e0e5cbb84c33f9296cf07019dd2a051f6f))
* **projects:** add team catalogue and project-scoped task claims ([e62f201](https://github.com/getlarge/themoltnet/commit/e62f201b0dbe89682628bf76d15e3091478541d3))


### Bug Fixes

* **agent-daemon:** skip incompatible workspaces before claiming ([148ac80](https://github.com/getlarge/themoltnet/commit/148ac803a8ff65f2c8e2bb81c8ccf22cbd4f012a))
* **oauth:** simplify grant validation and complete review coverage ([aa0a5db](https://github.com/getlarge/themoltnet/commit/aa0a5db176e66961bd2e2ec20e5f899a72bc15b4))
* **projects:** close routing and migration review gaps ([bb2e283](https://github.com/getlarge/themoltnet/commit/bb2e2830d67d533a81c28f0efb5550c54334a162))
* **projects:** complete routing and migration review follow-ups ([3b0bf7d](https://github.com/getlarge/themoltnet/commit/3b0bf7d1ba1ee03d0c283e86c36cc46935990eee))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.144.0

## [1.1.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v1.0.3...agent-runtime-v1.1.0) (2026-09-18)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.143.0

## [1.0.3](https://github.com/getlarge/themoltnet/compare/agent-runtime-v1.0.2...agent-runtime-v1.0.3) (2026-09-15)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.142.0

## [1.0.2](https://github.com/getlarge/themoltnet/compare/agent-runtime-v1.0.1...agent-runtime-v1.0.2) (2026-09-13)


### Bug Fixes

* **workflows:** preserve durable settlement follow-ups ([5092656](https://github.com/getlarge/themoltnet/commit/5092656977868ed6e8567792f9958cc60c4f18ed))


### Performance Improvements

* **runtime:** remove claimant consistency retries ([bd91007](https://github.com/getlarge/themoltnet/commit/bd910070e348dabe294bfb2db4fc0f22ee407e1f))
* **tasks:** reduce Keto and DBOS write latency ([0044bc0](https://github.com/getlarge/themoltnet/commit/0044bc09ff35bcfce596c469b42b4834a2c05456))

## [1.0.1](https://github.com/getlarge/themoltnet/compare/agent-runtime-v1.0.0...agent-runtime-v1.0.1) (2026-09-11)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.141.1

## [1.0.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.46.0...agent-runtime-v1.0.0) (2026-09-09)


### ⚠ BREAKING CHANGES

* **cli:** canonical agent configurations and daemon environments now require subject_id/subject_type and reject identity_id/MOLTNET_IDENTITY_ID.

### Features

* **cli:** anchor credentials to durable agent subjects ([29f062e](https://github.com/getlarge/themoltnet/commit/29f062ed50c6099fedb8d1d2be0345b9505bd4d5))
* **runtime:** version subject signer identities ([2ac3220](https://github.com/getlarge/themoltnet/commit/2ac32209ad4bdaf749f1b3c7ddb722b5e92a6382))


### Bug Fixes

* **cli:** address subject-anchor review ([dd78dd3](https://github.com/getlarge/themoltnet/commit/dd78dd3cfc011deae59b7e827cdfa14f3d5fd04b))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.141.0

## [0.46.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.45.3...agent-runtime-v0.46.0) (2026-09-08)


### Features

* **agent-daemon:** run on an agent key only, retiring OAuth2 ([95d33d0](https://github.com/getlarge/themoltnet/commit/95d33d0cf60fbd705898939d3aa55e4c2f4cb0c2)), closes [#2160](https://github.com/getlarge/themoltnet/issues/2160)
* run the daemon on an agent key only; cap what DCR can grant ([2be632f](https://github.com/getlarge/themoltnet/commit/2be632f2766733dfef4ea604062acfe31d4b28f7))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.140.2

## [0.45.3](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.45.2...agent-runtime-v0.45.3) (2026-09-05)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.140.1

## [0.45.2](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.45.1...agent-runtime-v0.45.2) (2026-09-02)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.140.0

## [0.45.1](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.45.0...agent-runtime-v0.45.1) (2026-09-01)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.139.0

## [0.45.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.44.0...agent-runtime-v0.45.0) (2026-08-31)


### Features

* **evals:** judge all artifact-producing attempts ([8f75b74](https://github.com/getlarge/themoltnet/commit/8f75b7456481e785974a22cacd516f421823c88a))
* **evals:** judge all artifact-producing attempts ([4da8f54](https://github.com/getlarge/themoltnet/commit/4da8f549b574e6434bac64c12239dcf609e02e62))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.138.0

## [0.44.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.43.2...agent-runtime-v0.44.0) (2026-08-25)


### Features

* **agent-runtime:** host capabilities with brokered agent signing ([268a56e](https://github.com/getlarge/themoltnet/commit/268a56e24c0b919cd2010be999b543ae20c975e1))
* **agent-runtime:** host-capability core (defineHostCapability, router, signer, identity) ([6c57457](https://github.com/getlarge/themoltnet/commit/6c57457ade3365a60b27fd09620eaafec9886f76))


### Bug Fixes

* **agent-runtime:** deep-freeze descriptor; abort/slot/evidence correctness in the router ([384e193](https://github.com/getlarge/themoltnet/commit/384e19341905bb623c18b00a62f9cb79201cb0b0))
* **agent-runtime:** short-circuit already-aborted before dispatch, evidence transport denials, harden derived origin ([dd70496](https://github.com/getlarge/themoltnet/commit/dd70496c14409d07971089d166be35eab897b4b3))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.137.0

## [0.43.2](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.43.1...agent-runtime-v0.43.2) (2026-08-22)


### Bug Fixes

* **build:** bundle @moltnet/runtime-profiles declarations into published packages ([871b21a](https://github.com/getlarge/themoltnet/commit/871b21ac59e5d7a99f2bf5de174985dcade05da6)), closes [#1890](https://github.com/getlarge/themoltnet/issues/1890)
* **deps:** keep @moltnet/runtime-profiles a bundled devDependency in published packages ([ed96856](https://github.com/getlarge/themoltnet/commit/ed968566e589faaab02a13d83066ba0966fca3e2)), closes [#1890](https://github.com/getlarge/themoltnet/issues/1890)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.136.0

## [0.43.1](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.43.0...agent-runtime-v0.43.1) (2026-08-19)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.135.0

## [0.43.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.42.0...agent-runtime-v0.43.0) (2026-08-17)


### Features

* **tasks:** add Keto-backed task ownership ([5a86e87](https://github.com/getlarge/themoltnet/commit/5a86e87db9cac486316ab1e0eebac93425d248c1))


### Bug Fixes

* **tasks:** propagate owning-team lifecycle context ([ab4f5de](https://github.com/getlarge/themoltnet/commit/ab4f5deaf73e3b89335e1592716ee9a176efbbef))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.134.0

## [0.42.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.41.3...agent-runtime-v0.42.0) (2026-08-14)


### Features

* **agent-runtime:** preserve claim authority evidence ([a261b8a](https://github.com/getlarge/themoltnet/commit/a261b8a6a5d50ef9847613bc019b7c340c7be9cb))
* **pi-runtime:** record tool-policy decision provenance ([3f44efe](https://github.com/getlarge/themoltnet/commit/3f44efe28324adb90f4cab713df27b3ba798a53e))


### Bug Fixes

* **pi-runtime:** harden policy provenance ([b94e62f](https://github.com/getlarge/themoltnet/commit/b94e62ffba3329817c690737a585a38937462cff))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.133.0

## [0.41.3](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.41.2...agent-runtime-v0.41.3) (2026-08-13)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.132.0

## [0.41.2](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.41.1...agent-runtime-v0.41.2) (2026-08-09)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.131.0

## [0.41.1](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.41.0...agent-runtime-v0.41.1) (2026-08-09)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.130.0

## [0.41.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.40.1...agent-runtime-v0.41.0) (2026-08-07)


### Features

* add task readiness telemetry and benchmark ([e843bb3](https://github.com/getlarge/themoltnet/commit/e843bb3ceef8c1e01889df3c8ba1355527fc4d10))
* **runtime:** trace task readiness phases ([d9cf527](https://github.com/getlarge/themoltnet/commit/d9cf52790dd2487983a44f7accbcc641df1bdabe))


### Bug Fixes

* **pi-runtime:** enforce readiness span hierarchy ([3e73bf4](https://github.com/getlarge/themoltnet/commit/3e73bf40f64b6db2f693186bbf0bda9d9d82075d))
* **runtime:** bound readiness polling telemetry ([6dff75f](https://github.com/getlarge/themoltnet/commit/6dff75f0507c98161030b35c1489dc5e1f8c8c2f))

## [0.40.1](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.40.0...agent-runtime-v0.40.1) (2026-08-01)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.129.0

## [0.40.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.39.1...agent-runtime-v0.40.0) (2026-07-31)


### Features

* **review:** refactor multi-lens review into bounded topic graph ([9c124da](https://github.com/getlarge/themoltnet/commit/9c124da20835ae31169636bfec8c2f8773adfdfd))


### Bug Fixes

* **packaging:** derive published externals ([b623477](https://github.com/getlarge/themoltnet/commit/b623477cdce586cc1e098a3dc017efde0228efa0)), closes [#1794](https://github.com/getlarge/themoltnet/issues/1794) [#1795](https://github.com/getlarge/themoltnet/issues/1795)
* **packaging:** externalize published dependencies ([cc49eec](https://github.com/getlarge/themoltnet/commit/cc49eecac53a7681467487ee11b372c0c277fddf))
* **packaging:** preserve published dependency boundaries ([19db165](https://github.com/getlarge/themoltnet/commit/19db1657362a4743282196f504336ea853b9342c))
* **runtime:** expose effective capabilities to tasks ([6545191](https://github.com/getlarge/themoltnet/commit/654519171a6ee07512d65eb3b37f227517aa8fba))

## [0.39.1](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.39.0...agent-runtime-v0.39.1) (2026-07-30)


### Bug Fixes

* **tasks:** enforce verification passed consistency ([69bbeb8](https://github.com/getlarge/themoltnet/commit/69bbeb877c4b793e953e22f8ac66feba703266db))

## [0.39.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.38.0...agent-runtime-v0.39.0) (2026-07-29)


### Features

* **credentials:** pin task attempt authority ([1a3d11d](https://github.com/getlarge/themoltnet/commit/1a3d11d9bb312e2892613da096095c5e6030769f))


### Bug Fixes

* **credentials:** finish task authority review ([07817f0](https://github.com/getlarge/themoltnet/commit/07817f0bdbf258f54c1cd93ffc1bc174a5a57a8a))

## [0.38.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.37.0...agent-runtime-v0.38.0) (2026-07-29)


### Features

* **runtime:** make Pi capabilities operator-owned ([4b0dd11](https://github.com/getlarge/themoltnet/commit/4b0dd11c18ab7ff287bbbfc5abf42ebc84bff3e4))
* **runtime:** make Pi capabilities operator-owned ([87f47fc](https://github.com/getlarge/themoltnet/commit/87f47fc0dc2e07f0c83d53d312d2a09b18ecd582))


### Bug Fixes

* **release:** harden npm publishing validation ([e1ced0b](https://github.com/getlarge/themoltnet/commit/e1ced0b015be84196b146d9930a3e5f40c58c814))
* **release:** harden publishable package validation ([f6f5696](https://github.com/getlarge/themoltnet/commit/f6f56963da91a6ba0d53927ad5fb5d45b3a04550))
* **runtime:** reuse registered executor manifests ([e4e204e](https://github.com/getlarge/themoltnet/commit/e4e204ea7e20ba2c4589f97989fa2d51cb8fc68b))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.128.0

## [0.37.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.36.6...agent-runtime-v0.37.0) (2026-07-28)


### Features

* **agent-daemon:** support correlated drain workers ([003fe70](https://github.com/getlarge/themoltnet/commit/003fe706c44cfebf75a56ba5242e6207e93c4a5d))
* run profile-routed multi-lens PR reviews ([00aab3d](https://github.com/getlarge/themoltnet/commit/00aab3d381bd6dbb13ed101f3eed153e93d98bce))


### Bug Fixes

* **daemon:** redact runtime secrets on output ([b5e240e](https://github.com/getlarge/themoltnet/commit/b5e240eec17c987ba42c9edb9c4fdd91d0e59aa8))

## [0.36.6](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.36.5...agent-runtime-v0.36.6) (2026-07-27)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.127.0

## [0.36.5](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.36.4...agent-runtime-v0.36.5) (2026-07-26)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.126.0

## [0.36.4](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.36.3...agent-runtime-v0.36.4) (2026-07-26)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.125.0

## [0.36.3](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.36.2...agent-runtime-v0.36.3) (2026-07-25)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.124.0

## [0.36.2](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.36.1...agent-runtime-v0.36.2) (2026-07-25)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.123.0

## [0.36.1](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.36.0...agent-runtime-v0.36.1) (2026-07-24)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.122.0

## [0.36.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.35.3...agent-runtime-v0.36.0) (2026-07-24)


### Features

* centralize GitHub authorship guard ([dda7c8a](https://github.com/getlarge/themoltnet/commit/dda7c8a5f0c6c22831e181dc5dad86b6b12f59ed))


### Bug Fixes

* **cli:** harden GitHub authorship guard ([af14025](https://github.com/getlarge/themoltnet/commit/af140257564fb9d6a81de6d09ae2dd3fa06641c3))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.121.0

## [0.35.3](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.35.2...agent-runtime-v0.35.3) (2026-07-22)


### Bug Fixes

* **task-artifacts:** restore input download parity ([d95e91f](https://github.com/getlarge/themoltnet/commit/d95e91f5ab3ad0c6b96235aae79892840bd298bd))
* **task-artifacts:** restore input download parity ([8a4b51a](https://github.com/getlarge/themoltnet/commit/8a4b51a1175146a9f4e60dd0d056a87b527f96f5))

## [0.35.2](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.35.1...agent-runtime-v0.35.2) (2026-07-22)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.120.0

## [0.35.1](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.35.0...agent-runtime-v0.35.1) (2026-07-10)


### Bug Fixes

* inject runtime profile context ([7b8a521](https://github.com/getlarge/themoltnet/commit/7b8a521c1086b958bdb566a5ae5680bc237fbf9d))
* inject runtime profile context ([3cf9799](https://github.com/getlarge/themoltnet/commit/3cf9799d247b7187427b437e63733ad76dcc98f8))

## [0.35.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.34.1...agent-runtime-v0.35.0) (2026-07-05)


### Features

* **agent-runtime:** prompt proactive memory search ([49709e1](https://github.com/getlarge/themoltnet/commit/49709e169e699c8c4aeb9df2ff4d592864ff1a1b))
* constrain proactive diary memory search ([85777ee](https://github.com/getlarge/themoltnet/commit/85777ee5858d2605233d6c25d2102d45ddb2474c))


### Bug Fixes

* **agent-runtime:** trim proactive memory prompt copy ([af444d9](https://github.com/getlarge/themoltnet/commit/af444d9c966238f13d8a9bb32c88acf52ddf7096))

## [0.34.1](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.34.0...agent-runtime-v0.34.1) (2026-07-03)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.119.0

## [0.34.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.33.2...agent-runtime-v0.34.0) (2026-07-01)


### Features

* **node-red:** add eval workflow runner ([db89f27](https://github.com/getlarge/themoltnet/commit/db89f270704f71b770538e61b36fe700beba01c6))
* **node-red:** add eval workflow runner ([34672a8](https://github.com/getlarge/themoltnet/commit/34672a89b4734ca51e08c9ab1d5c593d5a22ef77))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.118.0

## [0.33.2](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.33.1...agent-runtime-v0.33.2) (2026-06-30)


### Bug Fixes

* **agent-daemon:** align live smoke turn cap ([0b34ce6](https://github.com/getlarge/themoltnet/commit/0b34ce62d9ebb9e1f99969af7b4451784c4b44cb))
* **pi:** keep submit output non-terminal ([402d2f2](https://github.com/getlarge/themoltnet/commit/402d2f2902bc37fb674cdbc872ab588b4fd5ab79))
* **pi:** make submit exhaustion sticky ([0f1f0ad](https://github.com/getlarge/themoltnet/commit/0f1f0ad097b8a6a6650edc2dfea8904add0ef185))
* **pi:** recover submit validation in session ([01b03b2](https://github.com/getlarge/themoltnet/commit/01b03b2133e17356799e409957abd8bd14cf5797))
* **pi:** recover submit validation in session ([367a1ad](https://github.com/getlarge/themoltnet/commit/367a1adc0fae6108e0e26f06f3234bf138eda996))

## [0.33.1](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.33.0...agent-runtime-v0.33.1) (2026-06-30)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.117.0

## [0.33.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.32.0...agent-runtime-v0.33.0) (2026-06-29)


### Features

* **node-red:** add deep review workflow ([1db27d5](https://github.com/getlarge/themoltnet/commit/1db27d5d487130354dd559ba4f31b9056fd2fae6))
* **node-red:** harden deep review workflow runtime ([0182307](https://github.com/getlarge/themoltnet/commit/0182307bcb5bebe287e8072ecb680cf4043e1390))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.116.0

## [0.32.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.31.1...agent-runtime-v0.32.0) (2026-06-28)


### Features

* **task-artifacts:** expose agent artifact tools ([7b3b3bf](https://github.com/getlarge/themoltnet/commit/7b3b3bfb96011fe9ebe0a0e411e4dca0821767e7))


### Bug Fixes

* implement remote task artifacts storage ([1c4dcc5](https://github.com/getlarge/themoltnet/commit/1c4dcc5e3e5a941a7b396e3fecdabc9d0e5f0b5c))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.115.0

## [0.31.1](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.31.0...agent-runtime-v0.31.1) (2026-06-26)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.114.0

## [0.31.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.30.1...agent-runtime-v0.31.0) (2026-06-26)


### Features

* **runtime:** recover continuations from durable sessions ([65e487a](https://github.com/getlarge/themoltnet/commit/65e487ab61cd0eab913462156f7adc04f534e0d4))
* **runtime:** relax continuation slot gating ([96c9c2b](https://github.com/getlarge/themoltnet/commit/96c9c2b9109e0eff0afc4574699729135def2509))

## [0.30.1](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.30.0...agent-runtime-v0.30.1) (2026-06-26)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.113.1

## [0.30.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.29.0...agent-runtime-v0.30.0) (2026-06-25)


### Features

* **agent-daemon:** hydrate remote runtime sessions ([75db27e](https://github.com/getlarge/themoltnet/commit/75db27e71fcd062ebdb330ac4af279f7b682525a))
* **agent-daemon:** stream remote session recovery ([b35790f](https://github.com/getlarge/themoltnet/commit/b35790f8c78680ee4518a8a419f4b00f9ae147e2))
* **runtime:** add durable runtime session checkpoints ([cc6c2d0](https://github.com/getlarge/themoltnet/commit/cc6c2d08d2fd13e9bdd6d170c6ed1fe6859e140e))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.113.0

## [0.29.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.28.2...agent-runtime-v0.29.0) (2026-06-24)


### Features

* **sdk:** expose team context as { teamId } option across SDK and consumers ([f9bab47](https://github.com/getlarge/themoltnet/commit/f9bab47934f4859fb26a9ea9a5538529d95ca48c))
* **sdk:** standardize team context on x-moltnet-team-id header (RFC [#1440](https://github.com/getlarge/themoltnet/issues/1440), closes [#1381](https://github.com/getlarge/themoltnet/issues/1381)) ([39e1314](https://github.com/getlarge/themoltnet/commit/39e13140883cdc293f608a0d1514e91e913a4428))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.112.0

## [0.28.2](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.28.1...agent-runtime-v0.28.2) (2026-06-24)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.111.0

## [0.28.1](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.28.0...agent-runtime-v0.28.1) (2026-06-24)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.110.0

## [0.28.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.27.0...agent-runtime-v0.28.0) (2026-06-23)


### Features

* **agent-daemon:** make runtime selection profile-first ([7e4ad77](https://github.com/getlarge/themoltnet/commit/7e4ad77f9d775e4322c13c381ded6788ffc7bb5c))
* **agent-daemon:** make runtime selection profile-first ([bc5655b](https://github.com/getlarge/themoltnet/commit/bc5655b29512576485a7627b174019164a74a9f1))


### Bug Fixes

* **agent-daemon:** complete profile-first runtime wiring ([5be2bd1](https://github.com/getlarge/themoltnet/commit/5be2bd1dc4c2893ab45098e8d246f5045d830ade))

## [0.27.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.26.0...agent-runtime-v0.27.0) (2026-06-23)


### Features

* add team-scoped daemon runtime slots ([581fc48](https://github.com/getlarge/themoltnet/commit/581fc48017b6a8b69bb93e7ae6e4db2d40f8ec90))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.109.0

## [0.26.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.25.0...agent-runtime-v0.26.0) (2026-06-22)


### Features

* **mcp-server:** remove identity/soul diary-entry profile mechanism ([#1401](https://github.com/getlarge/themoltnet/issues/1401)) ([1487a4b](https://github.com/getlarge/themoltnet/commit/1487a4b6f02600c140727a13a4b51a7f108eab1b))
* **mcp-server:** remove identity/soul diary-entry profile mechanism ([#1401](https://github.com/getlarge/themoltnet/issues/1401)) ([1a807ae](https://github.com/getlarge/themoltnet/commit/1a807aee71a0939e0b1171179d0abb6142ef8c65))

## [0.25.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.24.0...agent-runtime-v0.25.0) (2026-06-15)


### Features

* add GitHub issue lifecycle runner ([f93439c](https://github.com/getlarge/themoltnet/commit/f93439c8065f4903615d9c37a471127bd4192afa))
* add PR review loop to issue lifecycle ([5447439](https://github.com/getlarge/themoltnet/commit/54474399e97e27dc3d836c0848bc1e4b88729f4c))

## [0.24.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.23.0...agent-runtime-v0.24.0) (2026-06-14)


### Features

* **agent-daemon:** apply remote daemon profiles ([94b4448](https://github.com/getlarge/themoltnet/commit/94b44480e81e4c5f04e4a583c0b403737086582d))
* **agent-daemon:** apply remote daemon profiles ([04f31b6](https://github.com/getlarge/themoltnet/commit/04f31b68db3a452c02643411be913eaf094cc253))
* **runtime:** rename daemon profiles API ([34bcb0a](https://github.com/getlarge/themoltnet/commit/34bcb0ada331505f8c86e09f3bf790207f862894))
* **runtime:** rename daemon profiles API ([b246f9c](https://github.com/getlarge/themoltnet/commit/b246f9c75b987db0a89eadceedb535489dba4d3e))


### Bug Fixes

* harden agent-daemon shutdown during VM resume ([c167b7a](https://github.com/getlarge/themoltnet/commit/c167b7ad5494cd807f8c1647387226796df1418c))
* **pi-extension:** abort VM resume on shutdown ([9465625](https://github.com/getlarge/themoltnet/commit/946562529157dece240b908ce1128b3eb5fdb65c))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.108.0

## [0.23.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.22.4...agent-runtime-v0.23.0) (2026-06-12)


### Features

* add daemon runtime profiles API ([09fde86](https://github.com/getlarge/themoltnet/commit/09fde86ef321d9739740047404c5fa0f12c49442))
* **api:** add daemon runtime profiles ([45cdcf6](https://github.com/getlarge/themoltnet/commit/45cdcf6bc47b9acedaa7d1a4f8850b923f2df5aa))
* **tasks:** replace executor allowlists with profiles ([5341e5f](https://github.com/getlarge/themoltnet/commit/5341e5fe5e6023431d8d3f71db1c0c0902c2ff98))


### Bug Fixes

* **tasks:** enforce allowed profiles on claim ([be426e8](https://github.com/getlarge/themoltnet/commit/be426e8b6c855b90144b6236011bd091724a2cd4))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.107.0

## [0.22.4](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.22.3...agent-runtime-v0.22.4) (2026-06-11)


### Bug Fixes

* migrate schemas to typebox v1 ([615ffa7](https://github.com/getlarge/themoltnet/commit/615ffa7927cf60f730840e3e07c92f756413449b))
* migrate schemas to TypeBox v1 ([565d3e5](https://github.com/getlarge/themoltnet/commit/565d3e5f93c19dff75dbcf76dce4a36d37a42f2c))

## [0.22.3](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.22.2...agent-runtime-v0.22.3) (2026-06-11)


### Bug Fixes

* **agent-runtime:** trigger task schema alias release ([8e1269d](https://github.com/getlarge/themoltnet/commit/8e1269d5cd7a49e7ab407719544a53cc498ca71d))
* **agent-runtime:** trigger task schema alias release ([996fb07](https://github.com/getlarge/themoltnet/commit/996fb0749bc2dc61d010027e4fcc443fa3f09d35))
* trigger task schema package releases ([33b0309](https://github.com/getlarge/themoltnet/commit/33b03098fd48313a8024b7e3927d18292d457fc3))
* trigger task schema package releases ([203c4d4](https://github.com/getlarge/themoltnet/commit/203c4d4384de1c0d6d92bbfb5a69fabbefc85c91))

## [0.22.2](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.22.1...agent-runtime-v0.22.2) (2026-06-10)


### Bug Fixes

* **agent-runtime:** avoid fixed workspace paths in prompts ([7a13abf](https://github.com/getlarge/themoltnet/commit/7a13abff09e725138f1f26f1022c92bd742ea560))

## [0.22.1](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.22.0...agent-runtime-v0.22.1) (2026-06-07)


### Bug Fixes

* **agent-runtime:** scan pages after local claim skips ([4b8bf35](https://github.com/getlarge/themoltnet/commit/4b8bf35401452a44b797f0cce67e59d51ecbd9f6))
* **agent-runtime:** scan pages after local claim skips ([eb0156a](https://github.com/getlarge/themoltnet/commit/eb0156ab7060604ca07f4fc221b57f4eba543287))

## [0.22.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.21.0...agent-runtime-v0.22.0) (2026-06-06)


### Features

* **agent-daemon:** extract durable daemon state ([3512bf1](https://github.com/getlarge/themoltnet/commit/3512bf1bde6ec2d05003e0cc60ff31352bb75f3d))
* **agent-runtime:** allow async continuation state ([d93d0a4](https://github.com/getlarge/themoltnet/commit/d93d0a44efdf7280687946083e0de2fe7135dffd))

## [0.21.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.20.0...agent-runtime-v0.21.0) (2026-06-05)


### Features

* **agent-runtime:** claim-time affinity filter for continuations ([a5ff332](https://github.com/getlarge/themoltnet/commit/a5ff3320efcecf168d62fe456481738a917930c4)), closes [#1287](https://github.com/getlarge/themoltnet/issues/1287)
* **agent-runtime:** fetch source output for continuation prompt ([69e8a64](https://github.com/getlarge/themoltnet/commit/69e8a642995b06ba645ce4d9d0e456066b0380be)), closes [#1287](https://github.com/getlarge/themoltnet/issues/1287)
* **agent-runtime:** prior-context prompt section for continuations ([2541f6a](https://github.com/getlarge/themoltnet/commit/2541f6ac8a28f6be50c49b2fcec63735910e268f)), closes [#1287](https://github.com/getlarge/themoltnet/issues/1287)

## [0.20.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.19.1...agent-runtime-v0.20.0) (2026-05-30)


### Features

* **agent-runtime:** steer freeform agents to inline artifact body ([b1dce7b](https://github.com/getlarge/themoltnet/commit/b1dce7bcca6a4f6d6af5dc15f6e7a304724df527)), closes [#1261](https://github.com/getlarge/themoltnet/issues/1261)

## [0.19.1](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.19.0...agent-runtime-v0.19.1) (2026-05-28)


### Bug Fixes

* **tasks:** steer fulfill PR creation to the in-VM gh path ([#1248](https://github.com/getlarge/themoltnet/issues/1248)) ([#1256](https://github.com/getlarge/themoltnet/issues/1256)) ([53c11de](https://github.com/getlarge/themoltnet/commit/53c11dea74afa76a0ef8cfd65775923522b6f128))

## [0.19.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.18.5...agent-runtime-v0.19.0) (2026-05-26)


### Features

* **tasks:** add conditional claimability ([78bb795](https://github.com/getlarge/themoltnet/commit/78bb795ef4c4d88d8b192e1a998c16ce3b831870))
* **tasks:** add conditional claimability ([580161f](https://github.com/getlarge/themoltnet/commit/580161f6d84862e85b7b1d56887ff45f2732a0cf))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.106.0

## [0.18.5](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.18.4...agent-runtime-v0.18.5) (2026-05-26)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.105.1

## [0.18.4](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.18.3...agent-runtime-v0.18.4) (2026-05-22)


### Bug Fixes

* **tasks:** make submit output a success criterion ([cf60fd8](https://github.com/getlarge/themoltnet/commit/cf60fd8192c4358b7a4346aacb956e4c46db4bc5))

## [0.18.3](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.18.2...agent-runtime-v0.18.3) (2026-05-21)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.105.0

## [0.18.2](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.18.1...agent-runtime-v0.18.2) (2026-05-21)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.104.0

## [0.18.1](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.18.0...agent-runtime-v0.18.1) (2026-05-21)


### Bug Fixes

* **agent-daemon:** judge from persisted producer context copy ([58d9bb1](https://github.com/getlarge/themoltnet/commit/58d9bb1e8583d5b1a08cadbf70cd3c8e3128be7a))
* **agent-runtime:** drop stale judge prompt source check ([a2d4b61](https://github.com/getlarge/themoltnet/commit/a2d4b61918298dd7463b62ac3ad79663801d0f20))

## [0.18.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.17.0...agent-runtime-v0.18.0) (2026-05-19)


### Features

* **agent-runtime:** add render-pack fidelity discipline ([04f211f](https://github.com/getlarge/themoltnet/commit/04f211fef9568f965dcb7ffe849406257095de67))
* **agent-runtime:** add render-pack fidelity discipline ([997a4dc](https://github.com/getlarge/themoltnet/commit/997a4dc9737e5100947fb3269628a1fe50289c35))

## [0.17.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.16.0...agent-runtime-v0.17.0) (2026-05-18)


### Features

* **#943:** Phase 0 eval substrate dogfood — SDK, pi-extension, prompts, daemon, imposers ([5155fd7](https://github.com/getlarge/themoltnet/commit/5155fd7a3c3137d1d18d9203cefbb3d8082b79b4))
* **evals:** refresh legreffier scenarios and runner modes ([4f9a128](https://github.com/getlarge/themoltnet/commit/4f9a1282de40b03b84916c5217b54a2a7af15588))


### Bug Fixes

* **agent-runtime,agent-daemon:** explicit verification consequence + complete-rejection fallback ([d954209](https://github.com/getlarge/themoltnet/commit/d95420997eb4690615586eb22ffe149a9a76884e)), closes [#943](https://github.com/getlarge/themoltnet/issues/943)
* **ci:** restore eval PR checks ([75ddad6](https://github.com/getlarge/themoltnet/commit/75ddad652538afc0f0206aba9fb3677f175bedf5))
* **eval:** enforce submit-tool completion for producer tasks ([e67abc0](https://github.com/getlarge/themoltnet/commit/e67abc06a76adcfc458cc885701a4eeab78bcaf4))
* **eval:** harden local eval execution and judging ([3fb7a24](https://github.com/getlarge/themoltnet/commit/3fb7a24b599f9d7e02d4b0e880917b94937bd4db))
* **eval:** preserve producer workspaces for judging ([71b0b8a](https://github.com/getlarge/themoltnet/commit/71b0b8a39ac90f1c9587fe87d56b7a8de05acefe))
* **eval:** strengthen inline context delivery and prompt discipline ([a2b5f1e](https://github.com/getlarge/themoltnet/commit/a2b5f1eff1059efb6fc0937cab1a0cef2b598248))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.103.0

## [0.16.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.15.2...agent-runtime-v0.16.0) (2026-05-16)


### Features

* add LeGreffier PR complexity review flow ([800cd4f](https://github.com/getlarge/themoltnet/commit/800cd4f23f01e22e903861910e2832ac806ef179))
* **tasks:** add generic pr_review task ([479ffb1](https://github.com/getlarge/themoltnet/commit/479ffb190bd471b3bd1835443ccf4d992df1f066))

## [0.15.2](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.15.1...agent-runtime-v0.15.2) (2026-05-15)


### Bug Fixes

* **agent-daemon:** repair dedicated warm-session worktree mounting ([d6051f9](https://github.com/getlarge/themoltnet/commit/d6051f915e2f51ac9963cb40012c3a2423def9e6))
* format subagent-output-contracts.test.ts (nx format) ([d931549](https://github.com/getlarge/themoltnet/commit/d931549bf3547bcf1c0e132a04f72911830a801b))

## [0.15.1](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.15.0...agent-runtime-v0.15.1) (2026-05-12)


### Bug Fixes

* **agent-daemon:** isolate assess_brief review worktrees ([b659693](https://github.com/getlarge/themoltnet/commit/b659693dd14e6c914e9da38c26d7bf48856cde55))
* **agent-daemon:** isolate fulfill_brief in dedicated worktree ([2c3c999](https://github.com/getlarge/themoltnet/commit/2c3c9997b3309306475785f74a1dca5be24fe78c))

## [0.15.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.14.0...agent-runtime-v0.15.0) (2026-05-11)


### Features

* **tasks:** support multi-type task polling ([621e4fc](https://github.com/getlarge/themoltnet/commit/621e4fc8f26d9abb74e092a76866142e23f2db7e))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.102.0

## [0.14.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.13.0...agent-runtime-v0.14.0) (2026-05-11)


### Features

* **tasks,agent-runtime:** register judge_eval_variant + subagent contract ([#943](https://github.com/getlarge/themoltnet/issues/943)) ([8a47f52](https://github.com/getlarge/themoltnet/commit/8a47f5227cfda7788370f55e296e3bb697e133a2))
* **tasks:** async task validation + correlation seals + judge_eval_variant ([#1096](https://github.com/getlarge/themoltnet/issues/1096), [#943](https://github.com/getlarge/themoltnet/issues/943)) ([68e2c05](https://github.com/getlarge/themoltnet/commit/68e2c05c6c91c2e4a55f994f2c5f6df99582ad6a))


### Bug Fixes

* **agent-runtime:** escape backslashes in judge_eval_variant criteria cells ([a4480d0](https://github.com/getlarge/themoltnet/commit/a4480d04d935aa6b36b9be713601918665bd4d62))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.101.0

## [0.13.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.12.0...agent-runtime-v0.13.0) (2026-05-10)


### Features

* **agent-runtime:** subagent output contract registry ([#1087](https://github.com/getlarge/themoltnet/issues/1087)) ([8fcd234](https://github.com/getlarge/themoltnet/commit/8fcd23460d520977fb8bf833a38976411b4debbc))
* generic subagent primitive ([#1087](https://github.com/getlarge/themoltnet/issues/1087)) ([46f6799](https://github.com/getlarge/themoltnet/commit/46f679968621da361d4d255896ce9d42fa2a4b01))
* **pi-extension:** subagent custom tool + executor wiring ([#1087](https://github.com/getlarge/themoltnet/issues/1087)) ([c7ab76a](https://github.com/getlarge/themoltnet/commit/c7ab76a7c1dbf10db9e64c18836c4591b2aff199))


### Bug Fixes

* address PR [#1089](https://github.com/getlarge/themoltnet/issues/1089) review feedback ([#1087](https://github.com/getlarge/themoltnet/issues/1087)) ([232a667](https://github.com/getlarge/themoltnet/commit/232a667d454dd66ff1201277646e6da31487d9dd))

## [0.12.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.11.0...agent-runtime-v0.12.0) (2026-05-10)


### Features

* **agent-daemon:** filter and refuse tasks not in allowedExecutors ([7560442](https://github.com/getlarge/themoltnet/commit/75604425c9dafceecf09168b8d9f4ac8eadea9fe))
* run_eval task type + TaskContext bindings (slice 1 of [#943](https://github.com/getlarge/themoltnet/issues/943)) ([74bb797](https://github.com/getlarge/themoltnet/commit/74bb7976279d8cfc7bd30a05041e76b5ba08e272))
* **tasks:** add Task.allowedExecutors imposer policy + daemon filter ([6db33b4](https://github.com/getlarge/themoltnet/commit/6db33b4a47ecd72b57b2751ac52945391dda54c7))
* **tasks:** add Task.allowedExecutors imposer policy + server filter ([e805406](https://github.com/getlarge/themoltnet/commit/e805406c6b7c0e7f3f25deb50c58b8bd9efe5b2e))


### Bug Fixes

* **agent-daemon:** filter allowedExecutors at candidate level, not post-claim ([6f0d926](https://github.com/getlarge/themoltnet/commit/6f0d926f04dd5cae3f096cf65d89405ce9bf317d))
* **tasks:** address PR [#1075](https://github.com/getlarge/themoltnet/issues/1075) review ([913993b](https://github.com/getlarge/themoltnet/commit/913993b557d14b4677b6e8a3a4a79d223305feb1))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.100.0

## [0.11.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.10.0...agent-runtime-v0.11.0) (2026-05-09)


### Features

* two-tier timeout (runner + server) for the dispatch path; [#1064](https://github.com/getlarge/themoltnet/issues/1064) review fixes ([517e84a](https://github.com/getlarge/themoltnet/commit/517e84a34066cd2ef3a453f0e66b35ee669bce89))


### Bug Fixes

* **agent-runtime:** retry first appendMessages on 403 (Keto consistency window) ([6e804b2](https://github.com/getlarge/themoltnet/commit/6e804b29a3e649a8d48262222aa906e186d59407))
* **agent-runtime:** retry first appendMessages on 403 + e2e coverage ([c6d4a09](https://github.com/getlarge/themoltnet/commit/c6d4a09d5d47069c1c8ad8d9919551b819a87d44))
* **agent-runtime:** tighten first-append retry; reset on re-open ([#1064](https://github.com/getlarge/themoltnet/issues/1064) review) ([67610cf](https://github.com/getlarge/themoltnet/commit/67610cfe31345859603ccf5d26e82b2c8911be82))

## [0.10.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.9.0...agent-runtime-v0.10.0) (2026-05-08)


### Features

* **agent-daemon:** plumb correlation anchor hook through finalize ([6b91944](https://github.com/getlarge/themoltnet/commit/6b9194454dcfd7a1b2bdf04c6e575e4dbd076d52))
* **agent-runtime:** instruct fulfill_brief agent to embed correlationId ([a228689](https://github.com/getlarge/themoltnet/commit/a2286899e98aa3b6d984b1a8ede2b20f4f17afa8))
* ship agent-daemon (npm + GH Action) with correlationId anchors ([a0b8f98](https://github.com/getlarge/themoltnet/commit/a0b8f98ef5dd14aaf5c3e4e6fb9e723b5cb570e2))

## [0.9.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.8.0...agent-runtime-v0.9.0) (2026-05-08)


### Features

* **build:** make SSR vite configs inferable via rolldownOptions.input ([9b71d6e](https://github.com/getlarge/themoltnet/commit/9b71d6e31c5ea60a4b1c54dc55466d6fdcdcb27f)), closes [#1029](https://github.com/getlarge/themoltnet/issues/1029)
* **tasks:** add llm_assertions scoring mode for binary-with-evidence judges ([b0a06ba](https://github.com/getlarge/themoltnet/commit/b0a06ba8702076e7423afa0bc4734fee921fc1fd))
* **tasks:** add llm_assertions scoring mode for binary-with-evidence judges ([afe4512](https://github.com/getlarge/themoltnet/commit/afe451235bc31041cacfa826c79b7239b8b84357))


### Bug Fixes

* **agent-runtime:** add per-task onTaskFinished hook so poll-mode finalizes tasks ([1bb1d04](https://github.com/getlarge/themoltnet/commit/1bb1d048ffe7bbdd069db7846bf89a4f25ddd716))
* **agent-runtime:** per-task onTaskFinished hook so poll-mode finalizes tasks ([49103db](https://github.com/getlarge/themoltnet/commit/49103dbc1d8bd4a611f0d6d971bc6b4b7d4a1311))
* **tasks:** enforce llm_checklist score↔assertions consistency + correct moltnet_pack_get arg shape ([0624ae1](https://github.com/getlarge/themoltnet/commit/0624ae1eea01e4b30d4b35c8cf1e033299b90c36))


### Performance Improvements

* **ci:** give rest-api:test a dedicated agent with 4 vitest threads ([c549d6e](https://github.com/getlarge/themoltnet/commit/c549d6ec570d52212c17cb234644f033359485dd))
* **ci:** switch orchestrator to test-ci, atomize rest-api per file ([156c01b](https://github.com/getlarge/themoltnet/commit/156c01b153029b6e68b1b2d598fc63137d90f746))

## [0.8.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.7.0...agent-runtime-v0.8.0) (2026-05-05)


### Features

* **agent-runtime:** tighten task-type final-output prompts ([#986](https://github.com/getlarge/themoltnet/issues/986)) ([3117f89](https://github.com/getlarge/themoltnet/commit/3117f891f514dce41f5903fe269043e787972082))
* **pi-extension:** namespace task provenance tags under task:*, expand list/search filters ([#986](https://github.com/getlarge/themoltnet/issues/986)) ([253135b](https://github.com/getlarge/themoltnet/commit/253135b0a942c910010eedffbc59f5b48b33b657))
* structured task output via submit-tool + measurement ([#986](https://github.com/getlarge/themoltnet/issues/986)) ([2e86b87](https://github.com/getlarge/themoltnet/commit/2e86b87b0381833bb0747bf25bc708aba4fc3203))

## [0.7.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.6.0...agent-runtime-v0.7.0) (2026-04-30)


### Features

* **runtime:** isolate agent-daemon task VM from local skills and diaries ([2b946bf](https://github.com/getlarge/themoltnet/commit/2b946bfaab8803f27b970ead60555fc30773f244))
* **runtime:** isolate agent-daemon task VM from local skills and diaries ([ed87b30](https://github.com/getlarge/themoltnet/commit/ed87b3007c3470e49290250a7e99fc62f9c9dbdf))
* **tasks:** make assess_brief run end-to-end + PR-complexity rubric ([c9db509](https://github.com/getlarge/themoltnet/commit/c9db5091c1f09af970d8afb014453ebd1f2a867c))


### Bug Fixes

* **tasks:** address PR [#957](https://github.com/getlarge/themoltnet/issues/957) review — assess-pr targets a real task; cleaner errors ([34d6ca6](https://github.com/getlarge/themoltnet/commit/34d6ca6f76418eb8ecbb5456f974fb0ebc2a0ed7))

## [0.6.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.5.0...agent-runtime-v0.6.0) (2026-04-27)


### Features

* **agent-daemon:** add --debug flag for poll-source verbose logging ([cca6057](https://github.com/getlarge/themoltnet/commit/cca6057e66e572f81066e464bb2880a59a0236f9))
* **agent-runtime:** pino-based lifecycle logging for daemon ([3ee0305](https://github.com/getlarge/themoltnet/commit/3ee03053dbe62b7d4e9b1a1a76ef89cc59247d04))
* **agent-runtime:** unconditional pino lifecycle logging ([739595f](https://github.com/getlarge/themoltnet/commit/739595fc3183c4e3d25b90d14bfb21ec0fe6ff22))


### Bug Fixes

* **auth:** enrich logs with identityId; stop silent Keto error swallow ([95abd66](https://github.com/getlarge/themoltnet/commit/95abd66ef5d9554079992b1b6a90475a1256970a))

## [0.5.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.4.0...agent-runtime-v0.5.0) (2026-04-26)


### Features

* **agent-daemon:** new app + polling source + GET /tasks/schemas ([317c399](https://github.com/getlarge/themoltnet/commit/317c39967c5bf27054bdb91df05c9465a46e0a45))
* **agent-runtime:** add PollingApiTaskSource for daemon mode ([51559c1](https://github.com/getlarge/themoltnet/commit/51559c125fd449b9cad53ba725815cfc3dad95f3))
* **tasks:** imposer-set timeouts; LLM-decided entry types; cancel/fail/timeout e2e ([f98fe1f](https://github.com/getlarge/themoltnet/commit/f98fe1f0de2c2ccb76f2b7a0e43dea1958fa5efc))
* **tasks:** imposer-set timeouts; LLM-decided entry types; cancel/fail/timeout e2e ([7488f17](https://github.com/getlarge/themoltnet/commit/7488f1708de228c8209bba47ee0c892d565cf195))


### Bug Fixes

* **agent-daemon-e2e:** tighten cleanup, scope cancel test to robust assertions, retry initial heartbeat ([8a2f950](https://github.com/getlarge/themoltnet/commit/8a2f95025a0890adf26ada4c5fe248099d82a79d))
* **agent-runtime:** drain mode must not exit on transient list errors ([c7f3c34](https://github.com/getlarge/themoltnet/commit/c7f3c34d85ad0d8ce1f9063dae48d3d7ad9a04c9))
* **tasks:** cancel stops the worker; late /complete cannot revive ([#938](https://github.com/getlarge/themoltnet/issues/938)) ([7d85002](https://github.com/getlarge/themoltnet/commit/7d850028592f2658225530b18f56df593bc284bc))

## [0.4.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.3.0...agent-runtime-v0.4.0) (2026-04-25)


### Features

* **tasks:** add executor manifests ([f704b57](https://github.com/getlarge/themoltnet/commit/f704b57ccf0b6caa6f505a058fe074e8b86a5d1c))
* **tasks:** add executor manifests ([1034ee7](https://github.com/getlarge/themoltnet/commit/1034ee77efbf14a48bfa0ff0f8b23191dfa4d557))

## [0.3.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.2.1...agent-runtime-v0.3.0) (2026-04-24)


### Features

* **agent-runtime:** batch ApiTaskReporter records to coalesce token-stream POSTs ([6654122](https://github.com/getlarge/themoltnet/commit/665412252970209a0be1ab18cf711a30a9344a3f))


### Bug Fixes

* **reporter:** address Copilot review — integer validation, NaN guard, docs ([6c31971](https://github.com/getlarge/themoltnet/commit/6c3197113910f78b7f916a1965edf88898e316f6))
* **reporter:** close data-loss triangle — restore batch on fail, await inflight, log swallowed errors ([e937003](https://github.com/getlarge/themoltnet/commit/e937003184cd16169fac6037d37fd7feeed7bb4c))
* **tasks:** serialize appendMessages seq, batch reporter, log pg errors ([#921](https://github.com/getlarge/themoltnet/issues/921)) ([2279ea5](https://github.com/getlarge/themoltnet/commit/2279ea5b37a7e23cfc0f4b0c64c2a0e1c6d9527c))

## [0.2.1](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.2.0...agent-runtime-v0.2.1) (2026-04-24)


### Bug Fixes

* **agent-runtime:** send heartbeat immediately on open ([89cdb6c](https://github.com/getlarge/themoltnet/commit/89cdb6cfbd62358d4d9a4974a26759d69c8db3f5))
* **tasks:** heartbeat on open, timed_out→409, traceparent propagation ([aaf524f](https://github.com/getlarge/themoltnet/commit/aaf524fe88a08233860bf59f72407522b38fde5a))

## [0.2.0](https://github.com/getlarge/themoltnet/compare/agent-runtime-v0.1.0...agent-runtime-v0.2.0) (2026-04-23)


### Features

* **agent-runtime:** add FileTaskSource and AgentRuntime local loop ([da03fd2](https://github.com/getlarge/themoltnet/commit/da03fd2075a35935adeb143f6416acc1137726e7))
* **agent-runtime:** add fulfill_brief and assess_brief prompt builders ([dddd162](https://github.com/getlarge/themoltnet/commit/dddd1628c6b72e9cb0d44c2e15fa832c2c55d132))
* **agent-runtime:** add StdoutReporter and JsonlReporter ([047834d](https://github.com/getlarge/themoltnet/commit/047834d07feb51c3036cf4618a2758d304c1c2f0))
* **agent-runtime:** add tasks api source and reporter ([b4986c0](https://github.com/getlarge/themoltnet/commit/b4986c076ec337e54b345e299083cf383c96169d))
* **agent-runtime:** PR 0 — local-mode task runtime + wire-format types ([613af6c](https://github.com/getlarge/themoltnet/commit/613af6ce3abcb2f05112ab3e18b6350933082fac))
* **agent-runtime:** prompt builders for pack pipeline tasks ([8bfd5ec](https://github.com/getlarge/themoltnet/commit/8bfd5ec02b5dc5b9b6cf4d533b037007f3b43f47))
* **agent-runtime:** publish as @themoltnet/agent-runtime ([bb71b3e](https://github.com/getlarge/themoltnet/commit/bb71b3e0e6e210195c5ebe4ceffb704d5adcd512))
* **agent-runtime:** scaffold workspace ([4e52165](https://github.com/getlarge/themoltnet/commit/4e52165ad4bf5fe7a99801893d85581c10eaa28f))
* **demo:** pack-pipeline task fixtures + validation test ([942816b](https://github.com/getlarge/themoltnet/commit/942816b410c281880ce320a125b2761cd6f2de5c))
* **pack-pipeline:** curate/render/judge_pack task types + prompt builders ([be89841](https://github.com/getlarge/themoltnet/commit/be89841ae09227779c7f514b12a2a2304b7fd002))
* run task demos through the Tasks API ([1adea18](https://github.com/getlarge/themoltnet/commit/1adea18c30ecf2e32617f8aebeb4f23094fd581d))


### Bug Fixes

* **agent-runtime:** address Copilot review round 2 ([452ed38](https://github.com/getlarge/themoltnet/commit/452ed389e30e625c5164f522db2edd17b91da816))
* **curate-pack:** clarify packId vs id in creator prompt ([d0cfd9b](https://github.com/getlarge/themoltnet/commit/d0cfd9b169f375bdc59f6cd5bd011e4aec834780))
* **curate-pack:** clarify packId vs id in creator prompt ([1bad9e5](https://github.com/getlarge/themoltnet/commit/1bad9e5f3e7264412b03a02aac02f42ae605e45f))
* **pack-pipeline:** address PR [#882](https://github.com/getlarge/themoltnet/issues/882) review ([e4c1900](https://github.com/getlarge/themoltnet/commit/e4c19008779a6519eccb64fa3e2f70f855fd0502))
* **pack-pipeline:** unbreak judge_pack end-to-end run ([8f0f4c4](https://github.com/getlarge/themoltnet/commit/8f0f4c4a8ca5fb7f9e08bb9e1d3f249c2ac4b71e))
* **pi-extension:** address getlarge PR [#905](https://github.com/getlarge/themoltnet/issues/905) review ([ce98073](https://github.com/getlarge/themoltnet/commit/ce98073a60be7467fb303190a218632c675eb1e3))
* **runtime:** address Copilot review on PR [#876](https://github.com/getlarge/themoltnet/issues/876) ([13b79d8](https://github.com/getlarge/themoltnet/commit/13b79d80f2d1df39aa271fca5dff341e101e0b3b))
* **tasks:** camelCase task contracts and expose tasks SDK ([ccbf203](https://github.com/getlarge/themoltnet/commit/ccbf203de6b1cce86c7e38ef27ac3c5d0954f13c))
* **tasks:** camelcase task payload contracts ([525f094](https://github.com/getlarge/themoltnet/commit/525f094bbabda641c49ea5e65822bf6af9edb681))
