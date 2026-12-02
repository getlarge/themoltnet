# Changelog

## [0.5.3](https://github.com/getlarge/themoltnet/compare/adaptive-review-action-v0.5.2...adaptive-review-action-v0.5.3) (2026-12-02)


### Bug Fixes

* **tools:** bound npm pack in check:pack and run it without tsx ([b502748](https://github.com/getlarge/themoltnet/commit/b5027488a7ea04f773899a61f48eba666a2d87c0))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-daemon bumped to 0.76.1
    * @themoltnet/pi-runtime bumped to 0.30.0
  * devDependencies
    * @themoltnet/agent-daemon-action bumped to 0.10.1

## [0.5.2](https://github.com/getlarge/themoltnet/compare/adaptive-review-action-v0.5.1...adaptive-review-action-v0.5.2) (2026-11-27)


### Bug Fixes

* **adaptive-review:** accept escaped PEM newlines ([#3089](https://github.com/getlarge/themoltnet/issues/3089)) ([190cbdc](https://github.com/getlarge/themoltnet/commit/190cbdcf9e78a13ac3a886eb8f8075bdb7a11cde))

## [0.5.1](https://github.com/getlarge/themoltnet/compare/adaptive-review-action-v0.5.0...adaptive-review-action-v0.5.1) (2026-11-27)


### Bug Fixes

* **tooling:** finalize matcher ranges and restore startup test budget ([b9bc580](https://github.com/getlarge/themoltnet/commit/b9bc580e21c483cc3a8d991cdd2b8b3e8850cd8c))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-daemon bumped to 0.76.0
    * @themoltnet/pi-runtime bumped to 0.29.5
  * devDependencies
    * @themoltnet/agent-daemon-action bumped to 0.10.0

## [0.5.0](https://github.com/getlarge/themoltnet/compare/adaptive-review-action-v0.4.2...adaptive-review-action-v0.5.0) (2026-11-27)


### Features

* **adaptive-review:** expose the complete standalone launcher ([588a9a9](https://github.com/getlarge/themoltnet/commit/588a9a9abbb14965cc5544459ff5f02815730459))
* **adaptive-review:** make Actions consume the standalone workflow ([fa21f21](https://github.com/getlarge/themoltnet/commit/fa21f21ebabb28ae8c10e5bceb84d6af5e72e3c4))
* **adaptive-review:** orchestrate complete reviews in Absurd ([355829d](https://github.com/getlarge/themoltnet/commit/355829d879e98aa568b51f1a8e2fbec88b050075))
* **adaptive-review:** run full orchestration as a standalone Absurd workflow ([adf7854](https://github.com/getlarge/themoltnet/commit/adf7854b8f7d497331fbd1a03ffef380f4bedea6))
* **adaptive-review:** supervise scoped worker pools and host credentials ([d0686b5](https://github.com/getlarge/themoltnet/commit/d0686b55655637e86bdbbd5e208e50a41873d138))


### Bug Fixes

* **actions:** keep adaptive review behind a neutral consumer contract ([e34c2cc](https://github.com/getlarge/themoltnet/commit/e34c2cca2958290b00b33f565440446e60eca3ca))
* **adaptive-review:** match project workers to task workspace strategies ([2f7949f](https://github.com/getlarge/themoltnet/commit/2f7949fd9cee53f2336de510f3b4b8bde0241718))
* **adaptive-review:** preserve recovery boundaries and route worker capacity ([1e2833d](https://github.com/getlarge/themoltnet/commit/1e2833de10c0829f5b0c309ba68e509e27ffaceb))
* **adaptive-review:** provide task-bound pinned diff access ([d07f132](https://github.com/getlarge/themoltnet/commit/d07f132bdfeeab054a503d59dcfef8013679993c))
* **adaptive-review:** supervise host workers and harden standalone execution ([018181b](https://github.com/getlarge/themoltnet/commit/018181b04094faa94e7b8b89f911c4742b978b8e))
* **github-agent:** share scoped renewable review authentication ([c67c131](https://github.com/getlarge/themoltnet/commit/c67c131801ec350da513f31a3ae46f749d9ad114))
* **review:** close Git diff option parsing before review arguments ([dccaf0e](https://github.com/getlarge/themoltnet/commit/dccaf0ee6ab5b1b420c69b287d804c2f6322edb1))
* **review:** match executable paths and own policy tests ([7bc5944](https://github.com/getlarge/themoltnet/commit/7bc59447792b532aa990315722a9203d9eb1d4ba))
* **review:** use scoped Bash Git diff inspection ([ffc5241](https://github.com/getlarge/themoltnet/commit/ffc524193b60d0d12eaecd062de0bb1dab9f67e4))
* **sandbox:** serialize snapshot builds across daemon processes ([7e16f3c](https://github.com/getlarge/themoltnet/commit/7e16f3c32dd7cae90992d9e1ca69bdc4abd8d6fd))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-daemon bumped to 0.75.0
    * @themoltnet/pi-runtime bumped to 0.29.4
  * devDependencies
    * @themoltnet/agent-daemon-action bumped to 0.9.0

## [0.4.2](https://github.com/getlarge/themoltnet/compare/adaptive-review-action-v0.4.1...adaptive-review-action-v0.4.2) (2026-11-19)


### Bug Fixes

* **docker:** align node base images with the 24.22.3 toolchain ([0b21f08](https://github.com/getlarge/themoltnet/commit/0b21f08a4e967d66d857f3c1685aa7ad309fedf8))

## [0.4.1](https://github.com/getlarge/themoltnet/compare/adaptive-review-action-v0.4.0...adaptive-review-action-v0.4.1) (2026-11-16)


### Bug Fixes

* **adaptive-review-action:** adopt published consumer pins ([bf6c8a5](https://github.com/getlarge/themoltnet/commit/bf6c8a54a3dddfe9568143224912c272c1564e93))
* **adaptive-review-action:** adopt published consumer pins ([fac7119](https://github.com/getlarge/themoltnet/commit/fac7119edd811f47b8f41b263e29df2d7eb240cf))
* **adaptive-review-action:** honor Nx build dependencies ([16e3213](https://github.com/getlarge/themoltnet/commit/16e32139ac1a1f54ee7d6d306343ad2b3bb2533b))
* **adaptive-review-action:** publish bundled workers with daemon updates ([eb1eae7](https://github.com/getlarge/themoltnet/commit/eb1eae78c8e5d3a377487e922211528797e13c53))
* **adaptive-review-action:** publish bundled workers with daemon updates ([601c951](https://github.com/getlarge/themoltnet/commit/601c951538809fb171cb7f61d805bddc7bc40925))
* **adaptive-review-action:** validate worker versions and consumer ownership ([f77d75b](https://github.com/getlarge/themoltnet/commit/f77d75bfedeb620171ead9ff129eb147fa30bc4c))

## [0.4.0](https://github.com/getlarge/themoltnet/compare/adaptive-review-action-v0.3.2...adaptive-review-action-v0.4.0) (2026-11-10)


### Features

* **adaptive-review:** persist coordinator recovery with Absurd ([0d3f359](https://github.com/getlarge/themoltnet/commit/0d3f359db0c6e8c6461525b135f6a0f55d98c170))


### Bug Fixes

* **adaptive-review:** enforce review recovery boundaries ([f536c39](https://github.com/getlarge/themoltnet/commit/f536c398027afaf2d6e6c93a5038e3d3e8e7275b))
* **adaptive-review:** expire inactive durable executions ([e002763](https://github.com/getlarge/themoltnet/commit/e002763149f7f9f69d9b100cfd5c87d1f4a16ff6))
* **adaptive-review:** refresh action runtime lock ([d62dbae](https://github.com/getlarge/themoltnet/commit/d62dbae51501af5f30d9613ade2669e3ba863515))
* **adaptive-review:** resolve Knip findings ([89192f8](https://github.com/getlarge/themoltnet/commit/89192f869d17a47467a9214a5f5e3a1535c302d2))
* **agent-daemon-action:** retry the bundle install and fall back to the GitHub API ([42b8a9c](https://github.com/getlarge/themoltnet/commit/42b8a9cbabb479236a515a5a6ea3c13900c9792a))
* **agent-daemon-action:** scope and bound release downloads ([feaa04f](https://github.com/getlarge/themoltnet/commit/feaa04f17d25b30d16afcb4726747f14e07dfe21))
* **ci:** refresh action runtime locks from staged sources ([b21ba86](https://github.com/getlarge/themoltnet/commit/b21ba864e542326394623493fb14dbc7c1d1329a))
* **deps:** update digest updates ([c65c077](https://github.com/getlarge/themoltnet/commit/c65c077a1599abea95b9ef45654d569dc0a96dc1))
* **deps:** update digest updates ([bd07640](https://github.com/getlarge/themoltnet/commit/bd07640029c4dedfc0705ee6fc124da232e31785))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-daemon bumped to 0.74.5
    * @themoltnet/pi-runtime bumped to 0.29.3

## [0.3.2](https://github.com/getlarge/themoltnet/compare/adaptive-review-action-v0.3.1...adaptive-review-action-v0.3.2) (2026-11-06)


### Bug Fixes

* **adaptive-review:** cap classifier dispatches after screening starts ([2307873](https://github.com/getlarge/themoltnet/commit/2307873390ddf105bcc4ac128d022ce07c4742d9))
* **adaptive-review:** run larger classifiers and bound output repairs ([a739450](https://github.com/getlarge/themoltnet/commit/a739450bf406d8fbc7a6f644198f821176e90d2f))

## [0.3.1](https://github.com/getlarge/themoltnet/compare/adaptive-review-action-v0.3.0...adaptive-review-action-v0.3.1) (2026-11-05)


### Bug Fixes

* **adaptive-review-action:** refresh runtime lock after daemon pin update ([0a3186b](https://github.com/getlarge/themoltnet/commit/0a3186bf1554bd1913800012bcbda4ec593682d9))
* **adaptive-review-action:** refresh runtime lock after knip cleanup ([044acef](https://github.com/getlarge/themoltnet/commit/044acefd09d3bd71af9cbda48a70b6521f2983a9))
* **adaptive-review:** provide complete citation repair feedback ([8cfbde5](https://github.com/getlarge/themoltnet/commit/8cfbde595339e7aa6feac55bbc0a4baa6bcabb2c))
* **adaptive-review:** provide complete citation repair feedback ([14c9b92](https://github.com/getlarge/themoltnet/commit/14c9b925a29649470fdbb9a795ab15298244df56))
* **agent-daemon-action:** authenticate latest release resolution ([4a04c15](https://github.com/getlarge/themoltnet/commit/4a04c151f4ba2db70495c255f67c84794ea34cb6))
* **agent-daemon-action:** authenticate latest release resolution ([2557fda](https://github.com/getlarge/themoltnet/commit/2557fda07940c1b831a77d7cd19a4d7fe98daeb3))
* **agent-eval:** reuse attempt evidence across scoring ([f9cb7e1](https://github.com/getlarge/themoltnet/commit/f9cb7e16b94761b0bb34b75018ced9ebeb55d7a3))
* **ci:** validate deadline cutoffs and open review findings ([41a64d2](https://github.com/getlarge/themoltnet/commit/41a64d2bdeffd5b57ae4b66c88ba004545991e88))
* **knip:** clear the unused-code and dependency backlog ([c8b7e27](https://github.com/getlarge/themoltnet/commit/c8b7e27124710f020b42a2842f94339803dfa219))
* **pi-runtime:** reserve task time for structured submission ([1096c20](https://github.com/getlarge/themoltnet/commit/1096c20f0419fd3e1e2b918a16b2c7c7d2b8ad28))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-daemon bumped to 0.74.4
    * @themoltnet/pi-runtime bumped to 0.29.2

## [0.3.0](https://github.com/getlarge/themoltnet/compare/adaptive-review-action-v0.2.1...adaptive-review-action-v0.3.0) (2026-11-01)


### Features

* **adaptive-review:** assess prior open findings on reruns ([8f0e4cd](https://github.com/getlarge/themoltnet/commit/8f0e4cd916a8f55e308b8fc54e9c91a3f58ed576))
* **adaptive-review:** assess prior open findings on reruns ([00dddee](https://github.com/getlarge/themoltnet/commit/00dddee660b3247750d44f4a12f533be592f89ad))


### Bug Fixes

* **adaptive-review:** clarify coverage and finding guidance ([2b6b19c](https://github.com/getlarge/themoltnet/commit/2b6b19cf342e7943c88872423c5eaa4936931749))
* **adaptive-review:** separate complexity assessments from findings ([92d64cd](https://github.com/getlarge/themoltnet/commit/92d64cd4d152f1b5c93d3407faec0ea292cd8ff7))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-daemon bumped to 0.74.3
    * @themoltnet/pi-runtime bumped to 0.29.1

## [0.2.1](https://github.com/getlarge/themoltnet/compare/adaptive-review-action-v0.2.0...adaptive-review-action-v0.2.1) (2026-10-31)


### Bug Fixes

* **adaptive-review-action:** refresh the runtime lock ([729f71e](https://github.com/getlarge/themoltnet/commit/729f71e8a2a4b29cc8011c17496a976bd832d726))
* **adaptive-review-action:** refresh the runtime lock ([a15ec4c](https://github.com/getlarge/themoltnet/commit/a15ec4c7d4358891959c24b02d04009a96ccdf55))

## [0.2.0](https://github.com/getlarge/themoltnet/compare/adaptive-review-action-v0.1.2...adaptive-review-action-v0.2.0) (2026-10-31)


### Features

* **adaptive-review:** investigate performance regressions ([780820b](https://github.com/getlarge/themoltnet/commit/780820b30e296d7ff89ff3b1777ad98cb1cd861b))
* **adaptive-review:** investigate performance regressions ([9485fc0](https://github.com/getlarge/themoltnet/commit/9485fc0497b9f3d77896f98b425ee07fc47077f3))
* **review:** add scoped diary context and preserve referenced findings ([3336013](https://github.com/getlarge/themoltnet/commit/3336013441d06ccad05b735433a82e37fec8a3f6))


### Bug Fixes

* **adaptive-review-action:** refresh released workflow runtime lock ([a951333](https://github.com/getlarge/themoltnet/commit/a951333cd61a36297a13a73a0159a41bcc13b1c1))
* **adaptive-review-action:** refresh workflow dependency runtime lock ([59fe52a](https://github.com/getlarge/themoltnet/commit/59fe52a88e349b239ef20f8bf93db55bb94b2026))
* **adaptive-review-action:** sync compatible daemon and action pins ([5aa08f1](https://github.com/getlarge/themoltnet/commit/5aa08f184734e29501a14f3af4e297da6b7114c1))
* **adaptive-review-action:** sync compatible daemon and action pins ([70e10b4](https://github.com/getlarge/themoltnet/commit/70e10b4614c55199b0ff9da2ef28926e2cdc2781))
* **adaptive-review:** align tests with rebased workspace conventions ([6960776](https://github.com/getlarge/themoltnet/commit/6960776fe1034bd497ac3ab350a3d7fb8f9f5b12))
* **adaptive-review:** preserve referenced concerns in summaries ([66a5827](https://github.com/getlarge/themoltnet/commit/66a5827589ce35450f99b6aa1a2d0298caac2420))
* **adaptive-review:** restore workflow pins and inferred CI tests ([ace4f98](https://github.com/getlarge/themoltnet/commit/ace4f98ba043ac4317cf799c04d7da4d7c685a9a))
* **adaptive-review:** retain performance finding history ([18284ff](https://github.com/getlarge/themoltnet/commit/18284ff696616e6ab16599692b3ef6bb2fc6dba5))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/agent-daemon bumped to 0.74.2
    * @themoltnet/pi-runtime bumped to 0.29.0

## [0.1.2](https://github.com/getlarge/themoltnet/compare/adaptive-review-action-v0.1.1...adaptive-review-action-v0.1.2) (2026-10-30)


### Bug Fixes

* **release:** refresh the adaptive-review runtime lock when syncing consumer pins ([05a8f74](https://github.com/getlarge/themoltnet/commit/05a8f740a31b779ac5a4d60970791c0485125c39))
* **release:** refresh the adaptive-review runtime lock when syncing consumer pins ([a0f603c](https://github.com/getlarge/themoltnet/commit/a0f603c37f14d74cd8e17986a6a9d376009daf7c))

## [0.1.1](https://github.com/getlarge/themoltnet/compare/adaptive-review-action-v0.1.0...adaptive-review-action-v0.1.1) (2026-10-30)


### Bug Fixes

* **adaptive-review:** give reruns prior finding context ([26a2f20](https://github.com/getlarge/themoltnet/commit/26a2f20480e22b6b8fffed86745d93de83c6473b))
* **adaptive-review:** label binary patches, skipped classifier, and footer accurately ([4796040](https://github.com/getlarge/themoltnet/commit/4796040ad72720b701a8766ed5a242524a7fca41))
* **adaptive-review:** label binary patches, skipped classifier, and footer accurately ([397a11b](https://github.com/getlarge/themoltnet/commit/397a11bfa0c2ddc67e2a988128cd1be25781598f))
* **adaptive-review:** preserve prior finding context across reruns ([e148d6b](https://github.com/getlarge/themoltnet/commit/e148d6bbfcf4b28a9a8a1dfc0f54ed92d698ff66))

## 0.1.0 (2026-10-30)


### Features

* **adaptive-review-action:** release the adaptive review under a major tag ([76be1ff](https://github.com/getlarge/themoltnet/commit/76be1ff4e1e758fb567435fdbf3f8d43327524a7))
* **adaptive-review-action:** release the adaptive review under a major tag ([9f26f17](https://github.com/getlarge/themoltnet/commit/9f26f17a65b6bfd0c8448b1f376e504861a00c3e))
* **adaptive-review:** record finding outcomes when a PR closes ([8c45fe5](https://github.com/getlarge/themoltnet/commit/8c45fe5794a72bd8dd412ebae417f21c04fdfe66))
* **adaptive-review:** record finding outcomes when a PR closes ([a5401e8](https://github.com/getlarge/themoltnet/commit/a5401e84c3796dc9f2fc9d1fff8437d7ec0d7310))


### Bug Fixes

* **adaptive-review-action:** exclude spec files from the lock and pin by SHA in docs ([e1865b5](https://github.com/getlarge/themoltnet/commit/e1865b5e9b006bfd769cabecbe9cde1f6c450f27))
* **adaptive-review:** make reruns reliable and expose incomplete coverage ([b3a805b](https://github.com/getlarge/themoltnet/commit/b3a805b0912b7ee313ceae585a7f9523cb753011))
* address review round 1 on adaptive review gates ([433d0a6](https://github.com/getlarge/themoltnet/commit/433d0a665613c89c5a9dd87bb92e759e59319acb)), closes [#2774](https://github.com/getlarge/themoltnet/issues/2774)
* **ci:** preserve adaptive review artifacts across reruns ([6887182](https://github.com/getlarge/themoltnet/commit/688718274dbcfabf73123a4bf61084e7019ddb8d))


### Performance Improvements

* **adaptive-review:** build the review action once per run ([2e8fa55](https://github.com/getlarge/themoltnet/commit/2e8fa55ad97bd20ba5acb9bc7fda84f877372ea9))
