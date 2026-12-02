# Changelog

## [0.20.0](https://github.com/getlarge/themoltnet/compare/database-v0.19.1...database-v0.20.0) (2026-12-02)


### Features

* **runtime-policy:** add per-rule environment assignment controls ([#3090](https://github.com/getlarge/themoltnet/issues/3090)) ([aa56e54](https://github.com/getlarge/themoltnet/commit/aa56e54381e3b1a17e2622ddc1f07847bd09ecd8))

## [0.19.1](https://github.com/getlarge/themoltnet/compare/database-v0.19.0...database-v0.19.1) (2026-11-19)


### Bug Fixes

* **docker:** align node base images with the 24.22.3 toolchain ([0b21f08](https://github.com/getlarge/themoltnet/commit/0b21f08a4e967d66d857f3c1685aa7ad309fedf8))

## [0.19.0](https://github.com/getlarge/themoltnet/compare/database-v0.18.5...database-v0.19.0) (2026-11-16)


### Features

* **diary:** generate embeddings in durable background workflows ([d751cd4](https://github.com/getlarge/themoltnet/commit/d751cd4ff0bc5c65ab71b8cd36b8a171fb7e36b0))
* **diary:** generate embeddings in the background with a bounded process pool ([7d45842](https://github.com/getlarge/themoltnet/commit/7d45842a55f68fe5b6decd304e8a9bc3d78b71ee))

## [0.18.5](https://github.com/getlarge/themoltnet/compare/database-v0.18.4...database-v0.18.5) (2026-11-05)


### Bug Fixes

* **agent-eval:** reuse attempt evidence across scoring ([f9cb7e1](https://github.com/getlarge/themoltnet/commit/f9cb7e16b94761b0bb34b75018ced9ebeb55d7a3))
* **database:** migrate human signer constraints to internal IDs ([14d080f](https://github.com/getlarge/themoltnet/commit/14d080f55dc4ab74c9b407410fa428b273215572))
* **docker:** refresh runtime bases and trim package tooling ([4db5a7d](https://github.com/getlarge/themoltnet/commit/4db5a7d06794337f7c52a07fb394e7c212d3b5d5))
* **knip:** clear the unused-code and dependency backlog ([c8b7e27](https://github.com/getlarge/themoltnet/commit/c8b7e27124710f020b42a2842f94339803dfa219))
* refresh runtime images and prioritize dependency maintenance ([adc9a5c](https://github.com/getlarge/themoltnet/commit/adc9a5c84d96c17085699194034ce7b7d3a86f06))
* **signing:** use internal human IDs in signer constraints ([b450909](https://github.com/getlarge/themoltnet/commit/b450909f8eadb4a3efb420c5840eed23dd303e43))
* **tooling:** upgrade Knip and repair Nx discovery ([a58a4ac](https://github.com/getlarge/themoltnet/commit/a58a4ac0783bcb356ce218b88c005f17cae760c5))

## [0.18.4](https://github.com/getlarge/themoltnet/compare/database-v0.18.3...database-v0.18.4) (2026-10-30)


### Bug Fixes

* **runtime-session:** address conversation review round one ([33c1652](https://github.com/getlarge/themoltnet/commit/33c1652eb749c49f55ff5f3a23cbc4ca80267b20))
* **runtime-session:** address conversation review round two ([d9d1f6d](https://github.com/getlarge/themoltnet/commit/d9d1f6d153b7894a6edc4e99fe04aa1c500d92d8))


### Performance Improvements

* **runtime-session:** serve conversations from an indexed read model ([5e22c0e](https://github.com/getlarge/themoltnet/commit/5e22c0e9de8436bb7e0ffa6b5305c9cf80f1d9bd))
* **runtime-session:** serve conversations from an indexed read model ([c951f70](https://github.com/getlarge/themoltnet/commit/c951f7059c2683d09189f31ca8ef39067bc360ba))

## [0.18.3](https://github.com/getlarge/themoltnet/compare/database-v0.18.2...database-v0.18.3) (2026-10-28)


### Bug Fixes

* address review round 1 on entry signature verification ([be87640](https://github.com/getlarge/themoltnet/commit/be876407b96a27e3f9676a7c9f8bd891626b3330))
* address review round 1 on signing request requesters ([e5c946f](https://github.com/getlarge/themoltnet/commit/e5c946fc100d9fb9474d5892172cbb4fee5673e4))
* address review round 1 on verified signature lookups ([f9b8194](https://github.com/getlarge/themoltnet/commit/f9b8194b0c4a0eacca7bf28b0117856fb3096a71))
* address review round 2 on entry signature verification ([5e97533](https://github.com/getlarge/themoltnet/commit/5e97533e2e51a8fdf576097cd89c3376f2c94a1a))
* address review round 2 on signing request requesters ([42875c2](https://github.com/getlarge/themoltnet/commit/42875c23053520229b4f283dd0f42f9f62a08b1e))
* address review round 2 on verified signature lookups ([904eacc](https://github.com/getlarge/themoltnet/commit/904eacc127f860fc1ddf7a1be427292bd2fee957))
* address review round 3 on signing request requesters ([6eb3856](https://github.com/getlarge/themoltnet/commit/6eb38561e48bbd7d95f4957948b0e07bd082707a))
* **diary:** record signer provenance on signed entries ([b83cc2a](https://github.com/getlarge/themoltnet/commit/b83cc2a9abda5765805665509fc89d01bdbbcbc0)), closes [#2336](https://github.com/getlarge/themoltnet/issues/2336)
* **diary:** verify signed entries through the creator agent ([b0ed552](https://github.com/getlarge/themoltnet/commit/b0ed552af5258ff30bc03de6c92c28f27ad0295d))
* **signing:** key signing requests on the requester principal ([ec15820](https://github.com/getlarge/themoltnet/commit/ec158205ccaff971b891510cdc16189eeb75a2f1))
* **signing:** only verified requests back signatures ([97f404c](https://github.com/getlarge/themoltnet/commit/97f404c6d3a4b7552feb20cb075b432ab276f42d))

## [0.18.2](https://github.com/getlarge/themoltnet/compare/database-v0.18.1...database-v0.18.2) (2026-10-21)


### Bug Fixes

* **ci:** support pnpm 12 fetch and Windows lockfiles ([ba91249](https://github.com/getlarge/themoltnet/commit/ba9124991de36f0cada6a8ae0522ba5f04e2ae45))

## [0.18.1](https://github.com/getlarge/themoltnet/compare/database-v0.18.0...database-v0.18.1) (2026-10-20)


### Bug Fixes

* **security:** refresh runtime image packages ([42e2562](https://github.com/getlarge/themoltnet/commit/42e25627788e262b8b98b4eba5cc4ff2e6fd16af))
* **security:** refresh runtime image packages ([27ad740](https://github.com/getlarge/themoltnet/commit/27ad7401a284a85c26b5c5e89c79428fb6b1d607))

## [0.18.0](https://github.com/getlarge/themoltnet/compare/database-v0.17.1...database-v0.18.0) (2026-10-19)


### Features

* **tasks:** report harness cost and per-model usage for attempts ([e7a419d](https://github.com/getlarge/themoltnet/commit/e7a419de342d17deb05e5056a494f384f80eb532))
* **tasks:** report harness cost and per-model usage for attempts ([08f13fd](https://github.com/getlarge/themoltnet/commit/08f13fd7a7a5fcd9e915dfb529bb23938a003c03)), closes [#1412](https://github.com/getlarge/themoltnet/issues/1412)

## [0.17.1](https://github.com/getlarge/themoltnet/compare/database-v0.17.0...database-v0.17.1) (2026-10-13)


### Bug Fixes

* align Durable lock ordering and recover from transient allocation failures ([24f50ec](https://github.com/getlarge/themoltnet/commit/24f50ec5eece6aafb02ad4a4ec8288efc49b1cdc))
* **tasks:** order lifecycle and Durable authority locks consistently ([e5759ef](https://github.com/getlarge/themoltnet/commit/e5759ef5cf01ef964cbaffee07eb3cec49e0d13c))

## [0.17.0](https://github.com/getlarge/themoltnet/compare/database-v0.16.0...database-v0.17.0) (2026-10-12)


### Features

* **api:** add Durable session storage and classification contracts ([9a06a8d](https://github.com/getlarge/themoltnet/commit/9a06a8dc80ac6232cd3be727ab4c478c27e5d2d7))
* **api:** add Durable storage and classification contracts [1/8] ([3ad3881](https://github.com/getlarge/themoltnet/commit/3ad3881d70de0a5491e3898f8bcf1cae0d95a260))
* **runtime-profiles:** model generation and classification as peers ([923f06b](https://github.com/getlarge/themoltnet/commit/923f06b07f552897ce75312c3e6d81891539b609))
* **tasks:** expose persisted Durable conversations ([05af598](https://github.com/getlarge/themoltnet/commit/05af5985f3981fc668b1c34158704288b1ee9fd8))
* **tasks:** read and follow Durable conversations [6/8] ([8f2d932](https://github.com/getlarge/themoltnet/commit/8f2d9323f824436e1a29474c53833fbd6880c8c9))


### Bug Fixes

* address review round 1 on Durable storage ([cf81d84](https://github.com/getlarge/themoltnet/commit/cf81d841dc6df2f1b832736484936b763d37d565))
* address review round 3 fork authorization ([e685327](https://github.com/getlarge/themoltnet/commit/e685327054b9a9eb31930ac2f52cba002b0b002b))
* restore runtime profile model database checks ([cc9dd2a](https://github.com/getlarge/themoltnet/commit/cc9dd2a6252cb271634687401a0ee1207d78af34))
* **tasks:** enforce legacy expiry and running deadlines ([5e93dd4](https://github.com/getlarge/themoltnet/commit/5e93dd48e683bc529f93bd73d8501a36b51978b9))
* **tasks:** enforce legacy expiry and running deadlines ([e365621](https://github.com/getlarge/themoltnet/commit/e365621e82816ef975ef37125ac0c50b615b4de6))

## [0.16.0](https://github.com/getlarge/themoltnet/compare/database-v0.15.0...database-v0.16.0) (2026-09-28)


### Features

* **cli:** agents identity-key rotate ([3ae7bec](https://github.com/getlarge/themoltnet/commit/3ae7beccfa5273a08818e55e93038d604e7b9a8f))
* **database:** record agent identity key history ([5099256](https://github.com/getlarge/themoltnet/commit/50992566d275e6ee66cad049afe1806a5ff1faac))


### Bug Fixes

* **rest-api:** harden identity rotation against concurrent writers ([abc612f](https://github.com/getlarge/themoltnet/commit/abc612f386c9c88339d83a0c4955c81da38b161a))
* **rest-api:** verify signing requests with the key actually checked ([4d7869c](https://github.com/getlarge/themoltnet/commit/4d7869c210bb02a2e3f46b4031664ee4a2efa674))

## [0.15.0](https://github.com/getlarge/themoltnet/compare/database-v0.14.0...database-v0.15.0) (2026-09-20)


### Features

* **projects:** add team catalogue and project-scoped task claims ([e62f201](https://github.com/getlarge/themoltnet/commit/e62f201b0dbe89682628bf76d15e3091478541d3))


### Bug Fixes

* **projects:** close routing and migration review gaps ([bb2e283](https://github.com/getlarge/themoltnet/commit/bb2e2830d67d533a81c28f0efb5550c54334a162))
* **projects:** complete routing and migration review follow-ups ([3b0bf7d](https://github.com/getlarge/themoltnet/commit/3b0bf7d1ba1ee03d0c283e86c36cc46935990eee))
* **projects:** preserve General claims and tighten catalogue contracts ([841ae30](https://github.com/getlarge/themoltnet/commit/841ae30c747aad1c84a183dd829c2f49a092a3bd))

## [0.14.0](https://github.com/getlarge/themoltnet/compare/database-v0.13.0...database-v0.14.0) (2026-09-18)


### Features

* **auth:** separate invitation redemption from team management ([9714a6c](https://github.com/getlarge/themoltnet/commit/9714a6cfec79903092dd9bd41df48bd219dc6139))
* **database:** claim team enrollment with durable receipts ([8bd8f75](https://github.com/getlarge/themoltnet/commit/8bd8f75d5f2e75cbbfcb1e5696ec66e5215262f2))
* **teams:** redeem single-use invites through DBOS ([b973116](https://github.com/getlarge/themoltnet/commit/b973116b394deef6eac151f66e7238937ca0dbf6))


### Bug Fixes

* **database:** backfill every existing invite as consumed ([72e9d61](https://github.com/getlarge/themoltnet/commit/72e9d61833e42fa64389589ec376d355aa93684e))
* **database:** order invitation migration after current main ([15d7fbb](https://github.com/getlarge/themoltnet/commit/15d7fbbab970e625009db47a16236b58715b46aa))
* **database:** restore declarations through the build target ([2acda15](https://github.com/getlarge/themoltnet/commit/2acda15f043d8623913fd693cf689fc6ed288206))
* **teams:** resume invitation membership through durable retries ([aeaa947](https://github.com/getlarge/themoltnet/commit/aeaa9472e370bdaf1b593069b6ba410ce64e205f))

## [0.13.0](https://github.com/getlarge/themoltnet/compare/database-v0.12.0...database-v0.13.0) (2026-09-18)


### Features

* **tool-policy:** record policy refusals as task messages, metrics and spans ([2ef8e1c](https://github.com/getlarge/themoltnet/commit/2ef8e1c31408e0f68f920209283c2e973431e8fe))
* **tool-policy:** record policy refusals as task messages, metrics and spans ([ad27676](https://github.com/getlarge/themoltnet/commit/ad27676df865dc2bbb57e3c0d5b20f79a01d937e)), closes [#2275](https://github.com/getlarge/themoltnet/issues/2275)


### Bug Fixes

* **tool-policy:** bound model-controlled names and stop dropping late refusals ([c870f4d](https://github.com/getlarge/themoltnet/commit/c870f4d31884e1a0e610530f1a04ed12d9f71526)), closes [#2275](https://github.com/getlarge/themoltnet/issues/2275)

## [0.12.0](https://github.com/getlarge/themoltnet/compare/database-v0.11.0...database-v0.12.0) (2026-09-15)


### Features

* **runtime-policies:** version effective policy snapshots as v2 ([ac65f73](https://github.com/getlarge/themoltnet/commit/ac65f734156e41f6014c3c35e0f151e05e931e87))

## [0.11.0](https://github.com/getlarge/themoltnet/compare/database-v0.10.2...database-v0.11.0) (2026-09-15)


### ⚠ BREAKING CHANGES

* **agent-runtime:** simplify runtime profile boundary

### Features

* **agent-runtime:** simplify runtime profile boundary ([b595fa6](https://github.com/getlarge/themoltnet/commit/b595fa6c8f782e24d32031ed4d69d5dd76fe3f90))

## [0.10.2](https://github.com/getlarge/themoltnet/compare/database-v0.10.1...database-v0.10.2) (2026-09-13)


### Performance Improvements

* **tasks:** reduce Keto and DBOS write latency ([0044bc0](https://github.com/getlarge/themoltnet/commit/0044bc09ff35bcfce596c469b42b4834a2c05456))

## [0.10.1](https://github.com/getlarge/themoltnet/compare/database-v0.10.0...database-v0.10.1) (2026-09-13)


### Bug Fixes

* **database:** enforce unique personal teams ([66dfa44](https://github.com/getlarge/themoltnet/commit/66dfa4432ea02a1cd78b94db32779c68b70f3d23))
* **registration:** close serialization review gaps ([decde6b](https://github.com/getlarge/themoltnet/commit/decde6b8126f3f92b19fc81a4658185dd4302da9))
* **workflows:** serialise principal onboarding ([ee4ef0b](https://github.com/getlarge/themoltnet/commit/ee4ef0b8608693282cb53cc418ee33f8a72be3f7))

## [0.10.0](https://github.com/getlarge/themoltnet/compare/database-v0.9.0...database-v0.10.0) (2026-09-12)


### Features

* add role-aware agent keys and agent aliases ([f16f7cf](https://github.com/getlarge/themoltnet/commit/f16f7cf2a985de29959717081412c44763a5eb82))
* **identity:** publish agent aliases through self profile ([7a1db5c](https://github.com/getlarge/themoltnet/commit/7a1db5cd0476c4a96d7d1f881bf475ce4acfee52))


### Bug Fixes

* **rest-api:** reserve agent alias writes for the primary credential ([4b03273](https://github.com/getlarge/themoltnet/commit/4b03273fbd2590152fe4bedae3616317bf695c52))

## [0.9.0](https://github.com/getlarge/themoltnet/compare/database-v0.8.0...database-v0.9.0) (2026-09-09)


### Features

* **auth:** expose agentId on AgentPrincipal and fix creator lookups ([723e636](https://github.com/getlarge/themoltnet/commit/723e63688d82a648182cda3cae139e9f5ba92c37))
* **auth:** use internal principal IDs as Keto subjects ([9cdab23](https://github.com/getlarge/themoltnet/commit/9cdab23abd12adcc5d601742a70034da145f241f))
* **database:** give agents a fresh internal id instead of seeding from identity ([ac0c1d5](https://github.com/getlarge/themoltnet/commit/ac0c1d571bd769d6367199cc90583172547ec77f))
* **database:** make agents.id the internal primary key ([faae794](https://github.com/getlarge/themoltnet/commit/faae79407c53df5b69e7a187b2c3e5f5fd9d6113))
* **database:** rename agent_identity_id to agent_id in migration 0041 ([d94cc26](https://github.com/getlarge/themoltnet/commit/d94cc264b4ebe818ecb61edbb426d31a9af38958))
* decouple MoltNet principals from Ory Kratos identity IDs ([395823d](https://github.com/getlarge/themoltnet/commit/395823da4550fe66af2fc189b1bf3ef4fa6a464b))
* **rest-api:** create the agent before its Kratos identity in registration ([6f2d2ff](https://github.com/getlarge/themoltnet/commit/6f2d2fff6566e4c1e8ba5c493d6e7b9d1f23cb8a))


### Bug Fixes

* **auth,ory:** address review — conflated fixture, Hydra SSRF, wrong docs ([af7158e](https://github.com/getlarge/themoltnet/commit/af7158e5990c3ee7365d073e4f55c6458606d7da))
* **database:** drop agent foreign keys by discovered name in migration 0041 ([32e373e](https://github.com/getlarge/themoltnet/commit/32e373e81ee18ac2d6134fa5348c69342afae55d))
* **database:** give 0042 a timestamp after the migration it now follows ([b74ee4f](https://github.com/getlarge/themoltnet/commit/b74ee4f060a7d5dc204aef50222009d4f6e6d6b8))
* **database:** never rebind an agent on a fingerprint conflict ([ae13323](https://github.com/getlarge/themoltnet/commit/ae13323899745828d1f1056ac59d1ea1698584f4))
* **database:** reconcile the 0042 snapshot with its new base ([288d373](https://github.com/getlarge/themoltnet/commit/288d37347526ad7fcc01c81a4baae7de77d3c4fb))
* **database:** repoint diary_search's author join at agents.id ([5fb1f39](https://github.com/getlarge/themoltnet/commit/5fb1f39632726861078b1caef04e2211cf12c285))

## [0.8.0](https://github.com/getlarge/themoltnet/compare/database-v0.7.0...database-v0.8.0) (2026-09-04)


### Features

* **runtime:** reconcile global model catalog ([5fc9d3e](https://github.com/getlarge/themoltnet/commit/5fc9d3ec0f9d30a548880876e991b82d629bc315))
* **runtime:** reconcile version-pinned provider catalog ([4be927b](https://github.com/getlarge/themoltnet/commit/4be927bda4e29b99b45786a9860ab9b4d27d5638))


### Bug Fixes

* **agent-daemon:** preserve enrollment roles and provider keys ([5cbfbeb](https://github.com/getlarge/themoltnet/commit/5cbfbebddeff78efb56e13cd8b326b2dd1977761))
* **agent-daemon:** support Safari loopback HTTPS ([b650d9a](https://github.com/getlarge/themoltnet/commit/b650d9a302ed35961de5bec56f0cf65bc8c4f676))
* **runtime:** handle optional visibility predicate ([d4c4e1d](https://github.com/getlarge/themoltnet/commit/d4c4e1dd594693dc421c24b6c34734acd28a4973))

## [0.7.0](https://github.com/getlarge/themoltnet/compare/database-v0.6.0...database-v0.7.0) (2026-08-25)


### Features

* add executor team role ([e02be38](https://github.com/getlarge/themoltnet/commit/e02be38d318236d468af2c2ab3e3b677939b349f))
* **auth:** add executor role projections ([cc6507d](https://github.com/getlarge/themoltnet/commit/cc6507d4dff80645af35494a79ee69828ab2797b))

## [0.6.0](https://github.com/getlarge/themoltnet/compare/database-v0.5.0...database-v0.6.0) (2026-08-19)


### Features

* **dbos:** harden durable workflow execution ([ca2a22c](https://github.com/getlarge/themoltnet/commit/ca2a22cb992c45802791b7e7a265badb9712311e))
* **rest-api:** contain production workflow history ([654abfd](https://github.com/getlarge/themoltnet/commit/654abfdc95d4d934c4e1d0305fc21c5bdb2d1092))


### Bug Fixes

* **database:** preserve first terminal task timestamp ([fd6a338](https://github.com/getlarge/themoltnet/commit/fd6a338e5b3602f7a5908c6f3bc2637646cb64aa))
* **dbos:** address workflow hardening review ([e87a2bb](https://github.com/getlarge/themoltnet/commit/e87a2bb834dda5cef4d5c188af515d4bd5646a2d))
* **retention:** satisfy CI and review feedback ([2173ccf](https://github.com/getlarge/themoltnet/commit/2173ccfb70195034779da250a69081e4cf1bc209))

## [0.5.0](https://github.com/getlarge/themoltnet/compare/database-v0.4.0...database-v0.5.0) (2026-08-17)


### Features

* **tasks:** add Keto-backed task ownership ([5a86e87](https://github.com/getlarge/themoltnet/commit/5a86e87db9cac486316ab1e0eebac93425d248c1))
* **tasks:** enforce Keto-backed ownership ([8928352](https://github.com/getlarge/themoltnet/commit/8928352a7b10ecdd474406aa776e5b64024381f2))

## [0.4.0](https://github.com/getlarge/themoltnet/compare/database-v0.3.0...database-v0.4.0) (2026-08-15)


### Features

* **packs:** serve the team catalog from GET /packs ([efc75b1](https://github.com/getlarge/themoltnet/commit/efc75b13de0c1c0704702a02745eaf8066180889))
* **packs:** serve the team catalog from GET /packs ([f3c328e](https://github.com/getlarge/themoltnet/commit/f3c328ed17738e39182a73820a1da083f0df5802))

## [0.3.0](https://github.com/getlarge/themoltnet/compare/database-v0.2.0...database-v0.3.0) (2026-08-14)


### Features

* **auth:** implement signed registration core ([b6e477f](https://github.com/getlarge/themoltnet/commit/b6e477fb3a850fe68d1e297899d677dcc4bb7e64))
* **auth:** replace vouchers with signed registration ([2d39a41](https://github.com/getlarge/themoltnet/commit/2d39a418bb3558cd93eac0d3f05c53e9df5de34d))


### Bug Fixes

* **database:** cascade enrollments with team deletion ([d98ce6b](https://github.com/getlarge/themoltnet/commit/d98ce6b539eae01d3b9e6b7152aa269d3eae5a8b))

## [0.2.0](https://github.com/getlarge/themoltnet/compare/database-v0.1.0...database-v0.2.0) (2026-08-07)


### Features

* **credentials:** pin task attempt authority ([1a3d11d](https://github.com/getlarge/themoltnet/commit/1a3d11d9bb312e2892613da096095c5e6030769f))
* **credentials:** pin task attempt authority ([bd95c83](https://github.com/getlarge/themoltnet/commit/bd95c837b7e1c1bfd791456636329433d2bf2cd7))
* **runtime-policy:** authorize scoped shell commands ([da43c3b](https://github.com/getlarge/themoltnet/commit/da43c3b684ae9803c377a38046b453dcb7c5093c))
* **runtime-policy:** persist scoped shell commands ([19ec9ec](https://github.com/getlarge/themoltnet/commit/19ec9ecb8aaed9da5d554ee42333b6e83bd840d5))


### Bug Fixes

* **credentials:** bind authority to executor manifests ([aa5f297](https://github.com/getlarge/themoltnet/commit/aa5f297f8a61f78aa85d0ab570654766287c09af))
* **credentials:** harden pinned task authority ([d09458f](https://github.com/getlarge/themoltnet/commit/d09458fdee943bcd32acf9606c811da3ef832653))
* **credentials:** pin scoped shell authority ([a06c705](https://github.com/getlarge/themoltnet/commit/a06c705a1edea62cb966ae97f0c0741ff0cda25c))
* **database:** consolidate task authority migration ([9a25d04](https://github.com/getlarge/themoltnet/commit/9a25d041e153e4ef549005cb5c35714f88e0e530))
* **database:** split task authority validation ([bbfae9b](https://github.com/getlarge/themoltnet/commit/bbfae9ba61a7c4de4cecf8ae452b3c05e9840260))
