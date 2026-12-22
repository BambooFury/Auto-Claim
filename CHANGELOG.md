# Changelog

## [2.4.1](https://github.com/BambooFury/Auto-Claim/compare/v2.4.0...v2.4.1) (2026-12-22)


### Bug Fixes

* delay toolbar button until Steam loads ([a564372](https://github.com/BambooFury/Auto-Claim/commit/a5643724239ce5d57762f36fd7e78877a729a6cb))
* expose settings in Millennium sidebar ([5af7dc6](https://github.com/BambooFury/Auto-Claim/commit/5af7dc6f268af7b4adb0207d81d2fd019e25216c))
* fit manager tab labels ([df5b11f](https://github.com/BambooFury/Auto-Claim/commit/df5b11fbe9405bcc06cba90f6192ad8432bdc44a))
* improve settings sidebar layout ([b94eb7c](https://github.com/BambooFury/Auto-Claim/commit/b94eb7c35406d0ade3d8d8368213acc626a0c80d))
* join temporary backend paths ([f145b26](https://github.com/BambooFury/Auto-Claim/commit/f145b2663d9bd912798fb59693dcb87e32cbece3))
* register claim listener before store load ([8104563](https://github.com/BambooFury/Auto-Claim/commit/8104563d44b5aa2c4375cf4efbb095022ae3e9dd))
* remove pill button backgrounds ([b1ed3dd](https://github.com/BambooFury/Auto-Claim/commit/b1ed3ddd1a8d5f78f0550917cccb7486e5ed80c5))
* simplify hidden claim script ([3a3022b](https://github.com/BambooFury/Auto-Claim/commit/3a3022b75830ef8278bfec837a3a2be16db7a7e8))
* space manager navigation buttons ([302d69f](https://github.com/BambooFury/Auto-Claim/commit/302d69ff53e5d7e4c63d5a40b8b90167b8530503))
* use built-in Millennium JSON module ([0fa6770](https://github.com/BambooFury/Auto-Claim/commit/0fa6770b423cba83baa1df5cd56af337104d34a7))
* use Millennium JSON decoder ([fc2bff7](https://github.com/BambooFury/Auto-Claim/commit/fc2bff79333dc4caf07e303a7141531da8dde23c))
* use portable backend paths ([410ed48](https://github.com/BambooFury/Auto-Claim/commit/410ed4870841bf3677eca0b90e25d5dcde5168b5))
* use Steam dialog components ([c944f7c](https://github.com/BambooFury/Auto-Claim/commit/c944f7cff21094bc2a39bcb9f45efdf23cf195c5))
* use Steam tooltip on toolbar button ([befaf96](https://github.com/BambooFury/Auto-Claim/commit/befaf96d582678a85995155c3945b262646b489d))
* use typed Steam APIs ([1aa9b75](https://github.com/BambooFury/Auto-Claim/commit/1aa9b751dfecd0c5f454d8f61c9a31852ca2535c))
* wait for Steam before adding toolbar button ([8276e66](https://github.com/BambooFury/Auto-Claim/commit/8276e66ac3d314a0cbc95af5b638f12baf09644a))


### Refactoring

* simplify BrowserView load call ([5008790](https://github.com/BambooFury/Auto-Claim/commit/5008790213c8eb038cb010e1c8aea51401b58dfa))
* type BrowserView popup ([ba56e2b](https://github.com/BambooFury/Auto-Claim/commit/ba56e2b163d67c552619b3c89185f6ca0337e79f))

## [2.4.0](https://github.com/BambooFury/Auto-Claim/compare/v2.3.1...v2.4.0) (2026-11-07)


### Features

* drop settings panel from millennium sidebar ([605f200](https://github.com/BambooFury/Auto-Claim/commit/605f200fe2f443bd1d147bb4f1b382bb92764d98))
* match manager window to design mockup ([b269202](https://github.com/BambooFury/Auto-Claim/commit/b269202f77c84a671fc763eb446c93a5c4b714df))
* play button opens app page for free weekends ([9ed6dbc](https://github.com/BambooFury/Auto-Claim/commit/9ed6dbcc343620e83539d650af6cd41477ddbb8a))
* redesign games manager with native steam components ([a17369f](https://github.com/BambooFury/Auto-Claim/commit/a17369fa5b645ee3d7785c83d5d8b3723dc253e2))
* show countdown on game cards ([aecf726](https://github.com/BambooFury/Auto-Claim/commit/aecf726bb8bced0143180e2d65d78292a46bfe77))
* show scan progress and completion state ([a0bced9](https://github.com/BambooFury/Auto-Claim/commit/a0bced939346fb5ff4bb9ca2dc0cf273a6299d7f))


### Bug Fixes

* group toolbar button with native icons ([671aea2](https://github.com/BambooFury/Auto-Claim/commit/671aea282a55924dc53c544ade0c601d47c477c2))
* keep cached games when a scan yields none ([709730c](https://github.com/BambooFury/Auto-Claim/commit/709730c45b103dbb7c627ce0935e11c1ce01f362))
* lift header tabs above steam drag region ([25135f1](https://github.com/BambooFury/Auto-Claim/commit/25135f1ad63fc25bc0582f99e9809d8e19a18a46))
* polish empty state typography ([aaadcf1](https://github.com/BambooFury/Auto-Claim/commit/aaadcf1eed6db7803b33b93d9be476eab8f21d8e))
* remove custom pill highlight backgrounds ([b1bf4bb](https://github.com/BambooFury/Auto-Claim/commit/b1bf4bbb58c95a73a963b9f4e860623978ce32bd))
* reorder filter pills ([93b2174](https://github.com/BambooFury/Auto-Claim/commit/93b2174cbbbfaf37ced50bb409deb5f378480056))
* restore native button sizing in manager layout ([592e317](https://github.com/BambooFury/Auto-Claim/commit/592e3170e16883e2c8c73e5e14f6f81473ed9bc6))
* skip indicator update before seen owner is set ([1ff6e84](https://github.com/BambooFury/Auto-Claim/commit/1ff6e8467e7ca2007627c6bc8153a6c42959cdd5))
* wait for steam services before startup tasks ([32db328](https://github.com/BambooFury/Auto-Claim/commit/32db328a35c14454feadf66d72bc5715f428c9a0))


### Refactoring

* inline svg icons without npm dependency ([6d54036](https://github.com/BambooFury/Auto-Claim/commit/6d54036fe311f5e6f0a7f7601783061391d74c04))

## [2.3.1](https://github.com/BambooFury/Auto-Claim/compare/v2.3.0...v2.3.1) (2026-10-08)


### Maintenance

* remove plugin.json for star pipeline ([4cf4c06](https://github.com/BambooFury/Auto-Claim/commit/4cf4c06e93287f9643bacbe77a62e8c6b4f6d1ff))

## [2.3.0](https://github.com/BambooFury/Auto-Claim/compare/v2.2.2...v2.3.0) (2026-10-04)


### Features

* add i18n core and language tables ([04548d5](https://github.com/BambooFury/Auto-Claim/commit/04548d574552c3986f76b7a25c292e7d068164ca))
* localize interface and follow steam language ([e1b1889](https://github.com/BambooFury/Auto-Claim/commit/e1b1889889f4a56f4d72bb03dba6d4f98b31f3e2))


### Documentation

* mention localization in readme ([9212a62](https://github.com/BambooFury/Auto-Claim/commit/9212a62923c09d504c082bbc39a97c9bbda9947e))
* redesign readme ([f95fd73](https://github.com/BambooFury/Auto-Claim/commit/f95fd735cb744cd29a683a1637b8aad042b1c498))

## [2.2.2](https://github.com/BambooFury/Auto-Claim/compare/v2.2.1...v2.2.2) (2026-09-30)


### Maintenance

* declare lua backend type in plugin.json ([9d0f397](https://github.com/BambooFury/Auto-Claim/commit/9d0f397c5aa77026408c190ae337e3b81423eb0a))
* ignore star build output ([128650d](https://github.com/BambooFury/Auto-Claim/commit/128650d44fdc7f7ad0e4dec6ef9d7ecf927a39d0))

## [2.2.1](https://github.com/BambooFury/Auto-Claim/compare/v2.2.0...v2.2.1) (2026-09-30)


### Maintenance

* add plugin.json for plugin database builds ([20e9ad4](https://github.com/BambooFury/Auto-Claim/commit/20e9ad418600311c0c6d13aeedbdf5cdbeba0f1b))
* bump plugin.json version on release ([84d0432](https://github.com/BambooFury/Auto-Claim/commit/84d04322e1346eaab699d655d9499ecb4b3f07ff))
* update preview image ([df16f8b](https://github.com/BambooFury/Auto-Claim/commit/df16f8b44ffcd804ad7899b0d5721a53d7bd45f2))

## [2.2.0](https://github.com/BambooFury/Auto-Claim/compare/v2.1.0...v2.2.0) (2026-09-21)


### Features

* add open-in-library button for owned games ([1d53021](https://github.com/BambooFury/Auto-Claim/commit/1d53021db3e6bda76b7833165420572c49f69a45))
* align toolbar button to end of url bar ([67c83ec](https://github.com/BambooFury/Auto-Claim/commit/67c83ec6c6f502c836299cf250e9b3fa6a789540))
* improve toolbar button hover style and icon size ([23ba997](https://github.com/BambooFury/Auto-Claim/commit/23ba997a69441e7402c11dcb2d737a585fee48d1))
* replace custom SVG icons with react-icons ([d0f86d9](https://github.com/BambooFury/Auto-Claim/commit/d0f86d9c2d6265695171778201e5f955f556adf6))
* show claiming progress on game cards with real-time owned update ([8d446b8](https://github.com/BambooFury/Auto-Claim/commit/8d446b83b718e9868ea8cb642cdbc3488603d55d))
* theme-agnostic toolbar button styles ([3ebd835](https://github.com/BambooFury/Auto-Claim/commit/3ebd8359c95aadbf43279e0d6a9b0b1ec81e24bb))
* use curl IPC for all network requests and clean up logs ([0f68c92](https://github.com/BambooFury/Auto-Claim/commit/0f68c92e209ed776d1633bb266963edc66c17941))


### Bug Fixes

* sync scan state to prevent failed manual scan during auto scan ([16bb88e](https://github.com/BambooFury/Auto-Claim/commit/16bb88e62d4a1a9f1bd1a57567696f1e5467a09d))


### Maintenance

* update preview image ([cf1a19e](https://github.com/BambooFury/Auto-Claim/commit/cf1a19e1fc03494b096eedf60c2432d6e3ee976c))

## [2.1.0](https://github.com/BambooFury/Auto-Claim/compare/v2.0.0...v2.1.0) (2026-09-20)


### Features

* add svg icons to manager tab buttons ([80ec150](https://github.com/BambooFury/Auto-Claim/commit/80ec1503b087a84ea6ac28d97f63fc6e1b1b56e8))
* auto-refresh games list on ownership changes ([8d14bb5](https://github.com/BambooFury/Auto-Claim/commit/8d14bb58eb9f5072c2d7b72812c2239acd61a5b2))
* centered empty state for games list ([61ec8ad](https://github.com/BambooFury/Auto-Claim/commit/61ec8adde83d5ae8a270920a16e444cd1dea4c41))
* movable resizable manager window with filter button ([6f0276f](https://github.com/BambooFury/Auto-Claim/commit/6f0276fabd5001f11d43089f301b904e7dff635b))
* new games indicator on gift button with settings toggle ([a4f4071](https://github.com/BambooFury/Auto-Claim/commit/a4f407184287d41bee65c933b96eed2a7ad742aa))
* ownership check via hidden store popup through CDP ([0eac351](https://github.com/BambooFury/Auto-Claim/commit/0eac351f7ef05a7fa82bf1aa6a52686ce03a257f))
* replace storefront widget with native Steam UI ([1b5fe8b](https://github.com/BambooFury/Auto-Claim/commit/1b5fe8bb6022f8a82328fd6cfab240f495602b57))
* restyle owned badge as flat tag with accent bar ([89849ec](https://github.com/BambooFury/Auto-Claim/commit/89849ec430483dbdb398cf632994e1b9a31c1348))


### Bug Fixes

* bigger gift icon, button hit areas, image fallback chain ([c6a5ce1](https://github.com/BambooFury/Auto-Claim/commit/c6a5ce1cf5114223650615912cfb68480881e9dc))
* bounded CDP calls, instant game list before ownership check ([201dffe](https://github.com/BambooFury/Auto-Claim/commit/201dffe1996436e83f1c500ebec97eb93dadbd26))
* break circular import between manager and settings ([7363e99](https://github.com/BambooFury/Auto-Claim/commit/7363e99ac21c7d6734985eae4bc9b650fe9bed47))
* bump millennium.toml version on release ([d81d307](https://github.com/BambooFury/Auto-Claim/commit/d81d30706d8fb1201751b1e127f9088963edf6ba))
* double-confirm ownership before marking games as grabbed ([efffb19](https://github.com/BambooFury/Auto-Claim/commit/efffb193bac86f69bea35c10d99c0822ba8f6cda))
* lazy-init dialog mining and global component ([092a3a4](https://github.com/BambooFury/Auto-Claim/commit/092a3a4c4f52005f064b314e0e56f310d1981b77))
* new gift icon, centered button, hover fill ([76799f2](https://github.com/BambooFury/Auto-Claim/commit/76799f2c79cd51a926cff7e2a75a9cdf52ab77fb))
* new gift icon, centered button, simple title ([4040ed5](https://github.com/BambooFury/Auto-Claim/commit/4040ed541d1b33ed9ddf7c8997e6b6fb927dbbfb))
* ownership check, no-drag buttons, reliable toolbar patch ([a893931](https://github.com/BambooFury/Auto-Claim/commit/a893931a192ce84a8603c1c0c03ef1482c18e5f5))
* persist notification dedup, settings overwrite, game image fallback ([3b871fe](https://github.com/BambooFury/Auto-Claim/commit/3b871fe9e9fb2b7225746e85677201a4f47e8860))
* polish toolbar icon and manager UI ([931f98b](https://github.com/BambooFury/Auto-Claim/commit/931f98b8295f0d34fe182456474043976fd10aec))
* re-patch toolbar on url bar re-render ([4bde792](https://github.com/BambooFury/Auto-Claim/commit/4bde7922c73ef77e3b240c8c6db0e74478c98437))
* remove bad import ([251a364](https://github.com/BambooFury/Auto-Claim/commit/251a3646dd6547dfe418bf36147ec79bf9cbf54b))
* replace Millennium.findElement with own DOM polling ([f01cb75](https://github.com/BambooFury/Auto-Claim/commit/f01cb75568257ce1bc31372b4b45a08e96caaf12))
* replace Tabs with native buttons, use official gift icon ([212d26c](https://github.com/BambooFury/Auto-Claim/commit/212d26ceae44b3c904a81adefa12ecad06764633))
* restore ownership check via direct store API fetch in starlight V2 ([60a5609](https://github.com/BambooFury/Auto-Claim/commit/60a5609f064314edee634d4bc71c786a480da59f))
* retry popup manager setup until ready ([50f152a](https://github.com/BambooFury/Auto-Claim/commit/50f152a3e62077a1dd68076d806a51a4ad972cde))
* retry url bar patch, ionicons gift icon ([a1534dc](https://github.com/BambooFury/Auto-Claim/commit/a1534dce18ab0a00da234d4d3a85a6a055bb0973))
* toolbar position, window sizing, owned badge, filter labels ([c64f34c](https://github.com/BambooFury/Auto-Claim/commit/c64f34c225791c1acf477c4ff69483d280c6a9c3))
* trust post-claim ownership check for grabbed record ([787728f](https://github.com/BambooFury/Auto-Claim/commit/787728fbfc9d2759abd1874923c4d76a9c0dcb79))
* use Steam API as authoritative ownership source ([3e465ce](https://github.com/BambooFury/Auto-Claim/commit/3e465ce4223abf8c2d07de5b9425be320b5776a5))


### Documentation

* add preview screenshot and new indicator setting to readme ([6292936](https://github.com/BambooFury/Auto-Claim/commit/629293694be7bf87c639f210d3a2a1e4fbdedbb9))
* configuration section wording ([85ce9b9](https://github.com/BambooFury/Auto-Claim/commit/85ce9b995537d61f7bd7b7ca2081e8f6ab68926b))
* preview width 950 ([560e3bc](https://github.com/BambooFury/Auto-Claim/commit/560e3bc3ddeecd1f684fd72158e573f556228e12))


### Maintenance

* add starlight lsp config ([4e3a513](https://github.com/BambooFury/Auto-Claim/commit/4e3a513825c8ae1b5d67c0731a4f5c7d24596ea3))
* add toolbar debug logging ([ab96e27](https://github.com/BambooFury/Auto-Claim/commit/ab96e277ca8460f1d82fcf402fb96e442b0738e4))
* remove welcome modal ([96a9443](https://github.com/BambooFury/Auto-Claim/commit/96a944389f72178ac87cd91f8b7059e5b91d50bb))
* update preview.png ([519354c](https://github.com/BambooFury/Auto-Claim/commit/519354c4244e4e95e182d4a33212e5feb04920ff))
* use release mode for starlight pack ([c6c3bfa](https://github.com/BambooFury/Auto-Claim/commit/c6c3bfa6259c3e9add84aeecd149245668674e88))

## [2.0.0](https://github.com/BambooFury/Auto-Claim/compare/v1.9.1...v2.0.0) (2026-09-19)


### ⚠ BREAKING CHANGES

* Plugin migrated from @steambrew/ttc to @steambrew/starlight build system. Requires Millennium v3.4.0+ and Bun. Plugin data directory changed from plugin folder to millennium/plugins/auto-claim-data/. plugin.json replaced with millennium.toml. @steambrew/* imports replaced with unified millennium module.

### Features

* add FFI annotations for starlight backend validation ([0757f03](https://github.com/BambooFury/Auto-Claim/commit/0757f035648922136833a15f5429d5f9e0bbbcb1))
* use Steam CSS variables for native theme support ([c9927a8](https://github.com/BambooFury/Auto-Claim/commit/c9927a85b771cee55780c9f49eae4c2a80c32cf2))


### Bug Fixes

* add multi-level image fallback for games without header art ([7370a42](https://github.com/BambooFury/Auto-Claim/commit/7370a42927cd62838fb3df2a56eaa60f0f9d0ca0))
* prevent duplicate free weekend notifications on restart ([6571d4f](https://github.com/BambooFury/Auto-Claim/commit/6571d4f7dae9b0b1b72788afd4223aa46781405e))
* remove close button, close widget by clicking outside ([a4ddf40](https://github.com/BambooFury/Auto-Claim/commit/a4ddf40853fc11af32e71e80fe67d9917da9ee39))
* remove toml from extra-files to fix release-please ([bf3eba9](https://github.com/BambooFury/Auto-Claim/commit/bf3eba9539cf0c7f488925c54045124f550c1178))
* store plugin data in persistent directory for starlight ([427b222](https://github.com/BambooFury/Auto-Claim/commit/427b2225da50147c52be789868a7681b058f66fe))
* update CI workflows for bun and starlight build ([86e763b](https://github.com/BambooFury/Auto-Claim/commit/86e763b846f711568a552cae8c0e6f8b113e1c36))
* update inline styles to use Steam CSS variables ([3b910b3](https://github.com/BambooFury/Auto-Claim/commit/3b910b3a6e967d0abb8da97f481d5e4dabda233b))


### Refactoring

* migrate build system to @steambrew/starlight ([52e7c6e](https://github.com/BambooFury/Auto-Claim/commit/52e7c6e9a7ec32ad3d5686f71c7fc40a869fc512))
* replace @steambrew/* imports with millennium module ([bd07536](https://github.com/BambooFury/Auto-Claim/commit/bd0753642849ba8f0aea0a704e8222849bf6d760))


### Maintenance

* migrate to starlight V2 plugin format ([68383e1](https://github.com/BambooFury/Auto-Claim/commit/68383e141e83240ec75a831fbe3c8c54394f6027))

## [1.9.1](https://github.com/BambooFury/Auto-Claim/compare/v1.9.0...v1.9.1) (2026-08-16)


### Refactoring

* use native Steam dialog for welcome popup ([01107ce](https://github.com/BambooFury/Auto-Claim/commit/01107ce1114243f9b8282e86421f8c005f2e7be8))
* use native Steam dialog for welcome popup ([ffc86fd](https://github.com/BambooFury/Auto-Claim/commit/ffc86fd86c9b2844142747401e6456319bb5589f))

## [1.9.0](https://github.com/BambooFury/Auto-Claim/compare/v1.8.3...v1.9.0) (2026-07-02)


### Features

* add last daily scan persistence IPC ([2627b35](https://github.com/BambooFury/Auto-Claim/commit/2627b35682a2987d00168ca653ee5782d995699a)), closes [#77](https://github.com/BambooFury/Auto-Claim/issues/77)
* add once-a-day scan mode ([d41f2ce](https://github.com/BambooFury/Auto-Claim/commit/d41f2ce942b6d11213bd59fb2a4bc1b1c7185f68)), closes [#77](https://github.com/BambooFury/Auto-Claim/issues/77)
* expose once-a-day scan interval in widget ([5e6e13f](https://github.com/BambooFury/Auto-Claim/commit/5e6e13f9c288462a6f3b83009a5906430f230e27)), closes [#77](https://github.com/BambooFury/Auto-Claim/issues/77)
* rebuild settings panel using native Millennium UI components ([e202639](https://github.com/BambooFury/Auto-Claim/commit/e2026391c288fc60d558f4980a8262ae7bf4d717))


### Bug Fixes

* apply retry backoff to failed daily scans instead of 60s loop ([86f0076](https://github.com/BambooFury/Auto-Claim/commit/86f0076e20835f6e072785d756ed4f4decd448c0))
* derive daily mode from live settings instead of boot-time flag ([79aa3d5](https://github.com/BambooFury/Auto-Claim/commit/79aa3d558059006fccc565e9013651fc86f31c07))
* do not auto-claim items with unknown app type ([364597c](https://github.com/BambooFury/Auto-Claim/commit/364597c313397692aad1185afd6efc20466a37c4))
* do not drop claimed toasts for previously notified games ([f8fd74e](https://github.com/BambooFury/Auto-Claim/commit/f8fd74e9e6f64182f7d863f60c8528264619eb80))
* do not report skipped daily scan as completed manual scan ([7ab6996](https://github.com/BambooFury/Auto-Claim/commit/7ab69969b172c5b85ab6617ef3678a88c5b27019))
* gate all scan triggers with 24h cooldown in daily mode ([8b1c5d6](https://github.com/BambooFury/Auto-Claim/commit/8b1c5d69b62146a519d8610264089b81a606953a))
* hoist knownSid declaration to avoid temporal dead zone crash ([45d6449](https://github.com/BambooFury/Auto-Claim/commit/45d64496070ee745628850b6aa29dcff318a1222))
* merge widget settings on save to preserve manual scan keys ([297064f](https://github.com/BambooFury/Auto-Claim/commit/297064fe56f6cd97107f44ad25cacc47c3207b7a))
* move widget panel from 65% to 55% for better vertical fit ([e2ceaea](https://github.com/BambooFury/Auto-Claim/commit/e2ceaea45cb7c83ad42bc6cce1a34ce68ff54863))
* never skip queued manual scans in daily mode ([5c2712f](https://github.com/BambooFury/Auto-Claim/commit/5c2712fa9fedf2c9ac8abf5b80ea0464ed3facba))
* raise Settings body max-height so all rows are visible ([a27066d](https://github.com/BambooFury/Auto-Claim/commit/a27066d8cc23cbc87a64080a154ece7aaec8e337))
* remove empty header row from Features table ([2d127ea](https://github.com/BambooFury/Auto-Claim/commit/2d127ea2bc69f24c36b957ad803a161ccc848873))
* replace non-existent layout-panel-right icon with panel-right ([2a5f53c](https://github.com/BambooFury/Auto-Claim/commit/2a5f53c0a2464c5c131009d9f0103f594f1992cf))
* reset notification dedupe sets on steam account change ([7fcef61](https://github.com/BambooFury/Auto-Claim/commit/7fcef61b130eb0d180567f25cc83b6e02cfda126))
* restore Configuration heading and spacing after features table ([173403b](https://github.com/BambooFury/Auto-Claim/commit/173403b9b2edabc2df79e33100ea990b98d1b23f))
* schedule daily scan at midnight instead of disabling timer ([171886b](https://github.com/BambooFury/Auto-Claim/commit/171886ba98fb93eb226c10cbb6117ed1dc614165)), closes [#77](https://github.com/BambooFury/Auto-Claim/issues/77)
* show claimed toast even after availability notification ([5aa7538](https://github.com/BambooFury/Auto-Claim/commit/5aa7538c6ef4e1d305a52e83e6143c3ef446b1dc))
* unify scan interval validation and migrate legacy 60m interval to 120m ([7b91407](https://github.com/BambooFury/Auto-Claim/commit/7b91407aa4c734da374c3c22a77df061cc850637))
* use 24h elapsed-time gate for once-a-day scans ([3471d39](https://github.com/BambooFury/Auto-Claim/commit/3471d39bd26af0072540bda34f0dc28e674a51ef))
* validate scan interval against allowed set ([2105ebd](https://github.com/BambooFury/Auto-Claim/commit/2105ebd467f10caed8688865cdcac37326d5efd2)), closes [#77](https://github.com/BambooFury/Auto-Claim/issues/77)


### Refactoring

* extract applyWidgetJson helper to remove duplicated parsing ([9a7b0b9](https://github.com/BambooFury/Auto-Claim/commit/9a7b0b910cc82aabf1dbee19b9cf50f04991a1d8))


### Documentation

* update scan interval references for once-a-day mode ([3bc7dbc](https://github.com/BambooFury/Auto-Claim/commit/3bc7dbc4fef78504f8dfcd2729f0f5f0fbd51406)), closes [#77](https://github.com/BambooFury/Auto-Claim/issues/77)


### Maintenance

* ignore last_daily_scan.json runtime file ([282a29c](https://github.com/BambooFury/Auto-Claim/commit/282a29c2cd75785c3f28788e5d8d49acf1591261)), closes [#77](https://github.com/BambooFury/Auto-Claim/issues/77)
* update README.md ([1b66b38](https://github.com/BambooFury/Auto-Claim/commit/1b66b38d312700f0ff616335b562d6fc15f1c5fa))

## [1.8.3](https://github.com/BambooFury/Auto-Claim/compare/v1.8.2...v1.8.3) (2026-06-12)


### Bug Fixes

* claim the free-to-keep package instead of the first paid package on multi-edition store pages ([1760ccd](https://github.com/BambooFury/Auto-Claim/commit/1760ccdea13b2799ea84ca15bec244ae8a1fd35e))
* claim the free-to-keep package instead of the first paid package… ([b1533f1](https://github.com/BambooFury/Auto-Claim/commit/b1533f11cac96582a2f07d48cf0dfffb1102cb60))

## [1.8.2](https://github.com/BambooFury/Auto-Claim/compare/v1.8.1...v1.8.2) (2026-06-12)


### Bug Fixes

* welcome modal close button unreachable on small windows ([aaea026](https://github.com/BambooFury/Auto-Claim/commit/aaea02628436d35a7f929244fcdadca03a2efdc0))
* welcome modal close button unreachable on small windows ([dd54401](https://github.com/BambooFury/Auto-Claim/commit/dd54401aad9d8c3939d2cfc4a60d0e9ef685a75e))

## [1.8.1](https://github.com/BambooFury/Auto-Claim/compare/v1.8.0...v1.8.1) (2026-06-12)


### Bug Fixes

* highlight free weekend mode in welcome modal ([9f72331](https://github.com/BambooFury/Auto-Claim/commit/9f723312fa4156a475b810e71e4b1a150c7a5de5))
* highlight free weekend mode in welcome modal ([fab1c03](https://github.com/BambooFury/Auto-Claim/commit/fab1c03fcff9cac15eba62897226c231e146474d))


### Documentation

* improve readme with preview, how it works and faq ([d19937f](https://github.com/BambooFury/Auto-Claim/commit/d19937fbcfa24138c6d8d90f05c45372c74daedd))
* update readme ([661a379](https://github.com/BambooFury/Auto-Claim/commit/661a379711f997c26feb1389d6a9a05f36961362))
* update readme ([5a8361f](https://github.com/BambooFury/Auto-Claim/commit/5a8361fded30ca7d30fd0273c95a34de4ee8301c))
* update readme ([10ce6d6](https://github.com/BambooFury/Auto-Claim/commit/10ce6d6184819a512e8ff86c59393977444a3f6a))
* update readme ([c170cf5](https://github.com/BambooFury/Auto-Claim/commit/c170cf5c8228b2722dab9d0a495ca9683d89d9d5))

## [1.8.0](https://github.com/BambooFury/Auto-Claim/compare/v1.7.0...v1.8.0) (2026-06-12)


### Features

* claim progress visuals with confirming state and success check ([e8be7d9](https://github.com/BambooFury/Auto-Claim/commit/e8be7d99b3c5b1d1a34f1693729c221a8fc8991e))


### Bug Fixes

* keep panel on whole pixels to avoid blurry text during claiming ([dff4a37](https://github.com/BambooFury/Auto-Claim/commit/dff4a37a0e6ee4abae6e6eb12058ca2019aafd85))
* reduce background scanner log noise ([d757757](https://github.com/BambooFury/Auto-Claim/commit/d7577578206750b5f662a02da7373ebd362365a2))
* register store browser hook so widget injects without a custom theme ([9cb7d67](https://github.com/BambooFury/Auto-Claim/commit/9cb7d6702255b7f31a03352baebd986db61ae48e))
* use best-effort certificate revocation check for windows curl ([935416c](https://github.com/BambooFury/Auto-Claim/commit/935416ce98b9c889f5dac8b8788594bed74d44cf))

## [1.7.0](https://github.com/BambooFury/Auto-Claim/compare/v1.6.2...v1.7.0) (2026-06-12)


### Features

* add free weekend cache IPC to backend ([8d1d01c](https://github.com/BambooFury/Auto-Claim/commit/8d1d01c2c3261cc38d3d67bd8297b96673c6ced1))
* add free weekend scanner via store query api ([e5ab36e](https://github.com/BambooFury/Auto-Claim/commit/e5ab36eba6147483314572b689b21ed0eb3730b0))
* extend widget types and ipc for free weekend ([805afee](https://github.com/BambooFury/Auto-Claim/commit/805afeed566e9577be5199d17da46c7efcd2ed2b))
* free weekend filter mode and cards in widget ([6dd5678](https://github.com/BambooFury/Auto-Claim/commit/6dd5678390c604bb315bbcdb4d2d82aa7e3c7ac3))
* scheduled free weekend scan with notifications ([4398210](https://github.com/BambooFury/Auto-Claim/commit/43982106e2f202990f217b18fe36adde6ff6b3f1))


### Bug Fixes

* attach release asset for releases created by release-please ([6464545](https://github.com/BambooFury/Auto-Claim/commit/64645450f3b9ed23b42a86da7d5c02d463078aad))
* attach release asset for releases created by release-please ([d257b79](https://github.com/BambooFury/Auto-Claim/commit/d257b79e917fe5191ebc3d427bdd0975d023fa7e))
* mark free weekend games as seen for new indicator ([77f061b](https://github.com/BambooFury/Auto-Claim/commit/77f061b83979d73dea2cc2077dd83cc738bd691a))
* respect notify setting for free weekend toasts ([0022b2e](https://github.com/BambooFury/Auto-Claim/commit/0022b2eb22d996b992893d10f2bb7cb16dfb46d2))

## [1.6.2](https://github.com/BambooFury/Auto-Claim/compare/v1.6.1...v1.6.2) (2026-06-11)


### Bug Fixes

* claim counter, scan reliability, widget layout and cleanup ([3aea261](https://github.com/BambooFury/Auto-Claim/commit/3aea2612cb7a5660d927bdf048bef888e62e1808))
* clamp claim progress counter so footer never shows N+1/N ([16af162](https://github.com/BambooFury/Auto-Claim/commit/16af1624ef22aa24542b4f7ecc10ae65a36b77fb))
* don't treat underfiend is_owned as owned in library check ([63b6546](https://github.com/BambooFury/Auto-Claim/commit/63b654603b234802555a8a86cb32947191298ed7))
* don't write grabbed list to another account's file on account switch ([fca95b7](https://github.com/BambooFury/Auto-Claim/commit/fca95b7701eac2a90870ce69fa8f80ba21a218e0))
* prevent card squishing, cap settings height and add smooth scrolling ([80c3b13](https://github.com/BambooFury/Auto-Claim/commit/80c3b13d9cdf80b698fa4b4e5519849db059f3a5))
* reject unsafe curl urls and run release build only on publish ([60ca8cb](https://github.com/BambooFury/Auto-Claim/commit/60ca8cb9ccd22112180e514d5bc853e883371a0a))
* run queued scan only after current scan fully finishes ([30d4e77](https://github.com/BambooFury/Auto-Claim/commit/30d4e771e8ad2f9f3ab678085751ed0c0945c84e))
* show claim-success toasts from store widget with correct text ([398c937](https://github.com/BambooFury/Auto-Claim/commit/398c937e8047b15f48ae02e7d019b1f4f925e01d))
* verify grabbed.json write result and retry on failure ([28fad54](https://github.com/BambooFury/Auto-Claim/commit/28fad547d8aa070b94f367b3c06a4831ba1831ca))
* verify ownership instead of assuming success after popup claim ([14ca394](https://github.com/BambooFury/Auto-Claim/commit/14ca39482e21a362cbd691b94c4bc13da85548e3))
* widget waits for claim lock instead of skipping game when scanner is claiming ([c35600e](https://github.com/BambooFury/Auto-Claim/commit/c35600e45ac065923dc0b6886e080cdb6338fa3a))


### Refactoring

* remove dead store settings sync and unused constants ([f59bb52](https://github.com/BambooFury/Auto-Claim/commit/f59bb520e8efe6afc4ccea09c7d80100389e4f25))


### Maintenance

* remove unneeded entries from .gitignore ([f3880c4](https://github.com/BambooFury/Auto-Claim/commit/f3880c489643668ab1812ad97802281c49ab2acc))

## [1.6.1](https://github.com/BambooFury/Auto-Claim/compare/v1.6.0...v1.6.1) (2026-06-04)


### Bug Fixes

* restore library ownership check logic from v1.5.7 ([6ce6ded](https://github.com/BambooFury/Auto-Claim/commit/6ce6ded4976b475a3bde36ae0f5b5192ead1eaf8))
* restore library ownership check logic from v1.5.7 ([fedf0a3](https://github.com/BambooFury/Auto-Claim/commit/fedf0a3a344026bd386866ec334c6a185a99e04d))


### Maintenance

* **main:** release 1.6.0 ([fb5a887](https://github.com/BambooFury/Auto-Claim/commit/fb5a8879b7fa78876f11a779cb6af5202b977b61))
* **main:** release 1.6.0 ([c5c53b5](https://github.com/BambooFury/Auto-Claim/commit/c5c53b5369bc03bc50922615146bc0bff2ec5c5b))
* **main:** release 1.6.0 ([a0a2def](https://github.com/BambooFury/Auto-Claim/commit/a0a2def9ef92627d3dde422c3a7c06e2a17a8336))
* **main:** release 1.6.0 ([2430259](https://github.com/BambooFury/Auto-Claim/commit/24302595a89d6a106753126a7ef9808ecf48fb73))
* **main:** release 1.6.0 ([fecfba4](https://github.com/BambooFury/Auto-Claim/commit/fecfba42bfd0d22eba2b6d6c152659206117a29e))

## [1.6.0](https://github.com/BambooFury/Auto-Claim/compare/v1.5.9...v1.6.0) (2026-06-04)


### Bug Fixes

* scroll game list after 4 cards with hidden scrollbar ([eceaeb2](https://github.com/BambooFury/Auto-Claim/commit/eceaeb2c035ad4fa34bcf689be678da4894d438b))
* sync already-owned games to grabbed.json so widget can detect them ([0b7a721](https://github.com/BambooFury/Auto-Claim/commit/0b7a721e058d443508ad42c6ff2e849d7b7eb262))
* update plugin description ([5eee262](https://github.com/BambooFury/Auto-Claim/commit/5eee2625182304cdeed6dbf6f8251d9be4e8a0f9))


### Maintenance

* remove example.png ([9ca8991](https://github.com/BambooFury/Auto-Claim/commit/9ca89916ca1a0c5460183dc73ffefa17f431e869))

## [1.5.9](https://github.com/BambooFury/Auto-Claim/compare/v1.5.8...v1.5.9) (2026-06-03)


### Bug Fixes

* **autoclaim:** prevent duplicate notifications ([70f688c](https://github.com/BambooFury/Auto-Claim/commit/70f688c9b0d5aa56f6d675cc6b28c85cd6b25fa9))
* **autoclaim:** prevent duplicate notifications ([13ba69a](https://github.com/BambooFury/Auto-Claim/commit/13ba69a83711aa70967a30014ea1fe13376f29c8))

## [1.5.8](https://github.com/BambooFury/Auto-Claim/compare/v1.5.7...v1.5.8) (2026-06-03)


### Bug Fixes

* improve ownership detection in library cache ([2eb90d4](https://github.com/BambooFury/Auto-Claim/commit/2eb90d4fb583c58263217f9e534af3b1f4ef4e65))
* scroll game list after 4 cards with hidden scrollbar ([1ce2550](https://github.com/BambooFury/Auto-Claim/commit/1ce25509f57a595465798aa8d64ce3c832b7eac3))
* update plugin description ([5455d4c](https://github.com/BambooFury/Auto-Claim/commit/5455d4c56ff595fce185f07847f9d3cd44b67909))


### Maintenance

* remove example.png ([4b30860](https://github.com/BambooFury/Auto-Claim/commit/4b30860da979acd14c2a81b3dcdac235c2b45e75))

## [1.5.7](https://github.com/BambooFury/Auto-Claim/compare/v1.5.6...v1.5.7) (2026-05-27)


### Bug Fixes

* poll scan now requests faster ([5ab417c](https://github.com/BambooFury/Auto-Claim/commit/5ab417c6115b11cddd85432ef5f1c7532125c76e))
* remove legacy scan ipc ([a7645d3](https://github.com/BambooFury/Auto-Claim/commit/a7645d3bafd22283ecc77f3d7fd78f952b1e8188))
* stabilize scan flow ([2d894dd](https://github.com/BambooFury/Auto-Claim/commit/2d894dd20bd11db8e63f2e62f61c4bf92a9e63e5))
* stabilize scan flow ([53cf1ec](https://github.com/BambooFury/Auto-Claim/commit/53cf1ec73415a8e2a226579b57a60bbb1d655cd4))
* wait for scan now results ([4ff3d1b](https://github.com/BambooFury/Auto-Claim/commit/4ff3d1b8554ee754c6aa0f81b727855d895b13d0))

## [1.5.6](https://github.com/BambooFury/Auto-Claim/compare/v1.5.5...v1.5.6) (2026-05-26)


### Bug Fixes

* update moduleResolution to bundler for TypeScript 7.0 compatibility ([e48be1b](https://github.com/BambooFury/Auto-Claim/commit/e48be1b454902ffd3cd8551ce499c5fcc8f5c65c))
* update moduleResolution to bundler for TypeScript 7.0 compatibility ([3d76f3e](https://github.com/BambooFury/Auto-Claim/commit/3d76f3e16796eab49213d2385e36ee157c794b54))

## [1.5.5](https://github.com/BambooFury/Auto-Claim/compare/v1.5.4...v1.5.5) (2026-05-26)


### Bug Fixes

* Fixing plugin crashes ([4b1d9ab](https://github.com/BambooFury/Auto-Claim/commit/4b1d9aba6e64b7a2007dfe77a0b59cbbda2ba0fa))
* Fixing plugin crashes ([c624714](https://github.com/BambooFury/Auto-Claim/commit/c62471482ff8f1afccc9ed94ef7fe003e2f36b67))

## [1.5.4](https://github.com/BambooFury/Auto-Claim/compare/v1.5.3...v1.5.4) (2026-05-18)


### Bug Fixes

* silence gamerpower empty-body warning, add curl retries ([3f68b73](https://github.com/BambooFury/Auto-Claim/commit/3f68b733c34161a4c5472be8c9e6f86b38b0409b))
* silence gamerpower empty-body warning, add curl retries ([629ab50](https://github.com/BambooFury/Auto-Claim/commit/629ab5091bf01d463a8680a4be2682ee1ed0fa9a))

## [1.5.3](https://github.com/BambooFury/Auto-Claim/compare/v1.5.2...v1.5.3) (2026-05-17)


### Bug Fixes

* bypass Millennium luavm64 crash via curl over LuaJIT FFI ([ee49992](https://github.com/BambooFury/Auto-Claim/commit/ee4999280bcc80c1da4f835ed09604b4f639ed5c))


### Maintenance

* **gitignore:** ignore accounts/ folder ([7333cc4](https://github.com/BambooFury/Auto-Claim/commit/7333cc4c60b4256970b1bd1fd863bf1cd42f4632))

## [1.5.2](https://github.com/BambooFury/Auto-Claim/compare/v1.5.1...v1.5.2) (2026-05-13)


### Bug Fixes

* **scanner:** add TypeScript scanner modules (search/gamerpower/appdetails) ([f6644b2](https://github.com/BambooFury/Auto-Claim/commit/f6644b274fce278ef6454814dc29bf611d3c656a))
* **scanner:** always bump scan_done_seq even on fallback/timeout ([602f474](https://github.com/BambooFury/Auto-Claim/commit/602f474adb1454b06afdf0ebd7b89a7876a7c98f))
* **scanner:** move HTTP scan from Lua to TypeScript fetch ([73c26d2](https://github.com/BambooFury/Auto-Claim/commit/73c26d273a9b2e1dd4daf35624f0881ebea98b12))
* **scanner:** proxy GamerPower fetch through Lua to bypass CORS ([975880f](https://github.com/BambooFury/Auto-Claim/commit/975880faad3f419f3c64eb9895b9b97f7bebf3c8))
* **scanner:** proxy storesearch through Lua to bypass CORS ([c282c6e](https://github.com/BambooFury/Auto-Claim/commit/c282c6e240fdd8f084840d54e2d30c075614363e))


### Maintenance

* ignore local V2_PLAN.md from version control ([644ba09](https://github.com/BambooFury/Auto-Claim/commit/644ba09f29831c611e5c69bbdc77ec51819a3896))
* **scanner:** add diagnostic logs to appdetails verification ([681348e](https://github.com/BambooFury/Auto-Claim/commit/681348e15ca061132b1658bc420022a325105d2d))
* **scanner:** remove duplicate [AutoClaim] log prefix ([7170783](https://github.com/BambooFury/Auto-Claim/commit/7170783a8bca8e1627011eeec3f04929d4a03c21))

## [1.5.1](https://github.com/BambooFury/Auto-Claim/compare/v1.5.0...v1.5.1) (2026-05-12)


### Bug Fixes

* **backend:** cap HTTP response body at 4MB to avoid huge allocs ([eeca1ba](https://github.com/BambooFury/Auto-Claim/commit/eeca1ba1da73d5b65c39323e7030e0bbc2d5c087))
* **backend:** guard fetch_free_games_backend against re-entrant calls ([1cdd4d4](https://github.com/BambooFury/Auto-Claim/commit/1cdd4d489e22f13736f1ec0e3df03af6a7057a66))
* **backend:** guard fetch_free_games_backend against re-entrant calls ([4a11ee5](https://github.com/BambooFury/Auto-Claim/commit/4a11ee548b246b1ab0e02e77e618853c21507498))


### Maintenance

* ignore parse_dump.py dev tool and .dmp files ([ce121e0](https://github.com/BambooFury/Auto-Claim/commit/ce121e0dd6e37ff9d6063f2ff43e363cbbd6bb45))

## [1.5.0](https://github.com/BambooFury/Auto-Claim/compare/v1.4.3...v1.5.0) (2026-05-11)


### Features

* dedupe notifications for already-notified free games ([17cce8e](https://github.com/BambooFury/Auto-Claim/commit/17cce8e5e14ce89fef12d78f81ad56027fdea108))
* default auto-add to OFF (opt-in) ([be473e9](https://github.com/BambooFury/Auto-Claim/commit/be473e9b1e256b8a8997321cf99922d96b91e2f6))
* disable auto-claim when filter='all' (manual-only mode) ([ed2f875](https://github.com/BambooFury/Auto-Claim/commit/ed2f8751d18e5eba94f986f57cd8638504cf81a1))
* invisible game claiming via hidden BrowserView ([08413c1](https://github.com/BambooFury/Auto-Claim/commit/08413c167a783bbce931ec8e0265f908305b78d6))
* **welcome:** bump to v4 and describe fully invisible claiming ([feaf536](https://github.com/BambooFury/Auto-Claim/commit/feaf536398603323d8c46ddf05bc45b2099c4672))
* **widget:** clear new-game indicator after opening panel ([2399b5a](https://github.com/BambooFury/Auto-Claim/commit/2399b5aff9d05baff813aa6155267ed7f2707022))


### Bug Fixes

* **backend:** remove orphan save_cookies_ipc stub causing Lua parse crash ([c56ff05](https://github.com/BambooFury/Auto-Claim/commit/c56ff051916a61597c36b436c9854f2999db7107))
* **backend:** warn level + max bytes in oversized payload log ([690d497](https://github.com/BambooFury/Auto-Claim/commit/690d497d7b67a4c3cebeb97a8ba0a211854ad45e))
* **claim:** set Referer header in XHR fallback for parity with fetch ([7cf1b08](https://github.com/BambooFury/Auto-Claim/commit/7cf1b0870f3ef2d00b7031ddcac7763468a8be0e))
* **library:** tighten ownership check, remove fallthrough for undefined is_owned ([a47c50b](https://github.com/BambooFury/Auto-Claim/commit/a47c50b9a4de882b3383d3a24425b7996468982e))
* load real Steam CDN image URLs for widget cards ([937ae16](https://github.com/BambooFury/Auto-Claim/commit/937ae1640d0cc98c36949610cbce523c64c4ea2d))
* **security:** remove unused steam_cookies.json capture ([7b65bc9](https://github.com/BambooFury/Auto-Claim/commit/7b65bc9ca38bcb2b1aa7ba1dcd78e0370b1514fe))
* **widget:** respect filter='all' in runAutoClaim and softRefresh ([e831449](https://github.com/BambooFury/Auto-Claim/commit/e831449fd13998908ef9115a65ccfb50e3afe7be))
* **widget:** scope seen-appids set per Steam account ([579f05e](https://github.com/BambooFury/Auto-Claim/commit/579f05e6f827f028b0adfe9303c4f798899ecfdc))


### Performance

* cache widget filterMode once per scan instead of per game ([98d1fdd](https://github.com/BambooFury/Auto-Claim/commit/98d1fddda1beea6d3522eb37266f78fe382acb55))


### Refactoring

* inline _addGameToLibraryLocked (vestigial single-path wrapper) ([5422f2f](https://github.com/BambooFury/Auto-Claim/commit/5422f2fdd702f61f9a7af046d86f52d819837230))


### Documentation

* describe always-invisible claiming in README ([1cb766c](https://github.com/BambooFury/Auto-Claim/commit/1cb766ca3a341fd67a49510432e5b35c59c93461))
* **README:** note auto-add is off by default ([f294d8c](https://github.com/BambooFury/Auto-Claim/commit/f294d8c4392ad19cc48e2ac1d932c7b9acdb8022))
* **welcome:** bump to v5, clarify Games vs All filter modes ([37f8c8d](https://github.com/BambooFury/Auto-Claim/commit/37f8c8d146aff3ac4a9d5f0c537273350b0fe733))

## [1.4.3](https://github.com/BambooFury/Auto-Claim/compare/v1.4.2...v1.4.3) (2026-05-09)


### Bug Fixes

* filter toggle feedback toast ([5433d56](https://github.com/BambooFury/Auto-Claim/commit/5433d5691a1a102179b759779c4c358d73e4c067))
* locale-independent claim button detection ([3b3d766](https://github.com/BambooFury/Auto-Claim/commit/3b3d766e8e485cb7141db9b3ec4f76b2651ee93b))


### Refactoring

* extract panel CSS and HTML templates into asset files ([2c98230](https://github.com/BambooFury/Auto-Claim/commit/2c98230f8b506b8399271dd1b2427f8378f36561))
* extract SVG icons into separate .svg files ([791fa6b](https://github.com/BambooFury/Auto-Claim/commit/791fa6bb72ad9d9d961daa9dac9c1dd9677baa23))
* extract welcome modal SVG icons, CSS and HTML into separate files ([e5688ed](https://github.com/BambooFury/Auto-Claim/commit/e5688edd5c4437bb451c75a5390586a8a5d3422c))

## [1.4.2](https://github.com/BambooFury/Auto-Claim/compare/v1.4.1...v1.4.2) (2026-05-07)


### Bug Fixes

* ignore claim_jobs.json ([f5ff83b](https://github.com/BambooFury/Auto-Claim/commit/f5ff83ba4249580d22c250f657e37753175730fa))
* silent claim queue via webkit, real-time indicator and badge updates ([53d3a35](https://github.com/BambooFury/Auto-Claim/commit/53d3a35f224724dbe874d722e56da65ed97b725e))

## [1.4.1](https://github.com/BambooFury/Auto-Claim/compare/v1.4.0...v1.4.1) (2026-05-06)


### Bug Fixes

* apply settings changes in real-time, update badge on hide-owned toggle ([f8f939b](https://github.com/BambooFury/Auto-Claim/commit/f8f939b4de81df8680c3930ae350fe1d50945bd1))
* disable filter button keyboard access on settings tab ([67719e7](https://github.com/BambooFury/Auto-Claim/commit/67719e75d5fed1b22da52cad018118340f5c601f))
* replace filter dropdown with toggle, dim filter btn on settings tab ([067f082](https://github.com/BambooFury/Auto-Claim/commit/067f082c93dfd76910901b2a8c0ca37533298151))
* replace filter dropdown with toggle, dim filter btn on settings tab ([3d5c2d3](https://github.com/BambooFury/Auto-Claim/commit/3d5c2d347cdc4ee3de583c269d90c4d9b1db5118))

## [1.4.0](https://github.com/BambooFury/Auto-Claim/compare/v1.3.6...v1.4.0) (2026-05-06)


### Features

* **settings:** add configurable indicator color with 5 presets and custom palette ([2ece4ea](https://github.com/BambooFury/Auto-Claim/commit/2ece4eaac665cefa8c64567a5bb6812f5d37c3e5))
* **welcome:** add filter feature row and bump SEEN_FLAG to v3 ([1a9d663](https://github.com/BambooFury/Auto-Claim/commit/1a9d663882314206f87737009bfb54b40716d1b5))
* **widget:** add Games/All filter with type-aware classification ([4d39ae1](https://github.com/BambooFury/Auto-Claim/commit/4d39ae15606ca79a817c51e82df53549dcbf6bf5))
* **widget:** add pulsing notification indicator on tab arrow for unc… ([89161bf](https://github.com/BambooFury/Auto-Claim/commit/89161bf4f7aac1ff6eb1b9799a2c766d4235ef7d))
* **widget:** add pulsing notification indicator on tab arrow for unclaimed free games ([6f11ab6](https://github.com/BambooFury/Auto-Claim/commit/6f11ab60a97b2a5c1aabc29cc96adc67327e53e5))


### Bug Fixes

* **backend:** tighten input validation across IPC save handlers ([653ab1f](https://github.com/BambooFury/Auto-Claim/commit/653ab1fea5e9820b88adfd1a2de76b37b908fee1))
* **plugin:** route initial scan through triggerScan to avoid losing user scan requests at startup ([800a178](https://github.com/BambooFury/Auto-Claim/commit/800a178a5d1b7eee12266cec30da0b908055ee53))
* **plugin:** suppress notifications for non-game free items (DLC, music, demo) ([7339338](https://github.com/BambooFury/Auto-Claim/commit/73393384805b5c76df0ba2a733220d6453c84af7))
* **webkit:** validate claim response in silentClaim to avoid false-positive ownership ([4f9a2f8](https://github.com/BambooFury/Auto-Claim/commit/4f9a2f8d7e6f3489cb657dd8798d9396a0041f3c))
* **widget:** refresh new-game indicator on unchanged cache polls ([bb0580d](https://github.com/BambooFury/Auto-Claim/commit/bb0580d60bc8639bdab4dc635b6d10d71686bf6b))
* **widget:** stop card flicker by skipping full re-render on unchanged cache ([675318e](https://github.com/BambooFury/Auto-Claim/commit/675318e6490c797b7308c5a85b3edeb6327f822d))

## [1.3.6](https://github.com/BambooFury/Auto-Claim/compare/v1.3.5...v1.3.6) (2026-05-05)


### Bug Fixes

* wrap http calls in pcall to prevent crash, queue concurrent scan requests ([fe2ad32](https://github.com/BambooFury/Auto-Claim/commit/fe2ad321ad7dceab860b107bb1cd4deab49fa246))

## [1.3.5](https://github.com/BambooFury/Auto-Claim/compare/v1.3.4...v1.3.5) (2026-05-04)


### Bug Fixes

* **backend:** make pop_toasts_ipc atomic against concurrent push ([149f1a1](https://github.com/BambooFury/Auto-Claim/commit/149f1a1dc3d1475511dbeca58ea7706b64e6b83d))
* **backend:** parse addfreelicense response as JSON instead of substring matching ([fda6501](https://github.com/BambooFury/Auto-Claim/commit/fda65018d1936c7131a3c236f59d0efece4a86e4))
* **backend:** rewrite _extract_subid_from_appdetails via JSON walk ([3cd8734](https://github.com/BambooFury/Auto-Claim/commit/3cd87346fe3030aae90829545a5618f20a1f6214))
* **backend:** validate JSON shape in save_*_ipc handlers ([cebc33e](https://github.com/BambooFury/Auto-Claim/commit/cebc33ed5ecd82c196a739e66059bdb7f78711dd))
* **frontend:** narrow SCAN_NAME_BLOCKLIST so real games are not skipped ([afcf637](https://github.com/BambooFury/Auto-Claim/commit/afcf63770afbe5fc1542d1ec05cbb3bd6e364af3))
* **frontend:** reduce false positives in isAlreadyInLibrary ([5b15db1](https://github.com/BambooFury/Auto-Claim/commit/5b15db1a8f168f213b89b1c031d5aa07aeb8036d))
* **plugin:** per-appid cross-process claim lock to avoid duplicate claims ([6af167f](https://github.com/BambooFury/Auto-Claim/commit/6af167ff0c2e1c7c1c5d8ae79057675b3a5e79a7))
* **webkit:** drop install/play tokens from BTN_KEYWORDS (per Codex review) ([34632f6](https://github.com/BambooFury/Auto-Claim/commit/34632f6af7e258af31f45c83eff0d85de81cdddc))
* **webkit:** drop loose data-ds-packageid regex that could match paid subs ([4f3e1b5](https://github.com/BambooFury/Auto-Claim/commit/4f3e1b5637ddfd74b31882525661fce2265282e1))
* **webkit:** require steamLoginSecure before persisting cookies ([4e4ed28](https://github.com/BambooFury/Auto-Claim/commit/4e4ed28fd0ae6a853b260790ad55f406db808794))
* **webkit:** tighten BTN_KEYWORDS to avoid clicking paid buttons ([9adc68d](https://github.com/BambooFury/Auto-Claim/commit/9adc68d6f96d6a649dc8521ecde1a5f425a8ec84))
* **webkit:** tighten BTN_KEYWORDS to avoid clicking paid buttons ([e427d69](https://github.com/BambooFury/Auto-Claim/commit/e427d69190a9a3e2fc93308f400c94e5faef1cb8))
* **welcome-modal:** remove keydown listener on page unload ([12f470d](https://github.com/BambooFury/Auto-Claim/commit/12f470d9cbf7d08e97baf7d92beb3b311d8d9d29))
* **widget:** include game name when checking cache change in softRefresh ([1a15cfc](https://github.com/BambooFury/Auto-Claim/commit/1a15cfcfde675259b16f099d2b59779d665f9c7c))
* **widget:** poll cache for scan result instead of hardcoded 8s wait ([b82ea82](https://github.com/BambooFury/Auto-Claim/commit/b82ea82830d0cd6170ebb23e7e2158446f4731a0))
* **widget:** re-check ownership before each claim attempt ([ac03265](https://github.com/BambooFury/Auto-Claim/commit/ac03265172f0d5c6c29330fe5825a5dee7622c11))
* **widget:** use backend scan_done counter to detect Scan now completion ([08c3f8d](https://github.com/BambooFury/Auto-Claim/commit/08c3f8d57026a5e852aff96945b30efc4cfdba64))


### Performance

* **backend:** cut SEARCH_REGIONS to us/de/tr and bump frontend scan timeout to 60s ([a4601db](https://github.com/BambooFury/Auto-Claim/commit/a4601db4119b80d162d6adc7101a2a8f668d437d))
* **backend:** memoize load_cookie_header for 30s ([8533fd2](https://github.com/BambooFury/Auto-Claim/commit/8533fd2bc3c0f3c8f83148463882094c3b4e3c9c))
* **frontend:** cap addViaShowStore wait at 25s instead of 60s ([c0aa2f8](https://github.com/BambooFury/Auto-Claim/commit/c0aa2f81b16b1839a12806c23f9cb01807a74a05))
* **frontend:** reduce ShowStore attempts and use exponential backoff ([3271526](https://github.com/BambooFury/Auto-Claim/commit/327152672f9889070d7a3d56ca3ea4e04a633513))
* **webkit:** cache cookie payload in localStorage to dedupe across tabs ([954bdcb](https://github.com/BambooFury/Auto-Claim/commit/954bdcb44d713dab9360387c9ed1548cf8d6bf52))
* **widget:** skip cache poll while panel is closed ([6800ea5](https://github.com/BambooFury/Auto-Claim/commit/6800ea5f8ab185585fabca907adcc7ecf2a275f0))


### Refactoring

* **frontend:** extract MIN_POLL_INTERVAL_MIN and option list to constants module ([b5a4c05](https://github.com/BambooFury/Auto-Claim/commit/b5a4c059e1553fcd9580eb5c001c4757913d4529))


### Documentation

* update example screenshot ([c78dddb](https://github.com/BambooFury/Auto-Claim/commit/c78dddbafaee13eb33ffd5f5c63e3f499b3c69f6))

## [1.3.4](https://github.com/BambooFury/Auto-Claim/compare/v1.3.3...v1.3.4) (2026-05-04)


### Bug Fixes

* **backend:** resolve PLUGIN_DIR with forward-slash source paths ([36ed55a](https://github.com/BambooFury/Auto-Claim/commit/36ed55a11dc210b11ee201bd7f7276ad6bde9ee0))

## [1.3.3](https://github.com/BambooFury/Auto-Claim/compare/v1.3.2...v1.3.3) (2026-05-04)


### Bug Fixes

* **widget:** remove Minimal Dark theme support ([a49b413](https://github.com/BambooFury/Auto-Claim/commit/a49b4136d733693816945dce9367e1aaa0951d71))

## [1.3.2](https://github.com/BambooFury/Auto-Claim/compare/v1.3.1...v1.3.2) (2026-05-04)


### Bug Fixes

* **backend:** cap IPC payload size to prevent runaway writes ([2d7e4ac](https://github.com/BambooFury/Auto-Claim/commit/2d7e4ac8efce6a3f993217ff8827f614a98eb476))
* **backend:** combine UTF-16 surrogate pairs in pure-Lua JSON decoder ([11052b0](https://github.com/BambooFury/Auto-Claim/commit/11052b017b8504da35eadc6cd71a56546b784dff))
* **backend:** escape control characters in cache JSON output ([f48fdfe](https://github.com/BambooFury/Auto-Claim/commit/f48fdfe60f9dba2ec49e68e7d916e439bb3e3736))
* **backend:** prevent pop_toasts_ipc from dropping concurrent pushes ([ffb6b5d](https://github.com/BambooFury/Auto-Claim/commit/ffb6b5d2f9a0b5dbc848b0ece45c41e8988a8d30))
* **backend:** recover orphaned toast stash on next pop after crash ([6a919a9](https://github.com/BambooFury/Auto-Claim/commit/6a919a9099c897a863c7d7f0f18d79bded8860ed))
* **backend:** rewrite write_file to avoid wiping originals on Windows ([54807b4](https://github.com/BambooFury/Auto-Claim/commit/54807b47cb481d3082e8fc805b8fb1f10e2630fc))
* **backend:** rewrite write_file to avoid wiping originals on Windows ([7eb9e7f](https://github.com/BambooFury/Auto-Claim/commit/7eb9e7f4db38c8e03b958973ed607932264895bd))
* **backend:** tighten subid regex to avoid grabbing paid packages ([ce47330](https://github.com/BambooFury/Auto-Claim/commit/ce47330e1b77263130715e63550855a9ecd2a21e))
* **backend:** URL-encode storesearch terms instead of partial substitution ([171e326](https://github.com/BambooFury/Auto-Claim/commit/171e32630ed5baf5324d28387a57ccd23f8533a4))
* **backend:** validate cookies JSON before overwriting stored value ([288f167](https://github.com/BambooFury/Auto-Claim/commit/288f1670ef663e183028dab323a89175ab44a65c))
* **backend:** verify GamerPower-sourced appids are free games before claim ([32f164d](https://github.com/BambooFury/Auto-Claim/commit/32f164d4ebf9c14ea9be158275d2be4353c63192))
* **claim:** drop generic packageid fallback that could grab paid sub ([57a96cc](https://github.com/BambooFury/Auto-Claim/commit/57a96cc945227ebbfe502481208664417143d837))
* **frontend:** clamp pollIntervalMin to match webkit minimum ([fae428e](https://github.com/BambooFury/Auto-Claim/commit/fae428efd14e7294ea8d51922eaf0c5c7f27643b))
* **frontend:** clean up HsvPicker drag listeners on unmount ([27e8c78](https://github.com/BambooFury/Auto-Claim/commit/27e8c78862cdb57d8054d1837cbe507b7b8ea008))
* **frontend:** compare scan sequence numerically and ignore backend resets ([41d0e7d](https://github.com/BambooFury/Auto-Claim/commit/41d0e7d8d1607fa9d5bedbad9e0b61cc5c2e9823))
* **frontend:** refresh settings between scans for pollIntervalMin updates ([d836352](https://github.com/BambooFury/Auto-Claim/commit/d836352040ea1a9389375725a10eeb6b7bf94b4a))
* **frontend:** throttle repetitive 'skipping' log lines per appid ([4c54c77](https://github.com/BambooFury/Auto-Claim/commit/4c54c771bbbec937e2a16b69691c5080748c70a1))
* **frontend:** use word-boundary regexes in scan name blocklist ([fc37944](https://github.com/BambooFury/Auto-Claim/commit/fc37944a5795b273a0ccdf8c5fa15d04dda7830b))
* **frontend:** wire ring active state for custom color button ([5740b7e](https://github.com/BambooFury/Auto-Claim/commit/5740b7e5fdd1186e8a3170b2d9f9f39031be241a))
* **welcome-modal:** remove keydown listener on every close path ([1b04f08](https://github.com/BambooFury/Auto-Claim/commit/1b04f08fa09c3fff706648eed3896679be1bbaf5))
* **widget:** escape game name in card to prevent HTML injection ([0ef03f1](https://github.com/BambooFury/Auto-Claim/commit/0ef03f16d84849bbdd0dfc97f6724a6fe359b4e7))
* **widget:** escape names in manual scan result list ([82a4a7a](https://github.com/BambooFury/Auto-Claim/commit/82a4a7a249ab7d3d7f832bd8dff8cb27ff632b83))
* **widget:** guard softRefresh against re-entrant overlapping calls ([cc87780](https://github.com/BambooFury/Auto-Claim/commit/cc87780c677411bf387187040f683c339fc0d3c6))
* **widget:** show overflow indicator when more than 8 games are queued ([5782076](https://github.com/BambooFury/Auto-Claim/commit/578207646b59336c7f8ce99c14a3ea45a1a41c01))
* **widget:** use JSON.stringify for toast payload to escape all chars ([ba2e025](https://github.com/BambooFury/Auto-Claim/commit/ba2e02598e1c1916643e206cd0360c5868d80a3d))


### Performance

* **backend:** cap GamerPower entries processed per scan to 20 ([ac02d20](https://github.com/BambooFury/Auto-Claim/commit/ac02d20a5786f1d02da1be9b8468bd5840208224))
* **cookies:** skip cookie write when payload matches last sent value ([e4718b1](https://github.com/BambooFury/Auto-Claim/commit/e4718b16d4e0c0ad0f5803eccb082111292c35e8))
* **widget:** cache isMinimalDark result for the duration of render ([ce3df87](https://github.com/BambooFury/Auto-Claim/commit/ce3df8785a89c43c787e78b2d6f9d853a35ba3e3))
* **widget:** skip widget settings poll while panel is closed ([055ab13](https://github.com/BambooFury/Auto-Claim/commit/055ab139bd4045cba20236f196d9c5934162e702))


### Refactoring

* **widget:** replace inline onerror with addEventListener fallback ([078d93d](https://github.com/BambooFury/Auto-Claim/commit/078d93d8fcc359b57f143d9c432cffa853f381fb))


### Maintenance

* **settings:** strip legacy notifyOnly key when persisting settings ([6e639cf](https://github.com/BambooFury/Auto-Claim/commit/6e639cfacb83c117715d67d2493b4f133242194f))

## [1.3.1](https://github.com/BambooFury/Auto-Claim/compare/v1.3.0...v1.3.1) (2026-05-04)


### Bug Fixes

* correct toggle button shape and knob size for Minimal Dark theme ([e86a5de](https://github.com/BambooFury/Auto-Claim/commit/e86a5de42348d6a3cab80884f343870cd6ccabfa))

## [1.3.0](https://github.com/BambooFury/Auto-Claim/compare/v1.2.8...v1.3.0) (2026-05-04)


### Features

* add hide owned games toggle in settings with smart badge indicator ([03de1db](https://github.com/BambooFury/Auto-Claim/commit/03de1dbb98146f3fb8d8b14c83fc3168badc659d))
* add hide owned games toggle in settings with smart badge indicator ([dd2ebab](https://github.com/BambooFury/Auto-Claim/commit/dd2ebab337abcc4b24bb9f3cc4c549aebe02a1f7))

## [1.2.8](https://github.com/BambooFury/Auto-Claim/compare/v1.2.7...v1.2.8) (2026-05-04)


### Bug Fixes

* **backend:** accumulate subid candidates across all regions ([0b9952c](https://github.com/BambooFury/Auto-Claim/commit/0b9952c50ea8425d5e5bb837e37ea0998b9cc697))
* **backend:** handle JSON null via sentinel to preserve array indices ([2a66cc7](https://github.com/BambooFury/Auto-Claim/commit/2a66cc759255be6c4cf3d1f6e0d386323184f7e1))
* **backend:** iterate scan regions when resolving free package id ([dcbeffb](https://github.com/BambooFury/Auto-Claim/commit/dcbeffbc6526f1d199d8ff21a326cb8bc7d57d22))
* **frontend:** cancel polling timers on hot-reload and unmount ([acc9f8b](https://github.com/BambooFury/Auto-Claim/commit/acc9f8bd5ac372e64746ee30aed5482b73f19bed))
* **webkit:** keep panel size stable when Scan now is pressed ([cb0064e](https://github.com/BambooFury/Auto-Claim/commit/cb0064ec6c57c6e64981c2662d3a16369f693021))
* **webkit:** persist accentColor in localStorage snapshot ([8d12e11](https://github.com/BambooFury/Auto-Claim/commit/8d12e11811d4086b350a660de6432ab0195895ac))


### Refactoring

* **backend:** remove dead IPC, encode stub, toast lock, redundant block ([2fcedf5](https://github.com/BambooFury/Auto-Claim/commit/2fcedf5a834487bf531fa3a13493c3820c9914a0))
* **frontend:** compute hue color once in HSV picker ([8b59831](https://github.com/BambooFury/Auto-Claim/commit/8b5983119f8b820e8cf6d924ad72b38461050a17))
* **frontend:** drop dead plugin-settings UI plumbing ([22cc486](https://github.com/BambooFury/Auto-Claim/commit/22cc4861ce902dae7af0f43ac2bfea6047b88efb))
* **webkit:** drop unused PluginConfig export ([0bc80bd](https://github.com/BambooFury/Auto-Claim/commit/0bc80bd535e54480b28c77384f125c455202441a))
* **webkit:** drop unused TAB_COLORS export ([e08782e](https://github.com/BambooFury/Auto-Claim/commit/e08782e605446f26efde0620f83c61f14986bbab))
* **webkit:** drop unused waitForWelcomeDismissed ([29fff50](https://github.com/BambooFury/Auto-Claim/commit/29fff50b71f52712494e15ee5d0bd321773870ed))
* **webkit:** remove dead localStorage fallback in isInLibrary ([015203c](https://github.com/BambooFury/Auto-Claim/commit/015203c2a5b2b0eeb39b6572a074e9b97bead2d9))
* **webkit:** replace brittle color replace-chain with alpha helper ([1e9571f](https://github.com/BambooFury/Auto-Claim/commit/1e9571f7fc26f80d14573373a7b5af5ca810ae67))


### Documentation

* **changelog:** remove duplicate fix entry ([136f598](https://github.com/BambooFury/Auto-Claim/commit/136f59861b701afe1ea7af728d8d637f3dc26321))


### Maintenance

* **backend:** lower pure-Lua JSON fallback log to info ([4c92edb](https://github.com/BambooFury/Auto-Claim/commit/4c92edb3a43070e4ab2f3fee324517b65c8491d7))

## [1.2.7](https://github.com/BambooFury/Auto-Claim/compare/v1.2.6...v1.2.7) (2026-05-03)


### Bug Fixes

* Windows atomic file writes and pure-Lua JSON fallback ([a3a0293](https://github.com/BambooFury/Auto-Claim/commit/a3a0293fcaee14983ef97cf2ffae31ff37fbc500))

## [1.2.6](https://github.com/BambooFury/Auto-Claim/compare/v1.2.5...v1.2.6) (2026-05-03)


### Bug Fixes

* graceful cjson fallback to prevent crash when module is unavailable ([37a05c8](https://github.com/BambooFury/Auto-Claim/commit/37a05c8d1418e755461b68dcf7ccdbf08757d7a6))

## [1.2.5](https://github.com/BambooFury/Auto-Claim/compare/v1.2.4...v1.2.5) (2026-05-03)


### Bug Fixes

* remove dead notifyOnly setting and add retry with backoff on failed scan ([db8cc42](https://github.com/BambooFury/Auto-Claim/commit/db8cc429e9b7a27433754e4e3d89dc3a92364856))
* remove widget-react.ts duplicate, fix setInterval memory leak on hot-reload ([f53a61d](https://github.com/BambooFury/Auto-Claim/commit/f53a61df5d3cfc638f431c7b1ea1f8134731f75a))
* replace regex JSON parsing with cjson, atomic file writes, region-aware cache and toast mutex ([dc596d0](https://github.com/BambooFury/Auto-Claim/commit/dc596d08d29ce456dbd091291974b865bca84f31))

## [1.2.4](https://github.com/BambooFury/Auto-Claim/compare/v1.2.3...v1.2.4) (2026-05-03)


### Bug Fixes

* Minimal Dark theme compatibility and scan result display under scan button ([3ca0f96](https://github.com/BambooFury/Auto-Claim/commit/3ca0f9626f52bdcf52dbfeed5cce52eca11b27f2))

## [1.2.3](https://github.com/BambooFury/Auto-Claim/compare/v1.2.2...v1.2.3) (2026-05-02)


### Bug Fixes

* startPolling no longer hangs when appStore is unavailable in client context ([0a64988](https://github.com/BambooFury/Auto-Claim/commit/0a64988842f818c95c41f7041a14d1bac27bbd9b))

## [1.2.2](https://github.com/BambooFury/Auto-Claim/compare/v1.2.1...v1.2.2) (2026-05-02)


### Bug Fixes

* restore tab accent, card highlight and toggle colors for Minimal Dark theme ([00e0e3f](https://github.com/BambooFury/Auto-Claim/commit/00e0e3f0b0eec1f932e0bdd742f0e82c177722a4))


### Maintenance

* minor ui and startup flow improvements ([79c4880](https://github.com/BambooFury/Auto-Claim/commit/79c4880b8a5b35e0b31130883209f214f633c26c))

## [1.2.1](https://github.com/BambooFury/Auto-Claim/compare/v1.2.0...v1.2.1) (2026-05-02)


### Documentation

* update example.png screenshot ([218da02](https://github.com/BambooFury/Auto-Claim/commit/218da02257d6e5b9205aacab85bd3021872222bd))

## [1.2.0](https://github.com/BambooFury/Auto-Claim/compare/v1.1.2...v1.2.0) (2026-05-02)


### Features

* add Scan Now button and manual scan trigger IPC ([db5321e](https://github.com/BambooFury/Auto-Claim/commit/db5321ef13df27b4047ef5fa276df0631931a0df))


### Bug Fixes

* **backend:** broaden GamerPower title regex to match all giveaway formats ([198f949](https://github.com/BambooFury/Auto-Claim/commit/198f94910404a4a61da2a0331e1871c2de084459))
* **frontend:** navigate back to previous store page after claim instead of redirecting to library ([6402ee5](https://github.com/BambooFury/Auto-Claim/commit/6402ee50f47291ee9b91daee23a25dcd958d175e))


### Performance

* **widget:** faster UI refresh and drop auto-claim on widget open ([bc20f31](https://github.com/BambooFury/Auto-Claim/commit/bc20f31b89cbfa96a3dcd1d1d2b2da3ef1cec597))

## [1.1.2](https://github.com/BambooFury/Auto-Claim/compare/v1.1.1...v1.1.2) (2026-05-01)


### Bug Fixes

* skip already grabbed games on startup to prevent duplicate notifications ([dcd0b54](https://github.com/BambooFury/Auto-Claim/commit/dcd0b543b89898cd48464be1877ffd6e04b7b8d1))

## [1.1.1](https://github.com/BambooFury/Auto-Claim/compare/v1.1.0...v1.1.1) (2026-05-01)


### Bug Fixes

* add GamerPower source and DLC filter for free games scan ([7fef284](https://github.com/BambooFury/Auto-Claim/commit/7fef28493223fe5f8c7f14af40c070a7361146f3))

## [1.1.0](https://github.com/BambooFury/Auto-Claim/compare/1.0.1...v1.1.0) (2026-05-01)


### Features

* add accent color setting ([02fb860](https://github.com/BambooFury/Auto-Claim/commit/02fb86021c9d8fc87f33a2144c0372bb6d78afe7))
* add HSV color picker component ([8283f72](https://github.com/BambooFury/Auto-Claim/commit/8283f722fd32f4703a2c436515f0c8f8a40f0627))


### Bug Fixes

* add reset to defaults button in settings ([76f97d4](https://github.com/BambooFury/Auto-Claim/commit/76f97d46cc95708ae879853f066e8799d3d0f8d5))
* update plugin subtitle text ([833fea1](https://github.com/BambooFury/Auto-Claim/commit/833fea196b2b068ce1502548d18dbfcfbbd0b7ab))

## [1.0.1](https://github.com/BambooFury/Auto-Claim/compare/1.0.0...v1.0.1)

### Features

- Toast notification when widget silently claims a game (IPC bridge webkit→backend→frontend)
- Active Millennium logger forwarding all `[AutoClaim]` plugin messages to Millennium logs
- Setting-change traces for scan interval, auto-add and notify-on-grab toggles

### Bug Fixes

- Free-games cache no longer keeps expired promotions (e.g. games stuck in widget after promo ended)
- Logger prefix consistently uses `[AutoClaim]` (was still `[FreeGameGrabber]` in one place)

### Refactoring

- Removed manual **Scan** button and skeleton loading UI from widget
- Replaced gift placeholder in empty state with animated radar icon
- Updated scan intervals from `15 / 30 / 60 min` to `30 / 60 / 120 min` with auto-migration

### Documentation

- README updated for the new scan interval values
- Welcome modal text now matches new defaults

## [1.0.0](https://github.com/BambooFury/Auto-Claim/releases/tag/1.0.0)

Initial release.
