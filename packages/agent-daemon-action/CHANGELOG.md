# Changelog

## [0.10.1](https://github.com/getlarge/themoltnet/compare/agent-daemon-action-v0.10.0...agent-daemon-action-v0.10.1) (2026-12-02)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.154.6

## [0.10.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-action-v0.9.0...agent-daemon-action-v0.10.0) (2026-11-27)


### Features

* **adaptive-review:** make Actions consume the standalone workflow ([fa21f21](https://github.com/getlarge/themoltnet/commit/fa21f21ebabb28ae8c10e5bceb84d6af5e72e3c4))
* **adaptive-review:** run full orchestration as a standalone Absurd workflow ([adf7854](https://github.com/getlarge/themoltnet/commit/adf7854b8f7d497331fbd1a03ffef380f4bedea6))


### Bug Fixes

* **actions:** keep adaptive review behind a neutral consumer contract ([e34c2cc](https://github.com/getlarge/themoltnet/commit/e34c2cca2958290b00b33f565440446e60eca3ca))
* **agent-daemon-action:** retry the bundle install and fall back to the GitHub API ([42b8a9c](https://github.com/getlarge/themoltnet/commit/42b8a9cbabb479236a515a5a6ea3c13900c9792a))
* **agent-daemon-action:** scope and bound release downloads ([feaa04f](https://github.com/getlarge/themoltnet/commit/feaa04f17d25b30d16afcb4726747f14e07dfe21))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.154.5

## [0.9.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-action-v0.8.2...agent-daemon-action-v0.9.0) (2026-11-27)


### Features

* **adaptive-review:** make Actions consume the standalone workflow ([fa21f21](https://github.com/getlarge/themoltnet/commit/fa21f21ebabb28ae8c10e5bceb84d6af5e72e3c4))
* **adaptive-review:** run full orchestration as a standalone Absurd workflow ([adf7854](https://github.com/getlarge/themoltnet/commit/adf7854b8f7d497331fbd1a03ffef380f4bedea6))


### Bug Fixes

* **actions:** keep adaptive review behind a neutral consumer contract ([e34c2cc](https://github.com/getlarge/themoltnet/commit/e34c2cca2958290b00b33f565440446e60eca3ca))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.154.4

## [0.8.2](https://github.com/getlarge/themoltnet/compare/agent-daemon-action-v0.8.1...agent-daemon-action-v0.8.2) (2026-11-10)


### Bug Fixes

* **agent-daemon-action:** retry the bundle install and fall back to the GitHub API ([42b8a9c](https://github.com/getlarge/themoltnet/commit/42b8a9cbabb479236a515a5a6ea3c13900c9792a))
* **agent-daemon-action:** retry the bundle install and fall back to the GitHub API ([36824a8](https://github.com/getlarge/themoltnet/commit/36824a89707e2dfd7902504762156b1054d67433))
* **agent-daemon-action:** scope and bound release downloads ([feaa04f](https://github.com/getlarge/themoltnet/commit/feaa04f17d25b30d16afcb4726747f14e07dfe21))

## [0.8.1](https://github.com/getlarge/themoltnet/compare/agent-daemon-action-v0.8.0...agent-daemon-action-v0.8.1) (2026-11-05)


### Bug Fixes

* **agent-daemon-action:** authenticate latest release resolution ([4a04c15](https://github.com/getlarge/themoltnet/commit/4a04c151f4ba2db70495c255f67c84794ea34cb6))
* **agent-daemon-action:** authenticate latest release resolution ([2557fda](https://github.com/getlarge/themoltnet/commit/2557fda07940c1b831a77d7cd19a4d7fe98daeb3))
* **agent-eval:** reuse attempt evidence across scoring ([f9cb7e1](https://github.com/getlarge/themoltnet/commit/f9cb7e16b94761b0bb34b75018ced9ebeb55d7a3))
* **knip:** clear the unused-code and dependency backlog ([c8b7e27](https://github.com/getlarge/themoltnet/commit/c8b7e27124710f020b42a2842f94339803dfa219))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.154.3

## [0.8.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-action-v0.7.1...agent-daemon-action-v0.8.0) (2026-10-31)


### Features

* **review:** add scoped diary context and preserve referenced findings ([3336013](https://github.com/getlarge/themoltnet/commit/3336013441d06ccad05b735433a82e37fec8a3f6))

## [0.7.1](https://github.com/getlarge/themoltnet/compare/agent-daemon-action-v0.7.0...agent-daemon-action-v0.7.1) (2026-10-30)


### Bug Fixes

* **agent-daemon:** remove repo-local Pi config fallback ([7933f48](https://github.com/getlarge/themoltnet/commit/7933f481ea95da82aca2d71fa2a1248438cafd79))

## [0.7.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-action-v0.6.6...agent-daemon-action-v0.7.0) (2026-10-28)


### Features

* **agent-action:** report spend for single and drain workers ([8ebcfac](https://github.com/getlarge/themoltnet/commit/8ebcfaccdd3abe326ebfb9cf8d6d7a557922ee82))
* **ci:** report agent workflow spend in summaries and comments ([b9c66c3](https://github.com/getlarge/themoltnet/commit/b9c66c3597843c751cf093247438c263cc0b33ca))


### Bug Fixes

* **agent-daemon-action:** isolate invocations and use daemon provider config ([eb81860](https://github.com/getlarge/themoltnet/commit/eb8186076c6040662a44c942f55623c8624ade96))
* **agent-daemon-action:** isolate invocations and use daemon provider config ([82cb7b5](https://github.com/getlarge/themoltnet/commit/82cb7b54060db00a3ed23ec3bae426f7c04f0d83))
* **agent-daemon:** clarify Pi repository config option name ([b5c6b72](https://github.com/getlarge/themoltnet/commit/b5c6b72f58d28caf300bf421cdabaf3a4a78fca9))
* **agent-daemon:** name repository config option positively ([b2f5c60](https://github.com/getlarge/themoltnet/commit/b2f5c6059fc48107a49e09509a95d312f22b81cf))
* **ci:** address review round 1 on workflow spend ([c55e203](https://github.com/getlarge/themoltnet/commit/c55e203e41c3f1bd133f0cfbb6ad9034a8a97727))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.154.2

## [0.6.6](https://github.com/getlarge/themoltnet/compare/agent-daemon-action-v0.6.5...agent-daemon-action-v0.6.6) (2026-10-26)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.154.1

## [0.6.5](https://github.com/getlarge/themoltnet/compare/agent-daemon-action-v0.6.4...agent-daemon-action-v0.6.5) (2026-10-19)


### Bug Fixes

* **agent-daemon-action:** pin created tasks to selected profile ([449fc13](https://github.com/getlarge/themoltnet/commit/449fc13dd304361e05c877a6610562b319778327))
* **agent-daemon-action:** pin task creation to the selected profile ([2f18654](https://github.com/getlarge/themoltnet/commit/2f1865466edd30b04d693f5a0742540c8f74fc7a))

## [0.6.4](https://github.com/getlarge/themoltnet/compare/agent-daemon-action-v0.6.3...agent-daemon-action-v0.6.4) (2026-10-14)


### Bug Fixes

* **actions:** publish bundles only through stable release tags ([1619c80](https://github.com/getlarge/themoltnet/commit/1619c80c952a774357de4b4a4d3fd64b58f8be2a))
* **actions:** publish bundles only through stable release tags ([c1e2c3e](https://github.com/getlarge/themoltnet/commit/c1e2c3e1d20e7403dd2d00ec1d6b1b621ffd5bb9))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.154.0

## [0.6.3](https://github.com/getlarge/themoltnet/compare/agent-daemon-action-v0.6.2...agent-daemon-action-v0.6.3) (2026-10-14)


### Bug Fixes

* **release:** recover action releases from release PR 2738 ([a617c74](https://github.com/getlarge/themoltnet/commit/a617c7476945a5b75585d8a468a2310f35565d09))
* **release:** recover action releases from release PR 2738 ([8dd5885](https://github.com/getlarge/themoltnet/commit/8dd588557b754cf74b059a435f5a91925bda3e75))

## [0.6.2](https://github.com/getlarge/themoltnet/compare/agent-daemon-action-v0.6.1...agent-daemon-action-v0.6.2) (2026-10-14)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.152.0

## [0.6.1](https://github.com/getlarge/themoltnet/compare/agent-daemon-action-v0.6.0...agent-daemon-action-v0.6.1) (2026-10-13)


### Bug Fixes

* **actions:** refresh release bundles and runtime locks ([61e0b2b](https://github.com/getlarge/themoltnet/commit/61e0b2bed41174176a9186f51384e31db675dec3))
* **actions:** refresh release bundles and runtime locks ([9a1a488](https://github.com/getlarge/themoltnet/commit/9a1a488ea48eb5c43b6f54b1225b43a5389752bc))

## [0.6.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-action-v0.5.0...agent-daemon-action-v0.6.0) (2026-10-13)


### Features

* **tools:** check bundled externals against declared dependencies ([53ae0f7](https://github.com/getlarge/themoltnet/commit/53ae0f7d07d6f2a26a19458d77a596152aee352e))
* **tools:** check bundled externals against declared dependencies ([9f7d6ba](https://github.com/getlarge/themoltnet/commit/9f7d6ba6b4d9c42e481da4ef84aa2390996c0149))
* **tools:** infer per-project secretlint targets ([27bd19d](https://github.com/getlarge/themoltnet/commit/27bd19d2ff4e6d1efa513845d28cb0b8a8607d3b))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.151.0

## [0.5.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-action-v0.4.0...agent-daemon-action-v0.5.0) (2026-10-12)


### Features

* **api:** add Durable storage and classification contracts [1/8] ([3ad3881](https://github.com/getlarge/themoltnet/commit/3ad3881d70de0a5491e3898f8bcf1cae0d95a260))
* **pi-runtime:** add Durable storage and execution [3/8] ([1c66b3b](https://github.com/getlarge/themoltnet/commit/1c66b3bfd5bed20b0999f191d3c8b9e94cf68a52))
* **tasks:** read and follow Durable conversations [6/8] ([8f2d932](https://github.com/getlarge/themoltnet/commit/8f2d9323f824436e1a29474c53833fbd6880c8c9))


### Bug Fixes

* **actions:** rebuild action bundles for runtime-store client ([d01a10b](https://github.com/getlarge/themoltnet/commit/d01a10b323bf3d8316d166045960ad8cd2d57449))
* **actions:** rebuild action bundles for runtime-store client ([92b3407](https://github.com/getlarge/themoltnet/commit/92b3407acd61e58154c5d7e0ec1c58bfa12ec859))
* **actions:** rebuild action bundles for runtime-store client ([db58b5f](https://github.com/getlarge/themoltnet/commit/db58b5f0986c7777c96133aab57fdaee212aedfe))
* **actions:** rebuild bundle from frozen dependencies ([98b56cf](https://github.com/getlarge/themoltnet/commit/98b56cfab29d5bb2b8faf42c21435bbb09d580a8))
* **agent-daemon-action:** apply Ollama role compat in CI ([8ba54f3](https://github.com/getlarge/themoltnet/commit/8ba54f3b703913929bbdbe0209983e1a617dab27))
* **providers:** configure Pi instruction role explicitly ([9f2105c](https://github.com/getlarge/themoltnet/commit/9f2105c07c28a45bf0ffabbc7cfe71abc86afd2e))
* **providers:** configure Pi instruction role explicitly ([5da0c52](https://github.com/getlarge/themoltnet/commit/5da0c52f3e35adb1772ee778af4214ceaeb79ae0))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.150.0

## [0.4.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-action-v0.3.4...agent-daemon-action-v0.4.0) (2026-10-06)


### Features

* **docs-impact-review:** configurable budgets and docs-first diff packing ([33ea6a5](https://github.com/getlarge/themoltnet/commit/33ea6a5d2a689ac6ef77e9a8f37e85246dbaf5d0))


### Bug Fixes

* **actions:** rebuild action bundles against main ([7d4aa1d](https://github.com/getlarge/themoltnet/commit/7d4aa1d7b4c739b0a73ef201d601f5d66b8aca23))

## [0.3.4](https://github.com/getlarge/themoltnet/compare/agent-daemon-action-v0.3.3...agent-daemon-action-v0.3.4) (2026-10-02)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.149.1

## [0.3.3](https://github.com/getlarge/themoltnet/compare/agent-daemon-action-v0.3.2...agent-daemon-action-v0.3.3) (2026-10-02)


### Bug Fixes

* **actions:** refresh action bundles ([63fca66](https://github.com/getlarge/themoltnet/commit/63fca66b8cc5cdb7117428851622e8cc594f491c))
* **actions:** refresh action bundles ([f21d258](https://github.com/getlarge/themoltnet/commit/f21d25815b976085b34eebd8622614bbaf117ae2))
* **ci:** refresh review action bundles after main update ([c2be13e](https://github.com/getlarge/themoltnet/commit/c2be13e986e9d3b289c67f2d51fd8a850182ab53))
* **release:** prepare bundles and Gondolin CLI pin on release PRs ([a434e27](https://github.com/getlarge/themoltnet/commit/a434e27a6d70b54e26971619e9d11890edad8938))
* **release:** prepare generated artifacts on release PRs ([49ff4d0](https://github.com/getlarge/themoltnet/commit/49ff4d0583b564650209831689cd47b4b9961189))
* **review:** use typed results for docs and complexity stages ([f67533d](https://github.com/getlarge/themoltnet/commit/f67533d7b4e270d8335c7200b0360d1e7b17ada7))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.149.0

## [0.3.2](https://github.com/getlarge/themoltnet/compare/agent-daemon-action-v0.3.1...agent-daemon-action-v0.3.2) (2026-10-01)


### Bug Fixes

* **ci:** configure review providers independently of repository Pi files ([61d45cb](https://github.com/getlarge/themoltnet/commit/61d45cb67853c607172dc60034201c762f66a91f))
* **ci:** isolate workflow providers without changing agent runtime ([efee2c8](https://github.com/getlarge/themoltnet/commit/efee2c81be5d8a6c531ce2a33ee043aeb918dfd6))
* **review:** document provider setup with concrete examples ([bde5dec](https://github.com/getlarge/themoltnet/commit/bde5decdade668bd818a1b292f665fd5e22b4c82))
* **review:** require workflow-owned providers and resolve installed daemon version ([3ac69e3](https://github.com/getlarge/themoltnet/commit/3ac69e31e8745445501d1318cea5049bb4188b14))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/sdk bumped to 0.148.0

## [0.3.1](https://github.com/getlarge/themoltnet/compare/agent-daemon-action-v0.3.0...agent-daemon-action-v0.3.1) (2026-09-30)


### Bug Fixes

* **agent-daemon-action:** skip mention dispatch in drain mode ([a1b79d0](https://github.com/getlarge/themoltnet/commit/a1b79d0977cd3fcead017dd5cbcd2d9e49192064))
* **agent-daemon-action:** skip mention dispatch in drain mode ([9592fc9](https://github.com/getlarge/themoltnet/commit/9592fc9f36b7ca044cd35a214f0b89cf604a1633))

## [0.3.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-action-v0.2.0...agent-daemon-action-v0.3.0) (2026-09-30)


### Features

* **agent-daemon-action:** configure model providers from a providers input ([cd8fd56](https://github.com/getlarge/themoltnet/commit/cd8fd56545c571ddcbcb3af70a111197e8e9214d))
* **agent-daemon-action:** configure model providers from a providers input ([4f9c4dc](https://github.com/getlarge/themoltnet/commit/4f9c4dcc16d4c0efed74e9e813bba6d0610bec85))


### Bug Fixes

* **agent-daemon-action:** harden the providers input against persistent stores ([c4a7cdb](https://github.com/getlarge/themoltnet/commit/c4a7cdb2f3bb5bbcce4079feb5584d2df0e2d708))
* **agent-daemon-action:** leave operator provider stores intact ([dffe7b9](https://github.com/getlarge/themoltnet/commit/dffe7b99d27db586a37ec6fb299e942077301558))
* **agent-daemon-action:** settle the providers input contract ([0d0309e](https://github.com/getlarge/themoltnet/commit/0d0309edc1fd707dfab50ea5669bdf97b0e4af2d))
* **release:** release GitHub Actions from one matrix job ([af8ee31](https://github.com/getlarge/themoltnet/commit/af8ee318f0fc108d29b52626201916eb0554c33d))

## [0.2.0](https://github.com/getlarge/themoltnet/compare/agent-daemon-action-v0.1.0...agent-daemon-action-v0.2.0) (2026-09-29)


### Features

* **agent-daemon-action:** enable KVM and cap drain polling backoff ([1b32e2b](https://github.com/getlarge/themoltnet/commit/1b32e2bce052b350df8791f1604be57ad6097eb5))
* **agent-daemon-action:** project-id input for project-scoped create and claim ([9cad79f](https://github.com/getlarge/themoltnet/commit/9cad79f1912ccf2734488640f08d23e6e903c4cf))
* **agent-daemon-action:** project-id input for project-scoped create and claim ([8243c56](https://github.com/getlarge/themoltnet/commit/8243c568d65427939f3c5c0ae021da258c0347b7))
* **review:** advisory docs-impact reviewer (app + CI workflow) ([4277715](https://github.com/getlarge/themoltnet/commit/427771527ae77a7cd1689959c45712ae9f2ad06c))


### Bug Fixes

* **agent-daemon-action:** normalise project-id whitespace across steps ([84860b8](https://github.com/getlarge/themoltnet/commit/84860b887b29b6fea2beac3f911883970d4fd84b))
* **release:** release agent-daemon-action with release-please ([30be511](https://github.com/getlarge/themoltnet/commit/30be5118667f7b5b3a57986e1417fc98952ad790))
* **release:** release agent-daemon-action with release-please ([28b8d16](https://github.com/getlarge/themoltnet/commit/28b8d169b32489993f76b315e5e4677ad9f15a78))
