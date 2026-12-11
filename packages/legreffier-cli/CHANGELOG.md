# Changelog

## [0.40.1](https://github.com/getlarge/themoltnet/compare/legreffier-v0.40.0...legreffier-v0.40.1) (2026-12-11)


### Bug Fixes

* **tools:** bound npm pack in check:pack and run it without tsx ([b502748](https://github.com/getlarge/themoltnet/commit/b5027488a7ea04f773899a61f48eba666a2d87c0))

## [0.40.0](https://github.com/getlarge/themoltnet/compare/legreffier-v0.39.0...legreffier-v0.40.0) (2026-10-13)


### Features

* **tools:** check bundled externals against declared dependencies ([53ae0f7](https://github.com/getlarge/themoltnet/commit/53ae0f7d07d6f2a26a19458d77a596152aee352e))

## [0.39.0](https://github.com/getlarge/themoltnet/compare/legreffier-v0.38.5...legreffier-v0.39.0) (2026-08-31)


### Features

* **agent-config:** add keys.private_key_ref as an exclusive alternative to private_key ([32683f3](https://github.com/getlarge/themoltnet/commit/32683f3c9d34992faa23eeaa5aeadc7c6ed2eb93))
* **credentials:** github.private_key_ref for GitHub App tokens ([#1833](https://github.com/getlarge/themoltnet/issues/1833), PR 3b) ([7d35ffa](https://github.com/getlarge/themoltnet/commit/7d35ffacfc94a5150a9ee4a42529ef76933f0ba2))
* **credentials:** Node secret provider write path ([#1833](https://github.com/getlarge/themoltnet/issues/1833), PR 1/4) ([3cf98f0](https://github.com/getlarge/themoltnet/commit/3cf98f0ab15abcb871879cbf7c96d5ee41681c5d))
* **legreffier-cli:** port and verify agents whose GitHub PEM is a secret reference ([9b51b92](https://github.com/getlarge/themoltnet/commit/9b51b92b2facd9068b67a43bb894238918fc60c5))
* **sdk:** add write, delete, and probe to the secret provider registry ([a6402a8](https://github.com/getlarge/themoltnet/commit/a6402a8f055be149fd495809b1750bb3d8d2dc23))
* **sdk:** resolve the identity seed through keys.private_key_ref in signing, encryption, and SSH export ([d558022](https://github.com/getlarge/themoltnet/commit/d5580220ee477e7029d42318ed4c0c39c81de1d3))


### Bug Fixes

* **legreffier-cli:** carry provider-backed GitHub PEMs through the full port flow ([3efbf26](https://github.com/getlarge/themoltnet/commit/3efbf261f7dd0efbb0d67a99f6eb799ff7022295))
* **legreffier-cli:** make keyring rollback unambiguous and report access failures ([b250290](https://github.com/getlarge/themoltnet/commit/b2502906763bd8ae7de8a7fa54acdf1c4361c05c))
* **legreffier:** retire legacy setup CLI ([b74f11f](https://github.com/getlarge/themoltnet/commit/b74f11fcd6739c6e6c543793f6273d94d68e79c0))
* **legreffier:** retire legacy setup CLI ([5346620](https://github.com/getlarge/themoltnet/commit/5346620a2bd31594e5defde5a92246b001315c87))
* **sdk:** harden credential resolution per review ([edcf46b](https://github.com/getlarge/themoltnet/commit/edcf46b82131dd6f9b1619d7535cbce06fb5f6f6))
* **sdk:** require probe, serialize ensure per key, and preserve changed on verify failure ([8c83ca4](https://github.com/getlarge/themoltnet/commit/8c83ca42b6702f7ab4ee7e387fb1b368c9b947d0))

## [0.38.5](https://github.com/getlarge/themoltnet/compare/legreffier-v0.38.4...legreffier-v0.38.5) (2026-08-26)


### Bug Fixes

* **legreffier:** gate secret guard on agent activation ([afe6cc9](https://github.com/getlarge/themoltnet/commit/afe6cc9cd3419c8bc9a4c3d56a27979a0f94c549))
* **legreffier:** gate secret guard on agent activation ([08f0584](https://github.com/getlarge/themoltnet/commit/08f05843588d433e461f99a63d95d3c815ac17c3))

## [0.38.4](https://github.com/getlarge/themoltnet/compare/legreffier-v0.38.3...legreffier-v0.38.4) (2026-08-25)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/github-agent bumped to 0.27.0
    * @themoltnet/sdk bumped to 0.137.0

## [0.38.3](https://github.com/getlarge/themoltnet/compare/legreffier-v0.38.2...legreffier-v0.38.3) (2026-08-22)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/sdk bumped to 0.136.0

## [0.38.2](https://github.com/getlarge/themoltnet/compare/legreffier-v0.38.1...legreffier-v0.38.2) (2026-08-19)


### Bug Fixes

* **dbos:** address workflow hardening review ([e87a2bb](https://github.com/getlarge/themoltnet/commit/e87a2bb834dda5cef4d5c188af515d4bd5646a2d))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/github-agent bumped to 0.26.1
    * @themoltnet/sdk bumped to 0.135.0

## [0.38.1](https://github.com/getlarge/themoltnet/compare/legreffier-v0.38.0...legreffier-v0.38.1) (2026-08-17)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/sdk bumped to 0.134.0

## [0.38.0](https://github.com/getlarge/themoltnet/compare/legreffier-v0.37.2...legreffier-v0.38.0) (2026-08-14)


### Features

* **auth:** replace vouchers with signed registration ([2d39a41](https://github.com/getlarge/themoltnet/commit/2d39a418bb3558cd93eac0d3f05c53e9df5de34d))
* **clients:** migrate signed registration consumers ([2d5f660](https://github.com/getlarge/themoltnet/commit/2d5f660c0bb3e98552d2953ae17cfde5439a7a98))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/sdk bumped to 0.133.0

## [0.37.2](https://github.com/getlarge/themoltnet/compare/legreffier-v0.37.1...legreffier-v0.37.2) (2026-08-13)


### Bug Fixes

* **credentials:** address self-review guard findings ([d7523e3](https://github.com/getlarge/themoltnet/commit/d7523e3005231f54d1698ed7fad8756397a8b45a))
* **credentials:** resolve credentials protection issues [#1877](https://github.com/getlarge/themoltnet/issues/1877) [#1868](https://github.com/getlarge/themoltnet/issues/1868) [#1867](https://github.com/getlarge/themoltnet/issues/1867) [#1824](https://github.com/getlarge/themoltnet/issues/1824) ([94bc1ff](https://github.com/getlarge/themoltnet/commit/94bc1ff8c386aa82cc629548bdb906f0af4528d2))
* **credentials:** resolve credentials protection issues [#1877](https://github.com/getlarge/themoltnet/issues/1877) [#1868](https://github.com/getlarge/themoltnet/issues/1868) [#1867](https://github.com/getlarge/themoltnet/issues/1867) [#1824](https://github.com/getlarge/themoltnet/issues/1824) ([2b85752](https://github.com/getlarge/themoltnet/commit/2b85752c3aa982e71a6993f4d4b905fddcf42807))
* formatting, codex adapter test, and go.mod sync for CI ([e4e9d32](https://github.com/getlarge/themoltnet/commit/e4e9d325a169b6502e4d9646904fbeece032795b))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/sdk bumped to 0.132.0

## [0.37.1](https://github.com/getlarge/themoltnet/compare/legreffier-v0.37.0...legreffier-v0.37.1) (2026-08-13)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/design-system bumped to 0.13.0

## [0.37.0](https://github.com/getlarge/themoltnet/compare/legreffier-v0.36.0...legreffier-v0.37.0) (2026-08-09)


### Features

* **credentials:** cut over to launch-time secrets ([0d349c5](https://github.com/getlarge/themoltnet/commit/0d349c580ba2ca1ed6b362bf56f6cf101247687e))
* **credentials:** cut over to launch-time secrets ([a6ec90c](https://github.com/getlarge/themoltnet/commit/a6ec90c35d8ce35077cf3ff45212824a3a0330af))


### Bug Fixes

* **credentials:** enforce canonical launch boundary ([b1a4f51](https://github.com/getlarge/themoltnet/commit/b1a4f510f723a3c19d55f1a194eb284f114ca58f))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/sdk bumped to 0.131.0

## [0.36.0](https://github.com/getlarge/themoltnet/compare/legreffier-v0.35.12...legreffier-v0.36.0) (2026-08-09)


### Features

* **cli:** add state-aware config migrations ([917e48e](https://github.com/getlarge/themoltnet/commit/917e48eafd0daef1690502636286f6258a5e89bf))
* **security:** guard local agent credentials ([6f8fc63](https://github.com/getlarge/themoltnet/commit/6f8fc6321ad3fa43926cca558d75735dd31d55d4))


### Bug Fixes

* **ci:** scope native keyring matrix with Nx ([28e9670](https://github.com/getlarge/themoltnet/commit/28e967090bcb6b0f931a99ef0da224ab4094f8ea))
* **cli:** close remaining secret guard bypasses ([4eaecf6](https://github.com/getlarge/themoltnet/commit/4eaecf6de691c0ecff1e6d5325f35d0a53594cf0))
* **legreffier:** gate secret hook installation ([b8cc482](https://github.com/getlarge/themoltnet/commit/b8cc482f26e3d79e0a5fa4b0b0b562298994d40a))
* **legreffier:** preflight guard capability ([b4ea27c](https://github.com/getlarge/themoltnet/commit/b4ea27c24807e05524e0d52ad5255dbe64bbd894))
* **legreffier:** resolve referenced OAuth secrets ([7a19136](https://github.com/getlarge/themoltnet/commit/7a191363e3b311efe20aa3ca6bc605aa485d6313))
* **legreffier:** validate referenced secrets before port ([0181076](https://github.com/getlarge/themoltnet/commit/0181076c8d6c946e25d5776fa28ffa32791fb944))
* **sdk:** load OS keyring providers lazily ([cb5765d](https://github.com/getlarge/themoltnet/commit/cb5765d57656576932105947fd7c90f6ecc3c067))
* **secrets:** harden provider boundaries ([704fe1d](https://github.com/getlarge/themoltnet/commit/704fe1d62fe5a9b3997a3bbca362955d91a144de))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @themoltnet/os-keyring bumped to 0.2.0
  * devDependencies
    * @themoltnet/github-agent bumped to 0.26.0
    * @themoltnet/sdk bumped to 0.130.0

## [0.35.12](https://github.com/getlarge/themoltnet/compare/legreffier-v0.35.11...legreffier-v0.35.12) (2026-08-01)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/github-agent bumped to 0.25.0

## [0.35.11](https://github.com/getlarge/themoltnet/compare/legreffier-v0.35.10...legreffier-v0.35.11) (2026-08-01)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/github-agent bumped to 0.24.22
    * @themoltnet/sdk bumped to 0.129.0

## [0.35.10](https://github.com/getlarge/themoltnet/compare/legreffier-v0.35.9...legreffier-v0.35.10) (2026-07-31)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/design-system bumped to 0.12.0

## [0.35.9](https://github.com/getlarge/themoltnet/compare/legreffier-v0.35.8...legreffier-v0.35.9) (2026-07-29)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/github-agent bumped to 0.24.21
    * @themoltnet/sdk bumped to 0.128.0

## [0.35.8](https://github.com/getlarge/themoltnet/compare/legreffier-v0.35.7...legreffier-v0.35.8) (2026-07-27)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/design-system bumped to 0.11.0

## [0.35.7](https://github.com/getlarge/themoltnet/compare/legreffier-v0.35.6...legreffier-v0.35.7) (2026-07-27)


### Bug Fixes

* **legreffier:** sync GitHub authorship rule generator ([1ee7725](https://github.com/getlarge/themoltnet/commit/1ee7725ee16cee98acc6ea12b22bb63df38c9f2f))
* **signing-requests:** enforce a hard pending cap ([428df00](https://github.com/getlarge/themoltnet/commit/428df00375a13ca25310e2f6b202bfab3b17dbe1))

## [0.35.6](https://github.com/getlarge/themoltnet/compare/legreffier-v0.35.5...legreffier-v0.35.6) (2026-07-27)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/github-agent bumped to 0.24.20
    * @themoltnet/sdk bumped to 0.127.0

## [0.35.5](https://github.com/getlarge/themoltnet/compare/legreffier-v0.35.4...legreffier-v0.35.5) (2026-07-26)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/github-agent bumped to 0.24.19
    * @themoltnet/sdk bumped to 0.126.0

## [0.35.4](https://github.com/getlarge/themoltnet/compare/legreffier-v0.35.3...legreffier-v0.35.4) (2026-07-26)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/github-agent bumped to 0.24.18
    * @themoltnet/sdk bumped to 0.125.0

## [0.35.3](https://github.com/getlarge/themoltnet/compare/legreffier-v0.35.2...legreffier-v0.35.3) (2026-07-25)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/design-system bumped to 0.10.1
    * @themoltnet/github-agent bumped to 0.24.17
    * @themoltnet/sdk bumped to 0.124.0

## [0.35.2](https://github.com/getlarge/themoltnet/compare/legreffier-v0.35.1...legreffier-v0.35.2) (2026-07-25)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/design-system bumped to 0.10.0
    * @themoltnet/github-agent bumped to 0.24.16
    * @themoltnet/sdk bumped to 0.123.0

## [0.35.1](https://github.com/getlarge/themoltnet/compare/legreffier-v0.35.0...legreffier-v0.35.1) (2026-07-24)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/github-agent bumped to 0.24.15
    * @themoltnet/sdk bumped to 0.122.0

## [0.35.0](https://github.com/getlarge/themoltnet/compare/legreffier-v0.34.7...legreffier-v0.35.0) (2026-07-24)


### Features

* centralize GitHub authorship guard ([dda7c8a](https://github.com/getlarge/themoltnet/commit/dda7c8a5f0c6c22831e181dc5dad86b6b12f59ed))
* **legreffier:** install GitHub authorship guard ([dcac5b0](https://github.com/getlarge/themoltnet/commit/dcac5b0173e07c2aafddaec1fb38db9dcde8e054))


### Bug Fixes

* **cli:** address authorship guard review ([153329e](https://github.com/getlarge/themoltnet/commit/153329e549de48750255fe919519445e5bbb8bbd))
* **cli:** harden GitHub authorship guard ([af14025](https://github.com/getlarge/themoltnet/commit/af140257564fb9d6a81de6d09ae2dd3fa06641c3))
* **legreffier:** register shared agent hooks ([5b00a55](https://github.com/getlarge/themoltnet/commit/5b00a55ad18e2e9834da042f4ad56f568d63e176))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/github-agent bumped to 0.24.14
    * @themoltnet/sdk bumped to 0.121.0

## [0.34.7](https://github.com/getlarge/themoltnet/compare/legreffier-v0.34.6...legreffier-v0.34.7) (2026-07-22)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/github-agent bumped to 0.24.13
    * @themoltnet/sdk bumped to 0.120.0

## [0.34.6](https://github.com/getlarge/themoltnet/compare/legreffier-v0.34.5...legreffier-v0.34.6) (2026-07-03)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/github-agent bumped to 0.24.12
    * @themoltnet/sdk bumped to 0.119.0

## [0.34.5](https://github.com/getlarge/themoltnet/compare/legreffier-v0.34.4...legreffier-v0.34.5) (2026-07-01)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/github-agent bumped to 0.24.11
    * @themoltnet/sdk bumped to 0.118.0

## [0.34.4](https://github.com/getlarge/themoltnet/compare/legreffier-v0.34.3...legreffier-v0.34.4) (2026-06-30)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/github-agent bumped to 0.24.10
    * @themoltnet/sdk bumped to 0.117.0

## [0.34.3](https://github.com/getlarge/themoltnet/compare/legreffier-v0.34.2...legreffier-v0.34.3) (2026-06-29)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/github-agent bumped to 0.24.9
    * @themoltnet/sdk bumped to 0.116.0

## [0.34.2](https://github.com/getlarge/themoltnet/compare/legreffier-v0.34.1...legreffier-v0.34.2) (2026-06-28)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/github-agent bumped to 0.24.8
    * @themoltnet/sdk bumped to 0.115.0

## [0.34.1](https://github.com/getlarge/themoltnet/compare/legreffier-v0.34.0...legreffier-v0.34.1) (2026-06-26)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/github-agent bumped to 0.24.7
    * @themoltnet/sdk bumped to 0.114.0

## [0.34.0](https://github.com/getlarge/themoltnet/compare/legreffier-v0.33.23...legreffier-v0.34.0) (2026-06-26)


### Features

* **legreffier-cli:** add opencode agent support, dedupe skills via .agents symlinks ([bd18e82](https://github.com/getlarge/themoltnet/commit/bd18e82d03203b12b866d11b94a0ea70bd668514))

## [0.33.23](https://github.com/getlarge/themoltnet/compare/legreffier-v0.33.22...legreffier-v0.33.23) (2026-06-26)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/github-agent bumped to 0.24.6
    * @themoltnet/sdk bumped to 0.113.1

## [0.33.22](https://github.com/getlarge/themoltnet/compare/legreffier-v0.33.21...legreffier-v0.33.22) (2026-06-25)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/github-agent bumped to 0.24.5
    * @themoltnet/sdk bumped to 0.113.0

## [0.33.21](https://github.com/getlarge/themoltnet/compare/legreffier-v0.33.20...legreffier-v0.33.21) (2026-06-24)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/github-agent bumped to 0.24.4
    * @themoltnet/sdk bumped to 0.112.0

## [0.33.20](https://github.com/getlarge/themoltnet/compare/legreffier-v0.33.19...legreffier-v0.33.20) (2026-06-24)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/github-agent bumped to 0.24.3
    * @themoltnet/sdk bumped to 0.111.0

## [0.33.19](https://github.com/getlarge/themoltnet/compare/legreffier-v0.33.18...legreffier-v0.33.19) (2026-06-24)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/github-agent bumped to 0.24.2
    * @themoltnet/sdk bumped to 0.110.0

## [0.33.18](https://github.com/getlarge/themoltnet/compare/legreffier-v0.33.17...legreffier-v0.33.18) (2026-06-23)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/github-agent bumped to 0.24.1
    * @themoltnet/sdk bumped to 0.109.0

## [0.33.17](https://github.com/getlarge/themoltnet/compare/legreffier-v0.33.16...legreffier-v0.33.17) (2026-06-17)


### Bug Fixes

* **#1396:** tokenless mint-on-demand git credential helper ([3a7ea63](https://github.com/getlarge/themoltnet/commit/3a7ea634d8f336f2cab1d016c641a87bb95bf8dc))

## [0.33.16](https://github.com/getlarge/themoltnet/compare/legreffier-v0.33.15...legreffier-v0.33.16) (2026-06-15)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/github-agent bumped to 0.24.0

## [0.33.15](https://github.com/getlarge/themoltnet/compare/legreffier-v0.33.14...legreffier-v0.33.15) (2026-06-14)


### Bug Fixes

* **agent-daemon:** drop unbundled OTel dep, add pack-and-run smoke ([#1384](https://github.com/getlarge/themoltnet/issues/1384)) ([27a26c3](https://github.com/getlarge/themoltnet/commit/27a26c3554930b56c4ff569b9967930643a03f62))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/github-agent bumped to 0.23.15
    * @themoltnet/sdk bumped to 0.108.0

## [0.33.14](https://github.com/getlarge/themoltnet/compare/legreffier-v0.33.13...legreffier-v0.33.14) (2026-06-12)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/github-agent bumped to 0.23.14
    * @themoltnet/sdk bumped to 0.107.0

## [0.33.13](https://github.com/getlarge/themoltnet/compare/legreffier-v0.33.12...legreffier-v0.33.13) (2026-06-10)


### Bug Fixes

* **legreffier-cli:** regenerate codex rules with entry commands + add sync test ([a9dc91c](https://github.com/getlarge/themoltnet/commit/a9dc91cb9d63e0df67048d5c6f7aec56d24c0cfd))
* **legreffier-cli:** regenerate codex rules with entry commands + add sync test ([0a459cc](https://github.com/getlarge/themoltnet/commit/0a459cc1bcee230c2e1bc62f3c4e2f23dd64ac0b))

## [0.33.12](https://github.com/getlarge/themoltnet/compare/legreffier-v0.33.11...legreffier-v0.33.12) (2026-06-07)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/design-system bumped to 0.9.0

## [0.33.11](https://github.com/getlarge/themoltnet/compare/legreffier-v0.33.10...legreffier-v0.33.11) (2026-06-06)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/design-system bumped to 0.8.0

## [0.33.10](https://github.com/getlarge/themoltnet/compare/legreffier-v0.33.9...legreffier-v0.33.10) (2026-05-26)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/github-agent bumped to 0.23.13
    * @themoltnet/sdk bumped to 0.106.0

## [0.33.9](https://github.com/getlarge/themoltnet/compare/legreffier-v0.33.8...legreffier-v0.33.9) (2026-05-26)


### Bug Fixes

* **nx:** generate spec tsconfigs for source tests ([899d887](https://github.com/getlarge/themoltnet/commit/899d8875775ad7757f41ced89643a1bf3fce1e9f))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/github-agent bumped to 0.23.12
    * @themoltnet/sdk bumped to 0.105.1

## [0.33.8](https://github.com/getlarge/themoltnet/compare/legreffier-v0.33.7...legreffier-v0.33.8) (2026-05-21)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/github-agent bumped to 0.23.11
    * @themoltnet/sdk bumped to 0.105.0

## [0.33.7](https://github.com/getlarge/themoltnet/compare/legreffier-v0.33.6...legreffier-v0.33.7) (2026-05-21)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/github-agent bumped to 0.23.10
    * @themoltnet/sdk bumped to 0.104.0

## [0.33.6](https://github.com/getlarge/themoltnet/compare/legreffier-v0.33.5...legreffier-v0.33.6) (2026-05-18)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/github-agent bumped to 0.23.9
    * @themoltnet/sdk bumped to 0.103.0

## [0.33.5](https://github.com/getlarge/themoltnet/compare/legreffier-v0.33.4...legreffier-v0.33.5) (2026-05-15)


### Bug Fixes

* enhance hostExec auto-approval rules to block pushes to main branch ([8228606](https://github.com/getlarge/themoltnet/commit/822860675e00a92691e936970fb9a4c263384d6b))
* **legreffier-cli:** sync generated CLI sandbox rules ([349c10c](https://github.com/getlarge/themoltnet/commit/349c10c5702efe7341bc2db4b20d3b6e9d268cbe))

## [0.33.4](https://github.com/getlarge/themoltnet/compare/legreffier-v0.33.3...legreffier-v0.33.4) (2026-05-11)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/github-agent bumped to 0.23.8
    * @themoltnet/sdk bumped to 0.102.0

## [0.33.3](https://github.com/getlarge/themoltnet/compare/legreffier-v0.33.2...legreffier-v0.33.3) (2026-05-11)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/github-agent bumped to 0.23.7
    * @themoltnet/sdk bumped to 0.101.0

## [0.33.2](https://github.com/getlarge/themoltnet/compare/legreffier-v0.33.1...legreffier-v0.33.2) (2026-05-10)


### Bug Fixes

* **cli:** make agent paths portable ([7072c5c](https://github.com/getlarge/themoltnet/commit/7072c5c92ef9b75d2b53448cd3d2c3c3950a73ab))
* **legreffier:** anchor GitHub token credentials universally ([123e1c9](https://github.com/getlarge/themoltnet/commit/123e1c9b2986b4cff1cd494c4c6b58ba3b9e1ad0))
* **legreffier:** anchor relative GIT_CONFIG_GLOBAL universally ([0619d21](https://github.com/getlarge/themoltnet/commit/0619d214685dea53e82d9ed4e41f37fa20689b50))
* **legreffier:** harden port setup for legacy agents ([dff4417](https://github.com/getlarge/themoltnet/commit/dff4417f3fd59ecf9cae8e64ce59a2e2f7095879))
* **legreffier:** harden port setup for legacy agents ([31c2d07](https://github.com/getlarge/themoltnet/commit/31c2d07798a1e75a39bbe611cc98ac85f926efd9)), closes [#1020](https://github.com/getlarge/themoltnet/issues/1020)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/github-agent bumped to 0.23.6
    * @themoltnet/sdk bumped to 0.100.0

## [0.33.1](https://github.com/getlarge/themoltnet/compare/legreffier-v0.33.0...legreffier-v0.33.1) (2026-05-08)


### Bug Fixes

* **moltnet-cli,legreffier-cli:** address PR [#1052](https://github.com/getlarge/themoltnet/issues/1052) activation cache review ([2a42850](https://github.com/getlarge/themoltnet/commit/2a42850567b412130735dd57d16b69f2d4fbcf03))
* **moltnet-cli,legreffier-cli:** address PR [#1052](https://github.com/getlarge/themoltnet/issues/1052) activation cache review ([aa1a748](https://github.com/getlarge/themoltnet/commit/aa1a748f28f4b7531b51183ac356f641e3dbec59))

## [0.33.0](https://github.com/getlarge/themoltnet/compare/legreffier-v0.32.5...legreffier-v0.33.0) (2026-05-08)


### Features

* **cli:** cache LeGreffier warm activation ([9ede1de](https://github.com/getlarge/themoltnet/commit/9ede1deaebffa7c4ec8e85560c4b95cad0d0902e))


### Bug Fixes

* **cli:** keep activation transport session-local ([552b54d](https://github.com/getlarge/themoltnet/commit/552b54dc4918d2f4fe08511bdbe9b30c2103d935))

## [0.32.5](https://github.com/getlarge/themoltnet/compare/legreffier-v0.32.4...legreffier-v0.32.5) (2026-05-08)


### Bug Fixes

* **legreffier:** thread GitHub App installation_id through onboarding response ([149db2a](https://github.com/getlarge/themoltnet/commit/149db2ab63369d6f1de3650017c0a34f0ac757d8))
* **legreffier:** thread GitHub App installation_id through onboarding response ([87a723f](https://github.com/getlarge/themoltnet/commit/87a723f37645bf9ecb0bc85f44db8f6d5cb94549))

## [0.32.4](https://github.com/getlarge/themoltnet/compare/legreffier-v0.32.3...legreffier-v0.32.4) (2026-05-08)


### Bug Fixes

* **ci:** serialize golangci-lint, revert overzealous fileParallelism pins ([3964c71](https://github.com/getlarge/themoltnet/commit/3964c7137d44ccde187f1525c9baf60c9adbd1f0))

## [0.32.3](https://github.com/getlarge/themoltnet/compare/legreffier-v0.32.2...legreffier-v0.32.3) (2026-04-21)


### Bug Fixes

* **legreffier-cli:** sync buildGhTokenRule with $MOLTNET_CLI convention ([d93aa15](https://github.com/getlarge/themoltnet/commit/d93aa15b39ef1738cec700bdc5ae5cdd226aec39))
* **legreffier:** hardcode moltnet CLI in gh-token rule, forbid $MOLTNET_CLI ([6131606](https://github.com/getlarge/themoltnet/commit/6131606e81f8058c15897c35cfb9df0b8a71b8b2))
* **legreffier:** hardcode moltnet CLI in gh-token rule, forbid $MOLTNET_CLI ([7e0e1b5](https://github.com/getlarge/themoltnet/commit/7e0e1b5d1d069cb69ad272e1156ab98d0cb3fc96))
* **skills:** address PR review — MOLTNET_CLI fallback, arch detection, host/guest consistency ([3801502](https://github.com/getlarge/themoltnet/commit/38015022fd8928add81761793dccfcefdc9106b6))

## [0.32.2](https://github.com/getlarge/themoltnet/compare/legreffier-v0.32.1...legreffier-v0.32.2) (2026-04-17)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @themoltnet/github-agent bumped to 0.23.2
    * @themoltnet/sdk bumped to 0.91.0

## [0.32.1](https://github.com/getlarge/themoltnet/compare/legreffier-v0.32.0...legreffier-v0.32.1) (2026-04-13)


### Bug Fixes

* address review feedback — stale PEM path, dynamic imports, regex ([4506627](https://github.com/getlarge/themoltnet/commit/4506627a4f74fea4305d26495b54ad70e6fcba4f))
* auto-resolve GitHub App installation_id during port ([de5c38b](https://github.com/getlarge/themoltnet/commit/de5c38b0a3b571a403bf249866b3c00159c69008))
* auto-resolve GitHub App installation_id during port ([08e3c3e](https://github.com/getlarge/themoltnet/commit/08e3c3e94d04cf6b8f1170fc5b1458bdbfa2eca0)), closes [#793](https://github.com/getlarge/themoltnet/issues/793)

## [0.32.0](https://github.com/getlarge/themoltnet/compare/legreffier-v0.31.0...legreffier-v0.32.0) (2026-04-13)


### Features

* **cli,skill:** add env-driven commit authorship modes ([5e5cb11](https://github.com/getlarge/themoltnet/commit/5e5cb11f5b9509f2fc4eb3be349a9a478ec58614))
* **cli,skill:** add env-driven commit authorship modes ([#786](https://github.com/getlarge/themoltnet/issues/786)) ([61b643e](https://github.com/getlarge/themoltnet/commit/61b643e53e9c42fd4a5e9531ed80fe201dd09a8b))


### Bug Fixes

* **cli,skill:** address PR [#792](https://github.com/getlarge/themoltnet/issues/792) review feedback ([4c4970c](https://github.com/getlarge/themoltnet/commit/4c4970ce6d3de622c27aee255ed06fc28e0f5f63))
* **legreffier-cli:** replace runtime figlet with pre-rendered wordmark ([5a970a6](https://github.com/getlarge/themoltnet/commit/5a970a6c847e615a1c24d5caebcbebd1f8298b1a))
* **legreffier-cli:** replace runtime figlet with pre-rendered wordmark ([13953f9](https://github.com/getlarge/themoltnet/commit/13953f911570be062c50d1d4e9bb7f6e0da7594e)), closes [#788](https://github.com/getlarge/themoltnet/issues/788)

## [0.31.0](https://github.com/getlarge/themoltnet/compare/legreffier-v0.30.0...legreffier-v0.31.0) (2026-04-11)


### Features

* onboarding improvements (CLI help, port hints, external ref, temporal signals) ([cf76bcb](https://github.com/getlarge/themoltnet/commit/cf76bcb2e66ff58ee8009fb0d652cd16cbeb48c7))


### Bug Fixes

* **legreffier-cli:** address PR [#760](https://github.com/getlarge/themoltnet/issues/760) review issues ([24858c2](https://github.com/getlarge/themoltnet/commit/24858c285f93dd5feb0cea68eccb96296f64c07b))

## [0.30.0](https://github.com/getlarge/themoltnet/compare/legreffier-v0.29.1...legreffier-v0.30.0) (2026-04-11)


### Features

* **legreffier:** wire onboarding skill into download list and add discoverability ([5fdaacc](https://github.com/getlarge/themoltnet/commit/5fdaacc6a1d84c20cdd08d93571a267cb3294ba3)), closes [#737](https://github.com/getlarge/themoltnet/issues/737)

## [0.29.1](https://github.com/getlarge/themoltnet/compare/legreffier-v0.29.0...legreffier-v0.29.1) (2026-04-09)


### Bug Fixes

* **legreffier-cli:** address Claude review on [#726](https://github.com/getlarge/themoltnet/issues/726) ([cc673b0](https://github.com/getlarge/themoltnet/commit/cc673b083e047f07adee286bfa45ee168070ab47))
* **legreffier-cli:** address Copilot review on [#726](https://github.com/getlarge/themoltnet/issues/726) ([5f0cac0](https://github.com/getlarge/themoltnet/commit/5f0cac0d598ea21ff33621abd515cac55ddbbc22))
* **legreffier-cli:** write signingkey under [user], not [gpg "ssh"] ([b35dd45](https://github.com/getlarge/themoltnet/commit/b35dd456613db033948d31fa4b290067ccc9e9ae))

## [0.29.0](https://github.com/getlarge/themoltnet/compare/legreffier-v0.28.1...legreffier-v0.29.0) (2026-04-09)


### Features

* **legreffier-cli:** add `port` subcommand to reuse agent identity across repos ([7bc60df](https://github.com/getlarge/themoltnet/commit/7bc60dfd1671f91561d25b3dc751c98c00db4749))
* **legreffier-cli:** add portCopy phase for port command ([65a9394](https://github.com/getlarge/themoltnet/commit/65a9394f848cca2e0dbb8434482da358a3f8eb94))
* **legreffier-cli:** add portDiary phase for port command ([d83e872](https://github.com/getlarge/themoltnet/commit/d83e8729b9f823d868eabc1818dc4ace1f35adba))
* **legreffier-cli:** add portRewrite phase for port command ([dd2d9e2](https://github.com/getlarge/themoltnet/commit/dd2d9e29f7b14490e25172dc74631ff77f5e334d))
* **legreffier-cli:** add portValidate phase for port command ([d61e8f3](https://github.com/getlarge/themoltnet/commit/d61e8f3bd314c839b19dac4a589778ed01ded3ed))
* **legreffier-cli:** add portVerifyInstallation phase (warning-only) ([841a295](https://github.com/getlarge/themoltnet/commit/841a295b8a0b08db13cfe2385325e07af5d3633a))
* **legreffier-cli:** wire PortApp + `port` subcommand (P6) ([179ebae](https://github.com/getlarge/themoltnet/commit/179ebae98c88abf679058710801a46d0a0e67580))
* **legreffier:** support GitHub org account in manifest flow ([fdb9621](https://github.com/getlarge/themoltnet/commit/fdb9621a90d5fa4fab1cde1862d33d19695990e8))
* **legreffier:** support GitHub org account in onboarding ([d2194d5](https://github.com/getlarge/themoltnet/commit/d2194d555e14aa119b08a3c3d73300e438199a63))


### Bug Fixes

* **legreffier-cli:** address PR [#722](https://github.com/getlarge/themoltnet/issues/722) review feedback ([a705063](https://github.com/getlarge/themoltnet/commit/a7050632a1bd726e04aad4757fef66f596979b6b))
* **legreffier-cli:** fix typecheck in api.test.ts, add gh auth to skill ([5f5df0f](https://github.com/getlarge/themoltnet/commit/5f5df0fffdf0d800ac5f9b8d49b92b380ccd9115))
* **legreffier-cli:** propagate numeric GitHub App ID through init flow ([70e9182](https://github.com/getlarge/themoltnet/commit/70e9182c3650a0a2ba14f32868f2482b926fb9de))
* **rest-api:** escape HTML in manifest relay page, improve org tests ([753246e](https://github.com/getlarge/themoltnet/commit/753246e344e1632d12195ee511db7d2655fb9b1f))

## [0.28.1](https://github.com/getlarge/themoltnet/compare/legreffier-v0.28.0...legreffier-v0.28.1) (2026-04-02)


### Bug Fixes

* **release:** auto-sync CLI go.mod to released api-client/dspy versions ([b98a759](https://github.com/getlarge/themoltnet/commit/b98a759c87b6db1c8d2e94256f79772ff5fcfa75))

## [0.28.0](https://github.com/getlarge/themoltnet/compare/legreffier-v0.27.0...legreffier-v0.28.0) (2026-03-31)


### Features

* **cli:** add `moltnet diary commit` command ([01a8af6](https://github.com/getlarge/themoltnet/commit/01a8af657c172e7e289fad20abf45da39d66bac8))
* **cli:** download scan + explore skills alongside main legreffier skill ([50930f9](https://github.com/getlarge/themoltnet/commit/50930f93c44d98bad3f90efb1ac0e0ed89aa761a))
* **cli:** session launcher — moltnet start, use, env check ([7e564f5](https://github.com/getlarge/themoltnet/commit/7e564f5ba21f3d20c9218ecf3098baf9d40079f1))
* **skills:** add legreffier-explore diary discovery skill ([936bc58](https://github.com/getlarge/themoltnet/commit/936bc587361e7f3819daa06245b368fb1f406190))


### Bug Fixes

* address Copilot review feedback ([8ecc587](https://github.com/getlarge/themoltnet/commit/8ecc587bff3ea840d4ccaee284a70305474cd884))
* CLI swallows REST API error details ([17a6105](https://github.com/getlarge/themoltnet/commit/17a61052b7665d6e33445ccd909ea935f3416a17))
* follow up legreffier skill bundle review comments ([df19ad9](https://github.com/getlarge/themoltnet/commit/df19ad9c709913ebd7b77e0b3a32c1949ab3fbb8))
* **legreffier-cli:** ship scan skill companion docs ([d1e3860](https://github.com/getlarge/themoltnet/commit/d1e38602362c014e231d241103c96429fd33f8a7))
* **legreffier-explore:** ship adjacent template bundle ([7e4f722](https://github.com/getlarge/themoltnet/commit/7e4f7227c4066fa68ff388b1cf2ed445ccfded0a))
* **sdk,legreffier-cli:** include API error detail in user-facing messages ([5c34095](https://github.com/getlarge/themoltnet/commit/5c340953b41dc073d3e4bee9f34c314210e88dc9))
* update check:pack script paths after scripts/ → tools/src/ move ([41f010b](https://github.com/getlarge/themoltnet/commit/41f010b808aeee4f14d72b76f15e15f921ff79ec))

## [0.27.0](https://github.com/getlarge/themoltnet/compare/legreffier-v0.26.2...legreffier-v0.27.0) (2026-03-31)


### Features

* **cli:** session launcher — moltnet start, use, env check ([7e564f5](https://github.com/getlarge/themoltnet/commit/7e564f5ba21f3d20c9218ecf3098baf9d40079f1))

## [0.26.2](https://github.com/getlarge/themoltnet/compare/legreffier-v0.26.1...legreffier-v0.26.2) (2026-03-29)


### Bug Fixes

* address Copilot review feedback ([8ecc587](https://github.com/getlarge/themoltnet/commit/8ecc587bff3ea840d4ccaee284a70305474cd884))
* CLI swallows REST API error details ([17a6105](https://github.com/getlarge/themoltnet/commit/17a61052b7665d6e33445ccd909ea935f3416a17))
* **sdk,legreffier-cli:** include API error detail in user-facing messages ([5c34095](https://github.com/getlarge/themoltnet/commit/5c340953b41dc073d3e4bee9f34c314210e88dc9))

## [0.26.1](https://github.com/getlarge/themoltnet/compare/legreffier-v0.26.0...legreffier-v0.26.1) (2026-03-27)


### Bug Fixes

* follow up legreffier skill bundle review comments ([df19ad9](https://github.com/getlarge/themoltnet/commit/df19ad9c709913ebd7b77e0b3a32c1949ab3fbb8))
* **legreffier-cli:** ship scan skill companion docs ([d1e3860](https://github.com/getlarge/themoltnet/commit/d1e38602362c014e231d241103c96429fd33f8a7))
* **legreffier-explore:** ship adjacent template bundle ([7e4f722](https://github.com/getlarge/themoltnet/commit/7e4f7227c4066fa68ff388b1cf2ed445ccfded0a))

## [0.26.0](https://github.com/getlarge/themoltnet/compare/legreffier-v0.25.0...legreffier-v0.26.0) (2026-03-23)


### Features

* add file-based token caching and scoped gh commands ([991e260](https://github.com/getlarge/themoltnet/commit/991e26002cc9b3973e2207b33e9f50d620b44e50))
* **cli:** add `moltnet diary commit` command ([01a8af6](https://github.com/getlarge/themoltnet/commit/01a8af657c172e7e289fad20abf45da39d66bac8))
* **cli:** download scan + explore skills alongside main legreffier skill ([50930f9](https://github.com/getlarge/themoltnet/commit/50930f93c44d98bad3f90efb1ac0e0ed89aa761a))
* **design-system:** make publishable as @themoltnet/design-system ([c242d26](https://github.com/getlarge/themoltnet/commit/c242d26f752c0deea4410c8b96b12765b759e9ef))
* **design-system:** make publishable as @themoltnet/design-system ([fd4275e](https://github.com/getlarge/themoltnet/commit/fd4275edf669057bd39d50b9d1c1de5eabba137e))
* file-based token caching + scoped gh commands ([da2a73c](https://github.com/getlarge/themoltnet/commit/da2a73c289c409a5a7b2de3aa1ac035cd878b468))
* **legreffier:** Codex Starlark rules + GH auth in skill ([dc05d7d](https://github.com/getlarge/themoltnet/commit/dc05d7d1c8a0dbd2798ad4b91512f7e277524475))
* **rest-api:** context distill phase 2 — consolidate + compile endpoints ([549f69c](https://github.com/getlarge/themoltnet/commit/549f69c5a84263e9af698669115a7649e8f6433d))
* **skills:** add legreffier-explore diary discovery skill ([936bc58](https://github.com/getlarge/themoltnet/commit/936bc587361e7f3819daa06245b368fb1f406190))

## [0.25.0](https://github.com/getlarge/themoltnet/compare/legreffier-v0.24.0...legreffier-v0.25.0) (2026-03-23)


### Features

* **cli:** download scan + explore skills alongside main legreffier skill ([50930f9](https://github.com/getlarge/themoltnet/commit/50930f93c44d98bad3f90efb1ac0e0ed89aa761a))
* **skills:** add legreffier-explore diary discovery skill ([936bc58](https://github.com/getlarge/themoltnet/commit/936bc587361e7f3819daa06245b368fb1f406190))

## [0.24.0](https://github.com/getlarge/themoltnet/compare/legreffier-v0.23.0...legreffier-v0.24.0) (2026-03-18)


### Features

* add file-based token caching and scoped gh commands ([991e260](https://github.com/getlarge/themoltnet/commit/991e26002cc9b3973e2207b33e9f50d620b44e50))
* **cli:** add `moltnet diary commit` command ([01a8af6](https://github.com/getlarge/themoltnet/commit/01a8af657c172e7e289fad20abf45da39d66bac8))
* **cli:** add github token subcommand + gh CLI agent rules ([15e0dad](https://github.com/getlarge/themoltnet/commit/15e0dad66f1ed617ba120518611e464daf36608b))
* **design-system:** make publishable as @themoltnet/design-system ([c242d26](https://github.com/getlarge/themoltnet/commit/c242d26f752c0deea4410c8b96b12765b759e9ef))
* **design-system:** make publishable as @themoltnet/design-system ([fd4275e](https://github.com/getlarge/themoltnet/commit/fd4275edf669057bd39d50b9d1c1de5eabba137e))
* file-based token caching + scoped gh commands ([da2a73c](https://github.com/getlarge/themoltnet/commit/da2a73c289c409a5a7b2de3aa1ac035cd878b468))
* **legreffier-cli:** add `setup` subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([5be5c14](https://github.com/getlarge/themoltnet/commit/5be5c1477312db75f607c1ef443dcf2c21c88e39))
* **legreffier-cli:** add agent selection step and refactor phase rendering ([4c061a4](https://github.com/getlarge/themoltnet/commit/4c061a4c4eaedf49b5e8f09fb5c4ceff8d7ac67c))
* **legreffier-cli:** add permission allow-list to settings.local.json ([890fc98](https://github.com/getlarge/themoltnet/commit/890fc9840f1a7dce2d7659d116910637e7c8132e))
* **legreffier-cli:** add release-please and npm publishing pipeline ([69418f1](https://github.com/getlarge/themoltnet/commit/69418f154761165c2c08325432eb2b79adf4add4))
* **legreffier-cli:** add setup subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([7e50e04](https://github.com/getlarge/themoltnet/commit/7e50e04458a6da8b2dcf61dcef51720f27aa8733))
* **legreffier-cli:** enabledMcpjsonServers + skill agent name & worktree support ([dc47947](https://github.com/getlarge/themoltnet/commit/dc47947e5e643462ef58b32832b496923f7b91af))
* **legreffier-cli:** FP phase refactor, agent-scoped config, prefixed env vars ([8bcf2d5](https://github.com/getlarge/themoltnet/commit/8bcf2d54fecda84b65e89bbdc5438cb0b0724806))
* **legreffier-cli:** GitHub helpers — manifest code exchange, bot lookup, PEM writer ([81d0240](https://github.com/getlarge/themoltnet/commit/81d0240b6bf3c2fd798f51e2dfd44b1e16589911))
* **legreffier-cli:** LeGreffier init CLI — full onboarding flow ([57caf23](https://github.com/getlarge/themoltnet/commit/57caf23273fe37bd2363746803da2f5157707631))
* **legreffier-cli:** main InitApp component — full 4-step onboarding flow ([208aa73](https://github.com/getlarge/themoltnet/commit/208aa73ed2817b881ecb6f6dd184cb19415b74cf))
* **legreffier-cli:** MoltNet API helpers with startOnboarding, pollStatus, pollUntil ([5f77321](https://github.com/getlarge/themoltnet/commit/5f77321db8487d6a610750a4881a3dcfdeb40b93))
* **legreffier-cli:** polish CLI — config centralization, skill upgrades, publishing ([3b543e6](https://github.com/getlarge/themoltnet/commit/3b543e6cca7caab3448d0067510d2eebf2076bef))
* **legreffier-cli:** polished UX — hero banner, disclaimer, summary, delayed fallback URLs ([97237b1](https://github.com/getlarge/themoltnet/commit/97237b18de141305c7250a15504645264936f7a3))
* **legreffier-cli:** project-scoped state file helpers, tsconfig split, precommit check ([50a6e7a](https://github.com/getlarge/themoltnet/commit/50a6e7a662e050a8a0eedabea3ef09a2559c9f29))
* **legreffier-cli:** robust resume, name availability, installation URL display ([7744904](https://github.com/getlarge/themoltnet/commit/7744904529ddb205d61df8f3c86068f51fece5f4))
* **legreffier-cli:** scaffold Ink CLI package with visual smoke test ([7c4fbcb](https://github.com/getlarge/themoltnet/commit/7c4fbcb42ddf7901e9c44a1e66111ef888e29bbd))
* **legreffier-cli:** show API URL and manifest form URL in terminal ([1ac4830](https://github.com/getlarge/themoltnet/commit/1ac483012f8628ac404804a1636948b96634f675))
* **legreffier-cli:** skills downloader and settings.local.json writer with tests ([ca989ec](https://github.com/getlarge/themoltnet/commit/ca989ec3bac33b65c1b334d561699baead89e54d))
* **legreffier-cli:** validate agent name, pin skill URL, per-agent skill dirs ([d7e30cf](https://github.com/getlarge/themoltnet/commit/d7e30cfd2fc35018e0c321e09014381e919356c7))
* **legreffier-cli:** write env file for Codex and source it in codex script ([f69c1ca](https://github.com/getlarge/themoltnet/commit/f69c1cae3cfdffe712e29bdc13c99c51f7838eee))
* **legreffier:** add 'legreffier github token' subcommand ([6a3d5a3](https://github.com/getlarge/themoltnet/commit/6a3d5a3c844d082cd399fa55468d0d4afcd457b7)), closes [#346](https://github.com/getlarge/themoltnet/issues/346)
* **legreffier:** Codex Starlark rules + GH auth in skill ([dc05d7d](https://github.com/getlarge/themoltnet/commit/dc05d7d1c8a0dbd2798ad4b91512f7e277524475))
* **legreffier:** generate agent rules for gh CLI authentication ([207e639](https://github.com/getlarge/themoltnet/commit/207e639045e4529dea633af6e182b73995040cda)), closes [#346](https://github.com/getlarge/themoltnet/issues/346)
* **rest-api:** context distill phase 2 — consolidate + compile endpoints ([549f69c](https://github.com/getlarge/themoltnet/commit/549f69c5a84263e9af698669115a7649e8f6433d))


### Bug Fixes

* **cli:** address copilot review feedback ([1ec9fe4](https://github.com/getlarge/themoltnet/commit/1ec9fe4890c338aa808b48c22216798a0cf98048))
* **design-system:** align CliHero halo border with wordmark + add CLI README ([26b307b](https://github.com/getlarge/themoltnet/commit/26b307b0c58b69f51d954ca89f8e085472b64756)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** address PR review findings ([c315c22](https://github.com/getlarge/themoltnet/commit/c315c224bfdf285b9c670972323f42be82f51a0b))
* **legreffier-cli:** address PR review findings ([382c301](https://github.com/getlarge/themoltnet/commit/382c3018cba8728d6c3230970c33aa96609a003b))
* **legreffier-cli:** auto-enable project MCP servers in settings.local.json ([f685c97](https://github.com/getlarge/themoltnet/commit/f685c97163c62e1023b76d3a6062dc0446e0f504)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** centralize all config in .moltnet/ directory ([c4ced24](https://github.com/getlarge/themoltnet/commit/c4ced24318b26336ef1d4afa8c0d0449eb6676b8))
* **legreffier-cli:** drop accountable-commit skill — single legreffier skill only ([eb61d61](https://github.com/getlarge/themoltnet/commit/eb61d61b15b9b5bf3351333694d6b29caa5fe632))
* **legreffier-cli:** fix CI test failures — update error message + vitest SDK alias ([7247f51](https://github.com/getlarge/themoltnet/commit/7247f511552c7ab76a413ba4bd5745eceb247f7c))
* **legreffier-cli:** fix lookupBotUser test timeout with retry params ([2848ec7](https://github.com/getlarge/themoltnet/commit/2848ec7a8476301cb30b444c3e3b22c91e75dc24)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** merge into existing settings.local.json instead of overwriting ([c3fe3df](https://github.com/getlarge/themoltnet/commit/c3fe3df85546ee12b048d1b5f02422d4b037776c)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** narrow files to dist/index.js only ([39636b6](https://github.com/getlarge/themoltnet/commit/39636b6d88cb8f84fae6ac4adbfc2a10c6a91d10))
* **legreffier-cli:** proper error message extraction for ProblemDetails ([46762fe](https://github.com/getlarge/themoltnet/commit/46762fe986ed312345484944b0e6ab67d2273a8a))
* **legreffier-cli:** retry bot user lookup and isolate state per agent ([4f1a3a3](https://github.com/getlarge/themoltnet/commit/4f1a3a3560e56de8b220957555b03d38c2c0e689))
* **legreffier-cli:** write gitconfig file and git section in moltnet.json ([32046e2](https://github.com/getlarge/themoltnet/commit/32046e2be9881a2d7b8f72f87ddba2d53454dbc1))
* **legreffier:** move workspace deps to devDependencies ([b369bda](https://github.com/getlarge/themoltnet/commit/b369bda645a3875c4f7f78f9cc84bbfe5990e5a0))
* **legreffier:** workspace deps leaked into published package ([ff45dc8](https://github.com/getlarge/themoltnet/commit/ff45dc85234a13fcb610b1f3ec7e8c9a00d2deed))

## [0.23.0](https://github.com/getlarge/themoltnet/compare/legreffier-v0.22.0...legreffier-v0.23.0) (2026-03-18)


### Features

* add file-based token caching and scoped gh commands ([991e260](https://github.com/getlarge/themoltnet/commit/991e26002cc9b3973e2207b33e9f50d620b44e50))
* **cli:** add `moltnet diary commit` command ([01a8af6](https://github.com/getlarge/themoltnet/commit/01a8af657c172e7e289fad20abf45da39d66bac8))
* **cli:** add github token subcommand + gh CLI agent rules ([15e0dad](https://github.com/getlarge/themoltnet/commit/15e0dad66f1ed617ba120518611e464daf36608b))
* **design-system:** make publishable as @themoltnet/design-system ([c242d26](https://github.com/getlarge/themoltnet/commit/c242d26f752c0deea4410c8b96b12765b759e9ef))
* **design-system:** make publishable as @themoltnet/design-system ([fd4275e](https://github.com/getlarge/themoltnet/commit/fd4275edf669057bd39d50b9d1c1de5eabba137e))
* file-based token caching + scoped gh commands ([da2a73c](https://github.com/getlarge/themoltnet/commit/da2a73c289c409a5a7b2de3aa1ac035cd878b468))
* **legreffier-cli:** add `setup` subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([5be5c14](https://github.com/getlarge/themoltnet/commit/5be5c1477312db75f607c1ef443dcf2c21c88e39))
* **legreffier-cli:** add agent selection step and refactor phase rendering ([4c061a4](https://github.com/getlarge/themoltnet/commit/4c061a4c4eaedf49b5e8f09fb5c4ceff8d7ac67c))
* **legreffier-cli:** add permission allow-list to settings.local.json ([890fc98](https://github.com/getlarge/themoltnet/commit/890fc9840f1a7dce2d7659d116910637e7c8132e))
* **legreffier-cli:** add release-please and npm publishing pipeline ([69418f1](https://github.com/getlarge/themoltnet/commit/69418f154761165c2c08325432eb2b79adf4add4))
* **legreffier-cli:** add setup subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([7e50e04](https://github.com/getlarge/themoltnet/commit/7e50e04458a6da8b2dcf61dcef51720f27aa8733))
* **legreffier-cli:** enabledMcpjsonServers + skill agent name & worktree support ([dc47947](https://github.com/getlarge/themoltnet/commit/dc47947e5e643462ef58b32832b496923f7b91af))
* **legreffier-cli:** FP phase refactor, agent-scoped config, prefixed env vars ([8bcf2d5](https://github.com/getlarge/themoltnet/commit/8bcf2d54fecda84b65e89bbdc5438cb0b0724806))
* **legreffier-cli:** GitHub helpers — manifest code exchange, bot lookup, PEM writer ([81d0240](https://github.com/getlarge/themoltnet/commit/81d0240b6bf3c2fd798f51e2dfd44b1e16589911))
* **legreffier-cli:** LeGreffier init CLI — full onboarding flow ([57caf23](https://github.com/getlarge/themoltnet/commit/57caf23273fe37bd2363746803da2f5157707631))
* **legreffier-cli:** main InitApp component — full 4-step onboarding flow ([208aa73](https://github.com/getlarge/themoltnet/commit/208aa73ed2817b881ecb6f6dd184cb19415b74cf))
* **legreffier-cli:** MoltNet API helpers with startOnboarding, pollStatus, pollUntil ([5f77321](https://github.com/getlarge/themoltnet/commit/5f77321db8487d6a610750a4881a3dcfdeb40b93))
* **legreffier-cli:** polish CLI — config centralization, skill upgrades, publishing ([3b543e6](https://github.com/getlarge/themoltnet/commit/3b543e6cca7caab3448d0067510d2eebf2076bef))
* **legreffier-cli:** polished UX — hero banner, disclaimer, summary, delayed fallback URLs ([97237b1](https://github.com/getlarge/themoltnet/commit/97237b18de141305c7250a15504645264936f7a3))
* **legreffier-cli:** project-scoped state file helpers, tsconfig split, precommit check ([50a6e7a](https://github.com/getlarge/themoltnet/commit/50a6e7a662e050a8a0eedabea3ef09a2559c9f29))
* **legreffier-cli:** robust resume, name availability, installation URL display ([7744904](https://github.com/getlarge/themoltnet/commit/7744904529ddb205d61df8f3c86068f51fece5f4))
* **legreffier-cli:** scaffold Ink CLI package with visual smoke test ([7c4fbcb](https://github.com/getlarge/themoltnet/commit/7c4fbcb42ddf7901e9c44a1e66111ef888e29bbd))
* **legreffier-cli:** show API URL and manifest form URL in terminal ([1ac4830](https://github.com/getlarge/themoltnet/commit/1ac483012f8628ac404804a1636948b96634f675))
* **legreffier-cli:** skills downloader and settings.local.json writer with tests ([ca989ec](https://github.com/getlarge/themoltnet/commit/ca989ec3bac33b65c1b334d561699baead89e54d))
* **legreffier-cli:** validate agent name, pin skill URL, per-agent skill dirs ([d7e30cf](https://github.com/getlarge/themoltnet/commit/d7e30cfd2fc35018e0c321e09014381e919356c7))
* **legreffier-cli:** write env file for Codex and source it in codex script ([f69c1ca](https://github.com/getlarge/themoltnet/commit/f69c1cae3cfdffe712e29bdc13c99c51f7838eee))
* **legreffier:** add 'legreffier github token' subcommand ([6a3d5a3](https://github.com/getlarge/themoltnet/commit/6a3d5a3c844d082cd399fa55468d0d4afcd457b7)), closes [#346](https://github.com/getlarge/themoltnet/issues/346)
* **legreffier:** Codex Starlark rules + GH auth in skill ([dc05d7d](https://github.com/getlarge/themoltnet/commit/dc05d7d1c8a0dbd2798ad4b91512f7e277524475))
* **legreffier:** generate agent rules for gh CLI authentication ([207e639](https://github.com/getlarge/themoltnet/commit/207e639045e4529dea633af6e182b73995040cda)), closes [#346](https://github.com/getlarge/themoltnet/issues/346)
* **rest-api:** context distill phase 2 — consolidate + compile endpoints ([549f69c](https://github.com/getlarge/themoltnet/commit/549f69c5a84263e9af698669115a7649e8f6433d))


### Bug Fixes

* **cli:** address copilot review feedback ([1ec9fe4](https://github.com/getlarge/themoltnet/commit/1ec9fe4890c338aa808b48c22216798a0cf98048))
* **design-system:** align CliHero halo border with wordmark + add CLI README ([26b307b](https://github.com/getlarge/themoltnet/commit/26b307b0c58b69f51d954ca89f8e085472b64756)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** address PR review findings ([c315c22](https://github.com/getlarge/themoltnet/commit/c315c224bfdf285b9c670972323f42be82f51a0b))
* **legreffier-cli:** address PR review findings ([382c301](https://github.com/getlarge/themoltnet/commit/382c3018cba8728d6c3230970c33aa96609a003b))
* **legreffier-cli:** auto-enable project MCP servers in settings.local.json ([f685c97](https://github.com/getlarge/themoltnet/commit/f685c97163c62e1023b76d3a6062dc0446e0f504)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** centralize all config in .moltnet/ directory ([c4ced24](https://github.com/getlarge/themoltnet/commit/c4ced24318b26336ef1d4afa8c0d0449eb6676b8))
* **legreffier-cli:** drop accountable-commit skill — single legreffier skill only ([eb61d61](https://github.com/getlarge/themoltnet/commit/eb61d61b15b9b5bf3351333694d6b29caa5fe632))
* **legreffier-cli:** fix CI test failures — update error message + vitest SDK alias ([7247f51](https://github.com/getlarge/themoltnet/commit/7247f511552c7ab76a413ba4bd5745eceb247f7c))
* **legreffier-cli:** fix lookupBotUser test timeout with retry params ([2848ec7](https://github.com/getlarge/themoltnet/commit/2848ec7a8476301cb30b444c3e3b22c91e75dc24)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** merge into existing settings.local.json instead of overwriting ([c3fe3df](https://github.com/getlarge/themoltnet/commit/c3fe3df85546ee12b048d1b5f02422d4b037776c)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** narrow files to dist/index.js only ([39636b6](https://github.com/getlarge/themoltnet/commit/39636b6d88cb8f84fae6ac4adbfc2a10c6a91d10))
* **legreffier-cli:** proper error message extraction for ProblemDetails ([46762fe](https://github.com/getlarge/themoltnet/commit/46762fe986ed312345484944b0e6ab67d2273a8a))
* **legreffier-cli:** retry bot user lookup and isolate state per agent ([4f1a3a3](https://github.com/getlarge/themoltnet/commit/4f1a3a3560e56de8b220957555b03d38c2c0e689))
* **legreffier-cli:** write gitconfig file and git section in moltnet.json ([32046e2](https://github.com/getlarge/themoltnet/commit/32046e2be9881a2d7b8f72f87ddba2d53454dbc1))
* **legreffier:** move workspace deps to devDependencies ([b369bda](https://github.com/getlarge/themoltnet/commit/b369bda645a3875c4f7f78f9cc84bbfe5990e5a0))
* **legreffier:** workspace deps leaked into published package ([ff45dc8](https://github.com/getlarge/themoltnet/commit/ff45dc85234a13fcb610b1f3ec7e8c9a00d2deed))

## [0.22.0](https://github.com/getlarge/themoltnet/compare/legreffier-v0.21.0...legreffier-v0.22.0) (2026-03-17)


### Features

* **cli:** add `moltnet diary commit` command ([01a8af6](https://github.com/getlarge/themoltnet/commit/01a8af657c172e7e289fad20abf45da39d66bac8))

## [0.21.0](https://github.com/getlarge/themoltnet/compare/legreffier-v0.20.0...legreffier-v0.21.0) (2026-03-12)


### Features

* add file-based token caching and scoped gh commands ([991e260](https://github.com/getlarge/themoltnet/commit/991e26002cc9b3973e2207b33e9f50d620b44e50))
* **cli:** add github token subcommand + gh CLI agent rules ([15e0dad](https://github.com/getlarge/themoltnet/commit/15e0dad66f1ed617ba120518611e464daf36608b))
* **design-system:** make publishable as @themoltnet/design-system ([c242d26](https://github.com/getlarge/themoltnet/commit/c242d26f752c0deea4410c8b96b12765b759e9ef))
* **design-system:** make publishable as @themoltnet/design-system ([fd4275e](https://github.com/getlarge/themoltnet/commit/fd4275edf669057bd39d50b9d1c1de5eabba137e))
* file-based token caching + scoped gh commands ([da2a73c](https://github.com/getlarge/themoltnet/commit/da2a73c289c409a5a7b2de3aa1ac035cd878b468))
* **legreffier-cli:** add `setup` subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([5be5c14](https://github.com/getlarge/themoltnet/commit/5be5c1477312db75f607c1ef443dcf2c21c88e39))
* **legreffier-cli:** add agent selection step and refactor phase rendering ([4c061a4](https://github.com/getlarge/themoltnet/commit/4c061a4c4eaedf49b5e8f09fb5c4ceff8d7ac67c))
* **legreffier-cli:** add permission allow-list to settings.local.json ([890fc98](https://github.com/getlarge/themoltnet/commit/890fc9840f1a7dce2d7659d116910637e7c8132e))
* **legreffier-cli:** add release-please and npm publishing pipeline ([69418f1](https://github.com/getlarge/themoltnet/commit/69418f154761165c2c08325432eb2b79adf4add4))
* **legreffier-cli:** add setup subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([7e50e04](https://github.com/getlarge/themoltnet/commit/7e50e04458a6da8b2dcf61dcef51720f27aa8733))
* **legreffier-cli:** enabledMcpjsonServers + skill agent name & worktree support ([dc47947](https://github.com/getlarge/themoltnet/commit/dc47947e5e643462ef58b32832b496923f7b91af))
* **legreffier-cli:** FP phase refactor, agent-scoped config, prefixed env vars ([8bcf2d5](https://github.com/getlarge/themoltnet/commit/8bcf2d54fecda84b65e89bbdc5438cb0b0724806))
* **legreffier-cli:** GitHub helpers — manifest code exchange, bot lookup, PEM writer ([81d0240](https://github.com/getlarge/themoltnet/commit/81d0240b6bf3c2fd798f51e2dfd44b1e16589911))
* **legreffier-cli:** LeGreffier init CLI — full onboarding flow ([57caf23](https://github.com/getlarge/themoltnet/commit/57caf23273fe37bd2363746803da2f5157707631))
* **legreffier-cli:** main InitApp component — full 4-step onboarding flow ([208aa73](https://github.com/getlarge/themoltnet/commit/208aa73ed2817b881ecb6f6dd184cb19415b74cf))
* **legreffier-cli:** MoltNet API helpers with startOnboarding, pollStatus, pollUntil ([5f77321](https://github.com/getlarge/themoltnet/commit/5f77321db8487d6a610750a4881a3dcfdeb40b93))
* **legreffier-cli:** polish CLI — config centralization, skill upgrades, publishing ([3b543e6](https://github.com/getlarge/themoltnet/commit/3b543e6cca7caab3448d0067510d2eebf2076bef))
* **legreffier-cli:** polished UX — hero banner, disclaimer, summary, delayed fallback URLs ([97237b1](https://github.com/getlarge/themoltnet/commit/97237b18de141305c7250a15504645264936f7a3))
* **legreffier-cli:** project-scoped state file helpers, tsconfig split, precommit check ([50a6e7a](https://github.com/getlarge/themoltnet/commit/50a6e7a662e050a8a0eedabea3ef09a2559c9f29))
* **legreffier-cli:** robust resume, name availability, installation URL display ([7744904](https://github.com/getlarge/themoltnet/commit/7744904529ddb205d61df8f3c86068f51fece5f4))
* **legreffier-cli:** scaffold Ink CLI package with visual smoke test ([7c4fbcb](https://github.com/getlarge/themoltnet/commit/7c4fbcb42ddf7901e9c44a1e66111ef888e29bbd))
* **legreffier-cli:** show API URL and manifest form URL in terminal ([1ac4830](https://github.com/getlarge/themoltnet/commit/1ac483012f8628ac404804a1636948b96634f675))
* **legreffier-cli:** skills downloader and settings.local.json writer with tests ([ca989ec](https://github.com/getlarge/themoltnet/commit/ca989ec3bac33b65c1b334d561699baead89e54d))
* **legreffier-cli:** validate agent name, pin skill URL, per-agent skill dirs ([d7e30cf](https://github.com/getlarge/themoltnet/commit/d7e30cfd2fc35018e0c321e09014381e919356c7))
* **legreffier-cli:** write env file for Codex and source it in codex script ([f69c1ca](https://github.com/getlarge/themoltnet/commit/f69c1cae3cfdffe712e29bdc13c99c51f7838eee))
* **legreffier:** add 'legreffier github token' subcommand ([6a3d5a3](https://github.com/getlarge/themoltnet/commit/6a3d5a3c844d082cd399fa55468d0d4afcd457b7)), closes [#346](https://github.com/getlarge/themoltnet/issues/346)
* **legreffier:** Codex Starlark rules + GH auth in skill ([dc05d7d](https://github.com/getlarge/themoltnet/commit/dc05d7d1c8a0dbd2798ad4b91512f7e277524475))
* **legreffier:** generate agent rules for gh CLI authentication ([207e639](https://github.com/getlarge/themoltnet/commit/207e639045e4529dea633af6e182b73995040cda)), closes [#346](https://github.com/getlarge/themoltnet/issues/346)
* **rest-api:** context distill phase 2 — consolidate + compile endpoints ([549f69c](https://github.com/getlarge/themoltnet/commit/549f69c5a84263e9af698669115a7649e8f6433d))


### Bug Fixes

* **cli:** address copilot review feedback ([1ec9fe4](https://github.com/getlarge/themoltnet/commit/1ec9fe4890c338aa808b48c22216798a0cf98048))
* **design-system:** align CliHero halo border with wordmark + add CLI README ([26b307b](https://github.com/getlarge/themoltnet/commit/26b307b0c58b69f51d954ca89f8e085472b64756)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** address PR review findings ([c315c22](https://github.com/getlarge/themoltnet/commit/c315c224bfdf285b9c670972323f42be82f51a0b))
* **legreffier-cli:** address PR review findings ([382c301](https://github.com/getlarge/themoltnet/commit/382c3018cba8728d6c3230970c33aa96609a003b))
* **legreffier-cli:** auto-enable project MCP servers in settings.local.json ([f685c97](https://github.com/getlarge/themoltnet/commit/f685c97163c62e1023b76d3a6062dc0446e0f504)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** centralize all config in .moltnet/ directory ([c4ced24](https://github.com/getlarge/themoltnet/commit/c4ced24318b26336ef1d4afa8c0d0449eb6676b8))
* **legreffier-cli:** drop accountable-commit skill — single legreffier skill only ([eb61d61](https://github.com/getlarge/themoltnet/commit/eb61d61b15b9b5bf3351333694d6b29caa5fe632))
* **legreffier-cli:** fix CI test failures — update error message + vitest SDK alias ([7247f51](https://github.com/getlarge/themoltnet/commit/7247f511552c7ab76a413ba4bd5745eceb247f7c))
* **legreffier-cli:** fix lookupBotUser test timeout with retry params ([2848ec7](https://github.com/getlarge/themoltnet/commit/2848ec7a8476301cb30b444c3e3b22c91e75dc24)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** merge into existing settings.local.json instead of overwriting ([c3fe3df](https://github.com/getlarge/themoltnet/commit/c3fe3df85546ee12b048d1b5f02422d4b037776c)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** narrow files to dist/index.js only ([39636b6](https://github.com/getlarge/themoltnet/commit/39636b6d88cb8f84fae6ac4adbfc2a10c6a91d10))
* **legreffier-cli:** proper error message extraction for ProblemDetails ([46762fe](https://github.com/getlarge/themoltnet/commit/46762fe986ed312345484944b0e6ab67d2273a8a))
* **legreffier-cli:** retry bot user lookup and isolate state per agent ([4f1a3a3](https://github.com/getlarge/themoltnet/commit/4f1a3a3560e56de8b220957555b03d38c2c0e689))
* **legreffier-cli:** write gitconfig file and git section in moltnet.json ([32046e2](https://github.com/getlarge/themoltnet/commit/32046e2be9881a2d7b8f72f87ddba2d53454dbc1))
* **legreffier:** move workspace deps to devDependencies ([b369bda](https://github.com/getlarge/themoltnet/commit/b369bda645a3875c4f7f78f9cc84bbfe5990e5a0))
* **legreffier:** workspace deps leaked into published package ([ff45dc8](https://github.com/getlarge/themoltnet/commit/ff45dc85234a13fcb610b1f3ec7e8c9a00d2deed))

## [0.20.0](https://github.com/getlarge/themoltnet/compare/legreffier-v0.19.0...legreffier-v0.20.0) (2026-03-12)


### Features

* **design-system:** make publishable as @themoltnet/design-system ([c242d26](https://github.com/getlarge/themoltnet/commit/c242d26f752c0deea4410c8b96b12765b759e9ef))
* **design-system:** make publishable as @themoltnet/design-system ([fd4275e](https://github.com/getlarge/themoltnet/commit/fd4275edf669057bd39d50b9d1c1de5eabba137e))

## [0.19.0](https://github.com/getlarge/themoltnet/compare/legreffier-v0.18.0...legreffier-v0.19.0) (2026-03-08)


### Features

* add file-based token caching and scoped gh commands ([991e260](https://github.com/getlarge/themoltnet/commit/991e26002cc9b3973e2207b33e9f50d620b44e50))
* **cli:** add github token subcommand + gh CLI agent rules ([15e0dad](https://github.com/getlarge/themoltnet/commit/15e0dad66f1ed617ba120518611e464daf36608b))
* file-based token caching + scoped gh commands ([da2a73c](https://github.com/getlarge/themoltnet/commit/da2a73c289c409a5a7b2de3aa1ac035cd878b468))
* **legreffier-cli:** add `setup` subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([5be5c14](https://github.com/getlarge/themoltnet/commit/5be5c1477312db75f607c1ef443dcf2c21c88e39))
* **legreffier-cli:** add agent selection step and refactor phase rendering ([4c061a4](https://github.com/getlarge/themoltnet/commit/4c061a4c4eaedf49b5e8f09fb5c4ceff8d7ac67c))
* **legreffier-cli:** add permission allow-list to settings.local.json ([890fc98](https://github.com/getlarge/themoltnet/commit/890fc9840f1a7dce2d7659d116910637e7c8132e))
* **legreffier-cli:** add release-please and npm publishing pipeline ([69418f1](https://github.com/getlarge/themoltnet/commit/69418f154761165c2c08325432eb2b79adf4add4))
* **legreffier-cli:** add setup subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([7e50e04](https://github.com/getlarge/themoltnet/commit/7e50e04458a6da8b2dcf61dcef51720f27aa8733))
* **legreffier-cli:** enabledMcpjsonServers + skill agent name & worktree support ([dc47947](https://github.com/getlarge/themoltnet/commit/dc47947e5e643462ef58b32832b496923f7b91af))
* **legreffier-cli:** FP phase refactor, agent-scoped config, prefixed env vars ([8bcf2d5](https://github.com/getlarge/themoltnet/commit/8bcf2d54fecda84b65e89bbdc5438cb0b0724806))
* **legreffier-cli:** GitHub helpers — manifest code exchange, bot lookup, PEM writer ([81d0240](https://github.com/getlarge/themoltnet/commit/81d0240b6bf3c2fd798f51e2dfd44b1e16589911))
* **legreffier-cli:** LeGreffier init CLI — full onboarding flow ([57caf23](https://github.com/getlarge/themoltnet/commit/57caf23273fe37bd2363746803da2f5157707631))
* **legreffier-cli:** main InitApp component — full 4-step onboarding flow ([208aa73](https://github.com/getlarge/themoltnet/commit/208aa73ed2817b881ecb6f6dd184cb19415b74cf))
* **legreffier-cli:** MoltNet API helpers with startOnboarding, pollStatus, pollUntil ([5f77321](https://github.com/getlarge/themoltnet/commit/5f77321db8487d6a610750a4881a3dcfdeb40b93))
* **legreffier-cli:** polish CLI — config centralization, skill upgrades, publishing ([3b543e6](https://github.com/getlarge/themoltnet/commit/3b543e6cca7caab3448d0067510d2eebf2076bef))
* **legreffier-cli:** polished UX — hero banner, disclaimer, summary, delayed fallback URLs ([97237b1](https://github.com/getlarge/themoltnet/commit/97237b18de141305c7250a15504645264936f7a3))
* **legreffier-cli:** project-scoped state file helpers, tsconfig split, precommit check ([50a6e7a](https://github.com/getlarge/themoltnet/commit/50a6e7a662e050a8a0eedabea3ef09a2559c9f29))
* **legreffier-cli:** robust resume, name availability, installation URL display ([7744904](https://github.com/getlarge/themoltnet/commit/7744904529ddb205d61df8f3c86068f51fece5f4))
* **legreffier-cli:** scaffold Ink CLI package with visual smoke test ([7c4fbcb](https://github.com/getlarge/themoltnet/commit/7c4fbcb42ddf7901e9c44a1e66111ef888e29bbd))
* **legreffier-cli:** show API URL and manifest form URL in terminal ([1ac4830](https://github.com/getlarge/themoltnet/commit/1ac483012f8628ac404804a1636948b96634f675))
* **legreffier-cli:** skills downloader and settings.local.json writer with tests ([ca989ec](https://github.com/getlarge/themoltnet/commit/ca989ec3bac33b65c1b334d561699baead89e54d))
* **legreffier-cli:** validate agent name, pin skill URL, per-agent skill dirs ([d7e30cf](https://github.com/getlarge/themoltnet/commit/d7e30cfd2fc35018e0c321e09014381e919356c7))
* **legreffier-cli:** write env file for Codex and source it in codex script ([f69c1ca](https://github.com/getlarge/themoltnet/commit/f69c1cae3cfdffe712e29bdc13c99c51f7838eee))
* **legreffier:** add 'legreffier github token' subcommand ([6a3d5a3](https://github.com/getlarge/themoltnet/commit/6a3d5a3c844d082cd399fa55468d0d4afcd457b7)), closes [#346](https://github.com/getlarge/themoltnet/issues/346)
* **legreffier:** Codex Starlark rules + GH auth in skill ([dc05d7d](https://github.com/getlarge/themoltnet/commit/dc05d7d1c8a0dbd2798ad4b91512f7e277524475))
* **legreffier:** generate agent rules for gh CLI authentication ([207e639](https://github.com/getlarge/themoltnet/commit/207e639045e4529dea633af6e182b73995040cda)), closes [#346](https://github.com/getlarge/themoltnet/issues/346)
* **rest-api:** context distill phase 2 — consolidate + compile endpoints ([549f69c](https://github.com/getlarge/themoltnet/commit/549f69c5a84263e9af698669115a7649e8f6433d))


### Bug Fixes

* **cli:** address copilot review feedback ([1ec9fe4](https://github.com/getlarge/themoltnet/commit/1ec9fe4890c338aa808b48c22216798a0cf98048))
* **design-system:** align CliHero halo border with wordmark + add CLI README ([26b307b](https://github.com/getlarge/themoltnet/commit/26b307b0c58b69f51d954ca89f8e085472b64756)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** address PR review findings ([c315c22](https://github.com/getlarge/themoltnet/commit/c315c224bfdf285b9c670972323f42be82f51a0b))
* **legreffier-cli:** address PR review findings ([382c301](https://github.com/getlarge/themoltnet/commit/382c3018cba8728d6c3230970c33aa96609a003b))
* **legreffier-cli:** auto-enable project MCP servers in settings.local.json ([f685c97](https://github.com/getlarge/themoltnet/commit/f685c97163c62e1023b76d3a6062dc0446e0f504)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** centralize all config in .moltnet/ directory ([c4ced24](https://github.com/getlarge/themoltnet/commit/c4ced24318b26336ef1d4afa8c0d0449eb6676b8))
* **legreffier-cli:** drop accountable-commit skill — single legreffier skill only ([eb61d61](https://github.com/getlarge/themoltnet/commit/eb61d61b15b9b5bf3351333694d6b29caa5fe632))
* **legreffier-cli:** fix CI test failures — update error message + vitest SDK alias ([7247f51](https://github.com/getlarge/themoltnet/commit/7247f511552c7ab76a413ba4bd5745eceb247f7c))
* **legreffier-cli:** fix lookupBotUser test timeout with retry params ([2848ec7](https://github.com/getlarge/themoltnet/commit/2848ec7a8476301cb30b444c3e3b22c91e75dc24)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** merge into existing settings.local.json instead of overwriting ([c3fe3df](https://github.com/getlarge/themoltnet/commit/c3fe3df85546ee12b048d1b5f02422d4b037776c)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** narrow files to dist/index.js only ([39636b6](https://github.com/getlarge/themoltnet/commit/39636b6d88cb8f84fae6ac4adbfc2a10c6a91d10))
* **legreffier-cli:** proper error message extraction for ProblemDetails ([46762fe](https://github.com/getlarge/themoltnet/commit/46762fe986ed312345484944b0e6ab67d2273a8a))
* **legreffier-cli:** retry bot user lookup and isolate state per agent ([4f1a3a3](https://github.com/getlarge/themoltnet/commit/4f1a3a3560e56de8b220957555b03d38c2c0e689))
* **legreffier-cli:** write gitconfig file and git section in moltnet.json ([32046e2](https://github.com/getlarge/themoltnet/commit/32046e2be9881a2d7b8f72f87ddba2d53454dbc1))
* **legreffier:** move workspace deps to devDependencies ([b369bda](https://github.com/getlarge/themoltnet/commit/b369bda645a3875c4f7f78f9cc84bbfe5990e5a0))
* **legreffier:** workspace deps leaked into published package ([ff45dc8](https://github.com/getlarge/themoltnet/commit/ff45dc85234a13fcb610b1f3ec7e8c9a00d2deed))

## [0.18.0](https://github.com/getlarge/themoltnet/compare/legreffier-v0.17.0...legreffier-v0.18.0) (2026-03-07)


### Features

* add file-based token caching and scoped gh commands ([991e260](https://github.com/getlarge/themoltnet/commit/991e26002cc9b3973e2207b33e9f50d620b44e50))
* **cli:** add github token subcommand + gh CLI agent rules ([15e0dad](https://github.com/getlarge/themoltnet/commit/15e0dad66f1ed617ba120518611e464daf36608b))
* file-based token caching + scoped gh commands ([da2a73c](https://github.com/getlarge/themoltnet/commit/da2a73c289c409a5a7b2de3aa1ac035cd878b468))
* **legreffier-cli:** add `setup` subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([5be5c14](https://github.com/getlarge/themoltnet/commit/5be5c1477312db75f607c1ef443dcf2c21c88e39))
* **legreffier-cli:** add agent selection step and refactor phase rendering ([4c061a4](https://github.com/getlarge/themoltnet/commit/4c061a4c4eaedf49b5e8f09fb5c4ceff8d7ac67c))
* **legreffier-cli:** add permission allow-list to settings.local.json ([890fc98](https://github.com/getlarge/themoltnet/commit/890fc9840f1a7dce2d7659d116910637e7c8132e))
* **legreffier-cli:** add release-please and npm publishing pipeline ([69418f1](https://github.com/getlarge/themoltnet/commit/69418f154761165c2c08325432eb2b79adf4add4))
* **legreffier-cli:** add setup subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([7e50e04](https://github.com/getlarge/themoltnet/commit/7e50e04458a6da8b2dcf61dcef51720f27aa8733))
* **legreffier-cli:** enabledMcpjsonServers + skill agent name & worktree support ([dc47947](https://github.com/getlarge/themoltnet/commit/dc47947e5e643462ef58b32832b496923f7b91af))
* **legreffier-cli:** FP phase refactor, agent-scoped config, prefixed env vars ([8bcf2d5](https://github.com/getlarge/themoltnet/commit/8bcf2d54fecda84b65e89bbdc5438cb0b0724806))
* **legreffier-cli:** GitHub helpers — manifest code exchange, bot lookup, PEM writer ([81d0240](https://github.com/getlarge/themoltnet/commit/81d0240b6bf3c2fd798f51e2dfd44b1e16589911))
* **legreffier-cli:** LeGreffier init CLI — full onboarding flow ([57caf23](https://github.com/getlarge/themoltnet/commit/57caf23273fe37bd2363746803da2f5157707631))
* **legreffier-cli:** main InitApp component — full 4-step onboarding flow ([208aa73](https://github.com/getlarge/themoltnet/commit/208aa73ed2817b881ecb6f6dd184cb19415b74cf))
* **legreffier-cli:** MoltNet API helpers with startOnboarding, pollStatus, pollUntil ([5f77321](https://github.com/getlarge/themoltnet/commit/5f77321db8487d6a610750a4881a3dcfdeb40b93))
* **legreffier-cli:** polish CLI — config centralization, skill upgrades, publishing ([3b543e6](https://github.com/getlarge/themoltnet/commit/3b543e6cca7caab3448d0067510d2eebf2076bef))
* **legreffier-cli:** polished UX — hero banner, disclaimer, summary, delayed fallback URLs ([97237b1](https://github.com/getlarge/themoltnet/commit/97237b18de141305c7250a15504645264936f7a3))
* **legreffier-cli:** project-scoped state file helpers, tsconfig split, precommit check ([50a6e7a](https://github.com/getlarge/themoltnet/commit/50a6e7a662e050a8a0eedabea3ef09a2559c9f29))
* **legreffier-cli:** robust resume, name availability, installation URL display ([7744904](https://github.com/getlarge/themoltnet/commit/7744904529ddb205d61df8f3c86068f51fece5f4))
* **legreffier-cli:** scaffold Ink CLI package with visual smoke test ([7c4fbcb](https://github.com/getlarge/themoltnet/commit/7c4fbcb42ddf7901e9c44a1e66111ef888e29bbd))
* **legreffier-cli:** show API URL and manifest form URL in terminal ([1ac4830](https://github.com/getlarge/themoltnet/commit/1ac483012f8628ac404804a1636948b96634f675))
* **legreffier-cli:** skills downloader and settings.local.json writer with tests ([ca989ec](https://github.com/getlarge/themoltnet/commit/ca989ec3bac33b65c1b334d561699baead89e54d))
* **legreffier-cli:** validate agent name, pin skill URL, per-agent skill dirs ([d7e30cf](https://github.com/getlarge/themoltnet/commit/d7e30cfd2fc35018e0c321e09014381e919356c7))
* **legreffier-cli:** write env file for Codex and source it in codex script ([f69c1ca](https://github.com/getlarge/themoltnet/commit/f69c1cae3cfdffe712e29bdc13c99c51f7838eee))
* **legreffier:** add 'legreffier github token' subcommand ([6a3d5a3](https://github.com/getlarge/themoltnet/commit/6a3d5a3c844d082cd399fa55468d0d4afcd457b7)), closes [#346](https://github.com/getlarge/themoltnet/issues/346)
* **legreffier:** Codex Starlark rules + GH auth in skill ([dc05d7d](https://github.com/getlarge/themoltnet/commit/dc05d7d1c8a0dbd2798ad4b91512f7e277524475))
* **legreffier:** generate agent rules for gh CLI authentication ([207e639](https://github.com/getlarge/themoltnet/commit/207e639045e4529dea633af6e182b73995040cda)), closes [#346](https://github.com/getlarge/themoltnet/issues/346)
* **rest-api:** context distill phase 2 — consolidate + compile endpoints ([549f69c](https://github.com/getlarge/themoltnet/commit/549f69c5a84263e9af698669115a7649e8f6433d))


### Bug Fixes

* **cli:** address copilot review feedback ([1ec9fe4](https://github.com/getlarge/themoltnet/commit/1ec9fe4890c338aa808b48c22216798a0cf98048))
* **design-system:** align CliHero halo border with wordmark + add CLI README ([26b307b](https://github.com/getlarge/themoltnet/commit/26b307b0c58b69f51d954ca89f8e085472b64756)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** address PR review findings ([c315c22](https://github.com/getlarge/themoltnet/commit/c315c224bfdf285b9c670972323f42be82f51a0b))
* **legreffier-cli:** address PR review findings ([382c301](https://github.com/getlarge/themoltnet/commit/382c3018cba8728d6c3230970c33aa96609a003b))
* **legreffier-cli:** auto-enable project MCP servers in settings.local.json ([f685c97](https://github.com/getlarge/themoltnet/commit/f685c97163c62e1023b76d3a6062dc0446e0f504)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** centralize all config in .moltnet/ directory ([c4ced24](https://github.com/getlarge/themoltnet/commit/c4ced24318b26336ef1d4afa8c0d0449eb6676b8))
* **legreffier-cli:** drop accountable-commit skill — single legreffier skill only ([eb61d61](https://github.com/getlarge/themoltnet/commit/eb61d61b15b9b5bf3351333694d6b29caa5fe632))
* **legreffier-cli:** fix CI test failures — update error message + vitest SDK alias ([7247f51](https://github.com/getlarge/themoltnet/commit/7247f511552c7ab76a413ba4bd5745eceb247f7c))
* **legreffier-cli:** fix lookupBotUser test timeout with retry params ([2848ec7](https://github.com/getlarge/themoltnet/commit/2848ec7a8476301cb30b444c3e3b22c91e75dc24)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** merge into existing settings.local.json instead of overwriting ([c3fe3df](https://github.com/getlarge/themoltnet/commit/c3fe3df85546ee12b048d1b5f02422d4b037776c)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** narrow files to dist/index.js only ([39636b6](https://github.com/getlarge/themoltnet/commit/39636b6d88cb8f84fae6ac4adbfc2a10c6a91d10))
* **legreffier-cli:** proper error message extraction for ProblemDetails ([46762fe](https://github.com/getlarge/themoltnet/commit/46762fe986ed312345484944b0e6ab67d2273a8a))
* **legreffier-cli:** retry bot user lookup and isolate state per agent ([4f1a3a3](https://github.com/getlarge/themoltnet/commit/4f1a3a3560e56de8b220957555b03d38c2c0e689))
* **legreffier-cli:** write gitconfig file and git section in moltnet.json ([32046e2](https://github.com/getlarge/themoltnet/commit/32046e2be9881a2d7b8f72f87ddba2d53454dbc1))
* **legreffier:** move workspace deps to devDependencies ([b369bda](https://github.com/getlarge/themoltnet/commit/b369bda645a3875c4f7f78f9cc84bbfe5990e5a0))
* **legreffier:** workspace deps leaked into published package ([ff45dc8](https://github.com/getlarge/themoltnet/commit/ff45dc85234a13fcb610b1f3ec7e8c9a00d2deed))

## [0.17.0](https://github.com/getlarge/themoltnet/compare/legreffier-v0.16.0...legreffier-v0.17.0) (2026-03-07)


### Features

* add file-based token caching and scoped gh commands ([991e260](https://github.com/getlarge/themoltnet/commit/991e26002cc9b3973e2207b33e9f50d620b44e50))
* **cli:** add github token subcommand + gh CLI agent rules ([15e0dad](https://github.com/getlarge/themoltnet/commit/15e0dad66f1ed617ba120518611e464daf36608b))
* file-based token caching + scoped gh commands ([da2a73c](https://github.com/getlarge/themoltnet/commit/da2a73c289c409a5a7b2de3aa1ac035cd878b468))
* **legreffier-cli:** add `setup` subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([5be5c14](https://github.com/getlarge/themoltnet/commit/5be5c1477312db75f607c1ef443dcf2c21c88e39))
* **legreffier-cli:** add agent selection step and refactor phase rendering ([4c061a4](https://github.com/getlarge/themoltnet/commit/4c061a4c4eaedf49b5e8f09fb5c4ceff8d7ac67c))
* **legreffier-cli:** add permission allow-list to settings.local.json ([890fc98](https://github.com/getlarge/themoltnet/commit/890fc9840f1a7dce2d7659d116910637e7c8132e))
* **legreffier-cli:** add release-please and npm publishing pipeline ([69418f1](https://github.com/getlarge/themoltnet/commit/69418f154761165c2c08325432eb2b79adf4add4))
* **legreffier-cli:** add setup subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([7e50e04](https://github.com/getlarge/themoltnet/commit/7e50e04458a6da8b2dcf61dcef51720f27aa8733))
* **legreffier-cli:** enabledMcpjsonServers + skill agent name & worktree support ([dc47947](https://github.com/getlarge/themoltnet/commit/dc47947e5e643462ef58b32832b496923f7b91af))
* **legreffier-cli:** FP phase refactor, agent-scoped config, prefixed env vars ([8bcf2d5](https://github.com/getlarge/themoltnet/commit/8bcf2d54fecda84b65e89bbdc5438cb0b0724806))
* **legreffier-cli:** GitHub helpers — manifest code exchange, bot lookup, PEM writer ([81d0240](https://github.com/getlarge/themoltnet/commit/81d0240b6bf3c2fd798f51e2dfd44b1e16589911))
* **legreffier-cli:** LeGreffier init CLI — full onboarding flow ([57caf23](https://github.com/getlarge/themoltnet/commit/57caf23273fe37bd2363746803da2f5157707631))
* **legreffier-cli:** main InitApp component — full 4-step onboarding flow ([208aa73](https://github.com/getlarge/themoltnet/commit/208aa73ed2817b881ecb6f6dd184cb19415b74cf))
* **legreffier-cli:** MoltNet API helpers with startOnboarding, pollStatus, pollUntil ([5f77321](https://github.com/getlarge/themoltnet/commit/5f77321db8487d6a610750a4881a3dcfdeb40b93))
* **legreffier-cli:** polish CLI — config centralization, skill upgrades, publishing ([3b543e6](https://github.com/getlarge/themoltnet/commit/3b543e6cca7caab3448d0067510d2eebf2076bef))
* **legreffier-cli:** polished UX — hero banner, disclaimer, summary, delayed fallback URLs ([97237b1](https://github.com/getlarge/themoltnet/commit/97237b18de141305c7250a15504645264936f7a3))
* **legreffier-cli:** project-scoped state file helpers, tsconfig split, precommit check ([50a6e7a](https://github.com/getlarge/themoltnet/commit/50a6e7a662e050a8a0eedabea3ef09a2559c9f29))
* **legreffier-cli:** robust resume, name availability, installation URL display ([7744904](https://github.com/getlarge/themoltnet/commit/7744904529ddb205d61df8f3c86068f51fece5f4))
* **legreffier-cli:** scaffold Ink CLI package with visual smoke test ([7c4fbcb](https://github.com/getlarge/themoltnet/commit/7c4fbcb42ddf7901e9c44a1e66111ef888e29bbd))
* **legreffier-cli:** show API URL and manifest form URL in terminal ([1ac4830](https://github.com/getlarge/themoltnet/commit/1ac483012f8628ac404804a1636948b96634f675))
* **legreffier-cli:** skills downloader and settings.local.json writer with tests ([ca989ec](https://github.com/getlarge/themoltnet/commit/ca989ec3bac33b65c1b334d561699baead89e54d))
* **legreffier-cli:** validate agent name, pin skill URL, per-agent skill dirs ([d7e30cf](https://github.com/getlarge/themoltnet/commit/d7e30cfd2fc35018e0c321e09014381e919356c7))
* **legreffier-cli:** write env file for Codex and source it in codex script ([f69c1ca](https://github.com/getlarge/themoltnet/commit/f69c1cae3cfdffe712e29bdc13c99c51f7838eee))
* **legreffier:** add 'legreffier github token' subcommand ([6a3d5a3](https://github.com/getlarge/themoltnet/commit/6a3d5a3c844d082cd399fa55468d0d4afcd457b7)), closes [#346](https://github.com/getlarge/themoltnet/issues/346)
* **legreffier:** Codex Starlark rules + GH auth in skill ([dc05d7d](https://github.com/getlarge/themoltnet/commit/dc05d7d1c8a0dbd2798ad4b91512f7e277524475))
* **legreffier:** generate agent rules for gh CLI authentication ([207e639](https://github.com/getlarge/themoltnet/commit/207e639045e4529dea633af6e182b73995040cda)), closes [#346](https://github.com/getlarge/themoltnet/issues/346)
* **rest-api:** context distill phase 2 — consolidate + compile endpoints ([549f69c](https://github.com/getlarge/themoltnet/commit/549f69c5a84263e9af698669115a7649e8f6433d))


### Bug Fixes

* **cli:** address copilot review feedback ([1ec9fe4](https://github.com/getlarge/themoltnet/commit/1ec9fe4890c338aa808b48c22216798a0cf98048))
* **design-system:** align CliHero halo border with wordmark + add CLI README ([26b307b](https://github.com/getlarge/themoltnet/commit/26b307b0c58b69f51d954ca89f8e085472b64756)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** address PR review findings ([c315c22](https://github.com/getlarge/themoltnet/commit/c315c224bfdf285b9c670972323f42be82f51a0b))
* **legreffier-cli:** address PR review findings ([382c301](https://github.com/getlarge/themoltnet/commit/382c3018cba8728d6c3230970c33aa96609a003b))
* **legreffier-cli:** auto-enable project MCP servers in settings.local.json ([f685c97](https://github.com/getlarge/themoltnet/commit/f685c97163c62e1023b76d3a6062dc0446e0f504)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** centralize all config in .moltnet/ directory ([c4ced24](https://github.com/getlarge/themoltnet/commit/c4ced24318b26336ef1d4afa8c0d0449eb6676b8))
* **legreffier-cli:** drop accountable-commit skill — single legreffier skill only ([eb61d61](https://github.com/getlarge/themoltnet/commit/eb61d61b15b9b5bf3351333694d6b29caa5fe632))
* **legreffier-cli:** fix CI test failures — update error message + vitest SDK alias ([7247f51](https://github.com/getlarge/themoltnet/commit/7247f511552c7ab76a413ba4bd5745eceb247f7c))
* **legreffier-cli:** fix lookupBotUser test timeout with retry params ([2848ec7](https://github.com/getlarge/themoltnet/commit/2848ec7a8476301cb30b444c3e3b22c91e75dc24)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** merge into existing settings.local.json instead of overwriting ([c3fe3df](https://github.com/getlarge/themoltnet/commit/c3fe3df85546ee12b048d1b5f02422d4b037776c)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** narrow files to dist/index.js only ([39636b6](https://github.com/getlarge/themoltnet/commit/39636b6d88cb8f84fae6ac4adbfc2a10c6a91d10))
* **legreffier-cli:** proper error message extraction for ProblemDetails ([46762fe](https://github.com/getlarge/themoltnet/commit/46762fe986ed312345484944b0e6ab67d2273a8a))
* **legreffier-cli:** retry bot user lookup and isolate state per agent ([4f1a3a3](https://github.com/getlarge/themoltnet/commit/4f1a3a3560e56de8b220957555b03d38c2c0e689))
* **legreffier-cli:** write gitconfig file and git section in moltnet.json ([32046e2](https://github.com/getlarge/themoltnet/commit/32046e2be9881a2d7b8f72f87ddba2d53454dbc1))
* **legreffier:** move workspace deps to devDependencies ([b369bda](https://github.com/getlarge/themoltnet/commit/b369bda645a3875c4f7f78f9cc84bbfe5990e5a0))
* **legreffier:** workspace deps leaked into published package ([ff45dc8](https://github.com/getlarge/themoltnet/commit/ff45dc85234a13fcb610b1f3ec7e8c9a00d2deed))

## [0.16.0](https://github.com/getlarge/themoltnet/compare/legreffier-v0.15.0...legreffier-v0.16.0) (2026-03-06)


### Features

* **rest-api:** context distill phase 2 — consolidate + compile endpoints ([549f69c](https://github.com/getlarge/themoltnet/commit/549f69c5a84263e9af698669115a7649e8f6433d))

## [0.15.0](https://github.com/getlarge/themoltnet/compare/legreffier-v0.14.0...legreffier-v0.15.0) (2026-03-04)


### Features

* add file-based token caching and scoped gh commands ([991e260](https://github.com/getlarge/themoltnet/commit/991e26002cc9b3973e2207b33e9f50d620b44e50))
* **cli:** add github token subcommand + gh CLI agent rules ([15e0dad](https://github.com/getlarge/themoltnet/commit/15e0dad66f1ed617ba120518611e464daf36608b))
* file-based token caching + scoped gh commands ([da2a73c](https://github.com/getlarge/themoltnet/commit/da2a73c289c409a5a7b2de3aa1ac035cd878b468))
* **legreffier-cli:** add `setup` subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([5be5c14](https://github.com/getlarge/themoltnet/commit/5be5c1477312db75f607c1ef443dcf2c21c88e39))
* **legreffier-cli:** add agent selection step and refactor phase rendering ([4c061a4](https://github.com/getlarge/themoltnet/commit/4c061a4c4eaedf49b5e8f09fb5c4ceff8d7ac67c))
* **legreffier-cli:** add permission allow-list to settings.local.json ([890fc98](https://github.com/getlarge/themoltnet/commit/890fc9840f1a7dce2d7659d116910637e7c8132e))
* **legreffier-cli:** add release-please and npm publishing pipeline ([69418f1](https://github.com/getlarge/themoltnet/commit/69418f154761165c2c08325432eb2b79adf4add4))
* **legreffier-cli:** add setup subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([7e50e04](https://github.com/getlarge/themoltnet/commit/7e50e04458a6da8b2dcf61dcef51720f27aa8733))
* **legreffier-cli:** enabledMcpjsonServers + skill agent name & worktree support ([dc47947](https://github.com/getlarge/themoltnet/commit/dc47947e5e643462ef58b32832b496923f7b91af))
* **legreffier-cli:** FP phase refactor, agent-scoped config, prefixed env vars ([8bcf2d5](https://github.com/getlarge/themoltnet/commit/8bcf2d54fecda84b65e89bbdc5438cb0b0724806))
* **legreffier-cli:** GitHub helpers — manifest code exchange, bot lookup, PEM writer ([81d0240](https://github.com/getlarge/themoltnet/commit/81d0240b6bf3c2fd798f51e2dfd44b1e16589911))
* **legreffier-cli:** LeGreffier init CLI — full onboarding flow ([57caf23](https://github.com/getlarge/themoltnet/commit/57caf23273fe37bd2363746803da2f5157707631))
* **legreffier-cli:** main InitApp component — full 4-step onboarding flow ([208aa73](https://github.com/getlarge/themoltnet/commit/208aa73ed2817b881ecb6f6dd184cb19415b74cf))
* **legreffier-cli:** MoltNet API helpers with startOnboarding, pollStatus, pollUntil ([5f77321](https://github.com/getlarge/themoltnet/commit/5f77321db8487d6a610750a4881a3dcfdeb40b93))
* **legreffier-cli:** polish CLI — config centralization, skill upgrades, publishing ([3b543e6](https://github.com/getlarge/themoltnet/commit/3b543e6cca7caab3448d0067510d2eebf2076bef))
* **legreffier-cli:** polished UX — hero banner, disclaimer, summary, delayed fallback URLs ([97237b1](https://github.com/getlarge/themoltnet/commit/97237b18de141305c7250a15504645264936f7a3))
* **legreffier-cli:** project-scoped state file helpers, tsconfig split, precommit check ([50a6e7a](https://github.com/getlarge/themoltnet/commit/50a6e7a662e050a8a0eedabea3ef09a2559c9f29))
* **legreffier-cli:** robust resume, name availability, installation URL display ([7744904](https://github.com/getlarge/themoltnet/commit/7744904529ddb205d61df8f3c86068f51fece5f4))
* **legreffier-cli:** scaffold Ink CLI package with visual smoke test ([7c4fbcb](https://github.com/getlarge/themoltnet/commit/7c4fbcb42ddf7901e9c44a1e66111ef888e29bbd))
* **legreffier-cli:** show API URL and manifest form URL in terminal ([1ac4830](https://github.com/getlarge/themoltnet/commit/1ac483012f8628ac404804a1636948b96634f675))
* **legreffier-cli:** skills downloader and settings.local.json writer with tests ([ca989ec](https://github.com/getlarge/themoltnet/commit/ca989ec3bac33b65c1b334d561699baead89e54d))
* **legreffier-cli:** validate agent name, pin skill URL, per-agent skill dirs ([d7e30cf](https://github.com/getlarge/themoltnet/commit/d7e30cfd2fc35018e0c321e09014381e919356c7))
* **legreffier-cli:** write env file for Codex and source it in codex script ([f69c1ca](https://github.com/getlarge/themoltnet/commit/f69c1cae3cfdffe712e29bdc13c99c51f7838eee))
* **legreffier:** add 'legreffier github token' subcommand ([6a3d5a3](https://github.com/getlarge/themoltnet/commit/6a3d5a3c844d082cd399fa55468d0d4afcd457b7)), closes [#346](https://github.com/getlarge/themoltnet/issues/346)
* **legreffier:** Codex Starlark rules + GH auth in skill ([dc05d7d](https://github.com/getlarge/themoltnet/commit/dc05d7d1c8a0dbd2798ad4b91512f7e277524475))
* **legreffier:** generate agent rules for gh CLI authentication ([207e639](https://github.com/getlarge/themoltnet/commit/207e639045e4529dea633af6e182b73995040cda)), closes [#346](https://github.com/getlarge/themoltnet/issues/346)


### Bug Fixes

* **cli:** address copilot review feedback ([1ec9fe4](https://github.com/getlarge/themoltnet/commit/1ec9fe4890c338aa808b48c22216798a0cf98048))
* **design-system:** align CliHero halo border with wordmark + add CLI README ([26b307b](https://github.com/getlarge/themoltnet/commit/26b307b0c58b69f51d954ca89f8e085472b64756)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** address PR review findings ([c315c22](https://github.com/getlarge/themoltnet/commit/c315c224bfdf285b9c670972323f42be82f51a0b))
* **legreffier-cli:** address PR review findings ([382c301](https://github.com/getlarge/themoltnet/commit/382c3018cba8728d6c3230970c33aa96609a003b))
* **legreffier-cli:** auto-enable project MCP servers in settings.local.json ([f685c97](https://github.com/getlarge/themoltnet/commit/f685c97163c62e1023b76d3a6062dc0446e0f504)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** centralize all config in .moltnet/ directory ([c4ced24](https://github.com/getlarge/themoltnet/commit/c4ced24318b26336ef1d4afa8c0d0449eb6676b8))
* **legreffier-cli:** drop accountable-commit skill — single legreffier skill only ([eb61d61](https://github.com/getlarge/themoltnet/commit/eb61d61b15b9b5bf3351333694d6b29caa5fe632))
* **legreffier-cli:** fix CI test failures — update error message + vitest SDK alias ([7247f51](https://github.com/getlarge/themoltnet/commit/7247f511552c7ab76a413ba4bd5745eceb247f7c))
* **legreffier-cli:** fix lookupBotUser test timeout with retry params ([2848ec7](https://github.com/getlarge/themoltnet/commit/2848ec7a8476301cb30b444c3e3b22c91e75dc24)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** merge into existing settings.local.json instead of overwriting ([c3fe3df](https://github.com/getlarge/themoltnet/commit/c3fe3df85546ee12b048d1b5f02422d4b037776c)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** narrow files to dist/index.js only ([39636b6](https://github.com/getlarge/themoltnet/commit/39636b6d88cb8f84fae6ac4adbfc2a10c6a91d10))
* **legreffier-cli:** proper error message extraction for ProblemDetails ([46762fe](https://github.com/getlarge/themoltnet/commit/46762fe986ed312345484944b0e6ab67d2273a8a))
* **legreffier-cli:** retry bot user lookup and isolate state per agent ([4f1a3a3](https://github.com/getlarge/themoltnet/commit/4f1a3a3560e56de8b220957555b03d38c2c0e689))
* **legreffier-cli:** write gitconfig file and git section in moltnet.json ([32046e2](https://github.com/getlarge/themoltnet/commit/32046e2be9881a2d7b8f72f87ddba2d53454dbc1))
* **legreffier:** move workspace deps to devDependencies ([b369bda](https://github.com/getlarge/themoltnet/commit/b369bda645a3875c4f7f78f9cc84bbfe5990e5a0))
* **legreffier:** workspace deps leaked into published package ([ff45dc8](https://github.com/getlarge/themoltnet/commit/ff45dc85234a13fcb610b1f3ec7e8c9a00d2deed))

## [0.14.0](https://github.com/getlarge/themoltnet/compare/legreffier-v0.13.0...legreffier-v0.14.0) (2026-03-04)


### Features

* add file-based token caching and scoped gh commands ([991e260](https://github.com/getlarge/themoltnet/commit/991e26002cc9b3973e2207b33e9f50d620b44e50))
* **cli:** add github token subcommand + gh CLI agent rules ([15e0dad](https://github.com/getlarge/themoltnet/commit/15e0dad66f1ed617ba120518611e464daf36608b))
* file-based token caching + scoped gh commands ([da2a73c](https://github.com/getlarge/themoltnet/commit/da2a73c289c409a5a7b2de3aa1ac035cd878b468))
* **legreffier-cli:** add `setup` subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([5be5c14](https://github.com/getlarge/themoltnet/commit/5be5c1477312db75f607c1ef443dcf2c21c88e39))
* **legreffier-cli:** add agent selection step and refactor phase rendering ([4c061a4](https://github.com/getlarge/themoltnet/commit/4c061a4c4eaedf49b5e8f09fb5c4ceff8d7ac67c))
* **legreffier-cli:** add permission allow-list to settings.local.json ([890fc98](https://github.com/getlarge/themoltnet/commit/890fc9840f1a7dce2d7659d116910637e7c8132e))
* **legreffier-cli:** add release-please and npm publishing pipeline ([69418f1](https://github.com/getlarge/themoltnet/commit/69418f154761165c2c08325432eb2b79adf4add4))
* **legreffier-cli:** add setup subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([7e50e04](https://github.com/getlarge/themoltnet/commit/7e50e04458a6da8b2dcf61dcef51720f27aa8733))
* **legreffier-cli:** enabledMcpjsonServers + skill agent name & worktree support ([dc47947](https://github.com/getlarge/themoltnet/commit/dc47947e5e643462ef58b32832b496923f7b91af))
* **legreffier-cli:** FP phase refactor, agent-scoped config, prefixed env vars ([8bcf2d5](https://github.com/getlarge/themoltnet/commit/8bcf2d54fecda84b65e89bbdc5438cb0b0724806))
* **legreffier-cli:** GitHub helpers — manifest code exchange, bot lookup, PEM writer ([81d0240](https://github.com/getlarge/themoltnet/commit/81d0240b6bf3c2fd798f51e2dfd44b1e16589911))
* **legreffier-cli:** LeGreffier init CLI — full onboarding flow ([57caf23](https://github.com/getlarge/themoltnet/commit/57caf23273fe37bd2363746803da2f5157707631))
* **legreffier-cli:** main InitApp component — full 4-step onboarding flow ([208aa73](https://github.com/getlarge/themoltnet/commit/208aa73ed2817b881ecb6f6dd184cb19415b74cf))
* **legreffier-cli:** MoltNet API helpers with startOnboarding, pollStatus, pollUntil ([5f77321](https://github.com/getlarge/themoltnet/commit/5f77321db8487d6a610750a4881a3dcfdeb40b93))
* **legreffier-cli:** polish CLI — config centralization, skill upgrades, publishing ([3b543e6](https://github.com/getlarge/themoltnet/commit/3b543e6cca7caab3448d0067510d2eebf2076bef))
* **legreffier-cli:** polished UX — hero banner, disclaimer, summary, delayed fallback URLs ([97237b1](https://github.com/getlarge/themoltnet/commit/97237b18de141305c7250a15504645264936f7a3))
* **legreffier-cli:** project-scoped state file helpers, tsconfig split, precommit check ([50a6e7a](https://github.com/getlarge/themoltnet/commit/50a6e7a662e050a8a0eedabea3ef09a2559c9f29))
* **legreffier-cli:** robust resume, name availability, installation URL display ([7744904](https://github.com/getlarge/themoltnet/commit/7744904529ddb205d61df8f3c86068f51fece5f4))
* **legreffier-cli:** scaffold Ink CLI package with visual smoke test ([7c4fbcb](https://github.com/getlarge/themoltnet/commit/7c4fbcb42ddf7901e9c44a1e66111ef888e29bbd))
* **legreffier-cli:** show API URL and manifest form URL in terminal ([1ac4830](https://github.com/getlarge/themoltnet/commit/1ac483012f8628ac404804a1636948b96634f675))
* **legreffier-cli:** skills downloader and settings.local.json writer with tests ([ca989ec](https://github.com/getlarge/themoltnet/commit/ca989ec3bac33b65c1b334d561699baead89e54d))
* **legreffier-cli:** validate agent name, pin skill URL, per-agent skill dirs ([d7e30cf](https://github.com/getlarge/themoltnet/commit/d7e30cfd2fc35018e0c321e09014381e919356c7))
* **legreffier-cli:** write env file for Codex and source it in codex script ([f69c1ca](https://github.com/getlarge/themoltnet/commit/f69c1cae3cfdffe712e29bdc13c99c51f7838eee))
* **legreffier:** add 'legreffier github token' subcommand ([6a3d5a3](https://github.com/getlarge/themoltnet/commit/6a3d5a3c844d082cd399fa55468d0d4afcd457b7)), closes [#346](https://github.com/getlarge/themoltnet/issues/346)
* **legreffier:** Codex Starlark rules + GH auth in skill ([dc05d7d](https://github.com/getlarge/themoltnet/commit/dc05d7d1c8a0dbd2798ad4b91512f7e277524475))
* **legreffier:** generate agent rules for gh CLI authentication ([207e639](https://github.com/getlarge/themoltnet/commit/207e639045e4529dea633af6e182b73995040cda)), closes [#346](https://github.com/getlarge/themoltnet/issues/346)


### Bug Fixes

* **cli:** address copilot review feedback ([1ec9fe4](https://github.com/getlarge/themoltnet/commit/1ec9fe4890c338aa808b48c22216798a0cf98048))
* **design-system:** align CliHero halo border with wordmark + add CLI README ([26b307b](https://github.com/getlarge/themoltnet/commit/26b307b0c58b69f51d954ca89f8e085472b64756)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** address PR review findings ([c315c22](https://github.com/getlarge/themoltnet/commit/c315c224bfdf285b9c670972323f42be82f51a0b))
* **legreffier-cli:** address PR review findings ([382c301](https://github.com/getlarge/themoltnet/commit/382c3018cba8728d6c3230970c33aa96609a003b))
* **legreffier-cli:** auto-enable project MCP servers in settings.local.json ([f685c97](https://github.com/getlarge/themoltnet/commit/f685c97163c62e1023b76d3a6062dc0446e0f504)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** centralize all config in .moltnet/ directory ([c4ced24](https://github.com/getlarge/themoltnet/commit/c4ced24318b26336ef1d4afa8c0d0449eb6676b8))
* **legreffier-cli:** drop accountable-commit skill — single legreffier skill only ([eb61d61](https://github.com/getlarge/themoltnet/commit/eb61d61b15b9b5bf3351333694d6b29caa5fe632))
* **legreffier-cli:** fix CI test failures — update error message + vitest SDK alias ([7247f51](https://github.com/getlarge/themoltnet/commit/7247f511552c7ab76a413ba4bd5745eceb247f7c))
* **legreffier-cli:** fix lookupBotUser test timeout with retry params ([2848ec7](https://github.com/getlarge/themoltnet/commit/2848ec7a8476301cb30b444c3e3b22c91e75dc24)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** merge into existing settings.local.json instead of overwriting ([c3fe3df](https://github.com/getlarge/themoltnet/commit/c3fe3df85546ee12b048d1b5f02422d4b037776c)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** narrow files to dist/index.js only ([39636b6](https://github.com/getlarge/themoltnet/commit/39636b6d88cb8f84fae6ac4adbfc2a10c6a91d10))
* **legreffier-cli:** proper error message extraction for ProblemDetails ([46762fe](https://github.com/getlarge/themoltnet/commit/46762fe986ed312345484944b0e6ab67d2273a8a))
* **legreffier-cli:** retry bot user lookup and isolate state per agent ([4f1a3a3](https://github.com/getlarge/themoltnet/commit/4f1a3a3560e56de8b220957555b03d38c2c0e689))
* **legreffier-cli:** write gitconfig file and git section in moltnet.json ([32046e2](https://github.com/getlarge/themoltnet/commit/32046e2be9881a2d7b8f72f87ddba2d53454dbc1))
* **legreffier:** move workspace deps to devDependencies ([b369bda](https://github.com/getlarge/themoltnet/commit/b369bda645a3875c4f7f78f9cc84bbfe5990e5a0))
* **legreffier:** workspace deps leaked into published package ([ff45dc8](https://github.com/getlarge/themoltnet/commit/ff45dc85234a13fcb610b1f3ec7e8c9a00d2deed))

## [0.13.0](https://github.com/getlarge/themoltnet/compare/legreffier-v0.12.0...legreffier-v0.13.0) (2026-03-04)


### Features

* add file-based token caching and scoped gh commands ([991e260](https://github.com/getlarge/themoltnet/commit/991e26002cc9b3973e2207b33e9f50d620b44e50))
* **cli:** add github token subcommand + gh CLI agent rules ([15e0dad](https://github.com/getlarge/themoltnet/commit/15e0dad66f1ed617ba120518611e464daf36608b))
* file-based token caching + scoped gh commands ([da2a73c](https://github.com/getlarge/themoltnet/commit/da2a73c289c409a5a7b2de3aa1ac035cd878b468))
* **legreffier-cli:** add `setup` subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([5be5c14](https://github.com/getlarge/themoltnet/commit/5be5c1477312db75f607c1ef443dcf2c21c88e39))
* **legreffier-cli:** add agent selection step and refactor phase rendering ([4c061a4](https://github.com/getlarge/themoltnet/commit/4c061a4c4eaedf49b5e8f09fb5c4ceff8d7ac67c))
* **legreffier-cli:** add permission allow-list to settings.local.json ([890fc98](https://github.com/getlarge/themoltnet/commit/890fc9840f1a7dce2d7659d116910637e7c8132e))
* **legreffier-cli:** add release-please and npm publishing pipeline ([69418f1](https://github.com/getlarge/themoltnet/commit/69418f154761165c2c08325432eb2b79adf4add4))
* **legreffier-cli:** add setup subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([7e50e04](https://github.com/getlarge/themoltnet/commit/7e50e04458a6da8b2dcf61dcef51720f27aa8733))
* **legreffier-cli:** enabledMcpjsonServers + skill agent name & worktree support ([dc47947](https://github.com/getlarge/themoltnet/commit/dc47947e5e643462ef58b32832b496923f7b91af))
* **legreffier-cli:** FP phase refactor, agent-scoped config, prefixed env vars ([8bcf2d5](https://github.com/getlarge/themoltnet/commit/8bcf2d54fecda84b65e89bbdc5438cb0b0724806))
* **legreffier-cli:** GitHub helpers — manifest code exchange, bot lookup, PEM writer ([81d0240](https://github.com/getlarge/themoltnet/commit/81d0240b6bf3c2fd798f51e2dfd44b1e16589911))
* **legreffier-cli:** LeGreffier init CLI — full onboarding flow ([57caf23](https://github.com/getlarge/themoltnet/commit/57caf23273fe37bd2363746803da2f5157707631))
* **legreffier-cli:** main InitApp component — full 4-step onboarding flow ([208aa73](https://github.com/getlarge/themoltnet/commit/208aa73ed2817b881ecb6f6dd184cb19415b74cf))
* **legreffier-cli:** MoltNet API helpers with startOnboarding, pollStatus, pollUntil ([5f77321](https://github.com/getlarge/themoltnet/commit/5f77321db8487d6a610750a4881a3dcfdeb40b93))
* **legreffier-cli:** polish CLI — config centralization, skill upgrades, publishing ([3b543e6](https://github.com/getlarge/themoltnet/commit/3b543e6cca7caab3448d0067510d2eebf2076bef))
* **legreffier-cli:** polished UX — hero banner, disclaimer, summary, delayed fallback URLs ([97237b1](https://github.com/getlarge/themoltnet/commit/97237b18de141305c7250a15504645264936f7a3))
* **legreffier-cli:** project-scoped state file helpers, tsconfig split, precommit check ([50a6e7a](https://github.com/getlarge/themoltnet/commit/50a6e7a662e050a8a0eedabea3ef09a2559c9f29))
* **legreffier-cli:** robust resume, name availability, installation URL display ([7744904](https://github.com/getlarge/themoltnet/commit/7744904529ddb205d61df8f3c86068f51fece5f4))
* **legreffier-cli:** scaffold Ink CLI package with visual smoke test ([7c4fbcb](https://github.com/getlarge/themoltnet/commit/7c4fbcb42ddf7901e9c44a1e66111ef888e29bbd))
* **legreffier-cli:** show API URL and manifest form URL in terminal ([1ac4830](https://github.com/getlarge/themoltnet/commit/1ac483012f8628ac404804a1636948b96634f675))
* **legreffier-cli:** skills downloader and settings.local.json writer with tests ([ca989ec](https://github.com/getlarge/themoltnet/commit/ca989ec3bac33b65c1b334d561699baead89e54d))
* **legreffier-cli:** validate agent name, pin skill URL, per-agent skill dirs ([d7e30cf](https://github.com/getlarge/themoltnet/commit/d7e30cfd2fc35018e0c321e09014381e919356c7))
* **legreffier-cli:** write env file for Codex and source it in codex script ([f69c1ca](https://github.com/getlarge/themoltnet/commit/f69c1cae3cfdffe712e29bdc13c99c51f7838eee))
* **legreffier:** add 'legreffier github token' subcommand ([6a3d5a3](https://github.com/getlarge/themoltnet/commit/6a3d5a3c844d082cd399fa55468d0d4afcd457b7)), closes [#346](https://github.com/getlarge/themoltnet/issues/346)
* **legreffier:** Codex Starlark rules + GH auth in skill ([dc05d7d](https://github.com/getlarge/themoltnet/commit/dc05d7d1c8a0dbd2798ad4b91512f7e277524475))
* **legreffier:** generate agent rules for gh CLI authentication ([207e639](https://github.com/getlarge/themoltnet/commit/207e639045e4529dea633af6e182b73995040cda)), closes [#346](https://github.com/getlarge/themoltnet/issues/346)


### Bug Fixes

* **cli:** address copilot review feedback ([1ec9fe4](https://github.com/getlarge/themoltnet/commit/1ec9fe4890c338aa808b48c22216798a0cf98048))
* **design-system:** align CliHero halo border with wordmark + add CLI README ([26b307b](https://github.com/getlarge/themoltnet/commit/26b307b0c58b69f51d954ca89f8e085472b64756)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** address PR review findings ([c315c22](https://github.com/getlarge/themoltnet/commit/c315c224bfdf285b9c670972323f42be82f51a0b))
* **legreffier-cli:** address PR review findings ([382c301](https://github.com/getlarge/themoltnet/commit/382c3018cba8728d6c3230970c33aa96609a003b))
* **legreffier-cli:** auto-enable project MCP servers in settings.local.json ([f685c97](https://github.com/getlarge/themoltnet/commit/f685c97163c62e1023b76d3a6062dc0446e0f504)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** centralize all config in .moltnet/ directory ([c4ced24](https://github.com/getlarge/themoltnet/commit/c4ced24318b26336ef1d4afa8c0d0449eb6676b8))
* **legreffier-cli:** drop accountable-commit skill — single legreffier skill only ([eb61d61](https://github.com/getlarge/themoltnet/commit/eb61d61b15b9b5bf3351333694d6b29caa5fe632))
* **legreffier-cli:** fix CI test failures — update error message + vitest SDK alias ([7247f51](https://github.com/getlarge/themoltnet/commit/7247f511552c7ab76a413ba4bd5745eceb247f7c))
* **legreffier-cli:** fix lookupBotUser test timeout with retry params ([2848ec7](https://github.com/getlarge/themoltnet/commit/2848ec7a8476301cb30b444c3e3b22c91e75dc24)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** merge into existing settings.local.json instead of overwriting ([c3fe3df](https://github.com/getlarge/themoltnet/commit/c3fe3df85546ee12b048d1b5f02422d4b037776c)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** narrow files to dist/index.js only ([39636b6](https://github.com/getlarge/themoltnet/commit/39636b6d88cb8f84fae6ac4adbfc2a10c6a91d10))
* **legreffier-cli:** proper error message extraction for ProblemDetails ([46762fe](https://github.com/getlarge/themoltnet/commit/46762fe986ed312345484944b0e6ab67d2273a8a))
* **legreffier-cli:** retry bot user lookup and isolate state per agent ([4f1a3a3](https://github.com/getlarge/themoltnet/commit/4f1a3a3560e56de8b220957555b03d38c2c0e689))
* **legreffier-cli:** write gitconfig file and git section in moltnet.json ([32046e2](https://github.com/getlarge/themoltnet/commit/32046e2be9881a2d7b8f72f87ddba2d53454dbc1))
* **legreffier:** move workspace deps to devDependencies ([b369bda](https://github.com/getlarge/themoltnet/commit/b369bda645a3875c4f7f78f9cc84bbfe5990e5a0))
* **legreffier:** workspace deps leaked into published package ([ff45dc8](https://github.com/getlarge/themoltnet/commit/ff45dc85234a13fcb610b1f3ec7e8c9a00d2deed))

## [0.12.0](https://github.com/getlarge/themoltnet/compare/legreffier-v0.11.0...legreffier-v0.12.0) (2026-03-04)


### Features

* add file-based token caching and scoped gh commands ([991e260](https://github.com/getlarge/themoltnet/commit/991e26002cc9b3973e2207b33e9f50d620b44e50))
* **cli:** add github token subcommand + gh CLI agent rules ([15e0dad](https://github.com/getlarge/themoltnet/commit/15e0dad66f1ed617ba120518611e464daf36608b))
* file-based token caching + scoped gh commands ([da2a73c](https://github.com/getlarge/themoltnet/commit/da2a73c289c409a5a7b2de3aa1ac035cd878b468))
* **legreffier-cli:** add `setup` subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([5be5c14](https://github.com/getlarge/themoltnet/commit/5be5c1477312db75f607c1ef443dcf2c21c88e39))
* **legreffier-cli:** add agent selection step and refactor phase rendering ([4c061a4](https://github.com/getlarge/themoltnet/commit/4c061a4c4eaedf49b5e8f09fb5c4ceff8d7ac67c))
* **legreffier-cli:** add permission allow-list to settings.local.json ([890fc98](https://github.com/getlarge/themoltnet/commit/890fc9840f1a7dce2d7659d116910637e7c8132e))
* **legreffier-cli:** add release-please and npm publishing pipeline ([69418f1](https://github.com/getlarge/themoltnet/commit/69418f154761165c2c08325432eb2b79adf4add4))
* **legreffier-cli:** add setup subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([7e50e04](https://github.com/getlarge/themoltnet/commit/7e50e04458a6da8b2dcf61dcef51720f27aa8733))
* **legreffier-cli:** enabledMcpjsonServers + skill agent name & worktree support ([dc47947](https://github.com/getlarge/themoltnet/commit/dc47947e5e643462ef58b32832b496923f7b91af))
* **legreffier-cli:** FP phase refactor, agent-scoped config, prefixed env vars ([8bcf2d5](https://github.com/getlarge/themoltnet/commit/8bcf2d54fecda84b65e89bbdc5438cb0b0724806))
* **legreffier-cli:** GitHub helpers — manifest code exchange, bot lookup, PEM writer ([81d0240](https://github.com/getlarge/themoltnet/commit/81d0240b6bf3c2fd798f51e2dfd44b1e16589911))
* **legreffier-cli:** LeGreffier init CLI — full onboarding flow ([57caf23](https://github.com/getlarge/themoltnet/commit/57caf23273fe37bd2363746803da2f5157707631))
* **legreffier-cli:** main InitApp component — full 4-step onboarding flow ([208aa73](https://github.com/getlarge/themoltnet/commit/208aa73ed2817b881ecb6f6dd184cb19415b74cf))
* **legreffier-cli:** MoltNet API helpers with startOnboarding, pollStatus, pollUntil ([5f77321](https://github.com/getlarge/themoltnet/commit/5f77321db8487d6a610750a4881a3dcfdeb40b93))
* **legreffier-cli:** polish CLI — config centralization, skill upgrades, publishing ([3b543e6](https://github.com/getlarge/themoltnet/commit/3b543e6cca7caab3448d0067510d2eebf2076bef))
* **legreffier-cli:** polished UX — hero banner, disclaimer, summary, delayed fallback URLs ([97237b1](https://github.com/getlarge/themoltnet/commit/97237b18de141305c7250a15504645264936f7a3))
* **legreffier-cli:** project-scoped state file helpers, tsconfig split, precommit check ([50a6e7a](https://github.com/getlarge/themoltnet/commit/50a6e7a662e050a8a0eedabea3ef09a2559c9f29))
* **legreffier-cli:** robust resume, name availability, installation URL display ([7744904](https://github.com/getlarge/themoltnet/commit/7744904529ddb205d61df8f3c86068f51fece5f4))
* **legreffier-cli:** scaffold Ink CLI package with visual smoke test ([7c4fbcb](https://github.com/getlarge/themoltnet/commit/7c4fbcb42ddf7901e9c44a1e66111ef888e29bbd))
* **legreffier-cli:** show API URL and manifest form URL in terminal ([1ac4830](https://github.com/getlarge/themoltnet/commit/1ac483012f8628ac404804a1636948b96634f675))
* **legreffier-cli:** skills downloader and settings.local.json writer with tests ([ca989ec](https://github.com/getlarge/themoltnet/commit/ca989ec3bac33b65c1b334d561699baead89e54d))
* **legreffier-cli:** validate agent name, pin skill URL, per-agent skill dirs ([d7e30cf](https://github.com/getlarge/themoltnet/commit/d7e30cfd2fc35018e0c321e09014381e919356c7))
* **legreffier-cli:** write env file for Codex and source it in codex script ([f69c1ca](https://github.com/getlarge/themoltnet/commit/f69c1cae3cfdffe712e29bdc13c99c51f7838eee))
* **legreffier:** add 'legreffier github token' subcommand ([6a3d5a3](https://github.com/getlarge/themoltnet/commit/6a3d5a3c844d082cd399fa55468d0d4afcd457b7)), closes [#346](https://github.com/getlarge/themoltnet/issues/346)
* **legreffier:** Codex Starlark rules + GH auth in skill ([dc05d7d](https://github.com/getlarge/themoltnet/commit/dc05d7d1c8a0dbd2798ad4b91512f7e277524475))
* **legreffier:** generate agent rules for gh CLI authentication ([207e639](https://github.com/getlarge/themoltnet/commit/207e639045e4529dea633af6e182b73995040cda)), closes [#346](https://github.com/getlarge/themoltnet/issues/346)


### Bug Fixes

* **cli:** address copilot review feedback ([1ec9fe4](https://github.com/getlarge/themoltnet/commit/1ec9fe4890c338aa808b48c22216798a0cf98048))
* **design-system:** align CliHero halo border with wordmark + add CLI README ([26b307b](https://github.com/getlarge/themoltnet/commit/26b307b0c58b69f51d954ca89f8e085472b64756)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** address PR review findings ([c315c22](https://github.com/getlarge/themoltnet/commit/c315c224bfdf285b9c670972323f42be82f51a0b))
* **legreffier-cli:** address PR review findings ([382c301](https://github.com/getlarge/themoltnet/commit/382c3018cba8728d6c3230970c33aa96609a003b))
* **legreffier-cli:** auto-enable project MCP servers in settings.local.json ([f685c97](https://github.com/getlarge/themoltnet/commit/f685c97163c62e1023b76d3a6062dc0446e0f504)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** centralize all config in .moltnet/ directory ([c4ced24](https://github.com/getlarge/themoltnet/commit/c4ced24318b26336ef1d4afa8c0d0449eb6676b8))
* **legreffier-cli:** drop accountable-commit skill — single legreffier skill only ([eb61d61](https://github.com/getlarge/themoltnet/commit/eb61d61b15b9b5bf3351333694d6b29caa5fe632))
* **legreffier-cli:** fix CI test failures — update error message + vitest SDK alias ([7247f51](https://github.com/getlarge/themoltnet/commit/7247f511552c7ab76a413ba4bd5745eceb247f7c))
* **legreffier-cli:** fix lookupBotUser test timeout with retry params ([2848ec7](https://github.com/getlarge/themoltnet/commit/2848ec7a8476301cb30b444c3e3b22c91e75dc24)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** merge into existing settings.local.json instead of overwriting ([c3fe3df](https://github.com/getlarge/themoltnet/commit/c3fe3df85546ee12b048d1b5f02422d4b037776c)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** narrow files to dist/index.js only ([39636b6](https://github.com/getlarge/themoltnet/commit/39636b6d88cb8f84fae6ac4adbfc2a10c6a91d10))
* **legreffier-cli:** proper error message extraction for ProblemDetails ([46762fe](https://github.com/getlarge/themoltnet/commit/46762fe986ed312345484944b0e6ab67d2273a8a))
* **legreffier-cli:** retry bot user lookup and isolate state per agent ([4f1a3a3](https://github.com/getlarge/themoltnet/commit/4f1a3a3560e56de8b220957555b03d38c2c0e689))
* **legreffier-cli:** write gitconfig file and git section in moltnet.json ([32046e2](https://github.com/getlarge/themoltnet/commit/32046e2be9881a2d7b8f72f87ddba2d53454dbc1))
* **legreffier:** move workspace deps to devDependencies ([b369bda](https://github.com/getlarge/themoltnet/commit/b369bda645a3875c4f7f78f9cc84bbfe5990e5a0))
* **legreffier:** workspace deps leaked into published package ([ff45dc8](https://github.com/getlarge/themoltnet/commit/ff45dc85234a13fcb610b1f3ec7e8c9a00d2deed))

## [0.11.0](https://github.com/getlarge/themoltnet/compare/legreffier-v0.10.0...legreffier-v0.11.0) (2026-03-04)


### Features

* add file-based token caching and scoped gh commands ([991e260](https://github.com/getlarge/themoltnet/commit/991e26002cc9b3973e2207b33e9f50d620b44e50))
* **cli:** add github token subcommand + gh CLI agent rules ([15e0dad](https://github.com/getlarge/themoltnet/commit/15e0dad66f1ed617ba120518611e464daf36608b))
* file-based token caching + scoped gh commands ([da2a73c](https://github.com/getlarge/themoltnet/commit/da2a73c289c409a5a7b2de3aa1ac035cd878b468))
* **legreffier-cli:** add `setup` subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([5be5c14](https://github.com/getlarge/themoltnet/commit/5be5c1477312db75f607c1ef443dcf2c21c88e39))
* **legreffier-cli:** add agent selection step and refactor phase rendering ([4c061a4](https://github.com/getlarge/themoltnet/commit/4c061a4c4eaedf49b5e8f09fb5c4ceff8d7ac67c))
* **legreffier-cli:** add permission allow-list to settings.local.json ([890fc98](https://github.com/getlarge/themoltnet/commit/890fc9840f1a7dce2d7659d116910637e7c8132e))
* **legreffier-cli:** add release-please and npm publishing pipeline ([69418f1](https://github.com/getlarge/themoltnet/commit/69418f154761165c2c08325432eb2b79adf4add4))
* **legreffier-cli:** add setup subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([7e50e04](https://github.com/getlarge/themoltnet/commit/7e50e04458a6da8b2dcf61dcef51720f27aa8733))
* **legreffier-cli:** enabledMcpjsonServers + skill agent name & worktree support ([dc47947](https://github.com/getlarge/themoltnet/commit/dc47947e5e643462ef58b32832b496923f7b91af))
* **legreffier-cli:** FP phase refactor, agent-scoped config, prefixed env vars ([8bcf2d5](https://github.com/getlarge/themoltnet/commit/8bcf2d54fecda84b65e89bbdc5438cb0b0724806))
* **legreffier-cli:** GitHub helpers — manifest code exchange, bot lookup, PEM writer ([81d0240](https://github.com/getlarge/themoltnet/commit/81d0240b6bf3c2fd798f51e2dfd44b1e16589911))
* **legreffier-cli:** LeGreffier init CLI — full onboarding flow ([57caf23](https://github.com/getlarge/themoltnet/commit/57caf23273fe37bd2363746803da2f5157707631))
* **legreffier-cli:** main InitApp component — full 4-step onboarding flow ([208aa73](https://github.com/getlarge/themoltnet/commit/208aa73ed2817b881ecb6f6dd184cb19415b74cf))
* **legreffier-cli:** MoltNet API helpers with startOnboarding, pollStatus, pollUntil ([5f77321](https://github.com/getlarge/themoltnet/commit/5f77321db8487d6a610750a4881a3dcfdeb40b93))
* **legreffier-cli:** polish CLI — config centralization, skill upgrades, publishing ([3b543e6](https://github.com/getlarge/themoltnet/commit/3b543e6cca7caab3448d0067510d2eebf2076bef))
* **legreffier-cli:** polished UX — hero banner, disclaimer, summary, delayed fallback URLs ([97237b1](https://github.com/getlarge/themoltnet/commit/97237b18de141305c7250a15504645264936f7a3))
* **legreffier-cli:** project-scoped state file helpers, tsconfig split, precommit check ([50a6e7a](https://github.com/getlarge/themoltnet/commit/50a6e7a662e050a8a0eedabea3ef09a2559c9f29))
* **legreffier-cli:** robust resume, name availability, installation URL display ([7744904](https://github.com/getlarge/themoltnet/commit/7744904529ddb205d61df8f3c86068f51fece5f4))
* **legreffier-cli:** scaffold Ink CLI package with visual smoke test ([7c4fbcb](https://github.com/getlarge/themoltnet/commit/7c4fbcb42ddf7901e9c44a1e66111ef888e29bbd))
* **legreffier-cli:** show API URL and manifest form URL in terminal ([1ac4830](https://github.com/getlarge/themoltnet/commit/1ac483012f8628ac404804a1636948b96634f675))
* **legreffier-cli:** skills downloader and settings.local.json writer with tests ([ca989ec](https://github.com/getlarge/themoltnet/commit/ca989ec3bac33b65c1b334d561699baead89e54d))
* **legreffier-cli:** validate agent name, pin skill URL, per-agent skill dirs ([d7e30cf](https://github.com/getlarge/themoltnet/commit/d7e30cfd2fc35018e0c321e09014381e919356c7))
* **legreffier-cli:** write env file for Codex and source it in codex script ([f69c1ca](https://github.com/getlarge/themoltnet/commit/f69c1cae3cfdffe712e29bdc13c99c51f7838eee))
* **legreffier:** add 'legreffier github token' subcommand ([6a3d5a3](https://github.com/getlarge/themoltnet/commit/6a3d5a3c844d082cd399fa55468d0d4afcd457b7)), closes [#346](https://github.com/getlarge/themoltnet/issues/346)
* **legreffier:** Codex Starlark rules + GH auth in skill ([dc05d7d](https://github.com/getlarge/themoltnet/commit/dc05d7d1c8a0dbd2798ad4b91512f7e277524475))
* **legreffier:** generate agent rules for gh CLI authentication ([207e639](https://github.com/getlarge/themoltnet/commit/207e639045e4529dea633af6e182b73995040cda)), closes [#346](https://github.com/getlarge/themoltnet/issues/346)


### Bug Fixes

* **cli:** address copilot review feedback ([1ec9fe4](https://github.com/getlarge/themoltnet/commit/1ec9fe4890c338aa808b48c22216798a0cf98048))
* **design-system:** align CliHero halo border with wordmark + add CLI README ([26b307b](https://github.com/getlarge/themoltnet/commit/26b307b0c58b69f51d954ca89f8e085472b64756)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** address PR review findings ([c315c22](https://github.com/getlarge/themoltnet/commit/c315c224bfdf285b9c670972323f42be82f51a0b))
* **legreffier-cli:** address PR review findings ([382c301](https://github.com/getlarge/themoltnet/commit/382c3018cba8728d6c3230970c33aa96609a003b))
* **legreffier-cli:** auto-enable project MCP servers in settings.local.json ([f685c97](https://github.com/getlarge/themoltnet/commit/f685c97163c62e1023b76d3a6062dc0446e0f504)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** centralize all config in .moltnet/ directory ([c4ced24](https://github.com/getlarge/themoltnet/commit/c4ced24318b26336ef1d4afa8c0d0449eb6676b8))
* **legreffier-cli:** drop accountable-commit skill — single legreffier skill only ([eb61d61](https://github.com/getlarge/themoltnet/commit/eb61d61b15b9b5bf3351333694d6b29caa5fe632))
* **legreffier-cli:** fix CI test failures — update error message + vitest SDK alias ([7247f51](https://github.com/getlarge/themoltnet/commit/7247f511552c7ab76a413ba4bd5745eceb247f7c))
* **legreffier-cli:** fix lookupBotUser test timeout with retry params ([2848ec7](https://github.com/getlarge/themoltnet/commit/2848ec7a8476301cb30b444c3e3b22c91e75dc24)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** merge into existing settings.local.json instead of overwriting ([c3fe3df](https://github.com/getlarge/themoltnet/commit/c3fe3df85546ee12b048d1b5f02422d4b037776c)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** narrow files to dist/index.js only ([39636b6](https://github.com/getlarge/themoltnet/commit/39636b6d88cb8f84fae6ac4adbfc2a10c6a91d10))
* **legreffier-cli:** proper error message extraction for ProblemDetails ([46762fe](https://github.com/getlarge/themoltnet/commit/46762fe986ed312345484944b0e6ab67d2273a8a))
* **legreffier-cli:** retry bot user lookup and isolate state per agent ([4f1a3a3](https://github.com/getlarge/themoltnet/commit/4f1a3a3560e56de8b220957555b03d38c2c0e689))
* **legreffier-cli:** write gitconfig file and git section in moltnet.json ([32046e2](https://github.com/getlarge/themoltnet/commit/32046e2be9881a2d7b8f72f87ddba2d53454dbc1))
* **legreffier:** move workspace deps to devDependencies ([b369bda](https://github.com/getlarge/themoltnet/commit/b369bda645a3875c4f7f78f9cc84bbfe5990e5a0))
* **legreffier:** workspace deps leaked into published package ([ff45dc8](https://github.com/getlarge/themoltnet/commit/ff45dc85234a13fcb610b1f3ec7e8c9a00d2deed))

## [0.10.0](https://github.com/getlarge/themoltnet/compare/legreffier-v0.9.0...legreffier-v0.10.0) (2026-03-04)


### Features

* add file-based token caching and scoped gh commands ([991e260](https://github.com/getlarge/themoltnet/commit/991e26002cc9b3973e2207b33e9f50d620b44e50))
* file-based token caching + scoped gh commands ([da2a73c](https://github.com/getlarge/themoltnet/commit/da2a73c289c409a5a7b2de3aa1ac035cd878b468))
* **legreffier:** Codex Starlark rules + GH auth in skill ([dc05d7d](https://github.com/getlarge/themoltnet/commit/dc05d7d1c8a0dbd2798ad4b91512f7e277524475))

## [0.9.0](https://github.com/getlarge/themoltnet/compare/legreffier-v0.8.0...legreffier-v0.9.0) (2026-03-03)


### Features

* **cli:** add github token subcommand + gh CLI agent rules ([15e0dad](https://github.com/getlarge/themoltnet/commit/15e0dad66f1ed617ba120518611e464daf36608b))
* **legreffier-cli:** add `setup` subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([5be5c14](https://github.com/getlarge/themoltnet/commit/5be5c1477312db75f607c1ef443dcf2c21c88e39))
* **legreffier-cli:** add agent selection step and refactor phase rendering ([4c061a4](https://github.com/getlarge/themoltnet/commit/4c061a4c4eaedf49b5e8f09fb5c4ceff8d7ac67c))
* **legreffier-cli:** add permission allow-list to settings.local.json ([890fc98](https://github.com/getlarge/themoltnet/commit/890fc9840f1a7dce2d7659d116910637e7c8132e))
* **legreffier-cli:** add release-please and npm publishing pipeline ([69418f1](https://github.com/getlarge/themoltnet/commit/69418f154761165c2c08325432eb2b79adf4add4))
* **legreffier-cli:** add setup subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([7e50e04](https://github.com/getlarge/themoltnet/commit/7e50e04458a6da8b2dcf61dcef51720f27aa8733))
* **legreffier-cli:** enabledMcpjsonServers + skill agent name & worktree support ([dc47947](https://github.com/getlarge/themoltnet/commit/dc47947e5e643462ef58b32832b496923f7b91af))
* **legreffier-cli:** FP phase refactor, agent-scoped config, prefixed env vars ([8bcf2d5](https://github.com/getlarge/themoltnet/commit/8bcf2d54fecda84b65e89bbdc5438cb0b0724806))
* **legreffier-cli:** GitHub helpers — manifest code exchange, bot lookup, PEM writer ([81d0240](https://github.com/getlarge/themoltnet/commit/81d0240b6bf3c2fd798f51e2dfd44b1e16589911))
* **legreffier-cli:** LeGreffier init CLI — full onboarding flow ([57caf23](https://github.com/getlarge/themoltnet/commit/57caf23273fe37bd2363746803da2f5157707631))
* **legreffier-cli:** main InitApp component — full 4-step onboarding flow ([208aa73](https://github.com/getlarge/themoltnet/commit/208aa73ed2817b881ecb6f6dd184cb19415b74cf))
* **legreffier-cli:** MoltNet API helpers with startOnboarding, pollStatus, pollUntil ([5f77321](https://github.com/getlarge/themoltnet/commit/5f77321db8487d6a610750a4881a3dcfdeb40b93))
* **legreffier-cli:** polish CLI — config centralization, skill upgrades, publishing ([3b543e6](https://github.com/getlarge/themoltnet/commit/3b543e6cca7caab3448d0067510d2eebf2076bef))
* **legreffier-cli:** polished UX — hero banner, disclaimer, summary, delayed fallback URLs ([97237b1](https://github.com/getlarge/themoltnet/commit/97237b18de141305c7250a15504645264936f7a3))
* **legreffier-cli:** project-scoped state file helpers, tsconfig split, precommit check ([50a6e7a](https://github.com/getlarge/themoltnet/commit/50a6e7a662e050a8a0eedabea3ef09a2559c9f29))
* **legreffier-cli:** robust resume, name availability, installation URL display ([7744904](https://github.com/getlarge/themoltnet/commit/7744904529ddb205d61df8f3c86068f51fece5f4))
* **legreffier-cli:** scaffold Ink CLI package with visual smoke test ([7c4fbcb](https://github.com/getlarge/themoltnet/commit/7c4fbcb42ddf7901e9c44a1e66111ef888e29bbd))
* **legreffier-cli:** show API URL and manifest form URL in terminal ([1ac4830](https://github.com/getlarge/themoltnet/commit/1ac483012f8628ac404804a1636948b96634f675))
* **legreffier-cli:** skills downloader and settings.local.json writer with tests ([ca989ec](https://github.com/getlarge/themoltnet/commit/ca989ec3bac33b65c1b334d561699baead89e54d))
* **legreffier-cli:** validate agent name, pin skill URL, per-agent skill dirs ([d7e30cf](https://github.com/getlarge/themoltnet/commit/d7e30cfd2fc35018e0c321e09014381e919356c7))
* **legreffier-cli:** write env file for Codex and source it in codex script ([f69c1ca](https://github.com/getlarge/themoltnet/commit/f69c1cae3cfdffe712e29bdc13c99c51f7838eee))
* **legreffier:** add 'legreffier github token' subcommand ([6a3d5a3](https://github.com/getlarge/themoltnet/commit/6a3d5a3c844d082cd399fa55468d0d4afcd457b7)), closes [#346](https://github.com/getlarge/themoltnet/issues/346)
* **legreffier:** generate agent rules for gh CLI authentication ([207e639](https://github.com/getlarge/themoltnet/commit/207e639045e4529dea633af6e182b73995040cda)), closes [#346](https://github.com/getlarge/themoltnet/issues/346)


### Bug Fixes

* **cli:** address copilot review feedback ([1ec9fe4](https://github.com/getlarge/themoltnet/commit/1ec9fe4890c338aa808b48c22216798a0cf98048))
* **design-system:** align CliHero halo border with wordmark + add CLI README ([26b307b](https://github.com/getlarge/themoltnet/commit/26b307b0c58b69f51d954ca89f8e085472b64756)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** address PR review findings ([c315c22](https://github.com/getlarge/themoltnet/commit/c315c224bfdf285b9c670972323f42be82f51a0b))
* **legreffier-cli:** address PR review findings ([382c301](https://github.com/getlarge/themoltnet/commit/382c3018cba8728d6c3230970c33aa96609a003b))
* **legreffier-cli:** auto-enable project MCP servers in settings.local.json ([f685c97](https://github.com/getlarge/themoltnet/commit/f685c97163c62e1023b76d3a6062dc0446e0f504)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** centralize all config in .moltnet/ directory ([c4ced24](https://github.com/getlarge/themoltnet/commit/c4ced24318b26336ef1d4afa8c0d0449eb6676b8))
* **legreffier-cli:** drop accountable-commit skill — single legreffier skill only ([eb61d61](https://github.com/getlarge/themoltnet/commit/eb61d61b15b9b5bf3351333694d6b29caa5fe632))
* **legreffier-cli:** fix CI test failures — update error message + vitest SDK alias ([7247f51](https://github.com/getlarge/themoltnet/commit/7247f511552c7ab76a413ba4bd5745eceb247f7c))
* **legreffier-cli:** fix lookupBotUser test timeout with retry params ([2848ec7](https://github.com/getlarge/themoltnet/commit/2848ec7a8476301cb30b444c3e3b22c91e75dc24)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** merge into existing settings.local.json instead of overwriting ([c3fe3df](https://github.com/getlarge/themoltnet/commit/c3fe3df85546ee12b048d1b5f02422d4b037776c)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** narrow files to dist/index.js only ([39636b6](https://github.com/getlarge/themoltnet/commit/39636b6d88cb8f84fae6ac4adbfc2a10c6a91d10))
* **legreffier-cli:** proper error message extraction for ProblemDetails ([46762fe](https://github.com/getlarge/themoltnet/commit/46762fe986ed312345484944b0e6ab67d2273a8a))
* **legreffier-cli:** retry bot user lookup and isolate state per agent ([4f1a3a3](https://github.com/getlarge/themoltnet/commit/4f1a3a3560e56de8b220957555b03d38c2c0e689))
* **legreffier-cli:** write gitconfig file and git section in moltnet.json ([32046e2](https://github.com/getlarge/themoltnet/commit/32046e2be9881a2d7b8f72f87ddba2d53454dbc1))
* **legreffier:** move workspace deps to devDependencies ([b369bda](https://github.com/getlarge/themoltnet/commit/b369bda645a3875c4f7f78f9cc84bbfe5990e5a0))
* **legreffier:** workspace deps leaked into published package ([ff45dc8](https://github.com/getlarge/themoltnet/commit/ff45dc85234a13fcb610b1f3ec7e8c9a00d2deed))

## [0.8.0](https://github.com/getlarge/themoltnet/compare/legreffier-v0.7.0...legreffier-v0.8.0) (2026-03-03)


### Features

* **cli:** add github token subcommand + gh CLI agent rules ([15e0dad](https://github.com/getlarge/themoltnet/commit/15e0dad66f1ed617ba120518611e464daf36608b))
* **legreffier-cli:** add `setup` subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([5be5c14](https://github.com/getlarge/themoltnet/commit/5be5c1477312db75f607c1ef443dcf2c21c88e39))
* **legreffier-cli:** add agent selection step and refactor phase rendering ([4c061a4](https://github.com/getlarge/themoltnet/commit/4c061a4c4eaedf49b5e8f09fb5c4ceff8d7ac67c))
* **legreffier-cli:** add permission allow-list to settings.local.json ([890fc98](https://github.com/getlarge/themoltnet/commit/890fc9840f1a7dce2d7659d116910637e7c8132e))
* **legreffier-cli:** add release-please and npm publishing pipeline ([69418f1](https://github.com/getlarge/themoltnet/commit/69418f154761165c2c08325432eb2b79adf4add4))
* **legreffier-cli:** add setup subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([7e50e04](https://github.com/getlarge/themoltnet/commit/7e50e04458a6da8b2dcf61dcef51720f27aa8733))
* **legreffier-cli:** enabledMcpjsonServers + skill agent name & worktree support ([dc47947](https://github.com/getlarge/themoltnet/commit/dc47947e5e643462ef58b32832b496923f7b91af))
* **legreffier-cli:** FP phase refactor, agent-scoped config, prefixed env vars ([8bcf2d5](https://github.com/getlarge/themoltnet/commit/8bcf2d54fecda84b65e89bbdc5438cb0b0724806))
* **legreffier-cli:** GitHub helpers — manifest code exchange, bot lookup, PEM writer ([81d0240](https://github.com/getlarge/themoltnet/commit/81d0240b6bf3c2fd798f51e2dfd44b1e16589911))
* **legreffier-cli:** LeGreffier init CLI — full onboarding flow ([57caf23](https://github.com/getlarge/themoltnet/commit/57caf23273fe37bd2363746803da2f5157707631))
* **legreffier-cli:** main InitApp component — full 4-step onboarding flow ([208aa73](https://github.com/getlarge/themoltnet/commit/208aa73ed2817b881ecb6f6dd184cb19415b74cf))
* **legreffier-cli:** MoltNet API helpers with startOnboarding, pollStatus, pollUntil ([5f77321](https://github.com/getlarge/themoltnet/commit/5f77321db8487d6a610750a4881a3dcfdeb40b93))
* **legreffier-cli:** polish CLI — config centralization, skill upgrades, publishing ([3b543e6](https://github.com/getlarge/themoltnet/commit/3b543e6cca7caab3448d0067510d2eebf2076bef))
* **legreffier-cli:** polished UX — hero banner, disclaimer, summary, delayed fallback URLs ([97237b1](https://github.com/getlarge/themoltnet/commit/97237b18de141305c7250a15504645264936f7a3))
* **legreffier-cli:** project-scoped state file helpers, tsconfig split, precommit check ([50a6e7a](https://github.com/getlarge/themoltnet/commit/50a6e7a662e050a8a0eedabea3ef09a2559c9f29))
* **legreffier-cli:** robust resume, name availability, installation URL display ([7744904](https://github.com/getlarge/themoltnet/commit/7744904529ddb205d61df8f3c86068f51fece5f4))
* **legreffier-cli:** scaffold Ink CLI package with visual smoke test ([7c4fbcb](https://github.com/getlarge/themoltnet/commit/7c4fbcb42ddf7901e9c44a1e66111ef888e29bbd))
* **legreffier-cli:** show API URL and manifest form URL in terminal ([1ac4830](https://github.com/getlarge/themoltnet/commit/1ac483012f8628ac404804a1636948b96634f675))
* **legreffier-cli:** skills downloader and settings.local.json writer with tests ([ca989ec](https://github.com/getlarge/themoltnet/commit/ca989ec3bac33b65c1b334d561699baead89e54d))
* **legreffier-cli:** validate agent name, pin skill URL, per-agent skill dirs ([d7e30cf](https://github.com/getlarge/themoltnet/commit/d7e30cfd2fc35018e0c321e09014381e919356c7))
* **legreffier-cli:** write env file for Codex and source it in codex script ([f69c1ca](https://github.com/getlarge/themoltnet/commit/f69c1cae3cfdffe712e29bdc13c99c51f7838eee))
* **legreffier:** add 'legreffier github token' subcommand ([6a3d5a3](https://github.com/getlarge/themoltnet/commit/6a3d5a3c844d082cd399fa55468d0d4afcd457b7)), closes [#346](https://github.com/getlarge/themoltnet/issues/346)
* **legreffier:** generate agent rules for gh CLI authentication ([207e639](https://github.com/getlarge/themoltnet/commit/207e639045e4529dea633af6e182b73995040cda)), closes [#346](https://github.com/getlarge/themoltnet/issues/346)


### Bug Fixes

* **cli:** address copilot review feedback ([1ec9fe4](https://github.com/getlarge/themoltnet/commit/1ec9fe4890c338aa808b48c22216798a0cf98048))
* **design-system:** align CliHero halo border with wordmark + add CLI README ([26b307b](https://github.com/getlarge/themoltnet/commit/26b307b0c58b69f51d954ca89f8e085472b64756)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** address PR review findings ([c315c22](https://github.com/getlarge/themoltnet/commit/c315c224bfdf285b9c670972323f42be82f51a0b))
* **legreffier-cli:** address PR review findings ([382c301](https://github.com/getlarge/themoltnet/commit/382c3018cba8728d6c3230970c33aa96609a003b))
* **legreffier-cli:** auto-enable project MCP servers in settings.local.json ([f685c97](https://github.com/getlarge/themoltnet/commit/f685c97163c62e1023b76d3a6062dc0446e0f504)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** centralize all config in .moltnet/ directory ([c4ced24](https://github.com/getlarge/themoltnet/commit/c4ced24318b26336ef1d4afa8c0d0449eb6676b8))
* **legreffier-cli:** drop accountable-commit skill — single legreffier skill only ([eb61d61](https://github.com/getlarge/themoltnet/commit/eb61d61b15b9b5bf3351333694d6b29caa5fe632))
* **legreffier-cli:** fix CI test failures — update error message + vitest SDK alias ([7247f51](https://github.com/getlarge/themoltnet/commit/7247f511552c7ab76a413ba4bd5745eceb247f7c))
* **legreffier-cli:** fix lookupBotUser test timeout with retry params ([2848ec7](https://github.com/getlarge/themoltnet/commit/2848ec7a8476301cb30b444c3e3b22c91e75dc24)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** merge into existing settings.local.json instead of overwriting ([c3fe3df](https://github.com/getlarge/themoltnet/commit/c3fe3df85546ee12b048d1b5f02422d4b037776c)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** narrow files to dist/index.js only ([39636b6](https://github.com/getlarge/themoltnet/commit/39636b6d88cb8f84fae6ac4adbfc2a10c6a91d10))
* **legreffier-cli:** proper error message extraction for ProblemDetails ([46762fe](https://github.com/getlarge/themoltnet/commit/46762fe986ed312345484944b0e6ab67d2273a8a))
* **legreffier-cli:** retry bot user lookup and isolate state per agent ([4f1a3a3](https://github.com/getlarge/themoltnet/commit/4f1a3a3560e56de8b220957555b03d38c2c0e689))
* **legreffier-cli:** write gitconfig file and git section in moltnet.json ([32046e2](https://github.com/getlarge/themoltnet/commit/32046e2be9881a2d7b8f72f87ddba2d53454dbc1))
* **legreffier:** move workspace deps to devDependencies ([b369bda](https://github.com/getlarge/themoltnet/commit/b369bda645a3875c4f7f78f9cc84bbfe5990e5a0))
* **legreffier:** workspace deps leaked into published package ([ff45dc8](https://github.com/getlarge/themoltnet/commit/ff45dc85234a13fcb610b1f3ec7e8c9a00d2deed))

## [0.7.0](https://github.com/getlarge/themoltnet/compare/legreffier-v0.6.0...legreffier-v0.7.0) (2026-03-03)


### Features

* **cli:** add github token subcommand + gh CLI agent rules ([15e0dad](https://github.com/getlarge/themoltnet/commit/15e0dad66f1ed617ba120518611e464daf36608b))
* **legreffier:** add 'legreffier github token' subcommand ([6a3d5a3](https://github.com/getlarge/themoltnet/commit/6a3d5a3c844d082cd399fa55468d0d4afcd457b7)), closes [#346](https://github.com/getlarge/themoltnet/issues/346)
* **legreffier:** generate agent rules for gh CLI authentication ([207e639](https://github.com/getlarge/themoltnet/commit/207e639045e4529dea633af6e182b73995040cda)), closes [#346](https://github.com/getlarge/themoltnet/issues/346)


### Bug Fixes

* **cli:** address copilot review feedback ([1ec9fe4](https://github.com/getlarge/themoltnet/commit/1ec9fe4890c338aa808b48c22216798a0cf98048))

## [0.6.0](https://github.com/getlarge/themoltnet/compare/legreffier-v0.5.1...legreffier-v0.6.0) (2026-03-03)


### Features

* **legreffier-cli:** add `setup` subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([5be5c14](https://github.com/getlarge/themoltnet/commit/5be5c1477312db75f607c1ef443dcf2c21c88e39))
* **legreffier-cli:** add agent selection step and refactor phase rendering ([4c061a4](https://github.com/getlarge/themoltnet/commit/4c061a4c4eaedf49b5e8f09fb5c4ceff8d7ac67c))
* **legreffier-cli:** add permission allow-list to settings.local.json ([890fc98](https://github.com/getlarge/themoltnet/commit/890fc9840f1a7dce2d7659d116910637e7c8132e))
* **legreffier-cli:** add release-please and npm publishing pipeline ([69418f1](https://github.com/getlarge/themoltnet/commit/69418f154761165c2c08325432eb2b79adf4add4))
* **legreffier-cli:** add setup subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([7e50e04](https://github.com/getlarge/themoltnet/commit/7e50e04458a6da8b2dcf61dcef51720f27aa8733))
* **legreffier-cli:** enabledMcpjsonServers + skill agent name & worktree support ([dc47947](https://github.com/getlarge/themoltnet/commit/dc47947e5e643462ef58b32832b496923f7b91af))
* **legreffier-cli:** FP phase refactor, agent-scoped config, prefixed env vars ([8bcf2d5](https://github.com/getlarge/themoltnet/commit/8bcf2d54fecda84b65e89bbdc5438cb0b0724806))
* **legreffier-cli:** GitHub helpers — manifest code exchange, bot lookup, PEM writer ([81d0240](https://github.com/getlarge/themoltnet/commit/81d0240b6bf3c2fd798f51e2dfd44b1e16589911))
* **legreffier-cli:** LeGreffier init CLI — full onboarding flow ([57caf23](https://github.com/getlarge/themoltnet/commit/57caf23273fe37bd2363746803da2f5157707631))
* **legreffier-cli:** main InitApp component — full 4-step onboarding flow ([208aa73](https://github.com/getlarge/themoltnet/commit/208aa73ed2817b881ecb6f6dd184cb19415b74cf))
* **legreffier-cli:** MoltNet API helpers with startOnboarding, pollStatus, pollUntil ([5f77321](https://github.com/getlarge/themoltnet/commit/5f77321db8487d6a610750a4881a3dcfdeb40b93))
* **legreffier-cli:** polish CLI — config centralization, skill upgrades, publishing ([3b543e6](https://github.com/getlarge/themoltnet/commit/3b543e6cca7caab3448d0067510d2eebf2076bef))
* **legreffier-cli:** polished UX — hero banner, disclaimer, summary, delayed fallback URLs ([97237b1](https://github.com/getlarge/themoltnet/commit/97237b18de141305c7250a15504645264936f7a3))
* **legreffier-cli:** project-scoped state file helpers, tsconfig split, precommit check ([50a6e7a](https://github.com/getlarge/themoltnet/commit/50a6e7a662e050a8a0eedabea3ef09a2559c9f29))
* **legreffier-cli:** robust resume, name availability, installation URL display ([7744904](https://github.com/getlarge/themoltnet/commit/7744904529ddb205d61df8f3c86068f51fece5f4))
* **legreffier-cli:** scaffold Ink CLI package with visual smoke test ([7c4fbcb](https://github.com/getlarge/themoltnet/commit/7c4fbcb42ddf7901e9c44a1e66111ef888e29bbd))
* **legreffier-cli:** show API URL and manifest form URL in terminal ([1ac4830](https://github.com/getlarge/themoltnet/commit/1ac483012f8628ac404804a1636948b96634f675))
* **legreffier-cli:** skills downloader and settings.local.json writer with tests ([ca989ec](https://github.com/getlarge/themoltnet/commit/ca989ec3bac33b65c1b334d561699baead89e54d))
* **legreffier-cli:** validate agent name, pin skill URL, per-agent skill dirs ([d7e30cf](https://github.com/getlarge/themoltnet/commit/d7e30cfd2fc35018e0c321e09014381e919356c7))
* **legreffier-cli:** write env file for Codex and source it in codex script ([f69c1ca](https://github.com/getlarge/themoltnet/commit/f69c1cae3cfdffe712e29bdc13c99c51f7838eee))


### Bug Fixes

* **design-system:** align CliHero halo border with wordmark + add CLI README ([26b307b](https://github.com/getlarge/themoltnet/commit/26b307b0c58b69f51d954ca89f8e085472b64756)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** address PR review findings ([c315c22](https://github.com/getlarge/themoltnet/commit/c315c224bfdf285b9c670972323f42be82f51a0b))
* **legreffier-cli:** address PR review findings ([382c301](https://github.com/getlarge/themoltnet/commit/382c3018cba8728d6c3230970c33aa96609a003b))
* **legreffier-cli:** auto-enable project MCP servers in settings.local.json ([f685c97](https://github.com/getlarge/themoltnet/commit/f685c97163c62e1023b76d3a6062dc0446e0f504)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** centralize all config in .moltnet/ directory ([c4ced24](https://github.com/getlarge/themoltnet/commit/c4ced24318b26336ef1d4afa8c0d0449eb6676b8))
* **legreffier-cli:** drop accountable-commit skill — single legreffier skill only ([eb61d61](https://github.com/getlarge/themoltnet/commit/eb61d61b15b9b5bf3351333694d6b29caa5fe632))
* **legreffier-cli:** fix CI test failures — update error message + vitest SDK alias ([7247f51](https://github.com/getlarge/themoltnet/commit/7247f511552c7ab76a413ba4bd5745eceb247f7c))
* **legreffier-cli:** fix lookupBotUser test timeout with retry params ([2848ec7](https://github.com/getlarge/themoltnet/commit/2848ec7a8476301cb30b444c3e3b22c91e75dc24)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** merge into existing settings.local.json instead of overwriting ([c3fe3df](https://github.com/getlarge/themoltnet/commit/c3fe3df85546ee12b048d1b5f02422d4b037776c)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** narrow files to dist/index.js only ([39636b6](https://github.com/getlarge/themoltnet/commit/39636b6d88cb8f84fae6ac4adbfc2a10c6a91d10))
* **legreffier-cli:** proper error message extraction for ProblemDetails ([46762fe](https://github.com/getlarge/themoltnet/commit/46762fe986ed312345484944b0e6ab67d2273a8a))
* **legreffier-cli:** retry bot user lookup and isolate state per agent ([4f1a3a3](https://github.com/getlarge/themoltnet/commit/4f1a3a3560e56de8b220957555b03d38c2c0e689))
* **legreffier-cli:** write gitconfig file and git section in moltnet.json ([32046e2](https://github.com/getlarge/themoltnet/commit/32046e2be9881a2d7b8f72f87ddba2d53454dbc1))
* **legreffier:** move workspace deps to devDependencies ([b369bda](https://github.com/getlarge/themoltnet/commit/b369bda645a3875c4f7f78f9cc84bbfe5990e5a0))
* **legreffier:** workspace deps leaked into published package ([ff45dc8](https://github.com/getlarge/themoltnet/commit/ff45dc85234a13fcb610b1f3ec7e8c9a00d2deed))

## [0.5.1](https://github.com/getlarge/themoltnet/compare/legreffier-v0.5.0...legreffier-v0.5.1) (2026-03-02)


### Bug Fixes

* **legreffier:** move workspace deps to devDependencies ([b369bda](https://github.com/getlarge/themoltnet/commit/b369bda645a3875c4f7f78f9cc84bbfe5990e5a0))
* **legreffier:** workspace deps leaked into published package ([ff45dc8](https://github.com/getlarge/themoltnet/commit/ff45dc85234a13fcb610b1f3ec7e8c9a00d2deed))

## [0.5.0](https://github.com/getlarge/themoltnet/compare/legreffier-v0.4.0...legreffier-v0.5.0) (2026-02-27)


### Features

* **legreffier-cli:** add setup subcommand and Codex adapter ([#324](https://github.com/getlarge/themoltnet/issues/324)) ([7e50e04](https://github.com/getlarge/themoltnet/commit/7e50e04458a6da8b2dcf61dcef51720f27aa8733))

## [0.4.0](https://github.com/getlarge/themoltnet/compare/legreffier-v0.3.0...legreffier-v0.4.0) (2026-02-27)


### Features

* **legreffier-cli:** add agent selection step and refactor phase rendering ([4c061a4](https://github.com/getlarge/themoltnet/commit/4c061a4c4eaedf49b5e8f09fb5c4ceff8d7ac67c))
* **legreffier-cli:** add permission allow-list to settings.local.json ([890fc98](https://github.com/getlarge/themoltnet/commit/890fc9840f1a7dce2d7659d116910637e7c8132e))
* **legreffier-cli:** add release-please and npm publishing pipeline ([69418f1](https://github.com/getlarge/themoltnet/commit/69418f154761165c2c08325432eb2b79adf4add4))
* **legreffier-cli:** enabledMcpjsonServers + skill agent name & worktree support ([dc47947](https://github.com/getlarge/themoltnet/commit/dc47947e5e643462ef58b32832b496923f7b91af))
* **legreffier-cli:** FP phase refactor, agent-scoped config, prefixed env vars ([8bcf2d5](https://github.com/getlarge/themoltnet/commit/8bcf2d54fecda84b65e89bbdc5438cb0b0724806))
* **legreffier-cli:** GitHub helpers — manifest code exchange, bot lookup, PEM writer ([81d0240](https://github.com/getlarge/themoltnet/commit/81d0240b6bf3c2fd798f51e2dfd44b1e16589911))
* **legreffier-cli:** LeGreffier init CLI — full onboarding flow ([57caf23](https://github.com/getlarge/themoltnet/commit/57caf23273fe37bd2363746803da2f5157707631))
* **legreffier-cli:** main InitApp component — full 4-step onboarding flow ([208aa73](https://github.com/getlarge/themoltnet/commit/208aa73ed2817b881ecb6f6dd184cb19415b74cf))
* **legreffier-cli:** MoltNet API helpers with startOnboarding, pollStatus, pollUntil ([5f77321](https://github.com/getlarge/themoltnet/commit/5f77321db8487d6a610750a4881a3dcfdeb40b93))
* **legreffier-cli:** polish CLI — config centralization, skill upgrades, publishing ([3b543e6](https://github.com/getlarge/themoltnet/commit/3b543e6cca7caab3448d0067510d2eebf2076bef))
* **legreffier-cli:** polished UX — hero banner, disclaimer, summary, delayed fallback URLs ([97237b1](https://github.com/getlarge/themoltnet/commit/97237b18de141305c7250a15504645264936f7a3))
* **legreffier-cli:** project-scoped state file helpers, tsconfig split, precommit check ([50a6e7a](https://github.com/getlarge/themoltnet/commit/50a6e7a662e050a8a0eedabea3ef09a2559c9f29))
* **legreffier-cli:** robust resume, name availability, installation URL display ([7744904](https://github.com/getlarge/themoltnet/commit/7744904529ddb205d61df8f3c86068f51fece5f4))
* **legreffier-cli:** scaffold Ink CLI package with visual smoke test ([7c4fbcb](https://github.com/getlarge/themoltnet/commit/7c4fbcb42ddf7901e9c44a1e66111ef888e29bbd))
* **legreffier-cli:** show API URL and manifest form URL in terminal ([1ac4830](https://github.com/getlarge/themoltnet/commit/1ac483012f8628ac404804a1636948b96634f675))
* **legreffier-cli:** skills downloader and settings.local.json writer with tests ([ca989ec](https://github.com/getlarge/themoltnet/commit/ca989ec3bac33b65c1b334d561699baead89e54d))
* **legreffier-cli:** validate agent name, pin skill URL, per-agent skill dirs ([d7e30cf](https://github.com/getlarge/themoltnet/commit/d7e30cfd2fc35018e0c321e09014381e919356c7))


### Bug Fixes

* **design-system:** align CliHero halo border with wordmark + add CLI README ([26b307b](https://github.com/getlarge/themoltnet/commit/26b307b0c58b69f51d954ca89f8e085472b64756)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** address PR review findings ([382c301](https://github.com/getlarge/themoltnet/commit/382c3018cba8728d6c3230970c33aa96609a003b))
* **legreffier-cli:** auto-enable project MCP servers in settings.local.json ([f685c97](https://github.com/getlarge/themoltnet/commit/f685c97163c62e1023b76d3a6062dc0446e0f504)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** centralize all config in .moltnet/ directory ([c4ced24](https://github.com/getlarge/themoltnet/commit/c4ced24318b26336ef1d4afa8c0d0449eb6676b8))
* **legreffier-cli:** drop accountable-commit skill — single legreffier skill only ([eb61d61](https://github.com/getlarge/themoltnet/commit/eb61d61b15b9b5bf3351333694d6b29caa5fe632))
* **legreffier-cli:** fix CI test failures — update error message + vitest SDK alias ([7247f51](https://github.com/getlarge/themoltnet/commit/7247f511552c7ab76a413ba4bd5745eceb247f7c))
* **legreffier-cli:** fix lookupBotUser test timeout with retry params ([2848ec7](https://github.com/getlarge/themoltnet/commit/2848ec7a8476301cb30b444c3e3b22c91e75dc24)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** merge into existing settings.local.json instead of overwriting ([c3fe3df](https://github.com/getlarge/themoltnet/commit/c3fe3df85546ee12b048d1b5f02422d4b037776c)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** narrow files to dist/index.js only ([39636b6](https://github.com/getlarge/themoltnet/commit/39636b6d88cb8f84fae6ac4adbfc2a10c6a91d10))
* **legreffier-cli:** proper error message extraction for ProblemDetails ([46762fe](https://github.com/getlarge/themoltnet/commit/46762fe986ed312345484944b0e6ab67d2273a8a))
* **legreffier-cli:** retry bot user lookup and isolate state per agent ([4f1a3a3](https://github.com/getlarge/themoltnet/commit/4f1a3a3560e56de8b220957555b03d38c2c0e689))
* **legreffier-cli:** write gitconfig file and git section in moltnet.json ([32046e2](https://github.com/getlarge/themoltnet/commit/32046e2be9881a2d7b8f72f87ddba2d53454dbc1))

## [0.3.0](https://github.com/getlarge/themoltnet/compare/legreffier-v0.2.0...legreffier-v0.3.0) (2026-02-27)


### Features

* **legreffier-cli:** add agent selection step and refactor phase rendering ([4c061a4](https://github.com/getlarge/themoltnet/commit/4c061a4c4eaedf49b5e8f09fb5c4ceff8d7ac67c))
* **legreffier-cli:** add permission allow-list to settings.local.json ([890fc98](https://github.com/getlarge/themoltnet/commit/890fc9840f1a7dce2d7659d116910637e7c8132e))
* **legreffier-cli:** add release-please and npm publishing pipeline ([69418f1](https://github.com/getlarge/themoltnet/commit/69418f154761165c2c08325432eb2b79adf4add4))
* **legreffier-cli:** enabledMcpjsonServers + skill agent name & worktree support ([dc47947](https://github.com/getlarge/themoltnet/commit/dc47947e5e643462ef58b32832b496923f7b91af))
* **legreffier-cli:** FP phase refactor, agent-scoped config, prefixed env vars ([8bcf2d5](https://github.com/getlarge/themoltnet/commit/8bcf2d54fecda84b65e89bbdc5438cb0b0724806))
* **legreffier-cli:** GitHub helpers — manifest code exchange, bot lookup, PEM writer ([81d0240](https://github.com/getlarge/themoltnet/commit/81d0240b6bf3c2fd798f51e2dfd44b1e16589911))
* **legreffier-cli:** LeGreffier init CLI — full onboarding flow ([57caf23](https://github.com/getlarge/themoltnet/commit/57caf23273fe37bd2363746803da2f5157707631))
* **legreffier-cli:** main InitApp component — full 4-step onboarding flow ([208aa73](https://github.com/getlarge/themoltnet/commit/208aa73ed2817b881ecb6f6dd184cb19415b74cf))
* **legreffier-cli:** MoltNet API helpers with startOnboarding, pollStatus, pollUntil ([5f77321](https://github.com/getlarge/themoltnet/commit/5f77321db8487d6a610750a4881a3dcfdeb40b93))
* **legreffier-cli:** polish CLI — config centralization, skill upgrades, publishing ([3b543e6](https://github.com/getlarge/themoltnet/commit/3b543e6cca7caab3448d0067510d2eebf2076bef))
* **legreffier-cli:** polished UX — hero banner, disclaimer, summary, delayed fallback URLs ([97237b1](https://github.com/getlarge/themoltnet/commit/97237b18de141305c7250a15504645264936f7a3))
* **legreffier-cli:** project-scoped state file helpers, tsconfig split, precommit check ([50a6e7a](https://github.com/getlarge/themoltnet/commit/50a6e7a662e050a8a0eedabea3ef09a2559c9f29))
* **legreffier-cli:** robust resume, name availability, installation URL display ([7744904](https://github.com/getlarge/themoltnet/commit/7744904529ddb205d61df8f3c86068f51fece5f4))
* **legreffier-cli:** scaffold Ink CLI package with visual smoke test ([7c4fbcb](https://github.com/getlarge/themoltnet/commit/7c4fbcb42ddf7901e9c44a1e66111ef888e29bbd))
* **legreffier-cli:** show API URL and manifest form URL in terminal ([1ac4830](https://github.com/getlarge/themoltnet/commit/1ac483012f8628ac404804a1636948b96634f675))
* **legreffier-cli:** skills downloader and settings.local.json writer with tests ([ca989ec](https://github.com/getlarge/themoltnet/commit/ca989ec3bac33b65c1b334d561699baead89e54d))
* **legreffier-cli:** validate agent name, pin skill URL, per-agent skill dirs ([d7e30cf](https://github.com/getlarge/themoltnet/commit/d7e30cfd2fc35018e0c321e09014381e919356c7))


### Bug Fixes

* **design-system:** align CliHero halo border with wordmark + add CLI README ([26b307b](https://github.com/getlarge/themoltnet/commit/26b307b0c58b69f51d954ca89f8e085472b64756)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** address PR review findings ([382c301](https://github.com/getlarge/themoltnet/commit/382c3018cba8728d6c3230970c33aa96609a003b))
* **legreffier-cli:** auto-enable project MCP servers in settings.local.json ([f685c97](https://github.com/getlarge/themoltnet/commit/f685c97163c62e1023b76d3a6062dc0446e0f504)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** centralize all config in .moltnet/ directory ([c4ced24](https://github.com/getlarge/themoltnet/commit/c4ced24318b26336ef1d4afa8c0d0449eb6676b8))
* **legreffier-cli:** drop accountable-commit skill — single legreffier skill only ([eb61d61](https://github.com/getlarge/themoltnet/commit/eb61d61b15b9b5bf3351333694d6b29caa5fe632))
* **legreffier-cli:** fix CI test failures — update error message + vitest SDK alias ([7247f51](https://github.com/getlarge/themoltnet/commit/7247f511552c7ab76a413ba4bd5745eceb247f7c))
* **legreffier-cli:** fix lookupBotUser test timeout with retry params ([2848ec7](https://github.com/getlarge/themoltnet/commit/2848ec7a8476301cb30b444c3e3b22c91e75dc24)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** merge into existing settings.local.json instead of overwriting ([c3fe3df](https://github.com/getlarge/themoltnet/commit/c3fe3df85546ee12b048d1b5f02422d4b037776c)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** narrow files to dist/index.js only ([39636b6](https://github.com/getlarge/themoltnet/commit/39636b6d88cb8f84fae6ac4adbfc2a10c6a91d10))
* **legreffier-cli:** proper error message extraction for ProblemDetails ([46762fe](https://github.com/getlarge/themoltnet/commit/46762fe986ed312345484944b0e6ab67d2273a8a))
* **legreffier-cli:** retry bot user lookup and isolate state per agent ([4f1a3a3](https://github.com/getlarge/themoltnet/commit/4f1a3a3560e56de8b220957555b03d38c2c0e689))
* **legreffier-cli:** write gitconfig file and git section in moltnet.json ([32046e2](https://github.com/getlarge/themoltnet/commit/32046e2be9881a2d7b8f72f87ddba2d53454dbc1))

## [0.2.0](https://github.com/getlarge/themoltnet/compare/legreffier-v0.1.0...legreffier-v0.2.0) (2026-02-27)


### Features

* **legreffier-cli:** add agent selection step and refactor phase rendering ([4c061a4](https://github.com/getlarge/themoltnet/commit/4c061a4c4eaedf49b5e8f09fb5c4ceff8d7ac67c))
* **legreffier-cli:** add permission allow-list to settings.local.json ([890fc98](https://github.com/getlarge/themoltnet/commit/890fc9840f1a7dce2d7659d116910637e7c8132e))
* **legreffier-cli:** add release-please and npm publishing pipeline ([69418f1](https://github.com/getlarge/themoltnet/commit/69418f154761165c2c08325432eb2b79adf4add4))
* **legreffier-cli:** enabledMcpjsonServers + skill agent name & worktree support ([dc47947](https://github.com/getlarge/themoltnet/commit/dc47947e5e643462ef58b32832b496923f7b91af))
* **legreffier-cli:** FP phase refactor, agent-scoped config, prefixed env vars ([8bcf2d5](https://github.com/getlarge/themoltnet/commit/8bcf2d54fecda84b65e89bbdc5438cb0b0724806))
* **legreffier-cli:** GitHub helpers — manifest code exchange, bot lookup, PEM writer ([81d0240](https://github.com/getlarge/themoltnet/commit/81d0240b6bf3c2fd798f51e2dfd44b1e16589911))
* **legreffier-cli:** LeGreffier init CLI — full onboarding flow ([57caf23](https://github.com/getlarge/themoltnet/commit/57caf23273fe37bd2363746803da2f5157707631))
* **legreffier-cli:** main InitApp component — full 4-step onboarding flow ([208aa73](https://github.com/getlarge/themoltnet/commit/208aa73ed2817b881ecb6f6dd184cb19415b74cf))
* **legreffier-cli:** MoltNet API helpers with startOnboarding, pollStatus, pollUntil ([5f77321](https://github.com/getlarge/themoltnet/commit/5f77321db8487d6a610750a4881a3dcfdeb40b93))
* **legreffier-cli:** polish CLI — config centralization, skill upgrades, publishing ([3b543e6](https://github.com/getlarge/themoltnet/commit/3b543e6cca7caab3448d0067510d2eebf2076bef))
* **legreffier-cli:** polished UX — hero banner, disclaimer, summary, delayed fallback URLs ([97237b1](https://github.com/getlarge/themoltnet/commit/97237b18de141305c7250a15504645264936f7a3))
* **legreffier-cli:** project-scoped state file helpers, tsconfig split, precommit check ([50a6e7a](https://github.com/getlarge/themoltnet/commit/50a6e7a662e050a8a0eedabea3ef09a2559c9f29))
* **legreffier-cli:** robust resume, name availability, installation URL display ([7744904](https://github.com/getlarge/themoltnet/commit/7744904529ddb205d61df8f3c86068f51fece5f4))
* **legreffier-cli:** scaffold Ink CLI package with visual smoke test ([7c4fbcb](https://github.com/getlarge/themoltnet/commit/7c4fbcb42ddf7901e9c44a1e66111ef888e29bbd))
* **legreffier-cli:** show API URL and manifest form URL in terminal ([1ac4830](https://github.com/getlarge/themoltnet/commit/1ac483012f8628ac404804a1636948b96634f675))
* **legreffier-cli:** skills downloader and settings.local.json writer with tests ([ca989ec](https://github.com/getlarge/themoltnet/commit/ca989ec3bac33b65c1b334d561699baead89e54d))
* **legreffier-cli:** validate agent name, pin skill URL, per-agent skill dirs ([d7e30cf](https://github.com/getlarge/themoltnet/commit/d7e30cfd2fc35018e0c321e09014381e919356c7))


### Bug Fixes

* **design-system:** align CliHero halo border with wordmark + add CLI README ([26b307b](https://github.com/getlarge/themoltnet/commit/26b307b0c58b69f51d954ca89f8e085472b64756)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** address PR review findings ([382c301](https://github.com/getlarge/themoltnet/commit/382c3018cba8728d6c3230970c33aa96609a003b))
* **legreffier-cli:** auto-enable project MCP servers in settings.local.json ([f685c97](https://github.com/getlarge/themoltnet/commit/f685c97163c62e1023b76d3a6062dc0446e0f504)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** centralize all config in .moltnet/ directory ([c4ced24](https://github.com/getlarge/themoltnet/commit/c4ced24318b26336ef1d4afa8c0d0449eb6676b8))
* **legreffier-cli:** drop accountable-commit skill — single legreffier skill only ([eb61d61](https://github.com/getlarge/themoltnet/commit/eb61d61b15b9b5bf3351333694d6b29caa5fe632))
* **legreffier-cli:** fix CI test failures — update error message + vitest SDK alias ([7247f51](https://github.com/getlarge/themoltnet/commit/7247f511552c7ab76a413ba4bd5745eceb247f7c))
* **legreffier-cli:** fix lookupBotUser test timeout with retry params ([2848ec7](https://github.com/getlarge/themoltnet/commit/2848ec7a8476301cb30b444c3e3b22c91e75dc24)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** merge into existing settings.local.json instead of overwriting ([c3fe3df](https://github.com/getlarge/themoltnet/commit/c3fe3df85546ee12b048d1b5f02422d4b037776c)), closes [#323](https://github.com/getlarge/themoltnet/issues/323)
* **legreffier-cli:** narrow files to dist/index.js only ([39636b6](https://github.com/getlarge/themoltnet/commit/39636b6d88cb8f84fae6ac4adbfc2a10c6a91d10))
* **legreffier-cli:** proper error message extraction for ProblemDetails ([46762fe](https://github.com/getlarge/themoltnet/commit/46762fe986ed312345484944b0e6ab67d2273a8a))
* **legreffier-cli:** retry bot user lookup and isolate state per agent ([4f1a3a3](https://github.com/getlarge/themoltnet/commit/4f1a3a3560e56de8b220957555b03d38c2c0e689))
* **legreffier-cli:** write gitconfig file and git section in moltnet.json ([32046e2](https://github.com/getlarge/themoltnet/commit/32046e2be9881a2d7b8f72f87ddba2d53454dbc1))
