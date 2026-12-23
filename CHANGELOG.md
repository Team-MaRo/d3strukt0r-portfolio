# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.6](https://github.com/Team-MaRo/d3strukt0r-portfolio/compare/1.1.5...1.1.6) (2026-12-23)


### 🐛 Bug Fixes

* build nix image with pnpm 11 and patch vulnerable deps ([39288b3](https://github.com/Team-MaRo/d3strukt0r-portfolio/commit/39288b345b8881379708478e112211f2e188b6b0))
* **deps:** update undici, browserslist and baseline-browser-mapping ([8894b82](https://github.com/Team-MaRo/d3strukt0r-portfolio/commit/8894b8284457154402e5a832aea0828899bd6550))
* drop removed rtmpSupport from curl override ([83bbc0d](https://github.com/Team-MaRo/d3strukt0r-portfolio/commit/83bbc0d2e0245ba790085d2ea8cd10fd70b043b0))
* emit SPA 404.html via buildEnd hook; fix stale eslint-disable rule names ([34e20cb](https://github.com/Team-MaRo/d3strukt0r-portfolio/commit/34e20cbc8c804098624fa3d6ca7b5a2ab6f9491a))
* patch vulnerable cross-spawn ([db2455b](https://github.com/Team-MaRo/d3strukt0r-portfolio/commit/db2455b80d57f250c74b4d7c27ae311c1968e3bb))
* update katex and minimatch to patched versions ([e088153](https://github.com/Team-MaRo/d3strukt0r-portfolio/commit/e0881532bc951204a0d50b64363623eaf85b382c))
* upgrade pnpm deps fetcher to version 5 ([2f7cb86](https://github.com/Team-MaRo/d3strukt0r-portfolio/commit/2f7cb86d7f939fc6efd210b6776c6ec163127a82))

## [1.1.5](https://github.com/Team-MaRo/d3strukt0r-portfolio/compare/1.1.4...1.1.5) (2026-06-24)


### 🐛 Bug Fixes

* drop gray-matter to remove vulnerable transitive js-yaml 3.x ([03a4528](https://github.com/Team-MaRo/d3strukt0r-portfolio/commit/03a4528d5c7d52c07acb5da40860d26bbf408a8d))

## [1.1.4](https://github.com/Team-MaRo/d3strukt0r-portfolio/compare/1.1.3...1.1.4) (2026-06-24)


### 🐛 Bug Fixes

* upgrade to react-router 8 + js-yaml 5, restructure dependabot/CI ([0523f28](https://github.com/Team-MaRo/d3strukt0r-portfolio/commit/0523f284a533da73afa49e8982e8f4620c66b74e))

## [1.1.3](https://github.com/Team-MaRo/d3strukt0r-portfolio/compare/1.1.2...1.1.3) (2026-06-13)


### 🐛 Bug Fixes

* **security:** patch esbuild path traversal, suppress unactionable nix CVEs ([6e5a862](https://github.com/Team-MaRo/d3strukt0r-portfolio/commit/6e5a8623375cee507a1c895ca8edf357c8d00a2f))

## [1.1.2](https://github.com/Team-MaRo/d3strukt0r-portfolio/compare/1.1.1...1.1.2) (2026-06-08)


### 🐛 Bug Fixes

* support GitHub Pages project sub-path deploys ([67293ba](https://github.com/Team-MaRo/d3strukt0r-portfolio/commit/67293bafb310e94c5e5c1413cf5fccd8e8b5a899))
* Update to new repo location & use new central Vagrantbox ([24304e0](https://github.com/Team-MaRo/d3strukt0r-portfolio/commit/24304e0f004b8f635b87bac57a0d8de2f853ff17))


### 📚 Documentation

* Add note about keep a changelog ([2460cbc](https://github.com/Team-MaRo/d3strukt0r-portfolio/commit/2460cbc4a4a7cb4a0d4246fbf0c4af2841e160fa))

## [1.1.1](https://github.com/Team-MaRo/d3strukt0r-portfolio/compare/1.1.0...1.1.1) (2026-06-04)


### 🐛 Bug Fixes

* compute experience durations from a request-time now to stop SSR hydration mismatch ([38fe7fa](https://github.com/Team-MaRo/d3strukt0r-portfolio/commit/38fe7fadc898dfe6274107b0c6fca354f62bc492))
* detect language per-request to stop SSR hydration mismatch ([5eacaf9](https://github.com/Team-MaRo/d3strukt0r-portfolio/commit/5eacaf9268e6477abb6a8a485999c8f1aa4eae2e))
* keep unprefixed backdrop-filter in the production build ([7939abc](https://github.com/Team-MaRo/d3strukt0r-portfolio/commit/7939abcb633d94d0edbcc46b9a138693ac24a1e7))

## [1.1.0](https://github.com/Team-MaRo/d3strukt0r-portfolio/compare/1.0.1...1.1.0) (2026-06-03)


### ✨ Features

* add Cloudflare Workers SSR as a third deploy target ([8093708](https://github.com/Team-MaRo/d3strukt0r-portfolio/commit/809370806d97c262ea1beedea7c7176464d0b4cb))
* **build:** source SITE_HOST from GitHub Pages REST API ([f10478e](https://github.com/Team-MaRo/d3strukt0r-portfolio/commit/f10478e9e73c4ed73bd8c6e69fa64a5456a59f65))
* Dynamic SEO in SSR and build in SPA & favicon endpoints for Dev mode ([819b5b4](https://github.com/Team-MaRo/d3strukt0r-portfolio/commit/819b5b4a06fc1f6f051198cc0c098692a39fb431))
* **i18n:** hot-reload locale edits in dev ([9c300a4](https://github.com/Team-MaRo/d3strukt0r-portfolio/commit/9c300a4f582d1bb4a92273c323c59d9c0841a5a5))
* Rebuild new UI with schadcn & gsap ([dc01933](https://github.com/Team-MaRo/d3strukt0r-portfolio/commit/dc01933c42eb969645930cffaf968b24c0510141))
* Simplify frontend ([9a11ab6](https://github.com/Team-MaRo/d3strukt0r-portfolio/commit/9a11ab683e72b6f6c21205728bfd2b066adb4b76))
* Use standard tokens and rem instead of px ([c6c09b4](https://github.com/Team-MaRo/d3strukt0r-portfolio/commit/c6c09b4f99895b7511ea4c60d8650d31f80c7165))


### 🐛 Bug Fixes

* Mobile overflow & CI broken & update deps ([32bc8ad](https://github.com/Team-MaRo/d3strukt0r-portfolio/commit/32bc8ade61dda24d8f60b0908fd06f7b20686773))
* Nav over notification bar and width overflow ([6525934](https://github.com/Team-MaRo/d3strukt0r-portfolio/commit/6525934cd69c3430c132813c349b3b6ecd05cfd5))


### ♻️ Refactoring

* **plugins:** split static-artifacts into spa-fallback + atom-feed ([1421ef7](https://github.com/Team-MaRo/d3strukt0r-portfolio/commit/1421ef7200e29d73005df680b53b1edc6787cfac))
* **theme:** share state via useSyncExternalStore, sync meta theme-color ([5e32951](https://github.com/Team-MaRo/d3strukt0r-portfolio/commit/5e32951f01cccc4648365774be641d31a4c7b064))

## [1.0.1](https://github.com/Team-MaRo/d3strukt0r-portfolio/compare/1.0.0...1.0.1) (2026-05-15)


### 🐛 Bug Fixes

* Enhance LinkedIn data sync workflow and `develop` branch management ([0ce0a2b](https://github.com/Team-MaRo/d3strukt0r-portfolio/commit/0ce0a2be07b6054b4890f4d1b6089040aff74548))

## [1.0.0](https://github.com/Team-MaRo/d3strukt0r-portfolio/compare/0.1.0...1.0.0) (2026-05-15)


### ✨ Features

* Initial commit ([04dcba9](https://github.com/Team-MaRo/d3strukt0r-portfolio/commit/04dcba9fb460b63473c79abb4729f4b9d2d86e04))
* Switch to Nix based container build ([97793f0](https://github.com/Team-MaRo/d3strukt0r-portfolio/commit/97793f074c8a444e74f4b46f7413908a4f09c597))
