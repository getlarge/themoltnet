# Changelog

## [0.10.1](https://github.com/getlarge/themoltnet/compare/sandbox-gondolin-v0.10.0...sandbox-gondolin-v0.10.1) (2026-12-11)


### Bug Fixes

* **tools:** bound npm pack in check:pack and run it without tsx ([b502748](https://github.com/getlarge/themoltnet/commit/b5027488a7ea04f773899a61f48eba666a2d87c0))

## [0.10.0](https://github.com/getlarge/themoltnet/compare/sandbox-gondolin-v0.9.0...sandbox-gondolin-v0.10.0) (2026-11-27)


### Features

* **adaptive-review:** run full orchestration as a standalone Absurd workflow ([adf7854](https://github.com/getlarge/themoltnet/commit/adf7854b8f7d497331fbd1a03ffef380f4bedea6))


### Bug Fixes

* **sandbox:** serialize snapshot builds across daemon processes ([7e16f3c](https://github.com/getlarge/themoltnet/commit/7e16f3c32dd7cae90992d9e1ca69bdc4abd8d6fd))

## [0.9.0](https://github.com/getlarge/themoltnet/compare/sandbox-gondolin-v0.8.2...sandbox-gondolin-v0.9.0) (2026-11-27)


### Features

* **adaptive-review:** run full orchestration as a standalone Absurd workflow ([adf7854](https://github.com/getlarge/themoltnet/commit/adf7854b8f7d497331fbd1a03ffef380f4bedea6))


### Bug Fixes

* **sandbox:** serialize snapshot builds across daemon processes ([7e16f3c](https://github.com/getlarge/themoltnet/commit/7e16f3c32dd7cae90992d9e1ca69bdc4abd8d6fd))

## [0.8.2](https://github.com/getlarge/themoltnet/compare/sandbox-gondolin-v0.8.1...sandbox-gondolin-v0.8.2) (2026-11-05)


### Bug Fixes

* **agent-eval:** reuse attempt evidence across scoring ([f9cb7e1](https://github.com/getlarge/themoltnet/commit/f9cb7e16b94761b0bb34b75018ced9ebeb55d7a3))
* **knip:** clear the unused-code and dependency backlog ([c8b7e27](https://github.com/getlarge/themoltnet/commit/c8b7e27124710f020b42a2842f94339803dfa219))
* **sandbox-gondolin:** prepare snapshots before VM integration tests ([d80146d](https://github.com/getlarge/themoltnet/commit/d80146d5ded144cde61ae7d587c5fd33f95c6de2))
* **sandbox-gondolin:** prepare snapshots before VM integration tests ([d1b4cc5](https://github.com/getlarge/themoltnet/commit/d1b4cc53856a52a21c59cfc56a9eefe2950a36eb))

## [0.8.1](https://github.com/getlarge/themoltnet/compare/sandbox-gondolin-v0.8.0...sandbox-gondolin-v0.8.1) (2026-10-28)


### Bug Fixes

* **sandbox-gondolin:** recover transient snapshot bootstrap failures ([f259572](https://github.com/getlarge/themoltnet/commit/f259572019d622e73ad9d11d5879ccaac57ce6c6))

## [0.8.0](https://github.com/getlarge/themoltnet/compare/sandbox-gondolin-v0.7.0...sandbox-gondolin-v0.8.0) (2026-10-14)


### Features

* **pi-runtime:** upgrade to Pi 1.2 and native Durable codemode ([9e85018](https://github.com/getlarge/themoltnet/commit/9e850182565243a7b60fd05c0a6b34b0b5bdae51))
* **pi-runtime:** upgrade to Pi 1.2 with native codemode and mixed-model example ([b6d0156](https://github.com/getlarge/themoltnet/commit/b6d0156c8005b20960bf1bcefc87f2fed41e6dc8))

## [0.7.0](https://github.com/getlarge/themoltnet/compare/sandbox-gondolin-v0.6.0...sandbox-gondolin-v0.7.0) (2026-10-12)


### Features

* **pi-runtime:** upgrade Pi and share runtime capabilities ([9e8c68b](https://github.com/getlarge/themoltnet/commit/9e8c68b05bfc54dd2b35f7ad95646dc8f56be444))
* **runtime:** upgrade Pi and share classifier capabilities [2/8] ([25c39b9](https://github.com/getlarge/themoltnet/commit/25c39b9b60f454d3b7807ca2e785dd736cd67a67))

## [0.6.0](https://github.com/getlarge/themoltnet/compare/sandbox-gondolin-v0.5.2...sandbox-gondolin-v0.6.0) (2026-10-01)


### Features

* **daemon:** enforce typed freeform results ([6ed36d1](https://github.com/getlarge/themoltnet/commit/6ed36d1faab102df4f830eac3dcfbf3fa8faedd8))


### Bug Fixes

* **sandbox:** observe projected service exec rejection on teardown ([5a6da85](https://github.com/getlarge/themoltnet/commit/5a6da85a27f710d0b52fe3361637875415aee69f))

## [0.5.2](https://github.com/getlarge/themoltnet/compare/sandbox-gondolin-v0.5.1...sandbox-gondolin-v0.5.2) (2026-09-26)


### Bug Fixes

* **sandbox:** restore guest signing without startup wait ([670dbe7](https://github.com/getlarge/themoltnet/commit/670dbe7bbac4bffdc2f6f50dfecf0e05df9a8e4b))
* **sandbox:** start optional guest services without blocking ([20eb2e3](https://github.com/getlarge/themoltnet/commit/20eb2e373dbbe6c359f2244cf4f88f86a8282a5a))

## [0.5.1](https://github.com/getlarge/themoltnet/compare/sandbox-gondolin-v0.5.0...sandbox-gondolin-v0.5.1) (2026-09-02)


### Bug Fixes

* **sandbox-gondolin:** key the snapshot cache by VM backend ([1d4953b](https://github.com/getlarge/themoltnet/commit/1d4953b59a05f167018eb1e92e5f24d1fccdf21b))
* **sandbox-gondolin:** key the snapshot cache by VM backend ([a08afe7](https://github.com/getlarge/themoltnet/commit/a08afe70eacf777312ae446546118513ea2c793e))

## [0.5.0](https://github.com/getlarge/themoltnet/compare/sandbox-gondolin-v0.4.0...sandbox-gondolin-v0.5.0) (2026-08-31)


### ⚠ BREAKING CHANGES

* **sandbox-gondolin:** remove VmConfig.testOnlyHttpRoutes and TestOnlyHttpRoute.

### Features

* **sandbox-gondolin:** productionize conformance findings ([40de081](https://github.com/getlarge/themoltnet/commit/40de0813556317c60cc92664714432a15bbfa3a2))
* **sandbox-gondolin:** productionize issue 2007 conformance findings ([e308b04](https://github.com/getlarge/themoltnet/commit/e308b04503c0cf10f15ccd9721ad91c0baf59c2d))
* **sandbox:** prove exact-origin credential delivery ([b143846](https://github.com/getlarge/themoltnet/commit/b143846ec11f8817df4395bdf60a214b43a2f149))
* **sandbox:** prove Gondolin exact-origin credential delivery ([5bdfe15](https://github.com/getlarge/themoltnet/commit/5bdfe1549f9d8f0d41b8d5b95996d12e23bae3d1))


### Bug Fixes

* **sandbox-gondolin:** make trailing-dot stripping linear ([f95ea32](https://github.com/getlarge/themoltnet/commit/f95ea32499ec2e88b836f247ea5af54ce0a39379))
* **sandbox:** address Gondolin credential-boundary review ([032281d](https://github.com/getlarge/themoltnet/commit/032281d4fd5db062f3814ef6ab665006cfe968d6))
* **sandbox:** preserve Gondolin IP pinning ([656a9fb](https://github.com/getlarge/themoltnet/commit/656a9fb58711b5eed1743b643e483c4db42bf615))

## [0.4.0](https://github.com/getlarge/themoltnet/compare/sandbox-gondolin-v0.3.0...sandbox-gondolin-v0.4.0) (2026-08-26)


### Features

* **sandbox-gondolin:** enforce exact origins and managed exec ([f641178](https://github.com/getlarge/themoltnet/commit/f64117858d7a74689a7353e8b6a86604bc2e2b29))


### Bug Fixes

* **sandbox-gondolin:** ignore zombie-only process groups ([e2103ab](https://github.com/getlarge/themoltnet/commit/e2103ab02bc1ab92a9ec18213f8d8b221d9008f8))
* **sandbox-gondolin:** retire interrupted VMs ([5d4e2fa](https://github.com/getlarge/themoltnet/commit/5d4e2fac2c97abf463f37b9f241a3248f16e8ea1))

## [0.3.0](https://github.com/getlarge/themoltnet/compare/sandbox-gondolin-v0.2.0...sandbox-gondolin-v0.3.0) (2026-08-25)


### Features

* **agent-runtime:** host capabilities with brokered agent signing ([268a56e](https://github.com/getlarge/themoltnet/commit/268a56e24c0b919cd2010be999b543ae20c975e1))
* **sandbox-gondolin:** host-origin transport, guest projection, service readiness ([891955d](https://github.com/getlarge/themoltnet/commit/891955d7f18431a9760c3f463a6b900083fc2638))


### Bug Fixes

* **sandbox-gondolin:** existence-guard .pi chown (E2E regression) and add PID-liveness readiness ([6efd965](https://github.com/getlarge/themoltnet/commit/6efd965e4901b624c57104626b7e790136478fd4))
* **sandbox-gondolin:** SSRF fail-closed origins, exit-checked setup, correct chown, concurrent readiness ([87c440e](https://github.com/getlarge/themoltnet/commit/87c440e64c0b17809e3d120debca063b71c0c298))

## [0.2.0](https://github.com/getlarge/themoltnet/compare/sandbox-gondolin-v0.1.0...sandbox-gondolin-v0.2.0) (2026-08-22)


### Features

* **sandbox-gondolin:** broker destination-bound HTTP secrets ([95d155f](https://github.com/getlarge/themoltnet/commit/95d155fc8f413377a8f48c63a323cb1bb4061c68))
* **sandbox-gondolin:** broker destination-bound HTTP secrets ([e9411a5](https://github.com/getlarge/themoltnet/commit/e9411a5fba61aa38b95ab67c4c6e1af1bb7fb8d7)), closes [#1953](https://github.com/getlarge/themoltnet/issues/1953)


### Bug Fixes

* **runtime:** enforce brokered credential origin ([509a312](https://github.com/getlarge/themoltnet/commit/509a31240ef2da3eca11bbd8dcc63b7dccbaa21d))
* **sandbox-gondolin:** harden brokered secret boundary ([beecc0e](https://github.com/getlarge/themoltnet/commit/beecc0eec46df39965c2871d1a8d3d52a59693d5))
