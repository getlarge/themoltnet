# Changelog

## [0.73.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.72.0...rest-api-v0.73.0) (2026-12-02)


### Features

* log who a rejected token or agent key came from ([#3093](https://github.com/getlarge/themoltnet/issues/3093)) ([2b5451b](https://github.com/getlarge/themoltnet/commit/2b5451be1ec0aab275c18b4016fa8d89dd0f6f80))
* **runtime-policy:** add per-rule environment assignment controls ([#3090](https://github.com/getlarge/themoltnet/issues/3090)) ([aa56e54](https://github.com/getlarge/themoltnet/commit/aa56e54381e3b1a17e2622ddc1f07847bd09ecd8))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @moltnet/database bumped to 0.20.0
    * @themoltnet/design-system bumped to 1.6.0

## [0.72.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.71.0...rest-api-v0.72.0) (2026-11-27)


### Features

* **auth:** use Console across dev and deployment stacks ([d563924](https://github.com/getlarge/themoltnet/commit/d5639246b5706df60d9d65f4e8d8c0bb2cac9e24))
* **console:** add shared Ory self-service authentication screens ([42737d8](https://github.com/getlarge/themoltnet/commit/42737d8772351aca2e3f50badc125409593e7f5e))
* **diary:** generate embeddings in durable background workflows ([d751cd4](https://github.com/getlarge/themoltnet/commit/d751cd4ff0bc5c65ab71b8cd36b8a171fb7e36b0))
* **diary:** generate embeddings in the background with a bounded process pool ([7d45842](https://github.com/getlarge/themoltnet/commit/7d45842a55f68fe5b6decd304e8a9bc3d78b71ee))
* **embedding-service:** bound inference with process workers ([6d33536](https://github.com/getlarge/themoltnet/commit/6d33536e1f0a39da517ff21110b0d168489cccde))
* **self-host:** reusable Ory 26.2 runtime and release bundle ([13c0b98](https://github.com/getlarge/themoltnet/commit/13c0b98ab65f4edf4e5ad2e842cab14262eb686a))
* **self-host:** ship reusable Ory 26.2 runtime module ([98fff11](https://github.com/getlarge/themoltnet/commit/98fff11b991325577019664b6641bead162b9dd9))


### Bug Fixes

* **api:** preserve Date handling in standalone serializers ([00e5f8d](https://github.com/getlarge/themoltnet/commit/00e5f8dabaa3c352badf1c9dce343e5d01c99847))
* **diary:** make enrichment handoff atomic and retries finite ([8ec9635](https://github.com/getlarge/themoltnet/commit/8ec96356c2419e015268cdfb4a432c9bdbdd9a25))
* **docker:** align node base images with the 24.22.3 toolchain ([0b21f08](https://github.com/getlarge/themoltnet/commit/0b21f08a4e967d66d857f3c1685aa7ad309fedf8))
* reduce API startup compilation and correlate telemetry by instance ([2e7c450](https://github.com/getlarge/themoltnet/commit/2e7c4505b7bf99a0edaf924f4ef38a581c4eeb08))


### Performance Improvements

* **api:** precompile response serializers during builds ([e107f2b](https://github.com/getlarge/themoltnet/commit/e107f2b96df5bf0016cc4c90a44b5f9ca3216f4e))
* **api:** precompile response serializers during builds ([b19ae82](https://github.com/getlarge/themoltnet/commit/b19ae820a0def6bda93277893878828a033fef12))
* **rest-api:** reuse equivalent response serializers ([6d322be](https://github.com/getlarge/themoltnet/commit/6d322be4696be71fc02b3717e2dcfe2e8bab3130))

## [0.71.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.70.1...rest-api-v0.71.0) (2026-11-27)


### Features

* **auth:** use Console across dev and deployment stacks ([d563924](https://github.com/getlarge/themoltnet/commit/d5639246b5706df60d9d65f4e8d8c0bb2cac9e24))
* **console:** add shared Ory self-service authentication screens ([42737d8](https://github.com/getlarge/themoltnet/commit/42737d8772351aca2e3f50badc125409593e7f5e))
* **self-host:** reusable Ory 26.2 runtime and release bundle ([13c0b98](https://github.com/getlarge/themoltnet/commit/13c0b98ab65f4edf4e5ad2e842cab14262eb686a))

## [0.70.1](https://github.com/getlarge/themoltnet/compare/rest-api-v0.70.0...rest-api-v0.70.1) (2026-11-19)


### Bug Fixes

* **docker:** align node base images with the 24.22.3 toolchain ([0b21f08](https://github.com/getlarge/themoltnet/commit/0b21f08a4e967d66d857f3c1685aa7ad309fedf8))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @moltnet/database bumped to 0.19.1

## [0.70.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.69.1...rest-api-v0.70.0) (2026-11-16)


### Features

* **diary:** generate embeddings in durable background workflows ([d751cd4](https://github.com/getlarge/themoltnet/commit/d751cd4ff0bc5c65ab71b8cd36b8a171fb7e36b0))
* **diary:** generate embeddings in the background with a bounded process pool ([7d45842](https://github.com/getlarge/themoltnet/commit/7d45842a55f68fe5b6decd304e8a9bc3d78b71ee))
* **embedding-service:** bound inference with process workers ([6d33536](https://github.com/getlarge/themoltnet/commit/6d33536e1f0a39da517ff21110b0d168489cccde))


### Bug Fixes

* **diary:** make enrichment handoff atomic and retries finite ([8ec9635](https://github.com/getlarge/themoltnet/commit/8ec96356c2419e015268cdfb4a432c9bdbdd9a25))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @moltnet/database bumped to 0.19.0

## [0.69.1](https://github.com/getlarge/themoltnet/compare/rest-api-v0.69.0...rest-api-v0.69.1) (2026-11-10)


### Bug Fixes

* **api:** preserve Date handling in standalone serializers ([00e5f8d](https://github.com/getlarge/themoltnet/commit/00e5f8dabaa3c352badf1c9dce343e5d01c99847))
* reduce API startup compilation and correlate telemetry by instance ([2e7c450](https://github.com/getlarge/themoltnet/commit/2e7c4505b7bf99a0edaf924f4ef38a581c4eeb08))


### Performance Improvements

* **api:** precompile response serializers during builds ([e107f2b](https://github.com/getlarge/themoltnet/commit/e107f2b96df5bf0016cc4c90a44b5f9ca3216f4e))
* **api:** precompile response serializers during builds ([b19ae82](https://github.com/getlarge/themoltnet/commit/b19ae820a0def6bda93277893878828a033fef12))
* **rest-api:** reuse equivalent response serializers ([6d322be](https://github.com/getlarge/themoltnet/commit/6d322be4696be71fc02b3717e2dcfe2e8bab3130))

## [0.69.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.68.5...rest-api-v0.69.0) (2026-11-05)


### Features

* **agent-eval:** run evals under committed runtime profiles ([e781299](https://github.com/getlarge/themoltnet/commit/e781299489236560f9fb1a58fda26ce72a9ce340))


### Bug Fixes

* **agent-eval:** reuse attempt evidence across scoring ([f9cb7e1](https://github.com/getlarge/themoltnet/commit/f9cb7e16b94761b0bb34b75018ced9ebeb55d7a3))
* **auth:** resolve agent OAuth clients by durable ID ([d0de7b9](https://github.com/getlarge/themoltnet/commit/d0de7b9f82438a15fdfbbe94e58c6d2831e4fe3d))
* **auth:** use durable agent IDs for Hydra clients ([f556076](https://github.com/getlarge/themoltnet/commit/f55607622cb87959fa6cafcec06431d5a1e8edd7))
* **ci:** make Knip findings actionable ([3c664c0](https://github.com/getlarge/themoltnet/commit/3c664c0028ebd9a47a3b3ebb098319a8f7412bc6))
* **deps:** remove stale workspace edges and declare runtime imports ([b2963e0](https://github.com/getlarge/themoltnet/commit/b2963e08ea0658f6e66c5e119b46fa52c2c8a948))
* **docker:** refresh runtime bases and trim package tooling ([4db5a7d](https://github.com/getlarge/themoltnet/commit/4db5a7d06794337f7c52a07fb394e7c212d3b5d5))
* **embedding-service:** run embedding inference on a worker thread ([b97fce9](https://github.com/getlarge/themoltnet/commit/b97fce99334edb2b6158e4cf5b216bac55f0af50))
* **embedding-service:** run embedding inference on a worker thread ([8e87d56](https://github.com/getlarge/themoltnet/commit/8e87d56e5921f971c7570828382c088868888532))
* **knip:** clear the unused-code and dependency backlog ([c8b7e27](https://github.com/getlarge/themoltnet/commit/c8b7e27124710f020b42a2842f94339803dfa219))
* **oauth:** omit Kratos IDs from agent clients ([612d3be](https://github.com/getlarge/themoltnet/commit/612d3beab5d0ba04bd02cb70c06bd273ab8069b5))
* **oauth:** repair legacy agent clients by durable identity ([ccd2c0b](https://github.com/getlarge/themoltnet/commit/ccd2c0b54d70085a4f1d946a60ca79c9435dff28))
* refresh runtime images and prioritize dependency maintenance ([adc9a5c](https://github.com/getlarge/themoltnet/commit/adc9a5c84d96c17085699194034ce7b7d3a86f06))
* **rest-api:** declare the embedding worker entry as a build output ([9b9843b](https://github.com/getlarge/themoltnet/commit/9b9843b9c3f9056f2b9e4a2713b9f4772fbb80e8))
* **signing:** require internal human IDs for constraints ([c18e185](https://github.com/getlarge/themoltnet/commit/c18e1851c96af4a10ac4d85ccc0089267585512d))
* **signing:** use internal human IDs in signer constraints ([b450909](https://github.com/getlarge/themoltnet/commit/b450909f8eadb4a3efb420c5840eed23dd303e43))
* **tooling:** upgrade Knip and repair Nx discovery ([a58a4ac](https://github.com/getlarge/themoltnet/commit/a58a4ac0783bcb356ce218b88c005f17cae760c5))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @moltnet/database bumped to 0.18.5

## [0.68.5](https://github.com/getlarge/themoltnet/compare/rest-api-v0.68.4...rest-api-v0.68.5) (2026-10-30)


### Performance Improvements

* **runtime-session:** serve conversations from an indexed read model ([5e22c0e](https://github.com/getlarge/themoltnet/commit/5e22c0e9de8436bb7e0ffa6b5305c9cf80f1d9bd))
* **runtime-session:** serve conversations from an indexed read model ([c951f70](https://github.com/getlarge/themoltnet/commit/c951f7059c2683d09189f31ca8ef39067bc360ba))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @moltnet/database bumped to 0.18.4

## [0.68.4](https://github.com/getlarge/themoltnet/compare/rest-api-v0.68.3...rest-api-v0.68.4) (2026-10-30)


### Bug Fixes

* **auth:** settle native approval denials and timeouts ([3438fc1](https://github.com/getlarge/themoltnet/commit/3438fc17088059db5a188acb8e70bd0137f099d5))
* clarify team access approval and key recovery ([640051f](https://github.com/getlarge/themoltnet/commit/640051f38d48fdc173f31fea819189a5f112e4c8))

## [0.68.3](https://github.com/getlarge/themoltnet/compare/rest-api-v0.68.2...rest-api-v0.68.3) (2026-10-28)


### Bug Fixes

* address review round 1 on entry signature verification ([be87640](https://github.com/getlarge/themoltnet/commit/be876407b96a27e3f9676a7c9f8bd891626b3330))
* address review round 1 on signing request requesters ([e5c946f](https://github.com/getlarge/themoltnet/commit/e5c946fc100d9fb9474d5892172cbb4fee5673e4))
* address review round 1 on the signing workflow requester ([6022b91](https://github.com/getlarge/themoltnet/commit/6022b91f7f339c8e9dfa3008be32e0f6d907d732))
* address review round 1 on verified signature lookups ([f9b8194](https://github.com/getlarge/themoltnet/commit/f9b8194b0c4a0eacca7bf28b0117856fb3096a71))
* address review round 2 on entry signature verification ([5e97533](https://github.com/getlarge/themoltnet/commit/5e97533e2e51a8fdf576097cd89c3376f2c94a1a))
* address review round 2 on signing request requesters ([42875c2](https://github.com/getlarge/themoltnet/commit/42875c23053520229b4f283dd0f42f9f62a08b1e))
* address review round 2 on verified signature lookups ([904eacc](https://github.com/getlarge/themoltnet/commit/904eacc127f860fc1ddf7a1be427292bd2fee957))
* address review round 3 on entry signature verification ([6d4a508](https://github.com/getlarge/themoltnet/commit/6d4a5086929da77cdce4064457654b3ea822537d))
* address review round 3 on signing request requesters ([6eb3856](https://github.com/getlarge/themoltnet/commit/6eb38561e48bbd7d95f4957948b0e07bd082707a))
* address review round 4 on signing request requesters ([132c3fe](https://github.com/getlarge/themoltnet/commit/132c3feb1696962d500578e9acfcf468f78dcd3a))
* **api:** describe a signing request's requester as a PrincipalIdentity ([e7d9238](https://github.com/getlarge/themoltnet/commit/e7d923835e8ba4d9551b19bfe50e975203a76b4b))
* **api:** report entry signature checks through signatureStatus only ([202ef6e](https://github.com/getlarge/themoltnet/commit/202ef6e2479b932cdbe37578b5d7966699cd1974))
* **diary:** record signer provenance on signed entries ([b83cc2a](https://github.com/getlarge/themoltnet/commit/b83cc2a9abda5765805665509fc89d01bdbbcbc0)), closes [#2336](https://github.com/getlarge/themoltnet/issues/2336)
* **diary:** verify signed entries through the creator agent ([b0ed552](https://github.com/getlarge/themoltnet/commit/b0ed552af5258ff30bc03de6c92c28f27ad0295d))
* **signing:** key signing requests on the requester principal ([ec15820](https://github.com/getlarge/themoltnet/commit/ec158205ccaff971b891510cdc16189eeb75a2f1))
* **signing:** only verified requests back signatures ([97f404c](https://github.com/getlarge/themoltnet/commit/97f404c6d3a4b7552feb20cb075b432ab276f42d))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @moltnet/database bumped to 0.18.3

## [0.68.2](https://github.com/getlarge/themoltnet/compare/rest-api-v0.68.1...rest-api-v0.68.2) (2026-10-21)


### Bug Fixes

* **ci:** support pnpm 12 fetch and Windows lockfiles ([ba91249](https://github.com/getlarge/themoltnet/commit/ba9124991de36f0cada6a8ae0522ba5f04e2ae45))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @moltnet/database bumped to 0.18.2

## [0.68.1](https://github.com/getlarge/themoltnet/compare/rest-api-v0.68.0...rest-api-v0.68.1) (2026-10-20)


### Bug Fixes

* **security:** refresh runtime image packages ([42e2562](https://github.com/getlarge/themoltnet/commit/42e25627788e262b8b98b4eba5cc4ff2e6fd16af))
* **security:** refresh runtime image packages ([27ad740](https://github.com/getlarge/themoltnet/commit/27ad7401a284a85c26b5c5e89c79428fb6b1d607))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @moltnet/database bumped to 0.18.1

## [0.68.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.67.3...rest-api-v0.68.0) (2026-10-19)


### Features

* **tasks:** report harness cost and per-model usage for attempts ([e7a419d](https://github.com/getlarge/themoltnet/commit/e7a419de342d17deb05e5056a494f384f80eb532))
* **tasks:** report harness cost and per-model usage for attempts ([08f13fd](https://github.com/getlarge/themoltnet/commit/08f13fd7a7a5fcd9e915dfb529bb23938a003c03)), closes [#1412](https://github.com/getlarge/themoltnet/issues/1412)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @moltnet/database bumped to 0.18.0

## [0.67.3](https://github.com/getlarge/themoltnet/compare/rest-api-v0.67.2...rest-api-v0.67.3) (2026-10-14)


### Bug Fixes

* **actions:** publish bundles only through stable release tags ([1619c80](https://github.com/getlarge/themoltnet/commit/1619c80c952a774357de4b4a4d3fd64b58f8be2a))
* **ci:** order action tests and API typecheck prerequisites ([7a77eae](https://github.com/getlarge/themoltnet/commit/7a77eae9b77b1be9c18ca567ab43530d3f568d7c))

## [0.67.2](https://github.com/getlarge/themoltnet/compare/rest-api-v0.67.1...rest-api-v0.67.2) (2026-10-14)


### Bug Fixes

* **openapi:** migrate Swagger 9.9 generated clients ([1dd4440](https://github.com/getlarge/themoltnet/commit/1dd444048814c5b1475d817a41c0f16a96b8f234))
* **openapi:** require signing transition request bodies ([a549c3d](https://github.com/getlarge/themoltnet/commit/a549c3ddf189992f4790b8fde857c2edcac4d441))

## [0.67.1](https://github.com/getlarge/themoltnet/compare/rest-api-v0.67.0...rest-api-v0.67.1) (2026-10-13)


### Performance Improvements

* **runtime-session-service:** concurrent ordered Durable commit reads ([84b3858](https://github.com/getlarge/themoltnet/commit/84b38589d3335ea78855459ea45c383200c53e3c))

## [0.67.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.66.0...rest-api-v0.67.0) (2026-10-13)


### Features

* **tools:** check bundled externals against declared dependencies ([53ae0f7](https://github.com/getlarge/themoltnet/commit/53ae0f7d07d6f2a26a19458d77a596152aee352e))
* **tools:** check bundled externals against declared dependencies ([9f7d6ba](https://github.com/getlarge/themoltnet/commit/9f7d6ba6b4d9c42e481da4ef84aa2390996c0149))
* **tools:** infer per-project secretlint targets ([27bd19d](https://github.com/getlarge/themoltnet/commit/27bd19d2ff4e6d1efa513845d28cb0b8a8607d3b))


### Bug Fixes

* address review round 1 on classifier protocols ([d9f90ad](https://github.com/getlarge/themoltnet/commit/d9f90ad154dd47f1b259602707fa4c65aaf9ab8f))
* align Durable lock ordering and recover from transient allocation failures ([24f50ec](https://github.com/getlarge/themoltnet/commit/24f50ec5eece6aafb02ad4a4ec8288efc49b1cdc))
* **api:** report transaction contention as retryable unavailability ([ace0a6e](https://github.com/getlarge/themoltnet/commit/ace0a6e4150336b7fed758783b58cb02f3501159))
* **rest-api:** declare bundled secretlint runtime dependencies ([962d6fa](https://github.com/getlarge/themoltnet/commit/962d6faeddcc2bc42448e2e423e5c42ec9a85668))
* **runtime:** support classifier providers across agent configuration ([86f44e0](https://github.com/getlarge/themoltnet/commit/86f44e0aa4d6d92a3f0d02fa82152272c2bfebad))
* **security:** scan task artifacts and redact runtime diagnostics ([1a6bd9b](https://github.com/getlarge/themoltnet/commit/1a6bd9b34c898339d8efc7db9bb900ad11f902c4))
* **task-artifacts:** reject credential-like uploads ([d2e27e2](https://github.com/getlarge/themoltnet/commit/d2e27e28bb2c70acac1b99e5935085f8e4d3dccb))
* **tasks:** release orphan attempts outside DBOS steps ([4549ff2](https://github.com/getlarge/themoltnet/commit/4549ff2c38cd2870c0873c649a6530088a738046))
* **tasks:** repair DBOS orphan recovery transaction boundary ([08f99a4](https://github.com/getlarge/themoltnet/commit/08f99a40ebe62627b326e5f05e3011d21cd1e5c5))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @moltnet/database bumped to 0.17.1

## [0.66.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.65.2...rest-api-v0.66.0) (2026-10-12)


### Features

* **api:** add Durable session storage and classification contracts ([9a06a8d](https://github.com/getlarge/themoltnet/commit/9a06a8dc80ac6232cd3be727ab4c478c27e5d2d7))
* **api:** add Durable storage and classification contracts [1/8] ([3ad3881](https://github.com/getlarge/themoltnet/commit/3ad3881d70de0a5491e3898f8bcf1cae0d95a260))
* **runtime-profiles:** model generation and classification as peers ([923f06b](https://github.com/getlarge/themoltnet/commit/923f06b07f552897ce75312c3e6d81891539b609))
* **tasks:** expose persisted Durable conversations ([05af598](https://github.com/getlarge/themoltnet/commit/05af5985f3981fc668b1c34158704288b1ee9fd8))
* **tasks:** read and follow Durable conversations [6/8] ([8f2d932](https://github.com/getlarge/themoltnet/commit/8f2d9323f824436e1a29474c53833fbd6880c8c9))


### Bug Fixes

* address CI failures in review round 1 ([0574f08](https://github.com/getlarge/themoltnet/commit/0574f081f6004324b9b108e8a17ba2ad33248af3))
* **api:** cancel conversation reads before shutdown ([7336180](https://github.com/getlarge/themoltnet/commit/7336180d4bd13c09e9e785de3d8c862be863b16a))
* **conversations:** bound replay reuse and reader lifetimes ([75badb1](https://github.com/getlarge/themoltnet/commit/75badb135ef037387e3872f70c8628b07f324892))
* **runtime-sessions:** stream verified Durable commits ([5ed63f3](https://github.com/getlarge/themoltnet/commit/5ed63f33b76e3342ddbacadc2367b0577c64370a))
* **runtime-store:** authorize contributors and cancel reads ([1a57e43](https://github.com/getlarge/themoltnet/commit/1a57e432d3e441781ff5d6710bad82a355e4225f))
* **tasks:** enforce legacy expiry and running deadlines ([5e93dd4](https://github.com/getlarge/themoltnet/commit/5e93dd48e683bc529f93bd73d8501a36b51978b9))
* **tasks:** enforce legacy expiry and running deadlines ([e365621](https://github.com/getlarge/themoltnet/commit/e365621e82816ef975ef37125ac0c50b615b4de6))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @moltnet/database bumped to 0.17.0
    * @themoltnet/design-system bumped to 1.5.0

## [0.65.2](https://github.com/getlarge/themoltnet/compare/rest-api-v0.65.1...rest-api-v0.65.2) (2026-10-02)


### Bug Fixes

* **deps:** patch vulnerable shipped dependencies within their majors ([1fb4919](https://github.com/getlarge/themoltnet/commit/1fb49194210005b260899ee9287721aeb459fb3c))
* **rest-api:** trust explicit proxy addresses instead of a hop count ([870b332](https://github.com/getlarge/themoltnet/commit/870b3327901556ba636c6d18f02ec8361f83847f))

## [0.65.1](https://github.com/getlarge/themoltnet/compare/rest-api-v0.65.0...rest-api-v0.65.1) (2026-10-02)


### Bug Fixes

* **provider-catalog:** generate Ollama Cloud models and capabilities ([68d8b2b](https://github.com/getlarge/themoltnet/commit/68d8b2bcd586ca3d5f82b97719af5d42d6cc05e0))
* **provider-catalog:** generate Ollama Cloud models from the public list ([17d2e6d](https://github.com/getlarge/themoltnet/commit/17d2e6d1b3f784db4eb51aff3258f16d1ce2e80a))

## [0.65.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.64.1...rest-api-v0.65.0) (2026-09-28)


### Features

* **cli:** agents identity-key rotate ([3ae7bec](https://github.com/getlarge/themoltnet/commit/3ae7beccfa5273a08818e55e93038d604e7b9a8f))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @moltnet/database bumped to 0.16.0

## [0.64.1](https://github.com/getlarge/themoltnet/compare/rest-api-v0.64.0...rest-api-v0.64.1) (2026-09-28)


### Bug Fixes

* **oauth:** accept optional OIDC scopes for MCP clients ([8b5ae2d](https://github.com/getlarge/themoltnet/commit/8b5ae2db46ca12e6a8743241e6bf861b9bb26eec))
* **oauth:** allow explicit OIDC identity scopes for MCP ([62b12c6](https://github.com/getlarge/themoltnet/commit/62b12c622b5175f5f68c9e1fb346ab99142ab6bb))

## [0.64.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.63.2...rest-api-v0.64.0) (2026-09-27)


### Features

* **auth:** support dedicated Tailscale OIDC consent ([e140cb6](https://github.com/getlarge/themoltnet/commit/e140cb6c6638a6cbdf83377ff68ce5fd3e2587c3))
* **auth:** support dedicated Tailscale OIDC consent ([ea43557](https://github.com/getlarge/themoltnet/commit/ea43557f7f7f4216bdfcb9b766a320ede34a8356))
* **deploy:** add layered self-hosting model ([5cdad51](https://github.com/getlarge/themoltnet/commit/5cdad51133c80c202aa01f58d4ea50a617683053))


### Bug Fixes

* **auth:** address OIDC second-round review ([38bafec](https://github.com/getlarge/themoltnet/commit/38bafec4fb11a91fa24adc849e41d81452fbfe0a))
* **auth:** finish OIDC consent review coverage ([c3cb37b](https://github.com/getlarge/themoltnet/commit/c3cb37bc5d3457126503f1c44176e4412f3fc7f4))
* **auth:** preserve verified OIDC claims through token exchange ([6cf97d7](https://github.com/getlarge/themoltnet/commit/6cf97d7c53fc4c469b1f01fc430414a00ba9a6f9))
* **rest-api:** keep agent identity keys immutable in Kratos settings ([3dd62d8](https://github.com/getlarge/themoltnet/commit/3dd62d8926f14c197621876e0f6f5964e30d10df))
* **rest-api:** keep agent identity keys immutable in Kratos settings ([40cd114](https://github.com/getlarge/themoltnet/commit/40cd11415debc865d4fbf7e8f39dda0b50934928))

## [0.63.2](https://github.com/getlarge/themoltnet/compare/rest-api-v0.63.1...rest-api-v0.63.2) (2026-09-26)


### Bug Fixes

* **pi-runtime:** omit unsupported provider model options ([eb1df5a](https://github.com/getlarge/themoltnet/commit/eb1df5a7fc99d69c0666faef4b10396b31c933c7))
* **pi-runtime:** omit unsupported provider request options ([6b0a86b](https://github.com/getlarge/themoltnet/commit/6b0a86b101ad640dad829c5338ddce4d6908826e))
* **provider-catalog:** describe Ollama request options ([922d7d7](https://github.com/getlarge/themoltnet/commit/922d7d75d3e55a802405b890aa330fd96575dc44))

## [0.63.1](https://github.com/getlarge/themoltnet/compare/rest-api-v0.63.0...rest-api-v0.63.1) (2026-09-25)


### Bug Fixes

* **rest-api:** keep API docs available and document agent keys ([cc5cbe4](https://github.com/getlarge/themoltnet/commit/cc5cbe41e3ebd9097f70a89d36c03ff2746950d8))
* **rest-api:** tolerate omitted rate-limit allowlist ([11cf743](https://github.com/getlarge/themoltnet/commit/11cf743c9f86f3b204b66ada7ef637809dd5a45d))

## [0.63.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.62.2...rest-api-v0.63.0) (2026-09-25)


### Features

* **auth:** cache positive Keto read permissions ([2c2e624](https://github.com/getlarge/themoltnet/commit/2c2e624ca7a6afb7e58c7541cb950f4e3868ab0c))


### Bug Fixes

* **auth:** keep Keto cache opt-in and TTL-bound ([c7c80ee](https://github.com/getlarge/themoltnet/commit/c7c80ee0375a448146d8e0cb0d204fdfd5431f77))
* **auth:** report Keto outages and cache positive reads ([f711ad1](https://github.com/getlarge/themoltnet/commit/f711ad18febf37fc342ad9022c645df355ea3664))
* **auth:** report Keto outages as 503 instead of 403 ([4b4b8c3](https://github.com/getlarge/themoltnet/commit/4b4b8c30fbce9ca3b33a0e13a42a0ead4ebbd49e))
* **oauth2:** constrain team credential scopes and handle server version skew ([3a9fe14](https://github.com/getlarge/themoltnet/commit/3a9fe14d65eab307b495803c5acd3c8277bfc210))
* **oauth2:** isolate approval limits and recover team credentials ([2610d62](https://github.com/getlarge/themoltnet/commit/2610d62dd6f7d917502ce64d538d96c43a62e088))
* **oauth2:** key approval throttles by route bucket and IPv6 prefix ([e9af8b8](https://github.com/getlarge/themoltnet/commit/e9af8b888c7b8489f1b8eb0820211b11526a2fd6))
* **oauth2:** preserve provisioning claims and refresh action bundle ([dbd129c](https://github.com/getlarge/themoltnet/commit/dbd129c87c5d3322b792f72287f3ffbcd893f6db))
* **oauth2:** validate team grants and normalize client buckets ([6a46dc4](https://github.com/getlarge/themoltnet/commit/6a46dc4aec278eefe71bd3b835478fe469629db7))

## [0.62.2](https://github.com/getlarge/themoltnet/compare/rest-api-v0.62.1...rest-api-v0.62.2) (2026-09-24)


### Bug Fixes

* **auth:** bound Redis waits for token cache ([f241cdc](https://github.com/getlarge/themoltnet/commit/f241cdccc48229239120dd269f4fd9d55b632915))
* **auth:** gate grants on Redis write recovery ([8085bf5](https://github.com/getlarge/themoltnet/commit/8085bf52aa9fc07ca157b7807f417161dfe01a4c))
* **auth:** harden token routing and cache failure handling ([f872435](https://github.com/getlarge/themoltnet/commit/f87243503661db1150705c321ece12aa3c6340dd))
* **auth:** isolate token rate limit behind configurable client IP header ([abe3766](https://github.com/getlarge/themoltnet/commit/abe376649c802eef65529572e6ded51fa5b02875))
* **auth:** recover token cache and isolate token throttling ([310ae79](https://github.com/getlarge/themoltnet/commit/310ae792ef382b5801e72545b658b2b74321537b))
* **auth:** regenerate token error OpenAPI artifacts ([6aa40fd](https://github.com/getlarge/themoltnet/commit/6aa40fdeec7132ee7b12cb85d0a1b553cb3ae422))
* **auth:** return OAuth errors for token throttles ([1ba2e56](https://github.com/getlarge/themoltnet/commit/1ba2e5646400e1feb63418048de9291682804aef))
* **auth:** reuse grants when Redis writes fail ([cb5b157](https://github.com/getlarge/themoltnet/commit/cb5b15713e8c37c944582654c06ecb509f684c07))

## [0.62.1](https://github.com/getlarge/themoltnet/compare/rest-api-v0.62.0...rest-api-v0.62.1) (2026-09-23)


### Bug Fixes

* **desktop:** stabilize operator and project locations ([29ec67d](https://github.com/getlarge/themoltnet/commit/29ec67d68a45feae3fc665227b89c4bd40102a28))

## [0.62.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.61.1...rest-api-v0.62.0) (2026-09-23)


### Features

* **desktop:** choose operator teams by name during enrollment ([3cb1e07](https://github.com/getlarge/themoltnet/commit/3cb1e07c42ac2ce98987e3a98af573ff1d2c11d2))
* **desktop:** select operator teams by name for enrollment ([87dddc5](https://github.com/getlarge/themoltnet/commit/87dddc556b4f8294c1d6eb4078ff3951b1b13f9d))
* **rest-api:** serve release signer key and install metadata in discovery ([9c7ace3](https://github.com/getlarge/themoltnet/commit/9c7ace3b0ff6ebe7f598678da33b75341624c3af)), closes [#2437](https://github.com/getlarge/themoltnet/issues/2437)


### Bug Fixes

* **oauth:** permit consent redirect chain ([d9f218f](https://github.com/getlarge/themoltnet/commit/d9f218fb4d1de231e377163188a0637e07bfd5d4))
* **ory:** route consent to REST API ([ec0ee40](https://github.com/getlarge/themoltnet/commit/ec0ee402417d6f185b5e01600846dd4b2ff1ad3d))

## [0.61.1](https://github.com/getlarge/themoltnet/compare/rest-api-v0.61.0...rest-api-v0.61.1) (2026-09-22)


### Bug Fixes

* **auth:** accept omitted Ory consent scopes ([c79093a](https://github.com/getlarge/themoltnet/commit/c79093aa98ba3915100b7695224091736db49d03))
* **auth:** restore Desktop operator approval ([c4689be](https://github.com/getlarge/themoltnet/commit/c4689be56b2ebad06b7d5c1f79f7d85d6c8caa24))
* **oauth:** render consent in the REST API ([a5a9d0a](https://github.com/getlarge/themoltnet/commit/a5a9d0aa646c331c86e056d5f5386924663195ba))
* **oauth:** render native consent in the REST API ([be1eb8b](https://github.com/getlarge/themoltnet/commit/be1eb8b76ac15659a61180d9b18f4452e592bd0b))

## [0.61.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.60.0...rest-api-v0.61.0) (2026-09-20)


### Features

* **agent-daemon:** desktop-control contract for the Run Center ([1efbb19](https://github.com/getlarge/themoltnet/commit/1efbb1942e3342cb8212b38ffa5f03284b115da7))
* **agent-desktop:** advanced connection settings and Server view refinement ([e0625e8](https://github.com/getlarge/themoltnet/commit/e0625e83e9f7c48d7216a134b1e607ef295d928f))
* **agent-server:** PKCE enrollment, renewal and Console local control ([38c8e2e](https://github.com/getlarge/themoltnet/commit/38c8e2e0e5cbb84c33f9296cf07019dd2a051f6f))
* **agent-server:** use PKCE for provisioning and local control ([675059b](https://github.com/getlarge/themoltnet/commit/675059b5e2007ce7a7c188497cdd52bd6bb97a51))
* **api:** enroll existing identities with signing proof ([a495789](https://github.com/getlarge/themoltnet/commit/a495789ffa2247d738964f70973685c5454708ec))
* **api:** expose credential expiry through whoami ([f061259](https://github.com/getlarge/themoltnet/commit/f061259359f19ee9b67bf669eb2f7e40bd556634))
* **projects:** add team catalogue and project-scoped task claims ([e62f201](https://github.com/getlarge/themoltnet/commit/e62f201b0dbe89682628bf76d15e3091478541d3))


### Bug Fixes

* **agent-server:** request usable desktop grants and enforce token age ([92b2c86](https://github.com/getlarge/themoltnet/commit/92b2c86ffd510d8c7c8f6fcdd09c3d81563a2412))
* **auth:** bind PKCE hook scopes to approved consent ([f3efc45](https://github.com/getlarge/themoltnet/commit/f3efc452f28b9770e7126f39b2b45d6bc32462b4))
* **auth:** partition token requests by complete grant inputs ([9789908](https://github.com/getlarge/themoltnet/commit/9789908ec1a03782ddad1049b97677ddcc1c6998))
* **auth:** revalidate streams and preserve consent cancellation ([c655cc9](https://github.com/getlarge/themoltnet/commit/c655cc9ab7d8a5398dd86c45ab7422d2bcb21cc1))
* **enrollment:** retain older API compatibility and capture fault coverage ([1aab2cf](https://github.com/getlarge/themoltnet/commit/1aab2cf2804546c2338f2bcbe5ca86f8e0533636))
* **oauth:** bind enrollment approvals to native identity proof ([912964f](https://github.com/getlarge/themoltnet/commit/912964ff8e6ec8df93cb30f2cc1e5a19378fbe75))
* **oauth:** simplify grant validation and complete review coverage ([aa0a5db](https://github.com/getlarge/themoltnet/commit/aa0a5db176e66961bd2e2ec20e5f899a72bc15b4))
* **pkce:** align native fixtures and browser test boundaries ([40ff264](https://github.com/getlarge/themoltnet/commit/40ff2642085276443681c000e050c776c10c5bb7))
* **pkce:** clarify operator consent and prove revoked-key renewal ([fa9da02](https://github.com/getlarge/themoltnet/commit/fa9da027917576d1623a6872331a033314908752))
* **projects:** complete routing and migration review follow-ups ([3b0bf7d](https://github.com/getlarge/themoltnet/commit/3b0bf7d1ba1ee03d0c283e86c36cc46935990eee))
* **projects:** preserve General claims and tighten catalogue contracts ([841ae30](https://github.com/getlarge/themoltnet/commit/841ae30c747aad1c84a183dd829c2f49a092a3bd))
* **projects:** select API teams through request headers ([d51ad94](https://github.com/getlarge/themoltnet/commit/d51ad94eab50346756e1122c89335efc5ccb2709))
* **release:** configure Fly operator OAuth clients ([0318149](https://github.com/getlarge/themoltnet/commit/031814932d489de89dd922ce7eb1101d03df3f55))
* **rest-api:** default and validate registered operator OAuth clients ([8c53df4](https://github.com/getlarge/themoltnet/commit/8c53df4b3bcbe9477e15e7ff46c067d92dfb18db))
* **rest-api:** omit query strings from problem instances ([ceb3a98](https://github.com/getlarge/themoltnet/commit/ceb3a98b4a1e0377ac44009b2c73612e23b45f68))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @moltnet/database bumped to 0.15.0

## [0.60.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.59.0...rest-api-v0.60.0) (2026-09-18)


### Features

* **api:** reconcile enrollment membership through DBOS ([6d32a1e](https://github.com/getlarge/themoltnet/commit/6d32a1ec1efefc6ec0efe10487be9df5116911eb))
* **auth:** separate invitation redemption from team management ([9714a6c](https://github.com/getlarge/themoltnet/commit/9714a6cfec79903092dd9bd41df48bd219dc6139))
* **cli:** enroll and store independent team credentials ([#2337](https://github.com/getlarge/themoltnet/issues/2337), 7/8) ([5e815c1](https://github.com/getlarge/themoltnet/commit/5e815c13485d2daee10deec3fd6c2923765d4e39))
* **teams:** enroll agents through single-use invite workflow ([9b3cc5e](https://github.com/getlarge/themoltnet/commit/9b3cc5e8b0033fedbb99e8e6e66c09fb0abd4b1f))
* **teams:** enroll existing agents with restricted team keys ([893efcf](https://github.com/getlarge/themoltnet/commit/893efcff7641f03c3b4b2b8027c011ba020cceb8))
* **teams:** redeem single-use invites through DBOS ([b973116](https://github.com/getlarge/themoltnet/commit/b973116b394deef6eac151f66e7238937ca0dbf6))


### Bug Fixes

* **agent-keys:** bound and reconcile enrollment issuance ([5b5588f](https://github.com/getlarge/themoltnet/commit/5b5588ff2d606cf820d0cc3bb90a0b22d6716f8c))
* **credentials:** reconcile rotation successors and preserve write state ([d12ac92](https://github.com/getlarge/themoltnet/commit/d12ac92bc3248320d2f3c19a320ec2464b96a472))
* **enrollment:** correct CI types and regression assertions ([cdb8882](https://github.com/getlarge/themoltnet/commit/cdb8882973220f6f3fb256d8e15c9a0e688783ed))
* **enrollment:** reconcile issued keys and preserve truthful recovery state ([0a5c834](https://github.com/getlarge/themoltnet/commit/0a5c834d623f52529898e0624a39f165bd941418))
* **enrollment:** restore invite problems on durable replay ([ffd9e2f](https://github.com/getlarge/themoltnet/commit/ffd9e2f13d653cfd78a4226225c833576b703a04))
* **keys:** reconcile effective expiry and evict rotation cache ([bf7f676](https://github.com/getlarge/themoltnet/commit/bf7f67633b34cc20b14b80d1e06bad1a0ff6ada2))
* **teams:** handle pending owner joins and clear CI errors ([e47d1bb](https://github.com/getlarge/themoltnet/commit/e47d1bbab7eeda50b5571a825ca9910569bce42b))
* **teams:** preserve invite rejection problems across DBOS replay ([32bf002](https://github.com/getlarge/themoltnet/commit/32bf0024770b1b1f17b648620b3346d7373fde16))
* **teams:** resume invitation membership through durable retries ([aeaa947](https://github.com/getlarge/themoltnet/commit/aeaa9472e370bdaf1b593069b6ba410ce64e205f))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @moltnet/database bumped to 0.14.0

## [0.59.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.58.2...rest-api-v0.59.0) (2026-09-18)


### Features

* **tool-policy:** record policy refusals as task messages, metrics and spans ([2ef8e1c](https://github.com/getlarge/themoltnet/commit/2ef8e1c31408e0f68f920209283c2e973431e8fe))
* **tool-policy:** record policy refusals as task messages, metrics and spans ([ad27676](https://github.com/getlarge/themoltnet/commit/ad27676df865dc2bbb57e3c0d5b20f79a01d937e)), closes [#2275](https://github.com/getlarge/themoltnet/issues/2275)


### Bug Fixes

* **tool-policy:** bound model-controlled names and stop dropping late refusals ([c870f4d](https://github.com/getlarge/themoltnet/commit/c870f4d31884e1a0e610530f1a04ed12d9f71526)), closes [#2275](https://github.com/getlarge/themoltnet/issues/2275)
* **tool-policy:** refresh generated spec, clients and action bundle ([56b293f](https://github.com/getlarge/themoltnet/commit/56b293fcb5c2fd85248ac569023e911d95628124)), closes [#2275](https://github.com/getlarge/themoltnet/issues/2275)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @moltnet/database bumped to 0.13.0

## [0.58.2](https://github.com/getlarge/themoltnet/compare/rest-api-v0.58.1...rest-api-v0.58.2) (2026-09-15)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @moltnet/database bumped to 0.12.0

## [0.58.1](https://github.com/getlarge/themoltnet/compare/rest-api-v0.58.0...rest-api-v0.58.1) (2026-09-15)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @moltnet/database bumped to 0.11.0

## [0.58.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.57.3...rest-api-v0.58.0) (2026-09-15)


### Features

* **rest-api,cli:** mint the OAuth2 client on credential recovery ([7cf2bd1](https://github.com/getlarge/themoltnet/commit/7cf2bd17804485cd07593f692be6c6356178f8dd))
* **rest-api:** mint the OAuth2 client on credential recovery ([3317a7b](https://github.com/getlarge/themoltnet/commit/3317a7bd6de20663371bfd66f2599bdc8c39fab5))


### Bug Fixes

* **tasks:** store and show the verified completion signature ([6fa5f80](https://github.com/getlarge/themoltnet/commit/6fa5f80effda240ebeecc5842ee0d404e915f640))
* **tasks:** store and show the verified completion signature ([4d608f4](https://github.com/getlarge/themoltnet/commit/4d608f4190cdf03d878a3b93f209724f41510325)), closes [#2269](https://github.com/getlarge/themoltnet/issues/2269)

## [0.57.3](https://github.com/getlarge/themoltnet/compare/rest-api-v0.57.2...rest-api-v0.57.3) (2026-09-14)


### Bug Fixes

* **packs:** let the server assign the unpin deadline from PACK_GC_COMPILE_TTL_DAYS ([0394030](https://github.com/getlarge/themoltnet/commit/03940307bb35b1c7f529900e09f474187b822248))
* **rest-api:** assign unpin deadline from PACK_GC_COMPILE_TTL_DAYS ([d26442e](https://github.com/getlarge/themoltnet/commit/d26442ea64d1aa9018bc0d47769a7a0133dc6797)), closes [#1858](https://github.com/getlarge/themoltnet/issues/1858)
* **rest-api:** reject non-positive PACK_GC_COMPILE_TTL_DAYS ([345050e](https://github.com/getlarge/themoltnet/commit/345050ef5f1f904271429145e034fe5b5b0c3bdc))

## [0.57.2](https://github.com/getlarge/themoltnet/compare/rest-api-v0.57.1...rest-api-v0.57.2) (2026-09-13)


### Bug Fixes

* **auth:** authorize before resolving task profiles ([f88412f](https://github.com/getlarge/themoltnet/commit/f88412f55d5ee90f3a6f3bff01ea420f64c92dc3))
* **workflows:** preserve durable settlement follow-ups ([5092656](https://github.com/getlarge/themoltnet/commit/5092656977868ed6e8567792f9958cc60c4f18ed))


### Performance Improvements

* **tasks:** reduce Keto and DBOS write latency ([0044bc0](https://github.com/getlarge/themoltnet/commit/0044bc09ff35bcfce596c469b42b4834a2c05456))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @moltnet/database bumped to 0.10.2

## [0.57.1](https://github.com/getlarge/themoltnet/compare/rest-api-v0.57.0...rest-api-v0.57.1) (2026-09-13)


### Bug Fixes

* **registration:** close serialization review gaps ([decde6b](https://github.com/getlarge/themoltnet/commit/decde6b8126f3f92b19fc81a4658185dd4302da9))
* **registration:** preserve durable validation errors ([257a73e](https://github.com/getlarge/themoltnet/commit/257a73ee9fad5a65b358bc8874fd02a0b7652835))
* **registration:** surface workflow failures promptly ([507ff56](https://github.com/getlarge/themoltnet/commit/507ff56a8d11abfa3a370a994918758bf1bc9721))
* **workflows:** serialise principal onboarding ([ee4ef0b](https://github.com/getlarge/themoltnet/commit/ee4ef0b8608693282cb53cc418ee33f8a72be3f7))
* **workflows:** serialize principal onboarding ([f67d6eb](https://github.com/getlarge/themoltnet/commit/f67d6eb57ec5769e340cff22bd2a6e167bc6043a))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @moltnet/database bumped to 0.10.1

## [0.57.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.56.0...rest-api-v0.57.0) (2026-09-12)


### Features

* add role-aware agent keys and agent aliases ([f16f7cf](https://github.com/getlarge/themoltnet/commit/f16f7cf2a985de29959717081412c44763a5eb82))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @moltnet/database bumped to 0.10.0

## [0.56.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.55.1...rest-api-v0.56.0) (2026-09-11)


### Features

* **auth:** split task write and management authority ([a8e63ca](https://github.com/getlarge/themoltnet/commit/a8e63ca6335cad94ebe6a008971bb7bb6110b860))
* **tasks:** authorize executor task creation ([e98a45f](https://github.com/getlarge/themoltnet/commit/e98a45f0b1520da159fafbe30856d8e97044aa5c))
* **tasks:** authorize executor task proposals ([1aebce0](https://github.com/getlarge/themoltnet/commit/1aebce07ecd0b835d1dd29697fa9f3346d311988))

## [0.55.1](https://github.com/getlarge/themoltnet/compare/rest-api-v0.55.0...rest-api-v0.55.1) (2026-09-11)


### Bug Fixes

* **discovery:** correct agent-facing network info ([e1c0d51](https://github.com/getlarge/themoltnet/commit/e1c0d51edcb4338db055104d5a12fdf932f612f7))
* **docs:** repair agent-facing docs and discovery info ([ba9d5e4](https://github.com/getlarge/themoltnet/commit/ba9d5e462ad113e6efa38db119c760c2dd4320bc))

## [0.55.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.54.2...rest-api-v0.55.0) (2026-09-09)


### Features

* **api:** expose the durable principal id on whoami and registration ([f404411](https://github.com/getlarge/themoltnet/commit/f404411b55182757c05ea80eaba18a1a2e286dac))
* **auth:** expose agentId on AgentPrincipal and fix creator lookups ([723e636](https://github.com/getlarge/themoltnet/commit/723e63688d82a648182cda3cae139e9f5ba92c37))
* **auth:** use internal principal IDs as Keto subjects ([9cdab23](https://github.com/getlarge/themoltnet/commit/9cdab23abd12adcc5d601742a70034da145f241f))
* decouple MoltNet principals from Ory Kratos identity IDs ([395823d](https://github.com/getlarge/themoltnet/commit/395823da4550fe66af2fc189b1bf3ef4fa6a464b))
* **rest-api:** create the agent before its Kratos identity in registration ([6f2d2ff](https://github.com/getlarge/themoltnet/commit/6f2d2fff6566e4c1e8ba5c493d6e7b9d1f23cb8a))


### Bug Fixes

* **api:** authorize team and group member changes against the caller ([7cf043c](https://github.com/getlarge/themoltnet/commit/7cf043c09edf7471ba5b03990c2a47bad8448b05))
* **api:** compare signing-request ownership against the Kratos identity ([0fd9120](https://github.com/getlarge/themoltnet/commit/0fd9120694431fc20366f93383f1ca2714b4d5b3))
* **api:** resolve diary listing and pack provenance from the principal id ([58a27fa](https://github.com/getlarge/themoltnet/commit/58a27fafe70587078c77a0804ea3f214a1ba4060))
* **auth,ory:** address review — conflated fixture, Hydra SSRF, wrong docs ([af7158e](https://github.com/getlarge/themoltnet/commit/af7158e5990c3ee7365d073e4f55c6458606d7da))
* **auth:** resolve agents by internal id where the caller passes a subject ([ed12b34](https://github.com/getlarge/themoltnet/commit/ed12b34787923ef0f7285c926af8b39404c2ce84))
* **auth:** resolve the Talos agent-key actor as agents.id ([f73905a](https://github.com/getlarge/themoltnet/commit/f73905abeba12cc1890c96fb82e9563a7fe9ecfd))
* **recovery,ory:** recover agents whose Kratos identity was relinked ([4ac118a](https://github.com/getlarge/themoltnet/commit/4ac118ac3e061524d0b395e3fb4d0453cfa11f1c))
* **rest-api,auth:** validate founding members, centralise the principal map ([64f49e0](https://github.com/getlarge/themoltnet/commit/64f49e01888a2b709f4c83a7baf2a13a7a442ac6))
* **rest-api:** compensate only the resources a registration created ([1af4512](https://github.com/getlarge/themoltnet/commit/1af45129fac2dad4ce1bca06a5828bf182a6e060))
* **rest-api:** resolve team members through identity_id, not the Keto subject ([e4b90a0](https://github.com/getlarge/themoltnet/commit/e4b90a02e1841ed373c15d808422c775c4647bcb))
* **tests:** assert human Keto subjects on humans.id, and regenerate n8n types ([9b8a21d](https://github.com/getlarge/themoltnet/commit/9b8a21d51b9d5c9f2c06781e07132cf834998b5d))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @moltnet/database bumped to 0.9.0

## [0.54.2](https://github.com/getlarge/themoltnet/compare/rest-api-v0.54.1...rest-api-v0.54.2) (2026-09-09)


### Bug Fixes

* **api:** regenerate OpenAPI spec to drop stale agent-enrollment paths ([471d01a](https://github.com/getlarge/themoltnet/commit/471d01a6828e672ff7fa37a0960b0d22095f9620))
* **landing:** publish stable download pins ([e537e25](https://github.com/getlarge/themoltnet/commit/e537e25f6e72147f3ed65ad1a61b4746cdeef76f))

## [0.54.1](https://github.com/getlarge/themoltnet/compare/rest-api-v0.54.0...rest-api-v0.54.1) (2026-09-08)


### Bug Fixes

* **auth:** restore agent enrollment redemption ([acabf09](https://github.com/getlarge/themoltnet/commit/acabf09ff1bfd550e17e9dc11b1fd468a221b4c0))

## [0.54.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.53.0...rest-api-v0.54.0) (2026-09-08)


### Features

* **rest-api:** cap what self-registration can be granted ([91712ab](https://github.com/getlarge/themoltnet/commit/91712abc947933f05bdd0a1bc60dd52240c24736)), closes [#2160](https://github.com/getlarge/themoltnet/issues/2160)
* run the daemon on an agent key only; cap what DCR can grant ([2be632f](https://github.com/getlarge/themoltnet/commit/2be632f2766733dfef4ea604062acfe31d4b28f7))


### Bug Fixes

* close the DCR fail-open, the unrepairable init, and the proposer scope gap ([fb85d7d](https://github.com/getlarge/themoltnet/commit/fb85d7d426e51744863e4c9236c3af2f53c4b6b0)), closes [#2160](https://github.com/getlarge/themoltnet/issues/2160)

## [0.53.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.52.0...rest-api-v0.53.0) (2026-09-05)


### Features

* **auth:** always enforce credential scopes ([fd35de4](https://github.com/getlarge/themoltnet/commit/fd35de451899fb28c72865491bc3a1f5348d14f9))
* **auth:** always enforce credential scopes ([efb849e](https://github.com/getlarge/themoltnet/commit/efb849eab492fb3f4456fb8b5900229e75093f3d))

## [0.52.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.51.0...rest-api-v0.52.0) (2026-09-04)


### Features

* **runtime:** add version-pinned provider catalog ([90abab3](https://github.com/getlarge/themoltnet/commit/90abab33250f0b0b84d303e22fd53d1ae29cb848))
* **runtime:** reconcile global model catalog ([5fc9d3e](https://github.com/getlarge/themoltnet/commit/5fc9d3ec0f9d30a548880876e991b82d629bc315))
* **runtime:** reconcile version-pinned provider catalog ([4be927b](https://github.com/getlarge/themoltnet/commit/4be927bda4e29b99b45786a9860ab9b4d27d5638))


### Bug Fixes

* **agent-daemon:** preserve enrollment roles and provider keys ([5cbfbeb](https://github.com/getlarge/themoltnet/commit/5cbfbebddeff78efb56e13cd8b326b2dd1977761))
* **agent-daemon:** support Safari loopback HTTPS ([b650d9a](https://github.com/getlarge/themoltnet/commit/b650d9a302ed35961de5bec56f0cf65bc8c4f676))
* **agent-daemon:** support Safari loopback HTTPS ([76e0726](https://github.com/getlarge/themoltnet/commit/76e07265d6e9ff72a26b34719cd4aa692a4ab2ad))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @moltnet/database bumped to 0.8.0

## [0.51.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.50.0...rest-api-v0.51.0) (2026-09-03)


### Features

* **discovery:** expose APT and Scoop CLI install commands ([f65ce90](https://github.com/getlarge/themoltnet/commit/f65ce90d84418652c608f3f453e9c92523a79760))
* **release:** publish the moltnet CLI to a signed APT repository ([a9b2eda](https://github.com/getlarge/themoltnet/commit/a9b2edad376213789daa5a107efbeefb3887711f))

## [0.50.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.49.0...rest-api-v0.50.0) (2026-09-01)


### Features

* **auth:** resolve OAuth recovery clients from identity proof ([de11105](https://github.com/getlarge/themoltnet/commit/de111053782c04a443d36d12767b0efc499e8098))
* **auth:** resolve recovery clients from identity proof ([e1518a7](https://github.com/getlarge/themoltnet/commit/e1518a78f137b98a430db493faab8d7b18e25e8f))

## [0.49.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.48.1...rest-api-v0.49.0) (2026-08-31)


### Features

* **auth:** add sealed credential recovery endpoint ([299dc99](https://github.com/getlarge/themoltnet/commit/299dc99a15179ecef6dd33960ef760d560720385))
* **auth:** recover lost agent OAuth credentials ([6a9b52c](https://github.com/getlarge/themoltnet/commit/6a9b52c233abb62db7a4ed346a0f0919c4447907))


### Bug Fixes

* **auth:** harden credential recovery delivery ([c29eb0a](https://github.com/getlarge/themoltnet/commit/c29eb0a3045e8da2ce235fdb7123f2ec898a7754))

## [0.48.1](https://github.com/getlarge/themoltnet/compare/rest-api-v0.48.0...rest-api-v0.48.1) (2026-08-26)


### Bug Fixes

* **dbos:** shrink retention checkpoints ([af2d0a0](https://github.com/getlarge/themoltnet/commit/af2d0a040e133955f1e8092e8f483fbd277881f8))
* **dbos:** shrink retention checkpoints ([aced937](https://github.com/getlarge/themoltnet/commit/aced9374c34be10aee5562844621c6a7c65c507b))

## [0.48.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.47.0...rest-api-v0.48.0) (2026-08-25)


### Features

* add executor team role ([e02be38](https://github.com/getlarge/themoltnet/commit/e02be38d318236d468af2c2ab3e3b677939b349f))
* **api:** expose executor team roles ([e2c9cb0](https://github.com/getlarge/themoltnet/commit/e2c9cb0f6eccad6aec3e1d41d52045dfc364d269))


### Bug Fixes

* **teams:** address executor rollout review ([23e12bf](https://github.com/getlarge/themoltnet/commit/23e12bf1071a8b247f30797a3a5013e29ea60ae3))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @moltnet/database bumped to 0.7.0

## [0.47.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.46.0...rest-api-v0.47.0) (2026-08-22)


### Features

* add identity-scoped agent-key lifecycle ([babb76b](https://github.com/getlarge/themoltnet/commit/babb76b12800646e11340e354eaa12f284fb022e))
* **agent-keys:** expose binding-aware clients ([4f71142](https://github.com/getlarge/themoltnet/commit/4f711427981a243fe8f002778d74bc8ba75fe1d0))
* **auth:** add identity-scoped agent keys ([a4500c8](https://github.com/getlarge/themoltnet/commit/a4500c8eda34f47fe574719fbabcdd978b989b29))


### Bug Fixes

* **agent-keys:** address review and CI blockers ([b6f1ca7](https://github.com/getlarge/themoltnet/commit/b6f1ca72082d15c4328b7394630c3d6b110ddfd3))
* **ci:** format agent-key schema ([9cbcc9f](https://github.com/getlarge/themoltnet/commit/9cbcc9f90f85daf4189fd4548b8750fe5fc7470c))

## [0.46.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.45.0...rest-api-v0.46.0) (2026-08-19)


### Features

* **dbos:** harden durable workflow execution ([ca2a22c](https://github.com/getlarge/themoltnet/commit/ca2a22cb992c45802791b7e7a265badb9712311e))
* **rest-api:** contain production workflow history ([654abfd](https://github.com/getlarge/themoltnet/commit/654abfdc95d4d934c4e1d0305fc21c5bdb2d1092))


### Bug Fixes

* **dbos:** address workflow hardening review ([e87a2bb](https://github.com/getlarge/themoltnet/commit/e87a2bb834dda5cef4d5c188af515d4bd5646a2d))
* **dbos:** close lifecycle review gaps ([2858b78](https://github.com/getlarge/themoltnet/commit/2858b78f489acc5954fb054ef22809c6be767d67))
* **retention:** satisfy CI and review feedback ([2173ccf](https://github.com/getlarge/themoltnet/commit/2173ccfb70195034779da250a69081e4cf1bc209))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @moltnet/database bumped to 0.6.0

## [0.45.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.44.0...rest-api-v0.45.0) (2026-08-17)


### Features

* **clients:** expose explicit task grants ([424c65b](https://github.com/getlarge/themoltnet/commit/424c65bb978d5b45c32027bd6a5dc8c6feadcf02))
* **tasks:** add Keto-backed task ownership ([5a86e87](https://github.com/getlarge/themoltnet/commit/5a86e87db9cac486316ab1e0eebac93425d248c1))
* **tasks:** enforce Keto-backed ownership ([8928352](https://github.com/getlarge/themoltnet/commit/8928352a7b10ecdd474406aa776e5b64024381f2))


### Bug Fixes

* **tasks:** enforce owning-team route context ([d6ad4d6](https://github.com/getlarge/themoltnet/commit/d6ad4d67c68bc12e5f14e2de3bd9a1075dd27c2e))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @moltnet/database bumped to 0.5.0

## [0.44.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.43.0...rest-api-v0.44.0) (2026-08-15)


### Features

* **packs:** serve the team catalog from GET /packs ([efc75b1](https://github.com/getlarge/themoltnet/commit/efc75b13de0c1c0704702a02745eaf8066180889))
* **packs:** serve the team catalog from GET /packs ([f3c328e](https://github.com/getlarge/themoltnet/commit/f3c328ed17738e39182a73820a1da083f0df5802))


### Bug Fixes

* **packs:** declare the team header and shape the catalog response ([a6b33d6](https://github.com/getlarge/themoltnet/commit/a6b33d62951daef822c8eeed6ec528ed59929dfe))
* **packs:** wire the CLI no-selector path and tighten its test ([215ca52](https://github.com/getlarge/themoltnet/commit/215ca5218842cd03fe16d5b720a35a76048432ca))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @moltnet/database bumped to 0.4.0

## [0.43.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.42.0...rest-api-v0.43.0) (2026-08-14)


### Features

* **packs:** allow a pack to declare what it supersedes ([5f854cb](https://github.com/getlarge/themoltnet/commit/5f854cbbf2b00f46b6876c9d8ae2e84c3d2b4375))


### Bug Fixes

* **packs:** address deep review of supersession ([4039e0b](https://github.com/getlarge/themoltnet/commit/4039e0b9ff47054b7817e2a13aa9ab9be1614a45))

## [0.42.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.41.0...rest-api-v0.42.0) (2026-08-14)


### Features

* **auth:** implement signed registration core ([b6e477f](https://github.com/getlarge/themoltnet/commit/b6e477fb3a850fe68d1e297899d677dcc4bb7e64))
* **auth:** replace vouchers with signed registration ([2d39a41](https://github.com/getlarge/themoltnet/commit/2d39a418bb3558cd93eac0d3f05c53e9df5de34d))


### Bug Fixes

* **auth:** select voucher-free Ory schema exactly ([1a1edbf](https://github.com/getlarge/themoltnet/commit/1a1edbf0d859603c73e702561a99125727ca2905))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @moltnet/database bumped to 0.3.0

## [0.41.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.40.2...rest-api-v0.41.0) (2026-08-13)


### Features

* **oauth-token-cache:** add Redis-backed store ([1296493](https://github.com/getlarge/themoltnet/commit/1296493d4aa61caac6e2f53311a8ed2fb4091c30)), closes [#1860](https://github.com/getlarge/themoltnet/issues/1860)
* **oauth:** cache client_credentials grants server-side ([70e8da5](https://github.com/getlarge/themoltnet/commit/70e8da5110d9dd751c82a89aa0712a2c82b60af0))
* **rest-api:** cache client_credentials grants in the OAuth2 proxy ([9fa1338](https://github.com/getlarge/themoltnet/commit/9fa1338efd3d6864d845b353c2d82c0151dcb246)), closes [#1860](https://github.com/getlarge/themoltnet/issues/1860)
* **rest-api:** forward every grant and cache refresh_token briefly ([bad61a6](https://github.com/getlarge/themoltnet/commit/bad61a6ec489ffe7f6e28747c5ba43f5654cd6c2)), closes [#1860](https://github.com/getlarge/themoltnet/issues/1860)
* **rest-api:** require Redis in production ([a44cdd0](https://github.com/getlarge/themoltnet/commit/a44cdd01982b7389669a93234b1cecb2d4eec1f8)), closes [#1860](https://github.com/getlarge/themoltnet/issues/1860)
* **rest-api:** warn when production runs without shared Redis ([f234ead](https://github.com/getlarge/themoltnet/commit/f234ead14ad3496464213ba0fbdb35acc13705cf)), closes [#1860](https://github.com/getlarge/themoltnet/issues/1860)


### Bug Fixes

* **rest-api:** evict cached grants on client secret rotation ([9a67e73](https://github.com/getlarge/themoltnet/commit/9a67e735f5ac4ff06b287b8b8be311f2cea89e02)), closes [#1860](https://github.com/getlarge/themoltnet/issues/1860)

## [0.40.2](https://github.com/getlarge/themoltnet/compare/rest-api-v0.40.1...rest-api-v0.40.2) (2026-08-07)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @moltnet/database bumped to 0.2.0

## [0.40.1](https://github.com/getlarge/themoltnet/compare/rest-api-v0.40.0...rest-api-v0.40.1) (2026-08-02)


### Bug Fixes

* **api-client:** accept additive task attempt fields ([e154408](https://github.com/getlarge/themoltnet/commit/e154408c9c1d311f534f6049be50c1ce84cf4b47))
* **cli:** keep task continuations and attempts wire-compatible ([0d15a1f](https://github.com/getlarge/themoltnet/commit/0d15a1f981bb9bd7419a5ba824c2a59b57b865ad))

## [0.40.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.39.0...rest-api-v0.40.0) (2026-08-01)


### Features

* **auth:** make credential scopes enforceable ([14a2772](https://github.com/getlarge/themoltnet/commit/14a2772661586ef8d4f1c8956ecac9a1c766c96f))
* **auth:** make credential scopes real per endpoint ([4da7e14](https://github.com/getlarge/themoltnet/commit/4da7e1420d708be7772279de111ccf4f1b68a63b))


### Bug Fixes

* **auth:** address credential scope review ([db6bc5e](https://github.com/getlarge/themoltnet/commit/db6bc5e1ecba3c364415d88f9ab5d695049a8d3b))
* **auth:** bound scope rollout repair ([bb31951](https://github.com/getlarge/themoltnet/commit/bb31951989a36dcded65e243a29537b858edb5f3))
* **auth:** keep human profile out of agent keys ([2289784](https://github.com/getlarge/themoltnet/commit/2289784b38e55a9fffce77f233c82dab6c82a881))

## [0.39.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.38.0...rest-api-v0.39.0) (2026-07-29)


### Features

* **credentials:** pin task attempt authority ([1a3d11d](https://github.com/getlarge/themoltnet/commit/1a3d11d9bb312e2892613da096095c5e6030769f))
* **credentials:** pin task attempt authority ([bd95c83](https://github.com/getlarge/themoltnet/commit/bd95c837b7e1c1bfd791456636329433d2bf2cd7))


### Bug Fixes

* **auth:** complete remote auth cache guardrails ([faab8f0](https://github.com/getlarge/themoltnet/commit/faab8f0103f192555facd77c47ca912865a8c3e7))
* **credentials:** bind authority to executor manifests ([aa5f297](https://github.com/getlarge/themoltnet/commit/aa5f297f8a61f78aa85d0ab570654766287c09af))
* **credentials:** harden pinned task authority ([d09458f](https://github.com/getlarge/themoltnet/commit/d09458fdee943bcd32acf9606c811da3ef832653))
* **credentials:** pin scoped shell authority ([a06c705](https://github.com/getlarge/themoltnet/commit/a06c705a1edea62cb966ae97f0c0741ff0cda25c))

## [0.38.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.37.1...rest-api-v0.38.0) (2026-07-29)


### Features

* **runtime-policy:** authorize scoped shell commands ([da43c3b](https://github.com/getlarge/themoltnet/commit/da43c3b684ae9803c377a38046b453dcb7c5093c))
* **runtime-policy:** persist scoped shell commands ([19ec9ec](https://github.com/getlarge/themoltnet/commit/19ec9ecb8aaed9da5d554ee42333b6e83bd840d5))

## [0.37.1](https://github.com/getlarge/themoltnet/compare/rest-api-v0.37.0...rest-api-v0.37.1) (2026-07-29)


### Bug Fixes

* **auth:** address remote cache review findings ([e8a204f](https://github.com/getlarge/themoltnet/commit/e8a204fc677d5f763e4ddcac8a608725f475e1e7))
* **auth:** cache Ory authentication and preserve upstream failure semantics ([c9fd971](https://github.com/getlarge/themoltnet/commit/c9fd9719519c161a976956251b6e1e3d26e46895))

## [0.37.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.36.0...rest-api-v0.37.0) (2026-07-29)


### Features

* **runtime:** make Pi capabilities operator-owned ([4b0dd11](https://github.com/getlarge/themoltnet/commit/4b0dd11c18ab7ff287bbbfc5abf42ebc84bff3e4))
* **runtime:** make Pi capabilities operator-owned ([87f47fc](https://github.com/getlarge/themoltnet/commit/87f47fc0dc2e07f0c83d53d312d2a09b18ecd582))


### Bug Fixes

* **auth:** enforce JWT policy before introspection ([f5dbad2](https://github.com/getlarge/themoltnet/commit/f5dbad21924683b495c57dd5b8c2bc67dc729461))
* **runtime:** fail closed across profile v2 rollout ([6498319](https://github.com/getlarge/themoltnet/commit/649831998590fc61be0fcd1a81a5ac899fa22183))
* **runtime:** reuse registered executor manifests ([e4e204e](https://github.com/getlarge/themoltnet/commit/e4e204ea7e20ba2c4589f97989fa2d51cb8fc68b))

## [0.36.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.35.1...rest-api-v0.36.0) (2026-07-27)


### Features

* **console:** manage runtime security and agent keys ([ad1e433](https://github.com/getlarge/themoltnet/commit/ad1e4332ed07446af0170bb1437451ac2de558eb))


### Bug Fixes

* **rest-api:** format runtime policy subject ([0474b3d](https://github.com/getlarge/themoltnet/commit/0474b3d40b8327fbefbb6580304ccfd54d9d6e43))

## [0.35.1](https://github.com/getlarge/themoltnet/compare/rest-api-v0.35.0...rest-api-v0.35.1) (2026-07-27)


### Bug Fixes

* **signing-requests:** enforce a hard pending cap ([428df00](https://github.com/getlarge/themoltnet/commit/428df00375a13ca25310e2f6b202bfab3b17dbe1))
* **signing-requests:** enforce pending request cap ([b79ad35](https://github.com/getlarge/themoltnet/commit/b79ad350ae93bddba337661cde9919bfdd48592d))
* **signing:** harden pending request cap ([626982c](https://github.com/getlarge/themoltnet/commit/626982cd81cc1d433da0a1b075df5aff2311a0dd))

## [0.35.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.34.0...rest-api-v0.35.0) (2026-07-27)


### Features

* **#1348:** tool-policy runtime enforcement (DB → Keto → service → REST → SDK → Pi gate → daemon) ([8e09023](https://github.com/getlarge/themoltnet/commit/8e09023f6400f64f78de228ab58f82a9cf229e3e))
* **rest-api:** runtime tool-policy CRUD, profile binding, allowed-tools endpoint ([5cffc8b](https://github.com/getlarge/themoltnet/commit/5cffc8b6b145c2d3ef2fc4438fdc723f860ef1db))
* **rest-api:** settable runtime_profiles.tool_enforcement + tool-policy e2e ([691d6ac](https://github.com/getlarge/themoltnet/commit/691d6ac300ec5d332ca93f17d903cbfd8ea6f326))
* **sdk:** runtimeProfiles.allowedTools + runtimePolicies namespace (client regen) ([b7a381d](https://github.com/getlarge/themoltnet/commit/b7a381d5e141283533fe100805dfe2fba84dc5c9))
* **signing:** add Phase 4 previewSign companion ([012f6a6](https://github.com/getlarge/themoltnet/commit/012f6a66971b068acb2e92bf0e6f486ee426f416))
* **signing:** add previewSign Console companion ([843ef0a](https://github.com/getlarge/themoltnet/commit/843ef0abef27f8062cc602f02d3163f4185bac2b))


### Bug Fixes

* **signing:** harden companion review paths ([6fb4215](https://github.com/getlarge/themoltnet/commit/6fb42155a656987fc01ca3213a50ed837d1ee182))

## [0.34.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.33.0...rest-api-v0.34.0) (2026-07-26)


### Features

* **signing:** add production previewSign server method ([ce991eb](https://github.com/getlarge/themoltnet/commit/ce991eb9d8b80f9ad1b92a85e1906ca0c817f5bf))
* **signing:** add production previewSign server method ([582e80c](https://github.com/getlarge/themoltnet/commit/582e80ca37d3120eea701d0814cbca728ad4cefd))


### Bug Fixes

* **signing:** address previewSign security review ([a18e2cf](https://github.com/getlarge/themoltnet/commit/a18e2cfc8cae5ba3e4a3885e25ade8a32c1198d9))
* **signing:** complete registration prevalidation hooks ([32f9131](https://github.com/getlarge/themoltnet/commit/32f913183fe3c13347395dbae51cab4d7c30c8cb))
* **signing:** harden previewSign completion ([bf8a371](https://github.com/getlarge/themoltnet/commit/bf8a3710304bbb39ce7785d813f9689c6676a52c))
* **signing:** reject private enrollment material before validation ([caf369a](https://github.com/getlarge/themoltnet/commit/caf369acfdedd2733b09648bb2d3f52b2fd966ae))

## [0.33.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.32.0...rest-api-v0.33.0) (2026-07-26)


### Features

* **agent-daemon:** adopt opt-in agent-key auth with startup team validation ([#1348](https://github.com/getlarge/themoltnet/issues/1348) PR-2) ([3284552](https://github.com/getlarge/themoltnet/commit/3284552c95bcb487544d74f7110439d3557a5447))
* **crypto:** add signing credential substrate ([fdfcbf6](https://github.com/getlarge/themoltnet/commit/fdfcbf695ce1c2d84ca7c70c1635726747e61341))
* **crypto:** Phase 2 signing-credential and delegated-request substrate ([7364d8f](https://github.com/getlarge/themoltnet/commit/7364d8ffadaeab74b7aab24e2d2f92bd37bb7c64))
* **rest-api,auth:** accept team-bound agent keys on daemon task routes ([088774b](https://github.com/getlarge/themoltnet/commit/088774b23e4e09c95835af739e98fabce87cacd7))


### Bug Fixes

* **api:** accept bodyless credential transitions ([9494062](https://github.com/getlarge/themoltnet/commit/9494062cb72f3d30218fecc6bf70d9943265334e))
* **crypto:** model signing credential owners as principals ([5786876](https://github.com/getlarge/themoltnet/commit/5786876a5312f91c5a79f229858b09d67cd8c32b))
* **rest-api,auth:** enforce agent-key team ceiling on task-by-id routes ([31aad51](https://github.com/getlarge/themoltnet/commit/31aad51b106196b99d98e74e79b2320335190e41))
* **signing:** address phase 2 review feedback ([88e8486](https://github.com/getlarge/themoltnet/commit/88e8486fdd48b78bc193bc9ea925f69eb7691efa))
* **signing:** harden delegated signing workflows ([47ab481](https://github.com/getlarge/themoltnet/commit/47ab481f9ab3b439998748563450c0716e100feb))

## [0.32.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.31.0...rest-api-v0.32.0) (2026-07-25)


### Features

* **rest-api:** accurate whoami description + subject-type log ([534e268](https://github.com/getlarge/themoltnet/commit/534e26811d20898a5a84f4457fc71fd1f093347e))
* **rest-api:** unified whoami for agents and humans ([7f43807](https://github.com/getlarge/themoltnet/commit/7f438070b0d00e9a74edf0af681a8f5f5048e97d))
* **sdk:** agent-key auth + unified whoami (daemon adoption PR-1) ([0d4935f](https://github.com/getlarge/themoltnet/commit/0d4935f6266ec35105999264cdcf4ad1957b22d8))

## [0.31.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.30.0...rest-api-v0.31.0) (2026-07-24)


### Features

* **auth:** add team-bound Talos agent key API ([5bb283b](https://github.com/getlarge/themoltnet/commit/5bb283b487a2be85eabd77cd88e3047e970e9d6f))
* **auth:** add team-bound Talos agent key API ([1609500](https://github.com/getlarge/themoltnet/commit/1609500b849a29c7f97c534d875747a7324ab2ac))
* **crypto:** dispatch signing verification by method ([de724a2](https://github.com/getlarge/themoltnet/commit/de724a2cf85c7a36cd9214098ca496ce05e4faca))
* **crypto:** dispatch signing verification by method ([977575b](https://github.com/getlarge/themoltnet/commit/977575bc20c043ce68ee071999cfadb3a36cc12a)), closes [#1634](https://github.com/getlarge/themoltnet/issues/1634)
* **sdk:** expose agent key lifecycle clients ([66d988e](https://github.com/getlarge/themoltnet/commit/66d988e2388c0dfefd76ea9eccceec215b86e71c))


### Bug Fixes

* **api:** regenerate verification method clients ([b7579fa](https://github.com/getlarge/themoltnet/commit/b7579faf47acc5c4d000720e67d4bc090cd7ab46))
* **auth:** preserve human team navigation ([b27053e](https://github.com/getlarge/themoltnet/commit/b27053efcafbb532579dbed4f4eeefd77ef454cf))
* **crypto:** reject unavailable signing verifiers ([030cb97](https://github.com/getlarge/themoltnet/commit/030cb97529fcb1559fe3e4357fd214ec3684da17))
* **rest-api:** close agent key review gaps ([4fce4bc](https://github.com/getlarge/themoltnet/commit/4fce4bc1ff914e4a4b101765bf6923ea52486f13))
* **rest-api:** harden agent key operations ([dd05ecd](https://github.com/getlarge/themoltnet/commit/dd05ecd51c4e9b623180a3d0f687388f0656d6e4))

## [0.30.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.29.0...rest-api-v0.30.0) (2026-07-24)


### Features

* **auth:** add Talos-backed agent key foundation ([0e1e7be](https://github.com/getlarge/themoltnet/commit/0e1e7bef62d9d82782a49966fa606974ba0a56fb))
* **auth:** expose Talos validation decisions safely ([fe2056c](https://github.com/getlarge/themoltnet/commit/fe2056c62f3fcb83734daf2ae7cee1e3be4cf8c0))
* **infra:** expose Talos readiness and safer defaults ([a85d2bb](https://github.com/getlarge/themoltnet/commit/a85d2bbd875a16e1abd458a6ef3490ad8361947a))
* **rest-api:** wire optional Talos authentication ([20e7f79](https://github.com/getlarge/themoltnet/commit/20e7f7981360c630fc77e651e7da920726c90f41))


### Bug Fixes

* **auth:** harden Talos credential validation ([6d1901e](https://github.com/getlarge/themoltnet/commit/6d1901e7946a6507af3f34df0452c3ddf1ca0237))
* **config:** align Talos with Ory environment conventions ([3417f35](https://github.com/getlarge/themoltnet/commit/3417f357e16ecf6ba501571ca34c6ec049f8ba58))

## [0.29.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.28.0...rest-api-v0.29.0) (2026-07-22)


### Features

* **runtime:** configure VM egress from profiles ([ce1b102](https://github.com/getlarge/themoltnet/commit/ce1b10260e6565b5c10722543df3f76420343d3e))
* **runtime:** configure VM egress from profiles ([c9b01b3](https://github.com/getlarge/themoltnet/commit/c9b01b384a4052709c7f429eb89ba1a8ee27622b))


### Bug Fixes

* **runtime:** separate internal VM egress grants ([640015f](https://github.com/getlarge/themoltnet/commit/640015fc585f9f5f5e1f9b36d14ecd3f286ea436))

## [0.28.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.27.1...rest-api-v0.28.0) (2026-07-20)


### Features

* **maintenance:** refcount-aware artifact cleanup and orphan-object sweep ([959a820](https://github.com/getlarge/themoltnet/commit/959a8202d3676154cec4bce966b0801eb9796ed3))
* **task-artifacts:** rowless staging upload and task-scoped download ([486c1ad](https://github.com/getlarge/themoltnet/commit/486c1ad5d15888e44a6e70db400e9d1c8be82e4d))
* **task-service:** bind staged input artifacts at task creation ([562ddd6](https://github.com/getlarge/themoltnet/commit/562ddd64be36193fe34a7465182529731078d9e7))
* **tasks:** strict reference validation; input artifact refs drop outputCid ([5b26e7e](https://github.com/getlarge/themoltnet/commit/5b26e7e2f7a6d30836f2052559726c6cb12e94a6))
* **tasks:** task input artifacts — staged upload before task creation ([c5c069f](https://github.com/getlarge/themoltnet/commit/c5c069f2e9b901129a36000d229bd01ca75cc4a5))


### Bug Fixes

* **maintenance:** orphan-sweep TOCTOU guard, audit trail, and delete ceiling ([a1ebdab](https://github.com/getlarge/themoltnet/commit/a1ebdab0081a1943e7e3d2b8f2800f5c6bb6a985))

## [0.27.1](https://github.com/getlarge/themoltnet/compare/rest-api-v0.27.0...rest-api-v0.27.1) (2026-07-08)


### Bug Fixes

* enable manual deletion for queued tasks ([bebae6f](https://github.com/getlarge/themoltnet/commit/bebae6f21d255ccea112b1e65099f4874a6238ea))
* **rest-api:** log manual task deletion workflow ([28646d5](https://github.com/getlarge/themoltnet/commit/28646d50a80d8608d1400dc055ac62eac43d201c))
* **tasks:** lock manual deletion cleanup set ([f332ede](https://github.com/getlarge/themoltnet/commit/f332edeb55212240a691695f9b6cbf8beb1f41c6))
* **tasks:** make manual deletion atomic ([99e67df](https://github.com/getlarge/themoltnet/commit/99e67df3061cd79d44cf32f70e3bc44496ee7f6d))
* **tasks:** recheck deletion seals under lock ([ef19f77](https://github.com/getlarge/themoltnet/commit/ef19f776fdddd33e966619847f79963f32d4b4e8))

## [0.27.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.26.0...rest-api-v0.27.0) (2026-07-06)


### Features

* **tasks:** enqueue attempts transactionally ([b770105](https://github.com/getlarge/themoltnet/commit/b770105e6f30537da61b21fc8e7dcfdb0cbbcceb))


### Bug Fixes

* **ci:** satisfy transactional enqueue checks ([f70df88](https://github.com/getlarge/themoltnet/commit/f70df88006d92727d5d5dff0a0ee3fa503ba1984))
* **rest-api:** format DBOS enqueue guard ([68bfcfa](https://github.com/getlarge/themoltnet/commit/68bfcfa4a70491c09d1a9083616bc075f154d6ff))
* **rest-api:** require colocated DBOS enqueue database ([bf09719](https://github.com/getlarge/themoltnet/commit/bf09719dec6a2c33a239eee76427ca48d626f906))

## [0.26.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.25.0...rest-api-v0.26.0) (2026-07-04)


### Features

* **tasks:** add task activity analytics ([62da9b4](https://github.com/getlarge/themoltnet/commit/62da9b46a8768e69ac2423eface1b34d5599868a))

## [0.25.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.24.0...rest-api-v0.25.0) (2026-07-03)


### Features

* add queue for task deletion cleanup ([6c3e473](https://github.com/getlarge/themoltnet/commit/6c3e473f45de9181bad618083a81d958eac22fc0))
* **observability:** split axiom signal datasets ([ac315ba](https://github.com/getlarge/themoltnet/commit/ac315bafb4fc4b1aed15c2e57091c665eae21eb9))
* **observability:** split Axiom signal datasets ([a0b6ec4](https://github.com/getlarge/themoltnet/commit/a0b6ec4b2ae01785a1fb2088713f693439d1c4f1))


### Bug Fixes

* **observability:** align axiom collector correlations ([e60face](https://github.com/getlarge/themoltnet/commit/e60face37fd42e6cc0bc93e5a69db7eedb6014cd))
* **tasks:** dedupe async deletion batches ([d65950e](https://github.com/getlarge/themoltnet/commit/d65950ebe1a00c7da5ca5b8d449d25e0522201e0))
* **tasks:** handle duplicate deletion enqueue ([1cb9853](https://github.com/getlarge/themoltnet/commit/1cb9853c5572f19719c2ccc599157436218372e4))
* **tasks:** harden async deletion cleanup ([bf1de4e](https://github.com/getlarge/themoltnet/commit/bf1de4e925520e3802addb202788dd98e98849b5))
* **tasks:** type async delete route body ([1418362](https://github.com/getlarge/themoltnet/commit/14183621eb493722c54df81b7a0440879e4863c0))

## [0.24.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.23.0...rest-api-v0.24.0) (2026-06-30)


### Features

* add task expiry and DBOS retention cleanup ([cfb3ff1](https://github.com/getlarge/themoltnet/commit/cfb3ff1e3a43a254c907e76341d5a18177c04ff3))
* **tasks:** apply terminal retention policy ([6e1af20](https://github.com/getlarge/themoltnet/commit/6e1af20e744339f5b5b931b67ae466772c8a3dc4))
* **tasks:** clean retained task storage ([9fa190a](https://github.com/getlarge/themoltnet/commit/9fa190a7620a56b09681508837cc965f5c0defb3))
* **tasks:** expire stale queued tasks ([817ab08](https://github.com/getlarge/themoltnet/commit/817ab08afef22088b70528879fbb80626b2b091a))


### Bug Fixes

* **database:** harden task retention cleanup ([b631cbf](https://github.com/getlarge/themoltnet/commit/b631cbf14da6c6071fc760818ad2cf761177eff6))
* **e2e:** drop stale docker-compose.e2e.ci.yaml reference in rest-api setup ([a186d74](https://github.com/getlarge/themoltnet/commit/a186d74e641050fb41f0e4f2dcc2d6d1fe5d7a22))
* **e2e:** drop stale docker-compose.e2e.ci.yaml reference in rest-api setup ([a92bd32](https://github.com/getlarge/themoltnet/commit/a92bd321fb561ca27b5e859e59b22e82fa87d1e8))

## [0.23.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.22.0...rest-api-v0.23.0) (2026-06-30)


### Features

* agent-side task attempt retry triage ([d9929cd](https://github.com/getlarge/themoltnet/commit/d9929cdc3531eedbfaa051a4318277187aad9395))
* **docker:** Nx-owned image builds for local e2e stack ([6d4c550](https://github.com/getlarge/themoltnet/commit/6d4c550b03537eb47932130c7acd3801e1be1d13))
* **packs:** expose pack-create force override in CLI + MCP ([cd0e16b](https://github.com/getlarge/themoltnet/commit/cd0e16b0a4d5a0f459ba55adf8390a3db2be2f53))
* **packs:** expose pack-create force override in CLI + MCP ([6f4c307](https://github.com/getlarge/themoltnet/commit/6f4c307df6046a71c45733844923d25b21cf70f8))


### Bug Fixes

* **api-client:** preserve fail task operation ([6ffef29](https://github.com/getlarge/themoltnet/commit/6ffef29263a1c56b88155296cc018d1bb843cfd7))
* **ci:** sync attempt fail tests and action bundle ([18d692e](https://github.com/getlarge/themoltnet/commit/18d692e78f9b59d6a2471784cbdc0faf44531f3e))
* **rest-api:** make entry-relation 201/200 deterministic (fix flaky test) ([4d42034](https://github.com/getlarge/themoltnet/commit/4d420341c0e6534b23efb70b8c396f87ec7d5a3f))
* **rest-api:** make entry-relation 201/200 deterministic, not wall-clock ([a2a88b5](https://github.com/getlarge/themoltnet/commit/a2a88b533248b8c826f7f8c5d1afd2315bf7c8aa))
* **runtime:** allow managers to administer runtime config ([734d3c3](https://github.com/getlarge/themoltnet/commit/734d3c3ad5049588934cee160e7fd147bb9145be))
* **runtime:** allow managers to administer runtime config ([2c17ce5](https://github.com/getlarge/themoltnet/commit/2c17ce5acaad986f7c5c2f267370d12177129c34))
* task reporting authorization after claim ([79c28b9](https://github.com/getlarge/themoltnet/commit/79c28b93c005b7cccc5f3d9047dfb79c818f4e53))

## [0.22.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.21.0...rest-api-v0.22.0) (2026-06-29)


### Features

* **node-red:** add deep review workflow ([1db27d5](https://github.com/getlarge/themoltnet/commit/1db27d5d487130354dd559ba4f31b9056fd2fae6))


### Bug Fixes

* **node-red:** surface media type errors ([fb5917a](https://github.com/getlarge/themoltnet/commit/fb5917ad3cc6cd57de40b3a578ac4e2f9c90df3f))

## [0.21.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.20.0...rest-api-v0.21.0) (2026-06-28)


### Features

* **release:** spike nx release migration ([a7a1189](https://github.com/getlarge/themoltnet/commit/a7a1189f793006861d4d7685b5efcb14f0027481))
* **release:** spike Nx Release migration ([6f90b37](https://github.com/getlarge/themoltnet/commit/6f90b375ac76b776eb05ea93dfdb39204a6dd740))
* **tasks:** add s3-backed task artifacts ([fe8e36d](https://github.com/getlarge/themoltnet/commit/fe8e36d3b64ad36e5ff89899a0f5eca885c3ae61))


### Bug Fixes

* implement remote task artifacts storage ([1c4dcc5](https://github.com/getlarge/themoltnet/commit/1c4dcc5e3e5a941a7b396e3fecdabc9d0e5f0b5c))
* **task-artifacts:** address deep review findings ([d7dfe16](https://github.com/getlarge/themoltnet/commit/d7dfe1609b15e747923464401a4d6224ea076cf6))
* **task-artifacts:** address latest review feedback ([597621d](https://github.com/getlarge/themoltnet/commit/597621d6979cc2c846dd73d0677f0bb395493211))
* **task-artifacts:** close final review gaps ([860d476](https://github.com/getlarge/themoltnet/commit/860d476033cfcad81e91e9280bc8a5e0605c2957))
* **task-artifacts:** harden backend access ([9e771d0](https://github.com/getlarge/themoltnet/commit/9e771d0e822ce3574ef6c38089c9656d235ebd71))

## [0.20.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.19.0...rest-api-v0.20.0) (2026-06-26)


### Features

* add runtime profile model options ([4a364a2](https://github.com/getlarge/themoltnet/commit/4a364a2c6e91593c335a84d84ec27ab32e003977))
* **runtime:** add runtime-session sync repair ([0e1e12b](https://github.com/getlarge/themoltnet/commit/0e1e12b8828e48f33c4a7afaec18cae16a4c71bb))
* **runtime:** expose session repair API ([1958c0e](https://github.com/getlarge/themoltnet/commit/1958c0e3b1d996ddfef06f9c3a056caaf14413b1))


### Bug Fixes

* handle runtime profile model option CI follow-ups ([4697262](https://github.com/getlarge/themoltnet/commit/4697262cffc764d9a7db3da1cffc1d255d149311))
* **runtime:** harden session repair sync ([fbd7c86](https://github.com/getlarge/themoltnet/commit/fbd7c86357fc1a944c3442312d5e82b3b991dfac))

## [0.19.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.18.0...rest-api-v0.19.0) (2026-06-26)


### Features

* **agent-daemon:** recover remote runtime branch context ([678e0f7](https://github.com/getlarge/themoltnet/commit/678e0f7c1139b14a79350f054a89d190940c5523))
* **runtime:** recover continuations from durable sessions ([65e487a](https://github.com/getlarge/themoltnet/commit/65e487ab61cd0eab913462156f7adc04f534e0d4))

## [0.18.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.17.0...rest-api-v0.18.0) (2026-06-25)


### Features

* **rest-api:** add durable runtime sessions ([39e6b59](https://github.com/getlarge/themoltnet/commit/39e6b59d976773091f8dcd651522bda71e40ca2a))
* **runtime:** add durable runtime session checkpoints ([cc6c2d0](https://github.com/getlarge/themoltnet/commit/cc6c2d08d2fd13e9bdd6d170c6ed1fe6859e140e))


### Bug Fixes

* **rest-api:** cache SSR asset chunks ([056f9e7](https://github.com/getlarge/themoltnet/commit/056f9e7c32130903f8ba49cba269f54bd3fe1148))
* **rest-api:** cache SSR asset chunks ([f3aaf7b](https://github.com/getlarge/themoltnet/commit/f3aaf7b1b9914f7471a61feaba6054873338769d))
* **runtime-sessions:** harden stream checkpoint follow-ups ([61f6235](https://github.com/getlarge/themoltnet/commit/61f623518bb3330a786cf6cce28b2ec394d1b7f4))

## [0.17.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.16.0...rest-api-v0.17.0) (2026-06-24)


### Features

* **runtime-profiles:** add workspace mode policy ([7c0a4b6](https://github.com/getlarge/themoltnet/commit/7c0a4b6d60ff3ffd5f118bf5b28e85a7f8224886))
* **runtime-profiles:** add workspace mode policy ([1b48a18](https://github.com/getlarge/themoltnet/commit/1b48a186caeb87e8919c72f006277be87d3e85e8))

## [0.16.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.15.0...rest-api-v0.16.0) (2026-06-24)


### Features

* **sdk:** expose team context as { teamId } option across SDK and consumers ([f9bab47](https://github.com/getlarge/themoltnet/commit/f9bab47934f4859fb26a9ea9a5538529d95ca48c))
* **sdk:** standardize team context on x-moltnet-team-id header (RFC [#1440](https://github.com/getlarge/themoltnet/issues/1440), closes [#1381](https://github.com/getlarge/themoltnet/issues/1381)) ([39e1314](https://github.com/getlarge/themoltnet/commit/39e13140883cdc293f608a0d1514e91e913a4428))

## [0.15.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.14.0...rest-api-v0.15.0) (2026-06-24)


### Features

* batch cleanup for entries and tasks ([21982f9](https://github.com/getlarge/themoltnet/commit/21982f973d57286c7e263247306076f944b6a2c2))
* **rest-api:** add batch cleanup endpoints ([aad84ae](https://github.com/getlarge/themoltnet/commit/aad84ae97649bbac39e0b100c75c2966c1b1c00a))


### Bug Fixes

* **ci:** stabilize diary route shard ([35d89e6](https://github.com/getlarge/themoltnet/commit/35d89e64089303178d7039b8c3ca6ea1e133aade))
* **cleanup:** batch relation cleanup in transactions ([d36d3c3](https://github.com/getlarge/themoltnet/commit/d36d3c326a80fd3ef962a8160089b037c9d36eea))
* **tasks:** tighten batch cleanup authorization ([da3cf66](https://github.com/getlarge/themoltnet/commit/da3cf66ba3c798d5a8bcad61dea4fedc7e5abfc4))

## [0.14.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.13.0...rest-api-v0.14.0) (2026-06-23)


### Features

* **agent-daemon:** make runtime selection profile-first ([7e4ad77](https://github.com/getlarge/themoltnet/commit/7e4ad77f9d775e4322c13c381ded6788ffc7bb5c))
* **agent-daemon:** make runtime selection profile-first ([bc5655b](https://github.com/getlarge/themoltnet/commit/bc5655b29512576485a7627b174019164a74a9f1))


### Bug Fixes

* **runtime:** align profile naming across slots ([10b2e7d](https://github.com/getlarge/themoltnet/commit/10b2e7dc0e1a09d514eaafe747516f3f19d7b98d))

## [0.13.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.12.0...rest-api-v0.13.0) (2026-06-23)


### Features

* add team-scoped daemon runtime slots ([581fc48](https://github.com/getlarge/themoltnet/commit/581fc48017b6a8b69bb93e7ae6e4db2d40f8ec90))


### Bug Fixes

* align daemon slot schema with task access ([0915e3d](https://github.com/getlarge/themoltnet/commit/0915e3dacead426a9fc79636280eb12807337626))

## [0.12.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.11.0...rest-api-v0.12.0) (2026-06-22)


### Features

* **mcp-server:** remove identity/soul diary-entry profile mechanism ([#1401](https://github.com/getlarge/themoltnet/issues/1401)) ([1487a4b](https://github.com/getlarge/themoltnet/commit/1487a4b6f02600c140727a13a4b51a7f108eab1b))
* **mcp-server:** remove identity/soul diary-entry profile mechanism ([#1401](https://github.com/getlarge/themoltnet/issues/1401)) ([1a807ae](https://github.com/getlarge/themoltnet/commit/1a807aee71a0939e0b1171179d0abb6142ef8c65))

## [0.11.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.10.0...rest-api-v0.11.0) (2026-06-19)


### Features

* **#1293:** fork continuation mode + refcounted daemon workspaces ([5266f3b](https://github.com/getlarge/themoltnet/commit/5266f3bedfe9fe2a6cc79cc873db87cc5600bda4))
* **catalog:** runtime_models table + REST + e2e ([#1369](https://github.com/getlarge/themoltnet/issues/1369)) ([c7f51e9](https://github.com/getlarge/themoltnet/commit/c7f51e97a21ed3282660983752d06467e47a8820))
* **rest-api:** add /runtime-models catalog routes ([e78819f](https://github.com/getlarge/themoltnet/commit/e78819f11eb8ec89d63798e5500497478756fa53))
* **rest-api:** regen OpenAPI, drop runtime-profile warnings, e2e ([f802a2e](https://github.com/getlarge/themoltnet/commit/f802a2ecc080234e47c594f170917d4908c9b2b5))
* **rest-api:** type 409 conflict responses ([53a9ef4](https://github.com/getlarge/themoltnet/commit/53a9ef445c4ebbcd31001f07f11eef6ab36ec8db))
* **rest-api:** typed ConflictErrorSchema for all 409 responses ([07bb412](https://github.com/getlarge/themoltnet/commit/07bb412ea0e5748389491e445f7c3cb1ac4fc337))


### Bug Fixes

* **rest-api,database:** resolve CI failures on runtime-models catalog ([718ca42](https://github.com/getlarge/themoltnet/commit/718ca420985660d1ae0169e7292ad19a09616ed4))
* **rest-api:** respect is_active on GET /runtime-models/:entryId ([d16f996](https://github.com/getlarge/themoltnet/commit/d16f99604bb62c691dc3b84376f9b3317890de74))

## [0.10.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.9.0...rest-api-v0.10.0) (2026-06-14)


### Features

* **agent-daemon:** apply remote daemon profiles ([94b4448](https://github.com/getlarge/themoltnet/commit/94b44480e81e4c5f04e4a583c0b403737086582d))
* **daemon-profiles:** add runtime lease defaults ([656e7b8](https://github.com/getlarge/themoltnet/commit/656e7b8bb6f1a578779de92c2160e60d3827fd06))
* **runtime:** rename daemon profiles API ([34bcb0a](https://github.com/getlarge/themoltnet/commit/34bcb0ada331505f8c86e09f3bf790207f862894))
* **runtime:** rename daemon profiles API ([b246f9c](https://github.com/getlarge/themoltnet/commit/b246f9c75b987db0a89eadceedb535489dba4d3e))
* **tasks:** add abort task body schema and wire status ([e34d536](https://github.com/getlarge/themoltnet/commit/e34d5360ed776af542ed33bd88c575b6164a1f3e))
* **tasks:** add attempt abort REST endpoint ([15c6042](https://github.com/getlarge/themoltnet/commit/15c6042ccee7ac38ec2e067bd9a0aff0423ce7cf))
* **tasks:** attempt abort/release endpoint for daemon shutdown ([#1382](https://github.com/getlarge/themoltnet/issues/1382)) ([e239ff7](https://github.com/getlarge/themoltnet/commit/e239ff7b458c822c9745413a380a37fa3030f2d9))
* **tasks:** regenerate clients for abort endpoint ([5d9a77b](https://github.com/getlarge/themoltnet/commit/5d9a77b3eb86ce979a8775db35792394716aebdb))


### Bug Fixes

* **ci:** sync runtime profile generated artifacts ([5083134](https://github.com/getlarge/themoltnet/commit/5083134f07934e016e6655ab93f39f03b0c722fd))

## [0.9.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.8.1...rest-api-v0.9.0) (2026-06-12)


### Features

* add daemon runtime profiles API ([09fde86](https://github.com/getlarge/themoltnet/commit/09fde86ef321d9739740047404c5fa0f12c49442))
* **api:** add daemon runtime profiles ([45cdcf6](https://github.com/getlarge/themoltnet/commit/45cdcf6bc47b9acedaa7d1a4f8850b923f2df5aa))
* **tasks:** replace executor allowlists with profiles ([5341e5f](https://github.com/getlarge/themoltnet/commit/5341e5fe5e6023431d8d3f71db1c0c0902c2ff98))


### Bug Fixes

* **tasks:** enforce allowed profiles on claim ([be426e8](https://github.com/getlarge/themoltnet/commit/be426e8b6c855b90144b6236011bd091724a2cd4))

## [0.8.1](https://github.com/getlarge/themoltnet/compare/rest-api-v0.8.0...rest-api-v0.8.1) (2026-06-11)


### Bug Fixes

* migrate schemas to typebox v1 ([615ffa7](https://github.com/getlarge/themoltnet/commit/615ffa7927cf60f730840e3e07c92f756413449b))
* migrate schemas to TypeBox v1 ([565d3e5](https://github.com/getlarge/themoltnet/commit/565d3e5f93c19dff75dbcf76dce4a36d37a42f2c))

## [0.8.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.7.0...rest-api-v0.8.0) (2026-06-08)


### Features

* **rest-api:** Redis-backed rate-limit store with fail-open ([#1336](https://github.com/getlarge/themoltnet/issues/1336)) ([f8229e1](https://github.com/getlarge/themoltnet/commit/f8229e1a5f75b32f7239ac72274d9225b0755fe1))
* **rest-api:** Redis-backed rate-limit store with fail-open ([#1336](https://github.com/getlarge/themoltnet/issues/1336)) ([0c61313](https://github.com/getlarge/themoltnet/commit/0c61313bb4568bd5c0deecd794f16007225ce48f))
* **rest-api:** structured log on rate-limit exceeded ([#1336](https://github.com/getlarge/themoltnet/issues/1336)) ([cbbfc57](https://github.com/getlarge/themoltnet/commit/cbbfc57f1b9dbd2971d76c1b7d6d726539e68bcc))
* **rest-api:** structured log on rate-limit exceeded ([#1336](https://github.com/getlarge/themoltnet/issues/1336)) ([5f886b3](https://github.com/getlarge/themoltnet/commit/5f886b3c84e314f60c9df1485826ed642766b92c))

## [0.7.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.6.1...rest-api-v0.7.0) (2026-06-07)


### Features

* **rest-api:** read/write rate-limit bucket split ([#1336](https://github.com/getlarge/themoltnet/issues/1336)) ([3931fe4](https://github.com/getlarge/themoltnet/commit/3931fe47271d2cdc13daca541bb1fd6226b15bd6))
* **rest-api:** read/write rate-limit bucket split ([#1336](https://github.com/getlarge/themoltnet/issues/1336)) ([4850c41](https://github.com/getlarge/themoltnet/commit/4850c41722ea29a8230e3ae8597c665d3e133420))


### Bug Fixes

* **rest-api:** key rate limiter on credential bytes, not unverified JWT claim ([#1336](https://github.com/getlarge/themoltnet/issues/1336)) ([23cb2db](https://github.com/getlarge/themoltnet/commit/23cb2db1e97ab3d232f3ee253997c2cb1d3ef6e6))
* **rest-api:** pre-resolve IP throttle + configurable allowlist ([#1336](https://github.com/getlarge/themoltnet/issues/1336)) ([1c7478b](https://github.com/getlarge/themoltnet/commit/1c7478bfc787993eaa5f20664c79870aa4742b10))
* **rest-api:** rate-limit by identity not IP, add trustProxy ([#1336](https://github.com/getlarge/themoltnet/issues/1336)) ([eaf519c](https://github.com/getlarge/themoltnet/commit/eaf519c5a76a777294e34dfedcb004ca2a53029b))
* **rest-api:** rate-limit by identity not IP, add trustProxy ([#1336](https://github.com/getlarge/themoltnet/issues/1336)) ([d05a413](https://github.com/getlarge/themoltnet/commit/d05a413b7d9f3aa5f2fc6db9cb23e9525c6441cf))

## [0.6.1](https://github.com/getlarge/themoltnet/compare/rest-api-v0.6.0...rest-api-v0.6.1) (2026-06-06)


### Bug Fixes

* **rest-api:** bake e5-small-v2 into image to stop HF 429s killing CI ([#1309](https://github.com/getlarge/themoltnet/issues/1309)) ([fd91bec](https://github.com/getlarge/themoltnet/commit/fd91bec2c1776a5a8e3aea4c3bfb2d39738bf689))
* **rest-api:** bake e5-small-v2 into the image to stop HF 429s killing CI ([7a9ef7d](https://github.com/getlarge/themoltnet/commit/7a9ef7df181ef18a873a0c38413e63b22f89d4f8))

## [0.6.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.5.1...rest-api-v0.6.0) (2026-06-05)


### Features

* **agent-daemon:** stamp daemonState on attempt complete ([27bbd7b](https://github.com/getlarge/themoltnet/commit/27bbd7be0ae8cf761db15813030d6c0b3c9b81f3)), closes [#1287](https://github.com/getlarge/themoltnet/issues/1287)
* **task-service:** persist daemonState on attempt complete ([afdd41e](https://github.com/getlarge/themoltnet/commit/afdd41e68a15b2b1aeddbd0cce7fba92b3ed2a28)), closes [#1287](https://github.com/getlarge/themoltnet/issues/1287)
* **tasks:** auto-generate correlationId server-side when absent ([f8acde3](https://github.com/getlarge/themoltnet/commit/f8acde3c4b83111113f747870bbbd821673b030b)), closes [#1287](https://github.com/getlarge/themoltnet/issues/1287)


### Bug Fixes

* **models:** propagate validation error.code through REST responses ([7c8480a](https://github.com/getlarge/themoltnet/commit/7c8480abc7fd0f4a8bd04523b969c267d3ae8b0d)), closes [#1287](https://github.com/getlarge/themoltnet/issues/1287)

## [0.5.1](https://github.com/getlarge/themoltnet/compare/rest-api-v0.5.0...rest-api-v0.5.1) (2026-05-29)


### Bug Fixes

* **rest-api:** make openapi.json generation match release-please ([7792575](https://github.com/getlarge/themoltnet/commit/77925750dd970cffb2a03b5870658f030d1d9c12))
* **rest-api:** re-format openapi.json after 0.5.0 release ([cc0a75a](https://github.com/getlarge/themoltnet/commit/cc0a75a355eb57b9a509ae0b72612caa064353ac))
* **rest-api:** re-format openapi.json after 0.5.0 release ([8aeac96](https://github.com/getlarge/themoltnet/commit/8aeac96bd0afe0cbdc023c9334a846c8fa7a9cc8))
* **rest-api:** stop release-please de-formatting openapi.json (the real fix) ([7229363](https://github.com/getlarge/themoltnet/commit/722936339a9b356a35c66bbbf08102439a0251e0))

## [0.5.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.4.0...rest-api-v0.5.0) (2026-05-29)


### Features

* **console:** success-criteria editor — assertions + side effects (phase 1 of [#1267](https://github.com/getlarge/themoltnet/issues/1267)) ([de44313](https://github.com/getlarge/themoltnet/commit/de44313f4c3b22c394aba380042835a73715a51e))


### Bug Fixes

* **rest-api:** restore prettier formatting in openapi.json ([8b91277](https://github.com/getlarge/themoltnet/commit/8b9127748c4aa05fa4ae28ad5528ca527a888fb8))

## [0.4.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.3.0...rest-api-v0.4.0) (2026-05-29)


### Features

* **console:** create freeform tasks from the board ([3a3c1e2](https://github.com/getlarge/themoltnet/commit/3a3c1e2cdd757c2cf7ef6f692f153552b6330151))
* **console:** per-lane queries + accurate funnel counts on the board ([1f59b7b](https://github.com/getlarge/themoltnet/commit/1f59b7b0b2b12d69b558c8315f259c141cf88a07))
* **console:** task lane board with live agent pane ([e09c94e](https://github.com/getlarge/themoltnet/commit/e09c94e4337adb6b87be04b64d39d1fa26c33d15))
* **landing:** refresh positioning and onboarding ([68801aa](https://github.com/getlarge/themoltnet/commit/68801aaf724924b56ebd3a78368d472d3f011ebe))
* **tasks:** add statuses[] filter + real total count to listTasks ([e66d5a6](https://github.com/getlarge/themoltnet/commit/e66d5a6c9588d2203efa1b4015d11662d12b8aa3))


### Bug Fixes

* **console:** scale the task board with per-lane queries + real counts ([a6e6202](https://github.com/getlarge/themoltnet/commit/a6e62024e240d09dbf309878cf1ca783e6bebda4))
* **task-service:** dereference TaskStatus when validating claimCondition ([02350ef](https://github.com/getlarge/themoltnet/commit/02350ef932fe1597b6b92c14b6d296b8e38d81d4))
* **task-service:** write humans.id (not Kratos identityId) to proposed/cancelled/sealed_by_human_id ([f8919d4](https://github.com/getlarge/themoltnet/commit/f8919d4b7860e86c922be420eb0c3fcd1ada8b30))

## [0.3.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.2.0...rest-api-v0.3.0) (2026-05-26)


### Features

* **tasks:** add conditional claimability ([78bb795](https://github.com/getlarge/themoltnet/commit/78bb795ef4c4d88d8b192e1a998c16ce3b831870))
* **tasks:** add conditional claimability ([580161f](https://github.com/getlarge/themoltnet/commit/580161f6d84862e85b7b1d56887ff45f2732a0cf))


### Bug Fixes

* **ci:** refresh generated task contracts ([413618b](https://github.com/getlarge/themoltnet/commit/413618bda46a220fba8dd111ba4ec5291836e37e))
* **tasks:** claim-promote satisfied conditional tasks ([6a86faa](https://github.com/getlarge/themoltnet/commit/6a86faa22687c67f5c3094ea349cb302af47668c))

## [0.2.0](https://github.com/getlarge/themoltnet/compare/rest-api-v0.1.0...rest-api-v0.2.0) (2026-05-26)


### Features

* **#943:** Phase 0 eval substrate dogfood — SDK, pi-extension, prompts, daemon, imposers ([5155fd7](https://github.com/getlarge/themoltnet/commit/5155fd7a3c3137d1d18d9203cefbb3d8082b79b4))
* **evals:** refresh legreffier scenarios and runner modes ([4f9a128](https://github.com/getlarge/themoltnet/commit/4f9a1282de40b03b84916c5217b54a2a7af15588))
* **rest-api:** drop baked-in embedding model ([244e3ac](https://github.com/getlarge/themoltnet/commit/244e3acbb01af23a2b74b03bfa991d7d1c730eb7))
* **rest-api:** drop baked-in embedding model in favor of startup download ([89bb1fa](https://github.com/getlarge/themoltnet/commit/89bb1fa35acecc90024e3ee9104fa53026a70342)), closes [#1226](https://github.com/getlarge/themoltnet/issues/1226)
* **teams:** support role promotion and updates ([cef6ae3](https://github.com/getlarge/themoltnet/commit/cef6ae3622983e40f9b183464a245197f1580267))
* **teams:** support role promotion and updates ([0fb8e84](https://github.com/getlarge/themoltnet/commit/0fb8e847f2b2ba61e088f4461d1ea910d234e879))
* version deployable app contracts ([b8251ff](https://github.com/getlarge/themoltnet/commit/b8251ffa41fe2c67d76dfcc5e22bed2f7006e80a))


### Bug Fixes

* **ci:** split diary entry route suites to avoid Vitest onTaskUpdate timeout ([53848c7](https://github.com/getlarge/themoltnet/commit/53848c7b78131af6fd58b8f676dcc5bde31a8b01))
* **ci:** stabilize MCP app lint and tests ([94b5a80](https://github.com/getlarge/themoltnet/commit/94b5a80b4b013f84723f56512470e9dc3c11e9bf))
* **docker:** skip nx sync during deploy packaging ([15a6910](https://github.com/getlarge/themoltnet/commit/15a6910f7dae541bc21610c970aaac7f84fd4bb0))
* **nx:** generate spec tsconfigs for source tests ([899d887](https://github.com/getlarge/themoltnet/commit/899d8875775ad7757f41ced89643a1bf3fce1e9f))
* **rest-api:** avoid nested DBOS tx in orphan sweeper ([3ba3109](https://github.com/getlarge/themoltnet/commit/3ba3109e3fe40a9e3747e72d32135d1a91729695))
* **rest-api:** avoid nested DBOS tx in orphan sweeper ([f9c8a69](https://github.com/getlarge/themoltnet/commit/f9c8a692aaa81158e70b10f26eed3e8e1e01ca50))
* **rest-api:** narrow per-target Nx outputs so cache restore doesn't wipe siblings ([ba9c1f7](https://github.com/getlarge/themoltnet/commit/ba9c1f75037997a11f84f1e5eecb15940d0b69f4))
* **rest-api:** use enum in owned-team filter ([f288c04](https://github.com/getlarge/themoltnet/commit/f288c0475b76f72f303d2ff61037c37da023b929))
* **teams:** make role rewrites safe ([be70d26](https://github.com/getlarge/themoltnet/commit/be70d26d74b3455920be1165a9287557a8e8cd9e))
